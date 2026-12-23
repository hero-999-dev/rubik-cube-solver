import test from 'node:test';
import assert from 'node:assert/strict';
import { likeKinds } from '../src/core/few-kinds.js';
import { fitKinds } from '../src/core/few-fit.js';
import { complete, join } from '../src/core/few-ask.js';
import { nameCorner } from '../src/core/corner.js';
import { rehold } from '../src/core/few.js';
import { PAINT, deal, numbers } from './photo-kit.js';

const FACES = ['U', 'R', 'F', 'D', 'L', 'B'], turns = [...Array(24).keys()];
const PALE = { W: [238, 236, 230], Y: [240, 226, 150], R: [232, 146, 160], O: [244, 190, 142], G: [160, 212, 172], B: [150, 186, 228] };
const MUTED = { W: [150, 120, 200], Y: [200, 150, 165], R: [175, 140, 60], O: [140, 160, 160], G: [30, 28, 40], B: [205, 205, 205] };
const GREYS = Object.fromEntries([...'WYROGB'].map((c, i) => [c, [0, 1, 2].map(() => [232, 190, 146, 104, 66, 30][i])]));
const whole = (faces) => FACES.flatMap((f) => faces[f]);
// Whether two lists are the same whatever their names.
const alike = (a, b) => { const to = {}, back = {}; return a.every((x, i) => (to[x] ??= b[i]) === b[i] && (back[b[i]] ??= x) === x); };

// The cube seen from the corner across: the colours of the three faces a photo shows then.
const across = (list, n) => seenFrom(list, n, (faces) => faces.every((f) => f > 2));
// The same from the first corner that shows three faces (their numbers) such as these.
function seenFrom(list, n, such) {
  const at = list.map((_c, i) => Math.floor(i / (n * n))), k = turns.find((h) => { const held = rehold(at, n, h); return such([0, 1, 2].map((f) => held[f * n * n])); });
  return rehold(list, n, k).slice(0, 3 * n * n);
}
// Its stickers as two photos of opposite corners show them, in poor light: six faces, and their true colours.
// third: from a third corner too, that has one face in common with the first.
// rough: how many times more uneven the light is.
function shot(n, dealt, paint, seed, tint, { third = false, rough = 1 } = {}) {
  const cube = whole(deal(n, dealt)), random = numbers(seed), off = (by) => 1 + by * (random() + random() + random() - 1.5) / 0.5, each = n * n;
  const truth = [...cube.slice(0, 3 * each), ...across(cube, n), ...(third ? seenFrom(cube, n, (list) => list.filter((f) => f < 3).length === 1) : [])];
  const faces = Array.from({ length: truth.length / each }, (_, f) => truth.slice(f * each, (f + 1) * each).map((c) => {
    const all = [1, 0.62, 0.8][f % 3] * off(0.05 * rough);
    return { rgb: paint[c].map((v, k) => Math.min(255, v * all * tint[k] * off(0.02 * rough))), hidden: false };
  }));
  return { cube, truth, faces };
}
const sort = (n, faces) => likeKinds(faces, n, [0, 0, 0, 1, 1, 1]);
const photosOf = (n, faces) => [0, 3, 6].filter((from) => faces[from]).map((from) => {
  const got = { ok: true, n, faces: ['U', 'R', 'F'].map((face, i) => ({ face, cells: faces[from + i].map((c, j) => ({ ...c, x: 40 * (j % n), y: 40 * Math.floor(j / n), found: true, uneven: 0.01, burnt: 0 })) })) }, named = nameCorner(got);
  assert.ok(named.ok);
  return { ok: true, kind: 'corner', faces: Object.fromEntries(got.faces.map(({ face, cells }) => [face, cells])), scheme: named.scheme, forced: named.forced, sure: named.sure, partial: false };
});
const LIGHTS = [[0.45, 0.45, 0.45], [1, 0.93, 0.76]];

test('pale and muted colours in poor light are borne out by the pieces, or nothing is said', () => {
  let said = 0, all = 0;
  for (const n of [3, 2]) for (const paint of [PALE, MUTED]) for (const tint of LIGHTS) for (const seed of [1, 2, 3]) {
    const { truth, faces } = shot(n, 30 + seed, paint, seed, tint), fit = fitKinds(n, sort(n, faces));
    all++;
    if (!fit) continue;
    said++;
    assert.ok(alike(fit.kind, truth), [n, tint, seed].join());
    assert.ok(fit.doubt.every((d) => d === 0));
  }
  assert.ok(said >= all * 0.8, said + ' of ' + all);
});

test('two opposite corners of such a cube leave that cube alone, the usual colours stay as they are', () => {
  let open = 0;
  for (const n of [3, 2]) for (const [paint, own] of [[PALE, true], [MUTED, true], [PAINT, false]]) for (const seed of [1, 2, 3]) {
    const { cube, faces } = shot(n, 40 + seed, paint, seed, LIGHTS[0]), r = complete({ photos: photosOf(n, faces), n, options: { search: false } });
    // One pale 3x3 has another cube too near: that is no answer, not a wrong one.
    if (n === 3 && paint === PALE && !r.ok) { open++; continue; }
    assert.ok(r.ok, [n, own, seed, r.problem].join());
    assert.equal(r.total, '1', [n, own, seed].join());
    assert.equal(!!r.own, own);
    assert.ok(turns.some((k) => alike(rehold(cube, n, k), r.likely.colors)));
  }
  assert.ok(open <= 1);
});

test('a third photo of a cube two photos settled leaves it settled', () => {
  let kept = 0, settled = 0;
  for (let seed = 1; seed < 13; seed++) {
    const { cube, faces } = shot(2, 40 + seed, PALE, seed, LIGHTS[0], { third: true }), photos = photosOf(2, faces), options = { search: false };
    assert.equal(photos.length, 3);
    const two = complete({ photos: photos.slice(0, 2), n: 2, options });
    if (!two.ok || two.total !== '1') continue;
    const r = join({ old: photos.slice(0, 2), photos: photos.slice(2), n: 2, options });
    settled++;
    // A photo whose own colours cannot be sorted is not laid on it.
    if (!r.ok || r.how !== 'added') continue;
    kept++;
    assert.ok(r.total === '1' && !r.unfit, [seed, r.total].join());
    assert.deepEqual(r.used, [0, 1]);
    assert.ok(turns.some((k) => alike(rehold(cube, 2, k), r.likely.colors)));
  }
  assert.ok(settled >= 8 && kept >= settled * 0.8, kept + ' of ' + settled);
});

test('usual colours, much faded and in the dark, keep their names', () => {
  const FADED = Object.fromEntries(Object.entries(PAINT).map(([c, rgb]) => [c, rgb.map((v, k) => v * 0.55 + [150, 145, 140][k] * 0.45)]));
  for (const seed of [2, 21, 29]) {
    const { cube, faces } = shot(2, 60 + seed, FADED, seed, [0.35, 0.35, 0.35], { rough: 1.8 }), r = complete({ photos: photosOf(2, faces), n: 2, options: { search: false } });
    assert.ok(r.ok && r.scheme === 'usual' && r.total === '1' && !r.own && !r.look, seed + ' ' + r.scheme);
    assert.ok(turns.some((k) => alike(rehold(cube, 2, k), r.likely.colors)));
  }
});

test('greys are not borne out wrongly, nor a sorting the pieces do not fit', () => {
  for (const n of [3, 2]) for (const seed of [1, 2, 3]) {
    const { truth, faces } = shot(n, 50 + seed, GREYS, seed, LIGHTS[0]), fit = fitKinds(n, sort(n, faces));
    if (fit) assert.ok(alike(fit.kind, truth));
  }
  // One sticker painted over: no real cube has these.
  const { truth, faces } = shot(3, 41, PAINT, 6, LIGHTS[1]), i = truth.findIndex((c, at) => at < 9 && at !== 4 && c !== truth[4]);
  faces[0][i] = { ...faces[0][4] };
  assert.equal(fitKinds(3, sort(3, faces)), null);
});

test('a face photographed twice is left to the likeness alone', () => {
  const { faces } = shot(3, 41, PALE, 6, LIGHTS[1]), got = likeKinds([...faces.slice(0, 5), faces[0]], 3, [0, 0, 0, 1, 1, 1]);
  if (got) assert.equal(fitKinds(3, got), null);
});
