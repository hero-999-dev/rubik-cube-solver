import test from 'node:test';
import assert from 'node:assert/strict';
import { Cube, scramble } from '../src/core/cube.js';
import { TWISTY, Twisty } from '../src/core/twisty.js';
import { undoMove, undoMoves } from '../src/core/rewind.js';
import { inverse, puzzleOf, parseOn, LESSONS } from '../src/core/lessons/index.js';
import { seeded } from './shots-kit.js';

// Moves made on a puzzle, as applyParsed is given them.
const logged = (puzzle, text) => {
  const log = [], own = puzzle.applyParsed.bind(puzzle);
  puzzle.applyParsed = (m) => { log.push(m); return own(m); };
  puzzle.apply(text);
  puzzle.applyParsed = own;
  return log;
};

test('one step back in a solution: every move of every puzzle is undone by the text the player turns', () => {
  const plain = ['R', "U'", 'F2', "2R'", 'Rw', '2Rw2'];
  for (const name of [...Object.keys(LESSONS), 'clock']) {
    const p = puzzleOf(name);
    if (p.scramble) { const s = p.scramble(); if (typeof s === 'string') p.apply(s); }
    const state = () => JSON.stringify(p.cubies ? p.cubies.map((c) => c.m || c.r) : p);
    const list = p.clock || name === 'clock' ? ['UR3+', "DL2-", 'y2', 'ALL5+', 'UR6+'] : p.twisty ? p.moves().concat(p.moves().slice(0, 3).map((m) => (/^[A-Z]$/.test(m) ? m + '2' : m))) : plain.filter((m) => p.n > 3 || /^[RUF]/.test(m) && !/w/.test(m));
    for (const m of list) {
      const before = state();
      let move;
      try { move = parseOn(p, m); p.applyParsed(move); } catch { continue; } // locked here, or no such turn
      const back = inverse(m, p.kind);
      assert.equal(back.length, 1, name + ' ' + m);
      p.applyParsed(parseOn(p, back[0]));
      assert.equal(state(), before, name + ' ' + m + ' → ' + back[0]);
    }
  }
});

test('cubes of every size and kind: the way back solves them', () => {
  const rnd = seeded(5);
  for (const n of [2, 3, 4, 5, 7, 12, 13, 14, 15, 18, 21]) for (const kind of n === 3 ? ['nxn', 'mirror', 'void', 'super'] : ['nxn']) {
    const extra = n === 2 ? ' Rw x' : n === 3 ? " M E' S2 x y' z2 Lw' Dw2" : " 2Rw' 3U 2L x Lw' 3Bw2";
    const c = new Cube(n, kind);
    const back = undoMoves(c, logged(c, scramble(n, 30, rnd).join(' ') + extra));
    c.apply(back.join(' '));
    assert.ok(c.isSolved(), n + ' ' + kind + ': ' + back.join(' '));
  }
});

test('every twisty puzzle: the way back solves it', () => {
  for (const kind of Object.keys(TWISTY)) {
    const p = new Twisty(kind);
    const back = undoMoves(p, logged(p, p.scramble().join(' ')));
    p.apply(back.join(' '));
    assert.ok(p.isSolved(), kind + ': ' + back.join(' '));
  }
});

test('a few turns on a 12x12 come back in as few, written as they were made', () => {
  const c = new Cube(12);
  assert.deepEqual(undoMoves(c, logged(c, "R 3U' 5Fw2 L 6R")), ["6R'", "L'", '5Fw2', '3U', "R'"]);
  assert.deepEqual(undoMoves(c, logged(c, "R U U' R'")), []);
  assert.deepEqual(undoMove(c, logged(c, 'x')[0]), ["x'"]);
});

test('turns of one face that meet on a twisty puzzle are added up', () => {
  const m = new Twisty('megaminx');
  assert.deepEqual(undoMoves(m, logged(m, "U U2 U'")), ["U2'"]);
  assert.deepEqual(undoMoves(m, logged(new Twisty('megaminx'), "R U2 U2 U")), ["R'"]);
  const p = new Twisty('pyraminx');
  assert.deepEqual(undoMoves(p, logged(p, "U U'")), []);
});
