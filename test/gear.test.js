// Gear Cube (core/gear.js): what a turn does, the count of its positions, the solver, and its pieces' shapes.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Gear } from '../src/core/gear.js';
import { inverse, puzzleOf, LESSONS, GOALS, startOf, flat, play } from '../src/core/lessons/index.js';

const at = (p, home) => p.cubies.find((c) => c.home.join() === home.join());

test('a turn: the face half round, the layer behind it a quarter, its gears a sixth', () => {
  const p = new Gear().apply('U');
  assert.deepEqual(p.position(at(p, [1, 1, 1])), [-1, 1, -1]);
  assert.deepEqual(p.position(at(p, [0, 0, 1])).map((v) => v || 0), [-1, 0, 0]); // clockwise from above: the front goes left
  assert.equal(at(p, [1, 0, 1]).r % 6, 1);
  assert.equal(at(p, [0, 1, 1]).r % 6, 0);
  for (const c of p.cubies) if (c.home[1] === -1) assert.equal(c.r, 0);
  assert.equal(p.affected({ turn: 'U' }).length, 17);
});

test('every face comes back after twelve steps and not before', () => {
  for (const f of 'URFDLB') {
    const p = new Gear();
    for (let k = 1; k <= 12; k++) { p.apply(f); assert.equal(p.isSolved(), k === 12, f + k); }
    assert.ok(p.state.every((r) => r === 0));
  }
});

test('D does what U does, with the puzzle held differently', () => {
  assert.ok(new Gear().apply("U D'").isSolved());
  assert.ok(new Gear().apply("R3 L3'").isSolved());
  assert.ok(!new Gear().apply('U D').isSolved());
});

test('moves are written, read and taken back', () => {
  const p = new Gear();
  assert.equal(p.moves().length, 66);
  assert.equal(new Set(p.moves()).size, 66);
  for (const m of p.moves()) {
    const { turn, step } = p.parse(m);
    assert.equal(p.moveText(turn, step), m);
    p.apply(m).apply(inverse(m, 'gear').join(' '));
    assert.ok(p.state.every((r) => r === 0), m);
  }
  for (const bad of ['U7', 'U1', 'X', "U''", 'u', '']) assert.throws(() => p.parse(bad), bad);
  assert.throws(() => p.setState(p.state.map(() => 144)));
  assert.throws(() => p.setState(p.state.map((r, i) => (i ? 0 : 1)))); // a corner has no spin
  assert.equal(p.gripMove({ turn: 'U' }, 0), null);
  assert.equal(p.gripMove({ turn: 'U' }, 1).text, "U'");
});

test('all scrambles are solved in six moves at most, however the puzzle is held', () => {
  let most = 0;
  for (let i = 0; i < 150; i++) {
    const p = puzzleOf('gear').apply(new Gear().scramble().join(' ')), r = p.solve();
    assert.ok(r.ok);
    most = Math.max(most, r.moves.length);
    assert.ok(p.apply(r.moves.join(' ')).isSolved(), r.moves.join(' '));
  }
  assert.ok(most <= 6 && most >= 4, String(most));
  assert.deepEqual(new Gear().solve().moves, []);
  assert.deepEqual(new Gear().apply('L').solve().moves.length, 1);
});

test('what no turns can reach is said to be so', () => {
  const p = new Gear(), list = p.state;
  list[p.cubies.findIndex((c) => c.home.join() === '1,1,0')] = 1; // one gear a sixth round, alone
  assert.deepEqual(p.setState(list).solve(), { ok: false, error: 'unreachable' });
});

test('the pieces: flat faces that look outward, and gears that keep clear of corners and centres', () => {
  for (const { home, faces } of new Gear().cubies) {
    for (const f of faces) {
      const [a, b, c] = f.points, u = b.map((v, i) => v - a[i]), w = c.map((v, i) => v - a[i]);
      const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
      assert.ok(n.reduce((s, v, i) => s + v * f.normal[i], 0) > 0, home + ' faces inward');
      for (const p of f.points) assert.ok(Math.abs(p.reduce((s, v, i) => s + (v - a[i]) * f.normal[i], 0)) < 1e-9, home + ' not flat');
    }
    assert.equal(faces.filter((f) => f.color).length, home.filter((v) => v).length);
    if (home.filter((v) => v).length !== 2) continue;
    const out = home.map((v) => v * Math.SQRT1_2);
    for (const f of faces) for (const p of f.points) {
      const along = p.reduce((s, v, i) => s + v * out[i], 0);
      assert.ok(Math.hypot(...p.map((v, i) => v - along * out[i])) < 0.701);
    }
  }
});

test('the lesson: each case starts with the earlier steps kept and this one open, and ends with it done', () => {
  const steps = LESSONS.gear.steps, stands = (p, k) => GOALS[k](p);
  for (const step of steps.filter((s) => s.keep)) for (const c of step.cases) {
    const p = startOf('gear', step, c);
    for (const k of step.keep) assert.ok(stands(p, k), c.id);
    assert.ok(!stands(p, step.goal), c.id + ' starts done');
    play(p, flat(c.alg));
    for (const k of [...step.keep, step.goal]) assert.ok(stands(p, k), c.id);
  }
});

test('the lesson says true things: the last examples, on every face, are enough for every position', () => {
  const at = (p) => p.cubies.map((c) => p.position(c).map((v) => v || 0).join()).join('|');
  const swaps = [];
  for (const a of 'URF') for (const b of 'URF') if (a !== b) swaps.push(`${a}2 ${b}' ${a}2 ${b}'`);
  const reach = (moves) => {
    const seen = new Map([[at(new Gear()), []]]), list = [''];
    for (const s of list) for (const m of moves) {
      const p = new Gear().apply((s + ' ' + m).trim());
      if (!seen.has(at(p))) { seen.set(at(p), 1); list.push((s + ' ' + m).trim()); }
      assert.ok(p.standing().corners);
    }
    return seen.size;
  };
  assert.equal(reach(['U2', 'R2', 'F2', ...swaps]), 64);
  assert.equal(reach(swaps), 16);
  const p = new Gear().apply('U4');
  assert.equal(p.state.filter((r) => r % 6).length, 4);
  assert.ok(p.state.every((r) => r < 6) && p.standing().places);
});
