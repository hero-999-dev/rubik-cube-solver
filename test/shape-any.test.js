// The puzzles of one metal and the Super Square-1 read back from drawn photos of their sides, in any order,
// turned any way and leaning a little.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Cube, scramble } from '../src/core/cube.js';
import { Twisty, TWISTY } from '../src/core/twisty.js';
import { SHAPES, pieceFaces, inset } from '../src/core/shapes.js';
import { GROUP } from '../src/core/shape-photo.js';
import { reachable } from '../src/core/reach.js';
import { readsFaces, readsWhole, readWhole, shotsFor, solvable } from '../src/core/shape-any.js';
import { markDoubts, swapDoubts, isDoubted } from '../src/core/doubts.js';
import { countMarks, sideKey } from '../src/core/marks.js';
import { solveAny } from '../src/solver/index.js';
import { shootSolid } from './solid-kit.js';
import { seeded } from './shots-kit.js';

const SIDES = [[0, 1, 0], [1, 0, 0], [0, 0, 1], [0, -1, 0], [-1, 0, 0], [0, 0, -1]];
const GOLD = { M: [196, 152, 58] }, SILVER = { M: [176, 180, 188] };
const carry = (m, v) => [0, 3, 6].map((r) => m[r] * v[0] + m[r + 1] * v[1] + m[r + 2] * v[2]);
// The pieces with their stickers, as the drawer wants them.
const dressed = (pieces, metal) => pieces.map(({ m, faces }) => ({ m: m.flat(), faces: faces.map((f) => ({ ...f, color: f.color && (metal ? 'M' : f.color), sticker: f.color && inset(f.points, f.normal, 0.055) })) }));
function shoot(cubies, normals, random, way) {
  const r = Math.max(...cubies.flatMap((c) => c.faces.flatMap((f) => f.points.map((p) => Math.hypot(...p)))));
  return normals.map((f) => [random(), f]).sort((a, b) => a[0] - b[0]).map(([, f]) => shootSolid({ cubies }, f, {
    size: 900, fill: 1.61 / r, random, away: 6, noise: 6, turn: random() * 2 * Math.PI, tilt: (random() - 0.5) * 0.12, lean: (random() - 0.5) * 0.12, ...way,
  }));
}
// Every sticker as it is seen: its colour and where its corners are. seen: only the pieces with so many stickers.
const looks = (cubies, seen = 1) => cubies.filter((c) => c.faces.filter((f) => f.color).length >= seen)
  .flatMap((c) => c.faces.filter((f) => f.color).map((f) => [f.color, f.points.map((p) => carry(c.m, p))]));
const key = ([color, points], g) => color + points.map((p) => carry(g, p).map((v) => Math.round(v * 20) + 0).join()).sort().join(' ');
// Whether the two look the same, one of them held in some other way.
function alike(a, b, ways, seen) {
  const there = new Set(looks(b, seen).map((l) => key(l, GROUP[0]))), here = looks(a, seen);
  return ways.some((g) => here.every((l) => there.has(key(l, g))));
}

test('which puzzles are read so, and from how many photos', () => {
  const kinds = [...Object.keys(SHAPES), ...Object.keys(TWISTY)].filter(readsFaces).sort();
  assert.deepEqual(kinds, ['ghost', 'mirror4', 'mirror5', 'mirror6', 'mirror7', 'mirrorpyra', 'supersquare1']);
  assert.deepEqual(kinds.map(shotsFor), [6, 6, 6, 6, 6, 4, 6]);
  assert.ok(readsWhole('fisher') && !readsFaces('fisher') && !readsWhole('3x3') && !readsWhole('mirror2'));
});

const cubeOf = (kind, turns) => dressed(new Cube(SHAPES[kind].n, kind).cubies.map((c, i) => ({ m: turns(c, i), faces: pieceFaces(SHAPES[kind], c.home) })), true);
const standing = (kind, turns) => { const c = new Cube(SHAPES[kind].n, kind); c.cubies.forEach((p, i) => { p.m = GROUP[turns[i]].slice(); }); return c; };
// The places of cube a where b looks different, a held as it agrees best: { g: how it is held, wrong: [place in b] }.
const placeOf = (c) => carry(c.m, c.home).map((v) => v + 0).join();
function differ(kind, a, b) {
  const sides = (c, g) => pieceFaces(SHAPES[kind], c.home).filter((f) => f.color).map((f) => key(['', f.points.map((p) => carry(c.m, p))], g)).sort().join('|');
  const there = new Map(b.cubies.map((c) => [placeOf(c), sides(c, GROUP[0])]));
  return GROUP.map((g) => ({ g, wrong: a.cubies.map((c) => [carry(g, carry(c.m, c.home)).map((v) => v + 0).join(), sides(c, g)]).filter(([at, look]) => there.get(at) !== look).map(([at]) => at) }))
    .reduce((x, y) => (y.wrong.length < x.wrong.length ? y : x));
}
// What solves the cube as it was read, made on the one photographed, held the same way.
function solves(kind, read, mixed, g) {
  const r = solveAny({ n: read.n, cubies: read.cubies.map((c) => c.m) }), source = new Cube(mixed.n, kind);
  assert.equal(r.ok, true, r.error);
  source.cubies.forEach((c, i) => { c.m = [0, 1, 2].flatMap((row) => [0, 1, 2].map((k) => [0, 1, 2].reduce((sum, j) => sum + g[row * 3 + j] * mixed.cubies[i].m[j * 3 + k], 0) + 0)); });
  assert.equal(source.isSolved(), false);
  return source.apply(Array.isArray(r.moves) ? r.moves.join(' ') : r.moves).isSolved();
}
for (const kind of ['ghost', 'mirror4', 'mirror6', 'mirror7']) test(`a mixed ${kind} is read from six photos`, () => {
  const random = seeded(1), { n, silver } = SHAPES[kind], mixed = new Cube(n, kind).apply(scramble(n, undefined, random).join(' '));
  const truth = cubeOf(kind, (_, i) => mixed.cubies[i].m), r = readWhole(kind, shoot(truth, SIDES, random, { paint: silver ? SILVER : GOLD }));
  assert.equal(r.ok, true, r.why);
  assert.notEqual(reachable(standing(kind, r.turns)), false, 'turns can solve it');
  const read = cubeOf(kind, (_, i) => GROUP[r.turns[i]]);
  if (kind === 'ghost') { assert.ok(alike(truth, read, GROUP)); return; }
  // On the big mirror cubes a centre's height is hard to tell from the front: one may be wrong, but never unmarked.
  const cube = standing(kind, r.turns), { g, wrong } = differ(kind, mixed, cube), marked = new Set(r.doubts.map((i) => placeOf(cube.cubies[i])));
  assert.deepEqual(wrong.filter((at) => !marked.has(at)), [], 'wrong, and not marked');
  assert.equal(r.guess, r.doubts.length > 0);
  assert.equal(wrong.length, 0, 'these photos are clear enough');
  assert.ok(solves(kind, cube, mixed, g), 'what solves the reading solves the cube photographed');
});

test('one photo far less sharp than the others: the middles on it are right, or marked', () => {
  // Held straight, and one of the six lies along the rows of the picture: its edges fall on whole points.
  const kind = 'mirror6', random = seeded(5), mixed = new Cube(6, kind).apply(scramble(6, undefined, random).join(' '));
  const r = readWhole(kind, shoot(cubeOf(kind, (_, i) => mixed.cubies[i].m), SIDES, random, { paint: GOLD, tilt: 0, lean: 0 }));
  assert.equal(r.ok, true, r.why);
  const cube = standing(kind, r.turns), marked = new Set(r.doubts.map((i) => placeOf(cube.cubies[i])));
  assert.deepEqual(differ(kind, mixed, cube).wrong.filter((at) => !marked.has(at)), [], 'wrong, and not marked');
});

// Hardly mixed, its sides can take each other's names, and the camera can take a wrong height for right.
for (const [kind, seed, moves] of [['mirror5', 3, 'U'], ['mirror4', 34, 'L2'], ['mirror4', 13, 'D2']]) test(`a ${kind} ${moves} away from solved: right, or marked`, () => {
  const random = seeded(seed), mixed = new Cube(SHAPES[kind].n, kind).apply(moves);
  const r = readWhole(kind, shoot(cubeOf(kind, (_, i) => mixed.cubies[i].m), SIDES, random, { paint: GOLD, away: 6, tilt: (random() - 0.5) * 0.12, lean: (random() - 0.5) * 0.12 }));
  assert.equal(r.ok, true, r.why);
  const cube = standing(kind, r.turns), marked = new Set(r.doubts.map((i) => placeOf(cube.cubies[i]))), { wrong } = differ(kind, mixed, cube);
  assert.deepEqual(wrong.filter((at) => !marked.has(at)), [], 'wrong, and not marked');
  assert.ok(wrong.length <= 8, 'the sides are laid rightly');
});

test('a mirror cube with stickers put on askew: what is wrong is marked, and changing marked pieces about leads to the right cube', () => {
  const kind = 'mirror4', random = seeded(2), mixed = new Cube(4, kind).apply(scramble(4, undefined, random).join(' '));
  const truth = cubeOf(kind, (_, i) => mixed.cubies[i].m);
  for (const f of truth.flatMap((c) => c.faces)) {
    const by = f.normal.map((v) => (Math.abs(v) > 0.5 ? 0 : (random() - 0.5) * 0.02));
    if (f.sticker) f.sticker = f.sticker.map((p) => p.map((v, k) => v + by[k]));
  }
  const r = readWhole(kind, shoot(truth, SIDES, random, { paint: GOLD }));
  assert.equal(r.ok, true, r.why);
  const cube = standing(kind, r.turns);
  markDoubts(cube, r.doubts);
  const sides = r.doubts.reduce((sum, i) => sum + pieceFaces(SHAPES[kind], cube.cubies[i].home).filter((f) => f.color).length, 0);
  assert.equal(countMarks(cube).doubt, sides, 'every side of a piece in doubt is marked');
  let now = differ(kind, mixed, cube);
  assert.ok(now.wrong.length > 0 && r.guess);
  // As the user would: a wrong one is changed with a marked one until it is right.
  const at = (place) => cube.cubies.findIndex((c) => placeOf(c) === place), name = (i) => sideKey(i, pieceFaces(SHAPES[kind], cube.cubies[i].home).find((f) => f.color).normal);
  for (let left = now.wrong.length; left; left = now.wrong.length) {
    const place = now.wrong[0];
    assert.ok(isDoubted(cube, name(at(place))), 'wrong, and not marked');
    for (const other of now.wrong.slice(1)) {
      assert.ok(swapDoubts(cube, name(at(place)), name(at(other))));
      if (!differ(kind, mixed, cube).wrong.includes(place)) break;
      swapDoubts(cube, name(at(place)), name(at(other)));
    }
    now = differ(kind, mixed, cube);
    assert.ok(now.wrong.length < left, 'nearer to the right one');
  }
  assert.equal(countMarks(cube).doubt, sides, 'still marked: nobody said that they are right');
  assert.ok(solves(kind, cube, mixed, now.g), 'what solves it solves the cube photographed');
});

const twisty = (p, metal) => dressed(p.cubies.map((c) => ({ m: c.m, faces: c.faces })), metal);
test('a mixed Mirror Pyraminx is read from four photos', () => {
  const random = seeded(3), p = new Twisty('mirrorpyra'), keys = [...p.def.solve, ...p.def.loose];
  for (let i = 0; i < 30; i++) p.applyParsed(p.parse(keys[Math.floor(random() * keys.length)]));
  const r = readWhole('mirrorpyra', shoot(twisty(p, true), p.def.planes.map((f) => f.n), random, { paint: GOLD }));
  assert.equal(r.ok, true, r.why);
  assert.equal(r.guess, false);
  assert.ok(alike(twisty(p, true), twisty(new Twisty('mirrorpyra').setState(r.state), true), p.built.group.map((g) => g.flat())));
});

test('polished metal, white on one photo and nearly black on the next, is read as a guess', () => {
  const random = seeded(2), { n } = SHAPES.ghost, mixed = new Cube(n, 'ghost').apply(scramble(n, undefined, random).join(' '));
  const truth = cubeOf('ghost', (_, i) => mixed.cubies[i].m), r = readWhole('ghost', shoot(truth, SIDES, random, { paint: SILVER, shine: 1.6, noise: 1 }));
  assert.equal(r.ok, true, r.why);
  const there = new Set(looks(cubeOf('ghost', (_, i) => GROUP[r.turns[i]])).map((l) => key(l, GROUP[0])));
  const wrong = Math.min(...GROUP.map((g) => looks(truth).filter((l) => !there.has(key(l, g))).length));
  assert.ok(wrong <= 6, `${wrong} stickers wrong`);
  if (wrong) assert.equal(r.guess, true, 'sure, and wrong');
  assert.notEqual(reachable(standing('ghost', r.turns)), false, 'turns can solve it');
  const p = new Twisty('mirrorpyra'), keys = [...p.def.solve, ...p.def.loose];
  for (let i = 0; i < 30; i++) p.applyParsed(p.parse(keys[Math.floor(random() * keys.length)]));
  const q = readWhole('mirrorpyra', shoot(twisty(p, true), p.def.planes.map((f) => f.n), random, { paint: GOLD, shine: 1.6, noise: 1 }));
  assert.equal(q.ok, true, q.why);
  if (!q.guess) assert.ok(alike(twisty(p, true), twisty(new Twisty('mirrorpyra').setState(q.state), true), p.built.group.map((g) => g.flat())), 'sure, and wrong');
});

test('two centres taken for each other are put right, for no turn could have swapped them', () => {
  const plain = new Cube(4, 'mirror4'), turns = plain.cubies.map(() => 0), centres = plain.cubies.map((c, i) => i).filter((i) => plain.cubies[i].home[1] === 3 && Math.abs(plain.cubies[i].home[0]) === 1 && Math.abs(plain.cubies[i].home[2]) === 1);
  const to = (i, j) => GROUP.findIndex((g) => carry(g, plain.cubies[i].home).join() === plain.cubies[j].home.join());
  const [a, b] = centres;
  turns[a] = to(a, b); turns[b] = to(b, a);
  assert.equal(reachable(standing('mirror4', turns)), false);
  const right = solvable('mirror4', turns), cube = (t) => cubeOf('mirror4', (_, i) => GROUP[t[i]]);
  assert.equal(reachable(standing('mirror4', right)), true);
  assert.ok(alike(cube(turns), cube(right), [GROUP[0]]), 'and it looks the same');
});

test('a mixed Super Square-1 is read from six photos', () => {
  const random = seeded(8), p = new Twisty('supersquare1').apply('(-3,2,1,4) / (-4,0,-3,0) / (-3,4,6,3) / (6,5,-4,6) / (3,1,0,6) /');
  const r = readWhole('supersquare1', shoot(twisty(p), p.def.planes.map((f) => f.n), random, { fill: 1.15 }));
  assert.equal(r.ok, true, r.why);
  assert.equal(r.guess, false);
  assert.ok(alike(twisty(p), twisty(new Twisty('supersquare1').setState(r.state)), p.built.group.map((g) => g.flat())));
});

test('photos of another puzzle, and of nothing, are refused', () => {
  const random = seeded(5), p = new Twisty('skewb');
  for (const k of p.def.solve.slice(0, 6)) p.applyParsed(p.parse(k));
  const photos = shoot(twisty(p), SIDES, random, {});
  assert.equal(readWhole('supersquare1', photos).ok, false);
  const blank = { data: new Uint8ClampedArray(200 * 200 * 4).fill(180), width: 200, height: 200 };
  for (const kind of ['ghost', 'mirror4', 'mirrorpyra', 'supersquare1']) assert.equal(readWhole(kind, Array(shotsFor(kind)).fill(blank)).ok, false, kind);
});

test('a solved 4x4 mirror cube, whose layers are nearly of one thickness, has its sides laid rightly', () => {
  const truth = cubeOf('mirror4', () => GROUP[0]), r = readWhole('mirror4', shoot(truth, SIDES, seeded(33), { paint: SHAPES.mirror4.silver ? SILVER : GOLD }));
  assert.equal(r.ok, true, r.why);
  assert.ok(alike(truth, cubeOf('mirror4', (_, i) => GROUP[r.turns[i]]), GROUP, 2), 'corners and edges');
});

test('a solved Super Square-1 is read, and not as a guess', () => {
  const p = new Twisty('supersquare1'), r = readWhole('supersquare1', shoot(twisty(p), p.def.planes.map((f) => f.n), seeded(6), { fill: 1.15 }));
  assert.equal(r.ok, true, r.why);
  assert.equal(r.guess, false);
  assert.ok(alike(twisty(p), twisty(new Twisty('supersquare1').setState(r.state)), p.built.group.map((g) => g.flat())));
});

test('a side photographed twice and another not at all: refused', () => {
  const random = seeded(1), mixed = new Cube(4, 'mirror4').apply(scramble(4, undefined, random).join(' '));
  const mirror = shoot(cubeOf('mirror4', (_, i) => mixed.cubies[i].m), SIDES, random, { paint: SHAPES.mirror4.silver ? SILVER : GOLD });
  mirror[5] = mirror[1];
  assert.equal(readWhole('mirror4', mirror).why, 'fit');
  const p = new Twisty('supersquare1').apply('(-3,2,1,4) / (-4,0,-3,0) / (-3,4,6,3) / (6,5,-4,6) / (3,1,0,6) /');
  const square = shoot(twisty(p), p.def.planes.map((f) => f.n), seeded(20), { fill: 1.15 });
  square[5] = square[0];
  const r = readWhole('supersquare1', square);
  assert.ok(!r.ok || r.guess, 'refused, or said to be a guess');
});
