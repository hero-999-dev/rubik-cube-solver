// Solver for the puzzles of core/twisty.js: a search from both ends, from the puzzle as it stands
// and from the solved puzzle, until the two meet. These puzzles are small enough for that to give
// the shortest answer in the turns the search uses.

import { Twisty, TWISTY } from '../core/twisty.js';

const LIMIT = 4000000; // states remembered before giving up

// state: one rotation index per piece (Twisty.state). Returns { ok, moves, stages } or
// { ok: false, error }.
export function solveTwisty(name, state) {
  if (!TWISTY[name]) return { ok: false, error: 'size' };
  const model = new Twisty(name);
  try { model.setState(state); } catch { return { ok: false, error: 'state' }; }
  const { def, group, mul, pieces, turns } = model.built;

  // Loose pieces (the tips of a Pyraminx) are left out of the search and put right afterwards.
  const kept = pieces.map((p, i) => i).filter((i) => pieces[i].colored && !pieces[i].loose);
  const moves = def.solve.flatMap((key) => turns[key].steps.map((step) => ({
    key, step, text: key + (step === 2 ? '2' : step < 0 ? "'" : ''), g: turns[key].g[step], hit: turns[key].hit,
  })));
  for (const m of moves) m.back = moves.find((o) => o.key === m.key && o.step === (m.step === 2 ? 2 : -m.step));
  const step = (s, m) => s.map((r, j) => (m.hit[kept[j]][r] ? pieces[kept[j]].canon[mul[m.g][r]] : r));
  const key = (s) => String.fromCharCode(...s);

  const start = kept.map((i) => pieces[i].canon[state[i]]);
  // Solved may be reached with the whole puzzle turned over; a piece none of these turns can move
  // says which of those ends are possible at all.
  const fixed = kept.map((i, j) => moves.every((m) => !m.hit[i][start[j]]));
  const ends = group.map((_, g) => kept.map((i) => pieces[i].canon[g]))
    .filter((end) => end.every((r, j) => !fixed[j] || r === start[j]));

  // sides[0]: reached from the start; sides[1]: states the solved puzzle is reached from.
  // key → [state it came from (or goes to), move, how far]
  const sides = [new Map([[key(start), [null, null, 0]]]), new Map(ends.map((end) => [key(end), [null, null, 0]]))];
  let fronts = [[start], ends];
  let meet = sides[1].has(key(start)) ? key(start) : null;
  while (!meet) {
    if (!fronts[0].length || !fronts[1].length) return { ok: false, error: 'unreachable' };
    if (sides[0].size + sides[1].size > LIMIT) return { ok: false, error: 'search' };
    const w = fronts[0].length <= fronts[1].length ? 0 : 1;
    const mine = sides[w], other = sides[1 - w];
    const next = [];
    let best = Infinity;
    for (const s of fronts[w]) {
      const from = key(s), depth = mine.get(from)[2] + 1;
      for (const m of moves) {
        const t = step(s, w ? m.back : m);
        const k = key(t);
        if (mine.has(k)) continue;
        mine.set(k, [from, m, depth]);
        next.push(t);
        const there = other.get(k);
        if (there && depth + there[2] < best) { best = depth + there[2]; meet = k; }
      }
    }
    fronts[w] = next;
  }
  const out = [];
  for (let k = meet, node = sides[0].get(k); node[0] !== null; k = node[0], node = sides[0].get(k)) out.unshift(node[1].text);
  for (let k = meet, node = sides[1].get(k); node[0] !== null; k = node[0], node = sides[1].get(k)) out.push(node[1].text);
  const stages = out.length ? [{ label: 'En kısa yol', count: out.length }] : [];

  model.apply(out.join(' '));
  if (def.loose.length) {
    // Each loose piece has three ways to stand; all mixes are tried and the fewest turns kept.
    const after = model.state;
    let tips = null;
    const mix = (i, list) => {
      if (i === def.loose.length) {
        if (model.setState(after).apply(list.join(' ')).isSolved() && (!tips || list.length < tips.length)) tips = list;
        return;
      }
      mix(i + 1, list);
      for (const s of turns[def.loose[i]].steps) mix(i + 1, [...list, def.loose[i] + (s === 2 ? '2' : s < 0 ? "'" : '')]);
    };
    mix(0, []);
    if (!tips) return { ok: false, error: 'check' };
    if (tips.length) { out.push(...tips); stages.push({ label: 'Uçlar', count: tips.length }); }
  } else if (!model.isSolved()) return { ok: false, error: 'check' };
  return { ok: true, moves: out, stages };
}
