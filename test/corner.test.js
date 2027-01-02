import test from 'node:test';
import assert from 'node:assert/strict';
import { findCorner as look, nameCorner, DOUBT } from '../src/core/corner.js';
import { PAINT, deal, photo } from './photo-kit.js';

// No time limit unless a test sets one: how fast the machine is plays no part in these tests.
const findCorner = (image, options) => look(image, { ms: Infinity, ...options });

// Every cell of every face read lies where that sticker was drawn, under the same letter and number.
function rightPlaces(got, truth, note) {
  assert.ok(got.ok, note + ' was not read: ' + got.reason);
  assert.deepEqual(got.faces.map((f) => f.face).sort(), Object.keys(truth).sort(), note);
  for (const { face, cells } of got.faces) {
    assert.equal(cells.length, truth[face].length, note);
    cells.forEach((c, i) => assert.ok(Math.hypot(c.x - truth[face][i].x, c.y - truth[face][i].y) < 6, note + ' ' + face + i));
  }
}

const wrong = (got, truth) => got.faces.flatMap(({ face, cells }) =>
  cells.map((c, i) => ({ c, face, i, colour: truth[face][i].colour })).filter((x) => x.c.name !== x.colour));

test('three faces at a corner are read at their places, and no colour is wrong without a doubt', () => {
  let clean = 0;
  for (const [n, seed, from] of [[3, 1, [1, 1.05, 1.1]], [3, 2, [1.3, 1.2, 0.9]], [3, 3, [0.8, 1.4, 1]], [2, 4, [1, 1.05, 1.1]], [4, 6, [1, 1.1, 1]]]) {
    const { image, truth } = photo(n, deal(n, seed), { from, seed }), got = findCorner(image), note = n + ' ' + seed;
    assert.equal(got.n, n, note);
    rightPlaces(got, truth, note);
    assert.equal(got.partial, false, note);
    nameCorner(got);
    const bad = wrong(got, truth);
    assert.deepEqual(bad.filter((x) => x.c.doubt <= DOUBT).map((x) => x.face + x.i), [], note);
    if (!bad.length) clean++;
  }
  assert.ok(clean >= 4, 'only ' + clean + ' of 5 without a wrong colour');
});

test('a corner photo of a cube whose outer layers are wider is read at its places', () => {
  for (const [n, outer] of [[4, 1.15], [4, 1.3], [5, 1.15]]) {
    const { image, truth } = photo(n, deal(n, 6), { from: [1, 1.1, 1], seed: 6, outer }), got = findCorner(image), note = n + ' ' + outer;
    assert.equal(got.n, n, note);
    rightPlaces(got, truth, note);
  }
});

test('two faces at an edge are read as F and R', () => {
  const { image, truth } = photo(3, deal(3, 7), { from: [1, 0.1, 1.15] }), got = findCorner(image);
  rightPlaces(got, truth, 'edge');
  assert.ok(nameCorner(got).ok);
  assert.deepEqual(wrong(got, truth).filter((x) => x.c.doubt <= DOUBT), []);
});

test('a picture without a cube is refused', () => {
  const w = 300, h = 200, data = new Uint8ClampedArray(w * h * 4).fill(130), got = findCorner({ data, width: w, height: h });
  assert.equal(got.ok, false);
  assert.equal(got.reason, 'noStickers');
  assert.equal(nameCorner(got).ok, false);
});

test('a reading is sure only when the size is, no face is missing and time did not run out', () => {
  const two = photo(2, deal(2, 0)).image, open = findCorner(two), told = findCorner(two, { size: 2 });
  assert.equal(open.sizeSure, false);
  assert.equal(nameCorner(open).sure, false);
  assert.equal(told.sizeSure, true);
  assert.equal(nameCorner(told).sure, true);
  const got = findCorner(photo(3, deal(3, 0)).image);
  assert.equal(nameCorner(got).sure, true);
  for (const flaw of [{ partial: true }, { late: true }, { sizeSure: false }]) assert.equal(nameCorner({ ...got, ...flaw }).sure, false);
});

test('a colour a glare turned white is doubted and its tint is offered', () => {
  let whitened = 0;
  for (const [i, by, dealt] of [[3, 215, 0], [1, 190, 11], [3, 215, 11]]) {
    const { image, truth } = photo(3, deal(3, dealt), { glare: { face: 'F', i, by, wide: 26 }, seed: i }), got = findCorner(image);
    rightPlaces(got, truth, 'glare ' + dealt + ' ' + i);
    const { sure } = nameCorner(got), bad = wrong(got, truth);
    for (const { c, colour } of bad) {
      assert.ok(c.doubt > DOUBT, 'glare ' + dealt + ' ' + i);
      if (c.name === 'W') { whitened++; assert.ok(['G', 'B'].includes(c.next) && ['G', 'B'].includes(colour)); }
    }
    if (bad.length) assert.equal(sure, false);
  }
  assert.ok(whitened, 'no sticker was read as white');
});

test('a clear sticker that no real piece can have is doubted, whatever it is called', () => {
  // White and yellow lie across from each other: no edge has both.
  const { image } = photo(3, deal(3, 0, { F1: 'Y' })), got = findCorner(image), said = nameCorner(got);
  const cell = got.faces.find((f) => f.face === 'F').cells[1];
  assert.equal(said.sure, false);
  assert.ok(cell.name === 'Y' ? !said.fits : cell.doubt > DOUBT && cell.next === 'Y');
  if (cell.name !== 'Y') assert.ok(said.forced >= 1);
});

test('the doubts are asked about once for each colour of a face', () => {
  const got = findCorner(photo(3, deal(3, 2), { glare: { face: 'U', i: 4, by: 160, wide: 60 } }).image), said = nameCorner(got);
  assert.ok(said.doubts > 0);
  assert.equal(new Set(said.ask.map((q) => q.face + q.name)).size, said.ask.length);
  assert.equal(said.ask.reduce((sum, q) => sum + q.cells.length, 0), said.doubts);
  for (const q of said.ask) {
    const { cells } = got.faces.find((f) => f.face === q.face);
    for (const i of q.cells) {
      assert.equal(cells[i].name, q.name);
      assert.ok(cells[i].doubt > DOUBT && q.next.includes(cells[i].next));
    }
    assert.equal(q.all, q.cells.length === cells.filter((c) => c.name === q.name).length);
    assert.ok(!q.next.includes(q.name));
  }
});

test('a wall of small coloured tiles does not keep the search busy', () => {
  const w = 1000, h = 750, data = new Uint8ClampedArray(w * h * 4), paints = Object.values(PAINT);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++)
    data.set(x % 18 < 3 || y % 18 < 3 ? [16, 16, 16, 255] : [...paints[(Math.floor(x / 18) * 7 + Math.floor(y / 18) * 13) % 6], 255], (y * w + x) * 4);
  // The clock moves on by a set step at every look at it, so that the speed of the machine plays no part.
  const search = (step) => {
    const real = performance.now;
    let looks = 0;
    performance.now = () => step * looks++;
    try {
      const got = findCorner({ data, width: w, height: h }, { ms: 400 });
      return { late: got.late, reason: got.reason, looks };
    } finally { performance.now = real; }
  };
  const whole = search(0), cut = search(100);
  assert.equal(whole.late, false);
  assert.equal(cut.late, true);
  // Time that ran out is told apart from a picture without a cube.
  assert.equal(cut.reason, 'time');
  assert.notEqual(whole.reason, 'time');
  assert.ok(cut.looks < whole.looks, `${cut.looks} looks of ${whole.looks}`);
});

test('time that runs out in the second, finer look is told too', () => {
  const w = 1200, h = 1200, data = new Uint8ClampedArray(w * h * 4).fill(30);
  for (const [x0, y0, paint] of [[100, 100, PAINT.R], [700, 300, PAINT.B], [300, 800, PAINT.G]])
    for (let y = y0; y < y0 + 90; y++) for (let x = x0; x < x0 + 90; x++) data.set([...paint, 255], (y * w + x) * 4);
  // The clock stands still for so many looks at it, then all the time is gone.
  const search = (still) => {
    const real = performance.now;
    let looks = 0;
    performance.now = () => (looks++ < still ? 0 : 1e6);
    try { return { got: findCorner({ data, width: w, height: h }, { ms: 9000 }), looks }; } finally { performance.now = real; }
  };
  const whole = search(Infinity);
  assert.equal(whole.got.reason, 'noStickers');
  assert.equal(whole.got.late, false);
  for (const still of [whole.looks - 2, whole.looks - 1]) {
    const { got } = search(still);
    assert.equal(got.reason, 'time', still + ' of ' + whole.looks);
    assert.equal(got.late, true);
  }
});
