// More photos than a puzzle has faces: the photos that show the same face are found, so that one
// can be kept for each face. The photos are drawn here.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Cube } from '../src/core/cube.js';
import { Twisty } from '../src/core/twisty.js';
import { findFace } from '../src/core/stickers.js';
import { faceColors } from '../src/core/colors.js';
import { rotateFace } from '../src/core/validate.js';
import { photoModel } from '../src/core/layout.js';
import { readShot } from '../src/core/shots.js';
import { findPictureFace, cutTiles, turnTile, stickersNow } from '../src/core/picture.js';
import { colourGap, squareTurns, slotTurns, sameFace, alike, groupsOf, tilesTurned, samePicture, levelled } from '../src/core/pick.js';
import { shoot as shootFace, seeded } from './shots-kit.js';
import { rng, pictures, shoot, mixed } from './picture-shots.js';
import { FONTS, layoutOf, digitFaces } from './sudoku-shots.js';

test('the four ways a square face lies', () => {
  for (const n of [2, 3, 5]) {
    const ways = squareTurns(n), cells = Array.from({ length: n * n }, (_, i) => i);
    assert.equal(ways.length, 4);
    assert.deepEqual(ways[0], cells);
    // Each way is the face turned clockwise once more, as validate.js turns a face.
    for (let q = 0; q < 4; q++) assert.deepEqual(ways[q].map((from) => cells[from]), rotateFace(cells, n, q), `${n}: ${q}`);
  }
});

test('the ways a face of any shape lies on itself', () => {
  const square = [];
  for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) square.push([x, y]);
  assert.equal(slotTurns(square).length, 4);
  const triangle = [0, 1, 2].map((k) => [Math.cos((2 * Math.PI * k) / 3), Math.sin((2 * Math.PI * k) / 3)]);
  assert.equal(slotTurns(triangle).length, 3);
  const five = [[0, 0], ...[0, 1, 2, 3, 4].map((k) => [Math.cos((2 * Math.PI * k) / 5), Math.sin((2 * Math.PI * k) / 5)])];
  assert.equal(slotTurns(five).length, 5);
  assert.equal(slotTurns([[0, 0], [1, 0], [3, 1]]).length, 1);
  assert.equal(slotTurns([[0, 0], [2, 0], [0, 1], [2, 1]]).length, 2); // a rectangle
  for (const way of slotTurns(square)) assert.deepEqual([...way].sort((a, b) => a - b), square.map((_, i) => i));
});

test('colours under another light are one colour, two colours are not', () => {
  const red = [172, 34, 38], orange = [226, 104, 36], white = [212, 214, 206], yellow = [214, 190, 52];
  const dim = (c, k) => c.map((v) => v * k);
  for (const c of [red, orange, white, yellow]) assert.ok(colourGap(c, dim(c, 0.7)) < 0.1, String(c));
  assert.ok(colourGap(red, orange) > 0.1);
  assert.ok(colourGap(white, yellow) > 0.1);
  assert.ok(colourGap(orange, yellow) > 0.1);
});

test('the same things are put together', () => {
  assert.deepEqual(groupsOf([1, 11, 2, 21, 12, 5], (a, b) => a % 10 === b % 10), [[0, 1, 3], [2, 4], [5]]);
  assert.deepEqual(groupsOf([], () => true), []);
  // a is b and b is c: one group, though a is not c.
  assert.deepEqual(groupsOf([1, 2, 3], (a, b) => Math.abs(a - b) === 1), [[0, 1, 2]]);
});

// A face of a plain cube drawn head-on: table, dark body, its stickers.
const SEEN = { W: [212, 214, 206], Y: [214, 190, 52], R: [172, 34, 38], O: [226, 104, 36], G: [38, 142, 78], B: [30, 72, 162] };
function plainPhoto(face, light, cast, random) {
  const size = 420, data = new Uint8ClampedArray(size * size * 4);
  const n = Math.round(Math.sqrt(face.length)), pitch = 294 / n, side = Math.round(pitch * 0.9);
  const at = (x, y) => {
    if (x < 58 || y < 58 || x >= 362 || y >= 362) return [228, 206, 176];
    const col = Math.floor((x - 66) / pitch), row = Math.floor((y - 66) / pitch);
    if (col < 0 || row < 0 || col >= n || row >= n || x - 66 - col * pitch >= side || y - 66 - row * pitch >= side) return [34, 30, 28];
    return SEEN[face[row * n + col]];
  };
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const c = at(x, y), o = (y * size + x) * 4;
      for (let i = 0; i < 3; i++) data[o + i] = c[i] * light * cast[i] + (random() - 0.5) * 8;
      data[o + 3] = 255;
    }
  return { data, width: size, height: size };
}

test('fourteen photos of a mixed 3x3 show six faces', () => {
  const random = seeded(21);
  const colors = new Cube(3).apply("R U F' L2 D B' R2 U' F D2 L B2 U R' F2 D' L' B U2 R").facelets();
  const faces = [0, 1, 2, 3, 4, 5].map((f) => colors.slice(f * 9, f * 9 + 9));
  // Which face each photo shows: every face once, and eight of them once more, turned and under another light.
  const shows = [0, 1, 2, 0, 3, 4, 2, 5, 1, 5, 3, 0, 4, 2];
  const read = shows.map((f, i) => {
    const image = plainPhoto(rotateFace(faces[f], 3, i % 4), 0.62 + random() * 0.4, [0.94 + random() * 0.12, 1, 0.88 + random() * 0.2], random);
    const grid = findFace(image);
    return faceColors(image, grid, 3);
  });
  assert.ok(read.every((r) => r.ok && r.n === 3));
  const groups = groupsOf(read, (a, b) => sameFace(a.cells, b.cells, squareTurns(3)));
  assert.equal(groups.length, 6);
  for (const g of groups) assert.equal(new Set(g.map((i) => shows[i])).size, 1, String(g));
});

test('a solved cube has six faces too, and a face seen in part is still that face', () => {
  const one = (rgb) => Array.from({ length: 9 }, () => rgb);
  const faces = Object.values(SEEN).map(one);
  const lists = [...faces, ...faces.map((f) => f.map((c, i) => (i === 4 ? null : c.map((v) => v * 0.8))))];
  assert.equal(groupsOf(lists, (a, b) => sameFace(a, b, squareTurns(3))).length, 6);
  // Too little seen in both: not said to be the same.
  const few = faces[0].map((c, i) => (i < 4 ? c : null));
  assert.equal(sameFace(faces[0], few, squareTurns(3)), false);
});

test('more photos than a twisty puzzle has faces show its faces', () => {
  for (const kind of ['megaminx', 'pyraminx', 'skewb', 'domino', 'cuboid344']) {
    const model = photoModel(kind), rnd = seeded(kind.length * 31 + 5);
    const random = Math.random;
    Math.random = rnd;
    let rs;
    try {
      const p = new Twisty(kind);
      p.apply(p.scramble().join(' '));
      rs = p.state;
    } finally {
      Math.random = random;
    }
    // Every face once, and the first four once more, the photo turned another way.
    const shows = [...model.planes.map((_, i) => i), 0, 1, 2, 3];
    const reads = shows.map((i) => readShot(shootFace(model, rs, model.planes[i].n, { turn: (rnd() - 0.5) * 2.4, tilt: 0.06, random: rnd }), model));
    assert.ok(reads.every((r) => r.ok), kind);
    const ways = model.classes.map((c) => slotTurns(model.planes[c.ref].slots.map((s) => s.xy)));
    const groups = groupsOf(reads, (a, b) => a.cls === b.cls && sameFace(a.colors, b.colors, ways[a.cls]));
    assert.equal(groups.length, model.planes.length, kind);
    for (const g of groups) assert.equal(new Set(g.map((i) => shows[i])).size, 1, `${kind}: ${g}`);
  }
});

// The faces of a mixed cube with pictures on it: every face once and some once more, each photo
// turned its own way, under its own light. Returns the tiles of each photo's face, as found in it.
function tileFaces(pics, rand, shows) {
  const now = stickersNow(mixed(rand)), turn = (tile) => turnTile(tile);
  const cut = shows.map((f, i) => {
    // The first photos a little askew, as a hand holds a camera.
    const { image } = shoot(pics, now.slice(f * 9, f * 9 + 9), { quarter: (i * 3 + f) % 4, rand, light: 0.86 + rand() * 0.28, sway: i < 3 ? 3 : 0 });
    const face = findPictureFace(image);
    assert.ok(face && !face.whole, 'photo ' + i);
    return cutTiles(image, face);
  });
  return levelled(cut, turn).map((tiles) => ({ tiles, turns: tilesTurned(tiles, turn) }));
}

test('twelve photos of a mixed picture cube show six faces', () => {
  const shows = [2, 0, 1, 2, 3, 4, 0, 5, 5, 3, 1, 4];
  for (const seed of [11, 12]) {
    const faces = tileFaces(pictures(seed), rng(seed * 3), shows);
    const groups = groupsOf(faces, (a, b) => samePicture(a.turns, b.tiles));
    assert.equal(groups.length, 6, 'pictures ' + seed);
    for (const g of groups) assert.equal(new Set(g.map((i) => shows[i])).size, 1, `pictures ${seed}: ${g}`);
  }
});

test('ten photos of a mixed Sudoku cube show six faces', () => {
  const shows = [2, 0, 1, 3, 4, 5, 2, 0, 4, 1];
  // Digits of seven bars are the ones most alike: an 8 and a 0 differ by one bar.
  for (const [seed, font] of [[2, 'bars'], [3, 'bars'], [3, 'leaning']]) {
    const pics = digitFaces(layoutOf(seed), FONTS[font]);
    const faces = tileFaces(pics, rng(seed * 17), shows);
    const groups = groupsOf(faces, (a, b) => samePicture(a.turns, b.tiles));
    assert.equal(groups.length, 6, `layout ${seed} ${font}`);
    for (const g of groups) assert.equal(new Set(g.map((i) => shows[i])).size, 1, `layout ${seed}: ${g}`);
  }
});

test('a picture is like itself and unlike another', () => {
  const a = [Float32Array.from([1, 2, 3, 4]), Float32Array.from([8, 6, 4, 2])];
  const b = [Float32Array.from([4, 3, 2, 1]), Float32Array.from([2, 4, 6, 8])];
  assert.ok(alike(a, a) > 0.999);
  assert.ok(alike(a, a.map((tile) => tile.map((v) => v * 0.7 + 10))) > 0.999);
  assert.ok(alike(a, b) < 0);
});

test('what all tiles have in common is taken off, whichever way a tile lies', () => {
  const turn = (tile) => Float32Array.from([tile[2], tile[0], tile[3], tile[1]]); // 2 by 2, clockwise
  const faces = [[Float32Array.from([9, 1, 1, 1]), Float32Array.from([9, 1, 1, 2])], [Float32Array.from([9, 1, 2, 1]), Float32Array.from([9, 3, 1, 1])]];
  const flat = levelled(faces, turn), turned = levelled(faces.map((tiles) => tiles.map(turn)), turn);
  flat.forEach((tiles, f) => tiles.forEach((tile, i) => turn(tile).forEach((v, k) => assert.ok(Math.abs(v - turned[f][i][k]) < 1e-5))));
  assert.deepEqual(levelled([], turn), []);
});
