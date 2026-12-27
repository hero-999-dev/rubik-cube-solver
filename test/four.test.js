// The Super Square-1 (four layers) and the Curvy Copter: how their moves are written, and what their solvers promise.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Twisty } from '../src/core/twisty.js';
import { solveTwisty } from '../src/solver/twisty.js';

const text = (r) => r.moves.map((m) => m.text ?? m);
const apart = (c, home) => Math.hypot(...home.map((v, i) => v - c[i]));

test('a Super Square-1 move turns the four layers from top to bottom, and only the one it names', () => {
  const heights = [];
  for (let i = 0; i < 4; i++) {
    const p = new Twisty('supersquare1').apply(`(${[0, 1, 2, 3].map((j) => (j === i ? 3 : 0)).join(',')})`);
    const moved = p.cubies.filter((c) => apart(p.position(c), c.home) > 1e-6).map((c) => c.home[1].toFixed(3));
    assert.equal(moved.length, 8);
    assert.equal(new Set(moved).size, 1);
    heights.push(+moved[0]);
  }
  assert.deepEqual(heights, [...heights].sort((a, b) => b - a));
});

test('«/» of a Super Square-1 is refused while a piece lies across the cut in any of its layers', () => {
  for (const [four, two] of [['(1,0,0,0)', '(1,0)'], ['(0,1,0,0)', '(1,0)'], ['(0,0,1,0)', '(0,1)'], ['(0,0,0,1)', '(0,1)'], ['(3,0,0,0)', '(3,0)'], ['(0,0,3,0)', '(0,3)']]) {
    const p = new Twisty('supersquare1').apply(four), q = new Twisty('square1').apply(two);
    assert.equal(p.allowed(p.parse('/')), q.allowed(q.parse('/')), four);
  }
  const blocked = new Twisty('supersquare1');
  assert.ok(['(1,0,0,0)', '(-1,0,0,0)'].some((m) => !new Twisty('supersquare1').apply(m).allowed(blocked.parse('/'))));
});

test('the outer and the inner pair of a Super Square-1 never trade pieces, and both are solved', () => {
  for (let i = 0; i < 3; i++) {
    const p = new Twisty('supersquare1');
    p.apply(p.scramble().join(' '));
    for (const c of p.cubies) assert.equal(Math.abs(p.position(c)[1]) > 0.5, Math.abs(c.home[1]) > 0.5);
    const r = solveTwisty('supersquare1', p.state);
    assert.equal(r.ok, true);
    assert.equal(p.apply(text(r).join(' ')).isSolved(), true);
  }
});

test('the edges of a Curvy Copter turn over but never leave their place', () => {
  const p = new Twisty('curvycopter');
  p.apply(p.scramble().join(' '));
  const edges = p.cubies.filter((c) => c.faces.filter((f) => f.color).length === 2);
  assert.equal(edges.length, 12);
  for (const c of edges) assert.ok(apart(p.position(c), c.home) < 1e-6);
  const r = solveTwisty('curvycopter', p.state);
  assert.deepEqual(r.stages.map((s) => s.name ?? s.title ?? s.label ?? s[0]), ['Kenarlar', 'Köşeler', 'Merkezler']);
  assert.equal(p.apply(text(r).join(' ')).isSolved(), true);
});
