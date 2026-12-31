// The cubes cut to another solid read back from drawn photos of their six turning sides, in any order,
// turned any way and leaning a little; and what is read is what solves the puzzle photographed.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Cube, scramble } from '../src/core/cube.js';
import { SHAPES, pieceFaces, inset } from '../src/core/shapes.js';
import { GROUP, readsShape, readShapePhotos } from '../src/core/shape-photo.js';
import { init, solveAny } from '../src/solver/index.js';
import { shootSolid } from './solid-kit.js';
import { seeded, SEEN } from './shots-kit.js';

const SIDES = [[0, 1, 0], [1, 0, 0], [0, 0, 1], [0, -1, 0], [-1, 0, 0], [0, 0, -1]];
const DIM = Object.fromEntries(Object.entries(SEEN).map(([k, v]) => [k, [v[0] * 0.75, v[1] * 0.68, v[2] * 0.55]]));
const times = (a, b) => a.map((_, i) => { const r = i - (i % 3), c = i % 3; return a[r] * b[c] + a[r + 1] * b[c + 3] + a[r + 2] * b[c + 6]; });
const carry = (m, v) => [0, 3, 6].map((r) => m[r] * v[0] + m[r + 1] * v[1] + m[r + 2] * v[2]);
// Every coloured face of the cube as it is seen: its colour and where its corners are.
const looks = (cube) => cube.cubies.flatMap((c) => c.faces.filter((f) => f.color)
  .map((f) => f.color + f.points.map((p) => carry(c.m, p).map((v) => Math.round(v * 20) + 0).join()).sort().join(' ')));
function mixed(kind, random) {
  const shape = SHAPES[kind], cube = new Cube(shape.n, kind);
  return dressed(cube.apply(scramble(shape.n, undefined, random).join(' ')), shape);
}
function dressed(cube, shape) {
  cube.r = 0;
  for (const c of cube.cubies) {
    c.faces = pieceFaces(shape, c.home).map((f) => ({ ...f, sticker: f.color && inset(f.points, f.normal, 0.055) }));
    for (const f of c.faces) for (const p of f.points) cube.r = Math.max(cube.r, Math.hypot(...p));
  }
  return cube;
}
const shoot = (cube, random, way = {}) => SIDES.map((f) => [random(), f]).sort((a, b) => a[0] - b[0]).map(([, f]) => shootSolid(cube, f, {
  size: 600, fill: 1.61 / cube.r, random, away: 6, noise: 6,
  turn: Math.floor(random() * 4) * Math.PI / 2 + (random() - 0.5) * 0.24, tilt: (random() - 0.5) * 0.12, lean: (random() - 0.5) * 0.12, ...way,
}));

test('the coloured shape cubes are read from photos; those of one metal are not', () => {
  assert.deepEqual(Object.keys(SHAPES).filter(readsShape).sort(),
    ['axis', 'barrel', 'dodeca2', 'fisher', 'fisher4', 'morphix', 'morphix4', 'morphix5', 'octa', 'pyramorphix', 'windmill']);
  assert.equal(readsShape('3x3'), false);
});

Object.keys(SHAPES).filter(readsShape).forEach((kind, k) => test(`a mixed ${kind} is read from six photos, and what solves the reading solves it`, () => {
  const random = seeded(300 + k), cube = mixed(kind, random), { n } = cube;
  const r = readShapePhotos(kind, shoot(cube, random, k % 2 ? { paint: DIM } : {}));
  assert.equal(r.ok, true, r.why);
  if (kind !== 'morphix5') assert.equal(r.guess, false);
  init();
  const read = new Cube(n, kind);
  read.cubies.forEach((c, i) => { c.m = GROUP[r.turns[i]].slice(); });
  const { moves } = solveAny({ n, colors: n <= 3 ? read.facelets('face') : undefined, cubies: read.cubies.map((c) => c.m), twists: true });
  // The reading stands the way it likes: held that way, the puzzle photographed comes out solved to the
  // eye (pieces that look the same may have changed places, a centre may be turned where nobody can see it).
  const mixedUp = cube.cubies.map((c) => c.m), solved = new Set(looks(dressed(new Cube(n, kind), SHAPES[kind])));
  assert.ok(GROUP.some((g) => {
    cube.cubies.forEach((c, i) => { c.m = times(g, mixedUp[i]); });
    cube.apply(moves.join(' '));
    return GROUP.some((h) => {
      const turned = cube.cubies.map((c) => c.m);
      cube.cubies.forEach((c, i) => { c.m = times(h, turned[i]); });
      const same = looks(cube).every((l) => solved.has(l));
      cube.cubies.forEach((c, i) => { c.m = turned[i]; });
      return same;
    });
  }));
}));

test('a photo given twice, and one of another cube among them, are refused', () => {
  const random = seeded(5), cube = mixed('fisher', random), photos = shoot(cube, random);
  assert.equal(readShapePhotos('fisher', [photos[0], photos[0], ...photos.slice(2)]).ok, false);
  const other = shoot(mixed('fisher', random), random);
  assert.equal(readShapePhotos('fisher', [...photos.slice(0, 5), other[5]]).ok, false);
});

test('a picture with no puzzle on it is named', () => {
  const blank = { data: new Uint8ClampedArray(200 * 200 * 4).fill(180), width: 200, height: 200 };
  const r = readShapePhotos('fisher', Array(6).fill(blank));
  assert.deepEqual([r.ok, r.why, r.photo], [false, 'missing', 0]);
});
