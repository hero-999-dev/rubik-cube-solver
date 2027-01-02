// The way back over moves made on a puzzle: each move undone, last first, written as the app writes
// moves. A puzzle turned only a few times from solved is solved fastest by this, far shorter than
// what a solver finds for a big cube (a 15x15 a few turns away from solved would get hundreds).
import { parseMove } from './cube.js';

const QUARTER = ['', '', '2', "'"];
const mod = (v, n) => ((v % n) + n) % n;

// One move undone. move is what applyParsed was given: { axis, layers, turns } on a cube,
// { turn, step, text } (or { parts, text } for a Square-1's "(x,y)") on a twisty puzzle.
export function undoMove(puzzle, move) {
  if (puzzle.twisty) {
    if (/^\(.*\)$/.test(move.text)) return [`(${move.text.slice(1, -1).split(',').map((v) => -v).join(',')})`];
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

// Puts a turn after the others. Turns of one layer are joined, also past turns about the same axis: those
// may change places, so R L R' is L. same: whether two are of one layer; free: whether they may change
// places; sum: the two as one turn, null when nothing is left, undefined when it cannot be written.
function put(out, move, { same, free, sum }) {
  for (let i = out.length - 1; i >= 0 && (same(out[i], move) || free(out[i], move)); i--) {
    if (!same(out[i], move)) continue;
    const one = sum(out[i], move);
    if (one === undefined) break;
    out.splice(i, 1, ...(one ? [one] : []));
    return;
  }
  out.push(move);
}
const onCube = (cube) => ({
  same: (a, b) => a.axis === b.axis && a.layers.join() === b.layers.join(),
  free: (a, b) => a.axis === b.axis,
  sum: (a, b) => {
    const turns = (a.turns + b.turns) % 4;
    return turns ? { ...a, turns, text: undoMove(cube, { ...a, turns: 4 - turns })[0] } : null;
  },
});
// On a twisty puzzle turns are added up as far as the puzzle writes the sum: U U2 U' on a Megaminx is U2.
// Two turns of a Square-1's layers, or a «/», stay as they were made.
const onTwisty = (puzzle) => ({
  same: (a, b) => !a.parts && !b.parts && a.turn === b.turn && a.text !== '/',
  free: (a, b) => {
    if (a.parts || b.parts || a.text === '/' || b.text === '/') return false;
    const c = puzzle.turnOf(a.turn).dir, d = puzzle.turnOf(b.turn).dir;
    return Math.abs(Math.abs(c[0] * d[0] + c[1] * d[1] + c[2] * d[2]) - Math.hypot(...c) * Math.hypot(...d)) < 1e-9;
  },
  sum: (a, b) => {
    const turn = puzzle.turnOf(a.turn), order = Math.round((2 * Math.PI) / turn.unit), steps = a.step + b.step;
    if (steps % order === 0) return null;
    const step = turn.steps.find((s) => mod(s - steps, order) === 0);
    return step === undefined ? undefined : { ...a, step, text: puzzle.moveText(a.turn, step) };
  },
});
// On a clock the hours add up in any order: all that is turned on the side in front first, then the other side.
function onClock(clock, back) {
  const sides = [new Map(), new Map()];
  let side = 0;
  for (const text of back) {
    const { flip, turn, step } = clock.parse(text);
    if (flip) side = 1 - side; else sides[side].set(turn, (sides[side].get(turn) || 0) + step);
  }
  const [front, behind] = sides.map((hours) => [...hours].map(([turn, sum]) => [turn, mod(sum + 5, 12) - 5])
    .filter(([, step]) => step).map(([turn, step]) => clock.moveText(turn, step)));
  return behind.length ? [...front, 'y2', ...behind] : front;
}

// All of them undone, last first, in no more turns than were made and often fewer (put, onClock).
export function undoMoves(puzzle, moves) {
  const back = moves.slice().reverse().flatMap((m) => undoMove(puzzle, m));
  if (puzzle.clock) return onClock(puzzle, back);
  const out = [], rules = puzzle.twisty ? onTwisty(puzzle) : onCube(puzzle);
  for (const text of back) put(out, puzzle.twisty ? puzzle.parse(text) : { ...parseMove(text, puzzle.n), text }, rules);
  return out.map((m) => m.text);
}
