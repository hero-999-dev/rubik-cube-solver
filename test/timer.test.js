import test from 'node:test';
import assert from 'node:assert/strict';
import {
  format, value, label, inspectionPenalty, average, mean, stats,
  parseStore, writeStore, solvesOf, addSolve, setPenalty, removeSolve, clearPuzzle, clearAll, KEEP_MOST,
} from '../src/core/timer.js';

const ok = (t) => ({ t, p: '' });
const plus = (t) => ({ t, p: '+2' });
const dnf = (t = 9000) => ({ t, p: 'DNF' });

test('times are written with hundredths cut, never rounded up', () => {
  assert.equal(format(12349), '12.34');
  assert.equal(format(9999), '9.99');
  assert.equal(format(0), '0.00');
  assert.equal(format(62050), '1:02.05');
  assert.equal(format(3600000 + 1234), '60:01.23');
  assert.equal(format(12349, true), '00:12.34');
  assert.equal(format(62050, true), '01:02.05');
  assert.equal(format(null, true), '00:00.00');
  assert.equal(format(null), '-');
  assert.equal(format(Infinity), 'DNF');
});

test('a penalty changes what a solve counts for and how it is written', () => {
  assert.equal(value(ok(10000)), 10000);
  assert.equal(value(plus(10000)), 12000);
  assert.equal(value(dnf()), Infinity);
  assert.equal(value(plus(10009)), 12000);
  assert.equal(label(ok(10000)), '10.00');
  assert.equal(label(plus(10000)), '12.00+');
  assert.equal(label(dnf(10000)), 'DNF(10.00)');
  assert.equal(label(dnf(0)), 'DNF');
});

test('inspection: free up to 15 s, +2 up to 17 s, DNF after', () => {
  assert.equal(inspectionPenalty(14999), '');
  assert.equal(inspectionPenalty(15000), '');
  assert.equal(inspectionPenalty(15001), '+2');
  assert.equal(inspectionPenalty(17000), '+2');
  assert.equal(inspectionPenalty(17001), 'DNF');
});

test('ao5 leaves out the best and the worst, a DNF counting as the worst', () => {
  assert.equal(average([ok(10000), ok(11000), ok(12000), ok(13000)], 5), null);
  assert.equal(average([ok(10000), ok(11000), ok(12000), ok(13000), ok(20000)], 5), 12000);
  assert.equal(average([ok(10000), ok(11000), ok(12000), ok(13000), dnf()], 5), 12000);
  assert.equal(average([ok(10000), dnf(), ok(12000), ok(13000), dnf()], 5), Infinity);
  // A +2 counts with its two seconds; only the last five count.
  assert.equal(average([ok(1000), ok(10000), plus(10000), ok(12000), ok(13000), ok(14000)], 5), 12330);
  // Rounded to the hundredth: (10.001 + 10.002 + 10.004) / 3 = 10.00233…
  assert.equal(average([ok(9000), ok(10001), ok(10002), ok(10004), ok(11000)], 5), 10000);
});

test('averages are of the times as they are written', () => {
  const five = Array(5).fill(ok(10008));
  assert.equal(label(five[0]), '10.00');
  assert.equal(average(five, 5), 10000);
  assert.equal(mean(five), 10000);
  assert.equal(stats(five).best, 10000);
  // The average itself goes to the nearest hundredth: 10.00, 10.01, 10.01 is 10.01; 10.00, 10.00, 10.01 is 10.00.
  assert.equal(average([ok(9000), ok(10009), ok(10010), ok(10019), dnf()], 5), 10010);
  assert.equal(average([ok(9000), ok(10009), ok(10009), ok(10019), dnf()], 5), 10000);
  // A time is kept as the clock stopped, not rounded up to the next hundredth.
  assert.equal(label(solvesOf(addSolve(parseStore(''), '3x3', { t: 12349.6 }), '3x3')[0]), '12.34');
});

test('ao12 leaves out one each side, ao100 five each side', () => {
  const twelve = Array.from({ length: 12 }, (_, i) => ok(10000 + i * 1000));
  assert.equal(average(twelve, 12), 15500);
  assert.equal(average([...twelve.slice(0, 11), dnf()], 12), 15500);
  assert.equal(average([...twelve.slice(0, 10), dnf(), dnf()], 12), Infinity);
  const hundred = Array.from({ length: 100 }, (_, i) => ok(10000 + i * 10));
  assert.equal(average(hundred, 100), 10500);
  const fiveDnf = [...hundred.slice(0, 95), dnf(), dnf(), dnf(), dnf(), dnf()];
  assert.notEqual(average(fiveDnf, 100), Infinity);
  assert.equal(average([...hundred.slice(0, 94), ...Array(6).fill(dnf())], 100), Infinity);
});

test('stats: count, best, worst, mean of the finished ones, averages', () => {
  const list = [ok(10000), plus(9000), dnf(), ok(12500), ok(8000)];
  const s = stats(list);
  assert.equal(s.count, 5);
  assert.equal(s.solved, 4);
  assert.equal(s.best, 8000);
  assert.equal(s.worst, Infinity);
  assert.equal(s.mean, mean(list));
  assert.equal(s.mean, Math.round((10000 + 11000 + 12500 + 8000) / 4 / 10) * 10);
  assert.equal(s.ao5, Math.round((10000 + 11000 + 12500) / 3 / 10) * 10);
  assert.equal(s.ao12, null);
  assert.equal(s.ao100, null);
  assert.deepEqual(stats([]), { count: 0, solved: 0, best: null, worst: null, mean: null, ao5: null, ao12: null, ao100: null });
  assert.equal(stats([dnf()]).best, null);
});

test('the store is read without trusting it and written back the same', () => {
  assert.deepEqual(parseStore(null), { v: 1, puzzles: {} });
  assert.deepEqual(parseStore('not json'), { v: 1, puzzles: {} });
  assert.deepEqual(parseStore('{"puzzles":{"3x3":"x","2x2":[{"t":-1},{"t":"a"},{"t":5,"p":"?"}]}}'), { v: 1, puzzles: {} });
  const store = parseStore('');
  addSolve(store, '3x3', { t: 12345.6, p: '', s: "R U R'", d: 1 });
  addSolve(store, '3x3', { t: 9000, p: '+2', s: 'F', d: 2 });
  addSolve(store, 'pyraminx', { t: 4000, s: 'U', d: 3 });
  assert.deepEqual(parseStore(writeStore(store)), store);
  assert.deepEqual(solvesOf(store, '3x3')[0], { t: 12345, p: '', s: "R U R'", d: 1 });
  assert.deepEqual(solvesOf(store, '4x4'), []);
});

test('penalties change, single times and whole puzzles are deleted', () => {
  const store = parseStore('');
  for (let i = 0; i < 3; i++) addSolve(store, '3x3', { t: 10000 + i, d: i + 1 });
  addSolve(store, '2x2', { t: 3000, d: 9 });
  setPenalty(store, '3x3', 1, 'DNF');
  assert.equal(solvesOf(store, '3x3')[1].p, 'DNF');
  setPenalty(store, '3x3', 1, 'bogus');
  assert.equal(solvesOf(store, '3x3')[1].p, 'DNF');
  setPenalty(store, '3x3', 1, '');
  assert.equal(solvesOf(store, '3x3')[1].p, '');
  removeSolve(store, '3x3', 0);
  assert.deepEqual(solvesOf(store, '3x3').map((x) => x.t), [10001, 10002]);
  removeSolve(store, '3x3', 7);
  assert.equal(solvesOf(store, '3x3').length, 2);
  clearPuzzle(store, '3x3');
  assert.deepEqual(Object.keys(store.puzzles), ['2x2']);
  removeSolve(store, '2x2', 0);
  assert.deepEqual(store.puzzles, {});
  addSolve(store, '2x2', { t: 1 });
  clearAll(store);
  assert.deepEqual(store.puzzles, {});
});

test('only the newest times are kept past the limit', () => {
  const store = parseStore('');
  for (let i = 0; i < KEEP_MOST + 3; i++) addSolve(store, '3x3', { t: i, d: 1 });
  assert.equal(solvesOf(store, '3x3').length, KEEP_MOST);
  assert.equal(solvesOf(store, '3x3')[0].t, 3);
});
