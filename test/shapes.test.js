import test from 'node:test';
import assert from 'node:assert/strict';
import { Cube, scramble } from '../src/core/cube.js';
import { SHAPES, pieceFaces, inset, blindCentres } from '../src/core/shapes.js';
import { solveAny } from '../src/solver/index.js';

const ask = (c, more = {}) => solveAny({
  n: c.n, colors: c.facelets('face'), cubies: c.cubies.map((x) => x.m), twists: c.n === 3 || c.n === 4 || (c.n === 5 && !SHAPES[c.kind].metal), ...more,
});

test('every piece of every shape is a closed solid with a coloured face', () => {
  for (const [name, shape] of Object.entries(SHAPES)) {
    const colors = new Set();
    for (const cubie of new Cube(shape.n, name).cubies) {
      const faces = pieceFaces(shape, cubie.home);
      assert.ok(faces.length >= 4, name + ' ' + cubie.home);
      assert.ok(faces.some((f) => f.color), name + ' ' + cubie.home + ' shows no colour');
      // Closed: every edge is used by exactly two faces.
      const edges = new Map();
      for (const f of faces)
        f.points.forEach((p, i) => {
          const q = f.points[(i + 1) % f.points.length];
          const id = [p, q].map((v) => v.map((x) => x.toFixed(4)).join(',')).sort().join('|');
          edges.set(id, (edges.get(id) || 0) + 1);
        });
      assert.ok([...edges.values()].every((v) => v === 2), name + ' ' + cubie.home + ' is open');
      for (const f of faces) if (f.color) colors.add(f.color);
    }
    assert.equal(colors.size, new Set(shape.planes.map((p) => p.color)).size, name);
  }
});

test('a sticker stays inside its face', () => {
  const square = [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]];
  assert.deepEqual(inset(square, [0, 0, 1], 0.1).map((p) => p.map((v) => Math.round(v * 10) / 10)),
    [[0.1, 0.1, 0], [0.9, 0.1, 0], [0.9, 0.9, 0], [0.1, 0.9, 0]]);
  assert.equal(inset([[0, 0, 0], [0.05, 0, 0], [0.05, 0.05, 0], [0, 0.05, 0]], [0, 0, 1], 0.2), null);
});

test('a shape counts as solved only with every piece the same way round', () => {
  const c = new Cube(3, 'fisher');
  assert.equal(c.isSolved(), true);
  assert.equal(c.apply('M E').isSolved(), false);
  assert.equal(new Cube(3, 'fisher').apply("R L' M'").isSolved(), true); // the whole cube turned over
  // Corners and edges home, two centres turned: a plain cube calls it solved, a shape does not.
  const turned = "M E M' U M E' M' U'";
  assert.equal(new Cube(3).apply(turned).isSolved(), true);
  assert.equal(new Cube(3, 'fisher').apply(turned).isSolved(), false);
  assert.equal(new Cube(3, 'super').apply(turned).isSolved(), false);
});

for (const name of [...Object.keys(SHAPES), 'super'])
  test(name + ' is solved, centres included', () => {
    const n = SHAPES[name] ? SHAPES[name].n : 3;
    for (let i = 0; i < 12; i++) {
      const c = new Cube(n, name).apply(scramble(n, 25).join(' '));
      if (n === 3) c.apply(['M', "E'", 'S2', "M' S"][i % 4]).apply(scramble(3, 6).join(' '));
      const r = ask(c, { method: i % 3 === 2 && n === 3 ? 'layers' : 'short' });
      assert.equal(r.ok, true, r.error);
      assert.equal(r.stages.reduce((sum, st) => sum + st.count, 0), r.moves.length);
      assert.equal(c.apply(r.moves.join(' ')).isSolved(), true);
    }
  });

test('centres alone: any mix of twists a cube can hold is undone', () => {
  const half = "U R L U2 R' L' U R L U2 R' L'";
  for (const moves of [half, "M E M' U M E' M' U'", half + " S M S' F S M' S' F'", "E S E' R E S' E' R' " + half]) {
    const c = new Cube(3, 'super').apply(moves);
    assert.equal(c.isSolved(), false, moves);
    const r = ask(c);
    assert.equal(r.ok, true, r.error);
    if (new Cube(3).apply(moves).isSolved()) assert.deepEqual(r.stages.map((st) => st.label), ['Merkezlerin yönü']);
    assert.equal(c.apply(r.moves.join(' ')).isSolved(), true);
  }
});

// R L U2 R' L' U twice turns the top centre half round and nothing else.
const TOP = "R L U2 R' L' U R L U2 R' L' U", FRONT = "x " + TOP + " x'";

test('a centre whose turn does not show is solved in any of them; one that shows is not', () => {
  const blind = Object.fromEntries([...Object.keys(SHAPES), 'super'].map((k) => [k, [...blindCentres(k)].sort()]).filter(([, list]) => list.length));
  const ends = ['0,-2,0', '0,2,0'];
  assert.deepEqual(blind, { fisher: ends, windmill: ends, ghost: ends, barrel: ['-2,0,0', '0,-2,0', '0,0,-2', '0,0,2', '0,2,0', '2,0,0'] });
  for (const kind of ['ghost', 'fisher', 'windmill', 'barrel']) {
    for (const held of ['', " R L' M'", ' y']) {
      const c = new Cube(3, kind).apply(TOP + held);
      assert.ok(c.isSolved(), kind + held);
      assert.deepEqual(ask(c, { kind }).moves, []);
    }
    assert.equal(new Cube(3, kind).apply(FRONT).isSolved(), kind === 'barrel', kind);
  }
  for (const kind of ['axis', 'octa', 'super']) assert.equal(new Cube(3, kind).apply(TOP).isSolved(), false, kind);
});

test('the solver spares the turns of a centre that do not show', () => {
  for (const kind of ['ghost', 'fisher', 'windmill', 'barrel']) for (let i = 0; i < 4; i++) {
    const c = new Cube(3, kind).apply(scramble(3, 25).join(' '));
    const told = ask(c, { kind }), strict = ask(c);
    assert.ok(told.ok && told.moves.length <= strict.moves.length, kind);
    assert.ok(c.apply(told.moves.join(' ')).isSolved(), kind);
  }
});
