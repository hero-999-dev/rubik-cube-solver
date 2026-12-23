// Whether the pieces bear out how the likeness of the colours sorted the stickers, for colours too much alike
// to be firm by themselves (pale pastels, a cube photographed in poor light). few-kinds.js says how badly each
// sticker fits each kind; here the real cube that needs the least of that is looked for, however the photos
// lie on it, whichever kinds lie across from each other. A doubtful sticker is told by the piece it is on, and
// by the pieces used up elsewhere. The kinds are then taken anew from the stickers they got, and so on. What
// counts in the end is how far off the next best cube is: with that too near nothing is said. Only for two
// photos of opposite corners, which show every square: with fewer squares seen thousands of ways to lay the
// photos fit about as well as the best.

import { FACES } from './cube.js';
import { CORNERS, EDGES, tables } from './validate.js';
import { rehold } from './few.js';

const NEAR = 20;     // ways to lay the photos up to this much worse than the best are looked at
const NEXT = 12;     // and the next best cube up to this much worse than the best one
const APART = 4;     // the next best sorting has to be this much worse
const POOR = 2.4;    // stickers that fit their kinds worse than this, taken together, are not to be told
const STEPS = 14;    // sortings gone into
const TRIED = 60;    // ways to lay the photos gone through, piece by piece, the best first
const memo = new Map();
const keep = (k, make) => { if (!memo.has(k)) memo.set(k, make()); return memo.get(k); };
const ODD = Uint8Array.from({ length: 4096 }, (_, i) => { let c = 0; for (let x = i; x; x &= x - 1) c++; return c & 1; });

// The ways to put six kinds on the faces (in U R F D L B order), and which of them are one cube held differently.
const paintings = () => keep('paintings', () => {
  const all = [], walk = (s) => { if (s.length === 6) all.push(s); else for (let k = 0; k < 6; k++) if (!s.includes(k)) walk([...s, k]); };
  walk([]);
  const turned = Array.from({ length: 24 }, (_, h) => rehold(Array.from({ length: 54 }, (_v, i) => Math.floor(i / 9)), 3, h).filter((_v, i) => i % 9 === 4));
  const firsts = new Map(), out = all.map((kinds) => {
    const name = turned.map((t) => t.map((f) => kinds[f]).join('')).sort()[0];
    if (!firsts.has(name)) firsts.set(name, firsts.size);
    return { kinds, group: firsts.get(name), first: kinds.join('') === name };
  });
  return { all: out, one: out.filter((p) => p.first).sort((a, b) => a.group - b.group) };
});
// What each piece shows on a place, turned either way: { p: piece, o: its turn, k: the kinds }.
const pieces = (kinds, names, mod) => names.flatMap((name, p) => Array.from({ length: mod }, (_, o) => ({ p, o, k: Array.from(name, (_c, j) => kinds[FACES.indexOf(name[(j - o + mod) % mod])]) })));
const setOf = (kinds) => keep('set' + kinds.join(''), () => [pieces(kinds, CORNERS, 3), pieces(kinds, EDGES, 2)]);

// Every place filled with another piece, the turns adding up as they do on a real cube, for the least sum.
// lists: per place its { p, o, s: what it costs, d: whether it differs from the cube compared with (0 or 1) }.
// Returns { ends: the least sum per [parity of the pieces' order * 2 + d], trace }.
function fill(lists, mod) {
  const N = lists.length, S = mod * 4, sums = new Float64Array(S << N).fill(Infinity), from = new Int32Array(S << N), by = new Uint8Array(S << N);
  let level = [0];
  sums[0] = 0;
  for (const list of lists) {
    const next = new Set();
    for (const mask of level) list.forEach(({ p, o, s, d }, x) => {
      if (mask >> p & 1) return;
      const to = mask | (1 << p), odd = ODD[mask >> (p + 1)];
      for (let a = 0; a < S; a++) {
        const v = sums[mask * S + a] + s;
        if (v === Infinity) continue;
        const at = to * S + (((a >> 2) + o) % mod) * 4 + (((a >> 1) & 1) ^ odd) * 2 + (a & 1 | d);
        if (v < sums[at]) { sums[at] = v; from[at] = mask * S + a; by[at] = x; }
      }
      next.add(to);
    });
    level = [...next];
  }
  const end = ((1 << N) - 1) * S;
  return { ends: [...sums.subarray(end, end + 4)], trace: (e) => { const out = []; for (let i = N - 1, at = end + e; i >= 0; at = from[at], i--) out[i] = lists[i][by[at]]; return out; } };
}

// How two photos of opposite corners can lie on a cube, as lists of [square, number of the sticker there]:
// first: the one way the first is held, others: every way the other fits on the three faces left.
function viewsOf(n) {
  const side = 3 * n * n, cells = (from, k) => rehold(Array.from({ length: 2 * side }, (_, i) => (i < side ? from + i : -1)), n, k).flatMap((i, square) => (i < 0 ? [] : [[square, i]]));
  const first = cells(0, 0), taken = new Set(first.map(([square]) => square));
  return { first, others: Array.from({ length: 24 }, (_, k) => cells(side, k)).filter((view) => view.every(([square]) => !taken.has(square))) };
}

// The best cube and the best one that sorts the stickers differently. costs: per sticker and kind, null for a
// sticker that is not to be used; views: see viewsOf. Returns { kind, other: how
// those two sort (other: null when it is far worse) } or null, when there is none or too many come near.
function bestCubes(costs, views, n) {
  const each = n * n, places = tables(n), middle = n === 3 ? 4 : -1, K = costs.length, { all, one } = paintings();
  const cost = costs.map((c) => c || [0, 0, 0, 0, 0, 0]), at = (i, k) => cost[i][k];
  const least = one.map(() => [null, null]);
  // The least any piece costs on a place with these stickers.
  const bound = (group, g, a, b, c) => {
    const table = least[group][g] ||= new Float32Array(g ? K * K : K * K * K).fill(-1), key = g ? a * K + b : (a * K + b) * K + c;
    if (table[key] < 0) {
      let v = Infinity;
      for (const { k } of setOf(one[group].kinds)[g]) v = Math.min(v, at(a, k[0]) + at(b, k[1]) + (g ? 0 : at(c, k[2])));
      table[key] = v;
    }
    return table[key];
  };
  const { first, others } = views;
  let low = Infinity, found = [];
  for (const p of middle < 0 ? one : all) for (const other of others) {
    const cells = new Int16Array(6 * each);
    let sum = 0;
    for (const [square, x] of [...first, ...other]) {
      cells[square] = x;
      if (square % each === middle) sum += at(x, p.kinds[Math.floor(square / each)]);
    }
    let v = sum;
    for (let q = 0; q < 8 && v < low + NEAR; q++) { const [a, b, c] = places.corners[q]; v += bound(p.group, 0, cells[a], cells[b], cells[c]); }
    if (n === 3) for (let q = 0; q < 12 && v < low + NEAR; q++) { const [a, b] = places.edges[q]; v += bound(p.group, 1, cells[a], cells[b], 0); }
    if (v >= low + NEAR) continue;
    low = Math.min(low, v);
    found.push({ cells, p, sum, v });
  }
  found = found.filter((x) => x.v < low + NEAR).sort((a, b) => a.v - b.v);
  // The best cube of one way, and the best that differs from the sorting `than`; room: how much worse than
  // its bound it may be.
  const solve = ({ cells, p, sum, v }, room, than) => {
    const differs = (i, k) => (than && costs[i] && than[i] !== k ? 1 : 0), sets = setOf(p.kinds), spots = n === 3 ? [places.corners, places.edges] : [places.corners], parts = [];
    let moved = 0;
    if (middle >= 0) for (let f = 0; f < 6; f++) moved |= differs(cells[f * each + middle], p.kinds[f]);
    for (const [g, list] of spots.entries()) {
      const lists = list.map((idx) => {
        const o = sets[g].map((x) => ({ p: x.p, o: x.o, k: x.k, s: idx.reduce((s, q, j) => s + at(cells[q], x.k[j]), 0), d: idx.reduce((d, q, j) => d | differs(cells[q], x.k[j]), 0) }));
        const min = Math.min(...o.map((x) => x.s));
        return o.filter((x) => x.s <= min + room);
      });
      parts.push(fill(lists, g ? 2 : 3));
    }
    const out = [null, null];
    for (let q = 0; q < 2; q++) for (let a = 0; a < 2; a++) for (let b = 0; b < (parts[1] ? 2 : 1); b++) {
      const total = sum + parts[0].ends[q * 2 + a] + (parts[1] ? parts[1].ends[q * 2 + b] : 0), d = moved | a | b;
      if (total < (out[d] ? out[d].v : v + room)) out[d] = { v: total, take: () => {
        const kind = costs.map(() => -1), put = (i, k) => { if (costs[i]) kind[i] = k; };
        if (middle >= 0) for (let f = 0; f < 6; f++) put(cells[f * each + middle], p.kinds[f]);
        parts.forEach((part, g) => part.trace(q * 2 + (g ? b : a)).forEach((x, i) => spots[g][i].forEach((sq, j) => put(cells[sq], x.k[j]))));
        return kind;
      } };
    }
    return out;
  };
  let best = null;
  for (const [i, x] of found.entries()) {
    if (x.v >= (best ? best.v : low + NEAR)) break;
    if (i >= TRIED) return null;
    let got = null;
    for (let room = best ? best.v - x.v : 3; !got; room *= 2) {
      const most = Math.min(room, (best ? best.v : low + NEAR) - x.v);
      got = solve(x, most, null)[0];
      if (most < room || best) break;
    }
    if (got && (!best || got.v < best.v)) best = got;
  }
  // What is as far off as this is not looked at, so that nothing could be said of it.
  if (!best || best.v + NEXT > low + NEAR) return null;
  const kind = best.take();
  let other = null;
  for (const [i, x] of found.entries()) {
    const top = other ? other.v : best.v + NEXT;
    if (x.v >= top) break;
    if (i >= TRIED) return null;
    const got = solve(x, top - x.v, kind)[1];
    if (got && got.v < top) other = got;
  }
  return { kind, other: other && other.take() };
}

// Two photos of opposite corners, their sorting checked by the pieces. sorted: what sortKinds (few-kinds.js) gave for
// their six faces, those of the first photo first. Returns the same without its doubts when the cube that fits the
// colours best sorts the stickers as their likeness did, fits well and has no other near it; else null (also for
// a face there twice, whose sorting has no refit).
export function fitKinds(n, sorted) {
  if (!sorted.refit) return null;
  const views = viewsOf(n), known = new Map(), queue = [...sorted.tries];
  const nameOf = (kind) => { const order = [...new Set(kind.filter((k) => k >= 0))]; return kind.map((k) => (k < 0 ? '-' : order.indexOf(k))).join(''); };
  const begun = new Set(queue.map((t) => nameOf(t.kind)));
  for (let step = 0; step < queue.length; step++) {
    if (step >= STEPS) return null;
    const model = sorted.refit(queue[step].kind, queue[step].light), got = bestCubes(model.costs, views, n);
    if (!got) continue;
    for (const kind of [got.kind, got.other]) {
      const name = kind && nameOf(kind);
      if (!kind || known.has(name)) continue;
      known.set(name, sorted.refit(kind, model.light));
      if (!begun.has(name)) { begun.add(name); queue.push({ kind, light: model.light }); }
    }
    // Two of them this close after a few rounds: nothing is going to tell them apart.
    if (step >= 2) { const [a, b] = [...known.values()].map((x) => x.score).sort((x, y) => x - y); if (b < a + APART / 2) return null; }
  }
  const list = [...known.values()].sort((a, b) => a.score - b.score), best = list[0], shown = best ? best.kind.filter((k) => k >= 0).length : 0;
  if (!best || best.score > POOR * shown || (list[1] && list[1].score < best.score + APART)) return null;
  if (nameOf(best.kind) !== nameOf(sorted.kind)) return null;
  return { ...sorted, doubt: sorted.kind.map((k) => (k < 0 ? 1 : 0)) };
}
