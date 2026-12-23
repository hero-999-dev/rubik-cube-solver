import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeLane } from '../src/solver/lane.js';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// Workers that answer only when told to: opened[k].answer(message, result).
function lane(grace = 30) {
  const opened = [];
  const it = makeLane((answer, gone) => {
    const w = { got: [], closed: false, gone, answer: (m, result) => answer(m.id, result) };
    opened.push(w);
    return { post: (m) => w.got.push(m), close: () => { w.closed = true; } };
  }, grace);
  return { ...it, opened };
}

const big = { twisty: 'gigaminx' }, small = { twisty: 'skewb' };

test('a solve let go of is answered at once and its worker set aside; what else was asked goes on in a fresh one', async () => {
  const l = lane();
  const old = l.call('solve', big), fit = l.call('fit', 2);
  l.abandon();
  assert.deepEqual(await old, { ok: false, error: 'stopped' });
  const now = l.call('solve', small);
  await wait(80);
  assert.equal(l.opened.length, 2);
  assert.equal(l.opened[0].closed, false);
  assert.deepEqual(l.opened[0].got.map((m) => m.cmd), ['solve']); // what waited was never told to it
  l.opened[0].answer(l.opened[0].got[0], 'from the one set aside'); // nobody waits for it
  l.opened[1].answer(l.opened[1].got[0], 'fit');
  assert.deepEqual(l.opened[1].got.map((m) => m.cmd), ['fit', 'solve']);
  l.opened[1].answer(l.opened[1].got[1], 'new');
  assert.equal(await fit, 'fit');
  assert.equal(await now, 'new');
  await wait(60);
  assert.equal(l.opened.length, 2);
});

test('a worker that ends the solve let go of in time is kept', async () => {
  const l = lane();
  l.call('solve', big);
  l.abandon();
  const now = l.call('solve', small);
  l.opened[0].answer(l.opened[0].got[0], 'old');
  await wait(80);
  assert.equal(l.opened.length, 1);
  l.opened[0].answer(l.opened[0].got[1], 'new');
  assert.equal(await now, 'new');
});

test('the tables being made are kept while nothing waits and for a solve of the same puzzle', async () => {
  const l = lane();
  l.call('solve', big);
  l.abandon();
  await wait(80);
  l.call('solve', { ...big });
  await wait(80);
  l.abandon();
  l.call('solve', { ...big });
  await wait(80);
  assert.equal(l.opened.length, 1);
  l.abandon();
  l.call('solve', { n: 3 }); // another puzzle does not wait for them
  await wait(80);
  assert.equal(l.opened.length, 2);
  assert.deepEqual(l.opened[1].got.map((m) => m.payload), [{ n: 3 }]);
});

// A big solve let go of for a small one, answered: the big puzzle's worker is then the one set aside.
async function asideOf(l, first, then) {
  l.call('solve', first);
  l.abandon();
  const now = l.call('solve', then), k = l.opened.length;
  await wait(80);
  assert.equal(l.opened.length, k + 1);
  l.opened[k].answer(l.opened[k].got[0], 'small');
  assert.equal(await now, 'small');
}

test('the worker set aside solves its puzzle when that is chosen again, its tables made by then', async () => {
  const l = lane();
  await asideOf(l, big, small);
  const again = l.call('solve', { ...big });
  assert.equal(l.opened[0].got.length, 1); // still at the one let go of
  l.opened[0].answer(l.opened[0].got[0], 'old');
  l.opened[0].answer(l.opened[0].got[1], 'again');
  assert.equal(await again, 'again');
  // Free, it is asked again for that puzzle only.
  l.call('solve', big);
  l.call('solve', { n: 5 });
  l.call('fit', 2);
  assert.deepEqual([l.opened[0].got.length, l.opened[1].got.length], [3, 2]);
  // Let go of once more it holds up nothing: the others have a worker of their own.
  l.abandon();
  await wait(80);
  assert.equal(l.opened.length, 3); // for the fit behind the 5x5 let go of
  assert.ok(l.opened[0].closed); // only the last one is kept
  assert.equal(l.opened[1].closed, false);
});

test('the worker the app started with has the tables of the 3x3, and solves it when set aside', async () => {
  const l = lane();
  const init = l.call('init');
  l.opened[0].answer(l.opened[0].got[0], 'ready');
  await init;
  l.call('solve', big);
  l.abandon();
  const four = l.call('solve', { n: 4 });
  await wait(80);
  l.opened[0].answer(l.opened[0].got[1], 'old');
  const three = l.call('solve', { n: 3 });
  assert.deepEqual(l.opened[0].got.map((m) => m.payload), [undefined, big, { n: 3 }]);
  l.opened[0].answer(l.opened[0].got[2], 'three');
  l.opened[1].answer(l.opened[1].got[0], 'four');
  assert.deepEqual([await three, await four], ['three', 'four']);
});

test('a worker set aside that is wanted again is not closed for another one', async () => {
  const l = lane();
  await asideOf(l, big, small);
  l.call('solve', { n: 5 });
  l.abandon();
  const again = l.call('solve', big), other = l.call('solve', small);
  await wait(80);
  assert.deepEqual(l.opened.map((w) => w.closed), [false, true, false]);
  l.opened[0].answer(l.opened[0].got[0], 'old');
  l.opened[0].answer(l.opened[0].got[1], 'big');
  l.opened[2].answer(l.opened[2].got[0], 'other');
  assert.deepEqual([await again, await other], ['big', 'other']);
});

test('a worker set aside that breaks answers its caller, and the puzzle goes to the other one', async () => {
  const l = lane();
  await asideOf(l, big, small);
  const again = l.call('solve', big);
  l.opened[0].gone('solver stopped');
  assert.deepEqual(await again, { ok: false, error: 'solver stopped' });
  const more = l.call('solve', big);
  l.opened[1].answer(l.opened[1].got[1], 'more');
  assert.equal(await more, 'more');
});

test('work still wanted is not stopped for a solve let go of behind it, which is never begun', async () => {
  const l = lane();
  const init = l.call('init');
  l.call('solve', big);
  l.abandon();
  l.call('solve', small);
  await wait(80);
  assert.equal(l.opened.length, 1);
  l.opened[0].answer(l.opened[0].got[0], 'ready');
  assert.equal(await init, 'ready');
  await wait(80);
  assert.equal(l.opened.length, 1);
  assert.deepEqual(l.opened[0].got.map((m) => m.payload), [undefined, small]);
});

test('a worker that breaks answers what was asked, and the next call starts another', async () => {
  const l = lane();
  const a = l.call('solve', 1);
  l.opened[0].gone('solver stopped');
  assert.deepEqual(await a, { ok: false, error: 'solver stopped' });
  l.call('solve', 2);
  assert.equal(l.opened.length, 2);
});
