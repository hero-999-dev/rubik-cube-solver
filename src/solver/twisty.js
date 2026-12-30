// Solver for the puzzles of core/twisty.js: a search from both ends, from the puzzle as it stands
// and from the solved puzzle, until the two meet. These puzzles are small enough for that to give
// the shortest answer in the turns the search uses. The big ones (FTO, Megaminx, Kilominx) are put
// right three pieces at a time instead; see the second half of this file.

import { STORED } from './cycles.js';
import { Twisty, TWISTY, stepOf } from '../core/twisty.js';
import { solveSquare1 } from './square1.js';
import { solveSquare2 } from './square2.js';
import { solveSuperSquare1 } from './square4.js';

const LIMIT = 4000000; // states remembered before giving up

// state: one rotation index per piece (Twisty.state). Returns { ok, moves, stages } or
// { ok: false, error }.
export function solveTwisty(name, state) {
  if (!TWISTY[name]) return { ok: false, error: 'size' };
  if (TWISTY[name].big) return solveBigTwisty(name, state);
  if (TWISTY[name].square2) return solveSquare2(state);
  if (TWISTY[name].rounds) return solveSuperSquare1(state);
  if (TWISTY[name].square1) return solveSquare1(state);
  const model = new Twisty(name);
  try { model.setState(state); } catch { return { ok: false, error: 'state' }; }
  const { def, group, mul, pieces, turns } = model.built;

  // Loose pieces (the tips of a Pyraminx) are left out of the search and put right afterwards.
  const kept = pieces.map((p, i) => i).filter((i) => pieces[i].colored && !pieces[i].loose);
  const moves = def.solve.flatMap((key) => turns[key].steps.map((step) => ({
    key, step, text: key + (step === 2 ? '2' : step < 0 ? "'" : ''), g: turns[key].g[step], hit: turns[key].hit,
  })));
  // A turn of order two (the «/» of a Square-0) is its own way back.
  for (const m of moves) m.back = moves.find((o) => o.key === m.key && o.step === (stepOf(-m.step, turns[m.key].order) || m.step));
  const step = (s, m) => s.map((r, j) => (m.hit[kept[j]][r] ? pieces[kept[j]].canon[mul[m.g][r]] : r));
  // A glued puzzle (Bicube): a turn only where no piece lies across its cut. A turn keeps every piece
  // on its side of the cut, so the same test holds for the way back.
  const open = (s, m) => !turns[m.key].split || s.every((r, j) => !turns[m.key].split[kept[j]][r]);
  const key = (s) => String.fromCharCode(...s);

  const start = kept.map((i) => pieces[i].canon[state[i]]);
  // Solved may be reached with the whole puzzle turned over; a piece none of these turns can move
  // says which of those ends are possible at all.
  const fixed = kept.map((i, j) => moves.every((m) => !m.hit[i][start[j]]));
  // A glued puzzle is held one way up: only its own solved state, not one turned over.
  const ends = (def.glued ? [group[0]] : group).map((_, g) => kept.map((i) => pieces[i].canon[g]))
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
        if (!open(s, m)) continue;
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
  // The shortest there is only when every turn was tried: one left out (two corners of a Dino) could
  // have made it shorter, unless it is a tried one with the whole puzzle turned (a Skewb's far corners).
  const all = Object.keys(turns).every((k) => def.loose.includes(k) || def.solve.some((o) => o === k
    || kept.every((i) => turns[k].hit[i].every((x, r) => !x !== !turns[o].hit[i][r]))));
  const stages = out.length ? [{ label: all ? 'En kısa yol' : 'Kısa yol', count: out.length }] : [];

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

// ---------------------------------------------------------------------------------------------
// The big ones (FTO, Megaminx, Kilominx): pieces put right three at a time.
//
// Each piece is followed by one point of it, its mark, put where no turn that leaves the piece
// looking the same can move it; where the mark is says both where the piece stands and which way
// round. The places a mark can be are the slots of the piece's kind (corners, edges, ...).
// A three-cycle C — a commutator A B A' B', raised to a power where that leaves three pieces of one
// kind and nothing else — is carried to any three places by set-up turns S: S C S'. For each kind a
// table, made once by a search backwards from the cycles, gives the set-up turns that take two
// pieces exactly where they belong at once.

// The order the kinds are put right in: on a deep puzzle as they stand (inner pieces first), else those
// of most colours first.
const inOrder = (moving, def) => (def.deep ? moving : moving.slice().sort((a, b) => b.colours - a.colours || (def.fewFirst ? a.pieces.length - b.pieces.length : 0)));

const SUFFIX = { 1: '', '-1': "'", 2: '2', '-2': "2'" };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const carry = (m, v) => [dot(m.slice(0, 3), v), dot(m.slice(3, 6), v), dot(m.slice(6, 9), v)];
const near = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 1e-6);
// A point as a key. The grid is shifted off the round numbers: a coordinate such as 0.20625 would
// otherwise fall on either side of a line of the grid, as the last bits of the sum that made it say.
const pointKey = (p) => p.map((v) => Math.round(v * 1e4 + 0.317)).join(',');
const MOST_A = 5; // turns in the first half of a commutator, at most
const KEEP = 6; // cycles kept per kind
const prepared = new Map();

function lcm(a, b) {
  const gcd = (x, y) => (y ? gcd(y, x % y) : x);
  return (a / gcd(a, b)) * b;
}

function prepare(name) {
  if (prepared.has(name)) return prepared.get(name);
  const model = new Twisty(name);
  const { def, group, pieces, turns } = model.built;
  const look = (i) => group.map((_, g) => g).filter((g) => pieces[i].canon[g] === pieces[i].canon[0]);

  // Kinds: pieces one rotation of the whole carries onto another.
  const kinds = [];
  pieces.forEach((p, i) => {
    if (!p.colored) return;
    const same = look(i);
    const colours = p.faces.filter((f) => f.color).length;
    for (const kind of kinds) {
      if (kind.look !== same.length || kind.colours !== colours) continue;
      const g = group.findIndex((m) => near(carry(m, pieces[kind.pieces[0]].home), p.home));
      if (g >= 0) { kind.pieces.push(i); kind.carry.push(g); return; }
    }
    const face = p.faces.find((f) => f.color);
    const middle = face.points.reduce((sum, q) => sum.map((v, k) => v + q[k] / face.points.length), [0, 0, 0]);
    // A core that carries every face stands in the middle: a mark towards the middle of a face would
    // look the same five ways round, so it goes a little off it.
    if (Math.hypot(...p.home) < 1e-6) middle.forEach((v, k) => { middle[k] = 0.6 * v + 0.3 * face.points[0][k] + 0.1 * face.points[1][k]; });
    const q = p.home.map((v, k) => v + 0.25 * (middle[k] - v));
    const mark = same.map((g) => carry(group[g], q)).reduce((sum, x) => sum.map((v, k) => v + x[k] / same.length), [0, 0, 0]);
    kinds.push({ pieces: [i], carry: [0], look: same.length, colours, mark });
  });

  const moves = def.solve.flatMap((key) => turns[key].steps.map((step) => ({ key, step, text: key + SUFFIX[step], g: turns[key].g[step] })));
  moves.forEach((m, i) => { m.i = i; });
  for (const m of moves) m.back = moves.find((o) => o.key === m.key && o.step === (stepOf(-m.step, turns[m.key].order) || m.step)).i;

  let offset = 0;
  for (const kind of kinds) {
    const home = pieces[kind.pieces[0]].home;
    const slotIndex = new Map(), posIndex = new Map();
    kind.slots = []; kind.slotPos = []; kind.at = []; kind.posPoint = [];
    for (const m of group) {
      const pp = carry(m, home), pk = pointKey(pp);
      if (!posIndex.has(pk)) { posIndex.set(pk, kind.at.length); kind.at.push([]); kind.posPoint.push(pp); }
      const sp = carry(m, kind.mark), sk = pointKey(sp);
      if (slotIndex.has(sk)) continue;
      const pos = posIndex.get(pk);
      slotIndex.set(sk, kind.slots.length);
      kind.at[pos].push(kind.slots.length);
      kind.slots.push(sp);
      kind.slotPos.push(pos);
    }
    kind.rank = kind.slots.map((_, s) => kind.at[kind.slotPos[s]].indexOf(s));
    kind.k = kind.at[0].length;
    kind.slotOf = (p) => slotIndex.get(pointKey(p));
    // slotAt[j][r]: where the mark of the kind's piece j is when that piece stands at rotation r.
    kind.slotAt = kind.pieces.map((i, j) => {
      const mark = carry(group[kind.carry[j]], kind.mark);
      return group.map((m) => kind.slotOf(carry(m, mark)));
    });
    // The mark must tell apart exactly what the eye tells apart.
    kind.pieces.forEach((i, j) => group.forEach((_, r) => {
      if ((kind.slotAt[j][r] === kind.slotAt[j][0]) !== (pieces[i].canon[r] === pieces[i].canon[0]) || kind.slotAt[j][r] === undefined)
        throw new Error('mark of piece ' + i);
    }));
    kind.perms = moves.map((m) => {
      const t = turns[m.key], cut = def.cuts[t.cut];
      return Int16Array.from(kind.slots, (sp, s) => {
        const pp = kind.posPoint[kind.slotPos[s]];
        return t.side * (dot(cut.n, pp) - cut.d) > 1e-6 ? kind.slotOf(carry(group[m.g], sp)) : s;
      });
    });
    kind.offset = offset;
    offset += kind.slots.length;
  }
  const N = offset;
  const perms = moves.map((m, i) => {
    const p = new Int16Array(N);
    for (const kind of kinds) kind.perms[i].forEach((t, s) => { p[kind.offset + s] = kind.offset + t; });
    return p;
  });
  let moving = kinds.filter((kind) => kind.perms.some((p) => p.some((t, s) => kind.slotPos[t] !== kind.slotPos[s])));
  // orbit[pos]: the places a piece can reach from there. One kind may have several sets of them (the
  // inner centres of a 3x4x4: those of the square faces never reach the long ones).
  for (const kind of kinds) {
    const root = kind.at.map((_, pos) => pos);
    const find = (x) => { while (root[x] !== x) x = root[x] = root[root[x]]; return x; };
    for (const p of kind.perms) kind.at.forEach((list, pos) => { root[find(pos)] = find(kind.slotPos[p[list[0]]]); });
    kind.orbit = root.map((_, pos) => find(pos));
    kind.sets = def.sets ? new Set(kind.orbit).size : 0;
  }
  // Deep: the inner pieces (fewest colours) first. The turns A may begin with: one of each set the
  // rotations round the first face carry onto each other, and none that lies along that face.
  let firsts = null;
  if (def.deep) {
    moving.sort((a, b) => a.colours - b.colours);
    const axis = def.cuts[turns[def.solve[0]].cut].n;
    const round = group.filter((m) => near(carry(m, axis), axis));
    const along = (key) => Math.abs(Math.abs(dot(def.cuts[turns[key].cut].n, axis)) - 1) < 1e-6;
    const same = (a, b) => Math.abs(def.cuts[turns[a].cut].d - def.cuts[turns[b].cut].d) < 1e-6 && turns[a].side === turns[b].side
      && round.some((m) => near(carry(m, def.cuts[turns[a].cut].n), def.cuts[turns[b].cut].n));
    firsts = new Set(def.solve.filter((key, i) => !along(key) && !def.solve.slice(0, i).some((other) => same(other, key))));
  }
  // The kinds in the order they are put right (solveStanding).
  const inTurn = () => { const order = inOrder(moving, def); kinds.forEach((kind) => { kind.turn = order.indexOf(kind); }); };
  inTurn();
  const known = STORED[name];
  if (known) readCycles(kinds, moves, known);
  else findCycles(kinds, moving, moves, perms, N, def.deep, firsts, def.deep || def.sets);
  // A kind no commutator cycles is a frame: its pieces move together, as if the whole puzzle turned
  // (the face centres of a Master Pyraminx under the wide turns). A short search puts them right
  // first, and the cycles of the other kinds leave them alone.
  const frames = moving.filter((kind) => !kind.cycles.length);
  if (frames.length) {
    moving = moving.filter((kind) => !frames.includes(kind));
    inTurn();
    if (!known) findCycles(kinds, moving, moves, perms, N, def.deep, firsts, def.deep || def.sets);
  }
  for (const kind of moving) {
    if (!kind.cycles.length) throw new Error('no cycle for a kind of ' + name);
    makeTable(kind, moves);
  }
  // The turns that leave every frame where it is.
  const free = moves.filter((m) => frames.every((kind) => kind.perms[m.i].every((t, s) => t === s)));
  const all = { model, kinds, moving, moves, frames, free };
  prepared.set(name, all);
  return all;
}

// Commutators A B A' B' with B a quarter of the first face (the set-up turns carry a cycle anywhere,
// so one face is enough) and A as short as finds a cycle for every kind. A cycle of a kind may disturb
// the kinds put right after it (kind.turn). On a deep puzzle B is each of the turns named (the face
// alone, the face with the layer under it), and A does not begin with a turn that only gives the same
// cycles turned round the first face.
function findCycles(kinds, moving, moves, perms, N, deep, firsts, heads = deep) {
  for (const kind of kinds) kind.cycles = [];
  const ones = heads ? heads.map((text) => moves.find((m) => m.text === text)) : [moves[0]];
  const A = new Int16Array(N), Ai = new Int16Array(N), X = new Int16Array(N), seen = new Uint8Array(N);
  const seq = [];
  // A kind is full when it holds as many cycles as it keeps, none longer than the commutators being
  // looked at: no more of them could get in. Once every kind is full the search is over.
  let size = 0, open = moving;
  const full = (list) => list.length >= KEEP && list[KEEP - 1].moves.length <= size;
  const isFull = (kind) => (kind.sets
    ? [...new Set(kind.orbit)].every((o) => full(kind.cycles.filter((c) => c.set === o))) : full(kind.cycles));
  const visit = (perm) => {
    for (let x = 0; x < N; x++) Ai[perm[x]] = x;
    for (const b of ones) {
      const B = perms[b.i], Bi = perms[b.back];
      let moved = 0;
      for (let x = 0; x < N; x++) { X[x] = Bi[Ai[B[perm[x]]]]; if (X[x] !== x) moved++; }
      if (!moved) continue;
      look(b, moved);
    }
  };
  const look = (b, moved) => {
    for (const kind of open) {
      const o = kind.offset;
      // positions of this kind that the commutator moves elsewhere
      const away = [];
      for (let pos = 0; pos < kind.at.length; pos++) {
        const s = kind.at[pos][0];
        const to = kind.slotPos[X[o + s] - o];
        if (to !== pos) away.push(pos);
        if (away.length > 3) break;
      }
      if (away.length !== 3) continue;
      // the rest must vanish under a power not divisible by three
      const inCycle = new Set(away.flatMap((pos) => kind.at[pos].map((s) => o + s)));
      seen.fill(0);
      let power = 1;
      for (const other of kinds) {
        if (other.turn > kind.turn) continue;
        for (let x = other.offset, end = x + other.slots.length; x < end && power <= 6; x++) {
          if (seen[x] || inCycle.has(x)) continue;
          let len = 0;
          for (let y = x; !seen[y]; y = X[y]) { seen[y] = 1; len++; }
          power = lcm(power, len);
        }
      }
      if (power > 6 || power % 3 === 0) continue;
      const one = [...seq, b.i, ...seq.slice().reverse().map((i) => moves[i].back), b.back];
      const length = one.length * power;
      const set = kind.orbit[away[0]];
      const mates = kind.sets ? kind.cycles.filter((c) => c.set === set) : kind.cycles;
      if (mates.length >= KEEP && length >= mates[KEEP - 1].moves.length) continue;
      const all = Array.from({ length: power }, () => one).flat();
      const perm = Int16Array.from(kind.slots, (_, s) => s);
      for (const i of all) perm.forEach((t, s) => { perm[s] = kind.perms[i][t]; });
      if (mates.length >= KEEP) kind.cycles.splice(kind.cycles.indexOf(mates[KEEP - 1]), 1);
      kind.cycles.push({ moves: all, perm, set });
      kind.cycles.sort((x, y) => x.moves.length - y.moves.length);
      open = open.filter((k) => !isFull(k));
    }
  };
  // Shorter first halves first; stop once every kind has enough short cycles.
  const start = Int16Array.from({ length: N }, (_, x) => x);
  for (let most = 1; most <= MOST_A; most++) {
    const limit = most;
    size = 2 * most + 2;
    open = moving.filter((kind) => !isFull(kind));
    const go = (depth, perm, last) => {
      if (!open.length) return;
      if (depth === limit) { visit(perm); return; }
      for (const m of moves) {
        if (m.key === last || (firsts && !depth && !firsts.has(m.key))) continue;
        const next = new Int16Array(N);
        const p = perms[m.i];
        for (let x = 0; x < N; x++) next[x] = p[perm[x]];
        seq.push(m.i);
        go(depth + 1, next, m.key);
        seq.pop();
      }
    };
    go(0, start, null);
    if (moving.every((kind) => (kind.sets ? new Set(kind.cycles.map((c) => c.set)).size === kind.sets : kind.cycles.length))) break;
  }
}

// The cycles of the largest puzzles, found once by tools/cycles.js: the search takes from ten seconds
// to minutes there. One list for each kind, in the order the kinds are met; none for a frame.
function readCycles(kinds, moves, known) {
  const at = new Map(moves.map((m) => [m.text, m.i]));
  kinds.forEach((kind, n) => {
    kind.cycles = known[n].map((text) => {
      const list = text.split(' ').map((t) => at.get(t));
      const perm = Int16Array.from(kind.slots, (_, s) => list.reduce((x, m) => kind.perms[m][x], s));
      return { moves: list, perm };
    });
  });
}
// The same as text, for tools/cycles.js to write down.
export const cyclesOf = (name) => {
  const { kinds, moves } = prepare(name);
  return kinds.map((kind) => kind.cycles.map((c) => c.moves.map((i) => moves[i].text).join(' ')));
};

// The table of set-up turns for one kind. A request is four slots (x1, y1, x2, y2): the piece whose
// mark is at x1 is to go to y1, and the piece at y1's place, whose mark is at x2, to y2. Set-up
// turns S are right when some cycle C carries S(x1) to S(y1) and S(x2) to S(y2).
function makeTable(kind, moves) {
  const N = kind.slots.length, K = kind.k;
  const index = (a, b, c, d) => ((a * N + b) * K + kind.rank[c]) * N + d;
  const via = new Int16Array(N * N * K * N); // 0: not reached; m + 1: turn m first; −(e + 1): cycle e
  const long = new Uint8Array(via.length); // how many turns the way takes
  const queue = new Int32Array(via.length);
  let tail = 0;
  const entries = kind.cycles.flatMap((c) => {
    const back = new Int16Array(N);
    c.perm.forEach((t, s) => { back[t] = s; });
    return [{ moves: c.moves, perm: c.perm }, { moves: c.moves.slice().reverse().map((i) => moves[i].back), perm: back }];
  });
  entries.forEach((e, n) => {
    for (let u = 0; u < N; u++) {
      const b = e.perm[u];
      if (kind.slotPos[b] === kind.slotPos[u]) continue;
      for (const v of kind.at[kind.slotPos[b]]) {
        const at = index(u, b, v, e.perm[v]);
        if (via[at]) continue;
        via[at] = -(n + 1);
        long[at] = e.moves.length;
        queue[tail++] = at;
      }
    }
  });
  // Turns that carry this kind alike (the inner pieces under U and Uw) are tried once, as the first of
  // them, and those that leave it where it is not at all: they would reach nothing new.
  const backs = moves.map((m) => kind.perms[m.back]);
  const seen = new Set([backs[0].map((_, s) => s).join()]);
  const tried = backs.flatMap((p, m) => { const k = p.join(); return seen.has(k) ? [] : (seen.add(k), [m]); });
  for (let head = 0; head < tail; head++) {
    let at = queue[head];
    const more = long[at] + 2;
    const d = at % N; at = (at - d) / N;
    const ci = at % K; at = (at - ci) / K;
    const b = at % N, a = (at - b) / N;
    const c = kind.at[kind.slotPos[b]][ci];
    for (const m of tried) {
      const p = backs[m];
      const from = index(p[a], p[b], p[c], p[d]);
      if (via[from]) continue;
      via[from] = m + 1;
      long[from] = more;
      queue[tail++] = from;
    }
  }
  kind.entries = entries;
  kind.via = via;
  kind.long = long;
  kind.index = index;
}

// The turns that take the piece marked at x1 to y1 and the one marked at x2 (at y1's place) to y2,
// moving one more piece and nothing else; null if the table has no way.
function cycleFor(kind, moves, x1, y1, x2, y2) {
  const p = [x1, y1, x2, y2];
  if (new Set([x1, y1, y2].map((s) => kind.slotPos[s])).size < 3 || kind.slotPos[x2] !== kind.slotPos[y1]) return null;
  const setup = [];
  for (let n = 0; n < 200; n++) {
    const v = kind.via[kind.index(...p)];
    if (!v) return null;
    if (v < 0) {
      const e = kind.entries[-v - 1];
      return [...setup, ...e.moves, ...setup.slice().reverse().map((i) => moves[i].back)];
    }
    setup.push(v - 1);
    for (let k = 0; k < 4; k++) p[k] = kind.perms[v - 1][p[k]];
  }
  return null;
}

// Pieces that look alike (the five inner pieces of one colour) may stand in each other's places: one
// that already stands where a twin belongs stays there, and the rest share the places left. The
// places are dealt so that the whole is still an even number of swaps away.
// alike()[j]: the first piece in whose place piece j looks right (two wings of one edge do not: each
// would stand there turned over).
function alike(kind, pieces, solved, goal) {
  const orbit = (s) => kind.orbit[kind.slotPos[s]];
  return kind.pieces.map((i, j) => {
    const r = new Map(kind.slotAt[j].map((s, g) => [s, g]));
    return goal.findIndex((s) => r.has(s) && orbit(s) === orbit(goal[j]) && solved.has(pieces[i].look[r.get(s)]));
  });
}
function twins(kind, pieces, solved, cur, goal) {
  const n = goal.length, own = goal.slice(), at = new Map(own.map((s, j) => [s, j]));
  const key = alike(kind, pieces, solved, own);
  if (new Set(key).size === key.length) return;
  const mine = new Array(n).fill(-1), taken = new Array(n).fill(false);
  const take = (j, t) => { mine[j] = t; taken[t] = true; };
  for (let j = 0; j < n; j++) { const t = at.get(cur[j]); if (t !== undefined && key[t] === key[j] && !taken[t]) take(j, t); }
  for (let j = 0; j < n; j++) if (mine[j] < 0 && !taken[j]) take(j, j);
  for (let j = 0; j < n; j++) if (mine[j] < 0) take(j, key.findIndex((k, t) => k === key[j] && !taken[t]));
  // Odd: two twins change places (two that still have to move, if there are such).
  for (const o of new Set(kind.orbit)) {
    if (!isOdd(kind, cur, mine.map((t) => own[t]), o)) continue;
    const loose = (j) => cur[j] !== own[mine[j]];
    const here = (j) => kind.orbit[kind.slotPos[own[j]]] === o;
    let pair = null;
    for (const want of [true, false]) {
      for (let a = 0; a < n && !pair; a++) for (let b = a + 1; b < n && !pair; b++)
        if (key[a] === key[b] && here(a) && (!want || (loose(a) && loose(b)))) pair = [a, b];
      if (pair) break;
    }
    if (pair) [mine[pair[0]], mine[pair[1]]] = [mine[pair[1]], mine[pair[0]]];
  }
  for (let j = 0; j < n; j++) goal[j] = own[mine[j]];
}

// Puts most pieces of a kind right, each time with the cycle that takes the fewest turns for every
// piece it puts right; pieces that look alike may stand in each other's places. Stops where no cycle
// brings it nearer (the last pieces, turned where they stand), which is left to the way that follows.
const TRY = 24; // the cycles whose turns are counted together with those before them
function shortest(kind, moves, turns, pieces, solved, cur, goal, run, done) {
  const { slotPos, at, via, long, index, perms } = kind, n = cur.length;
  const key = alike(kind, pieces, solved, goal);
  const fits = new Map(goal.map((s, j) => [s, key[j]])); // the slot that is right, and for which look
  const homes = key.map((k) => goal.filter((_, t) => key[t] === k));
  const right = (j, s) => fits.get(s) === key[j];
  for (let guard = 0; guard < 4 * n; guard++) {
    const at0 = new Map(cur.map((s, j) => [slotPos[s], j]));
    const wrong = cur.map((_, j) => j).filter((j) => !right(j, cur[j]));
    if (!wrong.length) return;
    const open = [...new Set(wrong.map((j) => slotPos[cur[j]]))];
    const found = [];
    for (const i of wrong) for (const y1 of homes[i]) {
      const P = slotPos[cur[i]], Q = slotPos[y1], j = at0.get(Q);
      if (P === Q || j === undefined || right(j, cur[j])) continue;
      const look = (y2, gain) => {
        const R = slotPos[y2];
        if (R === P || R === Q) return;
        const way = index(cur[i], y1, cur[j], y2);
        if (via[way]) found.push({ i, y1, j, y2, cost: long[way] / gain });
      };
      for (const y2 of homes[j]) look(y2, 2);
      for (const R of open) for (const y2 of at[R]) if (!right(j, y2)) look(y2, 1);
    }
    found.sort((a, b) => a.cost - b.cost);
    const tail = done.slice(-40), before = tidyTurns(tail.map((m) => moves[m]), turns).length;
    let best = null;
    for (const f of found.slice(0, TRY)) {
      const list = cycleFor(kind, moves, cur[f.i], f.y1, cur[f.j], f.y2);
      if (!list) continue;
      const after = cur.map((s) => list.reduce((x, m) => perms[m][x], s));
      const gain = wrong.length - after.filter((s, j) => !right(j, s)).length;
      const cost = (tidyTurns([...tail, ...list].map((m) => moves[m]), turns).length - before) / gain;
      if (gain > 0 && (!best || cost < best.cost)) best = { cost, list };
    }
    if (!best) return;
    run(best.list);
  }
}

// Whether the pieces of a kind (those of one orbit, if one is named) are an odd number of swaps away
// from their places.
function isOdd(kind, cur, goal, orbit) {
  const to = new Map(cur.map((s, j) => [kind.slotPos[s], kind.slotPos[goal[j]]]));
  let odd = false;
  const seen = new Set();
  for (const start of to.keys()) {
    if (orbit !== undefined && kind.orbit[start] !== orbit) continue;
    let len = 0;
    for (let x = start; !seen.has(x); x = to.get(x)) { seen.add(x); len++; }
    if (len && len % 2 === 0) odd = !odd;
  }
  return odd;
}

function solveBigTwisty(name, state) {
  let prep;
  try { prep = prepare(name); } catch (e) { return { ok: false, error: 'search', why: String(e && e.message) }; }
  const { model, kinds, moving, moves, frames } = prep;
  try { model.setState(state); } catch { return { ok: false, error: 'state' }; }
  const { pieces, turns, group } = model.built;

  // A piece no turn of the search can move says how the solved puzzle stands (Kilominx). A loose
  // piece (a tip) does not: it only turns where it stands.
  const held = pieces.findIndex((p, i) => p.colored && !p.loose && moves.every((m) => !turns[m.key].hit[i][state[i]]));
  // So do the pieces that never leave their places (the corners under the tips of a Master Pyraminx).
  const still = kinds.filter((kind) => !moving.includes(kind) && !frames.includes(kind) && !pieces[kind.pieces[0]].loose);
  const place = (kind, j, r) => kind.slotPos[kind.slotAt[j][r]];
  const stands = group.map((_, g) => g).filter((g) => still.every((kind) => kind.pieces.every((i, j) => place(kind, j, state[i]) === place(kind, j, g))));
  if (!stands.length) return { ok: false, error: 'unreachable' };
  if (held >= 0) return solveStanding(prep, state, state[held]);
  // Where no piece says it (a 3x4x4, whose middles all move), every way the solved puzzle can stand is
  // tried until one can be reached: photos and paint may show it turned over as a whole.
  let first = null;
  for (const g of still.length ? stands.slice(0, 1) : stands) {
    const s = solveStanding(prep, state, g);
    if (s.ok) return s;
    first ||= s;
  }
  return first;
}

// The same with the solved puzzle standing turned as a whole by g0.
function solveStanding({ model, kinds, moving, moves, frames, free }, state, g0) {
  model.setState(state);
  const { pieces, turns, mul } = model.built;
  const out = [], stages = [];
  const order = inOrder(moving, model.def);
  let now = state; // the puzzle as the turns so far have left it
  const put = (list, label) => {
    if (!list.length) return;
    out.push(...list);
    stages.push({ label, count: list.length });
    now = model.apply(list.join(' ')).state;
  };
  const slots = (kind, at) => kind.pieces.map((i, j) => kind.slotAt[j][at === undefined ? now[i] : at]);

  // The frames: all of them at once, by the shortest way there is.
  if (frames.length) {
    const read = (at) => frames.flatMap((kind) => slots(kind, at));
    const perm = (m, list) => { let x = 0; return frames.flatMap((kind) => kind.pieces.map(() => kind.perms[m.i][list[x++]])); };
    const goal = read(g0).join(','), first = read();
    const from = new Map([[first.join(','), null]]);
    let edge = [first], found = from.has(goal);
    while (!found && edge.length && from.size < 200000) {
      const next = [];
      for (const list of edge) {
        for (const m of moves) {
          const to = perm(m, list), key = to.join(',');
          if (from.has(key)) continue;
          from.set(key, { back: list.join(','), m });
          next.push(to);
          if (key === goal) found = true;
        }
      }
      edge = next;
    }
    if (!found) return { ok: false, error: 'unreachable' };
    const way = [];
    for (let step = from.get(goal); step; step = from.get(step.back)) way.unshift(step.m.text);
    put(way, 'Merkezler');
  }

  // Pieces that never leave their place and only turn there (the corners under the tips of a Master
  // Pyraminx, the corners of a Redi cube): each is put right by a turn of its own. The cycles below
  // are commutators, which leave such a piece as it was.
  const turned = [];
  let fewest = 3; // colours of the pieces turned
  for (const kind of kinds) {
    if (moving.includes(kind) || kind.k < 2 || pieces[kind.pieces[0]].loose) continue;
    const cur = slots(kind), goal = slots(kind, g0);
    cur.forEach((s, j) => {
      const m = s === goal[j] ? null : free.find((o) => kind.perms[o.i][s] === goal[j]);
      if (m) { turned.push(m.text); fewest = Math.min(fewest, kind.colours); }
    });
  }
  put(turned, fewest < 3 ? 'Kenarlar' : 'Köşeler');

  // Cycles of three cannot undo an odd number of swaps. Where a turn makes one (the quarter turn of
  // a cuboid's square layer), the fewest turns that leave every kind even come first. A kind with
  // pieces that look alike needs none: two of those change places instead (twins).
  const solved = model.built.solved[g0];
  // What a turn does to the evenness does not depend on the turns before it, so one turn of each
  // layer is all there is to choose from.
  const plain = moving.flatMap((kind) => {
    const goal = slots(kind, g0), key = alike(kind, pieces, solved, goal);
    const twin = new Set(key.filter((k, j) => key.indexOf(k) !== j).map((k) => kind.orbit[kind.slotPos[goal[k]]]));
    return [...new Set(kind.orbit)].filter((o) => !twin.has(o)).map((orbit) => ({ kind, orbit, cur: slots(kind), goal }));
  });
  const even = (list) => plain.every(({ kind, orbit, cur, goal }) => !isOdd(kind, cur.map((s) => list.reduce((x, m) => kind.perms[m][x], s)), goal, orbit));
  if (!even([])) {
    const ones = free.filter((m) => m.step === turns[m.key].steps[0]);
    let found = null;
    const go = (list, from, most) => {
      if (found) return;
      if (list.length === most) { if (even(list)) found = list.slice(); return; }
      for (let x = from; x < ones.length && !found; x++) { list.push(ones[x].i); go(list, x + 1, most); list.pop(); }
    };
    for (let most = 1; most <= Math.min(ones.length, 8) && !found; most++) go([], 0, most);
    if (!found) return { ok: false, error: 'unreachable' };
    put(found.map((m) => moves[m].text), 'Eşlik');
  }

  for (const kind of order) {
    const cur = slots(kind);
    const goal = slots(kind, g0);
    const done = [];
    const run = (list) => {
      for (const m of list) for (let j = 0; j < cur.length; j++) cur[j] = kind.perms[m][cur[j]];
      done.push(...list);
    };
    shortest(kind, moves, turns, pieces, solved, cur, goal, run, done);
    twins(kind, pieces, solved, cur, goal);
    const whoAt = (pos) => cur.findIndex((s) => kind.slotPos[s] === pos);
    for (let guard = 0; ; guard++) {
      if (guard > kind.pieces.length * 4) return { ok: false, error: 'search' };
      const wrong = cur.map((_, j) => j).filter((j) => cur[j] !== goal[j]);
      if (!wrong.length) break;
      const away = wrong.filter((j) => kind.slotPos[cur[j]] !== kind.slotPos[goal[j]]);
      if (away.length) {
        const i = away[0];
        const P = kind.slotPos[cur[i]], Q = kind.slotPos[goal[i]];
        const j = whoAt(Q);
        if (kind.slotPos[goal[j]] !== P) {
          const list = cycleFor(kind, moves, cur[i], goal[i], cur[j], goal[j]);
          if (!list) return { ok: false, error: 'search' };
          run(list);
          continue;
        }
        // i and j have swapped places: j goes on to a third place that is not right yet.
        let best = null;
        const third = [...new Set(wrong.map((w) => kind.slotPos[cur[w]]))].filter((pos) => pos !== P && pos !== Q);
        for (const R of third.length ? third : kind.at.map((_, pos) => pos).filter((pos) => pos !== P && pos !== Q))
          for (const y2 of kind.at[R]) {
            const list = cycleFor(kind, moves, cur[i], goal[i], cur[j], y2);
            if (list && (!best || list.length < best.length)) best = list;
          }
        if (!best) return { ok: false, error: 'unreachable' };
        run(best);
        continue;
      }
      // Every piece in its place, some turned wrong: two of them go round with a third piece and back.
      if (wrong.length < 2) return { ok: false, error: 'unreachable' };
      const [i, j] = wrong;
      const P = kind.slotPos[cur[i]], Q = kind.slotPos[cur[j]];
      let best = null;
      for (let R = 0; R < kind.at.length; R++) {
        if (R === P || R === Q) continue;
        for (const u of kind.at[Q]) for (const w of kind.at[R]) {
          const first = cycleFor(kind, moves, cur[i], u, cur[j], w);
          if (!first) continue;
          const after = cur.slice();
          for (const m of first) for (let x = 0; x < after.length; x++) after[x] = kind.perms[m][after[x]];
          const k = after.findIndex((s) => kind.slotPos[s] === P);
          const second = cycleFor(kind, moves, after[k], goal[k], after[j], goal[j]);
          if (!second) continue;
          let iAt = after[i];
          for (const m of second) iAt = kind.perms[m][iAt];
          const score = (iAt === goal[i] ? 0 : 10000) + first.length + second.length;
          if (!best || score < best.score) best = { score, list: [...first, ...second] };
        }
      }
      if (!best) return { ok: false, error: 'unreachable' };
      run(best.list);
    }
    put(tidyTurns(done.map((m) => moves[m]), turns), kind.colours >= 3 ? 'Köşeler' : kind.colours === 2 ? 'Kenarlar' : 'Merkezler');
  }
  // The loose pieces (tips) last: each by its own turn.
  const tips = [];
  for (const key of model.def.loose) {
    const t = turns[key];
    const i = pieces.findIndex((p, k) => p.colored && t.hit[k][now[k]]);
    if (i < 0 || pieces[i].canon[now[i]] === pieces[i].canon[g0]) continue;
    const step = t.steps.find((s) => pieces[i].canon[mul[t.g[s]][now[i]]] === pieces[i].canon[g0]);
    if (step) tips.push(key + SUFFIX[step]);
  }
  put(tips, 'Uçlar');
  if (!model.isSolved()) return { ok: false, error: 'check', tried: out };
  return { ok: true, moves: out, stages };
}

// Turns of the same face one after another become one; turns that come to nothing go.
function tidyTurns(list, turns) {
  const stack = [];
  for (const m of list) {
    const top = stack[stack.length - 1];
    if (top && top.key === m.key) {
      const step = stepOf(top.step + m.step, turns[m.key].order);
      if (step) stack[stack.length - 1] = { key: m.key, step };
      else stack.pop();
    } else stack.push({ key: m.key, step: m.step });
  }
  return stack.map((m) => m.key + SUFFIX[m.step]);
}
