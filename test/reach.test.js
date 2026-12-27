import test from 'node:test';
import assert from 'node:assert/strict';
import { solveAny } from '../src/solver/index.js';
import { solveTwisty } from '../src/solver/twisty.js';
import { reachable, reachOf, reachWith, settle } from '../src/core/reach.js';
import { repaint, showing, netOf, colorsOf, paintable } from '../src/core/unfold.js';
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
    // A glued puzzle (Bicube) and a twisty mirror one are not judged: no answer, so no warning either.
    if (TWISTY[name] && (TWISTY[name].glued || TWISTY[name].metal)) { assert.equal(reachable(mix(make(name))), null, name); continue; }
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

test('every colour the check lets onto a Square-1 leaves one the solver solves', () => {
  let taken = 0;
  for (const c of [make('square1'), mix(make('square1')), mix(make('square1'))]) {
    const home = c.state;
    netOf(c).stickers.forEach((s, i) => {
      if (!s.slot) return;
      for (const color of 'WYROGB') {
        c.setState(home);
        const now = netOf(c).stickers[i];
        if (now.color === color || repaint(c, now, color, (x) => reachable(x) !== false) !== true) continue;
        taken++;
        assert.equal(solveTwisty('square1', c.state).ok, true, i + color);
      }
    });
  }
  assert.ok(taken > 100, String(taken));
});

test('the middle of a Square-1 and a Square-2 is painted turned over and back, and stays with the colours after it', () => {
  for (const kind of ['square1', 'square2']) {
    const c = new Twisty(kind), ok = (x) => reachable(x) !== false, find = (list, ms) => reachWith(c, list, ms);
    // The right half of the middle, on the side nearest the front.
    const front = () => netOf(c).stickers.filter((s) => s.slot && Math.abs(s.slot[1]) < 0.2 && s.slot[0] > 0).sort((a, b) => b.dir[2] - a.dir[2])[0];
    const pins = [];
    for (const color of ['B', 'G', 'B']) {
      const s = front(), pin = { slot: s.slot, dir: s.dir, color };
      assert.notEqual(s.color, color);
      assert.equal(repaint(c, s, color, ok, { pins, find }), true, kind + color);
      assert.equal(front().color, color);
      assert.ok(showing(c, pin));
      assert.equal(reachable(c), true);
      assert.equal(solveTwisty(kind, c.state).ok, true);
      pins.splice(0, 1, pin);
    }
    // Another place painted next keeps it.
    const top = netOf(c).stickers.find((s) => s.slot && s.dir[1] > 0.9), white = top.color;
    assert.equal(repaint(c, top, white === 'W' ? 'Y' : 'W', ok, { pins, find }), true);
    assert.ok(showing(c, pins[0]));
    // Its other side only ever shows its one colour.
    const side = netOf(c).stickers.filter((s) => s.slot && Math.abs(s.slot[1]) < 0.2 && s.slot[0] > 0).sort((a, b) => b.dir[0] - a.dir[0])[0];
    for (const color of ['B', 'G', 'O', 'W']) assert.ok([false, 'unsolvable'].includes(repaint(c, side, color, ok, { find })), kind + color);
  }
});

test('a long centre of a 3x4x4 cannot change places with one of a face beside it', () => {
  const { pieces, group } = new Twisty('cuboid344').built;
  const carry = (m, v) => [0, 3, 6].map((k) => m[k] * v[0] + m[k + 1] * v[1] + m[k + 2] * v[2]);
  const at = (h) => pieces.findIndex((p) => p.home.every((x, k) => Math.abs(x - h[k]) < 1e-4));
  const swapped = (a, b) => {
    const to = (i, j) => group.findIndex((m) => carry(m, pieces[i].home).every((x, k) => Math.abs(x - pieces[j].home[k]) < 1e-4));
    const state = new Twisty('cuboid344').state;
    [state[a], state[b]] = [to(a, b), to(b, a)];
    return new Twisty('cuboid344').setState(state);
  };
  const front = at([0, -0.5, -1.5]);
  assert.equal(reachable(swapped(front, at([0, -1.5, -0.5]))), false);
  // The face across is another matter: turns bring a centre there, and the solver finds them.
  const across = swapped(front, at([0, -0.5, 1.5]));
  assert.equal(reachable(across), true);
  assert.equal(solveTwisty('cuboid344', across.state).ok, true);
});

test('the corners of a Master and a Professor Pyraminx are judged together with their tips', () => {
  // Three corners sent round without their tips: each kind alone could do it, the two together cannot.
  for (const name of ['masterpyraminx', 'professorpyraminx']) {
    const { pieces, group } = new Twisty(name).built;
    const carry = (m, v) => [0, 3, 6].map((k) => m[k] * v[0] + m[k + 1] * v[1] + m[k + 2] * v[2]);
    const size = (p) => Math.hypot(...p.home);
    const three = pieces.filter((p) => p.colored && p.faces.filter((f) => f.color).length === 3).sort((a, b) => size(a) - size(b));
    const corners = three.slice(0, 4), tips = three.slice(4);
    const still = corners[3].home;
    const g = group.findIndex((m, i) => i && carry(m, still).every((x, k) => Math.abs(x - still[k]) < 1e-4));
    const sent = (list) => {
      const state = new Twisty(name).state;
      for (const p of list) state[pieces.indexOf(p)] = g;
      return new Twisty(name).setState(state);
    };
    assert.equal(reachable(sent(corners)), false, name);
    assert.equal(reachable(sent([...corners, ...tips])), true, name);
  }
});
