// A short search before the big solvers. It finds the way back of a light mix the app did not see
// being made (a cube read from photos or painted), where the solvers that go piece by piece give
// hundreds of moves. The search goes from both ends: a table of every position a few turns away from
// solved (made once per puzzle and kept), and turns tried from the puzzle as it stands, fewest first,
// until one of them lands in the table. So a way of twice the table's depth is found as fast as a
// plain search would find half of it. A wide turn (Rw, 3Rw) counts as one turn, as on the toy.
//
// Three ways to look at a puzzle, each giving a state (a small typed array), the moves on it and the
// state it has to reach:
//   colours  - a cube whose faces must be one colour each (n×n, mirror, void): the colour on each
//              sticker place, the colours named after the face that holds the most of them.
//   turns    - a cube whose every piece shows which way it stands (a shape, the super cube): the turn
//              of each piece, as one of 24; solved when all stand the same way (but for a turn that does not show).
//   twisty   - a puzzle of core/twisty.js: the turn of each piece, as there; solved when all coloured
//              pieces stand as one turn of the whole puzzle would put them.

import { SHAPES, blindCentres } from './shapes.js';
import { FACES, NORMALS, QUARTER, IDENTITY, mul, rot, faceCell, parseMove, invertMove, Cube } from './cube.js';
import { Twisty, triesAll } from './twisty.js';
import { undoMove } from './rewind.js';

// The table stops growing before a step that would try more than this many turns.
const TABLE_WORK = 600000;
const TABLE_MS = 1500;
// At most this many targets are searched (whole turns of a puzzle with no fixed piece).
const WAYS = 6;

const cache = new Map();
const keep = (id, make) => { if (!cache.has(id)) cache.set(id, make()); return cache.get(id); };
const TABLES = 6;
const table = (id, make) => {
  id = 'table|' + id;
  const t = keep(id, make);
  cache.delete(id); cache.set(id, t);
  const old = [...cache.keys()].filter((k) => k.startsWith('table|'));
  for (const k of old.slice(0, Math.max(0, old.length - TABLES))) cache.delete(k);
  return t;
};

// Random numbers that are the same each run, for the keys of states (Zobrist hashing).
function zobrist(size) {
  let x = 0x2545f491;
  const z = new Int32Array(size * 2);
  for (let i = 0; i < z.length; i++) { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; z[i] = x; }
  return z;
}
// A key of 53 bits from the values of a state; values < V, a value below 0 is left out. Two states
// that share a key are still told apart: every way found is tried on a copy of the puzzle first.
// value, if given, is what counts of value v at place i: value[i * V + v].
function keyMaker(N, V, value = null) {
  const z = zobrist(N * V);
  const parts = (s, h) => {
    let a = 0, b = 0;
    for (let i = 0; i < N; i++) {
      const v = value ? value[i * V + s[i]] : s[i];
      if (v < 0) continue;
      const o = (i * V + v) * 2;
      a ^= z[o]; b ^= z[o + 1];
    }
    h[0] = a; h[1] = b;
    return h;
  };
  const h0 = new Int32Array(2);
  const key = (s) => { parts(s, h0); return joinKey(h0); };
  // For a search that changes a state in place: the two halves, kept up to date by the turns.
  key.parts = parts; key.z = z; key.V = V;
  return key;
}
const joinKey = (h) => (h[0] >>> 0) * 2097152 + (h[1] >>> 11);

// Keys to entries (>= 0; -1 when absent), in two typed arrays with open places: several times faster
// than a Map of numbers this large, which the search asks millions of times a second, and smaller.
// A key is kept plus one, so 0 marks an empty place; its low bits (random, from the Zobrist halves)
// say where it goes.
class KeyMap {
  constructor(bits = 10) { this.size = 0; this.make(bits); }
  make(bits) { this.mask = (1 << bits) - 1; this.keys = new Float64Array(1 << bits); this.vals = new Int32Array(1 << bits); }
  get(k) {
    const K = this.keys, m = this.mask, x = k + 1;
    for (let i = (k >>> 0) & m; ; i = (i + 1) & m) {
      const y = K[i];
      if (y === x) return this.vals[i];
      if (y === 0) return -1;
    }
  }
  // Sets k to e; false when k was there already (its entry left as it was).
  add(k, e) {
    if (this.size * 2 >= this.keys.length) {
      const { keys, vals } = this;
      this.make(Math.log2(keys.length) + 1);
      for (let j = 0; j < keys.length; j++) if (keys[j] !== 0) this.put(keys[j], vals[j]);
    }
    if (!this.put(k + 1, e)) return false;
    this.size++;
    return true;
  }
  put(x, e) {
    const K = this.keys, m = this.mask;
    let i = (x - 1 >>> 0) & m;
    for (; K[i] !== 0; i = (i + 1) & m) if (K[i] === x) return false;
    K[i] = x; this.vals[i] = e;
    return true;
  }
  // A key taken back keeps its place but reads as absent.
  drop(k) {
    const K = this.keys, m = this.mask, x = k + 1;
    for (let i = (k >>> 0) & m; K[i] !== 0; i = (i + 1) & m) if (K[i] === x) { this.vals[i] = -1; return; }
  }
  clear() { this.keys.fill(0); this.size = 0; }
}

// ---- cubes ----

// The 24 turns of a cube, as matrices, a key for each and their products.
const rotations = () => keep('rotations', () => {
  const keyOf = (m) => m.join(',');
  const list = [IDENTITY], at = new Map([[keyOf(IDENTITY), 0]]);
  for (let i = 0; i < list.length; i++)
    for (const q of QUARTER) {
      const m = mul(q, list[i]);
      if (!at.has(keyOf(m))) { at.set(keyOf(m), list.length); list.push(m); }
    }
  return { list, index: (m) => at.get(keyOf(m)), times: list.map((a) => list.map((b) => at.get(keyOf(mul(a, b))))) };
});

// Every turn of an n×n×n as the app writes it: each single layer (named from the side it is nearer
// to; the middle of a 3x3 is M, E or S) and the wide turns of 2 to n/2 layers from each side.
// id orders the turns of one axis: they do not interfere, so they are tried in one order only.
function cubeMoves(n) {
  return keep('moves|' + n, () => {
    const out = [];
    [['R', 'L', 'M'], ['U', 'D', 'E'], ['F', 'B', 'S']].forEach(([plus, minus, slice], axis) => {
      const bases = [];
      for (let d = 1; d <= n; d++) {
        if (n === 3 && d === 2) bases.push(slice);
        else if (d <= n + 1 - d) bases.push((d > 1 ? d : '') + plus);
        else { const e = n + 1 - d; bases.push((e > 1 ? e : '') + minus); }
      }
      for (let k = 2; k <= Math.floor(n / 2); k++) for (const face of [plus, minus]) bases.push((k > 2 ? k : '') + face + 'w');
      bases.forEach((base, id) => {
        for (const suf of ['', '2', "'"]) out.push({ text: base + suf, axis, id, parsed: parseMove(base + suf, n) });
      });
    });
    const at = new Map(out.map((m, i) => [m.text, i]));
    for (const m of out) m.back = at.get(invertMove(m.text));
    return out;
  });
}
const sameAxis = (a, b) => a.axis === b.axis && b.id <= a.id;
// The beam keeps only some positions, so B then A is not always met as A then B: there only a second
// turn of the same layers is left out.
const sameLayers = (a, b) => a.axis === b.axis && a.id === b.id;

function turnOf(parsed) {
  let r = IDENTITY;
  for (let i = 0; i < parsed.turns; i++) r = mul(QUARTER[parsed.axis], r);
  return r;
}

// Sticker places of an n×n×n: index of a place from its position and face, and the reverse.
const places = (n) => keep('places|' + n, () => {
  const at = new Map(), list = [];
  for (const f of FACES)
    for (let r = 0; r < n; r++)
      for (let c = 0; c < n; c++) { const p = faceCell(f, r, c, n); at.set(p.join(',') + f, list.length); list.push([p, NORMALS[f]]); }
  const faceOf = (v) => FACES.find((f) => NORMALS[f].every((x, i) => x === v[i]));
  return { list, index: (p, v) => at.get(p.join(',') + faceOf(v)) };
});

// ---- the frame of one corner ----
//
// A cube has no fixed front: every turn can also be made as the turn of the layers it leaves
// (R as Lw with the whole cube turned), the same count. So the search holds one corner piece still
// (at x, y, z = -k: the D, L and B layers never turn), and every cube state has one way to be
// solved instead of 24. Its turns are each single layer but that corner's and the wide turns from
// the other side of 2 to n-1 layers. A way found is written back as the app's turns.

const T = (m) => [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]];
const power = (axis, q) => { let r = IDENTITY; for (let i = 0; i < q; i++) r = mul(QUARTER[axis], r); return r; };
const quarters = (axis, m) => [0, 1, 2, 3].find((q) => power(axis, q).every((x, i) => x === m[i]));

// The app's own turns (cubeMoves) by axis, layers and quarter turns; and a name for any other block.
const named = (n) => keep('named|' + n, () => {
  const at = new Map();
  for (const m of cubeMoves(n)) at.set(m.parsed.axis + '|' + [...m.parsed.layers].sort((a, b) => a - b) + '|' + m.parsed.turns, m.text);
  return at;
});
function blockText(n, axis, layers, q) {
  const own = named(n).get(axis + '|' + [...layers].sort((a, b) => a - b) + '|' + q);
  if (own) return own;
  const k = n - 1, [plus, minus] = [['R', 'L'], ['U', 'D'], ['F', 'B']][axis];
  const face = layers.includes(k) ? plus : layers.includes(-k) ? minus : null;
  if (!face) return null;
  const j = layers.length, base = (j > 2 ? j : '') + face + (j > 1 ? 'w' : '');
  for (const suf of ['', '2', "'"]) {
    const p = parseMove(base + suf, n);
    if (p.turns === q && p.layers.length === j) return base + suf;
  }
  return null;
}

const frameMoves = (n) => keep('frame-moves|' + n, () => {
  const k = n - 1, out = [];
  for (let axis = 0; axis < 3; axis++) {
    const blocks = [];
    for (let c = -k + 2; c <= k; c += 2) blocks.push([c]);
    for (let j = 2; j < n; j++) { const b = []; for (let i = 0; i < j; i++) b.push(k - 2 * i); blocks.push(b); }
    blocks.forEach((layers, id) => {
      for (const q of [1, 2, 3]) out.push({ text: axis + '|' + layers + '|' + q, axis, id, parsed: { axis, layers, turns: q } });
    });
  }
  const at = new Map(out.map((m, i) => [m.text, i]));
  for (const m of out) m.back = at.get(m.axis + '|' + m.parsed.layers + '|' + (4 - m.parsed.turns));
  return out;
});

// Frame turns back to the app's turns, for a cube whose frame is r (r turns the cube as it stands
// into the frame). A turn that is no turn of the app (Rw of a 3x3, 4Rw of a 5x5) is made as the
// turn of the other layers, and the turns after it follow the cube's new way of standing.
function fromFrame(n, r, way) {
  const k = n - 1, out = [];
  let t = T(r);
  for (const text of way) {
    const [a, ls, q] = text.split('|'), axis = +a;
    const v = rot(t, [0, 1, 2].map((i) => (i === axis ? 1 : 0)));
    const b = v.findIndex((x) => x !== 0), s = v[b];
    const layers = ls.split(',').map((c) => s * c);
    const m = mul(mul(t, power(axis, +q)), T(t));
    const turn = quarters(b, m);
    let text2 = named(n).get(b + '|' + [...layers].sort((x, y) => x - y) + '|' + turn);
    if (!text2) {
      const rest = [];
      for (let c = -k; c <= k; c += 2) if (!layers.includes(c)) rest.push(c);
      text2 = named(n).get(b + '|' + rest.sort((x, y) => x - y) + '|' + ((4 - turn) % 4));
      if (!text2) text2 = blockText(n, b, layers, turn);
      else t = mul(T(m), t);
    }
    if (!text2) return null;
    out.push(text2);
  }
  return out;
}

// The turn r that brings a piece at position p, standing as m, home to the frame corner; for a
// cube read by colours, the three turns that do are told apart by where its first colour points.
const toCorner = (k, p, first) => rotations().list.filter((r) => rot(r, p).every((x) => x === -k)).find(first);

// ---- the corners: a lower bound ----
//
// In the frame the seven other corners move as on a 2x2 of any size: a turn moves them as the turn
// of the outer layer of its side does (R, Rw and 3Rw alike) or not at all. So the turns the corners
// need, counted on a 2x2, is never more than the turns the cube needs: a search that has fewer turns
// left than that stops there. The table holds that count for every corner position (3,674,160, one
// byte each), made once per run in a few tenths of a second.
//
// A corner position: which piece is in each of the seven places, and for each place which axis the
// sticker of its piece that is on U or D at home points along (0, 1, 2) - that axis follows the turn
// alone, whatever the place.
const corners = () => keep('corners', () => {
  const { list, index, times } = rotations();
  const slots = [];
  for (const x of [1, -1]) for (const y of [1, -1]) for (const z of [1, -1]) if (x + y + z > -3) slots.push([x, y, z]);
  const slotOf = (p) => slots.findIndex((q) => q.every((c, i) => c === Math.sign(p[i])));
  const axisOf = (v) => v.findIndex((c) => c !== 0);
  // Permutations of 7 as numbers 0..5039, and back.
  const fact = [720, 120, 24, 6, 2, 1, 1];
  const rank = (p) => {
    let r = 0, used = 0;
    for (let i = 0; i < 7; i++) {
      let less = 0;
      for (let j = 0; j < p[i]; j++) if (!(used & (1 << j))) less++;
      r += less * fact[i]; used |= 1 << p[i];
    }
    return r;
  };
  const unrank = (r) => {
    const p = [], left = [0, 1, 2, 3, 4, 5, 6];
    for (let i = 0; i < 7; i++) { const q = Math.floor(r / fact[i]); r %= fact[i]; p.push(left.splice(q, 1)[0]); }
    return p;
  };
  // The nine outer-layer turns: where each place goes, and what each axis becomes.
  const acts = [];
  for (let a = 0; a < 3; a++) for (let q = 1; q <= 3; q++) {
    const g = power(a, q);
    const to = slots.map((p) => (p[a] === 1 ? slotOf(rot(g, p)) : slotOf(p)));
    const axis = [0, 1, 2].map((l) => axisOf(rot(g, [0, 1, 2].map((i) => (i === l ? 1 : 0)))));
    acts.push({ a, to, axis });
  }
  const permMove = new Uint16Array(5040 * 9), labelMove = new Uint16Array(2187 * 9);
  for (let r = 0; r < 5040; r++) {
    const p = unrank(r);
    acts.forEach((m, j) => { const q = []; for (let s = 0; s < 7; s++) q[m.to[s]] = p[s]; permMove[r * 9 + j] = rank(q); });
  }
  for (let c = 0; c < 2187; c++) {
    acts.forEach((m, j) => {
      let d = 0;
      for (let s = 0, x = c; s < 7; s++, x = Math.floor(x / 3)) {
        const l = x % 3, at = slots[s][m.a] === 1 ? m.axis[l] : l;
        d += at * 3 ** m.to[s];
      }
      labelMove[c * 9 + j] = d;
    });
  }
  // Only a third of the axes can be met (729): they are counted 0..728 (lab), the rest -1.
  let home = 0;
  for (let s = 0; s < 7; s++) home += 3 ** s;
  const lab = new Int16Array(2187).fill(-1), labs = [home];
  lab[home] = 0;
  for (let i = 0; i < labs.length; i++) for (let j = 0; j < 9; j++) {
    const c = labelMove[labs[i] * 9 + j];
    if (lab[c] < 0) { lab[c] = labs.length; labs.push(c); }
  }
  const L = labs.length, axMove = new Uint16Array(L * 9);
  for (let i = 0; i < L; i++) for (let j = 0; j < 9; j++) axMove[i * 9 + j] = lab[labelMove[labs[i] * 9 + j]];
  // Every position and its count of turns, step by step from solved (piece s in place s, y up).
  // Each step reads the whole table in order for the positions of the step before (no list of them).
  // Once those outnumber the positions not met yet, each of these looks for one of them among its
  // neighbours instead (the nine turns hold their own way back), and stops at the first.
  const dist = new Uint8Array(5040 * L).fill(255);
  dist[rank([0, 1, 2, 3, 4, 5, 6]) * L] = 0;
  for (let d = 0, now = 1, left = 5040 * L - 1; now && left; d++) {
    const up = now > left;
    now = 0;
    for (let r = 0, x = 0; r < 5040; r++) for (let c = 0; c < L; c++, x++) {
      if (up) {
        if (dist[x] !== 255) continue;
        for (let j = 0; j < 9; j++) if (dist[permMove[r * 9 + j] * L + axMove[c * 9 + j]] === d) { dist[x] = d + 1; now++; break; }
        continue;
      }
      if (dist[x] !== d) continue;
      for (let j = 0; j < 9; j++) {
        const y = permMove[r * 9 + j] * L + axMove[c * 9 + j];
        if (dist[y] === 255) { dist[y] = d + 1; now++; }
      }
    }
    left -= now;
  }
  // A piece home at p (signs) standing as rotation o: its place and axis, as place * 3 + axis.
  const pieceAt = (p, o) => slotOf(rot(list[o], p)) * 3 + axisOf(rot(list[o], [0, p[1], 0]));
  // Count from pieces and places: at[s] = piece, ax[s] = axis, for the seven places.
  const count = (at, ax) => {
    let r = 0, used = 0, c = 0;
    for (let i = 0; i < 7; i++) {
      const x = at[i];
      if (x < 0 || used & (1 << x)) return 0;
      let less = 0;
      for (let j = 0; j < x; j++) if (!(used & (1 << j))) less++;
      r += less * fact[i]; used |= 1 << x;
      c += ax[i] * 3 ** i;
    }
    return lab[c] < 0 ? 255 : dist[r * L + lab[c]];
  };
  return { slots, slotOf, pieceAt, count, index, list };
});

// The corners' lower bound for a cube read by colours: the colours on the three places of each corner
// tell the piece there and its axis. Colours that no piece shows (a cube painted wrong) give 0.
function cornerLow(n, index) {
  const C = corners(), k = n - 1;
  const { of, places: at3 } = keep('corner-colours|' + n, () => {
    const at3 = new Int32Array(21), of = new Int16Array(7 * 216).fill(-1);
    const unit = (a, sg) => [0, 1, 2].map((i) => (i === a ? sg : 0));
    const colour = (v) => FACES.indexOf(faceOf(v));
    C.slots.forEach((q, s) => { for (let a = 0; a < 3; a++) at3[s * 3 + a] = index(q.map((x) => x * k), unit(a, q[a])); });
    C.slots.forEach((home, j) => {
      for (let o = 0; o < 24; o++) {
        const e = C.pieceAt(home, o), s = (e / 3) | 0, c = [0, 0, 0];
        for (let a = 0; a < 3; a++) {
          const v = unit(a, home[a]), w = rot(C.list[o], v);
          c[w.findIndex((x) => x !== 0)] = colour(v);
        }
        of[s * 216 + c[0] * 36 + c[1] * 6 + c[2]] = j * 3 + (e % 3);
      }
    });
    return { of, places: at3 };
  });
  // src, if given, is where each place takes its colour from: the count after a turn not yet made.
  const at = new Int8Array(7), ax = new Int8Array(7);
  return (st, src = null) => {
    for (let s = 0; s < 7; s++) {
      const p = s * 3, a = st[src ? src[at3[p]] : at3[p]], b = st[src ? src[at3[p + 1]] : at3[p + 1]], c = st[src ? src[at3[p + 2]] : at3[p + 2]];
      if (a > 5 || b > 5 || c > 5) return 0;
      const e = of[s * 216 + a * 36 + b * 6 + c];
      if (e < 0) return 0;
      at[s] = (e / 3) | 0; ax[s] = e % 3;
    }
    return C.count(at, ax);
  };
}

function colourView(puzzle) {
  const { n, kind } = puzzle;
  const k = n - 1;
  const { list, index } = places(n);
  // Each turn moves the stickers of its layers: from[j] goes to to[j].
  const moves = keep('colour-moves|' + n, () => frameMoves(n).map((m, at) => {
    const r = turnOf(m.parsed), from = [], to = [];
    list.forEach(([p, v], j) => {
      if (!m.parsed.layers.includes(p[m.parsed.axis])) return;
      from.push(j); to.push(index(rot(r, p), rot(r, v)));
    });
    return { ...m, index: at, from: Int32Array.from(from), to: Int32Array.from(to) };
  }));
  // The puzzle's colours; a void cube's centres are not seen, so they hold a colour of their own.
  const key = kind === 'mirror' ? 'face' : 'color';
  const corners = puzzle.cubies.filter((c) => c.stickers.length === 3);
  const together = new Map();
  for (const c of corners) for (const s of c.stickers) for (const u of c.stickers) {
    if (!together.has(s[key])) together.set(s[key], new Set());
    together.get(s[key]).add(u[key]);
  }
  const colours = [...together.keys()];
  if (colours.length !== 6) return null;
  const opposite = (c) => { const o = colours.filter((d) => !together.get(c).has(d)); return o.length === 1 ? o[0] : null; };
  // The frame corner is the one with the colours of the first corner; its first colour points down.
  const ref = corners[0], refColours = ref.stickers.map((s) => s[key]).sort();
  const piece = corners.find((c) => c.stickers.map((s) => s[key]).sort().join() === refColours.join());
  const firstSticker = piece.stickers.find((s) => s[key] === refColours[0]);
  const r = toCorner(k, rot(piece.m, piece.home), (q) => rot(q, rot(piece.m, firstSticker.normal))[1] === -1);
  if (!r) return null;
  // Colours named by the faces the frame corner shows them on, and the opposite ones.
  const name = new Map();
  for (const s of piece.stickers) {
    const f = FACES.indexOf(faceOf(rot(r, rot(piece.m, s.normal))));
    name.set(s[key], f);
    name.set(opposite(s[key]), FACES.indexOf(faceOf(rot(r, rot(piece.m, s.normal)).map((x) => -x))));
  }
  if (name.size !== 6 || name.has(null)) return null;
  const start = new Uint8Array(list.length);
  for (const c of puzzle.cubies) {
    const p = rot(r, rot(c.m, c.home));
    for (const s of c.stickers) start[index(p, rot(r, rot(c.m, s.normal)))] = kind === 'void' && c.stickers.length === 1 ? 6 : name.get(s[key]);
  }
  const target = new Uint8Array(list.length);
  for (let j = 0; j < list.length; j++) target[j] = Math.floor(j / (n * n));
  if (kind === 'void') for (let f = 0; f < 6; f++) target[f * n * n + 4] = 6;
  const colourKey = keep('colour-key|' + n, () => keyMaker(list.length, 8)), moved = new Uint8Array(list.length);
  const colourScore = keep('colour-score|' + n, () => sameNeighbours(n));
  // For each turn: where each sticker place gets its colour from, and the neighbour pairs it changes.
  const looks = keep('colour-looks|' + n, () => moves.map((m) => {
    const src = Int32Array.from({ length: list.length }, (_, i) => i), hit = new Uint8Array(list.length);
    for (let j = 0; j < m.to.length; j++) { src[m.to[j]] = m.from[j]; hit[m.to[j]] = 1; }
    // A pair inside the turned layers moves as a whole to another pair inside them: what such pairs
    // count is the same before and after, so only the pairs across the edge of the layers are read.
    const pairs = [];
    for (let p = 0; p < colourScore.a.length; p++) if (hit[colourScore.a[p]] !== hit[colourScore.b[p]]) pairs.push(p);
    return { src, pairs: Int32Array.from(pairs) };
  }));
  const lookOf = (m) => looks[m.index];
  const low = cornerLow(n, index);
  return {
    ways: [{ start, target, id: 'colour|' + n + '|' + kind }], moves, same: sameAxis, beamSame: sameLayers,
    apply: (s, out, m) => { out.set(s); for (let j = 0; j < m.from.length; j++) out[m.to[j]] = s[m.from[j]]; return true; },
    // The same in place, only the stickers the turn moves, and the key's halves h with them.
    turn: (s, m, h) => {
      const { from, to } = m, z = colourKey.z, held = moved;
      for (let j = 0; j < from.length; j++) held[j] = s[from[j]];
      let a = h[0], b = h[1];
      for (let j = 0; j < to.length; j++) {
        const t = to[j], was = (t * 8 + s[t]) * 2, now = (t * 8 + held[j]) * 2;
        a ^= z[was] ^ z[now]; b ^= z[was + 1] ^ z[now + 1];
        s[t] = held[j];
      }
      h[0] = a; h[1] = b;
    },
    // A turn looked at without making it: the key's halves after it (into out).
    look: (s, m, h, out) => {
      const { from, to } = m, z = colourKey.z;
      let a = h[0], b = h[1];
      for (let j = 0; j < to.length; j++) {
        const t = to[j], was = (t * 8 + s[t]) * 2, now = (t * 8 + s[from[j]]) * 2;
        a ^= z[was] ^ z[now]; b ^= z[was + 1] ^ z[now + 1];
      }
      out[0] = a; out[1] = b;
    },
    // The change of score a turn makes (its key is looked at apart: see beamPeek).
    gain: (s, m) => {
      const { src, pairs } = lookOf(m), A = colourScore.a, B = colourScore.b;
      let d = 0;
      for (let j = 0; j < pairs.length; j++) {
        const p = pairs[j];
        d += (s[src[A[p]]] === s[src[B[p]]]) - (s[A[p]] === s[B[p]]);
      }
      return d;
    },
    key: colourKey,
    score: colourScore,
    low,
    lowAfter: (s, m) => low(s, lookOf(m).src),
    // In the beam a corner turn still needed weighs as two pairs (measured: 2 better than 0, 4 or 8).
    lowCost: 2,
    out: (way) => fromFrame(n, r, way),
  };
}
const faceOf = (v) => FACES.find((f) => NORMALS[f].every((x, i) => x === v[i]));

function turnView(puzzle) {
  const { n } = puzzle;
  const k = n - 1;
  const { list, index, times } = rotations();
  const homes = puzzle.cubies.map((c) => c.home), N = homes.length;
  // A centre whose turn in place does not show: of the turns that bring it to one place only the first is used.
  const blind = blindCentres(puzzle.kind), own = blind.size ? puzzle.kind : '';
  const seen = (i, o) => (blind.has(homes[i].join()) ? list.findIndex((m) => rot(m, homes[i]).every((v, j) => v === rot(list[o], homes[i])[j])) : o);
  const moves = keep('turn-moves|' + n + '|' + own, () => frameMoves(n).map((m) => {
    const g = index(turnOf(m.parsed)), next = new Uint8Array(N * 24);
    for (let i = 0; i < N; i++)
      for (let o = 0; o < 24; o++) next[i * 24 + o] = m.parsed.layers.includes(rot(list[o], homes[i])[m.parsed.axis]) ? seen(i, times[g][o]) : o;
    return { ...m, next };
  }));
  // The frame corner is the piece at home there; turned home, it stands as it did solved.
  const piece = puzzle.cubies.findIndex((c) => c.home.every((x) => x === -k));
  if (piece < 0) return null;
  const r = T(puzzle.cubies[piece].m), g = index(r);
  const start = Uint8Array.from(puzzle.cubies, (c, i) => seen(i, times[g][index(c.m)]));
  const turnKey = keep('turn-key|' + n, () => keyMaker(N, 24)), turnScore = together(24), after = new Uint8Array(N);
  // The corners for the lower bound: each corner piece but the frame's, and its place and axis by turn.
  const C = corners(), cornerAt = [];
  puzzle.cubies.forEach((c, i) => {
    if (!c.home.every((x) => Math.abs(x) === k) || c.home.every((x) => x === -k)) return;
    const p = c.home.map(Math.sign);
    cornerAt.push({ i, j: C.slotOf(p), of: Uint8Array.from({ length: 24 }, (_, o) => C.pieceAt(p, o)) });
  });
  const at = new Int8Array(7), ax = new Int8Array(7);
  const lowBy = (s, next) => {
    at.fill(-1);
    for (const { i, j, of } of cornerAt) { const e = of[next ? next[i * 24 + s[i]] : s[i]]; at[(e / 3) | 0] = j; ax[(e / 3) | 0] = e % 3; }
    return C.count(at, ax);
  };
  const low = cornerAt.length === 7 ? (s) => lowBy(s, null) : null;
  const shape = SHAPES[puzzle.kind];
  return {
    // The centres of a big mirror cube may stand in each other's places (Cube.isSolved), and only the
    // puzzle with each in its own is aimed at: a way found is not known to be the shortest.
    partial: n > 3 && !!shape && !!shape.metal && !shape.exact,
    ways: [{ start, target: new Uint8Array(N), id: 'turn|' + n + '|' + own }], moves, same: sameAxis, beamSame: sameLayers,
    apply: (s, out, m) => { for (let i = 0; i < N; i++) out[i] = m.next[i * 24 + s[i]]; return true; },
    key: turnKey,
    score: turnScore,
    low,
    lowAfter: low && ((s, m) => lowBy(s, m.next)),
    // The score here is a sum of squares, larger: a corner turn still needed weighs 16 (8 to 64 tried).
    lowCost: 16,
    // A turn made in place, the key's halves h with it; and looked at without making it.
    turn: (s, m, h) => {
      const z = turnKey.z, next = m.next;
      let a = h[0], b = h[1];
      for (let i = 0; i < N; i++) {
        const o = s[i], now = next[i * 24 + o];
        if (now === o) continue;
        const was = (i * 24 + o) * 2, to = (i * 24 + now) * 2;
        a ^= z[was] ^ z[to]; b ^= z[was + 1] ^ z[to + 1];
        s[i] = now;
      }
      h[0] = a; h[1] = b;
    },
    look: (s, m, h, out) => {
      const z = turnKey.z, next = m.next;
      let a = h[0], b = h[1];
      for (let i = 0; i < N; i++) {
        const o = s[i], now = next[i * 24 + o];
        if (now === o) continue;
        const was = (i * 24 + o) * 2, to = (i * 24 + now) * 2;
        a ^= z[was] ^ z[to]; b ^= z[was + 1] ^ z[to + 1];
      }
      out[0] = a; out[1] = b;
    },
    // A turn looked at without making it: the key's halves after it and the change of score.
    peek: (s, m, h, out) => {
      const z = turnKey.z;
      let a = h[0], b = h[1];
      for (let i = 0; i < N; i++) {
        const now = m.next[i * 24 + s[i]];
        after[i] = now;
        if (now === s[i]) continue;
        const was = (i * 24 + s[i]) * 2, to = (i * 24 + now) * 2;
        a ^= z[was] ^ z[to]; b ^= z[was + 1] ^ z[to + 1];
      }
      out[0] = a; out[1] = b;
      return turnScore(after) - turnScore(s);
    },
    out: (way) => fromFrame(n, r, way),
  };
}

// ---- twisty puzzles ----

const place = (m, v) => [0, 3, 6].map((o) => m[o] * v[0] + m[o + 1] * v[1] + m[o + 2] * v[2]);
const near = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) < 1e-6;

function twistyView(puzzle) {
  if (puzzle.def.rounds) return null; // a Super Square-1 has 20736 moves where it stands: too many to try
  const { turns, mul: times, group, pieces } = puzzle.built;
  const N = puzzle.cubies.length, G = group.length, square1 = !!puzzle.def.square1;
  const moves = keep('twisty-moves|' + puzzle.kind, () => {
    const texts = [];
    if (square1) {
      for (const x of [0, ...turns.U.steps]) for (const y of [0, ...turns.D.steps]) if (x || y) texts.push(`(${x},${y})`);
      texts.push('/');
    } else for (const [key, t] of Object.entries(turns)) for (const step of t.steps) texts.push(puzzle.moveText(key, step));
    const out = texts.map((text) => {
      const parsed = puzzle.parse(text);
      const parts = (parsed.parts || [parsed]).map((p) => {
        const t = turns[p.turn], next = new Uint16Array(N * G);
        for (let i = 0; i < N; i++) for (let r = 0; r < G; r++) next[i * G + r] = t.hit[i][r] ? times[p.g][r] : r;
        return { next, split: t.split || null };
      });
      // Turns of one face (on a Square-1: of the layers, or the slash) are not made twice running.
      return { text: parsed.text, group: square1 ? (text === '/' ? '/' : 'UD') : parsed.turn, parts };
    });
    const at = new Map(out.map((m, i) => [m.text, i]));
    for (const m of out) m.back = at.get(puzzle.parse(undoMove(puzzle, puzzle.parse(m.text))[0]).text);
    // Two faces whose layers never hold the same piece (opposite faces of a Megaminx or an FTO) turn
    // the same in either order: such turns are tried in one order only (the face listed first last).
    const keys = Object.keys(turns);
    // Which pieces, turned which way, each turn carries: a bit for each, so two turns are compared at once
    // (a Petaminx has 1809 pieces and thousands of pairs of turns).
    const carries = new Map(keys.map((k) => {
      const bits = new Uint32Array(Math.ceil((N * G) / 32));
      turns[k].hit.forEach((row, i) => row.forEach((x, r) => { if (x) bits[(i * G + r) >> 5] |= 1 << ((i * G + r) & 31); }));
      return [k, bits];
    }));
    const apart = (a, b) => { const x = carries.get(a), y = carries.get(b); return x.every((v, i) => !(v & y[i])); };
    for (const m of out) {
      m.order = keys.indexOf(m.group);
      m.apart = square1 ? [] : keys.map((k) => k !== m.group && apart(m.group, k));
    }
    return out;
  });
  const colored = pieces.map((p) => p.colored);
  const canon = (i, r) => (colored[i] ? pieces[i].canon[r] : -1);
  // The same as one flat table, read by the key: canons[i * G + r].
  const canons = keep('twisty-canons|' + puzzle.kind, () => Int16Array.from({ length: N * G }, (_, j) => canon(Math.floor(j / G), j % G)));
  const twistyKey = keep('twisty-key|' + puzzle.kind, () => keyMaker(N, G, canons));
  // A turn made in place (when no part of it can be blocked, as on all but the Square-1), the key's
  // halves h with it; and looked at without making it. Only a piece whose canon changes moves the key.
  const plain = moves.every((m) => m.parts.every((p) => !p.split));
  // For the beam: the target's canon of each piece (of the way last asked for), and the change of the
  // score (coloured pieces where the target has them) a turn looked at makes.
  const goal = new Int16Array(N);
  let goalOf = null, gain = 0;
  const turnIn = (s, m, h, out, write) => {
    const z = twistyKey.z;
    let a = h[0], b = h[1];
    for (const { next } of m.parts) {
      for (let i = 0, o = 0; i < N; i++, o += G) {
        const r = s[i], now = next[o + r];
        if (now === r) continue;
        const c0 = canons[o + r], c1 = canons[o + now];
        if (c0 !== c1) {
          const was = (o + c0) * 2, to = (o + c1) * 2;
          a ^= z[was] ^ z[to]; b ^= z[was + 1] ^ z[to + 1];
          gain += (c1 === goal[i]) - (c0 === goal[i]);
        }
        if (write) s[i] = now;
      }
    }
    out[0] = a; out[1] = b;
  };
  const start = Uint16Array.from(puzzle.state);
  // Solved means the coloured pieces stand as one turn of the whole puzzle puts them: the turns most
  // of them agree with now (a puzzle with no fixed centres, like the Kilominx, may agree with several).
  // A piece no turn moves from its place (a Megaminx centre) leaves only the whole turns that keep
  // it there; with none (a Dino cube), every whole turn may be the target. Only a piece that is seen
  // counts: the core of a Dino cube says nothing about how it looks.
  const anchors = keep('twisty-anchors|' + puzzle.kind, () => pieces.map((p, i) => i).filter((i) => colored[i] &&
    Object.values(turns).every((t) => !t.hit[i][0] || t.steps.every((st) => near(place(puzzle.built.group[t.g[st]], pieces[i].home), pieces[i].home)))));
  const where = (i, r) => place(puzzle.built.group[r], pieces[i].home);
  const turnList = Object.values(turns);
  let ways = [];
  for (let h = 0; h < G; h++) {
    if (!anchors.every((i) => near(where(i, start[i]), where(i, h)))) continue;
    // A piece where h puts it scores 2, one turn from there 1.
    let score = 0;
    for (let i = 0; i < N; i++) {
      if (!colored[i]) continue;
      if (canon(i, start[i]) === canon(i, h)) { score += 2; continue; }
      if (turnList.some((t) => t.hit[i][h] && t.steps.some((st) => canon(i, times[t.g[st]][h]) === canon(i, start[i])))) score++;
    }
    ways.push({ start, target: new Uint16Array(N).fill(h), score, id: 'twisty|' + puzzle.kind + '|' + h });
  }
  ways.sort((x, y) => y.score - x.score);
  if (square1) ways = ways.slice(0, 3);
  // A puzzle that is the same from every side it can be turned to (all but the Square-1) is searched
  // as turned back by that turn, so every target shares the table of the puzzle standing solved; the
  // turns found are then the same turns seen from where the puzzle stands.
  const e = times.findIndex((row) => row.every((x, r) => x === r));
  const inverse = (h) => times[h].indexOf(e);
  for (const w of ways) {
    const h = w.target[0];
    if (square1 || h === e) continue;
    if (!w.out && ways.indexOf(w) >= 3) { w.drop = true; }
    const seen = keep('twisty-seen|' + puzzle.kind + '|' + h, () => {
      const keys = Object.keys(turns), hi = inverse(h);
      const map = new Map();
      for (const m of moves) {
        const q = puzzle.parse(m.text), a = times[times[h][q.g]][hi];
        const other = keys.find((k) => turns[k].hit.every((row, i) => row[h] === turns[q.turn].hit[i][e]));
        const step = other && turns[other].steps.find((st) => turns[other].g[st] === a);
        if (step === undefined) return null;
        map.set(m.text, puzzle.moveText(other, step));
      }
      return map;
    });
    if (!seen) continue;
    const hi = inverse(h);
    w.start = Uint16Array.from(start, (r) => times[hi][r]);
    w.target = new Uint16Array(N).fill(e);
    w.id = 'twisty|' + puzzle.kind + '|' + e;
    w.out = (way) => way.map((t) => seen.get(t));
    w.drop = false;
  }
  ways = ways.filter((w) => !w.drop);
  // Many may be left on a puzzle with no anchor (60 on a Kilominx): the likeliest are searched, and a
  // way found is then not known to be the shortest.
  // The same where two pieces look alike: the other may stand in the place of the one, and the target
  // is the puzzle with each in its own.
  const twins = keep('twisty-twins|' + puzzle.kind, () => pieces.some((p, i) => colored[i] && !p.loose
    && pieces.some((q, j) => j > i && colored[j] && !q.loose && p.look.includes(q.look[e]))));
  // A small puzzle has at most twelve ways to stand and time for them all.
  const most = puzzle.def.big ? WAYS : 2 * WAYS;
  const partial = ways.length > most || twins;
  ways = ways.slice(0, most);
  // On a Square-1 a turn of the layers that is not the last can only be followed by «/»: the search
  // makes the two at once, and drops a turn after which «/» is blocked.
  const slash = square1 ? moves.find((m) => m.group === '/') : null;
  return {
    ways, moves, partial,
    then: slash && ((m) => (m === slash ? null : slash)),
    same: (a, b) => a.group === b.group || (a.apart[b.order] && b.order < a.order),
    beamSame: (a, b) => a.group === b.group,
    score: (s, g) => { let c = 0; for (let i = 0; i < N; i++) if (colored[i] && canon(i, s[i]) === canon(i, g[i])) c++; return c; },
    apply: (s, out, m) => {
      let from = s;
      for (const p of m.parts) {
        if (p.split) for (let i = 0; i < N; i++) if (p.split[i][from[i]]) return false;
        for (let i = 0; i < N; i++) out[i] = p.next[i * G + from[i]];
        from = out;
      }
      return true;
    },
    key: twistyKey,
    turn: plain && !slash ? (s, m, h) => turnIn(s, m, h, h, true) : undefined,
    // Looking at a turn of several parts would need the state after the first: those are made.
    look: plain && !slash && moves.every((m) => m.parts.length === 1) ? (s, m, h, out) => turnIn(s, m, h, out, false) : undefined,
    peek: plain && !slash && moves.every((m) => m.parts.length === 1) ? (s, m, h, out, g) => {
      if (g !== goalOf) { goalOf = g; for (let i = 0; i < N; i++) goal[i] = canons[i * G + g[i]]; }
      gain = 0;
      turnIn(s, m, h, out, false);
      return gain;
    } : undefined,
  };
}

// ---- the search ----

// Every position up to some turns from the target: key -> entry; depth[e], move[e] (the turn that
// led there) and parent[e] (the entry it came from). Only whole steps are kept.
// A turn of the group of the one that led to a position gives nothing new there (two of them are one
// turn, or the same turns in the other order), so it is not tried. Where one turn can only be
// followed by one other (v.then, the Square-1), the work of a step is counted as the turns really
// tried: so its table reaches more turns deep in the same work.
function buildTable(v, until) {
  const depth = [0], move = [-1], parent = [-1], at = new KeyMap(16);
  at.add(v.key(v.target), 0);
  // frontier: the positions of the last step, ids: their entries.
  let frontier = [v.target], ids = [0], level = 0;
  const follow = v.moves.map((m) => v.moves.filter((o) => !v.same(m, o)).length);
  const work = () => {
    if (!v.then) return frontier.length * v.moves.length;
    let k = 0;
    for (const e of ids) k += move[e] < 0 ? v.moves.length : follow[move[e]];
    return k;
  };
  while (frontier.length && work() <= TABLE_WORK) {
    const next = [], nextIds = [], added = [];
    let late = false, out = null;
    for (let f = 0; f < frontier.length && !late; f++) {
      const s = frontier[f], from = ids[f], last = move[from] < 0 ? null : v.moves[move[from]];
      // A new array only for a position that is kept.
      for (let i = 0; i < v.moves.length; i++) {
        if (last && v.same(last, v.moves[i])) continue;
        if (!out) out = new s.constructor(s.length);
        if (!v.apply(s, out, v.moves[i])) continue;
        const k = v.key(out);
        if (!at.add(k, depth.length)) continue;
        added.push(k); nextIds.push(depth.length);
        depth.push(level + 1); move.push(i); parent.push(from);
        next.push(out); out = null;
      }
      if ((f & 63) === 0 && performance.now() > until) late = true;
    }
    if (late) { for (const k of added) at.drop(k); break; }
    level++; frontier = next; ids = nextIds;
  }
  // With no frontier left the table holds every position the target can be reached from.
  return { at, depth, move, parent, reach: level, whole: !frontier.length };
}

// The turns from a table entry back to the target: the way back of the turns that led there.
function tail(t, v, e) {
  const out = [];
  for (; e > 0; e = t.parent[e]) out.push(v.moves[v.moves[t.move[e]].back].text);
  return out;
}

// v.ways: the starts and targets to try (best first), each with its table.
function search(v, check, maxDepth, until, sure) {
  const plain = v.out || ((way) => way);
  const shortest = (way) => (v.partial ? way : Object.defineProperty(way, 'shortest', { value: true }));
  // A table is made once per target, with a time of its own shared by the new ones: later searches
  // only read it. Each new one may run until its share of the time is used up, counted from the
  // first, so one that is soon whole (a Square-1 turned so its slash is always blocked) leaves its
  // time to the next. Only the last few tables are kept, they are big.
  const fresh = new Set(v.ways.filter((w) => !cache.has('table|' + w.id)).map((w) => w.id)).size;
  const first = performance.now();
  let made = 0;
  const ways = v.ways.map((w) => ({ ...w, real: w.out || plain, t: table(w.id, () => buildTable({ ...v, target: w.target }, first + (TABLE_MS * ++made) / fresh)) }));
  // The puzzle may stand in the tables of several targets, nearer to one than to another. The shortest
  // of those ways is the shortest there is when no table without the puzzle could hide a shorter one.
  let near = null;
  const without = [];
  for (const w of ways) {
    const home = w.t.at.get(v.key(w.start));
    const way = home < 0 ? null : w.real(tail(w.t, v, home));
    if (!way || !check(way)) {
      if (home >= 0) without.push(-1); // held, but by a way that does not work: nothing is known of it
      else if (!w.t.whole) without.push(w.t.reach);
      continue;
    }
    if (!near || way.length < near.length) near = way;
  }
  if (near) return without.every((reach) => reach >= near.length - 1) ? shortest(near) : near;
  // A whole table not holding the puzzle is a target it cannot reach: it is not searched.
  const open = ways.filter((w) => !w.t.whole);
  if (!open.length) return null;
  const N = v.ways[0].start.length, stack = [null];
  for (let d = 1; d <= maxDepth; d++) stack.push(new v.ways[0].start.constructor(N));
  const path = [];
  let count = 0, late = false, found = null, t = null, cur = null;
  // Nothing was found one turn less deep, so a way met here is the shortest there is.
  const go = (depth, left, last) => {
    if (left === 0) {
      const e = t.at.get(v.key(stack[depth]));
      if (e < 0) return false;
      const way = cur.real([...path, ...tail(t, v, e)]);
      if (way && check(way)) { found = way; return true; }
      return false;
    }
    if (v.low && v.low(stack[depth]) > left + t.reach) return false;
    for (const m of v.moves) {
      if (last && v.same(last, m)) continue;
      if ((++count & 255) === 0 && performance.now() > sure) { late = true; return false; }
      if (!v.apply(stack[depth], stack[depth + 1], m)) continue;
      // The one turn that must follow, made with it (v.then); a turn it cannot follow leads nowhere.
      const after = left > 1 && v.then && v.then(m);
      if (after) {
        if (!v.apply(stack[depth + 1], stack[depth + 2], after)) continue;
        path.push(m.text, after.text);
        if (go(depth + 2, left - 2, after)) return true;
        path.pop(); path.pop();
        if (late) return false;
        continue;
      }
      path.push(m.text);
      if (go(depth + 1, left - 1, m)) return true;
      path.pop();
      if (late) return false;
    }
    return false;
  };
  // With a view that turns a state in place (a cube by colours), one state and its key are changed
  // and changed back: only the stickers a turn moves are touched, not the whole cube.
  // The last turn is only looked at (v.look): its key, without the stickers moved there and back.
  const h = new Int32Array(2), hk = new Int32Array(2);
  let s = null;
  const goInPlace = (left, last) => {
    if (left === 0) {
      const e = t.at.get(joinKey(h));
      if (e < 0) return false;
      const way = cur.real([...path, ...tail(t, v, e)]);
      if (way && check(way)) { found = way; return true; }
      return false;
    }
    // Fewer turns left than the corners need (v.low, a count never too high): no way on from here.
    if (v.low && v.low(s) > left + t.reach) return false;
    if (left === 1 && v.look) {
      for (const m of v.moves) {
        if (last && v.same(last, m)) continue;
        if ((++count & 255) === 0 && performance.now() > sure) { late = true; return false; }
        v.look(s, m, h, hk);
        const e = t.at.get(joinKey(hk));
        if (e < 0) continue;
        const way = cur.real([...path, m.text, ...tail(t, v, e)]);
        if (way && check(way)) { found = way; return true; }
      }
      return false;
    }
    for (const m of v.moves) {
      if (last && v.same(last, m)) continue;
      if ((++count & 255) === 0 && performance.now() > sure) { late = true; return false; }
      v.turn(s, m, h);
      path.push(m.text);
      const hit = goInPlace(left - 1, m);
      v.turn(s, v.moves[m.back], h);
      path.pop();
      if (hit) return true;
      if (late) return false;
    }
    return false;
  };
  // Ways of each length in turn, so a target with a shallower table never gives a longer way first.
  // A length that would not end in its time is not begun: the time left goes to the beam search.
  // On a Square-1 (v.then) layer turns and slashes come in turn, so one length in two costs far more
  // than the one before: the next length is guessed to grow as the one two before it did, counted in
  // turns tried (tried[length]), which unlike the time is not lost in noise when small.
  // Then the beam's way, and shorter ones while time is left: each round asks for one turn less.
  // Every length up to done was searched in full, so a way one turn longer is the shortest there is.
  const beamDown = (done) => {
    let best = null;
    for (let cap = maxDepth; cap > done && performance.now() < until;) {
      const way = beam(v, open, check, cap, until);
      if (!way) break;
      best = way; cap = way.length - 1;
    }
    return best && best.length === done + 1 ? shortest(best) : best;
  };
  let took = 0;
  const tried = [];
  for (let length = 1; length <= maxDepth; length++) {
    const began = performance.now(), counted = count;
    for (const w of open) {
      const d = length - w.t.reach;
      if (d < 1) continue;
      stack[0] = w.start; t = w.t; cur = w;
      if (v.turn) { s = w.start.slice(); v.key.parts(s, h); }
      if (v.turn ? goInPlace(d, null) : go(0, d, null)) return shortest(found);
      if (late) return beamDown(length - 1);
    }
    const now = performance.now(), spent = now - began;
    tried[length] = count - counted;
    const growth = v.then && tried[length - 2] >= 64 ? tried[length - 1] / tried[length - 2]
      : took > 2 ? spent / took : v.moves.length / 2;
    if (spent > 2 && now + spent * growth > sure) return beamDown(length);
    took = spent;
  }
  return null;
}

// When the full search runs out of time: a beam search. Each step keeps only the positions that
// have the most pieces (or stickers) where the target has them, a few at first and more each round,
// and looks each one up in the table. A way found so is short, but not known to be the shortest.
// How much a position looks solved, whichever way it stands; a beam search keeps the highest.
// A cube read by colours: the pairs of neighbouring stickers of one colour (a turn cuts lines of them).
function sameNeighbours(n) {
  const a = [], b = [];
  for (let f = 0; f < 6; f++) for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const i = f * n * n + r * n + c;
    if (c + 1 < n) { a.push(i); b.push(i + 1); }
    if (r + 1 < n) { a.push(i); b.push(i + n); }
  }
  const score = (s) => { let k = 0; for (let j = 0; j < a.length; j++) if (s[a[j]] === s[b[j]]) k++; return k; };
  score.a = a; score.b = b;
  return score;
}
// Pieces: those that stand the same way moved together (the square of each group's size), then the
// pieces where the target has them.
function together(V, counted = null, then = null) {
  const count = new Int32Array(V);
  return (s, g) => {
    count.fill(0);
    for (let i = 0; i < s.length; i++) if (!counted || counted[i]) count[s[i]]++;
    let k = 0;
    for (let v = 0; v < V; v++) k += count[v] * count[v];
    return then ? k * 1024 + then(s, g) : k;
  };
}

// The same with a view that can look at a turn without making it (v.peek, or v.gain and v.look): a
// child is only a key, a score and the turn that led to it, and only the kept ones are made. Where
// the corners give a count of turns still needed (v.lowAfter), each costs v.lowCost of the score.
function beamPeek(v, ways, check, maxDepth, until) {
  const hk = new Int32Array(2), N = ways[0].start.length;
  const pathOf = (node) => { const out = []; for (; node.m; node = node.up) out.push(node.m.text); return out.reverse(); };
  let count = 0;
  for (let width = 16; performance.now() < until; width *= 4) {
    for (const w of ways) {
      const { t } = w, seen = new KeyMap(12);
      seen.add(v.key(w.start), 0);
      let level = [{ s: w.start, h: v.key.parts(w.start, new Int32Array(2)), sc: v.score(w.start, w.target), up: null, m: null }];
      for (let depth = 1; depth < maxDepth && level.length; depth++) {
        let kids = [], floor = -Infinity;
        for (const node of level) for (const m of v.moves) {
          if (node.m && v.beamSame(node.m, m)) continue;
          if ((++count & 63) === 0 && performance.now() > until) return null;
          const sc = node.sc + (v.gain ? v.gain(node.s, m) : v.peek(node.s, m, node.h, hk, w.target));
          const rank = v.lowAfter ? sc - v.lowCost * v.lowAfter(node.s, m) : sc;
          // Where the key costs more than the score (a cube by colours: every sticker a turn moves,
          // against the pairs at the edge of its layers), a child that would not be kept is not keyed
          // nor looked up in the table: faster, and as good at finding a way (measured).
          if (v.gain) {
            if (rank < floor) continue;
            v.look(node.s, m, node.h, hk);
          }
          const k = joinKey(hk);
          if (!seen.add(k, 0)) continue;
          const e = t.at.get(k);
          if (e >= 0 && depth + t.depth[e] <= maxDepth) {
            const way = w.real([...pathOf(node), m.text, ...tail(t, v, e)]);
            if (way && check(way)) return way;
          }
          if (rank < floor) continue;
          kids.push({ up: node, m, sc, rank, h: Int32Array.from(hk), s: null });
          if (kids.length >= 2 * width) {
            kids.sort((a, b) => b.rank - a.rank).length = width;
            floor = kids[width - 1].rank;
          }
        }
        level = kids.sort((a, b) => b.rank - a.rank).slice(0, width);
        for (const kid of level) { kid.s = new w.start.constructor(N); v.apply(kid.up.s, kid.s, kid.m); }
      }
    }
  }
  return null;
}

function beam(v, ways, check, maxDepth, until) {
  if (v.peek || v.gain) return beamPeek(v, ways, check, maxDepth, until);
  const score = v.score || ((s, g) => { let c = 0; for (let i = 0; i < s.length; i++) if (s[i] === g[i]) c++; return c; });
  let count = 0;
  for (let width = 16; performance.now() < until; width *= 4) {
    for (const w of ways) {
      const { t } = w, seen = new KeyMap(12);
      seen.add(v.key(w.start), 0);
      let level = [{ s: w.start, path: [], last: null }];
      for (let depth = 1; depth < maxDepth && level.length; depth++) {
        let kids = [], floor = -1;
        const scratch = new w.start.constructor(w.start.length), dead = new w.start.constructor(w.start.length);
        for (const node of level) for (const m of v.moves) {
          if (node.last && v.beamSame(node.last, m)) continue;
          if ((++count & 63) === 0 && performance.now() > until) return null;
          if (!v.apply(node.s, scratch, m)) continue;
          const k = v.key(scratch);
          if (!seen.add(k, 0)) continue;
          const e = t.at.get(k);
          if (e >= 0 && depth + t.depth[e] <= maxDepth) {
            const way = w.real([...node.path, m.text, ...tail(t, v, e)]);
            if (way && check(way)) return way;
          }
          // A position the one turn that must follow cannot be made from is not kept (v.then).
          const after = v.then && v.then(m);
          if (after && !v.apply(scratch, dead, after)) continue;
          const sc = score(scratch, w.target);
          if (sc < floor) continue;
          kids.push({ s: scratch.slice(), path: [...node.path, m.text], last: m, sc });
          if (kids.length >= 2 * width) {
            kids.sort((a, b) => b.sc - a.sc).length = width;
            floor = kids[width - 1].sc;
          }
        }
        level = kids.sort((a, b) => b.sc - a.sc).slice(0, width);
      }
    }
  }
  return null;
}

// What a search in another process needs to know of a puzzle, and the puzzle made again from it.
export function shortPayload(puzzle) {
  if (puzzle.twisty) return { twisty: puzzle.kind, state: Array.from(puzzle.state) };
  return { n: puzzle.n, kind: puzzle.kind, cubies: puzzle.cubies.map((c) => ({ m: c.m.slice(), colors: c.stickers.map((s) => s.color) })) };
}
function fromPayload(p) {
  if (p.twisty) return new Twisty(p.twisty).setState(p.state);
  const c = new Cube(p.n, p.kind);
  c.cubies.forEach((q, i) => {
    q.m = p.cubies[i].m.slice();
    q.stickers.forEach((s, j) => { s.color = p.cubies[i].colors[j]; });
  });
  return c;
}
// The search for a puzzle sent as shortPayload gives: { moves, shortest } or { moves: null }.
// With warm, only the tables of that puzzle are made (once the puzzle is chosen, before any solve).
export function shortFrom(payload) {
  const puzzle = fromPayload(payload);
  if (payload.warm) {
    const view = viewOf(puzzle);
    if (view) for (const w of view.ways.slice(0, 1)) table(w.id, () => buildTable({ ...view, target: w.target }, performance.now() + TABLE_MS));
    return { ok: true };
  }
  const way = shortWay(puzzle, payload.options || {});
  return { moves: way, shortest: !!(way && (way.shortest || !way.length)) };
}
const viewOf = (puzzle) => (puzzle.twisty ? twistyView(puzzle) : ['nxn', 'mirror', 'void'].includes(puzzle.kind) ? colourView(puzzle) : turnView(puzzle));

// puzzle: a Cube or a Twisty as it stands. Returns the fewest turns that solve it, if there is a way
// of at most maxDepth turns that is found within ms milliseconds; else null. [] when it is solved.
export function shortWay(puzzle, { maxDepth = 20, ms = 1000 } = {}) {
  const until = performance.now() + ms;
  if (puzzle.isSolved()) return [];
  const view = viewOf(puzzle);
  if (!view) return null;
  const check = (way) => {
    let copy;
    if (puzzle.twisty) copy = new Twisty(puzzle.kind).setState(puzzle.state);
    else {
      copy = new Cube(puzzle.n, puzzle.kind);
      copy.cubies.forEach((c, i) => {
        c.m = puzzle.cubies[i].m.slice();
        c.stickers.forEach((s, j) => { s.color = puzzle.cubies[i].stickers[j].color; });
      });
    }
    try { copy.apply(way.join(' ')); } catch { return false; }
    return copy.isSolved();
  };
  // Half the time for the full search, which gives the shortest way; the rest for the beam search.
  return search(view, check, maxDepth, until, performance.now() + ms / 2);
}

// What the short way is called: the shortest only where the solver always finds the fewest turns. A 3x3's
// answer is a few turns longer than that, and the big puzzles and the Mixup Cube are put right part by part.
export function shortName(c) {
  if (c.n > 3 || c.mixup || (c.twisty && c.def.big)) return 'Parça parça çöz';
  return c.n === 2 || c.gear || (c.twisty && !c.alone && triesAll(c.kind)) ? 'En kısa yol' : 'Kısa yol';
}
