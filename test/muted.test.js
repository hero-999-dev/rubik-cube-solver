// A cube in muted colours, photographed on a table: weak colours a warm lamp brings nearer still,
// dark stickers hardly lighter than the body, a face near the picture's edge. Drawn pictures only.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Cube, scramble } from '../src/core/cube.js';
import { findFace } from '../src/core/stickers.js';
import { faceColors, nameColors, manyColours } from '../src/core/colors.js';
import { fitFaces, rotateFace, piecesOf } from '../src/core/validate.js';
import { photoKinds } from '../src/core/shots.js';
import { solveAny } from '../src/solver/index.js';

function numbers(seed) {
  let s = seed >>> 0;
  return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
}

const BODY = [40, 33, 29], GLINT = [150, 132, 112]; // the body, and where the lamp glints on its edge
// cream, light grey, lilac, pink, gold and dark grey, by the letters of the usual colours
const MUTED = { W: [196, 184, 166], G: [164, 160, 148], B: [156, 140, 166], R: [186, 142, 142], Y: [184, 144, 84], O: [84, 74, 70] };
const COOL = { W: [190, 192, 196], G: [158, 166, 172], B: [148, 142, 186], R: [182, 146, 162], Y: [182, 150, 102], O: [78, 78, 84] };
const LAMPS = [
  { light: 1, cast: [1, 0.97, 0.9] }, { light: 0.72, cast: [1, 0.95, 0.86] }, { light: 0.9, cast: [1, 1, 0.96] },
  { light: 0.8, cast: [1, 0.93, 0.88] }, { light: 1.1, cast: [1, 0.98, 0.88] }, { light: 0.84, cast: [0.97, 0.97, 0.95] },
];
// A face drawn head-on, its left upper corner at x, y; the stickers' rims are blurred a little, as
// a camera's are, and the light falls off across the picture. sheen: the pieces
// whose edge has a glint of the lamp on it: there no dark line parts the sticker from what is beside.
function picture(face, { paint = MUTED, light = 1, cast = [1, 1, 1], x = 96, y = 90, seed = 1, table = [176, 128, 84], sheen = [] } = {}) {
  const w = 600, h = 600, n = Math.round(Math.sqrt(face.length)), step = 408 / n, rand = numbers(seed);
  const at = (px, py) => {
    const u = px - x, v = py - y;
    if (u < -10 || v < -10 || u >= (sheen.length ? 408 : 418) || v >= 418) return table.map((c) => c * (1 + 0.08 * Math.sin(py / 9 + Math.sin(px / 60))));
    const c = Math.floor(u / step), r = Math.floor(v / step), gap = step * 0.05;
    const rim = u >= 0 && v >= 0 && u < 408 && v < 408 ? Math.min(u - c * step, (c + 1) * step - u, v - r * step, (r + 1) * step - v) : 0;
    if (rim >= gap) return paint[face[r * n + c]];
    // the glint lies over the body at the middle of the piece's right side, out to its very edge
    return sheen.includes(r * n + c) && u > (c + 0.5) * step && Math.abs(v - (r + 0.5) * step) < step * 0.1 ? GLINT : BODY;
  };
  const data = new Uint8ClampedArray(w * h * 4);
  for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) {
    const p = (py * w + px) * 4, k = light * (1.06 - 0.12 * px / w), a = at(px, py), b = at(px + 1, py + 1);
    for (let d = 0; d < 3; d++) data[p + d] = (a[d] + b[d]) / 2 * k * cast[d] + (rand() - 0.5) * 8;
    data[p + 3] = 255;
  }
  return { data, width: w, height: h };
}
// The six faces of a dealt cube, each photo turned some quarters.
function dealt(seed) {
  const cube = new Cube(3).apply(scramble(3, 25, numbers(seed)).join(' ')), all = cube.facelets();
  return [0, 1, 2, 3, 4, 5].map((f) => rotateFace(all.slice(f * 9, f * 9 + 9), 3, (f * 3 + seed) % 4));
}
const read = (images) => images.map((image) => { const found = findFace(image); return { found, colors: faceColors(image, found, 3) }; });

for (const [name, paint, seed] of [['a warm light', MUTED, 3], ['a warm light, another scramble', MUTED, 8], ['a cool light', COOL, 5]])
  test(`a cube in muted colours under ${name} is read sticker for sticker and solved`, () => {
    const faces = dealt(seed);
    // two of the photos have the face close to the picture's edge
    const images = faces.map((face, i) => picture(face, { paint, ...LAMPS[i], seed: seed + i, ...(i === 3 ? { y: 14 } : i === 4 ? { x: 178 } : {}) }));
    const got = read(images);
    got.forEach(({ found, colors }, i) => assert.deepEqual([found.ok, found.rows, found.cols, colors.ok], [true, 3, 3, true], 'photo ' + i));
    const colors = got.map((g) => g.colors);
    assert.equal(manyColours(colors), true);
    // no part of the photos says one metal, whatever the kinds of tone are
    assert.equal(photoKinds(images, ['3x3']).mirror, false);

    // the first reading that makes a real cube, as photos-cube.js takes it
    const named = nameColors(colors.map((c) => c.cells), colors.map((c) => c.burnt));
    assert.equal(named.ok, true);
    let fit = null, taken = null;
    for (const one of [named, ...named.others]) {
      const r = fitFaces(one.faces, 3, { doubts: one.doubts.map((d) => [d.a, d.b]) });
      if (r.ok) { fit = r; taken = one; break; }
    }
    assert.ok(fit, 'a real cube');
    assert.equal(fit.swap, null);
    const as = new Map();
    faces.flat().forEach((c, i) => {
      const letter = taken.faces.flat()[i];
      if (!as.has(letter)) as.set(letter, c);
      assert.equal(as.get(letter), c, 'sticker ' + i);
    });
    const cube = new Cube(3);
    cube.setFacelets(fit.colors);
    const { moves } = solveAny({ n: 3, colors: fit.colors, cubies: piecesOf(fit.colors, 3) });
    assert.equal(cube.apply(moves.join(' ')).isSolved(), true);
  });

test('a face with a row of dark stickers near the edge of the picture is found whole', () => {
  // two dark stickers and more, wherever they stand
  for (const face of ['WBRBWRROO', 'GOOYWRGBO'])
    for (const place of [{ y: 12 }, { x: 12 }, { y: 180 }, { x: 180 }]) {
      const found = findFace(picture([...face], { ...LAMPS[1], ...place }));
      assert.deepEqual([found.ok, found.rows, found.cols], [true, 3, 3], face + ' ' + JSON.stringify(place));
    }
});

test('two rows of three are not made up to a face by the table beside them', () => {
  // The third row is the bare table, dark and even: it has no body round it as a sticker has.
  const image = picture([...'WBRBWRRGY'], { table: [70, 60, 52] });
  for (let y = 0; y < 600; y++) for (let x = 0; x < 600; x++) if (y >= 90 + 278) for (let d = 0; d < 3; d++) image.data[(y * 600 + x) * 4 + d] = [70, 60, 52][d];
  assert.notEqual(findFace(image).rows, 3);
});

test('one metal in light and shade, with glints of the lamp, is not many colours', () => {
  const metals = { gold: [200, 160, 70], silver: [190, 188, 182], red: [150, 62, 36], blue: [40, 80, 180] };
  for (const [name, metal] of Object.entries(metals))
    for (const lamp of [[1, 1, 1], [1, 0.85, 0.65]])
      for (let seed = 1; seed < 9; seed++) {
        const rand = numbers(seed);
        const faces = LAMPS.map(({ light }) => ({ ok: true, cells: Array.from({ length: 9 }, () => {
          const shade = light * (0.4 + 0.8 * rand()), glint = 0.3 * rand();
          return metal.map((v, d) => Math.min(255, shade * lamp[d] * (v * (1 - glint) + 230 * glint) + 4 * (rand() - 0.5)));
        }) }));
        assert.equal(manyColours(faces), false, name + ' ' + seed);
      }
  assert.equal(manyColours([{ ok: false }, null]), false);
});
