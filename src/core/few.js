// A cube of size 3 or 2 of which only some squares were seen: one to five photos, each of a corner
// (three faces at once) or of a whole face. Lays the photos together, whether they share faces or show
// opposite corners, and finds the real cubes that fit: how many there are, which hidden squares are the
// same in all of them, how the others are shared out, and one to show.
//
// Counting. A cube is a piece and a way to turn it at each of 8 corner and 12 edge places; it can be
// reached by turning when the twists add up to 0 (mod 3), the flips to 0 (mod 2) and the two
// permutations are both even or both odd. Places are filled one after another; what the places still
// to fill can do depends only on which pieces are used, the twist so far and the parity so far. So the
// ways are counted over sets of pieces (256 for corners, 4096 for edges) and never listed. The same
// table counts a colour on a hidden square, gives the k-th cube, and finds the cube with the best score.
//
// Which one to show. Among cubes mixed at random all that fit are equally likely, and NO rule does
// better than one in `total`. A photo is often of a cube that is not mixed at random, though: a few
// turns from solved, or nearly done by hand. So marks of such a cube are looked for:
//   'short'   the cube that fits and is the fewest turns from solved,
//   'solved'  a cube that fits and is done but for one layer (a cube with only its first layer done
//             leaves the rest open, so many pieces at home alone are no such mark),
//   'pattern' a cube that fits and is one of the patterns given.
// Each comes with `accidental`: how many cubes at least that special would be expected among those
// that fit if the cube were mixed at random (total times the share of all cubes that special). Far
// below 1: it can hardly be there by accident. That is not the chance of being wrong: a cube left half
// done some other way can have such a cube among those that fit it, and with `ties` above 1 there are
// as many as good. The smallest is taken ('solved' only when far smaller); when none is under LUCK the
// answer has rule 'squares': a drawing of the likeliest squares, and no more.
//
// What was not seen rests on the usual painting (white opposite yellow and so on) unless the photos
// refuse it. No DOM, no dependencies but core/cube.js and core/validate.js.

import { Cube, FACES, DEFAULT_COLORS } from './cube.js';
import { CORNERS, EDGES, tables } from './validate.js';

const LUCK = 0.05;
// A cube a few turns from solved is taken before one with many pieces at home and a few astray, unless
// that one is so many times rarer: turning makes the first kind, only a solving hand the second.
const HAND = 1000;
const rank = (o) => o.accidental * (o.rule === 'solved' ? HAND : 1);
const LIST_MOST = 200000; // arrangements that overlap are listed up to this many cubes, to count each once
const WAYS_MOST = 3000;   // more ways to lay the photos together than this: too little was read
// When nothing fits, how likely it is beforehand that the cube is painted another way (any of the 29),
// and that a square was read wrong. Assumptions, not measurements: they only weigh the two readings.
const PAINTED = 0.05 / 29, MISREAD = 0.02 / 9;
const COLORS = FACES.map((f) => DEFAULT_COLORS[f]);
const memo = new Map();
const keep = (k, make) => { if (!memo.has(k)) memo.set(k, make()); return memo.get(k); };
const bits = (x) => { let n = 0; for (; x; x &= x - 1) n++; return n; };
const ODD = Uint8Array.from({ length: 4096 }, (_, i) => bits(i) & 1);

// After the moves, square p shows what square permOf(...)[p] showed before.
const permOf = (n, text) => keep('p' + n + text, () => new Cube(n).setFacelets(Array.from({ length: 6 * n * n }, (_, i) => i)).apply(text).facelets());
// The 24 ways to hold the cube; the first is as it is.
const holdsOf = (n) => keep('holds' + n, () => ['', 'x', 'x2', "x'", 'z', "z'"].flatMap((a) => ['', 'y', 'y2', "y'"].map((b) => permOf(n, (a + ' ' + b).trim()))));
export const rehold = (list, n, k) => holdsOf(n)[k].map((from) => list[from]);

// ---- schemes: which colour is on which face, as six colours in U R F D L B order ----
const usual = () => keep('usual', () => {
  const centres = Array.from({ length: 54 }, (_, i) => (i % 9 === 4 ? COLORS[Math.floor(i / 9)] : null));
  return holdsOf(3).map((h) => FACES.map((_, f) => centres[h[f * 9 + 4]]));
});
const others = () => keep('others', () => {
  const known = new Set(usual().map((s) => s.join(''))), out = [];
  const walk = (s) => {
    if (s.length === 6) { if (!known.has(s.join(''))) out.push(s); return; }
    for (const c of COLORS) if (!s.includes(c)) walk([...s, c]);
  };
  walk([]);
  return out;
});
// The 29 other ways of painting, each once and not in all 24 holds (a 2x2 needs no more).
const kinds = () => keep('kinds', () => others().filter((s) => s[0] === COLORS[0] && s[1] === COLORS.find((c) => c !== s[0] && c !== s[3])));

// ---- one orbit of pieces ----
// opts[place] = [{ p: piece, o: twist or flip, c: its colours there }]; mod: 3 corners, 2 edges.
// back[mask*mod*2 + o*2 + q]: ways to fill the places from bits(mask) on with the pieces not in mask,
// their twists adding up to o and their share of the permutation's parity being q.
function orbit(opts, mod) {
  const N = opts.length, full = (1 << N) - 1, S = mod * 2;
  const reach = new Uint8Array(full + 1); reach[0] = 1;
  const levels = Array.from({ length: N + 1 }, () => []); levels[0].push(0);
  for (let i = 0; i < N; i++)
    for (const mask of levels[i]) for (const { p } of opts[i]) {
      const to = mask | (1 << p);
      if (to !== mask && !reach[to]) { reach[to] = 1; levels[i + 1].push(to); }
    }
  const back = new Float64Array((full + 1) * S);
  if (reach[full]) back[full * S] = 1;
  for (let i = N - 1; i >= 0; i--)
    for (const mask of levels[i]) for (const { p, o } of opts[i]) {
      if (mask >> p & 1) continue;
      const to = (mask | (1 << p)) * S, odd = ODD[mask >> (p + 1)];
      for (let t = 0; t < mod; t++) for (let q = 0; q < 2; q++) {
        const v = back[to + t * 2 + q];
        if (v) back[mask * S + ((t + o) % mod) * 2 + (q ^ odd)] += v;
      }
    }
  return { opts, mod, N, S, full, levels, back, ways: [back[0], back[1]] };
}
// For every place and option: ways that use it, whole permutation even / odd.
function shares(or) {
  const { opts, mod, S, levels, back, full } = or;
  const front = new Float64Array((full + 1) * S); front[0] = 1;
  return opts.map((list, i) => {
    const out = list.map(() => [0, 0]);
    for (const mask of levels[i]) list.forEach(({ p, o }, k) => {
      if (mask >> p & 1) return;
      const to = (mask | (1 << p)) * S, odd = ODD[mask >> (p + 1)];
      for (let t = 0; t < mod; t++) for (let q = 0; q < 2; q++) {
        const v = front[mask * S + t * 2 + q];
        if (!v) continue;
        const t2 = (t + o) % mod, q2 = q ^ odd, need = (mod - t2) % mod;
        front[to + t2 * 2 + q2] += v;
        for (let r = 0; r < 2; r++) out[k][q2 ^ r] += v * back[to + need * 2 + r];
      }
    });
    return out;
  });
}
// The k-th filling whose permutation has parity q: the option at every place.
function pickAt(or, q, k) {
  const { opts, mod, N, S, back } = or, out = [];
  let mask = 0, t = 0;
  for (let i = 0; i < N; i++)
    for (const opt of opts[i]) {
      if (mask >> opt.p & 1) continue;
      const to = mask | (1 << opt.p), t2 = (t - opt.o + mod) % mod, q2 = q ^ ODD[mask >> (opt.p + 1)];
      const v = back[to * S + t2 * 2 + q2];
      if (k >= v) { k -= v; continue; }
      out.push(opt); mask = to; t = t2; q = q2;
      break;
    }
  return out;
}
// The filling with the largest sum of score(place, option), for either parity: { v, list }.
function bestOf(or, score) {
  const { opts, mod, N, S, full, levels, back } = or;
  const top = new Float64Array((full + 1) * S).fill(-Infinity);
  if (back[full * S]) top[full * S] = 0;
  const sc = opts.map((list, i) => list.map((opt) => score(i, opt)));
  const each = (i, mask, fn) => opts[i].forEach((opt, k) => {
    if (mask >> opt.p & 1) return;
    fn(opt, sc[i][k], (mask | (1 << opt.p)) * S, ODD[mask >> (opt.p + 1)]);
  });
  for (let i = N - 1; i >= 0; i--)
    for (const mask of levels[i]) each(i, mask, (opt, s, to, odd) => {
      for (let t = 0; t < mod; t++) for (let q = 0; q < 2; q++) {
        if (!back[to + t * 2 + q]) continue;
        const v = top[to + t * 2 + q] + s, at = mask * S + ((t + opt.o) % mod) * 2 + (q ^ odd);
        if (v > top[at]) top[at] = v;
      }
    });
  return [0, 1].map((q0) => {
    if (!back[q0]) return null;
    const list = [];
    let mask = 0, t = 0, q = q0;
    for (let i = 0; i < N; i++) {
      const here = top[mask * S + t * 2 + q];
      let next = null;
      each(i, mask, (opt, s, to, odd) => {
        const t2 = (t - opt.o + mod) % mod, q2 = q ^ odd;
        if (!next && back[to + t2 * 2 + q2] && top[to + t2 * 2 + q2] + s === here) next = { opt, t2, q2 };
      });
      list.push(next.opt); mask |= 1 << next.opt.p; t = next.t2; q = next.q2;
    }
    return { v: top[q0], list };
  });
}

// ---- one partly known cube under one scheme ----
const listsOf = (n) => { const t = tables(n); return n === 3 ? [[CORNERS, t.corners, 3], [EDGES, t.edges, 2]] : [[CORNERS, t.corners, 3]]; };
function optionsOf(colors, n, scheme) {
  const out = [];
  for (const [names, cells, mod] of listsOf(n)) {
    const opts = [];
    for (const idx of cells) {
      const list = [];
      names.forEach((name, p) => {
        for (let o = 0; o < mod; o++) {
          const c = idx.map((_, j) => scheme[FACES.indexOf(name[(j - o + mod) % mod])]);
          if (idx.every((at, j) => colors[at] == null || colors[at] === c[j])) list.push({ p, o, c });
        }
      });
      if (!list.length) return null;
      opts.push(list);
    }
    // Two places that can only hold the same piece: no use counting.
    const sure = opts.filter((l) => l.every((x) => x.p === l[0].p)).map((l) => l[0].p);
    if (new Set(sure).size < sure.length) return null;
    out.push(opts);
  }
  return out;
}
// The cubes that fit colors (54 or 24, null where not seen): { total: BigInt, ... } or null for none.
export function countOne(colors, n, scheme) {
  if (n === 3 && scheme.some((c, f) => colors[f * 9 + 4] != null && colors[f * 9 + 4] !== c)) return null;
  const opts = optionsOf(colors, n, scheme);
  if (!opts) return null;
  const co = orbit(opts[0], 3);
  if (!(co.ways[0] + co.ways[1])) return null;
  const ed = n === 3 ? orbit(opts[1], 2) : null;
  const total = ed ? BigInt(co.ways[0]) * BigInt(ed.ways[0]) + BigInt(co.ways[1]) * BigInt(ed.ways[1]) : BigInt(co.ways[0] + co.ways[1]);
  return total ? { total, colors, scheme, n, orbits: ed ? [co, ed] : [co] } : null;
}
function build(way, lists) {
  const out = way.n === 3 ? Array.from({ length: 54 }, (_, i) => (i % 9 === 4 ? way.scheme[Math.floor(i / 9)] : null)) : new Array(24).fill(null);
  const t = tables(way.n);
  lists.forEach((list, k) => list.forEach((opt, i) => (k ? t.edges : t.corners)[i].forEach((at, j) => { out[at] = opt.c[j]; })));
  return out;
}
// The k-th (BigInt, from 0) cube of what countOne gave.
export function nth(way, k) {
  const [co, ed] = way.orbits;
  if (!ed) { const c = BigInt(co.ways[0]); return build(way, [k < c ? pickAt(co, 0, Number(k)) : pickAt(co, 1, Number(k - c))]); }
  let q = 0;
  const even = BigInt(co.ways[0]) * BigInt(ed.ways[0]);
  if (k >= even) { q = 1; k -= even; }
  const e = BigInt(ed.ways[q]);
  return build(way, [pickAt(co, q, Number(k / e)), pickAt(ed, q, Number(k % e))]);
}
// Adds to odds (one Map per square: colour -> number of cubes).
function addOdds(way, odds) {
  const [co, ed] = way.orbits, t = tables(way.n);
  way.orbits.forEach((or, k) => {
    const mate = ed ? (k ? co : ed).ways : [1, 1];
    shares(or).forEach((list, i) => list.forEach((s, x) => {
      const v = s[0] * mate[0] + s[1] * mate[1];
      if (v) (k ? t.edges : t.corners)[i].forEach((at, j) => { const c = or.opts[i][x].c[j]; odds[at].set(c, (odds[at].get(c) || 0) + v); });
    }));
  });
  if (way.n === 3) way.scheme.forEach((c, f) => odds[f * 9 + 4].set(c, (odds[f * 9 + 4].get(c) || 0) + Number(way.total)));
}
function bestWay(way, score) {
  const parts = way.orbits.map((or, k) => bestOf(or, (i, opt) => score(k, i, opt)));
  const out = [0, 1].map((q) => (parts.every((p) => p[q]) ? { v: parts.reduce((s, p) => s + p[q].v, 0), lists: parts.map((p) => p[q].list) } : null)).filter(Boolean);
  return out.length < 2 || out[0].v >= out[1].v ? out[0] : out[1];
}

// ---- few turns from solved, 3x3 ----
// Every state up to 5 turns away, as sets of bits: which of them show letter l on square p. What was
// seen, taken back over the last turns, is looked up in all of them at once. About 30 MB, made once.
const TURNS = FACES.flatMap((f) => ['', '2', "'"].map((s) => f + s));
const follows = (last, m) => { // no face twice running; of two opposite faces one order only
  if (last < 0) return true;
  const a = Math.floor(last / 3), b = Math.floor(m / 3);
  return a !== b && !(a % 3 === b % 3 && b < a);
};
const near3 = () => keep('near3', () => {
  const perms = TURNS.map((m) => Uint8Array.from(permOf(3, m)));
  const start = [0, 1], from = [-1], by = [-1];
  let layer = Uint8Array.from({ length: 54 }, (_, i) => Math.floor(i / 9)), lasts = [-1];
  const all = [layer];
  for (let d = 1; d <= 5; d++) {
    const count = lasts.reduce((s, l) => s + TURNS.filter((_, m) => follows(l, m)).length, 0);
    const flat = new Uint8Array(count * 54), next = [];
    let at = 0;
    for (let i = 0; i < lasts.length; i++) for (let m = 0; m < 18; m++) {
      if (!follows(lasts[i], m)) continue;
      const P = perms[m];
      for (let x = 0; x < 54; x++) flat[at * 54 + x] = layer[i * 54 + P[x]];
      from.push(start[d - 1] + i); by.push(m); next.push(m); at++;
    }
    layer = flat; lasts = next; all.push(flat);
    start.push(start[d] + count);
  }
  const W = Math.ceil(start[6] / 32), B = new Int32Array(W * 324), size = new Int32Array(324);
  let id = 0;
  for (const part of all)
    for (let i = 0; i < part.length; i += 54, id++)
      for (let x = 0; x < 54; x++) { const s = x * 6 + part[i + x]; B[s * W + (id >> 5)] |= 1 << (id & 31); size[s]++; }
  return { perms, start, W, B, size, from: Int32Array.from(from), by: Int8Array.from(by) };
});
const UP_TO = [1, 19, 262, 3502, 46741, 621649, 8240087, 109043123, 1441386411, 19037866206]; // cubes so many turns away or fewer
const ALL3 = 43252003274489856000;

// The fewest turns (up to most) that make a cube fitting one of the ways, and all such cubes, each once
// however the arrangements hold it.
function shortest(ways, most, until) {
  const T = near3(), { W, B, size, perms } = T;
  const seen = ways.map((way) => {
    const list = [];
    way.colors.forEach((c, at) => { if (c != null && at % 9 !== 4) list.push([at, way.scheme.indexOf(c)]); });
    return list;
  });
  let done = -1;
  for (let depth = 0; depth <= most; depth++) {
    const backTurns = Math.max(0, depth - 5), d = Math.min(depth, 5);
    const w0 = T.start[d] >> 5, w1 = ((T.start[d + 1] - 1) >> 5) + 1, hits = new Map();
    let late = false;
    const look = (k, P, tail) => {
      const sets = seen[k].map(([at, l]) => P[at] * 6 + l).sort((a, b) => size[a] - size[b]).map((s) => s * W);
      const m = sets.length, a = sets[0], b = sets[Math.min(1, m - 1)], c = sets[Math.min(2, m - 1)];
      for (let i = w0; i < w1; i++) {
        let w = B[a + i] & B[b + i] & B[c + i];
        for (let x = 3; w && x < m; x++) w &= B[sets[x] + i];
        while (w) {
          const low = 31 - Math.clz32(w & -w); w &= w - 1;
          // The first and last word hold states of the depths next to this one as well.
          if (i * 32 + low < T.start[d] || i * 32 + low >= T.start[d + 1]) continue;
          const moves = [];
          for (let id = i * 32 + low; id > 0; id = T.from[id]) moves.unshift(TURNS[T.by[id]]);
          moves.push(...tail.map((x) => TURNS[x]));
          let s = Array.from({ length: 54 }, (_, x) => ways[k].scheme[Math.floor(x / 9)]);
          for (const x of moves) s = permOf(3, x).map((f) => s[f]);
          hits.set(standing(s, 3, ways[k].scheme).join(''), { colors: s, way: k, scramble: moves });
        }
      }
    };
    const walk = (k, P, tail) => {
      if (late) return;
      if (tail.length === backTurns) { if (performance.now() > until) { late = true; return; } look(k, P, tail); return; }
      for (let m = 0; m < 18; m++) {
        if (tail.length && !follows(m, tail[0])) continue;
        const Q = perms[m], next = new Uint8Array(54);
        for (let x = 0; x < 54; x++) next[x] = Q[P[x]];
        walk(k, next, [m, ...tail]);
      }
    };
    const same = Uint8Array.from({ length: 54 }, (_, i) => i);
    ways.forEach((_, k) => { if (seen[k].length) walk(k, same, []); });
    if (hits.size) return { moves: depth, found: [...hits.values()], searched: depth, whole: !late };
    if (late) break;
    done = depth;
  }
  return { moves: null, found: [], searched: done, whole: true };
}

// How many cubes have at least k of the 20 pieces at home (a twelfth of all ways to put the pieces
// in, so a little off for the last few; it only weighs evidence).
const homesUpTo = () => keep('homes', () => {
  const f = (n) => (n < 2 ? 1 : n * f(n - 1)), C = (n, k) => f(n) / f(k) / f(n - k);
  const exactly = (N, mod) => Array.from({ length: N + 1 }, (_, k) => {
    let s = 0;
    for (let j = k; j <= N; j++) s += (-1) ** (j - k) * C(j, k) * C(N, j) * f(N - j) * mod ** (N - j);
    return Math.max(s, 0);
  });
  const at = new Array(22).fill(0), e = exactly(12, 2);
  exactly(8, 3).forEach((x, i) => e.forEach((y, j) => { at[i + j] += x * y / 12; }));
  for (let k = 19; k >= 0; k--) at[k] += at[k + 1];
  return at.map((v) => Math.max(v, 1));
});

// ---- few turns from solved, 2x2: every one of its 3 674 160 states ----
const near2 = () => keep('near2', () => {
  const slots = [0, 1, 2, 3, 4, 5, 7], cells = tables(2).corners, of = new Map();
  cells.forEach((idx, s) => idx.forEach((at, j) => of.set(at, [slots.indexOf(s), j])));
  const moves = ['U', 'U2', "U'", 'R', 'R2', "R'", 'F', 'F2', "F'"].map((m) => slots.map((s) => of.get(permOf(2, m)[cells[s][0]])));
  const F = [720, 120, 24, 6, 2, 1, 1], P3 = [1, 3, 9, 27, 81, 243];
  const rank = (p) => { let r = 0; for (let i = 0; i < 7; i++) { let c = 0; for (let j = i + 1; j < 7; j++) if (p[j] < p[i]) c++; r += c * F[i]; } return r; };
  const unrank = (r) => { const left = [0, 1, 2, 3, 4, 5, 6]; return F.map((f) => { const i = Math.floor(r / f); r %= f; return left.splice(i, 1)[0]; }); };
  const twist = (t) => { let r = 0; for (let i = 0; i < 6; i++) r += t[i] * P3[i]; return r; };
  const untwist = (r) => { const t = P3.map((v) => Math.floor(r / v) % 3); return [...t, (18 - t.reduce((a, b) => a + b)) % 3]; };
  const pm = moves.map((m) => Int32Array.from({ length: 5040 }, (_, r) => { const p = unrank(r); return rank(m.map(([s]) => p[s])); }));
  const tm = moves.map((m) => Int32Array.from({ length: 729 }, (_, r) => { const t = untwist(r); return twist(m.map(([s, j]) => (t[s] - j + 3) % 3)); }));
  const dist = new Int8Array(5040 * 729).fill(-1), queue = new Int32Array(dist.length), upTo = [];
  dist[0] = 0;
  let head = 0, tail = 1;
  while (head < tail) {
    const x = queue[head++], p = Math.floor(x / 729), t = x % 729, d = dist[x];
    upTo[d] = head;
    for (let m = 0; m < 9; m++) { const y = pm[m][p] * 729 + tm[m][t]; if (dist[y] < 0) { dist[y] = d + 1; queue[tail++] = y; } }
  }
  // The state of a cube given as home faces 0..5, however it is held.
  const names = CORNERS.map((c) => [...c].map((f) => FACES.indexOf(f)));
  const code = new Map(names.flatMap((c, p) => [0, 1, 2].map((o) => [c[(3 - o) % 3] * 36 + c[(4 - o) % 3] * 6 + c[(5 - o) % 3], [p, o]])));
  const stateOf = (l) => {
    const c = standing(l, 2, [0, 1, 2, 3, 4, 5]);
    const now = slots.map((s) => code.get(c[cells[s][0]] * 36 + c[cells[s][1]] * 6 + c[cells[s][2]]));
    return rank(now.map(([p]) => slots.indexOf(p))) * 729 + twist(now.map(([, o]) => o));
  };
  return { dist, upTo, stateOf };
});
// Turns a 2x2 of the usual colours is from solved (0 to 11).
export function turns2(colors) { const { dist, stateOf } = near2(); return dist[stateOf(colors.map((c) => COLORS.indexOf(c)))]; }

// ---- the views put together ----
// view: { cells: { U: [...], ... } in the usual reading order of a net, null where unread, as the
// cube is held in that photo; at: left out (not known), or the numbers of the holds it may be }.
const spread = (cells, n) => FACES.flatMap((f) => cells[f] || new Array(n * n).fill(null));
export const faceView = (list, face, turn) => ({ cells: { U: list }, face, turn });
// A corner photo; a face that was not read (the photo shows an edge, two faces) is null.
export const cornerView = (U, R, F) => ({ cells: { U, R, F } });
// Squares of the whole cube already known, 54 or 24 in U R F D L B order with null for the open ones.
export const cubeView = (colors) => ({ cells: Object.fromEntries(FACES.map((f, i) => [f, colors.slice(i * colors.length / 6, (i + 1) * colors.length / 6)])) });
// The holds that bring the top to a face, turned any way.
function holdsTo(face, n) {
  const at = FACES.indexOf(face) * n * n;
  return holdsOf(n).map((h, k) => ({ k, h })).filter(({ h }) => h[at] < n * n).map(({ k }) => k);
}
const merge = (a, b) => {
  const out = a.slice();
  for (let i = 0; i < b.length; i++) if (b[i] != null) { if (out[i] == null) out[i] = b[i]; else if (out[i] !== b[i]) return null; }
  return out;
};
const agree = (a, b) => a.every((c, i) => c == null || b[i] == null || c === b[i]);

// Every way to lay the views together that leaves a cube, or null when there is no end to them: the
// time is up (late), or there are more than WAYS_MOST. apart: no two views show the same face.
function waysOf(views, n, schemes, late, apart = false) {
  const flat = views.map((v) => {
    const list = spread(v.cells, n), here = FACES.flatMap((f) => new Array(n * n).fill(!!v.cells[f])), seen = new Set(), out = [];
    for (const k of v.at) {
      const colors = rehold(list, n, k), key = colors.map((c) => c || '.').join('');
      const shown = apart ? rehold(here, n, k).reduce((s, x, i) => (x ? s | (1 << Math.floor(i / (n * n))) : s), 0) : 0;
      if (!seen.has(key + shown)) { seen.add(key + shown); out.push({ colors, k, shown }); }
    }
    return out;
  });
  const ways = [], done = new Set();
  let stop = false;
  for (const scheme of schemes) {
    if (stop ||= late()) return null;
    const fits = (c) => n === 2 || scheme.every((s, f) => c[f * 9 + 4] == null || c[f * 9 + 4] === s);
    const lists = [];
    for (const list of flat) {
      const some = list.filter(({ colors }) => fits(colors) && optionsOf(colors, n, scheme));
      if (!some.length) break;
      lists.push(some);
    }
    if (lists.length < flat.length) continue;
    const walk = (i, colors, holds, shown) => {
      if (stop ||= late() || ways.length > WAYS_MOST) return;
      if (i === lists.length) {
        // Two arrangements that are one and the same held another way (a face that looks alike when
        // turned) are one.
        const key = (n === 2 ? colors : standing(colors, 3, scheme)).map((c) => c || '.').join('') + (n === 2 ? scheme.join('') : '');
        if (done.has(key)) return;
        done.add(key);
        const way = countOne(colors, n, scheme);
        if (way) ways.push({ ...way, holds });
        return;
      }
      for (const x of lists[i]) {
        if (shown & x.shown) continue;
        const both = i ? merge(colors, x.colors) : x.colors;
        if (both && (!i || i === lists.length - 1 || optionsOf(both, n, scheme))) walk(i + 1, both, [...holds, x.k], shown | x.shown);
      }
    };
    walk(0, null, [], 0);
    if (stop) return null;
  }
  return ways;
}
// The colours with the cube held one fixed way for its scheme, so that one cube held two ways gives one
// list. A 3x3 may have open squares: its middles, filled in, say how it is held. A whole 2x2 is held so
// that the piece of D, B and L is at home.
function standing(colors, n, scheme) {
  if (n === 2) {
    const places = keep('places', () => holdsOf(2).map((h) => tables(2).corners[6].map((at) => h[at])));
    const home = [...CORNERS[6]].map((f) => scheme[FACES.indexOf(f)]);
    return rehold(colors, 2, places.findIndex((p) => p.every((at, j) => colors[at] === home[j])));
  }
  const k = keep('stand' + scheme.join(''), () => {
    const list = Array.from({ length: 54 }, (_, i) => scheme[Math.floor(i / 9)]);
    return holdsOf(3).map((_, h) => [rehold(list, 3, h).filter((_c, i) => i % 9 === 4).join(''), h]).sort((a, b) => (a[0] < b[0] ? -1 : 1))[0];
  });
  const out = rehold(colors, 3, k[1]);
  [...k[0]].forEach((c, f) => { out[f * 9 + 4] = c; });
  return out;
}

// The two views that show one face as it seems: a 3x3 face with the same middle, on a 2x2 anything that
// is the same but for a quarter turn. [first, second, whether they agree].
function repeated(views, n) {
  const out = [], one = (v) => Object.keys(v.cells).length === 1 && v.cells.U;
  views.forEach((b, j) => views.slice(0, j).forEach((a, i) => {
    if (n === 3 ? !one(a) || !one(b) || one(a)[4] == null || one(a)[4] !== one(b)[4] : Object.keys(a.cells).join() !== Object.keys(b.cells).join()) return;
    const x = spread(a.cells, n), y = spread(b.cells, n), size = Object.keys(a.cells).length * n * n;
    const same = holdsOf(n).some((_, k) => {
      const z = rehold(y, n, k), both = x.filter((c, s) => c != null && z[s] != null).length;
      return agree(x, z) && (n === 3 ? both > 1 : both >= size - 1);
    });
    if (same || n === 3) out.push([i, j, same]);
  }));
  return out;
}

// For each face, the squares of the pieces that are not in its layer.
const rest = () => keep('rest', () => FACES.map((_, f) => [...tables(3).corners, ...tables(3).edges].filter((idx) => !idx.some((at) => Math.floor(at / 9) === f)).flat()));
const LAYER = 6 * 62208; // cubes that are done but for one layer

// How easily one colour is read as another, for ordering repairs. An assumption, not a measurement;
// give weigh() from the reader's own colour distances where they are at hand.
const CLOSE = new Set(['RO', 'OR', 'WY', 'YW', 'OY', 'YO', 'GB', 'BG']);
const closeness = (from, to) => (CLOSE.has(from + to) ? 5 : 1);

// views: 1 to 6 of faceView / cornerView / cubeView. A face view may have .face (one of FACES) when the
// user said which face it is, and .turn (0..3 quarter turns clockwise it still needs to stand as in a
// net; left out: not known). Said faces count only when every view has one. Without them the first view
// is the top (face) or the top, right and front (corner), as it lies: that only says how the cube is held.
// most: how many cubes to list; depth: turns searched (3x3); ms: time for the whole call (a table made
// once can take a second more); patterns: lists of 54 letters U R F D L B; anyScheme: ways of painting
// other than the usual, whatever was seen ('all': the usual one and the others counted together, for
// colours whose names say nothing about where they lie); apart: the user said that no two photos show the same face.
// Result { ok: true, total: BigInt, exact (false: total is an upper bound and odds is null),
//   likely: { colors, unseen: the squares no photo showed, rule: 'only' | 'short' | 'solved' | 'pattern' |
//     'squares', accidental, ties: how many are as good (more than 1: do not call it the likely one),
//     moves, scramble, whole (false: the time ran out, so there may be more ties) },
//     'only' is the only cube that fits the colours AS READ; a square read wrong can still leave one,
//   certain: [[square, colour]] hidden squares alike in every cube, odds: per square { colour: share },
//   list: the first few cubes, the likely one first, unseen: the same for each of them, loose: for each,
//     the squares a photo showed that have another colour in other cubes that fit, as the photos can lie
//     next to each other in more than one way, layout: for each, the number of its way,
//   scheme: 'usual' | 'other', schemes: [[six colours, total]], holds: how each view is held in the
//   likely cube (rehold; null: the view was left out), repeats: [[i, j]] views that seem to show the same
//   face twice (on a 2x2 the second is then left out unless apart), repairs: with scheme 'other', the
//   squares that may have been read wrong instead, searched: turns searched without a find or up to it }
// or { ok: false, problem, repairs: [{ view, face, cell, from, to, total, share }] } with problem
//   'empty' nothing was read, 'colours' not a list of the six colours, 'sameface' two photos (views) with
//   the same middle that do not agree, 'time' too little was read to sort out in the time given,
//   'none' no cube fits: refused: the middles seen are not those of a cube painted the usual way,
//   painting: a cube painted another way would fit (ask again with anyScheme), cut: the time ran out
//   before every repair was tried.
export function fewPhotos(views, n = 3, opts = {}) {
  const { most = 6, depth = 8, ms = 4000, patterns = [], anyScheme = false, apart = false, repair = true, search = true, weigh = closeness } = opts;
  const began = performance.now(), by = (end) => () => performance.now() > end, late = by(began + ms);
  const fail = (problem, more) => ({ ok: false, problem, repairs: [], ...more });
  const given = views.map((v) => ({ ...v, cells: Object.fromEntries(Object.entries(v.cells).filter(([, l]) => l)) }));
  for (const v of given) for (const l of Object.values(v.cells)) if (l.length !== n * n || l.some((c) => c != null && !COLORS.includes(c))) return fail('colours');
  let used = given.map((_, i) => i).filter((i) => Object.values(given[i].cells).some((l) => l.some((c) => c != null)));
  if (!used.length) return fail('empty');
  const said = used.every((i) => given[i].at || given[i].face), all = holdsOf(n).map((_, k) => k);
  const pairs = said ? [] : repeated(used.map((i) => given[i]), n).map(([a, b, same]) => [used[a], used[b], same]);
  const odd = pairs.find((p) => !p[2]);
  if (odd) return fail('sameface', { views: odd.slice(0, 2) });
  const repeats = pairs.map(([a, b]) => [a, b]);
  // A 3x3 lays the same face on itself by its middle. On a 2x2 the second photo would also be tried as
  // a face of its own and then count as seen, so it is left out: no cube is lost by that.
  if (n === 2 && !apart) used = used.filter((i) => !repeats.some((p) => p[1] === i));
  const placed = used.map((i, x) => {
    const v = given[i];
    let at = said ? v.at || holdsTo(v.face, n) : x ? all : [0];
    if (said && !v.at && v.turn != null) {
      // Turned so many quarter turns clockwise, this corner of the list comes to the first square.
      const corner = [0, n * (n - 1), n * n - 1, n - 1][v.turn % 4];
      at = at.filter((k) => holdsOf(n)[k][FACES.indexOf(v.face) * n * n] === corner);
    }
    return { cells: v.cells, at };
  });
  const separate = apart && !said, common = () => (n === 2 ? [COLORS] : usual()), other = () => (n === 2 ? kinds() : others());
  const asked = anyScheme === 'all' ? [...common(), ...other()] : anyScheme ? other() : common();
  let scheme = anyScheme ? 'other' : 'usual', mends = [];
  let ways = waysOf(placed, n, asked, late, separate);
  if (!ways) return fail('time');
  if (!ways.length) {
    // Either a square was read wrong or the cube is painted another way. Photos of single faces never
    // show the second by their middles alone, so both are tried and weighed by how many cubes each leaves.
    const bare = placed.map((v) => ({ at: v.at, cells: Object.fromEntries(Object.entries(v.cells).map(([f, l]) => [f, l.map((c, i) => (n === 3 && i === 4 ? c : null))])) }));
    const refused = n === 3 && !(waysOf(bare, n, usual(), late) || [1]).length;
    const strange = anyScheme ? [] : waysOf(placed, n, other(), by(began + ms / 2), separate);
    let cut = !strange;
    if (repair) {
      const sets = anyScheme ? [asked] : refused && !strange?.length ? [common(), other()] : [common()];
      for (const set of sets) if (!mends.length) { const r = repairs(placed, n, set, weigh, late, separate); mends = r.list; cut ||= r.cut; }
      mends = mends.map((r) => ({ ...r, view: used[r.view] }));
    }
    const sum = (list) => list.reduce((s, w) => s + Number(w.total), 0);
    const wrong = mends.reduce((s, r) => s + Number(r.total) * weigh(r.from, r.to), 0) * MISREAD;
    if (!strange?.length || sum(strange) * PAINTED < wrong) return fail('none', { refused, painting: !!strange?.length, repairs: mends, cut });
    ways = strange; scheme = 'other';
  }
  if (anyScheme === 'all' && ways.every((w) => common().some((c) => c.join() === w.scheme.join()))) scheme = 'usual';

  let total = ways.reduce((s, w) => s + w.total, 0n), exact = true, listed = null;
  const nameOf = (colors, way) => standing(colors, n, ways[way].scheme).join('');
  // Two arrangements can share a cube only when they do not contradict each other on some square, and
  // on a 2x2 also as one cube held two ways. Then the cubes are listed and each is counted once.
  const stood = n === 3 && ways.length > 1 ? ways.map((w) => standing(w.colors, 3, w.scheme)) : [];
  if (n === 2 || stood.some((a, i) => late() || stood.some((b, j) => j > i && agree(a, b)))) {
    exact = false;
    if (total <= BigInt(LIST_MOST)) {
      listed = new Map();
      for (let w = 0; listed && w < ways.length; w++) for (let k = 0n; k < ways[w].total; k++) {
        if (k % 64n === 0n && late()) { listed = null; break; }
        const colors = nth(ways[w], k), key = nameOf(colors, w);
        if (!listed.has(key)) listed.set(key, { colors, way: w });
      }
      if (listed) { exact = true; total = BigInt(listed.size); }
    }
  }
  const odds = Array.from({ length: 6 * n * n }, () => new Map()), from = performance.now();
  if (listed) for (const { colors } of listed.values()) colors.forEach((c, i) => odds[i].set(c, (odds[i].get(c) || 0) + 1));
  else for (const way of ways) { if (ways.length > 1 && late()) return fail('time'); addOdds(way, odds); }
  const drawing = performance.now() - from; // choosing the squares below takes about as long
  const sum = listed ? listed.size : Number(ways.reduce((s, w) => s + w.total, 0n));
  const share = odds.map((m) => Object.fromEntries([...m].sort((a, b) => b[1] - a[1]).map(([c, v]) => [c, v / sum])));
  const certain = odds.flatMap((m, i) => (m.size === 1 && ways.some((w) => w.colors[i] == null) ? [[i, [...m.keys()][0]]] : []));

  const N = Number(total), offers = [], cells = tables(n);
  const weight = (c) => c.colors.reduce((t, x, i) => t + (share[i][x] || 0), 0), byWeight = (a, b) => weight(b) - weight(a);
  const likelySquares = (way, home) => bestWay(way, (k, i, opt) => (home && opt.p === i && !opt.o ? home : 0)
    + (k ? cells.edges : cells.corners)[i].reduce((s, at, j) => s + (share[at][opt.c[j]] || 0), 0));
  const offer = (found, rest) => { found.sort(byWeight); offers.push({ ties: found.length, ...found[0], also: found.slice(1, most), ...rest }); };
  let searched = null;
  if (total === 1n) {
    const one = listed ? [...listed.values()][0] : { colors: nth(ways[0], 0n), way: 0 };
    offers.push({ ...one, rule: 'only', accidental: 0, ties: 1 });
  } else if (search && n === 2 && listed) {
    const { dist, upTo, stateOf } = near2();
    let few = Infinity, found = [];
    for (const c of listed.values()) {
      const s = ways[c.way].scheme, d = dist[stateOf(c.colors.map((x) => s.indexOf(x)))];
      if (d < few) { few = d; found = []; }
      if (d === few) found.push(c);
    }
    searched = 11;
    offer(found, { rule: 'short', moves: few, accidental: N * upTo[few] / dist.length });
  } else if (search && n === 3) {
    const almost = [];
    ways.forEach((way, w) => {
      const done = Array.from({ length: 54 }, (_, i) => way.scheme[Math.floor(i / 9)]);
      if (N * LAYER / ALL3 < LUCK) for (const squares of rest()) {
        const colors = squares.every((at) => way.colors[at] == null || way.colors[at] === done[at]) && way.colors.slice();
        if (!colors) continue;
        for (const at of squares) colors[at] = done[at];
        const sub = countOne(colors, 3, way.scheme);
        if (sub) almost.push({ ...sub, way: w });
      }
    });
    if (almost.length) {
      // The same cube can be done but for one layer in two ways, so a few are told apart by name.
      const many = almost.reduce((s, a) => s + Number(a.total), 0), found = new Map();
      if (many <= 500) for (const a of almost) for (let k = 0n; k < a.total; k++) { const colors = nth(a, k); found.set(nameOf(colors, a.way), { colors, way: a.way }); }
      else for (const a of almost) found.set(a, { colors: build(a, likelySquares(a).lists), way: a.way });
      offer([...found.values()], { rule: 'solved', accidental: N * LAYER / ALL3, ties: many <= 500 ? found.size : many });
    }
    const drawn = new Map();
    for (const p of patterns) for (let k = 0; k < 24; k++) for (let w = 0; w < ways.length; w++) {
      // Held another way, the pattern's letters are named after the faces its middles then lie on.
      const held = rehold([...p], 3, k), name = Object.fromEntries(FACES.map((_f, i) => [held[i * 9 + 4], ways[w].scheme[i]]));
      const colors = held.map((l) => name[l]);
      if (agree(ways[w].colors, colors)) drawn.set(nameOf(colors, w), { colors, way: w });
    }
    if (drawn.size) offer([...drawn.values()], { rule: 'pattern', accidental: N * 24 * patterns.length / ALL3 });
    // Past the depth where a cube mixed at random would have a fitting one by accident nothing is
    // learned, nor where a find would weigh less than what is already found.
    const beat = Math.min(LUCK, ...offers.map(rank));
    let deep = -1;
    while (deep < Math.min(depth, 9) && N * UP_TO[deep + 1] / ALL3 < beat) deep++;
    if (deep >= 0) {
      const s = shortest(ways, deep, began + ms - drawing);
      searched = s.searched;
      if (s.found.length) offer(s.found, { rule: 'short', moves: s.moves, whole: s.whole, accidental: N * UP_TO[s.moves] / ALL3 });
    }
  }
  offers.sort((a, b) => (b.accidental < LUCK) - (a.accidental < LUCK) || rank(a) - rank(b));
  let likely = offers[0] && offers[0].accidental < LUCK ? offers[0] : null;
  if (!likely) {
    // Only a drawing. Pieces at home make it a better one when there are more than chance would leave (a
    // cube with its first layer done), but not one to name as the answer.
    const draw = (home) => ways.reduce((best, way, w) => { const b = likelySquares(way, home); return !best || b.v > best.v ? { ...b, w } : best; }, null);
    let best = search && n === 3 && !late() ? draw(100) : null;
    if (!best || N * homesUpTo()[Math.floor(best.v / 100)] / ALL3 >= LUCK) best = draw(0);
    likely = { colors: build(ways[best.w], best.lists), way: best.w, rule: 'squares', accidental: null, ties: N };
  }
  const unseen = (way) => ways[way].colors.flatMap((c, i) => (c == null ? [i] : []));
  // Every way holds the first view alike, so the same square can be compared from one to the next.
  const loose = (way) => ways[way].colors.flatMap((c, i) => (c != null && odds[i].size > 1 ? [i] : []));
  const list = [likely, ...(likely.also || [])], have = new Set(list.map((c) => nameOf(c.colors, c.way)));
  const add = (colors, way) => { const key = nameOf(colors, way); if (!have.has(key)) { have.add(key); list.push({ colors, way }); } };
  if (listed) for (const { colors, way } of listed.values()) { if (list.length >= most) break; add(colors, way); }
  else ways.forEach((way, w) => { for (let k = 0n; k < way.total && k <= BigInt(2 * most) && list.length < most; k++) add(nth(way, k), w); });
  const byScheme = new Map();
  for (const w of ways) byScheme.set(w.scheme.join(''), (byScheme.get(w.scheme.join('')) || 0n) + w.total);
  const { also, way, ...shown } = likely, first = list.slice(0, most);
  return {
    ok: true, total, exact, likely: { ...shown, unseen: unseen(way) }, certain, odds: exact ? share : null,
    list: first.map((c) => c.colors), unseen: first.map((c) => unseen(c.way)), loose: first.map((c) => loose(c.way)), layout: first.map((c) => c.way), scheme, schemes: [...byScheme],
    holds: given.map((_, i) => ways[way].holds[used.indexOf(i)] ?? null), ways: ways.length, repeats, repairs: mends, searched,
  };
}

// No cube fits: every square seen is given every other colour in turn. Changes that leave a cube, likeliest
// first: were the cube mixed at random, a change is as likely as the number of cubes it leaves times how
// easily the one colour is read for the other. Two squares read wrong are not put right here.
function repairs(views, n, schemes, weigh, late, apart) {
  const out = [];
  let cut = false;
  views.forEach((v, i) => {
    for (const [face, list] of Object.entries(v.cells)) list.forEach((from, cell) => {
      if (from == null) return;
      for (const to of COLORS) {
        if (to === from || (cut ||= late())) continue;
        const now = list.slice(); now[cell] = to;
        const ways = waysOf(views.map((x, j) => (j === i ? { at: v.at, cells: { ...v.cells, [face]: now } } : x)), n, schemes, late, apart);
        if (!ways) cut = true;
        else if (ways.length) { const total = ways.reduce((s, w) => s + w.total, 0n); out.push({ view: i, face, cell, from, to, total, w: Number(total) * weigh(from, to) }); }
      }
    });
  });
  const sum = out.reduce((s, r) => s + r.w, 0);
  return { cut, list: out.sort((a, b) => b.w - a.w).map(({ w, ...r }) => ({ ...r, share: w / sum })) };
}
