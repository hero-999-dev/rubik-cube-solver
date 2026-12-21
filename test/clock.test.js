// Rubik's Clock (core/clock.js): the dials, the gears to the back, y2, and the solver.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Clock } from '../src/core/clock.js';
import { inverse, puzzleOf } from '../src/core/lessons/index.js';

const dials = (c, side) => [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => c.dial(side, i).r);

test('a move turns the dials of its pins and the corners behind the other way', () => {
  const c = new Clock().apply('UR3+');
  assert.deepEqual(dials(c, 0), [0, 3, 3, 0, 3, 3, 0, 0, 0]);
  // The top right corner in front is the top left one seen from behind.
  assert.deepEqual(dials(c, 1), [9, 0, 0, 0, 0, 0, 0, 0, 0]);
  c.apply('UR3-');
  assert.ok(c.isSolved());
});

test('y2 turns the clock over: the next move turns the back', () => {
  const c = new Clock().apply('y2 ALL2+');
  assert.deepEqual(dials(c, 1), [2, 2, 2, 2, 2, 2, 2, 2, 2]);
  assert.deepEqual(dials(c, 0), [10, 0, 10, 0, 0, 0, 10, 0, 10]);
  assert.equal(c.flip, 1);
  assert.throws(() => c.parse('UR7+'));
  assert.throws(() => c.parse('X1+'));
});

test('the corners in front and behind always add up to twelve', () => {
  for (let k = 0; k < 50; k++) {
    const c = new Clock().apply(new Clock().scramble().join(' '));
    for (const [a, b] of [[0, 2], [2, 0], [6, 8], [8, 6]]) assert.equal((c.dial(0, a).r + c.dial(1, b).r) % 12, 0);
  }
});

test('every scramble is solved, in at most fifteen moves', () => {
  for (let k = 0; k < 300; k++) {
    const mixed = new Clock().scramble();
    const c = new Clock().apply(mixed.join(' '));
    const r = c.solve();
    assert.ok(r.ok, mixed.join(' '));
    assert.ok(r.moves.length <= 15, r.moves.join(' '));
    assert.ok(new Clock().setState(c.state).apply(r.moves.join(' ')).isSolved(), mixed.join(' '));
  }
});

test('the lessons undo a clock move by turning it back', () => {
  const alg = 'UR3+ y2 ALL5- DL0+';
  const c = puzzleOf('clock').apply(alg).apply(inverse(alg, 'clock').join(' '));
  assert.deepEqual(c.state, new Clock().state);
});
