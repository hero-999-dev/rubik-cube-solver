import test from 'node:test';
import assert from 'node:assert/strict';
import { solveAny } from '../src/solver/index.js';
import { reachable, reachOf, settle } from '../src/core/reach.js';
import { repaint, netOf, colorsOf, paintable } from '../src/core/unfold.js';
import { TWISTY, Twisty } from '../src/core/twisty.js';
import { SHAPES } from '../src/core/shapes.js';
import { Cube } from '../src/core/cube.js';
import { reachable as cubeReachable, toFaceLetters } from '../src/core/validate.js';

const make = (name) => (TWISTY[name] ? new Twisty(name) : new Cube(SHAPES[name].n, name));
const ALL = [...Object.keys(TWISTY), ...Object.keys(SHAPES)];
let seed = 11;
const rnd = (n) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; };
const mix = (c) => {
  // a cube of another shape: its inner layers too (a Mirror 5x5 was once judged by its outer ones alone)
  const inner = c.twisty ? [] : Array.from({ length: c.n - 2 }, (_, k) => [k + 2 + 'U', k + 2 + 'R', k + 2 + 'F']).flat();
  const moves = c.twisty ? c.moves() : ['U', 'R', 'F', 'D', 'L', 'B', ...inner];
  for (let i = 0; i < 30; i++) try { c.apply(moves[rnd(moves.length)]); } catch { /* blocked */ }
  return c;
};

test('solved and turned puzzles can be reached', () => {
  for (const name of ALL) {
    // A glued puzzle (Bicube) is not judged: no answer, so no warning either.
    if (TWISTY[name] && TWISTY[name].glued) { assert.equal(reachable(mix(make(name))), null, name); continue; }
    assert.equal(reachable(make(name)), true, name);
    for (let k = 0; k < 3; k++) assert.equal(reachable(mix(make(name))), true, name);
  }
  const sq1 = new Twisty('square1');
  sq1.scramble();
  assert.equal(reachable(sq1), true);
  assert.ok(reachOf(sq1));
});

test('plain and mirror cubes are judged too', () => {
  const plain = mix(new Cube(3));
  assert.equal(reachable(plain), true);
  assert.equal(reachable(mix(new Cube(5))), true);
  // Two stickers of one corner swapped: the corner is turned in a way no turn can.
  const corner = plain.cubies.find((c) => c.stickers.length === 3);
  [corner.stickers[0].color, corner.stickers[1].color] = [corner.stickers[1].color, corner.stickers[0].color];
  assert.equal(reachable(plain), false);
  // Two corners of a mirror cube swapped.
  const mirror = mix(new Cube(3, 'mirror'));
  assert.equal(reachable(mirror), true);
  // (two that the turns have carried differently: swapping what is the same would change nothing)
  const corners = mirror.cubies.filter((c) => c.home.every((v) => v));
  const a = corners[0], b = corners.find((c) => c.m.some((v, i) => v !== a.m[i]));
  [a.m, b.m] = [b.m, a.m];
  assert.equal(reachable(mirror), false);
});

test('one edge of a Pyraminx flipped in place cannot be reached', () => {
  const p = new Twisty('pyraminx');
  const { group } = p.built;
  const turn = (m, v) => [0, 1, 2].map((a) => m[3 * a] * v[0] + m[3 * a + 1] * v[1] + m[3 * a + 2] * v[2]);
  const edge = p.cubies.findIndex((c) => c.faces.filter((f) => f.color).length === 2);
  const flip = group.findIndex((g, i) => i && turn(g, p.cubies[edge].home).every((v, j) => Math.abs(v - p.cubies[edge].home[j]) < 1e-6));
  assert.ok(edge >= 0 && flip > 0);
  const state = p.state;
  state[edge] = flip;
  p.setState(state);
  assert.equal(reachable(p), false);
});

test('on the cubes of another shape the answer agrees with a plain cube', () => {
  for (const name of Object.keys(SHAPES).filter((n) => !SHAPES[n].metal)) {
    for (let k = 0; k < 6; k++) {
      const c = mix(make(name));
      // A corner turned in place, or two corners swapped, now and then.
      const a = c.cubies[rnd(c.cubies.length)], b = c.cubies[rnd(c.cubies.length)];
      if (rnd(2)) [a.m, b.m] = [b.m, a.m];
      const plain = new Cube(c.n);
      plain.cubies.forEach((q, i) => { q.m = c.cubies[i].m; });
      const letters = toFaceLetters(plain.facelets());
      if (!letters) continue;
      assert.equal(reachable(c), cubeReachable(letters, c.n), name);
    }
  }
});

test('a shape puzzle whose pieces stand turned unseen is settled: the same look, and the solver solves it', () => {
  const look = (c) => netOf(c).stickers.map((s) => s.color).join('');
  for (const name of Object.keys(SHAPES).filter((k) => SHAPES[k].n === 3 && paintable(make(k)))) {
    let took = 0;
    for (let k = 0; k < 12; k++) {
      const c = k % 2 ? mix(make(name)) : make(name);
      const list = netOf(c).stickers, colours = colorsOf(c);
      for (let j = 0; j < 3; j++) if (repaint(c, list[rnd(list.length)], colours[rnd(colours.length)], (x) => reachable(x) !== false) === true) took++;
      const before = look(c);
      assert.equal(settle(c), true, name);
      assert.equal(look(c), before, name);
      const r = solveAny({ n: 3, colors: c.facelets('face'), cubies: c.cubies.map((x) => x.m), twists: true });
      assert.ok(r.ok, name + ' ' + r.error);
      assert.ok(c.apply(r.moves.join(' ')).isSolved(), name);
    }
    assert.ok(took > 0, name + ' took no paint');
  }
});

test('painting with the check keeps the puzzle solvable, or refuses', () => {
  const ok = (c) => reachable(c) !== false;
  for (const name of ['pyraminx', 'skewb', 'dino', 'fto', 'kilominx', 'axis', 'pyramorphix']) {
    const c = mix(make(name));
    for (let k = 0; k < 4; k++) {
      const list = netOf(c).stickers.filter((s) => s.slot && !s.clip);
      const s = list[rnd(list.length)];
      const colours = colorsOf(c).filter((x) => x !== s.color);
      const r = repaint(c, s, colours[rnd(colours.length)], ok);
      assert.ok(r === true || r === false || r === 'unsolvable', name);
      assert.equal(reachable(c), true, name);
    }
  }
});
