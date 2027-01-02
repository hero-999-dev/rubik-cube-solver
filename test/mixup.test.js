// Mixup Cube (core/mixup.js, solver/mixup.js): what a turn does, its shapes, what can be reached, the solver.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Mixup, KEYS, PLACES, CENTRE, canBe } from '../src/core/mixup.js';
import { solveAny } from '../src/solver/index.js';
import { toolCounts, shortest } from '../src/solver/mixup.js';
import { reachable } from '../src/core/reach.js';
import { inverse, LESSONS, GOALS, startOf, flat, play } from '../src/core/lessons/index.js';

const at = (p, home) => p.cubies.find((c) => c.home.join() === home.join());
const round = (v) => v.map((x) => Math.round(x) || 0);

test('a middle layer turns by 45°: a centre comes to an edge, an edge to a centre', () => {
  const q = new Mixup().apply('U'), p = new Mixup().apply('M'); // clockwise from the left: the top comes to the front
  assert.deepEqual(p.position(at(p, [0, 1, 0])), [0, 1, 1]);
  assert.deepEqual(p.position(at(p, [0, 1, 1])), [0, 0, 1]);
  assert.equal(p.affected({ turn: 'M' }).length, 8);
  assert.ok(new Mixup().apply('M M').state.join() === new Mixup().apply('M2').state.join());
  assert.deepEqual(round(q.position(at(q, [0, 1, 1]))), [-1, 1, 0]);
});

test('every layer comes back after its steps and not before', () => {
  for (const key of KEYS) {
    const p = new Mixup(), order = p.turnOf(key).order;
    for (let k = 1; k <= order; k++) { p.apply(key); assert.equal(p.isSolved(), k === order, key + k); }
  }
});

test('the whole cube turned is solved; a centre turned in its place does not show', () => {
  assert.ok(new Mixup().apply("R M2' L'").isSolved());
  assert.ok(new Mixup().apply("U E2' D'").isSolved());
  const p = new Mixup(), state = p.state, i = p.cubies.indexOf(at(p, [0, 1, 0]));
  state[i] = 1;
  assert.ok(p.setState(state).isSolved());
  state[p.cubies.indexOf(at(p, [0, 1, 1]))] = 2;
  assert.ok(!p.setState(state).isSolved());
});

test('moves are written, read and taken back', () => {
  const p = new Mixup();
  assert.equal(p.moves().length, 39);
  assert.equal(new Set(p.moves()).size, 39);
  for (const m of p.moves()) {
    const { turn, step } = p.parse(m);
    assert.equal(p.moveText(turn, step), m);
    p.apply(m).apply(inverse(m, 'mixup').join(' '));
    assert.ok(p.state.every((r) => r === 0), m);
  }
  for (const bad of ['U3', 'M5', 'X', 'Uw', '', 'M0']) assert.throws(() => p.parse(bad));
});

test('the drawn turn takes every piece where the model says it goes', () => {
  const p = new Mixup().apply("M U R' E3 F2 S");
  for (const m of p.moves()) {
    const { dir: [x, y, z], angle } = p.parse(m), c = Math.cos(angle), s = Math.sin(angle), k = 1 - c;
    const turn = [c + x * x * k, x * y * k - z * s, x * z * k + y * s, y * x * k + z * s, c + y * y * k, y * z * k - x * s, z * x * k - y * s, z * y * k + x * s, c + z * z * k];
    const moving = new Set(p.affected({ turn: p.parse(m).turn })), before = p.cubies.map((q) => q.m);
    const after = new Mixup().setState(p.state).apply(m);
    p.cubies.forEach((q, i) => {
      const want = moving.has(q) ? [0, 1, 2].flatMap((r) => [0, 1, 2].map((j) => [0, 1, 2].reduce((t, h) => t + turn[r * 3 + h] * before[i][h * 3 + j], 0))) : before[i];
      after.cubies[i].m.forEach((v, j) => assert.ok(Math.abs(v - want[j]) < 1e-9, m + ' piece ' + i));
    });
  }
});

test('the pieces: they fill the cube, and fit each other’s places', () => {
  const p = new Mixup();
  const volume = (faces) => faces.reduce((sum, { points }) => {
    for (let i = 1; i + 1 < points.length; i++) {
      const [a, b, c] = [points[0], points[i], points[i + 1]];
      sum += (a[0] * (b[1] * c[2] - b[2] * c[1]) + a[1] * (b[2] * c[0] - b[0] * c[2]) + a[2] * (b[0] * c[1] - b[1] * c[0])) / 6;
    }
    return sum;
  }, 0);
  for (const c of p.cubies) assert.ok(Math.abs(volume(c.faces)) > 0.2, c.home.join());
  // In a middle layer nothing leaves the ring's width, at any place: |along the axis| stays within the cut.
  for (const c of p.cubies.filter((q) => q.home.some((v) => !v))) for (const { points } of c.faces) for (const v of points) {
    const free = c.home.findIndex((h) => !h);
    assert.ok(Math.abs(v[free]) < 0.6214);
  }
  assert.equal(PLACES.length, 18);
  assert.equal(CENTRE.filter(Boolean).length, 6);
});

test('what cannot be: a twisted corner, a place taken twice, numbers out of range', () => {
  const p = new Mixup(), state = p.state, corner = p.cubies.indexOf(at(p, [1, 1, 1]));
  const twist = [...Array(24).keys()].filter((r) => { const q = new Mixup(), s = q.state; s[corner] = r; q.setState(s); return r && q.position(q.cubies[corner]).join() === '1,1,1'; });
  assert.equal(twist.length, 2);
  for (const r of twist) { const s = state.slice(); s[corner] = r; assert.equal(canBe(s), false); assert.equal(solveAny({ twisty: 'mixup', state: s }).ok, false); }
  const twice = state.slice(); twice[p.cubies.indexOf(at(p, [0, 1, 0]))] = 4;
  assert.equal(canBe(twice), false);
  assert.throws(() => p.setState(state.map(() => 72)));
  assert.throws(() => p.setState([0]));
  for (let k = 0; k < 200; k++) assert.equal(reachable(new Mixup().apply(new Mixup().scramble(20).join(' '))), true);
});

test('the solver has every three-cycle and every pair turned in place', () => {
  assert.deepEqual(toolCounts(), { cycles: 26112, spins: 459 });
});

test('mixed cubes are solved, however they are held', () => {
  for (let k = 0; k < 8; k++) {
    const p = new Mixup().apply([...new Mixup().scramble(k < 2 ? 3 : 40), ...(k % 2 ? ['R', "M2'", "L'"] : [])].join(' '));
    const r = solveAny({ twisty: 'mixup', state: p.state });
    assert.ok(r.ok);
    assert.ok(p.apply(r.moves.join(' ')).isSolved());
    assert.equal(r.stages.reduce((n, s) => n + s.count, 0), r.moves.length);
    assert.ok(r.moves.length <= 130, String(r.moves.length));
  }
  assert.deepEqual(solveAny({ twisty: 'mixup', state: new Mixup().state }).moves, []);
});

test('one edge turned in its place, or two, and a single swap', () => {
  const edge = (r) => { const p = new Mixup(), s = p.state; s[p.cubies.indexOf(at(p, [0, 1, 1]))] = r; return s; };
  const p = new Mixup(), swap = p.state, a = p.cubies.indexOf(at(p, [0, 1, 1])), b = p.cubies.indexOf(at(p, [0, 1, -1]));
  const gap = (PLACES.findIndex((v) => v.join() === '0,1,-1') - PLACES.findIndex((v) => v.join() === '0,1,1')) * 4;
  swap[a] = (gap + 72) % 72; swap[b] = (72 - gap) % 72;
  for (const state of [edge(1), edge(2), edge(3), swap]) {
    const r = solveAny({ twisty: 'mixup', state });
    assert.ok(r.ok);
    assert.ok(new Mixup().setState(state).apply(r.moves.join(' ')).isSolved());
  }
});

test('the lesson: every example ends where its step says', () => {
  for (const step of LESSONS.mixup.steps.filter((s) => !s.notation && s.goal && s.id !== 'mixup.intro')) for (const c of step.cases) {
    const p = startOf('mixup', step, c);
    assert.ok(!GOALS[step.goal](p), c.id);
    for (const k of step.keep) assert.ok(GOALS[k](p), c.id + ' ' + k);
    play(p, flat(c.alg));
    assert.ok(GOALS[step.goal](p), c.id);
  }
});

test('a light mix is solved in no more moves than it took, however the cube was found', () => {
  const moves = (text) => solveAny({ twisty: 'mixup', state: new Mixup().apply(text).state }).moves;
  assert.deepEqual(moves("M U M'"), ['M', "U'", "M'"]);
  assert.equal(moves('D').length, 1);
  assert.equal(moves('S D').length, 2);
  for (let k = 0; k < 24; k++) {
    const most = 1 + (k % 7), p = new Mixup(), word = p.scramble(most).slice(0, most), r = solveAny({ twisty: 'mixup', state: p.apply(word.join(' ')).state });
    assert.ok(r.ok && r.moves.length <= most, word.join(' ') + ' → ' + r.moves.length);
    assert.equal(r.stages.reduce((sum, st) => sum + st.count, 0), r.moves.length);
    assert.ok(new Mixup().setState(p.state).apply(r.moves.join(' ')).isSolved(), word.join(' '));
  }
  assert.deepEqual(shortest(new Mixup().apply("R M2' L'").state), []);
});
