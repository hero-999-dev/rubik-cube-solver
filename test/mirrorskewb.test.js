import test from 'node:test';
import assert from 'node:assert/strict';
import { Twisty } from '../src/core/twisty.js';
import { photoModel } from '../src/core/layout.js';
import { findSkewbSide, readMirrorSkewb } from '../src/core/mirrorskewb.js';
import { solveAny } from '../src/solver/index.js';
import { shoot, seeded } from './shots-kit.js';

const AXES = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
const model = photoModel('mirrorskewb');
for (const part of model.parts) for (const face of part.faces) face.color = 'Y'; // all of one metal
const sameHeld = (a, b) => model.group.some((_, h) => a.every((r, i) => model.mul[h][r] === b[i]));

// The moves of a mixed-up puzzle, the same for the same seed.
function mixed(random) {
  const usual = Math.random;
  Math.random = random;
  try { return new Twisty('mirrorskewb').scramble(); } finally { Math.random = usual; }
}
// Six pictures in any order, each turned any way, measured.
function measured(state, random, way = {}, change = (image) => image) {
  const order = AXES.map((n) => [random(), n]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  return order.map((n) => findSkewbSide(change(shoot(model, state, n, { turn: random() * 6.28, tilt: 0.08, random, ...way }))));
}

const WAYS = [['a little off straight', {}], ['from close by', { away: 5 }], ['grainy and further off straight', { noise: 12, tilt: 0.12, margin: 0.03 }]];
WAYS.forEach(([name, way], i) => {
  test(`a Mirror Skewb is read back from six photos taken ${name}, and solved`, () => {
    const random = seeded(71 + i), truth = new Twisty('mirrorskewb').apply(mixed(random).join(' '));
    const photos = measured(truth.state, random, way);
    assert.deepEqual(photos.map((p) => p.ok), Array(6).fill(true));
    const r = readMirrorSkewb(photos);
    assert.equal(r.ok, true, r.error);
    assert.equal(sameHeld(r.state, truth.state), true);
    assert.equal(r.usual, true);
    assert.equal([...r.faces].sort().join(''), 'BDFLRU');
    const built = new Twisty('mirrorskewb').setState(r.state);
    assert.equal(built.apply(solveAny({ twisty: 'mirrorskewb', state: r.state }).moves.join(' ')).isSolved(), true);
  });
});

test('one made as in a mirror is read too, and the moves found solve it', () => {
  const random = seeded(81), moves = mixed(random), truth = new Twisty('mirrorskewb').apply(moves.join(' '));
  const flip = (image) => {
    const from = new Uint32Array(image.data.buffer, image.data.byteOffset, image.data.length / 4), data = new Uint8ClampedArray(image.data.length), to = new Uint32Array(data.buffer);
    for (let y = 0; y < image.height; y++) for (let x = 0; x < image.width; x++) to[y * image.width + x] = from[y * image.width + image.width - 1 - x];
    return { ...image, data };
  };
  const r = readMirrorSkewb(measured(truth.state, random, {}, flip));
  assert.equal(r.ok, true, r.error);
  assert.equal(r.usual, false);
  // Seen in a mirror, right and left change places and every turn goes the other way.
  // (the corner's name says which it is, so R and L in it change places)
  const swapped = moves.map((m) => m.replace(/[RL]/g, (c) => (c === 'R' ? 'L' : 'R'))).map((m) => (m.endsWith("'") ? m.slice(0, -1) : m + "'"));
  assert.equal(sameHeld(r.state, new Twisty('mirrorskewb').apply(swapped.join(' ')).state), true);
});

test('photos of two puzzles, and too few, are refused', () => {
  const [a, b] = [61, 111].map((seed) => {
    const random = seeded(seed), state = new Twisty('mirrorskewb').apply(mixed(random).join(' ')).state;
    return AXES.map((n) => findSkewbSide(shoot(model, state, n, { turn: random() * 6.28, tilt: 0.08, random })));
  });
  assert.equal(readMirrorSkewb(a).ok, true);
  assert.deepEqual(readMirrorSkewb(a.slice(1)), { ok: false, error: 'count' });
  assert.equal(readMirrorSkewb([...a.slice(0, 5), b[5]]).error, 'fit');
  assert.equal(readMirrorSkewb([...a.slice(0, 3), ...b.slice(3)]).error, 'fit');
});

test('a picture with no such side in it is not taken for one', () => {
  const data = new Uint8ClampedArray(300 * 300 * 4).fill(200);
  assert.equal(findSkewbSide({ width: 300, height: 300, data }).ok, false);
});
