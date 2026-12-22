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

test('a solve let go of is answered at once and its worker stopped; what else was asked goes on in a fresh one', async () => {
  const l = lane();
  const old = l.call('solve', big), fit = l.call('fit', 2);
  l.abandon();
  assert.deepEqual(await old, { ok: false, error: 'stopped' });
  const now = l.call('solve', small);
  await wait(80);
  assert.equal(l.opened.length, 2);
  assert.ok(l.opened[0].closed);
  assert.deepEqual(l.opened[1].got.map((m) => m.cmd), ['fit', 'solve']);
  l.opened[0].answer(l.opened[0].got[1], 'from the stopped one'); // too late: not taken
  l.opened[1].answer(l.opened[1].got[0], 'fit');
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

test('work still wanted is not stopped for a solve let go of behind it', async () => {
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
  assert.equal(l.opened.length, 2); // now the solve let go of was the one worked on
});

test('a worker that breaks answers what was asked, and the next call starts another', async () => {
  const l = lane();
  const a = l.call('solve', 1);
  l.opened[0].gone('solver stopped');
  assert.deepEqual(await a, { ok: false, error: 'solver stopped' });
  l.call('solve', 2);
  assert.equal(l.opened.length, 2);
});
