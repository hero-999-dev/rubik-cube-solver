// The readings that run away from the page (core/reading.js): what the worker answers is what the readers
// give when they are called directly, bit for bit, and where no worker starts the page reads the same itself.
import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { photoModel } from '../src/core/layout.js';
import { Twisty } from '../src/core/twisty.js';
import { Gear } from '../src/core/gear.js';
import { Mixup } from '../src/core/mixup.js';
import { readShot, fromReads, readPhotos } from '../src/core/shots.js';
import { readPictureCube, picturesFrom, shotFaces, findPictureFace, cutTiles } from '../src/core/picture.js';
import { sudokuReading } from '../src/core/sudoku.js';
import { findGearSide, readGear } from '../src/core/gear-photo.js';
import { findMixupSide, readMixup } from '../src/core/mixup-photo.js';
import { shoot, seeded } from './shots-kit.js';
import { shootSolid } from './solid-kit.js';
import { rng, pictures, shootCube, solvedShots, mixed } from './picture-shots.js';
import { FONTS, layoutOf, digitFaces } from './sudoku-shots.js';

// The worker's file with a made-up window round it. Everything sent is copied or handed over as a browser does it.
let heard = null, answers = [];
globalThis.self = {
  addEventListener: (_, f) => { heard = f; },
  postMessage: (data, give) => answers.push(structuredClone(data, { transfer: give || [] })),
};
await import('../src/renderer/readworker.js');
function asked(job, images, given) {
  answers = [];
  const own = images.map(({ data, width, height }) => ({ data: data.slice(), width, height }));
  heard({ data: structuredClone({ job, images: own, given }, { transfer: own.map((i) => i.data.buffer) }) });
  const last = answers.pop();
  assert.equal(last.error, undefined);
  return { result: last.result, steps: answers.map((a) => a.step) };
}

const twisty = (kind, moves, size = 420) => {
  const model = photoModel(kind), p = new Twisty(kind).apply(moves), random = seeded(8);
  return model.planes.map((pl) => shoot(model, p.state, pl.n, { size, tilt: 0.06, random }));
};
const pictured = () => {
  const rand = rng(7), pics = pictures(13), cube = mixed(rand);
  return { ...shootCube(pics, cube, rand), refs: solvedShots(pics, rand, [3]) };
};

test('a picture cube: the worker gives the cube and its pictures as the direct reading does', () => {
  // Only one photo of each kind is looked through, the corners of the others are given: that takes less time.
  const { shots, refs, quads } = pictured(), images = [...shots, ...refs];
  const marks = { shots: quads.map((q, i) => (i ? q : null)), refs: [null] }, r = readPictureCube(shots, refs, marks);
  assert.equal(r.ok, true, r.error);
  const { pictures: shown, ...read } = asked('picture', images, marks).result;
  assert.deepEqual(read, structuredClone(r));
  assert.deepEqual(shown, structuredClone(picturesFrom(shots, refs, r)));
  // Built once more from the faces found, one of them turned by hand: it is kept so.
  const held = { photo: r.faces.map((f) => f.photo), turn: r.faces.map((f, i) => (f.turn + (i === 2 ? 1 : 0)) % 4) };
  const again = asked('picture', images, { shots: r.found, refs: r.refFound, held }).result;
  assert.deepEqual(again.faces.map((f) => [f.photo, f.turn]), held.photo.map((p, i) => [p, held.turn[i]]));
});

test('a face of a picture cube: looked for, or cut out by its corners set by hand', () => {
  const { shots, quads } = pictured(), seen = shotFaces(shots[1]);
  const found = asked('face', [shots[1]], { mark: null, strict: true }).result;
  assert.deepEqual(found.face, seen.faces[0]);
  assert.deepEqual(found.tiles[0], cutTiles(shots[1], seen.faces[0]));
  assert.deepEqual(asked('face', [shots[1]], { mark: null, strict: false }).result.face, findPictureFace(shots[1]));
  const byHand = quads[1].map(([x, y]) => [x / shots[1].width, y / shots[1].height]);
  const { face, guess } = asked('face', [shots[1]], { mark: { byHand }, strict: false }).result;
  assert.ok(face.marked);
  assert.equal(guess, undefined); // it was not looked for: what was guessed before stands
  face.corners.forEach((c, i) => c.forEach((v, k) => assert.ok(Math.abs(v - quads[1][i][k]) < 1e-6)));
});

test('a Sudoku cube: the same cube and the same steps', () => {
  const rand = rng(2 * 7919), pics = digitFaces(layoutOf(2), FONTS.leaning, { bar: true }), { shots, quads } = shootCube(pics, mixed(rand), rand);
  const steps = [], run = sudokuReading(shots, quads);
  let step = run.next();
  for (; !step.done; step = run.next()) steps.push(step.value);
  assert.equal(step.value.ok, true, step.value.error);
  const got = asked('sudoku', shots, { marks: quads, fonts: [] });
  assert.deepEqual(got.result, structuredClone(step.value));
  assert.deepEqual(got.steps, steps);
});

for (const [kind, puzzle, find, read, moves] of [['gear', new Gear(), findGearSide, readGear, 'R5 U'], ['mixup', new Mixup(), findMixupSide, readMixup, 'M U R']])
  test(`a ${kind} cube: the same sides and the same state`, () => {
    puzzle.apply(moves);
    const images = [[0, 1, 0], [1, 0, 0], [0, 0, 1], [0, -1, 0], [-1, 0, 0], [0, 0, -1]].map((f) => shootSolid(puzzle, f, { size: 480 }));
    const sides = images.map((image) => asked('side', [image], { kind }).result);
    assert.deepEqual(sides, images.map(find));
    const r = asked('sides', [], { kind, sides }).result;
    assert.equal(r.ok, true, r.why);
    assert.deepEqual(r, read(sides));
  });

test('a Skewb photo by photo, and a Bicube from all its photos together', () => {
  const images = twisty('skewb', "UFL DBR' UBL"), model = photoModel('skewb');
  const reads = images.map((image) => asked('shot', [image], { kind: 'skewb' }).result), direct = images.map((image) => readShot(image, model));
  assert.deepEqual(reads, direct);
  const r = asked('each', [], { kind: 'skewb', reads }).result;
  assert.equal(r.ok, true, r.error);
  assert.deepEqual(r, fromReads(model, direct, { upright: true }));
  const glued = twisty('bicube', '');
  assert.deepEqual(asked('all', glued, { kind: 'bicube' }).result, readPhotos('bicube', glued, { upright: true }));
});

test('what goes wrong in the worker is told', () => {
  answers = [];
  heard({ data: { job: 'shot', images: [null], given: { kind: 'skewb' } } });
  assert.ok(answers[0].error);
});

// The page's side of it, with pixels() of photos-mirror.js replaced: that file needs a window.
registerHooks({
  resolve: (name, context, next) => (name.endsWith('/photos-mirror.js')
    ? { url: 'data:text/javascript,' + encodeURIComponent('export const pixels = async (blob) => ({ ...blob, data: blob.data.slice() });'), shortCircuit: true } : next(name, context)),
});
const { readerAway } = await import('../src/renderer/photos-away.js');
const quietly = async (f) => { const say = console.error; console.error = () => {}; try { return await f(); } finally { console.error = say; } };
globalThis.document = { hidden: true };

const WORKERS = {
  'that answers': class {
    postMessage(data, give) {
      const sent = structuredClone(data, { transfer: give });
      setTimeout(() => { answers = []; heard({ data: sent }); for (const a of answers) this.onmessage({ data: a }); });
    }
    terminate() {}
  },
  'that cannot be made': class { constructor() { throw new Error('no workers'); } },
  'that cannot load': class { constructor() { setTimeout(() => this.onerror({ preventDefault() {}, message: 'no file' })); } postMessage(data, give) { structuredClone(data, { transfer: give }); } terminate() {} },
};
const sudoku = (() => {
  const rand = rng(2 * 7919), { shots, quads } = shootCube(digitFaces(layoutOf(2), FONTS.leaning, { bar: true }), mixed(rand), rand);
  let want = null;
  return { shots, quads, read: () => {
    for (const run = sudokuReading(shots, quads); !want;) { const s = run.next(); if (s.done) want = structuredClone(s.value); }
    return want;
  } };
})();
for (const [how, kind] of Object.entries(WORKERS))
  test(`the page with a worker ${how}: every photo is opened, every step told, the same read`, async () => {
    globalThis.Worker = kind;
    const { shots, quads } = sudoku, want = sudoku.read();
    const opened = [], steps = [];
    await quietly(async () => {
      const reader = readerAway();
      const got = await reader.ask('sudoku', { marks: quads, fonts: [] }, { photos: shots.map((blob) => ({ blob })), opening: (i) => opened.push(i), step: (s) => steps.push(s.step) });
      assert.deepEqual(got, want);
      const shot = await reader.ask('shot', { kind: 'skewb' }, { photos: [{ blob: twisty('skewb', 'UFL')[0] }] });
      assert.equal(shot.ok, true);
      const { rgb } = shot.seen;
      await assert.rejects(reader.ask('no such job', {}, { photos: [{ blob: shots[0] }] }));
      assert.ok(rgb.length); // what was read before is still whole
      reader.stop();
    });
    assert.deepEqual(opened.slice(0, 7), [0, 1, 2, 3, 4, 5, 6]);
    assert.equal(steps.filter((s) => s === 'faces').length, 6);
  });
