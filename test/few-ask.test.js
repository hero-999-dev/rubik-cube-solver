import test from 'node:test';
import assert from 'node:assert/strict';
import { fewFrom, nameFlat } from '../src/core/few-ask.js';
import { countMarks, clearMarks, marksNow, putMarks } from '../src/core/marks.js';
import { rehold } from '../src/core/few.js';
import { Cube } from '../src/core/cube.js';
import { solveAny } from '../src/solver/index.js';
import { PAINT, deal, photo, numbers } from './photo-kit.js';

const FACES = ['U', 'R', 'F', 'D', 'L', 'B'], turns = [...Array(24).keys()];
const whole = (faces) => FACES.flatMap((f) => faces[f]);
const split = (list, n) => Object.fromEntries(FACES.map((f, i) => [f, list.slice(i * n * n, (i + 1) * n * n)]));
const sameCube = (a, b, n) => turns.some((k) => rehold(a, n, k).join() === b.join());
const read = (image, n) => fewFrom({ step: 'read', image, n });
const complete = (rest) => fewFrom({ step: 'complete', ...rest });

// The cube held so that the corner opposite to the one in view is in view.
function turnedRound(faces, n) {
  const at = whole(faces).map((_c, i) => i), face = (list, f) => FACES[Math.floor(list[f * n * n] / (n * n))];
  const k = turns.find((x) => { const list = rehold(at, n, x); return ['D', 'L', 'B'].every((f) => [0, 1, 2].some((p) => face(list, p) === f)); });
  return split(rehold(whole(faces), n, k), n);
}

// A photo taken straight at one face.
function flat(cells, n, { light = 1, tint = [1, 1, 1], seed = 1 } = {}) {
  const w = 420, h = 420, data = new Uint8ClampedArray(w * h * 4), noise = numbers(seed), side = 300 / n;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const u = (x - 60) / side, v = (y - 60) / side, on = u >= 0 && v >= 0 && u < n && v < n;
    const inner = on && [u, v].every((p) => Math.abs((p % 1) - 0.5) < 0.42);
    const rgb = inner ? PAINT[cells[Math.floor(v) * n + Math.floor(u)]] : on ? [20, 20, 22] : [206, 188, 160];
    const grain = (noise() - 0.5) * 5;
    for (let k = 0; k < 3; k++) data[(y * w + x) * 4 + k] = rgb[k] * light * tint[k] + grain;
    data[(y * w + x) * 4 + 3] = 255;
  }
  return { data, width: w, height: h };
}

test('one photo of a corner: what it shows is kept, the rest is a cube turns can solve', () => {
  for (const n of [3, 2]) {
    const faces = deal(n, 5), got = read(photo(n, faces).image, n);
    assert.equal(got.kind, 'corner', n + ': ' + got.reason);
    const r = complete({ photos: [got], n });
    assert.ok(r.ok, r.problem);
    assert.equal(r.seen.filter(Boolean).length, 3 * n * n);
    assert.equal(r.likely.unseen.length, 3 * n * n);
    assert.equal(typeof r.total, 'string');
    // The photo shows the faces U, R and F, in some hold.
    const shown = whole(faces).map((c, i) => (i < 3 * n * n ? c : null));
    assert.ok(turns.some((k) => rehold(shown, n, k).every((c, i) => !c || c === r.likely.colors[i])), 'the squares seen');
    assert.ok(solveAny({ n, colors: r.likely.colors }).moves, 'can be solved');
  }
});

test('photos of two opposite corners give the cube itself, and nothing is a guess', () => {
  for (const n of [3, 2]) {
    const faces = deal(n, 11), photos = [faces, turnedRound(faces, n)].map((f) => read(photo(n, f).image, n));
    const r = complete({ photos, n });
    assert.ok(r.ok, r.problem);
    assert.equal(r.total, '1');
    assert.equal(r.likely.unseen.length, 0);
    assert.ok(r.seen.every(Boolean));
    assert.ok(sameCube(whole(faces), r.likely.colors, n));
  }
});

test('photos taken straight at three faces', () => {
  const faces = deal(3, 7), photos = ['U', 'R', 'F'].map((f, i) => read(flat(faces[f], 3, { light: 0.95 - 0.15 * i, seed: i + 1 }), 3));
  photos.forEach((p) => assert.equal(p.kind, 'face', p.reason));
  const r = complete({ photos, n: 3 });
  assert.ok(r.ok, r.problem);
  assert.equal(r.seen.filter(Boolean).length, 27);
  r.cells.forEach((c, i) => assert.equal(c.F.map((x) => x.name).join(''), faces['URF'[i]].join('')));
});

test('colours of a few faces are named in dim and in yellowish light, or doubted', () => {
  for (const [light, tint] of [[1, [1, 1, 1]], [0.5, [1, 1, 1]], [0.9, [1, 0.94, 0.8]], [0.9, [0.92, 0.97, 1]]]) for (let seed = 1; seed < 9; seed++) {
    const faces = deal(3, seed), rgb = ['U', 'R'].map((f) => faces[f].map((c) => PAINT[c].map((v, k) => v * light * tint[k])));
    const named = nameFlat(rgb);
    assert.equal(named.odd, false);
    named.cells.forEach((cells, p) => cells.forEach((c, i) => assert.ok(c.name === faces['UR'[p]][i] || c.doubt > 0.1, light + ' ' + tint + ' ' + c.name)));
  }
});

test('a cube in pastel colours is not named from a few photos', () => {
  const rgb = [[150, 120, 200], [200, 150, 165], [175, 140, 60], [140, 160, 160], [30, 28, 40], [170, 130, 195], [150, 120, 200], [30, 28, 40], [205, 155, 170]];
  assert.equal(complete({ photos: [{ kind: 'face', rgb }], n: 3 }).problem, 'odd');
});

test('a photo with no cube in it is not read, one of another size names that size', () => {
  const w = 420, h = 320, noise = numbers(3), data = new Uint8ClampedArray(w * h * 4).map((_v, i) => (i % 4 === 3 ? 255 : 120 + noise() * 12));
  const got = read({ data, width: w, height: h }, 3);
  assert.equal(got.ok, false);
  assert.equal(got.size, 0);
  const four = read(flat(deal(4, 3).U, 4), 3);
  assert.equal(four.ok, false);
  assert.equal(four.size, 4);
});

test('a cube already on screen is completed again from the squares known', () => {
  const colors = whole(deal(3, 21)), base = colors.map((c, i) => (i < 45 ? c : null));
  const r = complete({ base, n: 3 });
  assert.ok(r.ok, r.problem);
  base.forEach((c, i) => c && assert.equal(r.likely.colors[i], c));
  const bad = base.slice();
  bad[0] = bad[0] === 'W' ? 'Y' : 'W';
  bad[2] = bad[0];
  bad[6] = bad[0];
  bad[8] = bad[0];
  assert.equal(complete({ base: bad, n: 3 }).ok, false);
});

test('marks go with their pieces, and can be taken down and put back', () => {
  const cube = new Cube(3), list = cube.facelets().map((_c, i) => (i >= 27 ? 'guess' : i === 4 ? 'doubt' : null));
  putMarks(cube, list);
  assert.deepEqual(marksNow(cube), list);
  assert.deepEqual(countMarks(cube), { guess: 27, doubt: 1 });
  cube.apply("R U F'");
  assert.deepEqual(countMarks(cube), { guess: 27, doubt: 1 });
  assert.notDeepEqual(marksNow(cube), list);
  cube.apply("F U' R'");
  assert.deepEqual(marksNow(cube), list);
  clearMarks(cube);
  assert.deepEqual(countMarks(cube), { guess: 0, doubt: 0 });
  assert.deepEqual(countMarks(null), { guess: 0, doubt: 0 });
});

const flip = ({ data, width: w, height: h }) => {
  const out = new Uint8ClampedArray(data.length);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let k = 0; k < 4; k++) out[(y * w + x) * 4 + k] = data[(y * w + w - 1 - x) * 4 + k];
  return { data: out, width: w, height: h };
};
// A face as it is when every square was set by hand.
const byHand = (cells, face = '') => ({ kind: 'face', face, cells: cells.map((name) => ({ name, doubt: 0, next: name })) });
const join = ({ old, base, loose, ...rest }) => fewFrom({ step: 'join', sets: [{ photos: old, base, loose }], ...rest });

test('the corner of a larger cube is not taken for a face of the size chosen', () => {
  for (const n of [3, 4]) for (let seed = 1; seed < 4; seed++) {
    const got = read(photo(n, deal(n, seed)).image, 2);
    assert.equal(got.ok, false, n + ' as 2, cube ' + seed);
    assert.equal(got.size, n);
  }
});

test('photos flipped as in a mirror are told apart', () => {
  const faces = deal(3, 1), photos = [faces, turnedRound(faces, 3)].map((f) => read(flip(photo(3, f).image), 3));
  photos.forEach((p) => assert.equal(p.kind, 'corner', p.reason));
  assert.deepEqual(complete({ photos, n: 3 }).mirrored, [0, 1]);
  assert.deepEqual(complete({ photos: [read(photo(3, faces).image, 3)], n: 3 }).mirrored, []);
});

test('a face chosen wrong is left aside when the pieces say otherwise', () => {
  const faces = deal(3, 4), given = (u, f) => complete({ photos: [byHand(faces.U, u), byHand(faces.F, f)], n: 3 });
  assert.equal(given('U', 'F').unmarked, false);
  const r = given('U', 'D');
  assert.ok(r.ok, r.problem);
  assert.equal(r.unmarked, true);
  assert.equal(r.scheme, 'usual');
});

test('squares seen whose place is a guess are named', () => {
  let some = 0;
  for (const [n, shown] of [[3, 'UF'], [3, 'URF'], [2, 'UF'], [2, 'URF']]) for (let seed = 1; seed < 4; seed++) {
    const faces = deal(n, seed), r = complete({ photos: [...shown].map((f) => byHand(faces[f])), n });
    assert.ok(r.ok, r.problem);
    const open = new Set([...r.likely.unseen, ...r.loose[0]]);
    some += r.loose[0].length;
    // What is neither a guess nor named lies as on the cube the photos are of.
    const sure = r.likely.colors.map((c, i) => (open.has(i) ? null : c));
    assert.ok(turns.some((k) => { const held = rehold(whole(faces), n, k); return sure.every((c, i) => !c || c === held[i]); }), n + ' ' + shown + ' ' + seed);
  }
  assert.ok(some > 0);
});

test('a photo taken again joins the set it belongs to, not only the one it was taken again for', () => {
  for (const n of [3, 2]) {
    const faces = deal(n, 21), round = turnedRound(faces, n), spoilt = { ...round, U: [...round.U] };
    spoilt.U[0] = Object.keys(PAINT).find((c) => c !== round.U[0] && c !== round.U[n * n - 1]);
    const [near, far, wrong] = [faces, round, spoilt].map((f) => read(photo(n, f).image, n));
    const sets = [{ photos: [wrong] }, { photos: [near], screen: true }];
    const r = fewFrom({ step: 'join', sets, photos: [far], n });
    assert.deepEqual([r.how, r.set, r.total], ['added', 1, '1'], n + 'x' + n);
    assert.ok(sameCube(r.likely.colors, whole(faces), n));
    // Agreeing with none, it is said of the cube on screen, wherever that stands in the list.
    const other = read(photo(n, turnedRound(deal(n, 12), n)).image, n);
    const alone = fewFrom({ step: 'join', sets: [sets[1], sets[0]], photos: [other], n });
    assert.deepEqual([alone.how, alone.set], ['apart', 0]);
  }
});

test('a photo that agrees with a wrong one only through its doubts goes with the right one', () => {
  for (const n of [3, 2]) {
    const faces = deal(n, 21), round = turnedRound(faces, n), spoilt = { ...round, U: [...round.U] };
    spoilt.U[0] = Object.keys(PAINT).find((c) => c !== round.U[0] && c !== round.U[n * n - 1]);
    const [near, far, wrong] = [faces, round, spoilt].map((f) => read(photo(n, f).image, n));
    const doubted = (p, face, at) => ({ ...p, faces: { ...p.faces, [face]: p.faces[face].map((c, i) => (i === at ? { ...c, doubt: 0.5 } : c)) } });
    // The right photo waits behind the cube built from the wrong one.
    const sets = [{ photos: [wrong], screen: true }, { photos: [near] }];
    const r = fewFrom({ step: 'join', sets, photos: [doubted(far, 'U', 0)], n });
    assert.deepEqual([r.how, r.set, r.total], ['added', 1, '1'], n + 'x' + n);
    assert.ok(sameCube(r.likely.colors, whole(faces), n));
    // The wrong one was added to the right one, as its wrong square was doubted.
    const old = [doubted(near, 'F', 0), doubted(wrong, 'U', 0)], again = join({ old, photos: [far], n });
    assert.deepEqual([again.how, again.used, again.total, again.seen.every(Boolean)], ['replaced', [0], '1', true], n + 'x' + n);
  }
});

test('a photo added later joins the ones before, takes the place of a wrong one, or stands alone', () => {
  const n = 3, faces = deal(n, 11), [near, far] = [faces, turnedRound(faces, n)].map((f) => read(photo(n, f).image, n));
  const added = join({ old: [near], photos: [far], n });
  assert.deepEqual([added.ok, added.how, added.total], [true, 'added', '1']);
  // The far corner read wrong the first time: three squares of one of its faces in another colour.
  const wrong = structuredClone(far);
  for (const i of [0, 2, 6]) wrong.faces.U[i] = { name: wrong.faces.U[4].name, doubt: 0, next: wrong.faces.U[4].name };
  assert.equal(complete({ photos: [near, wrong], n }).ok, false);
  const again = join({ old: [near, wrong], photos: [far], n });
  assert.deepEqual([again.ok, again.how, again.used, again.total], [true, 'replaced', [0], '1']);
  assert.ok(sameCube(whole(faces), again.likely.colors, n));
  const other = join({ old: [near], photos: [read(photo(n, turnedRound(deal(n, 12), n)).image, n)], n });
  assert.deepEqual([other.ok, other.how, other.used], [true, 'apart', []]);
  assert.equal(join({ old: [near, near, near, near], photos: [far, far, far], n }).how, 'many');
});

test('squares painted before stay known when a photo is added, or are said not to fit', () => {
  const n = 3, faces = deal(n, 11), [near, far] = [faces, turnedRound(faces, n)].map((f) => read(photo(n, f).image, n));
  const first = complete({ photos: [near], n }), truth = turns.map((k) => rehold(whole(faces), n, k)).find((c) => first.seen.every((s, i) => !s || c[i] === first.likely.colors[i]));
  const base = truth.map((c, i) => (first.seen[i] || i === first.likely.unseen[0] ? c : null));
  const kept = join({ old: [near], photos: [far], base, n });
  assert.deepEqual([kept.how, kept.based, kept.unfit, kept.likely.colors.join('')], ['added', true, false, truth.join('')]);
  const spoilt = base.slice();
  first.likely.unseen.forEach((i) => { spoilt[i] = truth[4]; });
  const left = join({ old: [near], photos: [far], base: spoilt, n });
  assert.deepEqual([left.how, left.based, left.unfit, left.total], ['added', false, true, '1']);
});

test('a square whose place is a guess counts as doubted', () => {
  const cube = new Cube(2);
  putMarks(cube, cube.facelets().map((_c, i) => ['guess', 'place', 'doubt'][i] || null));
  assert.deepEqual(countMarks(cube), { guess: 1, doubt: 2 });
});
