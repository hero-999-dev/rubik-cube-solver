import test from 'node:test';
import assert from 'node:assert/strict';
import { Cube, scramble } from '../src/core/cube.js';
import { findFace, findStickers } from '../src/core/stickers.js';
import { faceColors, nameColors, sideOf, colourKinds, greyish, seenColors } from '../src/core/colors.js';
import { fitFaces, layouts, rotateFace, isValid, piecesOf, usualColors } from '../src/core/validate.js';
import { solveAny, init } from '../src/solver/index.js';

const MOVES = "R U F' L2 D B' R2 U' F D2 L B2 U R' F2 D' L' B U2 R";
const truth = () => new Cube(3).apply(MOVES).facelets();
// The six faces as six photos show them: each turned by its own number of quarter turns.
const TURNS = [1, 3, 2, 0, 1, 2];
const photosOf = (colors, turns = TURNS) => [0, 1, 2, 3, 4, 5].map((f) => rotateFace(colors.slice(f * 9, f * 9 + 9), 3, turns[f]));

function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// What a camera makes of the six colours, not the round numbers the reader holds as usual.
const SEEN = { W: [212, 214, 206], Y: [214, 190, 52], R: [172, 34, 38], O: [226, 104, 36], G: [38, 142, 78], B: [30, 72, 162] };
// A face drawn head-on: table, dark body, its stickers. light: how bright the photo is;
// paint: the colours as the camera sees them; cast: what the lamp does to red, green and blue; noise: grain; glint: a white spot on each sticker.
// What the light does across one photo: slope { by, angle }: it falls off from one side to the
// other; shadow { angle, at, soft, dark }: a band of shade over a part of the face, its border
// `soft` pixels wide; glare { x, y, r, by }: a pale patch of reflected light; contrast: values
// pulled toward middle grey (below 1) or away from it; gamma: the camera's exposure curve bent.
// outer: how many times as wide as the others the outer rows are; near: how much nearer the camera the
// top right of the face is than its bottom left, which makes rows and columns lean.
function picture(face, { paint = SEEN, body = [34, 30, 28], light = 1, cast = [1, 1, 1], noise = 0, glint = false, random = seeded(7), slope = null, shadow = null, glare = null, contrast = 1, gamma = 1, outer = 1, near = 0 } = {}) {
  const width = 600, height = 600, data = new Uint8ClampedArray(width * height * 4);
  const n = Math.round(Math.sqrt(face.length)), pitch = 420 / n, side = Math.round(pitch * 128 / 140);
  const part = (v) => Math.round(v * side / 128);
  // What is drawn, before the light: a value below zero is a spot that shines by itself.
  const raw = new Float32Array(width * height * 3);
  const fill = (x0, y0, x1, y1, rgb, lit = true) => {
    for (let y = y0; y < y1; y++)
      for (let x = x0; x < x1; x++) {
        const p = (y * width + x) * 3;
        for (let ch = 0; ch < 3; ch++) raw[p + ch] = lit ? rgb[ch] * light * cast[ch] : -rgb[ch];
      }
  };
  fill(0, 0, width, height, [228, 206, 176]);
  fill(84, 84, 516, 516, body);
  if (outer !== 1 || near) {
    const inner = 420 / (n - 2 + 2 * outer), gap = 12 / 140 * inner;
    const edges = Array.from({ length: n + 1 }, (_x, i) => (i === 0 ? 0 : i === n ? 420 : inner * (outer + i - 1)));
    const cell = (v) => { for (let i = 0; i < n; i++) if (v >= edges[i] + gap / 2 && v < edges[i + 1] - gap / 2) return i; return -1; };
    for (let y = 60; y < 540; y++)
      for (let x = 60; x < 540; x++) {
        const u = (x - 300) / 210, v = (y - 300) / 210, w = 1 + near * (u - v) / 2;
        const a = 210 * (1 + u * w), b = 210 * (1 + v * w);
        if (a < -10 || b < -10 || a > 430 || b > 430) continue;
        const c = cell(a), q = cell(b);
        fill(x, y, x + 1, y + 1, c < 0 || q < 0 ? body : paint[face[q * n + c]]);
      }
  } else face.forEach((letter, i) => {
    const x = 96 + Math.round(pitch * (i % n)), y = 96 + Math.round(pitch * Math.floor(i / n));
    fill(x, y, x + side, y + side, paint[letter]);
    if (glint) fill(x + part(70), y + part(20), x + part(96), y + part(44), [250, 250, 250], false);
  });
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      let k = 1, add = 0;
      if (slope) k *= 1 + slope.by * ((x * Math.cos(slope.angle) + y * Math.sin(slope.angle)) / width - 0.5 * (Math.cos(slope.angle) + Math.sin(slope.angle)));
      if (shadow) {
        const d = ((x - 300) * Math.cos(shadow.angle) + (y - 300) * Math.sin(shadow.angle) - shadow.at) / shadow.soft;
        k *= 1 - (1 - shadow.dark) * Math.min(1, Math.max(0, 0.5 + d));
      }
      if (glare) add = glare.by * 255 * Math.exp(-((x - glare.x) ** 2 + (y - glare.y) ** 2) / (2 * glare.r * glare.r));
      const p = (y * width + x) * 3, q = (y * width + x) * 4;
      for (let ch = 0; ch < 3; ch++) {
        let v = raw[p + ch];
        v = v < 0 ? -v : v * k + add;
        v = (v - 128) * contrast + 128;
        if (gamma !== 1) v = 255 * Math.max(0, v / 255) ** gamma;
        data[q + ch] = v + (random() - 0.5) * 2 * noise;
      }
      data[q + 3] = 255;
    }
  return { data, width, height };
}
const LIGHTS = [
  { light: 1, cast: [1, 1, 1] },
  { light: 0.62, cast: [1, 1, 1] },
  { light: 0.9, cast: [1.06, 1, 0.86] },   // a warm lamp
  { light: 0.75, cast: [0.94, 1, 1.08] },  // daylight from a window
  { light: 0.84, cast: [1, 0.97, 0.92] },
  { light: 0.7, cast: [1.04, 1, 0.95] },
];
const read = (faces, more = {}) => faces.map((face, f) => {
  const image = picture(face, { ...LIGHTS[f], ...more, random: seeded(11 + f) });
  return faceColors(image, findStickers(image));
});

test('faces said to be in their places are turned until the pieces are a cube', () => {
  const colors = truth();
  const r = fitFaces(photosOf(colors), 3, { placed: true });
  assert.equal(r.ok, true);
  assert.deepEqual(r.colors, colors);
  assert.deepEqual([r.ways, r.free, r.swap], [1, false, null]);
  assert.deepEqual(r.order, [0, 1, 2, 3, 4, 5]);
  assert.deepEqual(r.turns, TURNS.map((k) => (4 - k) % 4));
});

test('faces in no order find their places from the pieces, the first one lying on top', () => {
  const colors = truth();
  const faces = photosOf(colors, [0, 3, 2, 1, 1, 2]);
  const order = [0, 4, 2, 5, 1, 3]; // which face each photo shows
  const r = fitFaces(order.map((f) => faces[f]), 3);
  assert.equal(r.ok, true);
  assert.deepEqual(r.colors, colors);
  assert.deepEqual([r.ways, r.free, r.swap], [1, true, null]);
  assert.deepEqual(r.order.map((k) => order[k]), [0, 1, 2, 3, 4, 5]);
});

test('marks that do not fit the pieces are left for the places the pieces give', () => {
  const colors = truth();
  const faces = photosOf(colors, [0, 3, 2, 1, 1, 2]);
  const r = fitFaces([faces[0], faces[2], faces[1], faces[3], faces[4], faces[5]], 3, { placed: true });
  assert.equal(r.ok, true);
  assert.equal(r.free, true);
  assert.deepEqual(r.colors, colors);
});

test('two colours taken for each other are changed back when a doubt names them', () => {
  const colors = truth();
  const faces = photosOf(colors);
  const a = [0, 0], b = [1, faces[1].findIndex((l, i) => i !== 4 && l !== faces[0][0])];
  const other = [2, faces[2].findIndex((l, i) => i !== 4 && l !== faces[3][8])];
  [faces[a[0]][a[1]], faces[b[0]][b[1]]] = [faces[b[0]][b[1]], faces[a[0]][a[1]]];
  assert.deepEqual(fitFaces(faces, 3, { placed: true }).problem, 'unreachable');
  const r = fitFaces(faces, 3, { placed: true, doubts: [[other, [3, 8]], [a, b]] });
  assert.equal(r.ok, true);
  assert.deepEqual(r.colors, colors);
  assert.deepEqual([r.free, r.swap], [false, 1]);
});

test('a reading that has not nine of every colour is told so', () => {
  const faces = photosOf(truth());
  const i = faces[1].findIndex((l, k) => k !== 4 && l !== faces[0][0]);
  faces[1][i] = faces[0][0];
  const r = fitFaces(faces, 3, { placed: true });
  assert.deepEqual([r.ok, r.problem], [false, 'counts']);
  assert.equal(r.counts[faces[0][0]], 10);
  assert.equal(layouts(photosOf(truth()), 3, true).length, 1);
});

test('six drawn photos under six lights are read to the cube they show', () => {
  const colors = truth();
  const faces = photosOf(colors);
  const seen = read(faces, { noise: 6 });
  assert.deepEqual(seen.map((s) => [s.ok, s.guessed]), faces.map(() => [true, 0]));
  const named = nameColors(seen.map((s) => s.cells));
  assert.equal(named.ok, true);
  assert.deepEqual(named.faces, faces);
  assert.equal(named.doubts.length, 8);
  const r = fitFaces(named.faces, 3, { placed: true, doubts: named.doubts.map((d) => [d.a, d.b]) });
  assert.deepEqual(r.colors, colors);
  assert.equal(r.swap, null);
});

test('a glint on every sticker does not move its colour', () => {
  const faces = photosOf(truth());
  const named = nameColors(read(faces, { glint: true, light: 1 }).map((s) => s.cells));
  assert.deepEqual(named.faces, faces);
});

test('a sticker the finder lost is read where its row and column cross', () => {
  const faces = photosOf(truth());
  const image = picture(faces[2], LIGHTS[2]);
  const found = findStickers(image);
  const whole = faceColors(image, found);
  found.cells[0][2] = { ...found.cells[0][2], x: NaN, y: NaN };
  found.cells[1][0] = { ...found.cells[1][0], x: NaN, y: NaN };
  const filled = faceColors(image, found);
  assert.deepEqual([filled.ok, filled.guessed], [true, 2]);
  filled.cells.forEach((cell, i) => cell.forEach((v, ch) => assert.ok(Math.abs(v - whole.cells[i][ch]) < 3, 'cell ' + i)));
  assert.equal(faceColors(image, { ok: false }).ok, false);
});

test('unmarked photos in any order give a cube that is the same cube', () => {
  const colors = truth();
  const faces = photosOf(colors, [0, 1, 3, 2, 0, 3]);
  const order = [0, 3, 5, 1, 4, 2];
  const seen = order.map((f, k) => {
    const image = picture(faces[f], { ...LIGHTS[k], noise: 4, random: seeded(40 + k) });
    return faceColors(image, findStickers(image));
  });
  const named = nameColors(seen.map((s) => s.cells));
  const r = fitFaces(named.faces, 3, { doubts: named.doubts.map((d) => [d.a, d.b]) });
  assert.equal(r.ok, true);
  assert.deepEqual(r.colors, colors);
  assert.ok(isValid(r.colors, 3));
});

test('the same face photographed twice is named, not guessed at', () => {
  const faces = photosOf(truth());
  const seen = read([faces[0], faces[1], faces[2], faces[3], faces[4], faces[1]]);
  const named = nameColors(seen.map((s) => s.cells));
  assert.deepEqual([named.ok, named.problem], [false, 'centres']);
  assert.deepEqual(named.photos, [1, 5]);
});

// A light so strong that yellow comes out nearly white: only a little less blue tells it.
const WASHED = { ...SEEN, W: [236, 240, 240], Y: [238, 241, 226] };

test('a yellow the light washed out to white is told from white by the pieces of a 3x3', () => {
  const colors = truth();
  const faces = photosOf(colors);
  const seen = faces.map((face, f) => {
    const image = picture(face, { paint: WASHED, noise: 3, random: seeded(60 + f) });
    return faceColors(image, findStickers(image));
  });
  const named = nameColors(seen.map((s) => s.cells));
  assert.equal(named.ok, true);
  assert.deepEqual(named.pale.slice().sort(), ['W', 'Y']);
  const r = fitFaces(named.faces, 3, { placed: true, doubts: named.doubts.map((d) => [d.a, d.b]) });
  assert.deepEqual(r.colors, colors);
});

test('a face named wrong on a 2x2 that fits as named is offered as well, and comes first when the named one is mirrored', () => {
  // Photographed with front and back marked the other way round; as marked, the faces still fit
  // a cube, but its corners are mirrored, which no cube painted the usual way has.
  const colors = new Cube(2).apply(scramble(2, 0, seeded(30)).join(' ')).facelets();
  const faces = [0, 1, 2, 3, 4, 5].map((f) => colors.slice(f * 4, f * 4 + 4));
  const marked = [faces[0], faces[1], faces[5], faces[3], faces[4], faces[2]];
  assert.equal(layouts(marked, 2, true).length, 1);
  const r = fitFaces(marked, 2, { placed: true });
  assert.deepEqual([r.ok, r.moved, r.free], [true, true, true]);
  assert.deepEqual(r.colors, colors);
  assert.ok(r.others.some((way) => !way.moved && !usualColors(way.colors, 2)));
});

// ---- other sizes ----

const cubeOf = (n, held = '') => new Cube(n).apply(held + ' ' + scramble(n, 0, seeded(100 + n)).join(' ')).facelets();
const facesOf = (colors, n, turns = TURNS) => [0, 1, 2, 3, 4, 5].map((f) => rotateFace(colors.slice(f * n * n, (f + 1) * n * n), n, turns[f]));
const LOST = { x: NaN, y: NaN, bw: NaN, bh: NaN };

for (const n of [2, 4, 5, 7, 12, 13, 14, 15, 16, 18, 21])
  test(`six drawn photos of a ${n}x${n} are read to the cube they show`, () => {
    const colors = cubeOf(n), faces = facesOf(colors, n);
    const found = [], seen = faces.map((face, f) => {
      const image = picture(face, { ...LIGHTS[f], noise: 4, random: seeded(11 + f) });
      found.push(findFace(image));
      return faceColors(image, found[f], n);
    });
    assert.deepEqual(found.map((f) => [f.ok, f.rows, f.cols]), faces.map(() => [true, n, n]));
    assert.equal(sideOf(found), n);
    assert.deepEqual(seen.map((s) => [s.ok, s.guessed]), faces.map(() => [true, 0]));
    const named = nameColors(seen.map((s) => s.cells));
    assert.equal(named.ok, true);
    assert.deepEqual(named.faces, faces);
    const r = fitFaces(named.faces, n, { placed: true, doubts: named.doubts.map((d) => [d.a, d.b]) });
    assert.equal(r.ok, true);
    assert.deepEqual(r.colors, colors);
    assert.deepEqual([r.free, r.swap], [false, null]);
  });

test('the size of the cube is what most photos show', () => {
  const of = (...sizes) => sizes.map((n) => (n ? { ok: true, rows: n, cols: n } : { ok: false }));
  assert.equal(sideOf(of(4, 4, 3, 4, 5, 4)), 4);
  assert.equal(sideOf([{ ok: true, rows: 4, cols: 5 }, ...of(5, 5, 4, 4, 4)]), 5);
  assert.equal(sideOf(of(3, 3, 3, 4, 4, 4)), 4);
  assert.equal(sideOf(of(3, 3, 3, 4, 4, 4), 3), 3);
  assert.equal(sideOf(of(0, 0, 22, 1)), 0);
  assert.equal(sideOf(of(15, 15, 14, 0, 15, 15)), 15);
});

test('unmarked photos of a 4x4 find their places from its pieces', () => {
  const colors = cubeOf(4), faces = facesOf(colors, 4, [0, 3, 2, 1, 1, 2]);
  const order = [0, 4, 2, 5, 1, 3];
  const r = fitFaces(order.map((f) => faces[f]), 4);
  assert.equal(r.ok, true);
  assert.deepEqual(r.colors, colors);
  assert.deepEqual([r.ways, r.free], [1, true]);
  assert.deepEqual(r.order.map((k) => order[k]), [0, 1, 2, 3, 4, 5]);
});

test('a misread edge piece of a 4x4 is pointed at, and a doubt mends it', () => {
  const colors = cubeOf(4), faces = facesOf(colors, 4);
  const j = faces[1].findIndex((l, i) => ![0, 3, 12, 15].includes(i) && l !== faces[0][1]);
  [faces[0][1], faces[1][j]] = [faces[1][j], faces[0][1]];
  const r = fitFaces(faces, 4, { placed: true });
  assert.deepEqual([r.ok, r.problem], [false, 'unreachable']);
  const marked = r.near.bad.map((b) => b.join());
  assert.ok(marked.includes('0,1') && marked.includes('1,' + j), marked.join(' '));
  assert.ok(marked.length < 12);
  const mended = fitFaces(faces, 4, { placed: true, doubts: [[[0, 1], [1, j]]] });
  assert.equal(mended.ok, true);
  assert.deepEqual(mended.colors, colors);
  assert.equal(mended.swap, 0);
});

test('stickers the finder lost on a 5x5, a whole row among them, are read where the lines cross', () => {
  const faces = facesOf(cubeOf(5), 5);
  const image = picture(faces[2], LIGHTS[2]);
  const found = findFace(image);
  const whole = faceColors(image, found, 5);
  found.cells[2] = found.cells[2].map(() => LOST);
  found.cells[0][4] = LOST;
  const filled = faceColors(image, found, 5);
  assert.deepEqual([filled.ok, filled.guessed], [true, 6]);
  filled.cells.forEach((cell, i) => cell.forEach((v, ch) => assert.ok(Math.abs(v - whole.cells[i][ch]) < 3, 'cell ' + i)));
  assert.equal(faceColors(image, found, 6).ok, false);
});

test('a cube with black stickers and pale colours is read whole, not taken for a mirror cube', () => {
  // Black stickers are hardly told from the black body round them: faces with two or three of
  // them were not found at all, and the few faces left were taken for a mirror cube's.
  const PALE = { W: [205, 212, 214], Y: [196, 168, 104], R: [204, 158, 186], O: [148, 146, 226], G: [116, 158, 172], B: [16, 20, 28] };
  const colors = truth();
  const faces = photosOf(colors);
  const read = faces.map((face, f) => {
    const image = picture(face, { ...LIGHTS[f % 2], paint: PALE, random: seeded(31 + f) });
    const found = findFace(image);
    assert.deepEqual([found.ok, found.rows], [true, 3], 'face ' + f);
    return faceColors(image, found, 3);
  });
  assert.ok(read.every((r) => r.ok));
  assert.ok(colourKinds(read) >= 4);
  const named = nameColors(read.map((r) => r.cells), read.map((r) => r.burnt));
  assert.equal(named.ok, true);
  // every sticker read as the one drawn, whatever the colours are called
  const as = new Map();
  faces.flat().forEach((c, i) => {
    const got = named.faces.flat()[i];
    if (!as.has(got)) as.set(got, c);
    assert.equal(as.get(got), c, 'sticker ' + i);
  });
  const r = fitFaces(named.faces, 3, { doubts: named.doubts.map((d) => [d.a, d.b]) });
  assert.deepEqual([r.ok, r.ways], [true, 1]);
});

// Cubes sold in other colours: a white body with black stickers where the white ones are, a grey
// body, a cube in black, greys and white, pale colours with black. Each is read sticker for
// sticker, on more than one size, under the lights of different photos.
const SCHEMES = {
  'a white body with black stickers': { paint: { ...SEEN, W: [24, 24, 28] }, body: [226, 226, 220] },
  'a grey body': { paint: SEEN, body: [128, 128, 132] },
  'black, greys and white': { paint: { W: [232, 232, 232], Y: [190, 190, 190], R: [146, 146, 146], O: [104, 104, 104], G: [66, 66, 66], B: [30, 30, 30] }, body: [12, 12, 12] },
  'pale colours with black': { paint: { W: [205, 212, 214], Y: [196, 168, 104], R: [204, 158, 186], O: [148, 146, 226], G: [116, 158, 172], B: [16, 20, 28] } },
  'purple for orange': { paint: { ...SEEN, O: [118, 56, 160] } },
};
for (const [name, scheme] of Object.entries(SCHEMES))
  for (const n of [3, 4]) {
    test(`a ${n}x${n} cube in ${name} is read sticker for sticker`, () => {
      const faces = facesOf(cubeOf(n), n);
      const read = faces.map((face, f) => {
        const image = picture(face, { ...scheme, ...LIGHTS[f % LIGHTS.length], noise: 6, random: seeded(31 + f) });
        const found = findFace(image);
        assert.equal(found.ok, true, 'face ' + f);
        return faceColors(image, found, n);
      });
      assert.ok(read.every((r) => r.ok));
      const named = nameColors(read.map((r) => r.cells), read.map((r) => r.burnt));
      assert.equal(named.ok, true);
      const as = new Map();
      faces.flat().forEach((c, i) => {
        const got = named.faces.flat()[i];
        if (!as.has(got)) as.set(got, c);
        assert.equal(as.get(got), c, 'sticker ' + i);
      });
      assert.equal(fitFaces(named.faces, n, { doubts: named.doubts.map((d) => [d.a, d.b]) }).ok, true);
    });
  }

// The cube is drawn in the colours its photos show: each letter's colour is nearer the paint of the
// stickers it names than any other paint, the paints and the colours both scaled to their brightest.
// Six greys under six lights may come too near each other: then the usual colours stay (null).
for (const [name, scheme] of Object.entries({ 'the usual colours': { paint: SEEN }, ...SCHEMES }))
  test(`a 3x3 in ${name} is drawn in the colours its photos show`, () => {
    const faces = facesOf(cubeOf(3), 3);
    const read = faces.map((face, f) => {
      const image = picture(face, { ...scheme, ...LIGHTS[f % LIGHTS.length], noise: 6, random: seeded(31 + f) });
      return faceColors(image, findFace(image), 3);
    });
    const named = nameColors(read.map((r) => r.cells), read.map((r) => r.burnt));
    const seen = seenColors(read.map((r) => r.shown), named.faces);
    if (name === 'black, greys and white' && seen === null) return;
    assert.ok(seen, 'colours shown');
    const as = new Map();
    faces.flat().forEach((c, i) => as.set(named.faces.flat()[i], c));
    const paints = Object.entries(scheme.paint);
    const top = Math.max(...paints.flatMap(([, p]) => p));
    const rgb = (hex) => [hex >> 16, (hex >> 8) & 255, hex & 255];
    const far = (a, b) => Math.hypot(a[0] - b[0] * 240 / top, a[1] - b[1] * 240 / top, a[2] - b[2] * 240 / top);
    for (const [letter, hex] of Object.entries(seen)) {
      const nearest = paints.reduce((a, b) => (far(rgb(hex), b[1]) < far(rgb(hex), a[1]) ? b : a))[0];
      assert.equal(nearest, as.get(letter), letter + ' #' + hex.toString(16));
    }
  });

test('a mirror cube is still told from a cube in black, greys and white', () => {
  // A mirror cube's one metal is brighter here, darker there; a grey cube runs from black to white.
  assert.equal(greyish([{ ok: true, cells: Array.from({ length: 54 }, (_c, i) => [150 + (i % 7) * 8, 150 + (i % 7) * 8, 140 + (i % 7) * 8]) }]), false);
  assert.equal(greyish([{ ok: true, cells: Array.from({ length: 54 }, (_c, i) => [20 + (i % 6) * 40, 20 + (i % 6) * 40, 20 + (i % 6) * 40]) }]), true);
});

test('a dark place on the table round a face is not taken for a black sticker', () => {
  // Only the places among the stickers found are looked into: the face stays three by three.
  const image = picture(photosOf(truth())[0], LIGHTS[1]);
  for (let y = 0; y < 84; y++) for (let x = 0; x < 600; x++) image.data.fill(20, (y * 600 + x) * 4, (y * 600 + x) * 4 + 3);
  const found = findFace(image);
  assert.deepEqual([found.ok, found.rows], [true, 3]);
});

test('what was found beside the cube is left out of the face', () => {
  const faces = facesOf(cubeOf(4), 4);
  const image = picture(faces[1], LIGHTS[1]);
  const found = findFace(image);
  const whole = faceColors(image, found, 4);
  const step = found.cells[0][1].x - found.cells[0][0].x;
  // One thing above the first column, and one to the right of the third row.
  const wide = { ok: true, angle: found.angle, rows: 5, cols: 5, cells: [
    [{ ...found.cells[0][0], y: found.cells[0][0].y - step }, LOST, LOST, LOST, LOST],
    ...found.cells.map((row, r) => [...row, r === 2 ? { ...row[3], x: row[3].x + step } : LOST]),
  ] };
  const cut = faceColors(image, wide, 4);
  assert.deepEqual([cut.ok, cut.guessed], [true, 0]);
  assert.deepEqual(cut.cells, whole.cells);
});

test('the pieces of a big cube are told from its colours, and it is solved from them', () => {
  init();
  for (const [n, held] of [[4, ''], [5, ''], [6, ''], [4, 'x y'], [5, "z' y2"]]) {
    const colors = cubeOf(n, held);
    const p = piecesOf(colors, n);
    assert.equal(p.ok, true);
    const scheme = {};
    p.letters.forEach((l, i) => { scheme[l] = colors[i]; });
    const again = new Cube(n);
    again.cubies.forEach((c, i) => {
      c.m = p.ms[i].slice();
      for (const st of c.stickers) st.color = scheme[st.face];
    });
    assert.deepEqual(again.facelets(), colors);
    const r = solveAny({ n, colors });
    assert.equal(r.ok, true, n + 'x' + n + ' ' + held);
    const model = new Cube(n);
    model.setFacelets(colors);
    model.apply(r.moves.join(' '));
    assert.ok(model.isSolved(), n + 'x' + n + ' ' + held);
  }
});

test('a painting no turning gives is refused, on big cubes too', () => {
  init();
  const colors = cubeOf(4);
  // An edge piece turned over where it stands: its two colours changed over.
  const flipped = colors.slice();
  [flipped[1], flipped[5 * 16 + 2]] = [flipped[5 * 16 + 2], flipped[1]];
  assert.notEqual(flipped[1], colors[1]);
  assert.equal(isValid(flipped, 4), false);
  assert.deepEqual(solveAny({ n: 4, colors: flipped }).error, 'unreachable');
  // Two corners changed over: every piece is a piece, the small cube inside cannot be reached.
  const solved = new Cube(5).facelets(), swapped = solved.slice();
  for (const [a, b] of [[20, 24], [2 * 25, 25 + 4], [2 * 25 + 4, 4 * 25]]) [swapped[a], swapped[b]] = [swapped[b], swapped[a]];
  assert.equal(isValid(solved, 5), true);
  assert.equal(isValid(swapped, 5), false);
});

// Light and contrast as a camera gives them, each photo with its own numbers out of r.
const EVEN = {
  'light falling off to one side': (r) => ({ slope: { by: 0.5 + 0.3 * r(), angle: r() * 6.28 } }),
  'a soft shadow over a part of the face': (r) => ({ shadow: { angle: r() * 6.28, at: (r() - 0.5) * 160, soft: 30, dark: 0.5 + 0.15 * r() } }),
  'a flat picture, of little contrast': (r) => ({ contrast: 0.5 + 0.15 * r() }),
  'a harsh picture, of much contrast': (r) => ({ contrast: 1.4 + 0.3 * r() }),
  'dim light': (r) => ({ light: 0.32 + 0.1 * r() }),
  'bright light': (r) => ({ light: 1.2 + 0.15 * r() }),
  'an exposure bent to the dark': (r) => ({ gamma: 1.5 + 0.3 * r() }),
  'an exposure bent to the light': (r) => ({ gamma: 0.6 + 0.1 * r() }),
};
const HARSH = {
  'the edge of a shadow across the stickers': (r) => ({ shadow: { angle: r() * 6.28, at: (r() - 0.5) * 160, soft: 4, dark: 0.45 + 0.15 * r() } }),
  'a glare that burns stickers out': (r) => ({ glare: { x: 150 + 300 * r(), y: 150 + 300 * r(), r: 70 + 40 * r(), by: 0.35 + 0.25 * r() } }),
};
// A different one in every photo of the set, and all of them at once in every photo.
const SETS = {
  'another light in every photo': (r, f) => [HARSH['the edge of a shadow across the stickers'], HARSH['a glare that burns stickers out'],
    EVEN['a flat picture, of little contrast'], EVEN['a harsh picture, of much contrast'], EVEN['light falling off to one side'],
    EVEN['an exposure bent to the dark']][f](r),
  'slope, shadow, glare, contrast and exposure together': (r) => ({ ...EVEN['light falling off to one side'](r),
    ...EVEN['a soft shadow over a part of the face'](r), ...HARSH['a glare that burns stickers out'](r), contrast: 0.75 + 0.6 * r(), gamma: 0.8 + 0.5 * r() }),
};
// The six photos of a scrambled cube under an effect, read all the way to the cube. exact: every
// sticker must be named right as it is read; else two taken for each other may be mended by the
// pieces, as long as the cube comes out as it is. draw: which of the effect's random draws is taken.
function readUnder(n, name, effect, exact = true, draw = 0) {
  const colors = new Cube(n).apply(scramble(n, 0, seeded(101 + n)).join(' ')).facelets();
  const faces = facesOf(colors, n), r = seeded(977 + n + draw);
  const seen = faces.map((face, f) => {
    const image = picture(face, { ...LIGHTS[f], noise: 4, random: seeded(12 + f), ...effect(r, f) });
    return faceColors(image, findFace(image), n);
  });
  assert.ok(seen.every((s) => s.ok), name + ': a face was not read');
  const named = nameColors(seen.map((s) => s.cells), seen.map((s) => s.burnt));
  assert.equal(named.ok, true, name);
  if (exact) assert.deepEqual(named.faces, faces, name);
  const fit = fitFaces(named.faces, n, { placed: true, doubts: named.doubts.map((d) => [d.a, d.b]) });
  assert.equal(fit.ok && fit.colors.join(''), colors.join(''), name);
}
const SIZES = [2, 3, 4, 5, 7, 12];
// Every even effect on two sizes, so that each size gets its share of them.
Object.entries(EVEN).forEach(([name, effect], k) => {
  const sizes = [SIZES[k % 6], SIZES[(k + 3) % 6]];
  test(`${name} leaves the reading as it is (${sizes.map((n) => n + 'x' + n).join(', ')})`, () => {
    for (const n of sizes) readUnder(n, name, effect);
  });
});
// On most big cubes made the outer layers are wider than the inner ones.
for (const [n, outer] of [[4, 1.3], [5, 1.2], [6, 1.5], [7, 1.3], [8, 2], [9, 1.6], [12, 1.4], [15, 1.3]])
  test(`a ${n}x${n} whose outer rows are ${outer} times as wide is read whole`, () => {
    const colors = new Cube(n).apply(scramble(n, 0, seeded(201 + n)).join(' ')).facelets();
    const seen = facesOf(colors, n).map((face, f) => {
      const image = picture(face, { ...LIGHTS[f], outer, noise: 4, random: seeded(31 + f) }), found = findFace(image);
      assert.equal(found.ok, true);
      assert.deepEqual([found.rows, found.cols], [n, n], 'face ' + f);
      assert.ok(Math.abs(found.wide / outer - 1) < 0.15, 'told as ' + found.wide);
      const got = faceColors(image, found, n);
      assert.equal(got.ok, true);
      assert.equal(got.guessed, 0);
      return got.cells;
    });
    const named = nameColors(seen);
    assert.equal(named.ok, true);
    assert.deepEqual(named.faces, facesOf(colors, n));
  });

test('the rows of a big face that lean in the photo are all found, wide outer ones or not', () => {
  const r = seeded(5);
  for (const [n, outer] of [[9, 1], [12, 1], [12, 1.4], [14, 1]]) {
    const found = findFace(picture(Array.from({ length: n * n }, () => 'WYROGB'[Math.floor(r() * 6)]), { outer, near: 0.08, noise: 4 }));
    assert.equal(found.ok, true);
    assert.deepEqual([found.rows, found.cols], [n, n], n + ' ' + outer);
  }
});

// The cubes bigger than 12x12 under every even effect as well.
for (const n of [13, 14, 15])
  test(`every even light leaves the reading of a ${n}x${n} as it is`, () => {
    for (const [name, effect] of Object.entries(EVEN)) readUnder(n, name, effect);
  });
// On a 15x15 the first draw of everything together puts an orange sticker whole under the glare's
// burnt-out middle, where it is the same white-yellow as the yellow beside it, and the two lie in
// one ring of centres, so no piece tells them apart: no reader can have it. A 12x12 misses as often
// over many draws (two in ten); the next draw is taken there.
const DRAW = { 15: 1 };
for (const n of [...SIZES, 13, 14, 15])
  test(`a ${n}x${n} is read with the edge of a shadow across it, under a glare, and with every photo lit differently`, () => {
    for (const [name, effect] of Object.entries(HARSH)) readUnder(n, name, effect, false);
    for (const [name, effect] of Object.entries(SETS)) readUnder(n, name, effect, false, name.includes('together') ? DRAW[n] || 0 : 0);
  });

test('a sticker burnt out by the light takes the place the others leave', () => {
  // Orange with its red burnt out and the glare's grey taken off looks yellow.
  const tones = { W: [180, 182, 176], Y: [180, 160, 24], R: [140, 4, 10], O: [192, 72, 6], G: [6, 110, 48], B: [2, 42, 132] };
  const colors = truth(), faces = photosOf(colors);
  const cells = faces.map((face) => face.map((l) => tones[l].slice()));
  const burnt = faces.map((face) => face.map(() => 0));
  const f = faces.findIndex((face) => face.some((l, i) => i !== 4 && l === 'O')), i = faces[f].findIndex((l, k) => k !== 4 && l === 'O');
  cells[f][i] = [74, 72, 6];
  // And a yellow of its ring (a corner for a corner, an edge for an edge) that leans to orange:
  // without knowing better the two change places.
  const ring = (l, k) => l === 'Y' && k !== 4 && k % 2 === i % 2;
  const g = faces.findIndex((face, k) => k !== f && face.some(ring)), j = faces[g].findIndex(ring);
  cells[g][j] = [186, 130, 16];
  assert.notDeepEqual(nameColors(cells).faces, faces);
  burnt[f][i] = 1;
  assert.deepEqual(nameColors(cells, burnt).faces, faces);
});

test('every ring of stickers gets four of each colour', () => {
  // A corner orange that looks yellow and an edge yellow that leans to orange would change places
  // if all the stickers were shared out together; a corner and an edge cannot.
  const tones = { W: [180, 182, 176], Y: [180, 160, 24], R: [140, 4, 10], O: [192, 72, 6], G: [6, 110, 48], B: [2, 42, 132] };
  const faces = photosOf(truth());
  const cells = faces.map((face) => face.map((l) => tones[l].slice()));
  const corner = (l, k) => l === 'O' && k !== 4 && k % 2 === 0, edge = (l, k) => l === 'Y' && k % 2 === 1;
  const f = faces.findIndex((face) => face.some(corner)), g = faces.findIndex((face, k) => k !== f && face.some(edge));
  cells[f][faces[f].findIndex(corner)] = [150, 120, 12];
  cells[g][faces[g].findIndex(edge)] = [186, 130, 16];
  const named = nameColors(cells);
  assert.deepEqual(named.faces, faces);
  // Two that may have been taken for each other are always two of one ring.
  assert.ok(named.doubts.length > 0);
  for (const d of named.doubts) assert.equal(d.a[1] % 2, d.b[1] % 2);
});

test('a plain cube shows many kinds of colour, a mirror cube one or two', () => {
  const plain = [[244, 244, 244], [200, 16, 46], [0, 166, 81], [255, 212, 0], [255, 106, 0], [0, 81, 186]]
    .map((rgb) => ({ ok: true, cells: Array(9).fill(rgb) }));
  assert.ok(colourKinds(plain) >= 4);
  const gold = [[205, 160, 70], [150, 115, 50], [235, 200, 120], [90, 70, 35], [240, 230, 200], [180, 140, 60]];
  assert.ok(colourKinds(gold.map((rgb) => ({ ok: true, cells: Array(9).fill(rgb) }))) <= 2);
  assert.equal(colourKinds([{ ok: false }, null]), 0);
});

test('the usual painting of a cube is known by its corners', () => {
  for (const n of [2, 3, 4, 7]) {
    const colors = cubeOf(n);
    assert.equal(usualColors(colors, n), true);
    // White and yellow changed over all through: a cube still, painted as in a mirror.
    const mirrored = colors.map((l) => (l === 'W' ? 'Y' : l === 'Y' ? 'W' : l));
    assert.equal(isValid(mirrored, n), true);
    assert.equal(usualColors(mirrored, n), false);
  }
});

const two = (moves) => new Cube(2).apply(moves).facelets();
test('of the cubes six faces of a 2x2 fit, the one painted the usual way is built', () => {
  const colors = two("R L' U2 D R2 F2 R2 F' D' U' D"), faces = facesOf(colors, 2);
  // Turned as they come, the faces first give a cube no one sells.
  const found = layouts(faces, 2, true);
  assert.equal(found.length, 2);
  assert.notDeepEqual(found[0].colors, colors);
  const r = fitFaces(faces, 2, { placed: true });
  assert.deepEqual([r.ok, r.ways, r.usual, r.others.length], [true, 2, 1, 1]);
  assert.deepEqual(r.colors, colors);
  assert.deepEqual(r.others[0].colors, found[0].colors);
});

test('six faces of a 2x2 that fit two cubes painted the usual way give both', () => {
  const colors = two("R' L2 R2 L2 R2 D' R2 F' B' U' D'");
  const r = fitFaces(facesOf(colors, 2), 2, { placed: true });
  assert.deepEqual([r.ok, r.ways, r.usual, r.others.length], [true, 2, 2, 1]);
  assert.notDeepEqual(r.colors, colors);
  assert.deepEqual(r.others[0].colors, colors);
  for (const way of [r, ...r.others]) assert.ok(isValid(way.colors, 2) && way.order.length === 6 && way.turns.length === 6);
});

test('a 2x2 face is found with a shadow over its stickers and a glare that makes half of one paler', () => {
  const PAINT = { W: 0xf4f4f4, Y: 0xffd400, R: 0xc8102e, O: 0xff6a00, G: 0x00a651, B: 0x0051ba }, size = 600, f = 5, lit = 0.83;
  for (const letters of ['BBWB', 'BOBR', 'RBGB', 'GRYB', 'WOGR']) {
    const data = new Uint8ClampedArray(size * size * 4);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const on = (v) => (v >= 96 && v < 288 ? 0 : v >= 306 && v < 498 ? 1 : -1), c = on(x), r = on(y);
      const body = x >= 84 && x < 516 && y >= 84 && y < 516, hex = PAINT[letters[r * 2 + c]];
      const paint = c >= 0 && r >= 0 ? [hex >> 16, (hex >> 8) & 255, hex & 255].map((v) => v * lit) : body ? [34, 30, 28] : [228, 206, 176];
      const shade = y > 150 + 60 * f - 110 * (x / size) ? 0.58 : 1;
      const glare = 0.4 * Math.max(0, 1 - Math.hypot(x - 180 - 50 * f, y - 420 + 40 * f) / 170);
      paint.forEach((v, k) => { data[(y * size + x) * 4 + k] = v * shade * (1 - glare) + 255 * glare; });
      data[(y * size + x) * 4 + 3] = 255;
    }
    const grid = findFace({ data, width: size, height: size });
    assert.deepEqual([grid.ok, grid.rows, grid.cols], [true, 2, 2], letters);
  }
});
