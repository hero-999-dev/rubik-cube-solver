// The Mixup Cube (core/mixup.js) solved. First its corners, by faces alone and in as few turns as they
// take, like a 2x2. Then the eighteen other pieces, by moves that bring the corners back: a middle layer
// by itself or between a face turn and its undoing, and three-cycles of any three places (all 26,112 of
// them, each with the shortest way found) or turn two pieces in their places. Every step settles one piece
// more at least, so there is always an end; of the ways to each number settled the shortest go on.
// Before all that a cube few moves away is looked for from both ends, and solved in the fewest (shortest).
import { CENTRE, CORNERS, KEYS, STANDS, canBe, heldMove, moveText, settled, standsOf, turned } from '../core/mixup.js';

// A move in a word is one number: the turn times eight plus its step (a face's 1 to 3, a middle's 1 to 7).
const ORDER = KEYS.map((key) => ('MES'.includes(key) ? 8 : 4));
const undone = (m) => m - (m & 7) + ORDER[m >> 3] - (m & 7);
const back = (word) => word.map(undone).reverse();
// Words one after another, turns of the same layer that meet made one.
function joined(...words) {
  const out = [];
  for (const word of words) for (const m of word) {
    if (!out.length || out[out.length - 1] >> 3 !== m >> 3) { out.push(m); continue; }
    const step = ((out.pop() & 7) + (m & 7)) % ORDER[m >> 3];
    if (step) out.push(m - (m & 7) + step);
  }
  return out;
}
const chain = (a, b) => a.map((v) => b[v]);

// ---------- the corners ----------
const FACE = ['U', 'R', 'F'];
const wayOf = (state) => String.fromCharCode(...CORNERS.map((i) => state[i]));
let near = null;
// Every way on from these by one turn of U, R or F.
function onward(level, seen) {
  const out = [];
  for (const at of level) for (const key of FACE) {
    if (at.word.length && at.word[at.word.length - 1] >> 3 === KEYS.indexOf(key)) continue;
    let state = at.state;
    for (let step = 1; step < 4; step++) {
      state = turned(state, key);
      const way = wayOf(state);
      if (seen.has(way)) continue;
      const word = [...at.word, KEYS.indexOf(key) * 8 + step];
      seen.set(way, word);
      out.push({ state, word });
    }
  }
  return out;
}
function solveCorners(state) {
  if (!near) {
    // All that is up to five turns from solved, by the way that leads there.
    const start = state.map(() => 0);
    near = new Map([[wayOf(start), []]]);
    let level = [{ state: start, word: [] }];
    for (let depth = 0; depth < 5; depth++) level = onward(level, near);
  }
  const seen = new Map([[wayOf(state), []]]);
  let level = [{ state, word: [] }];
  for (let depth = 0; depth < 8; depth++) {
    let best = null;
    for (const at of level) {
      const rest = near.get(wayOf(at.state));
      if (rest && (!best || at.word.length + rest.length < best.length)) best = joined(at.word, back(rest));
    }
    if (best) return best;
    level = onward(level, seen);
  }
  return null;
}

// ---------- moves that keep the corners ----------
let tools = null;
function toolsOf() {
  if (tools) return tools;
  const turns = [];
  KEYS.forEach((key, i) => {
    let p = STANDS[key];
    for (let step = 1; step < ORDER[i]; step++, p = chain(p, STANDS[key])) turns.push({ m: i * 8 + step, p, middle: ORDER[i] === 8 });
  });
  const played = new Map(turns.map((t) => [t.m, t.p]));
  const macros = [], known = new Set();
  const add = (word) => {
    const p = word.reduce((q, m) => (q ? chain(q, played.get(m)) : played.get(m)), null), key = p.join();
    if (known.has(key)) return;
    known.add(key);
    macros.push({ word, p, odd: word.some((m) => ORDER[m >> 3] === 8 && m & 1) });
  };
  for (const t of turns) if (t.middle) add([t.m]);
  for (const t of turns) if (t.middle) for (const f of turns) if (!f.middle) add([f.m, t.m, undone(f.m)]);

  // Three-cycles: [a, b, c], each the stand the one before it goes to, the first in the lowest place
  // and at its first way; every other way of standing goes along.
  const cycles = new Map(), byLength = [];
  const put = (a, b, c, word) => {
    let [x, y, z] = [a, b, c];
    while (x >> 2 > y >> 2 || x >> 2 > z >> 2) [x, y, z] = [y, z, x];
    const q = x & 3;
    [x, y, z] = [x - q, (y & ~3) | ((y - q) & 3), (z & ~3) | ((z - q) & 3)];
    const code = (x * 72 + y) * 72 + z, old = cycles.get(code);
    if (old && old.word.length <= word.length) return;
    const cycle = { at: [x, y, z], word, code };
    cycles.set(code, cycle);
    (byLength[word.length] ||= []).push(cycle);
  };
  // The first ones: two of the moves above and both undone, where that moves three places.
  for (const a of macros) for (const b of macros) {
    if (a.word.length + b.word.length > 4) continue;
    const word = joined(a.word, b.word, back(a.word), back(b.word));
    if (word.length > 10) continue;
    let start = -1, count = 0;
    const undoA = back(a.word), undoB = back(b.word);
    const go = (s) => { let v = b.p[a.p[s]]; for (const m of undoA) v = played.get(m)[v]; for (const m of undoB) v = played.get(m)[v]; return v; };
    for (let s = 0; s < 72 && count < 4; s += 4) if (go(s) !== s) { count++; start = s; }
    if (count !== 3) continue;
    const y = go(start), z = go(y);
    if (y >> 2 !== start >> 2 && z >> 2 !== start >> 2 && go(z) === start) put(start, y, z, word);
  }
  // The others: each with a turn before and undone after, the shortest first.
  for (let length = 0; length < byLength.length; length++) for (const c of byLength[length] || []) {
    if (cycles.get(c.code) !== c) continue;
    for (const t of turns) {
      const [x, y, z] = c.at;
      if (t.p[x] === x && t.p[y] === y && t.p[z] === z) continue;
      const word = joined([undone(t.m)], c.word, [t.m]);
      put(t.p[x], t.p[y], t.p[z], word);
    }
  }
  // Two pieces turned in their places, one on by q quarters and the other back by as many: a cycle and
  // one that undoes it but for that. Then, as above, with a turn before and undone after.
  const spins = new Map(), spinsBy = [];
  const spin = (a, b, q, word) => {
    if (a > b) [a, b, q] = [b, a, 4 - q];
    const code = (a * 18 + b) * 4 + q, old = spins.get(code);
    if (old && old.word.length <= word.length) return;
    const one = { a, b, q, word, code };
    spins.set(code, one);
    (spinsBy[word.length] ||= []).push(one);
  };
  for (const c of cycles.values()) {
    if (c.word.length > 10) continue;
    const [x, y, z] = c.at;
    for (let k = 0; k < 16; k++) {
      const d = cycles.get((x * 72 + ((z & ~3) | (k >> 2))) * 72 + ((y & ~3) | (k & 3)));
      if (d && d.word.length <= 10) spinOf(joined(c.word, d.word));
    }
  }
  function spinOf(word) {
    const at = [];
    for (let s = 0; s < 72; s += 4) { let v = s; for (const m of word) v = played.get(m)[v]; if (v !== s) { if (v >> 2 !== s >> 2) return; at.push([s >> 2, v & 3]); } }
    if (at.length === 2 && at[0][1] + at[1][1] === 4) spin(at[0][0], at[1][0], at[0][1], word);
  }
  for (let length = 0; length < spinsBy.length; length++) for (const c of spinsBy[length] || []) {
    if (spins.get(c.code) !== c) continue;
    for (const t of turns) {
      const a = t.p[c.a * 4] >> 2, b = t.p[c.b * 4] >> 2;
      if (a !== c.a || b !== c.b) spin(a, b, c.q, joined([undone(t.m)], c.word, [t.m]));
    }
  }
  const from = Array.from({ length: 18 }, () => []), twists = Array.from({ length: 18 }, () => []);
  for (const c of cycles.values()) for (const s of c.at) from[s >> 2].push(c);
  for (const c of spins.values()) { twists[c.a].push(c); twists[c.b].push(c); }
  return (tools = { macros, from, twists, count: cycles.size, spins: spins.size });
}
export const toolCounts = () => { const { count, spins } = toolsOf(); return { cycles: count, spins }; };

// ---------- the eighteen ----------
const HOME = Uint8Array.from({ length: 18 * 72 }, (_, k) => {
  const piece = Math.floor(k / 72), stand = k % 72;
  return stand >> 2 === piece && (CENTRE[piece] || (stand & 3) === 0) ? 1 : 0;
});
const home = (piece, stand) => HOME[piece * 72 + stand];
const right = (stands) => stands.reduce((n, s, i) => n + home(i, s), 0);
function isOdd(stands) {
  const seen = new Set();
  let odd = false;
  stands.forEach((_s, i) => { for (let j = i, first = true; !seen.has(j); j = stands[j] >> 2, first = false) { seen.add(j); if (!first) odd = !odd; } });
  return odd;
}
// Where a cycle, or a turning in place, takes a stand.
function through(tool, stand) {
  if (tool.at) {
    for (let i = 0; i < 3; i++) if (tool.at[i] >> 2 === stand >> 2) {
      const to = tool.at[(i + 1) % 3];
      return (to & ~3) | ((to + stand - tool.at[i]) & 3);
    }
    return stand;
  }
  const place = stand >> 2;
  return place === tool.a ? (stand & ~3) | ((stand + tool.q) & 3) : place === tool.b ? (stand & ~3) | ((stand - tool.q) & 3) : stand;
}
function solveRest(start, first, width) {
  const { macros, from, twists } = toolsOf();
  // The ways on, by how many are settled and how long they are. An odd order of the eighteen is only
  // for moves that keep the corners, which mend it; from an odd start each of those that do is tried.
  const levels = Array.from({ length: 19 }, () => []);
  const offer = (was, tool, right, odd) => {
    if (odd && right > 13) return; // no move that keeps the corners is tried from there: a dead end
    const last = was.word[was.word.length - 1], length = was.word.length + tool.word.length - (last >> 3 === tool.word[0] >> 3 ? 1 : 0);
    (levels[right][length] ||= []).push({ was, tool, right, odd });
  };
  const one = { stands: start, word: first, right: right(start), odd: isOdd(start) };
  if (one.right === 18) return first;
  const settledBy = (was, tool) => { let got = 0; for (let i = 0; i < 18; i++) got += home(i, tool.p[was.stands[i]]); return got; };
  if (one.odd) for (const tool of macros) if (tool.odd) offer(one, tool, settledBy(one, tool), false);
  levels[one.right][first.length] = [...(levels[one.right][first.length] || []), one];
  for (let level = 0; level < 18; level++) {
    const seen = new Set(), tried = [0, 0]; // even and odd ones, so that neither crowds the other out
    for (const list of levels[level]) for (const n of list || []) {
      if (tried[+n.odd] >= width) continue;
      const stands = n.stands || n.was.stands.map((s) => (n.tool.p ? n.tool.p[s] : through(n.tool, s)));
      const key = stands.join();
      if (seen.has(key)) continue;
      seen.add(key);
      tried[+n.odd]++;
      const was = n.stands ? n : { stands, word: joined(n.was.word, n.tool.word), right: level, odd: n.odd };
      if (level < 14) for (const tool of macros) {
        const got = settledBy(was, tool);
        if (got > level) offer(was, tool, got, was.odd !== tool.odd);
      }
      if (was.odd) continue;
      const at = [];
      stands.forEach((s, i) => { at[s >> 2] = i; });
      const away = stands.findIndex((s, i) => s >> 2 !== i), wrong = stands.findIndex((s, i) => !home(i, s));
      if (away >= 0) for (const tool of from[stands[away] >> 2]) {
        let got = level;
        for (let k = 0; k < 3; k++) {
          const here = tool.at[k], to = tool.at[k === 2 ? 0 : k + 1], i = at[here >> 2], stand = stands[i];
          got += home(i, (to & ~3) | ((to + stand - here) & 3)) - home(i, stand);
        }
        if (got > level) offer(was, tool, got, false);
      }
      if (away < 0 || level > 13) for (const tool of twists[stands[wrong] >> 2]) {
        const a = at[tool.a], b = at[tool.b];
        const got = level + home(a, through(tool, stands[a])) - home(a, stands[a]) + home(b, through(tool, stands[b])) - home(b, stands[b]);
        if (got > level) offer(was, tool, got, false);
      }
    }
    levels[level] = null;
  }
  const shortest = levels[18].find((list) => list);
  if (!shortest) return null;
  return shortest.map((n) => joined(n.was.word, n.tool.word)).sort((a, b) => a.length - b.length)[0];
}

// ---------- few moves away ----------
// Every position up to three of the 39 moves from solved, by how many, however the cube is held; and from
// the puzzle as it stands up to three moves on, then a fourth that is only looked at. So any way of up to
// seven moves is found, and it is a shortest one: a longer way is looked for only when no shorter one is there.
const NEAR = 3, ON = 4, SIZE = 26, VALUES = 72;
let few = null;
function fewOf() {
  if (few) return few;
  const all = (r, way) => Array.from({ length: SIZE }, (_, i) => (i === CORNERS[0] && way !== undefined ? way : CORNERS.includes(i) ? r % 24 : r));
  const table = (rows) => { const out = new Uint8Array(SIZE * VALUES); rows.forEach((row, r) => row.forEach((v, i) => { out[i * VALUES + r] = v; })); return out; };
  const each = Array.from({ length: VALUES }, (_, r) => r);
  // next[m][i * 72 + r]: how piece i stands after the move.
  const moves = KEYS.flatMap((key, k) => Array.from({ length: ORDER[k] - 1 }, (_, s) => ({ key, step: s + 1, next: table(each.map((r) => turned(all(r), key, s + 1))) })));
  // The same for a cube held any other way: the corner CORNERS[0] tells how it is held, and each piece
  // gives a random number by how it stands for that corner. A centre's own turning is left out.
  // (Multiplied as well as shifted: numbers made by shifts alone give two halves that say the same.)
  let x = 0x2545f491;
  const random = () => { x = (x + 0x6d2b79f5) | 0; let t = Math.imul(x ^ (x >>> 15), x | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return t ^ (t >>> 14); };
  const a = new Int32Array(24 * SIZE * VALUES), b = new Int32Array(24 * SIZE * VALUES);
  const za = Int32Array.from({ length: SIZE * VALUES }, random), zb = Int32Array.from({ length: SIZE * VALUES }, random);
  const others = all(0).map((_, i) => i).filter((i) => !CORNERS.includes(i));
  for (let way = 0; way < 24; way++) for (const r of each) settled(all(r, way)).state.forEach((v, i) => {
    const seen = i * VALUES + (CENTRE[others.indexOf(i)] ? v & ~3 : v), at = (way * SIZE + i) * VALUES + r;
    a[at] = za[seen]; b[at] = zb[seen];
  });
  // The key of a state once a move is made, and of the state itself (no move).
  const key = (s, next) => {
    const at0 = CORNERS[0], way = next ? next[at0 * VALUES + s[at0]] : s[at0];
    let h = 0, g = 0;
    for (let i = 0, o = 0, z = way * SIZE * VALUES; i < SIZE; i++, o += VALUES, z += VALUES) {
      const v = z + (next ? next[o + s[i]] : s[i]);
      h ^= a[v]; g ^= b[v];
    }
    return (h >>> 0) * 2097152 + (g >>> 11);
  };
  few = { moves, key, near: null };
  few.near = new Map([[key(all(0)), 0]]);
  grow([{ s: Uint8Array.from(all(0)) }], few.near, NEAR);
  return few;
}
// From a level of positions the next ones, each met for the first time, so many levels on.
function grow(level, seen, levels, meet) {
  const { moves, key } = few;
  for (let depth = 1; depth <= levels; depth++) {
    const next = [];
    for (const at of level) for (let m = 0; m < moves.length; m++) {
      if (at.m !== undefined && moves[at.m].key === moves[m].key) continue;
      const k = key(at.s, moves[m].next);
      if (meet && meet(k)) return { up: at, m };
      if (depth === ON || seen.has(k)) continue;
      seen.set(k, depth);
      next.push({ s: at.s.map((r, i) => moves[m].next[i * VALUES + r]), up: at, m });
    }
    level = next;
  }
  return null;
}
// The fewest moves that solve a state, when that is up to seven; else null.
export function shortest(list) {
  const { moves, key, near } = fewOf();
  const start = Uint8Array.from(list), here = key(start);
  const met = near.has(here) ? { s: start } : grow([{ s: start }], new Map([[here, 0]]), ON, (k) => near.has(k));
  if (!met) return null;
  const word = [];
  for (let at = met; at.up; at = at.up) word.unshift(at.m);
  let s = word.reduce((was, m) => was.map((r, i) => moves[m].next[i * VALUES + r]), start);
  // From there each move that comes one nearer.
  for (let left = near.get(key(s)); left > 0; left--) {
    const m = moves.findIndex(({ next }) => near.get(key(s, next)) === left - 1);
    if (m < 0) return null;
    word.push(m);
    s = s.map((r, i) => moves[m].next[i * VALUES + r]);
  }
  return word.map((m) => moveText(moves[m].key, moves[m].step));
}

// { ok, moves, stages: [{ label, count }] } or { ok: false, error }.
export function solveMixup(list, width = 30) {
  if (!canBe(list)) return { ok: false, error: 'unreachable' };
  const fewest = shortest(list);
  if (fewest) return { ok: true, moves: fewest, stages: fewest.length ? [{ label: 'En kısa yol', count: fewest.length }] : [] };
  const { held, state } = settled(list);
  const corners = solveCorners(state);
  if (!corners) return { ok: false, error: 'unreachable' };
  let after = state;
  for (const m of corners) after = turned(after, KEYS[m >> 3], m & 7);
  const word = solveRest(standsOf(after), corners, width);
  if (!word) return { ok: false, error: 'search' };
  const moves = word.map((m) => { const { key, step } = heldMove(held, KEYS[m >> 3], m & 7); return moveText(key, step); });
  // The last turn of the corners may have met the first of the rest: the stages are told by what stays.
  let both = 0;
  while (both < corners.length && corners[both] === word[both]) both++;
  const stages = [{ label: 'Köşeler', count: both }, { label: 'Merkezler ve kenarlar', count: moves.length - both }];
  return { ok: true, moves, stages: stages.filter((s) => s.count) };
}
