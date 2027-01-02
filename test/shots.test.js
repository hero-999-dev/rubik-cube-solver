import test from 'node:test';
import assert from 'node:assert/strict';
import { photoModel, canRead, sq1Canon, BOXES } from '../src/core/layout.js';
import { readShot, fromReads, readBoth, readPhotos, photoKinds, reachOf, lookOf } from '../src/core/shots.js';
import { Twisty, TWISTY } from '../src/core/twisty.js';
import { Cube, scramble } from '../src/core/cube.js';
import { markPieces, countMarks } from '../src/core/marks.js';
import { solveAny } from '../src/solver/index.js';
import { findFace } from '../src/core/stickers.js';
import { shoot, seeded } from './shots-kit.js';

const carry = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
const round = (v) => v.map((x) => Math.round(x * 100) + 0).join(',');

const sameLook = (model, a, b) => lookOf(model, a) === lookOf(model, b);

// A scrambled state of the kind, its photos taken upright in a shuffled order, and the reading.
function roundTrip(kind, seed) {
  const { model, rs, images } = photosOf(kind, seed);
  return { model, rs, r: readPhotos(kind, images, { upright: true }) };
}
// The same without the reading. look: 'plain' (a super cube with no arrows: a plain 3x3) or 'mirror'
// (every sticker of one colour). way: how the photos are taken (shots-kit.js); any: each is turned by
// some quarters too; h: the whole puzzle is turned by it first; moves: these instead of a scramble.
function photosOf(kind, seed, look = '', { any = false, h = 0, moves, ...way } = {}) {
  const model = photoModel(kind), rnd = seeded(seed);
  let rs;
  if (kind === 'void' || kind === 'super') {
    const c = new Cube(3, kind).apply(scramble(3, 25, rnd).join(' '));
    rs = c.cubies.map((q) => model.group.findIndex((g) => g.every((v, i) => v === q.m[i])));
  } else {
    const random = Math.random;
    Math.random = rnd;
    try {
      const p = new Twisty(kind);
      p.apply(moves ?? p.scramble().join(' '));
      rs = p.state;
    } finally {
      Math.random = random;
    }
  }
  rs = rs.map((r) => model.mul[h][r]);
  const order = model.planes.map((_, i) => i).sort(() => rnd() - 0.5);
  const shown = look === 'mirror'
    ? { ...model, parts: model.parts.map((pt) => ({ ...pt, faces: pt.faces.map((f) => ({ ...f, color: 'Y' })) })) } : model;
  // Turns change a Square-0's shape, so its faces are drawn as they stand after them.
  const [drawn, turned] = kind === 'square0' ? [photoModel(kind, rs), rs.map(() => 0)] : [shown, rs];
  const images = order.map((i) => shoot(drawn, turned, model.planes[i].n, {
    turn: (rnd() - 0.5) * 0.3 + (any ? (Math.floor(rnd() * 4) * Math.PI) / 2 : 0), tilt: 0.08, random: rnd,
    margin: kind === 'void' || kind === 'super' ? 0.14 : 0.055, arrows: kind === 'super' && !look,
    ...way, ...(way.light ? { light: [rnd() - 0.5, rnd(), rnd() - 0.5] } : {}),
  }));
  return { model, rs, images, order };
}

test('every twisty puzzle and the void and super cubes can be read here; the shape puzzles cannot (core/shape-photo.js reads those)', () => {
  for (const kind of ['pyraminx', 'skewb', 'diamond', 'dino', 'tower', 'floppy', 'domino', 'cuboid334', 'cuboid344', 'cuboid355', 'fto', 'megaminx', 'kilominx', 'square1', 'void', 'super']) {
    assert.equal(canRead(kind), true, kind);
  }
  for (const kind of ['nxn', 'mirror', 'fisher', 'axis']) assert.equal(canRead(kind), false, kind);
});

test('the ring of stickers on a megaminx is not taken for the face of a 3x3, seen at a slant or not; a void cube is', () => {
  const sides = (kind, way) => photosOf(kind, 31, '', way).images.slice(0, 5).map((image) => { const f = findFace(image); return f.ok ? f.rows : 0; });
  assert.ok(!sides('megaminx').includes(3));
  assert.deepEqual(sides('void'), [3, 3, 3, 3, 3]);
  assert.deepEqual(sides('void', { tilt: 0.3, away: 4 }), [3, 3, 3, 3, 3]);
});

// Read only as the puzzle the user chose (photos: 'chosen' in core/twisty.js): never offered for another.
const CHOSEN = Object.keys(TWISTY).filter((k) => TWISTY[k].photos === 'chosen');
// (Not read here: a Mirror Skewb is by core/mirrorskewb.js, a Clock by core/clock-photo.js, a Mirror Pyraminx and a Super Square-1 by those in core/shape-any.js.)
test('the puzzles read only when chosen can be read, and those with no way to be read here cannot', () => {
  assert.equal(CHOSEN.length, 34);
  for (const kind of CHOSEN) assert.equal(canRead(kind), true, kind);
  for (const kind of ['mirrorskewb', 'mirrorpyra', 'supersquare1', 'clock']) assert.equal(canRead(kind), false, kind);
});
// Its sides are much alike, and alike upside down: photos turned any way, uneven light, a slant and a near camera.
for (const [seed, way] of [[4, {}], [27, { any: true, light: 1 }], [16, { tilt: 0.18, away: 6 }], [18, { tilt: 0.18, away: 6 }]])
  test(`a square2 is read or refused, never read wrong: ${seed} ${JSON.stringify(way)}`, () => {
    const { model, rs, images } = photosOf('square2', seed, '', way), r = readPhotos('square2', images, { upright: !way.any });
    if (seed === 18 && !r.ok) return assert.equal(r.error, 'faces'); // too slanted for this one
    assert.ok(r.ok && r.fits, r.error);
    assert.ok(sameLook(model, r.state, rs));
    const p = new Twisty('square2');
    model.load(p, r.state);
    assert.ok(solveAny({ twisty: 'square2', state: p.state }).ok);
  });
const CLOSE = { teraminx: { size: 1500, fill: 0.9 }, petaminx: { size: 1500, fill: 1.6, margin: 0.04 } };
for (const kind of CHOSEN) {
  test(`a chosen ${kind} is read back from a photo of each face`, () => {
    // A Teraminx's and a Petaminx's stickers are small: their photos are taken large and close.
    const { model, rs, images } = photosOf(kind, 20, '', CLOSE[kind] || {});
    const r = readPhotos(kind, images, { upright: true });
    assert.equal(r.ok, true, r.error);
    assert.ok([r.state, ...r.others].some((s) => sameLook(model, s, rs)), `wrong ${r.wrong.length} fits ${r.fits}`);
  });
}

// The four stickers of some sides of a Square-0 lie nearly alike turned a quarter: laid so, two sides came
// out with their colours going round, and the right puzzle was refused for four stickers that fit no piece.
test('the sides of a Square-0 are not read a quarter turned', () => {
  for (const seed of [20, 22]) {
    const { model, rs, images } = photosOf('square0', seed, '', { size: 450 });
    const r = readPhotos('square0', images, { upright: true });
    assert.ok(r.ok && r.fits, r.error);
    assert.deepEqual([r.wrong.length, r.others.length], [0, 0]);
    assert.ok(sameLook(model, r.state, rs));
  }
});

// What the page builds: at most this many stickers that fit no piece (renderer/photos-puzzle.js). Photos
// with one side taken twice come to as many as photos read a little wrong, and with no other puzzle
// near: so more are not let through, and what is let through is never certain.
test('a side photographed twice is refused or built as a guess', () => {
  for (const [kind, seed] of [['skewb', 1], ['skewb', 3], ['dino', 1], ['dino', 3], ['square0', 1], ['square0', 5]]) {
    const { model, images } = photosOf(kind, seed, '', { size: 450 });
    const twice = images.map((image, i) => (i === seed % 6 ? images[(i + 1) % 6] : image));
    const r = readPhotos(kind, twice, { upright: true });
    if (!r.ok) continue;
    const stickers = model.planes.reduce((n, pl) => n + pl.slots.length, 0);
    assert.ok(r.wrong.length > Math.max(3, stickers / 8) || r.cost > 2, `${kind} ${seed}: cost ${r.cost}`);
  }
});

test('the stickers that fit no piece are marked on the pieces they were corrected on', () => {
  let found = 0;
  for (const [kind, moves] of [['skewb', "UFL DBR' UBL"], ['pyraminx', "U R' L"], ['square0', 'U / D']]) {
    // Two stickers of one corner have changed colours: no piece is like that.
    const { model, rs, order } = photosOf(kind, 5, '', { moves, size: 60 });
    const [drawn, turned] = kind === 'square0' ? [photoModel(kind, rs), rs.map(() => 0)] : [model, rs];
    const piece = model.parts.findIndex((p) => p.faces.length === 3), random = seeded(5);
    const [a, b] = drawn.parts[piece].faces.map((f) => f.color);
    const odd = { ...drawn, parts: drawn.parts.map((p, i) => (i !== piece ? p : { ...p, faces: p.faces.map((f, k) => ({ ...f, color: [b, a][k] ?? f.color })) })) };
    const images = order.map((i) => shoot(odd, turned, model.planes[i].n, { tilt: 0.05, size: 450, random }));
    const r = readPhotos(kind, images, { upright: true });
    assert.ok(r.ok, r.error);
    assert.ok(r.wrong.length > 0 && r.cost > 2, `${kind}: ${r.wrong.length} wrong, cost ${r.cost}`);
    assert.equal(r.doubts.length, 1 + r.others.length);
    assert.equal(r.doubts[0].length, r.wrong.length);
    const cube = new Twisty(kind);
    model.load(cube, r.state);
    markPieces(cube, r.doubts[0]);
    assert.equal(countMarks(cube).doubt, r.wrong.length);
    if (!sameLook(model, r.state, rs)) continue;
    // The marks are on the two colours that changed places, each told with the photo that shows it.
    const shown = drawn.parts[piece].faces.slice(0, 2).map((f) => {
      const n = carry(model.group[turned[piece]], f.normal);
      return f.color + order.findIndex((i) => model.planes[i].n.every((v, k) => Math.abs(v - n[k]) < 0.01));
    });
    const marked = r.doubts[0].map(({ piece: j, face }, i) => model.parts[j].faces[face].color + r.wrong[i].photo);
    assert.deepEqual(marked.sort(), shown.sort(), kind);
    found++;
  }
  assert.ok(found > 1);
});

test('too few photos are told, not guessed', () => {
  const r = readPhotos('pyraminx', []);
  assert.equal(r.ok, false);
  assert.equal(r.error, 'count');
  assert.equal(r.need, photoModel('pyraminx').planes.length);
});

for (const [kind, seed] of [['pyraminx', 3], ['skewb', 5], ['dino', 7]]) {
  test(`a scrambled ${kind} is read back from its photos`, () => {
    const { model, rs, r } = roundTrip(kind, seed);
    assert.equal(r.ok, true, r.error);
    assert.ok([r.state, ...r.others].some((s) => sameLook(model, s, rs)), 'the puzzle in the photos is among the readings');
    assert.ok(sameLook(model, r.state, rs), 'the first reading is the puzzle in the photos');
    // What was read is a state the puzzle can be turned to, so the solver solves it.
    const p = new Twisty(kind);
    model.load(p, r.state);
    const s = solveAny({ twisty: kind, state: p.state });
    assert.equal(s.ok, true, s.error);
    assert.equal(p.apply(s.moves.join(' ')).isSolved(), true);
  });
}

// Toys are not all made to the proportions drawn here: the same puzzle with its cuts nearer to the
// middle or further from it.
for (const [kind, by] of [['megaminx', 0.93], ['megaminx', 1.08], ['pyraminx', 1.15], ['fto', 1.2], ['domino', 0.75], ['cuboid355', 0.87]])
  test(`a ${kind} whose cuts stand ${by} times as far out is read all the same`, () => {
    const made = `${kind} made ${by}`;
    TWISTY[made] = { ...TWISTY[kind], cuts: TWISTY[kind].cuts.map((c) => ({ ...c, d: c.d * by })) };
    try {
      const model = photoModel(kind), other = photoModel(made), p = new Twisty(kind);
      assert.equal(other.parts.length, model.parts.length);
      const keys = TWISTY[kind].solve, random = seeded(3);
      for (let i = 0; i < 25; i++) p.apply(keys[Math.floor(random() * keys.length)] + (/^(domino|cuboid)/.test(kind) ? '2' : ''));
      const rs = [...p.state];
      const r = readPhotos(kind, other.planes.map((pl, i) => shoot(other, rs, pl.n, { size: 600, noise: 8, tilt: 0.06, random: seeded(50 + i) })));
      assert.equal(r.ok, true, r.error);
      assert.ok([r.state, ...r.others].some((s) => sameLook(model, s, rs)));
    } finally { delete TWISTY[made]; }
  });

// The boxes: several real puzzles may fit the photos, so the one photographed is looked for among the
// readings, and a single reading at no more than this cost is what the app calls certain.
const certain = (r) => r.ok && !r.others.length && r.fits && r.cost <= 2;
const solves = (kind, state) => {
  const s = solveAny({ twisty: kind, state });
  return s.ok && new Twisty(kind).setState(state).apply(s.moves.join(' ')).isSolved();
};
const LIT = { size: 600, noise: 14, light: true };
for (const [kind, seed] of [['domino', 21], ['cuboid334', 22], ['cuboid344', 23], ['cuboid355', 24], ['tower', 25]]) {
  for (const [how, way] of [
    ['taken with the top up, off straight and each in its own light', { ...LIT, tilt: 0.2 }],
    ['taken any way up', { ...LIT, tilt: 0.12, any: true }],
    ['taken from close by', { ...LIT, tilt: 0.15, away: 4, any: true }],
  ]) {
    test(`a scrambled ${kind} is among the readings of its photos ${how}`, () => {
      const { model, rs, images } = photosOf(kind, seed, '', way);
      const r = readPhotos(kind, images);
      assert.equal(r.ok, true, r.error);
      const all = [r.state, ...r.others];
      assert.ok(all.some((s) => sameLook(model, s, rs)));
      for (const s of all) assert.ok(solves(kind, s), 'every reading is a puzzle that can be solved');
    });
  }
}

for (const [kind, seed] of [['domino', 31], ['cuboid344', 33], ['cuboid355', 34]]) {
  test(`a sticker of a ${kind} lost in a glare does not make its face a smaller one`, () => {
    const { model, rs, images, order } = photosOf(kind, seed, '', { ...LIT, tilt: 0.1 });
    // The middle of the first big face is white.
    const at = order.findIndex((i) => model.planes[i].slots.length === Math.max(...model.planes.map((pl) => pl.slots.length)));
    const { data, width } = images[at], r0 = width * 0.05;
    const c = kind === 'cuboid344' ? width * 0.56 : width / 2;
    for (let y = Math.ceil(c - r0); y < c + r0; y++)
      for (let x = Math.ceil(c - r0); x < c + r0; x++) if (Math.hypot(x - c, y - c) < r0) data.fill(255, (y * width + x) * 4, (y * width + x) * 4 + 4);
    const reads = images.map((image) => readShot(image, model));
    reads.forEach((x, i) => assert.ok(x.ok && model.classes[x.cls].planes.includes(order[i]), 'photo ' + i));
    const r = readBoth(model, reads);
    assert.equal(r.ok, true, r.error);
    assert.ok([r.state, ...r.others].some((s) => sameLook(model, s, rs)));
  });
}

// Turned little, a box has many faces alike: the photos fit many layings, and the right one must be tried.
for (const [kind, moves, seed] of [['cuboid344', "Dw2 F2 Bw2 L R' F2", 5], ['cuboid344', 'F2 Uw2 R2 Bw2 B2 D2', 5], ['cuboid334', 'F2 B2 D2 F2 L2 F2', 5]])
  test(`a ${kind} after ${moves} is among the readings of its photos taken any way up`, () => {
    const { model, rs, images } = photosOf(kind, seed, '', { moves, any: true, size: 600, tilt: 0.1, noise: 10 });
    const r = readPhotos(kind, images);
    assert.equal(r.ok, true, r.error);
    assert.ok([r.state, ...r.others].some((s) => sameLook(model, s, rs)));
  });

// Photos of one puzzle with another chosen: nothing is built, and the app goes on to say which it is.
for (const [shown, chosen] of [['cuboid355', 'cuboid344'], ['cuboid355', 'domino'], ['cuboid334', 'domino'], ['floppy', 'domino'], ['domino', 'tower']])
  for (const moves of ['', undefined])
    test(`photos of a ${moves === '' ? 'solved' : 'scrambled'} ${shown} are not read as a ${chosen}`, () => {
      const { images } = photosOf(shown, 61, '', { moves, size: 600, tilt: 0.1, noise: 10 });
      const r = readPhotos(chosen, images);
      assert.equal(r.ok, false);
      assert.equal(r.error, 'kinds');
      const { kinds } = photoKinds(images, SIX);
      assert.equal(kinds[0].kind, shown);
      assert.ok(kinds[0].fit > kinds[1].fit + 0.05, JSON.stringify(kinds.slice(0, 2)));
    });

test('one face of a box photographed twice, and another not at all, is never certain', () => {
  for (const kind of ['domino', 'cuboid334', 'cuboid344', 'cuboid355']) {
    const { model, images, order } = photosOf(kind, 41, '', LIT);
    const like = (a, b) => model.planes[order[a]].slots.length === model.planes[order[b]].slots.length;
    images[5] = images[[0, 1, 2, 3, 4].find((i) => like(i, 5))];
    assert.equal(certain(readPhotos(kind, images)), false, kind);
  }
});

test('a box photographed with the whole of it turned is still a puzzle turns can reach', () => {
  for (const kind of ['cuboid334', 'cuboid355']) {
    const model = photoModel(kind), homes = model.parts.map((p) => round(p.home));
    const h = model.group.findIndex((g, i) => i && model.parts.every((p) => homes.includes(round(carry(g, p.home)))));
    assert.ok(h > 0);
    const { rs, images } = photosOf(kind, 51, '', { ...LIT, h });
    const r = fromReads(model, images.map((image) => readShot(image, model)), { upright: true });
    assert.equal(r.ok, true, r.error);
    assert.equal(r.fits, true, kind);
    assert.ok([r.state, ...r.others].some((s) => sameLook(model, s, rs)), kind);
  }
});

test('a state that turns can reach is never refused, however the whole puzzle stands', () => {
  for (const kind of ['pyraminx', 'skewb', 'dino', 'floppy', ...BOXES]) {
    const model = photoModel(kind), reach = reachOf(model), homes = model.parts.map((p) => round(p.home));
    const whole = model.group.map((_, h) => h).filter((h) => model.parts.every((p) => homes.includes(round(carry(model.group[h], p.home)))));
    for (let i = 0; i < 10; i++) {
      const p = new Twisty(kind);
      p.apply(p.scramble().join(' '));
      for (const h of whole) assert.ok(reach(p.state.map((r) => model.mul[h][r])), `${kind}, whole turn ${h}`);
    }
  }
});

test('a void cube read from photos is solved', () => {
  const { model, rs, r } = roundTrip('void', 9);
  assert.equal(r.ok, true, r.error);
  assert.ok(sameLook(model, r.state, rs));
  const c = new Cube(3, 'void');
  model.load(c, r.state);
  const s = solveAny({ n: 3, colors: c.facelets('face') });
  assert.equal(s.ok, true, s.error);
  assert.equal(c.apply(s.moves.join(' ')).isSolved(), true);
});

test('a super cube read from photos is solved with its centres turned right', () => {
  const { model, rs, r } = roundTrip('super', 13);
  assert.equal(r.ok, true, r.error);
  assert.ok(sameLook(model, r.state, rs));
  const c = new Cube(3, 'super');
  model.load(c, r.state);
  const s = solveAny({ n: 3, colors: c.facelets('face'), cubies: c.cubies.map((q) => q.m), twists: true });
  assert.equal(s.ok, true, s.error);
  assert.equal(c.apply(s.moves.join(' ')).isSolved(), true);
});

// The shape of a Square-1 layer: bit u set where a piece starts at the u-th twelfth of the turn.
function layerMask(model, rs, side) {
  let mask = 0;
  for (let j = 0; j < 16; j++) {
    const p = carry(model.group[rs[j]], model.parts[j].home);
    if (Math.sign(p[1]) !== side) continue;
    const deg = (Math.atan2(p[2], p[0]) * 180) / Math.PI - (j % 2 ? 15 : 0);
    mask |= 1 << (((Math.round(deg / 30) % 12) + 12) % 12);
  }
  return mask;
}

for (const seed of [201, 400, 503]) {
  test(`a Square-1 out of cube shape is read back from its photos (${seed})`, () => {
    const { model, rs, r } = roundTrip('square1', seed);
    const cube = sq1Canon(0b11011011011);
    assert.ok(sq1Canon(layerMask(model, rs, 1)) !== cube || sq1Canon(layerMask(model, rs, -1)) !== cube, 'the scramble left cube shape');
    assert.equal(r.ok, true, r.error);
    assert.ok(sameLook(model, r.state, rs), 'the first reading is the puzzle in the photos');
    const p = new Twisty('square1');
    model.load(p, r.state);
    const s = solveAny({ twisty: 'square1', state: p.state });
    assert.equal(s.ok, true, s.error);
    assert.equal(p.apply(s.moves.join(' ')).isSolved(), true);
  });
}

// Photos sent while another puzzle is chosen: which puzzle they show.
const SIX = ['skewb', 'dino', 'tower', 'floppy', 'domino', 'cuboid334', 'cuboid344', 'cuboid355', 'square1', 'void', 'super', '2x2', '3x3', '4x4', '5x5'];
for (const kind of ['skewb', 'dino', 'tower', 'floppy', 'square1']) {
  test(`photos of a ${kind} are told from those of the other puzzles of six faces`, () => {
    const r = photoKinds(photosOf(kind, 11).images, SIX);
    assert.equal(r.mirror, false);
    assert.equal(r.kinds[0].kind, kind, JSON.stringify(r.kinds.slice(0, 3)));
    assert.ok(r.kinds[0].fit > r.kinds[1].fit + 0.05, JSON.stringify(r.kinds.slice(0, 2)));
  });
}
// The big faces of a 3x4x4 are a 4x4's own, and half its stickers: its lead over that cube is small.
for (const kind of ['domino', 'cuboid334', 'cuboid344', 'cuboid355']) {
  test(`photos of a ${kind} are told from those of the other puzzles of six faces`, () => {
    const r = photoKinds(photosOf(kind, 11, '', { size: 600 }).images, SIX);
    assert.equal(r.mirror, false);
    assert.equal(r.kinds[0].kind, kind, JSON.stringify(r.kinds.slice(0, 3)));
    assert.ok(r.kinds[0].fit > r.kinds[1].fit + 0.03, JSON.stringify(r.kinds.slice(0, 2)));
  });
}
test('photos of a plain cube fit a cube best, and a mirror cube is told by its one colour', () => {
  const plain = photoKinds(photosOf('super', 12, 'plain').images, SIX);
  assert.equal(plain.mirror, false);
  assert.ok(['3x3', 'super', 'void'].includes(plain.kinds[0].kind), plain.kinds[0].kind);
  assert.equal(photoKinds(photosOf('super', 12, 'mirror').images, SIX).mirror, true);
});
test('a diamond and an FTO are told apart, and a kind with another count of faces never fits', () => {
  assert.equal(photoKinds(photosOf('diamond', 13).images, ['fto', 'diamond']).kinds[0].kind, 'diamond');
  assert.equal(photoKinds(photosOf('fto', 13).images, ['diamond', 'fto']).kinds[0].kind, 'fto');
  assert.equal(photoKinds(photosOf('fto', 13).images, ['skewb']).kinds[0].fit, -Infinity);
});

test('too few photos of a Megaminx still look like it, and photos of another puzzle do not', () => {
  const kinds = ['floppy', 'square1', 'tower', 'dino', 'skewb', '2x2', '3x3', 'megaminx'];
  const mega = photosOf('megaminx', 5).images;
  assert.equal(photoKinds(mega.slice(0, 11), kinds, true, 'megaminx').kinds[0].kind, 'megaminx');
  assert.equal(photoKinds(mega.slice(0, 6), kinds, false, 'megaminx').kinds[0].kind, 'megaminx');
  assert.equal(photoKinds(photosOf('skewb', 5).images, kinds, false, 'megaminx').kinds[0].kind, 'skewb');
  // Without part, a puzzle with more faces than there are photos is not weighed.
  assert.equal(photoKinds(mega.slice(0, 6), ['megaminx']).kinds[0].fit, -Infinity);
});

// A shadow's edge across the puzzle, a warm lamp, or a lamp mirrored in the stickers: the first sharing out
// of the colours goes wrong, the pieces then set it right.
function spoil(image, way, rnd) {
  const { width: w, height: h, data } = image, out = new Uint8ClampedArray(data);
  const a = rnd() * 2 * Math.PI, off = (rnd() - 0.5) * 0.2, x = 0.3 + rnd() * 0.4, y = 0.3 + rnd() * 0.4;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const u = i / w, v = j / h, side = (u - 0.5) * Math.cos(a) + (v - 0.5) * Math.sin(a) - off;
    const dim = way === 'shadow' ? 0.52 + 0.48 * Math.max(0, Math.min(1, (side + 0.015) / 0.03)) : 1;
    const glow = way === 'glare' ? 230 * Math.exp(-((u - x) ** 2 + (v - y) ** 2) / 0.008) : 0;
    for (let k = 0; k < 3; k++) out[(j * w + i) * 4 + k] = data[(j * w + i) * 4 + k] * dim + glow;
  }
  return { data: out, width: w, height: h };
}
for (const [kind, way, seed] of [['megaminx', 'shadow', 11], ['kilominx', 'shadow', 11], ['fto', 'shadow', 11], ['skewb', 'glare', 11]])
  test(`${kind}: photos with a ${way} on them are read`, () => {
    const model = photoModel(kind), rnd = seeded(seed), was = Math.random, puzzle = new Twisty(kind);
    Math.random = rnd;
    try { puzzle.apply(puzzle.scramble().join(' ')); } finally { Math.random = was; }
    const images = model.planes.map((pl) => spoil(shoot(model, puzzle.state, pl.n, { turn: (rnd() - 0.5) * 0.3, tilt: 0.08, random: rnd }), way, rnd));
    const r = readPhotos(kind, images, { upright: true });
    assert.ok(r.ok, r.error);
    assert.ok(r.fits, 'the turns can make it');
    assert.ok([r.state, ...r.others].some((s) => lookOf(model, s) === lookOf(model, puzzle.state)), 'the puzzle photographed');
  });
