import test from 'node:test';
import assert from 'node:assert/strict';
import { readFace } from '../src/core/face.js';
import { nameColors } from '../src/core/colors.js';
import { fitFaces } from '../src/core/validate.js';
import { SMALL, mended, photoFault } from '../src/core/mend.js';
import { badPhoto, mixed, seeded } from './plain-kit.js';

// Six photos of a mixed cube, taken badly in the same way, as small as the page mends them.
function shots(n, seed, harm) {
  const all = mixed(n, seed), random = seeded(seed * 7 + n);
  return { all, images: Array.from({ length: 6 }, (_v, f) => badPhoto(all.slice(f * n * n, (f + 1) * n * n),
    { size: SMALL, turn: (random() - 0.5) * 8, fill: 0.7, random, noise: 3, ...harm })) };
}
const read = (images, n) => images.map((image) => readFace(image, n).colors);
// The cube these colours make, each colour named by the face it is the middle of; null when none.
function cubeOf(colors, n) {
  if (colors.some((c) => !c.ok || c.n !== n)) return null;
  const named = nameColors(colors.map((c) => c.cells), colors.map((c) => c.burnt));
  const r = named.ok && fitFaces(named.faces, n, { placed: true, doubts: [] });
  return r && r.ok ? named.faces.flat() : null;
}
// The same squares alike in both, whatever the colours are called.
const alike = (a, b) => new Set(a.map((c, i) => c + b[i])).size === 6 && new Set(a).size === 6;

for (const [name, n, harm] of [
  ['very blurred', 6, { blur: 0.03 }],
  ['dark and blurred', 3, { light: 0.13, blur: 0.02 }],
  ['washed out and blurred', 3, { haze: [165, 0.2], blur: 0.025 }],
  ['dark, blurred and in yellow light', 4, { light: 0.2, blur: 0.022, cast: [1, 0.72, 0.2] }],
]) test('photos ' + name + ' are read once they are mended, and not before', () => {
  const { all, images } = shots(n, 5, harm);
  assert.equal(cubeOf(read(images, n), n), null);
  const got = cubeOf(read(mended(images), n), n);
  assert.ok(got && alike(got, all));
});

test('mending good photos leaves their colours what they were', () => {
  const { all, images } = shots(3, 2, {});
  assert.ok(alike(cubeOf(read(mended(images), 3), 3), all));
});

test('mending leaves the photos given as they are', () => {
  const { images } = shots(3, 3, { blur: 0.02 }), was = images.map(({ data }) => data.slice());
  mended(images).forEach(({ width, height, data }, i) => {
    assert.deepEqual(images[i].data, was[i]);
    assert.deepEqual([width, height, data.length], [SMALL, SMALL, was[i].length]);
  });
});

test('what is wrong with a photo is measured: dark, pale, blurred, or nothing', () => {
  for (const [want, harm] of [['', {}], ['', { turn: 7, noise: 20 }], ['', { light: 0.6 }], ['', { cast: [1, 0.72, 0.2] }], ['', { table: [246, 246, 246] }],
    ['dark', { light: 0.25 }], ['dark', { light: 0.2, blur: 0.03 }], ['pale', { haze: [150, 0.3] }], ['pale', { light: 2.4 }],
    ['blurred', { blur: 0.03 }], ['blurred', { blur: 0.03, cast: [1, 0.72, 0.2] }]])
    for (const n of [2, 7]) for (const image of shots(n, 4, harm).images) assert.equal(photoFault(image), want, n + ' ' + JSON.stringify(harm));
});

test('a cube with no black on it, on a white table, is not called washed out', () => {
  for (const face of ['RGBO', 'RRGB', 'WRGB']) for (const white of [240, 255]) {
    const image = badPhoto([...face], { size: SMALL, table: [white, white, white], body: [176, 30, 36], random: seeded(5) });
    assert.notEqual(photoFault(image), 'pale', face + ' ' + white);
  }
});
