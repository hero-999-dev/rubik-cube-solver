import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { Cube, scramble, invertMove, parseMove, FACES } from '../src/core/cube.js';
import { isValid, repair } from '../src/core/validate.js';
import { solve } from '../src/solver/solve.js';
import { solveAny } from '../src/solver/index.js';

const require = createRequire(import.meta.url);
const Kociemba = require('cubejs');

const letters = (cube) => cube.facelets('face').join('');
const faces = (colors, n) => FACES.map((_, i) => colors.slice(i * n * n, (i + 1) * n * n));
function rotated(face, n) {
  const out = [];
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) out.push(face[(n - 1 - c) * n + r]);
  return out;
}

test('every face turn matches the reference cube', () => {
  for (const f of FACES)
    for (const s of ['', "'", '2']) {
      const mine = new Cube(3).apply(f + s);
      const ref = new Kociemba();
      ref.move(f + s);
      assert.equal(letters(mine), ref.asString(), f + s);
    }
});

test('long sequences match the reference cube', () => {
  for (let i = 0; i < 20; i++) {
    const moves = scramble(3, 40).join(' ');
    const ref = new Kociemba();
    ref.move(moves);
    assert.equal(letters(new Cube(3).apply(moves)), ref.asString());
  }
});

test('moves undo, wide and slice turns parse on every size', () => {
  for (let n = 2; n <= 7; n++) {
    const cube = new Cube(n);
    const moves = scramble(n, 60);
    cube.apply(moves.join(' '));
    assert.ok(!cube.isSolved(), 'size ' + n);
    cube.apply(moves.reverse().map(invertMove).join(' '));
    assert.ok(cube.isSolved(), 'size ' + n);
    assert.equal(cube.facelets().length, 6 * n * n);
  }
  assert.deepEqual(parseMove('Rw', 5).layers, [4, 2]);
  assert.deepEqual(parseMove('3L', 7).layers, [-2]);
  assert.ok(new Cube(3).apply('M E S').apply("S' E' M'").isSolved());
  assert.ok(new Cube(3).apply("R L' M'").apply("x'").isSolved());
  assert.throws(() => parseMove('M', 4));
  assert.throws(() => parseMove('Q', 3));
});

test('13x13 … 21x21: a scramble turns layers down to the middle, is a cube, and undoes', () => {
  for (const n of [13, 14, 15, 16, 20, 21]) {
    const moves = scramble(n);
    assert.equal(moves.length, n * 12);
    const deepest = Math.max(...moves.map((m) => parseInt(m, 10) || 1));
    assert.ok(deepest >= Math.floor(n / 2) - 1 && deepest <= Math.floor(n / 2), n + ': ' + deepest);
    const cube = new Cube(n).apply(moves.join(' '));
    assert.ok(!cube.isSolved());
    assert.equal(cube.facelets().length, 6 * n * n);
    assert.ok(isValid(cube.facelets(), n), 'size ' + n);
    cube.apply(moves.reverse().map(invertMove).join(' '));
    assert.ok(cube.isSolved(), 'size ' + n);
  }
});

test('setFacelets round-trips', () => {
  for (const n of [2, 3, 5]) {
    const a = new Cube(n).apply(scramble(n, 30).join(' '));
    assert.deepEqual(new Cube(n).setFacelets(a.facelets()).facelets(), a.facelets());
  }
});

test('3x3 solutions solve the cube', () => {
  for (let i = 0; i < 10; i++) {
    const cube = new Cube(3).apply(scramble(3).join(' '));
    const r = solve(cube.facelets(), 3);
    assert.ok(r.ok);
    assert.ok(cube.apply(r.moves.join(' ')).isSolved());
  }
  assert.deepEqual(solve(new Cube(3).facelets(), 3).moves, []);
});

test('3x3 held any way round still solves', () => {
  const cube = new Cube(3).apply('x y').apply(scramble(3).join(' '));
  const r = solve(cube.facelets(), 3);
  assert.ok(r.ok);
  assert.ok(cube.apply(r.moves.join(' ')).isSolved());
});

test('mirror cube solves by shape', () => {
  const cube = new Cube(3, 'mirror').apply(scramble(3).join(' '));
  assert.ok(!cube.isSolved());
  const r = solve(cube.facelets('face'), 3);
  assert.ok(cube.apply(r.moves.join(' ')).isSolved());
});

test('2x2 solutions solve the cube in at most 11 turns', () => {
  for (let i = 0; i < 40; i++) {
    const cube = new Cube(2).apply(i % 2 ? 'x y' : "z'").apply(scramble(2, 25).join(' '));
    const r = solve(cube.facelets(), 2);
    assert.ok(r.ok);
    assert.ok(r.moves.length <= 11);
    assert.ok(cube.apply(r.moves.join(' ')).isSolved());
  }
});

test('impossible cubes are refused', () => {
  for (const n of [2, 3]) {
    const cube = new Cube(n).apply(scramble(n).join(' '));
    const c = cube.facelets();
    // Twist the U-R-F corner in place.
    const k = n * n, u = k - 1, r = k, f = 2 * k + n - 1;
    [c[u], c[r], c[f]] = [c[f], c[u], c[r]];
    assert.equal(isValid(c, n), false);
    assert.equal(solve(c, n).ok, false);
  }
  const flipped = new Cube(3).facelets();
  [flipped[7], flipped[19]] = [flipped[19], flipped[7]];
  assert.equal(isValid(flipped, 3), false);
  const swapped = new Cube(3).facelets();
  [swapped[5], swapped[7]] = [swapped[7], swapped[5]];
  [swapped[10], swapped[19]] = [swapped[19], swapped[10]];
  assert.equal(isValid(swapped, 3), false);
});

test('repair turns back faces that were read rotated', () => {
  for (const n of [2, 3]) {
    const colors = new Cube(n).apply(scramble(n).join(' ')).facelets();
    const read = faces(colors, n);
    read[1] = rotated(read[1], n);
    read[4] = rotated(rotated(read[4], n), n);
    const r = repair(read, n);
    assert.ok(r.ok);
    assert.ok(isValid(r.colors, n));
    if (n === 3) assert.deepEqual(r.colors, colors);
  }
});

test('repair puts back two faces that changed places', () => {
  const colors = new Cube(3).apply(scramble(3).join(' ')).facelets();
  const read = faces(colors, 3);
  [read[1], read[4]] = [read[4], read[1]];
  const r = repair(read, 3);
  assert.ok(r.ok);
  assert.ok(isValid(r.colors, 3));
});

test('repair reports wrong colour counts', () => {
  const colors = new Cube(3).facelets();
  colors[0] = 'R';
  const r = repair(faces(colors, 3), 3);
  assert.equal(r.ok, false);
  assert.equal(r.problem, 'counts');
  assert.equal(r.counts.R, 10);
});

test('colours that are missing, too few or too many are no cube', () => {
  for (const n of [2, 3, 4, 5]) {
    const c = new Cube(n).apply('R U').facelets();
    assert.equal(isValid(c, n), true);
    for (const wrong of [undefined, null, {}, [], c.join(''), c.slice(0, -1), [...c, 'W'], [...c, ...c], c.map((x, i) => (i ? x : undefined))]) {
      assert.equal(isValid(wrong, n), false, n + ' ' + JSON.stringify(wrong)?.slice(0, 20));
      assert.deepEqual(solveAny({ n, colors: wrong }), { ok: false, error: 'unreachable' });
    }
  }
});
