// Super Square-1 solver. Its four layers are two Square-1s that share the turn «/»: the outer two and
// the inner two never mix, and each pair turns by itself between two «/». So each pair is solved as a
// Square-1 (solver/square1.js) whose middle layer stands as at home, which is why its solution has an
// even number of «/»; the two solutions are then made side by side, «/» for «/». The shorter one stands
// solved for the rest: a solved pair is lined up for «/», and an even number of them leaves it solved.

import { Twisty, stepOf } from '../core/twisty.js';
import { solveSquare1 } from './square1.js';

const NAME = 'supersquare1';
let prepared = null;
function prepare() {
  if (prepared) return prepared;
  const big = new Twisty(NAME), small = new Twisty('square1');
  const near = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 1e-6);
  // The rotations of the one by the numbers they have on the other.
  const as = big.built.group.map((m) => small.built.group.findIndex((o) => near(m, o)));
  // A piece of the Square-1's thick layers → the piece of the outer or of the inner pair that stands
  // the same way round the axis, on the same side of the middle.
  const round = ([x, , z]) => Math.atan2(x, z);
  const pairs = [true, false].map((outer) => small.cubies.map((c) => (Math.abs(c.home[1]) < 0.2 ? null
    : big.cubies.findIndex((q) => q.home[1] * c.home[1] > 0 && (Math.abs(q.home[1]) > 0.5) === outer && Math.abs(round(q.home) - round(c.home)) < 1e-3))));
  prepared = { as, pairs };
  return prepared;
}

// A solution cut at its «/»: the turns before, between and after them, as [top, bottom].
const cutUp = (moves) => {
  const turns = [[0, 0]];
  for (const text of moves) {
    if (text === '/') { turns.push([0, 0]); continue; }
    const [, x, y] = /^\((-?\d+),(-?\d+)\)$/.exec(text), last = turns[turns.length - 1];
    last[0] += Number(x);
    last[1] += Number(y);
  }
  return turns;
};

export function solveSuperSquare1(state) {
  const { as, pairs } = prepare(), model = new Twisty(NAME);
  try { model.setState(state); } catch { return { ok: false, error: 'state' }; }
  if (model.isSolved()) return { ok: true, moves: [], stages: [] };
  const ways = [];
  for (const pair of pairs) {
    const r = solveSquare1(pair.map((i) => (i === null ? 0 : as[state[i]])));
    if (!r.ok) return r;
    // Where its first step (the shape) ends, counted in «/».
    const texts = r.moves.map((m) => m.text || m), shape = r.stages.length > 1 ? r.stages[0].count : 0;
    ways.push({ turns: cutUp(texts), shape: texts.slice(0, shape).filter((t) => t === '/').length });
  }
  const most = Math.max(...ways.map((w) => w.turns.length)), moves = [];
  const shaped = Math.max(...ways.map((w) => w.shape));
  let first = 0;
  for (let k = 0; k < most; k++) {
    if (k) moves.push('/');
    if (k === shaped) first = moves.length;
    const [[a, d], [b, c]] = ways.map((w) => w.turns[k] || [0, 0]);
    const steps = [a, b, c, d].map((v) => stepOf(v, 12));
    if (steps.some((v) => v)) moves.push(`(${steps.join(',')})`);
    // Two «/» with nothing turned between them are nothing.
    else if (moves.length > 1 && moves[moves.length - 1] === '/' && moves[moves.length - 2] === '/') moves.splice(-2);
  }
  first = Math.min(first, moves.length);
  const stages = [{ label: 'Şekil', count: first }, { label: 'Parçalar', count: moves.length - first }].filter((s) => s.count);
  model.apply(moves.join(' '));
  return model.isSolved() ? { ok: true, moves, stages } : { ok: false, error: 'state' };
}
