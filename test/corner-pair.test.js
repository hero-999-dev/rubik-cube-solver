// A 4x4 and a 5x5 (core/corner-pair.js) and a Skewb (core/skewb-pair.js) from drawn photos of two
// opposite corners.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fewFrom } from '../src/core/few-ask.js';
import { rehold } from '../src/core/few.js';
import { photoModel } from '../src/core/layout.js';
import { lookOf } from '../src/core/shots.js';
import { Twisty } from '../src/core/twisty.js';
import { deal, photo } from './photo-kit.js';
import { shoot, seeded } from './shots-kit.js';

const FACES = ['U', 'R', 'F', 'D', 'L', 'B'];
const listOf = (faces) => FACES.flatMap((f) => faces[f]);
const facesOf = (list, n) => Object.fromEntries(FACES.map((f, i) => [f, list.slice(i * n * n, (i + 1) * n * n)]));

// The cube held so that the corner across from U, R and F is the one seen, in one of the three ways.
function across(faces, n, which) {
  const names = FACES.flatMap((f) => Array(n * n).fill(f));
  const ways = [...Array(24).keys()].filter((k) => rehold(names, n, k).slice(0, 3 * n * n).every((f) => 'DLB'.includes(f)));
  assert.equal(ways.length, 3);
  return facesOf(rehold(listOf(faces), n, ways[which]), n);
}
// The same colours, whichever letters they were given.
const alike = (got, want) => { const as = {}; return got.length === want.length && got.every((c, i) => (as[c] ??= want[i]) === want[i]); };

for (const [n, seed, which, how] of [[4, 11, 0, {}], [4, 12, 1, { tint: [1, 0.93, 0.76] }], [5, 13, 2, { from: [1, 0.8, 1.4] }]]) {
  test(`a ${n}x${n} is read from two opposite corners (seed ${seed})`, () => {
    const faces = deal(n, seed);
    const read = [faces, across(faces, n, which)].map((f, i) => fewFrom({ step: 'corner', n, ms: Infinity, image: photo(n, f, { w: 700, h: 700, seed: seed + i, ...how }).image }));
    assert.ok(read.every((r) => r.ok), JSON.stringify(read.map((r) => r.reason)));
    const r = fewFrom({ step: 'corners', n, photos: read });
    assert.ok(r.ok);
    assert.equal(r.ways, 1);
    assert.ok(alike(r.colors, listOf(faces)));
    assert.equal(r.rgb.length, 6 * n * n);
    assert.ok(r.rgb.every((c) => Array.isArray(c) || ArrayBuffer.isView(c)));
    // The same corner twice is not a cube, nor are corners of two cubes.
    assert.equal(fewFrom({ step: 'corners', n, photos: [read[0], read[0]] }).ok, false);
  });
}

const model = photoModel('skewb');
const same = (a, b) => model.group.some((_g, h) => lookOf(model, a.map((r) => model.mul[h][r])) === lookOf(model, b));
function skewb(seed) {
  const rnd = seeded(seed), random = Math.random, p = new Twisty('skewb');
  Math.random = rnd;
  try { p.apply(p.scramble().join(' ')); } finally { Math.random = random; }
  return p.state.slice();
}
const corner = (rs, from, seed, away = 0) => fewFrom({ step: 'skewb', image: shoot(model, rs, from, { turn: seed, away, random: seeded(seed) }) });

for (const [seed, from, away] of [[3, [1, 1, 1], 0], [4, [-1, 1, 1], 6], [5, [1.3, 1, 0.8], 6], [6, [1, -1, 1.2], 0]]) {
  test(`a Skewb is read from two opposite corners (seed ${seed})`, () => {
    const rs = skewb(seed), read = [corner(rs, from, seed, away), corner(rs, from.map((v) => -v), seed + 1, away)];
    assert.ok(read.every((r) => r.ok));
    const r = fewFrom({ step: 'skewbs', photos: read });
    assert.ok(r.ok);
    assert.equal(r.others.length, 0);
    assert.ok(same(r.state, rs));
    assert.equal(fewFrom({ step: 'skewbs', photos: [read[0], read[0]] }).ok, false);
  });
}

test('photos that show no corner of a Skewb, or of two of them, are not read as one', () => {
  const rs = skewb(8);
  assert.equal(corner(rs, [0, 0, 1], 8).ok, false);
  const plain = photo(3, deal(3, 8), { w: 700, h: 700, seed: 8 }).image, got = fewFrom({ step: 'skewb', image: plain });
  assert.ok(!got.ok || !fewFrom({ step: 'skewbs', photos: [got, got] }).ok);
  const two = [corner(rs, [1, 1, 1], 8), corner(skewb(9), [-1, -1, -1], 9)];
  assert.ok(two.every((r) => r.ok));
  assert.equal(fewFrom({ step: 'skewbs', photos: two }).ok, false);
});
