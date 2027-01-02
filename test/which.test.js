// Photos sent with another puzzle chosen: which one they show (core/which.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { whichPuzzle } from '../src/core/which.js';
import { findBlobs } from '../src/core/stickers.js';
import { photoModel } from '../src/core/layout.js';
import { Twisty } from '../src/core/twisty.js';
import { Cube, scramble } from '../src/core/cube.js';
import { Gear } from '../src/core/gear.js';
import { Mixup } from '../src/core/mixup.js';
import { shoot, seeded } from './shots-kit.js';
import { shootSolid } from './solid-kit.js';
import { photo, deal } from './photo-kit.js';

// Photos of a scrambled puzzle, one of each face. look: 'plain' (a super cube with no arrows: a 3x3),
// 'mirror' (every sticker of one colour).
function photos(kind, seed, look = '') {
  const model = photoModel(kind), random = seeded(seed), own = Math.random;
  let rs;
  if (kind === 'super') {
    const c = new Cube(3, kind).apply(scramble(3, 25, random).join(' '));
    rs = c.cubies.map((q) => model.group.findIndex((g) => g.every((v, i) => v === q.m[i])));
  } else {
    Math.random = random;
    try {
      const p = new Twisty(kind);
      p.apply(p.scramble().join(' '));
      rs = p.state;
    } finally {
      Math.random = own;
    }
  }
  const shown = look === 'mirror'
    ? { ...model, parts: model.parts.map((pt) => ({ ...pt, faces: pt.faces.map((f) => ({ ...f, color: 'Y' })) })) } : model;
  return model.planes.map((p) => shoot(shown, rs, p.n, { size: 600, turn: 0.1, tilt: 0.05, random }));
}

test('a plain 3x3 sent as another puzzle is known, and is not taken for one when it is chosen', () => {
  const images = photos('super', 12, 'plain');
  assert.equal(whichPuzzle(images, { chosen: '2x2', size: 2, plain: '3x3' }), '3x3');
  assert.equal(whichPuzzle(images, { chosen: 'skewb' }), '3x3');
  assert.equal(whichPuzzle(images, { chosen: 'mixup', sure: 0.6 }), '3x3');
  assert.equal(whichPuzzle(images, { chosen: '3x3', size: 3 }), null);
});

test('other puzzles sent as a 3x3 are known by their own shapes, and the one chosen is not offered', () => {
  for (const kind of ['skewb', 'pyraminx', 'dino']) {
    const images = photos(kind, 11);
    assert.equal(whichPuzzle(images, { chosen: '3x3', size: 3 }), kind);
    assert.equal(whichPuzzle(images, { chosen: kind }), null);
  }
});

test('a cube of one colour is offered as the mirror cubes, and not when one of them is chosen', () => {
  const images = photos('super', 12, 'mirror');
  assert.equal(whichPuzzle(images, { chosen: '3x3', size: 3 }), 'mirrors');
  assert.equal(whichPuzzle(images, { chosen: '2x2', size: 2, plain: 'mirror' }), 'mirrors');
  assert.equal(whichPuzzle(images, { chosen: 'mirror4' }), null);
});

test('a Gear Cube is known by its own reader, whatever size its faces were counted as', () => {
  const cube = new Gear(), images = [[0, 1, 0], [1, 0, 0], [0, 0, 1], [0, -1, 0], [-1, 0, 0], [0, 0, -1]].map((n) => shootSolid(cube, n, { size: 500 }));
  assert.equal(whichPuzzle(images, { chosen: '3x3', size: 3, plain: '2x2' }), 'gear');
});

test('photos with next to nothing in them name no puzzle, and do not hang the search for stickers', () => {
  const blank = { width: 300, height: 300, data: new Uint8ClampedArray(300 * 300 * 4).fill(200) };
  const thin = { ...blank, data: blank.data.slice() };
  for (let y = 40; y < 260; y += 20) for (let x = 20; x < 280; x++) thin.data.set([20, 20, 20, 255], (y * 300 + x) * 4);
  for (const image of [blank, thin]) {
    findBlobs(image);
    assert.equal(whichPuzzle(Array(6).fill(image), { chosen: 'skewb' }), null);
  }
});

test('two corners of a box puzzle sent as a plain cube or another box: that box', () => {
  const corners = (kind) => {
    const model = photoModel(kind), { state } = model.make();
    return [1, -1].map((s) => shoot(model, state, [1, 1.05 * s, 1.1], { size: 700, fill: 0.8, away: 5, random: seeded(4) }));
  };
  const box = corners('cuboid355');
  assert.equal(whichPuzzle(box, { chosen: '3x3', size: 3 }), 'cuboid355');
  assert.equal(whichPuzzle(box.slice(0, 1), { chosen: 'cuboid445' }), 'cuboid355');
  assert.equal(whichPuzzle(corners('domino'), { chosen: '2x2', size: 2 }), 'domino');
});

test('corners of a plain cube are never taken for a box', () => {
  for (const n of [2, 3, 4, 5])
    assert.equal(whichPuzzle([photo(n, deal(n, n), { w: 640, h: 640 }).image], { chosen: n === 3 ? '2x2' : '3x3', size: n === 3 ? 2 : 3 }), null, `${n}x${n}`);
});

test('a Mixup Cube mixed with turns of its faces alone is not taken for a 3x3', () => {
  const random = seeded(1), cube = new Mixup();
  for (let i = 0; i < 20; i++) cube.apply('RUFLDB'[Math.floor(random() * 6)] + ['', '2', "'"][Math.floor(random() * 3)]);
  const images = [[0, 1, 0], [1, 0, 0], [0, 0, 1], [0, -1, 0], [-1, 0, 0], [0, 0, -1]].map((n) => shootSolid(cube, n, { size: 600, random, turn: 0.2, tilt: 0.05 }));
  assert.equal(whichPuzzle(images, { chosen: 'mixup', sure: 0.6 }), null);
});

test('four photos in one colour: one of the mirror cubes, not a certain one', () => {
  const images = photos('super', 12, 'mirror').slice(0, 4);
  assert.equal(whichPuzzle(images, { chosen: '3x3', size: 3 }), 'mirrors');
  assert.equal(whichPuzzle(images, { chosen: 'mirrorpyra' }), null);
});
