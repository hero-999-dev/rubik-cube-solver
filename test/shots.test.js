import test from 'node:test';
import assert from 'node:assert/strict';
import { photoModel, canRead, sq1Canon } from '../src/core/layout.js';
import { readPhotos, photoKinds } from '../src/core/shots.js';
import { Twisty } from '../src/core/twisty.js';
import { Cube, scramble } from '../src/core/cube.js';
import { solveAny } from '../src/solver/index.js';
import { shoot, seeded } from './shots-kit.js';

const carry = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
const round = (v) => v.map((x) => Math.round(x * 100) + 0).join(',');

// How a puzzle looks with its pieces turned by rs, the whole of it turned by h: every sticker's place
// and colour (and a super cube centre's arrow), in one sorted list.
function look(model, rs, h) {
  return model.parts.flatMap((p, j) => p.faces.map((f) => {
    const g = model.group[model.mul[h][rs[j]]];
    return round(carry(g, f.mid)) + f.color + (p.centre && model.kind === 'super' ? round(carry(g, [0.3, 0.7, 0.1])) : '');
  })).sort().join('|');
}
const sameLook = (model, a, b) => model.group.some((_, h) => look(model, a, h) === look(model, b, 0));

// A scrambled state of the kind, its photos taken upright in a shuffled order, and the reading.
function roundTrip(kind, seed) {
  const { model, rs, images } = photosOf(kind, seed);
  return { model, rs, r: readPhotos(kind, images, { upright: true }) };
}
// The same without the reading. look: 'plain' (a super cube with no arrows: a plain 3x3) or 'mirror'
// (every sticker of one colour).
function photosOf(kind, seed, look = '') {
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
      p.apply(p.scramble().join(' '));
      rs = p.state;
    } finally {
      Math.random = random;
    }
  }
  const order = model.planes.map((_, i) => i).sort(() => rnd() - 0.5);
  const shown = look === 'mirror'
    ? { ...model, parts: model.parts.map((pt) => ({ ...pt, faces: pt.faces.map((f) => ({ ...f, color: 'Y' })) })) } : model;
  const images = order.map((i) => shoot(shown, rs, model.planes[i].n, {
    turn: (rnd() - 0.5) * 0.3, tilt: 0.08, random: rnd,
    margin: kind === 'void' || kind === 'super' ? 0.14 : 0.055, arrows: kind === 'super' && !look,
  }));
  return { model, rs, images };
}

test('every twisty puzzle and the void and super cubes can be read; the shape puzzles cannot', () => {
  for (const kind of ['pyraminx', 'skewb', 'diamond', 'dino', 'tower', 'floppy', 'fto', 'megaminx', 'kilominx', 'square1', 'void', 'super']) {
    assert.equal(canRead(kind), true, kind);
  }
  for (const kind of ['nxn', 'mirror', 'fisher', 'axis']) assert.equal(canRead(kind), false, kind);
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
const SIX = ['skewb', 'dino', 'tower', 'floppy', 'square1', 'void', 'super', '2x2', '3x3', '4x4', '5x5'];
for (const kind of ['skewb', 'dino', 'tower', 'floppy', 'square1']) {
  test(`photos of a ${kind} are told from those of the other puzzles of six faces`, () => {
    const r = photoKinds(photosOf(kind, 11).images, SIX);
    assert.equal(r.mirror, false);
    assert.equal(r.kinds[0].kind, kind, JSON.stringify(r.kinds.slice(0, 3)));
    assert.ok(r.kinds[0].fit > r.kinds[1].fit + 0.05, JSON.stringify(r.kinds.slice(0, 2)));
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
