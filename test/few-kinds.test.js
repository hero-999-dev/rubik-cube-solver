import test from 'node:test';
import assert from 'node:assert/strict';
import { likeKinds, kindLetters, kindLook, clashOf, foreign, greyed } from '../src/core/few-kinds.js';
import { PAINT, deal, numbers } from './photo-kit.js';

const FACES = ['U', 'R', 'F', 'D', 'L', 'B'];
const ODD = {
  purple: { ...PAINT, O: [118, 56, 160] },
  black: { ...PAINT, W: [24, 24, 28] },
  pastel: { W: [240, 240, 236], Y: [244, 232, 130], R: [236, 120, 140], O: [250, 172, 116], G: [140, 214, 150], B: [130, 176, 236] },
};
const GREYS = Object.fromEntries([...'WYROGB'].map((c, i) => [c, [0, 1, 2].map(() => [232, 190, 146, 104, 66, 30][i])]));

// The stickers of a face as a photo shows them: its own light, and each a little off.
function seen(cells, paint, light, tint, random) {
  const off = (by) => 1 + by * (random() + random() + random() - 1.5) / 0.5;
  return cells.map((c) => { const all = light * off(0.04); return { rgb: paint[c].map((v, k) => Math.min(255, v * all * tint[k] * off(0.015) + 3)), hidden: false }; });
}
const shoot = (cube, list, paint, seed, tint = [1, 1, 1]) => {
  const random = numbers(seed);
  return [...list].map((f, i) => seen(cube[f], paint, [1, 0.62, 0.8, 0.95, 0.6, 0.76][i], tint, random));
};
// Whether two lists sort the same way, whatever their names.
const alike = (a, b) => { const to = new Map(), back = new Map(); return a.every((x, i) => (to.get(x) ?? b[i]) === b[i] && (back.get(b[i]) ?? x) === x && to.set(x, b[i]) && back.set(b[i], x)); };

test('stickers in unusual colours are sorted by their likeness', () => {
  for (const [name, paint] of Object.entries(ODD)) for (const n of [3, 2]) for (const list of ['URFDLB', 'URFDL']) for (const tint of [[1, 1, 1], [1, 0.93, 0.76]]) {
    const cube = deal(n, 14), got = likeKinds(shoot(cube, list, paint, 5, tint), n), truth = [...list].flatMap((f) => cube[f]);
    const firm = truth.map((_c, i) => i).filter((i) => got.doubt[i] <= 0.1);
    assert.ok(alike(firm.map((i) => got.kind[i]), firm.map((i) => truth[i])), [name, n, list, tint]);
    assert.ok(firm.length >= truth.length * 2 / 3, [name, n, list, tint, firm.length]);
  }
});

test('greys are not told apart for certain', () => {
  const got = likeKinds(shoot(deal(3, 14), 'URFDLB', GREYS, 5), 3);
  assert.ok(got.doubt.filter((d) => d > 0.1).length > 54 / 3);
});

test('a square not seen has no kind, and a face photographed twice is sorted once', () => {
  const cube = deal(3, 9), faces = shoot(cube, 'URFDL', ODD.purple, 3), again = faces[1].map((_c, i) => faces[1][(2 - i % 3) * 3 + Math.floor(i / 3)]).map((c) => ({ ...c, rgb: c.rgb.map((v) => v * 0.8) }));
  faces[0][3].hidden = true;
  const got = likeKinds([...faces, again], 3, [0, 1, 2, 3, 4, 5]);
  assert.equal(got.kind[3], -1);
  assert.equal(got.doubt[3], 1);
  again.forEach((_c, i) => assert.equal(got.kind[45 + i], got.kind[9 + (2 - i % 3) * 3 + Math.floor(i / 3)]));
});

test('every kind takes a letter of its own, the one it had before if it had one', () => {
  const cube = deal(3, 14), of = (paint, tint) => { const faces = shoot(cube, 'URFDLB', paint, 5, tint), got = likeKinds(faces, 3); return { ...kindLetters(got.means), got, faces }; };
  assert.equal(of(PAINT).near, true);
  for (const paint of Object.values(ODD)) {
    const { letters, near, got, faces } = of(paint);
    assert.equal(new Set(letters).size, letters.length);
    assert.equal(near, false);
    // Named the other way round before, they stay so.
    const known = Object.fromEntries(got.means.map((m, i) => [letters[letters.length - 1 - i], m]));
    assert.deepEqual(kindLetters(got.means, known).letters, [...letters].reverse());
    const look = kindLook(faces, faces.map((f, p) => f.map((_c, i) => letters[got.kind[p * 9 + i]])), got.light);
    const drawn = Object.values(look).map((v) => [v >> 16, (v >> 8) & 255, v & 255]);
    assert.equal(drawn.length, 6);
    drawn.forEach((a, i) => drawn.slice(i + 1).forEach((b) => assert.ok(Math.hypot(...a.map((v, k) => v - b[k])) > 20)));
  }
});

test('a colour no usual cube has is known in any light, and the usual ones are never taken for one', () => {
  const cube = deal(3, 14), of = (paint, tint, by) => foreign(likeKinds(shoot(cube, 'URFDLB', paint, 5, tint.map((v) => v * by)), 3).means);
  const worn = { W: [212, 214, 206], Y: [214, 190, 52], R: [172, 34, 38], O: [226, 104, 36], G: [38, 142, 78], B: [30, 72, 162] };
  for (const tint of [[1, 1, 1], [1, 0.93, 0.76], [0.92, 0.98, 1.05]]) for (const by of [1, 0.5]) {
    for (const paint of [PAINT, worn]) assert.equal(of(paint, tint, by), false);
    for (const paint of [ODD.purple, ODD.black, { ...PAINT, O: [110, 64, 36] }]) assert.equal(of(paint, tint, by), true);
  }
});

test('a grey in place of white is known beside yellow or orange, a white in shadow is not taken for one', () => {
  const of = (cube, paint, tint, by) => { const faces = shoot(cube, 'URFDLB', paint, 5, tint.map((v) => v * by)); return greyed(faces, likeKinds(faces, 3)); };
  const worn = { ...PAINT, W: [196, 194, 184] }, solved = Object.fromEntries(FACES.map((f, i) => [f, Array(9).fill('WRGYOB'[i])])), white = { ...solved, U: solved.D, D: solved.U };
  for (const tint of [[1, 1, 1], [1, 0.93, 0.76], [0.92, 0.98, 1.05]]) for (const by of [1, 0.5]) {
    for (let seed = 1; seed < 9; seed++) {
      for (const paint of [PAINT, worn, ODD.purple]) assert.equal(of(deal(3, seed), paint, tint, by), false);
      assert.equal(of(deal(3, seed), { ...PAINT, W: [105, 105, 109] }, tint, by), true);
    }
    // A face all white says nothing of its white, however dark it lies.
    for (const cube of [solved, white]) assert.equal(of(cube, PAINT, tint, by), false);
  }
});

test('names that part what looks alike, or join what does not, are found', () => {
  const sorted = { kind: [0, 0, 1, 1, 2, 2], doubt: [0, 0, 0, 0, 0, 0.5] };
  assert.deepEqual(clashOf(['W', 'W', 'R', 'R', 'B', 'B'], [0, 0, 0, 0, 0, 0], sorted), []);
  assert.deepEqual(clashOf(['W', 'W', 'R', 'O', 'B', 'B'], [0, 0, 0, 0, 0, 0], sorted), [2, 3]);
  assert.deepEqual(clashOf(['W', 'W', 'R', 'O', 'B', 'B'], [0, 0, 0, 0.4, 0, 0], sorted), []);
  assert.deepEqual(clashOf(['W', 'W', 'R', 'R', 'R', 'B'], [0, 0, 0, 0, 0, 0], sorted), [2, 3, 4]);
});
