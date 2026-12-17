// A Sudoku cube read from photos that are drawn here: digits in typefaces the reader has no drawing
// of, a mixed cube, the six faces shot in any order and turned any way.
import test from 'node:test';
import assert from 'node:assert/strict';
import { Cube } from '../src/core/cube.js';
import { stickersNow, markedFace, cutTiles, PIC } from '../src/core/picture.js';
import { readSudokuCube, sudokuReading, sudokuPictures, glyphOfTile, CUT } from '../src/core/sudoku.js';
import { solveAny } from '../src/solver/index.js';
import { rng, pictures, shoot, shootCube, mixed } from './picture-shots.js';
import { FONTS, PAPERS, layoutOf, digitFaces, truthOf, solvedFaces, solvedToTheEye } from './sudoku-shots.js';

// A mixed cube of that typeface and its photos.
function drawn(seed, font, opts = {}) {
  const rand = rng(seed * 7919), layout = layoutOf(seed), pics = digitFaces(layout, font, opts);
  const cube = mixed(rand), shot = shootCube(pics, cube, rand);
  return { rand, layout, pics, cube, ...shot, truth: truthOf(cube, shot.order, shot.turns, layout) };
}

const turned = (grid) => {
  const n = Math.round(Math.sqrt(grid.length)), out = new Float32Array(grid.length);
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) out[r * n + c] = grid[(n - 1 - c) * n + r];
  return out;
};
const dot = (a, b) => a.reduce((sum, x, i) => sum + x * b[i], 0);

test('a mixed cube is read, in parts, and what was read is solved by the solver', () => {
  const font = FONTS.leaning, made = drawn(2, font, { bar: true });
  const steps = [], run = sudokuReading(made.shots, made.quads);
  let step = run.next();
  for (; !step.done; step = run.next()) steps.push(step.value);
  const read = step.value;
  assert.equal(read.ok, true, read.error);
  assert.equal(read.alike, false);
  assert.deepEqual(steps.slice(0, 6).map((s) => s.step), Array(6).fill('faces'));
  assert.ok(steps.length > 6 && steps.slice(6).every((s) => s.step === 'search' && s.part > 0 && s.part <= 1 && s.tried >= 1));
  assert.ok(solvedToTheEye(solvedFaces(read, made.truth), { half: font.half }));

  const model = new Cube(3, 'super');
  model.cubies.forEach((c, i) => { c.m = read.ms[i].slice(); });
  const r = solveAny({ n: 3, colors: model.facelets(), cubies: read.ms, twists: true });
  assert.equal(r.ok, true, r.error);
  model.apply(r.moves.join(' '));
  assert.equal(model.isSolved(), true);

  // The pictures: every tile of a solved face shows its digit, standing as the reading says.
  const upright = {}, solved = stickersNow(new Cube(3, 'super'));
  for (let f = 0; f < 6; f++) {
    const s = shoot(made.pics, solved.slice(f * 9, f * 9 + 9), { rand: made.rand });
    cutTiles(s.image, markedFace(s.quad), CUT, 0).forEach((tile, j) => { upright[made.layout[f][j]] = glyphOfTile(tile); });
  }
  const faces = solvedFaces(read, made.truth);
  assert.equal(read.pictures.length, 6);
  read.pictures.forEach((p, h) => {
    assert.equal(p.width, PIC * 3);
    for (let j = 0; j < 9; j++) {
      const tile = new Float32Array(PIC * PIC * 3), r0 = ((j / 3) | 0) * PIC, c0 = (j % 3) * PIC;
      for (let y = 0; y < PIC; y++)
        for (let x = 0; x < PIC; x++)
          for (let k = 0; k < 3; k++) tile[(y * PIC + x) * 3 + k] = p.data[((r0 + y) * p.width + c0 + x) * 4 + k];
      const grid = glyphOfTile(tile, PIC), want = faces[h][j], like = [];
      for (let q = 0, g = upright[want.digit]; q < 4; q++, g = turned(g)) like.push(dot(grid, g));
      assert.ok(like[want.way] > 0.9, `face ${h} tile ${j}: ${like}`);
      like.forEach((x, q) => {
        if (q !== want.way && !(font.half.includes(want.digit) && ((q - want.way) & 3) === 2)) assert.ok(x < like[want.way], `face ${h} tile ${j}: ${like}`);
      });
    }
  });
});

test('6 and 9 that are the same digit turned round, on stickers of six colours', () => {
  const font = FONTS.leaning, made = drawn(3, font, { paper: PAPERS });
  const read = readSudokuCube(made.shots, made.quads);
  assert.equal(read.ok, true, read.error);
  assert.equal(read.alike, true);
  assert.ok(solvedToTheEye(solvedFaces(read, made.truth), { half: font.half, alike: true }));
});

test('digits of bars, four of them the same turned half round', () => {
  const font = FONTS.bars, made = drawn(1, font, { bar: true });
  const read = readSudokuCube(made.shots, made.quads);
  assert.equal(read.ok, true, read.error);
  assert.equal(read.same, 4);
  assert.ok(solvedToTheEye(solvedFaces(read, made.truth), { half: font.half }));
});

test('the cube shown before any photo: the same every time, and read with its faces found', () => {
  const pics = sudokuPictures();
  assert.equal(pics.length, 6);
  sudokuPictures().forEach((p, f) => assert.deepEqual(p.data, pics[f].data));
  for (let f = 1; f < 6; f++) assert.notDeepEqual(pics[f].data, pics[0].data);
  const faces = pics.map((p) => (u, v) => {
    const x = Math.min(p.width - 1, Math.max(0, Math.floor(u * p.width))), y = Math.min(p.height - 1, Math.max(0, Math.floor(v * p.height)));
    return [...p.data.subarray((y * p.width + x) * 4, (y * p.width + x) * 4 + 3)];
  });
  const rand = rng(77), cube = mixed(rand), { shots } = shootCube(faces, cube, rand);
  const read = readSudokuCube(shots, []);
  assert.equal(read.ok, true, read.error);
  assert.equal(read.alike, false);
  assert.equal(read.tried, 1);
});

test('what cannot be read is refused with its reason', () => {
  const made = drawn(2, FONTS.leaning, { bar: true });
  assert.equal(readSudokuCube(made.shots.slice(0, 5), []).error, 'count');
  assert.equal(readSudokuCube(made.shots, made.quads, { budget: 0 }).error, 'time');
  // A solved cube, and one two turns from it: the photos fit more than one cube.
  for (const moves of ['', 'R U']) {
    const cube = new Cube(3, 'super');
    if (moves) cube.apply(moves);
    const shot = shootCube(made.pics, cube, made.rand);
    assert.equal(readSudokuCube(shot.shots, shot.quads).error, 'several', moves);
  }
  // A cube of pictures has no digits.
  const other = shootCube(pictures(11), mixed(made.rand), made.rand), none = readSudokuCube(other.shots, other.quads);
  assert.equal(none.ok, false);
  assert.equal(none.error, 'digits');
});
