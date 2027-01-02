// The puzzles built from photos on the page (renderer/photos-puzzle.js, photos-solid.js): from drawn photos
// to the puzzle on screen and what is said of it, with a page made up here and no worker.
import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { photoModel } from '../src/core/layout.js';
import { Twisty } from '../src/core/twisty.js';
import { Cube } from '../src/core/cube.js';
import { Gear } from '../src/core/gear.js';
import { lookOf } from '../src/core/shots.js';
import { countMarks } from '../src/core/marks.js';
import { shoot, seeded, SEEN } from './shots-kit.js';
import { shootSolid } from './solid-kit.js';
import { rng, pictures, shootCube, solvedShots, mixed } from './picture-shots.js';
import { FONTS, layoutOf, digitFaces } from './sudoku-shots.js';

const element = () => {
  const el = {
    textContent: '', children: [], heard: {},
    append(...more) { el.children.push(...more); },
    addEventListener(type, f) { el.heard[type] = f; },
    remove() {},
    getContext: () => ({ fillRect() {}, fillText() {}, getImageData: (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4).fill(255) }) }),
  };
  return el;
};
globalThis.document = { hidden: true, createElement: element };
const app = globalThis.puzzlePage = {
  notes: [], drawn: 0, $: element,
  make: (kind) => (kind === 'gear' ? new Gear() : /^(picture|sudoku)$/.test(kind) ? new Cube(3) : new Twisty(kind)),
};
const A = 'const app = globalThis.puzzlePage;\n';
const STUBS = {
  'state.js': A + `export const $ = app.$, view = { sync() { app.drawn++; }, setCube() {}, resetCamera() {} };
    export let puzzle = '', cube = null;
    app.open = (kind) => { puzzle = kind; cube = app.cube = app.make(kind); };`,
  'stage.js': A + 'export const setPuzzle = (kind) => app.open(kind), setSudokuSet = () => {};',
  'chat.js': A + `export const bullets = (lines) => lines.join('\\n'), busy = false, setBusy = () => {}, addMessage = app.$;
    export const note = (text) => { const el = app.$(); el.textContent = text; app.notes.push(el); return el; };`,
  'mark.js': 'export const setLostFaces = () => {}, lostFaces = [];',
  'photos-mirror.js': 'export const goOn = () => "", cap = (text) => text, pixels = async (blob) => ({ ...blob, data: blob.data.slice() });',
  'photos-box.js': 'export const boxFromPhotos = async () => false;',
  'face-turns.js': A + 'export const showPictureCube = (r) => { app.picture = r; }, faceTurns = () => {};',
};
registerHooks({
  load(url, context, next) {
    const name = /\/src\/renderer\/([^/]+)$/.exec(url);
    return name && STUBS[name[1]] ? { format: 'module', source: STUBS[name[1]], shortCircuit: true } : next(url, context);
  },
});
globalThis.Worker = class { constructor() { throw new Error('no workers here'); } };
const { puzzleFromPhotos, pictureFromPhotos, sudokuFromPhotos } = await import('../src/renderer/photos-puzzle.js');
const { solidFromPhotos } = await import('../src/renderer/photos-solid.js');

// What a reading gives and says: { built, said, button }.
async function reading(kind, images, read = puzzleFromPhotos) {
  app.open(kind);
  Object.assign(app, { notes: [], drawn: 0 });
  const say = console.error;
  console.error = () => {}; // that there is no worker
  try {
    const built = await read(images.map((blob) => ({ blob })));
    const last = app.notes.at(-1);
    return { built, said: last.textContent, button: last.children.find((c) => c.heard.click) };
  } finally { console.error = say; }
}
// A photo of each face of a puzzle after these moves. odd(parts): its stickers changed before that.
function photosOf(kind, moves, odd = (parts) => parts, { size = 450, noise } = {}) {
  const model = photoModel(kind), { state } = new Twisty(kind).apply(moves), random = seeded(5);
  const [drawn, turned] = /^square/.test(kind) ? [photoModel(kind, Array.from(state)), Array.from(state, () => 0)] : [model, state];
  return { state, model, images: model.planes.map((pl) => shoot({ ...drawn, parts: odd(drawn.parts) }, turned, pl.n, { size, tilt: 0.05, random, noise })) };
}
const other = (parts, piece, colors) => parts.map((p, i) => (i !== piece ? p : { ...p, faces: p.faces.map((f, k) => ({ ...f, color: colors[k] ?? f.color })) }));

for (const [kind, moves] of [['skewb', "UFL DBR' UBL"], ['pyraminx', "U R' L"], ['domino', 'U R2'], ['square0', 'U / D']])
  test(`${kind}: the puzzle in the photos stands on the page`, async () => {
    const { images, state, model } = photosOf(kind, moves), { built, said } = await reading(kind, images);
    assert.ok(built, said);
    assert.equal(app.cube.kind, kind);
    assert.ok(app.drawn > 0);
    assert.equal(lookOf(model, app.cube.state), lookOf(model, state));
    assert.equal(countMarks(app.cube).doubt, 0);
    if (built === true) assert.ok(said.includes('✔') && !said.includes('⚠'), said);
  });

test('two stickers that changed places: never called certain, and marked on the page', async () => {
  const { images } = photosOf('skewb', "UFL DBR' UBL", (parts) => {
    const at = parts.findIndex((p) => p.faces.length === 3), [a, b] = parts[at].faces.map((f) => f.color);
    return other(parts, at, [b, a]);
  });
  const { built, said } = await reading('skewb', images);
  assert.equal(built, 'unsure', said);
  assert.ok(said.includes('⚠') && !said.includes('✔'), said);
  assert.ok(countMarks(app.cube).doubt > 0);
});

// A sticker of a colour between two in a grainy photo: correcting it costs little, and it is still marked.
test('a puzzle with a marked square is never called certain', async () => {
  SEEN.X = SEEN.R.map((v, i) => v * 0.47 + SEEN.Y[i] * 0.53);
  const { images } = photosOf('pyraminx', "U R' L", (parts) => {
    const at = parts.findIndex((p) => p.faces.length > 1 && p.faces.some((f) => f.color === 'R'));
    return other(parts, at, parts[at].faces.map((f) => (f.color === 'R' ? 'X' : f.color)));
  }, { size: 360, noise: 20 });
  const { built, said } = await reading('pyraminx', images);
  assert.equal(countMarks(app.cube).doubt, 1, said);
  assert.equal(built, 'unsure');
  assert.ok(said.includes('⚠') && !said.includes('✔'), said);
});

test('a Gear Cube, a picture cube and a Sudoku cube stand on the page too', async () => {
  const gear = new Gear().apply('R5 U');
  const sides = [[0, 1, 0], [1, 0, 0], [0, 0, 1], [0, -1, 0], [-1, 0, 0], [0, 0, -1]].map((f) => shootSolid(gear, f, { size: 480 }));
  const solid = await reading('gear', sides, solidFromPhotos);
  assert.equal(solid.built, true, solid.said);

  const rand = rng(7), pics = pictures(13), cube = mixed(rand), { shots } = shootCube(pics, cube, rand);
  const picture = await reading('picture', [...shots, ...solvedShots(pics, rand, [3])].slice(0, 6), pictureFromPhotos);
  assert.equal(picture.built, true, picture.said);
  assert.equal(app.picture.pictures.length, 6);

  const digits = rng(2 * 7919), faces = shootCube(digitFaces(layoutOf(2), FONTS.leaning, { bar: true }), mixed(digits), digits);
  const sudoku = await reading('sudoku', faces.shots, sudokuFromPhotos);
  assert.equal(sudoku.built, true, sudoku.said);
});
