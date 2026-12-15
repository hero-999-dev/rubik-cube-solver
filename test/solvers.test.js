import test from 'node:test';
import assert from 'node:assert/strict';
import { Cube, scramble, mergeTurns, invertMove } from '../src/core/cube.js';
import { PATTERNS, patternMoves } from '../src/core/patterns.js';
import { solveAny } from '../src/solver/index.js';

const mixed = (n, kind) => new Cube(n, kind).apply(scramble(n, 30).join(' '));
const big = (c, more = {}) => solveAny({ n: c.n, cubies: c.cubies.map((x) => x.m), ...more });
const small = (c, more = {}) => solveAny({ n: c.n, colors: c.facelets(c.kind === 'nxn' ? 'color' : 'face'), ...more });

test('mergeTurns joins turns of one layer', () => {
  assert.deepEqual(mergeTurns(['U', 'U', 'R', "R'", 'F2', 'F', '2R', "2R'", 'D']), ['U2', "F'", 'D']);
  assert.deepEqual(mergeTurns(['U', "U'"]), []);
});

for (const n of [4, 5, 6, 7, 8, 10, 13, 14, 15, 16, 19, 21])
  test(n + 'x' + n + ' is solved piece by piece', () => {
    for (let i = 0; i < 2; i++) {
      const c = mixed(n);
      if (i) c.apply(n % 2 ? 'M E' : '2R 2U');
      const r = big(c);
      assert.equal(r.ok, true, r.error);
      assert.equal(r.stages.reduce((sum, st) => sum + st.count, 0), r.moves.length);
      c.apply(r.moves.join(' '));
      assert.equal(c.isSolved(), true);
    }
  });

test('no cube bigger than 21x21 is taken', () => {
  assert.equal(solveAny({ n: 22, cubies: new Cube(22).cubies.map((x) => x.m) }).error, 'size');
});

test('layer by layer solves the 3x3 in named stages', () => {
  for (let i = 0; i < 40; i++) {
    const c = mixed(3);
    const r = small(c, { method: 'layers' });
    assert.equal(r.ok, true, r.error);
    assert.equal(r.stages[0].label, 'Alt artı');
    assert.equal(r.stages.reduce((sum, st) => sum + st.count, 0), r.moves.length);
    c.apply(r.moves.join(' '));
    assert.equal(c.isSolved(), true);
  }
});

test('partial goals stop where they say', () => {
  const rows = { cross: null, first: 6, f2l: 3 };
  for (const [method, from] of Object.entries(rows))
    for (let i = 0; i < 15; i++) {
      const c = mixed(3);
      const r = small(c, { method });
      assert.equal(r.ok, true, r.error);
      const f = c.apply(r.moves.join(' ')).facelets();
      for (const x of [1, 2, 4, 5]) {
        if (from === null) assert.equal(f[x * 9 + 7], f[x * 9 + 4]);
        else for (let j = from; j < 9; j++) assert.equal(f[x * 9 + j], f[x * 9 + 4], method);
      }
      for (const j of from === null ? [28, 30, 32, 34] : [27, 28, 29, 30, 32, 33, 34, 35]) assert.equal(f[j], f[31], method);
    }
});

test('patterns: every face keeps its centre and the cube is not solved', () => {
  for (const name of Object.keys(PATTERNS))
    for (const n of [2, 3, 4, 5, 6, 7, 10]) {
      const moves = patternMoves(name, n);
      if (name !== 'checker') assert.equal(moves !== null, n === 3);
      if (!moves) continue;
      const c = new Cube(n).apply(moves.join(' '));
      assert.equal(c.isSolved(), false);
      const f = c.facelets(), a = n * n;
      for (let face = 0; face < 6; face++) {
        const seen = new Set(f.slice(face * a, face * a + a));
        if (name === 'checker') assert.equal(seen.size, 2);
        if (name === 'superflip') assert.equal(seen.size, 5);
        if (name === 'spots' || name === 'incube') assert.equal(seen.size, 2);
      }
    }
  const checker = new Cube(5).apply(patternMoves('checker', 5).join(' ')).facelets();
  for (let i = 0; i < 25; i++) assert.equal(checker[i] === checker[12], i % 2 === 0);
});

test('a pattern is made from any scramble, on small and big cubes', () => {
  for (const [n, name] of [[3, 'superflip'], [3, 'incube'], [2, 'checker'], [5, 'checker'], [6, 'checker']]) {
    const c = mixed(n);
    const r = n > 3 ? big(c, { pattern: name }) : small(c, { pattern: name });
    assert.equal(r.ok, true, r.error);
    assert.match(r.stages[r.stages.length - 1].label, /^Desen/);
    // Even sizes have no fixed centres, so the pattern may sit turned round: undoing it must give a solved cube.
    c.apply(r.moves.join(' ')).apply(patternMoves(name, n).slice().reverse().map(invertMove).join(' '));
    assert.equal(c.isSolved(), true);
  }
});

test('ways that do not fit are refused', () => {
  assert.equal(big(mixed(4), { method: 'layers' }).error, 'method');
  assert.equal(small(mixed(2), { method: 'cross' }).error, 'method');
  assert.equal(small(mixed(3), { pattern: 'nothing' }).error, 'pattern');
  assert.equal(big(mixed(4), { pattern: 'spots' }).error, 'pattern');
});

test('void cube: centres do not count, the layer method works on it', () => {
  const c = new Cube(3, 'void');
  assert.equal(c.isSolved(), true);
  c.apply("R U F' L2 D B' M E");
  assert.equal(c.isSolved(), false);
  const r = small(c, { method: 'layers' });
  assert.equal(r.ok, true, r.error);
  assert.equal(c.apply(r.moves.join(' ')).isSolved(), true);
  // Corners and edges all home but turned half round against the hidden centres: still solved to the eye.
  const turned = new Cube(3, 'void').apply("R2 L2 M2");
  assert.equal(turned.isSolved(), true);
});
