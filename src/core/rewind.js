// The way back over moves made on a puzzle: each move undone, last first, written as the app writes
// moves. A puzzle turned only a few times from solved is solved fastest by this, far shorter than
// what a solver finds for a big cube (a 15x15 a few turns away from solved would get hundreds).
import { mergeTurns } from './cube.js';

const QUARTER = ['', '', '2', "'"];

// One move undone. move is what applyParsed was given: { axis, layers, turns } on a cube,
// { turn, step, text } (or { parts, text } for a Square-1's "(x,y)") on a twisty puzzle.
export function undoMove(puzzle, move) {
  if (puzzle.twisty) {
    const pair = /^\((-?\d+),(-?\d+)\)$/.exec(move.text);
    if (pair) return [`(${-pair[1]},${-pair[2]})`];
    if (move.text === '/') return ['/'];
    // A half turn with no way back written is its own way back (a tower's or a floppy's F2).
    for (const text of [puzzle.moveText(move.turn, -move.step), move.text]) {
      try { puzzle.parse(text); return [text]; } catch { /* the next way */ }
    }
    throw new Error('No way back: ' + move.text);
  }
  const n = puzzle.n, k = n - 1, plus = 'RUF'[move.axis], minus = 'LDB'[move.axis];
  // Seen from the + face a clockwise quarter is -1 about the axis; undoing turns t is t quarters from there.
  const fromPlus = QUARTER[move.turns % 4], fromMinus = QUARTER[(4 - move.turns) % 4];
  const layers = move.layers.slice().sort((a, b) => b - a);
  if (layers.length === n) return ['xyz'[move.axis] + fromPlus];
  // The outer d layers of one side together: R, Rw, 3Rw (or L, Lw, 3Lw).
  const outer = (sign) => layers.length > 0 && layers.every((v, i) => v === sign * (k - 2 * i)) && layers.length;
  const wide = (d, face, q) => (d === 1 ? face : d === 2 ? face + 'w' : d + face + 'w') + q;
  if (outer(1)) return [wide(layers.length, plus, fromPlus)];
  if (outer(-1)) return [wide(layers.length, minus, fromMinus)];
  // Else layer by layer, each named from the + side: 2R is the second layer from the right alone.
  return layers.map((v) => { const d = (k - v) / 2 + 1; return (d > 1 ? d : '') + plus + fromPlus; });
}

// All of them undone, last first; on a cube, turns of one layer that meet are joined (R R' → nothing).
export function undoMoves(puzzle, moves) {
  const back = moves.slice().reverse().flatMap((m) => undoMove(puzzle, m));
  if (!puzzle.twisty) return mergeTurns(back);
  // On a twisty puzzle turns of one face that meet are added up, as far as the puzzle writes the sum:
  // U U2 U' on a Megaminx is U2, and turns that come round to nothing go.
  const out = [];
  for (const text of back) {
    const move = puzzle.parse(text), last = out.at(-1);
    if (last && !move.parts && !last.parts && last.turn === move.turn && move.text !== '/') {
      const turn = puzzle.built.turns[move.turn], order = Math.round((2 * Math.PI) / turn.unit);
      const sum = last.step + move.step, step = turn.steps.find((s) => (((s - sum) % order) + order) % order === 0);
      if (step !== undefined || sum % order === 0) {
        out.pop();
        if (sum % order !== 0) out.push({ turn: move.turn, step, text: puzzle.moveText(move.turn, step) });
        continue;
      }
    }
    out.push(move);
  }
  return out.map((m) => m.text);
}
