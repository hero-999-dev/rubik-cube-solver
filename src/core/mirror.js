// The mirror cube read from the sizes of its stickers. No DOM, no three.js.
//
// Every piece of a mirror cube has its own shape: along each axis it is as thick as the layer it
// belongs to when solved. A sticker seen head-on shows two of its piece's three thicknesses, and
// each thickness of a corner is seen on two faces. So six pictures, one per face, say which piece
// sits where. What they do not show head-on is how thick the six middle pieces are: those are
// guessed from how near the camera each one stands, and the other guesses are handed out as well.

import { FACES, NORMALS, faceCell } from './cube.js';
import { CORNERS, EDGES, tables, reachable } from './validate.js';

export const MID = 19; // the middle layer, in the unit all the sizes here are in (mm on most cubes)
const SUM = 2 * MID;   // the two outer layers of an axis together
const CAP = 0.09;      // a side that is off by more than 30 % counts as this much and no more
const KEEP = 10;       // layouts of the pictures that get the full fit
const SLOPE = 0.1;     // the most a picture's scale may grow from one column or row to the next
const HOLD = 1.5;      // how hard that slope is held near none (as so many sides saying "none")
const TALLER = 3;      // a neighbour standing this much higher can shade a sticker or hide its end
const SOFT = 0.003;    // the most a side that came out short under such a neighbour counts
const FAR = 0.12;      // a side off by more than this is far off, shaded or not

// Facelet of every cell, and for each facelet the facelets whose home faces give its sticker's
// width and height (-1: that side lies along the middle layer).
const INDEX = new Map();
FACES.forEach((face, f) => {
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) INDEX.set(faceCell(face, r, c, 3).join(',') + face, f * 9 + r * 3 + c);
});
const REF = [];
for (const face of FACES) {
  const axis = (a, b) => [0, 1, 2].find((x) => a[x] !== b[x]);
  const col = axis(faceCell(face, 1, 0, 3), faceCell(face, 1, 2, 3)), row = axis(faceCell(face, 0, 1, 3), faceCell(face, 2, 1, 3));
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++) {
      const pos = faceCell(face, r, c, 3);
      REF.push([col, row].map((x) => (pos[x] === 0 ? -1 : INDEX.get(pos.join(',') + FACES.find((g) => NORMALS[g][x] === Math.sign(pos[x]))))));
    }
}

// For each facelet, the facelets beside it on its face (for its width) and above and below it (for
// its height).
const NEAR = [];
for (let i = 0; i < 54; i++) {
  const f = (i / 9) | 0, r = ((i % 9) / 3) | 0, c = i % 3;
  NEAR.push([
    [c - 1, c + 1].filter((x) => x >= 0 && x < 3).map((x) => f * 9 + r * 3 + x),
    [r - 1, r + 1].filter((x) => x >= 0 && x < 3).map((x) => f * 9 + x * 3 + c),
  ]);
}

// What a side that is off by e (log units) costs. A piece standing higher beside a sticker throws
// its shadow on it or hides its end from the camera, so there a side may come out short by any
// amount and that says little; too long it cannot come out.
const loss = (e, shaded) => (shaded && e < 0 ? Math.min(e * e, SOFT) : Math.min(e * e, CAP));

const KINDS = [{ slots: tables(3).corners, names: CORNERS, k: 3 }, { slots: tables(3).edges, names: EDGES, k: 2 }].map(({ slots, names, k }) => ({
  slots, k, count: names.length,
  // lets[p * k + o]: the home faces the piece p shows on the facelets of a slot when turned o.
  lets: names.flatMap((name) => Array.from({ length: k }, (_, o) => Array.from({ length: k }, (_, j) => FACES.indexOf(name[(j - o + k) % k])))),
  refs: slots.map((idx) => idx.map((i) => REF[i].map((ref) => idx.indexOf(ref)))),
}));

// Pairs of sides, on two faces, that show the same thickness of the same corner.
const PAIRS = [];
KINDS[0].slots.forEach((idx) => {
  for (const about of idx) {
    const seen = [];
    for (const i of idx) REF[i].forEach((ref, d) => { if (ref === about) seen.push(2 * i + d); });
    PAIRS.push(seen);
  }
});

// Thickness of the layer of each face (in FACES order) from the three thin ones.
const layersOf = (p) => [p[0], SUM - p[1], p[2], SUM - p[0], p[1], SUM - p[2]];

// How far each seen side of a slot is from what the model says, as fn(face, error in log units,
// which side, whether a taller piece stands beside it).
// model: { T, delta, q, S, G, L } — layer thicknesses, how much shorter a sticker is than its piece,
// one over the distance of the camera, the scale of each picture, how that scale grows from
// column to column and from row to row (a picture taken a little from the side), and the home face
// of every facelet as far as known (it says how high the neighbours stand).
function sides(kind, s, lets, obs, model, fn) {
  const idx = kind.slots[s], refs = kind.refs[s];
  for (let j = 0; j < idx.length; j++) {
    const i = idx[j], f = (i / 9) | 0;
    const lift = Math.log(1 - model.q * (model.T[lets[j]] - MID)) - model.G[f][0] * (i % 3 - 1) - model.G[f][1] * (((i % 9) / 3 | 0) - 1);
    for (let d = 0; d < 2; d++) {
      const seen = obs[2 * i + d];
      if (seen !== seen) continue;
      const size = refs[j][d] < 0 ? MID : model.T[lets[refs[j][d]]];
      let shaded = false;
      for (const n of NEAR[i][d]) if (model.T[model.L[n]] - model.T[lets[j]] >= TALLER) shaded = true;
      fn(f, seen - model.S[f] + lift - Math.log(Math.max(size - model.delta, 0.5)), 2 * i + d, shaded);
    }
  }
}

// The cheapest way to give every slot a piece of its own, with the twists (or flips) adding up to
// nothing: once for the arrangements an even number of swaps away from the solved one and once for
// the odd ones, as [even, odd], each { cost, picks } or null. costs[slot][piece * k + turn]. One
// choice can be forbidden, to ask for the next best.
function place(costs, count, k, banSlot = -1, banChoice = -1) {
  const full = (1 << count) - 1, wide = 2 * k;
  const best = new Float64Array((full + 1) * wide).fill(Infinity);
  const how = new Int16Array((full + 1) * wide);
  // Every piece already placed that comes later in the order is one swap.
  const swaps = (mask, p) => {
    let n = 0;
    for (let b = mask >> (p + 1); b; b &= b - 1) n++;
    return n & 1;
  };
  best[0] = 0;
  for (let mask = 0; mask < full; mask++) {
    let s = 0;
    for (let b = mask; b; b &= b - 1) s++;
    for (let state = 0; state < wide; state++) {
      const cur = best[mask * wide + state];
      if (cur === Infinity) continue;
      const t = state >> 1, odd = state & 1;
      for (let p = 0; p < count; p++) {
        if ((mask >> p) & 1) continue;
        const next = odd ^ swaps(mask, p);
        for (let o = 0; o < k; o++) {
          if (s === banSlot && p * k + o === banChoice) continue;
          const to = (mask | (1 << p)) * wide + ((t + o) % k) * 2 + next, c = cur + costs[s][p * k + o];
          if (c < best[to]) { best[to] = c; how[to] = p * k + o; }
        }
      }
    }
  }
  return [0, 1].map((end) => {
    if (best[full * wide + end] === Infinity) return null;
    const picks = new Array(count);
    for (let s = count - 1, mask = full, t = 0, odd = end; s >= 0; s--) {
      const choice = how[mask * wide + t * 2 + odd], piece = (choice / k) | 0;
      picks[s] = choice;
      mask ^= 1 << piece;
      odd ^= swaps(mask, piece);
      t = (t - (choice % k) + k) % k;
    }
    return { cost: best[full * wide + end], picks };
  });
}

function costsOf(kind, obs, model) {
  return kind.slots.map((_, s) => kind.lets.map((lets) => {
    let cost = 0;
    sides(kind, s, lets, obs, model, (f, e, at, shaded) => { cost += loss(e, shaded); });
    return cost;
  }));
}

// Sets the scale of each picture to suit the pieces picked and returns what is left over.
function settle(picks, obs, model, stats) {
  const per = model.S.map(() => []), where = model.S.map(() => []), soft = model.S.map(() => []);
  model.S = model.S.map(() => 0);
  model.G = model.S.map(() => [0, 0]);
  KINDS.forEach((kind, i) => picks[i].forEach((choice, s) => sides(kind, s, kind.lets[choice], obs, model, (f, e, at, shaded) => { per[f].push(e); where[f].push(at); soft[f].push(shaded); })));
  let cost = 0, count = 0, capped = 0, far = 0;
  const left = new Float64Array(108).fill(NaN);
  per.forEach((list, f) => {
    if (!list.length) return;
    const middle = (values) => {
      const sorted = values.slice().sort((a, b) => a - b);
      return sorted.length % 2 ? sorted[sorted.length >> 1] : (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2;
    };
    // The scale of a picture is read from the sides nothing stands over, when there are enough.
    const firm = () => { const free = list.filter((e, n) => !soft[f][n]); return middle(free.length >= 5 ? free : list); };
    model.S[f] = firm();
    if (list.length >= 9) {
      // The slope across the picture: least squares that listens less to sides far off, and is
      // held near none (a cube whose thin pieces are all on one side must not pass for a slope).
      const cx = where[f].map((at) => ((at >> 1) % 3) - 1), cy = where[f].map((at) => ((((at >> 1) % 9) / 3) | 0) - 1);
      let g = [0, 0], base = model.S[f];
      for (let round = 0; round < 3; round++) {
        let sxx = HOLD, sxy = 0, syy = HOLD, sx = 0, sy = 0, sw = 0, sxe = 0, sye = 0, se = 0;
        list.forEach((e, n) => {
          const off = Math.abs(e - base - g[0] * cx[n] - g[1] * cy[n]), w = (off < 0.1 ? 1 : off < 0.3 ? 0.1 / off : 0) * (soft[f][n] ? 0.25 : 1);
          sxx += w * cx[n] * cx[n]; sxy += w * cx[n] * cy[n]; syy += w * cy[n] * cy[n];
          sx += w * cx[n]; sy += w * cy[n]; sw += w; sxe += w * cx[n] * e; sye += w * cy[n] * e; se += w * e;
        });
        if (sw < 6) break;
        // Normal equations for (base, gx, gy), solved by hand.
        const a = sxx - sx * sx / sw, b = sxy - sx * sy / sw, d = syy - sy * sy / sw;
        const p = sxe - sx * se / sw, q = sye - sy * se / sw, det = a * d - b * b;
        if (det < 1e-9) break;
        g = [(p * d - q * b) / det, (q * a - p * b) / det].map((v) => Math.max(-SLOPE, Math.min(SLOPE, v)));
        base = (se - g[0] * sx - g[1] * sy) / sw;
      }
      model.G[f] = g;
      list.forEach((e, n) => { list[n] = e - g[0] * cx[n] - g[1] * cy[n]; });
      model.S[f] = firm();
    }
    list.forEach((e, n) => {
      left[where[f][n]] = e - model.S[f];
      const sq = loss(e - model.S[f], soft[f][n]);
      cost += sq;
      count++;
      if (sq >= CAP) capped++;
      if (Math.abs(e - model.S[f]) > FAR) far++;
    });
  });
  if (stats) Object.assign(stats, { count, capped, far, left });
  return cost;
}

// Pieces and model that suit the seen sides best, starting from the layer sizes given.
// mirrored: the cube is the mirror image of the usual one (its thin left layer is on the right).
function fit(obs, mirrored) {
  const lo = [4, mirrored ? MID + 1.5 : 4, 4, 0, 0], hi = [MID - 1.5, mirrored ? SUM - 4 : MID - 1.5, MID - 1.5, 5, 1 / 70];
  let x = [9, mirrored ? SUM - 13 : 13, 17, 2, 1 / 150];
  const model = { S: new Array(6).fill(0), G: Array.from({ length: 6 }, () => [0, 0]), L: new Array(54).fill(-1) };
  const use = (v) => { model.T = layersOf(v); model.delta = v[3]; model.q = v[4]; };
  use(x);
  // The pictures come in with their middle sticker as the unit.
  model.S = model.S.map(() => -Math.log(MID - model.delta));
  const placed = () => KINDS.map((kind) => place(costsOf(kind, obs, model), kind.count, kind.k));
  let picks = null, last = '';
  for (let round = 0; round < 8; round++) {
    const now = arrange(placed(), obs, model)[0];
    picks = now.picks;
    const key = picks.join('|');
    if (key === last) break;
    last = key;
    // Now it is known how high the pieces stand: the next round judges the sides by that.
    const letters = lettersOf(picks), six = now.six[0].letters;
    model.L = letters.map((l, i) => FACES.indexOf(i % 9 === 4 ? six[(i / 9) | 0] : l));
    const value = (v) => { use(v); return settle(picks, obs, model); };
    let cur = value(x), step = [1, 1, 1, 0.5, 0.002];
    for (let pass = 0; pass < 60 && step[0] > 0.04; pass++) {
      let moved = false;
      for (let i = 0; i < x.length; i++)
        for (const dir of [1, -1]) {
          const y = x.slice();
          y[i] = Math.min(hi[i], Math.max(lo[i], x[i] + dir * step[i]));
          if (y[i] === x[i]) continue;
          const v = value(y);
          if (v < cur - 1e-9) { cur = v; x = y; moved = true; }
        }
      if (!moved) step = step.map((s) => s / 2);
    }
    use(x);
    settle(picks, obs, model);
  }
  const stats = {};
  const cost = settle(picks, obs, model, stats);
  return { picks: arrange(placed(), obs, model)[0].picks, model, x, cost, ...stats };
}

// The pieces and the middles that suit the sides best together. Two pieces swapped can only be
// turned back when the core is held a quarter turn another way, so which piece sits where and how
// the middles stand are settled as one. placed: place() of the corners and of the edges.
// Returns the best cube and the best one of the other kind, the better first, each
// { picks, cost, six: its middles likeliest first, total }.
function arrange(placed, obs, model) {
  const out = [];
  for (const differ of [0, 1]) {
    let best = null;
    for (const odd of [0, 1]) {
      const corners = placed[0][odd], edges = placed[1][odd ^ differ];
      if (corners && edges && (!best || corners.cost + edges.cost < best.cost)) best = { picks: [corners.picks, edges.picks], cost: corners.cost + edges.cost };
    }
    if (!best) continue;
    best.six = middles(lettersOf(best.picks), obs, model);
    if (!best.six.length) continue;
    best.total = best.cost + best.six[0].score;
    out.push(best);
  }
  return out.sort((a, b) => a.total - b.total);
}

// How much worse the best other cube is than the one found (a piece somewhere else or turned, or
// two pieces swapped and the middles turned to suit), and that cube's letters, the middles open.
function doubt(obs, model) {
  const tablesNow = KINDS.map((kind) => costsOf(kind, obs, model));
  const placed = KINDS.map((kind, i) => place(tablesNow[i], kind.count, kind.k));
  const now = arrange(placed, obs, model);
  let margin = Infinity, other = null;
  const take = (cube) => {
    if (cube && cube.total - now[0].total < margin) { margin = cube.total - now[0].total; other = cube; }
  };
  take(now[1]);
  KINDS.forEach((kind, i) => now[0].picks[i].forEach((choice, s) => {
    take(arrange(placed.map((p, j) => (j === i ? place(tablesNow[i], kind.count, kind.k, s, choice) : p)), obs, model)[0]);
  }));
  return { margin, other: other && lettersOf(other.picks) };
}

// The home face of every facelet with these picks (the middles left open).
function lettersOf(picks) {
  const letters = new Array(54).fill(null);
  KINDS.forEach((kind, i) => picks[i].forEach((choice, s) => kind.slots[s].forEach((at, j) => { letters[at] = FACES[kind.lets[choice][j]]; })));
  return letters;
}

const ROTATIONS = [];
for (const perm of [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]])
  for (let signs = 0; signs < 8; signs++) {
    const sign = [0, 1, 2].map((i) => ((signs >> i) & 1 ? -1 : 1));
    const odd = (perm[0] > perm[1]) + (perm[0] > perm[2]) + (perm[1] > perm[2]);
    if (sign[0] * sign[1] * sign[2] * (odd % 2 ? -1 : 1) !== 1) continue;
    // Home face of the middle piece standing at each face when the core is turned this way; odd:
    // a quarter turn, or a half turn about an edge.
    ROTATIONS.push({
      odd: odd % 2,
      six: FACES.map((f) => {
        const v = [0, 0, 0];
        NORMALS[f].forEach((value, i) => { if (value) v[perm[i]] = value * sign[i]; });
        return FACES.find((g) => NORMALS[g].every((value, i) => value === v[i]));
      }),
    });
  }

// The ways the six middle pieces can stand that turning could have led to, the likeliest first.
// Half of the 24 ways to hold the core are ruled out by the corners and edges.
function middles(letters, obs, model) {
  const out = [];
  // The twelve that can be reached are all odd or all even: one of each kind is asked.
  const can = (six) => {
    const named = letters.slice();
    six.forEach((letter, f) => { named[f * 9 + 4] = letter; });
    const back = new Map(six.map((letter, f) => [letter, FACES[f]]));
    return reachable(named.map((l) => back.get(l)), 3);
  };
  const kind = [0, 1].find((odd) => can(ROTATIONS.find((r) => r.odd === odd).six));
  for (const { six, odd } of ROTATIONS) {
    if (odd !== kind) continue;
    let score = 0;
    six.forEach((letter, f) => {
      for (let d = 0; d < 2; d++) {
        const seen = obs[2 * (f * 9 + 4) + d];
        if (seen !== seen) continue;
        const tall = model.T[FACES.indexOf(letter)];
        let shaded = false;
        for (const n of NEAR[f * 9 + 4][d]) if (model.T[FACES.indexOf(letters[n])] - tall >= TALLER) shaded = true;
        score += loss(seen - model.S[f] + Math.log(1 - model.q * (tall - MID)) - Math.log(MID - model.delta), shaded);
      }
    });
    out.push({ letters: six, score });
  }
  return out.sort((a, b) => a.score - b.score);
}

// Where the sides of a picture end up when it is turned: FROM[t][k] is the side (cell * 2, + 1 for
// the height) of the picture as it stands that is side k after t quarter turns.
const FROM = [];
{
  let cur = Array.from({ length: 9 }, (_, i) => [2 * i, 2 * i + 1]);
  for (let t = 0; t < 4; t++) {
    FROM.push(cur.flat());
    const next = new Array(9);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) next[r * 3 + c] = [cur[(2 - c) * 3 + r][1], cur[(2 - c) * 3 + r][0]];
    cur = next;
  }
}

// A picture's nine stickers turned a quarter: sizes as logs, [w, h] per cell, with the middle
// sticker as the unit.
function turns(cells) {
  const flat = cells.flat().map((c) => [Math.log(c.w), Math.log(c.h)]);
  // The unit: the sides that lie along the middle layer are all as long as it is thick. Some may
  // have come out short, so the upper of the middle ones is taken.
  const unit = [flat[1][0], flat[3][1], flat[4][0], flat[4][1], flat[5][1], flat[7][0]].filter((v) => v === v).sort((a, b) => a - b);
  const all = flat.flat().filter((v) => v === v).sort((a, b) => a - b);
  const mid = unit.length ? unit[unit.length >> 1] : all[all.length >> 1];
  let cur = flat.map(([w, h]) => [w - mid, h - mid]);
  const out = [];
  for (let t = 0; t < 4; t++) {
    out.push(Float64Array.from(cur.flat()));
    const next = new Array(9);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) next[r * 3 + c] = [cur[(2 - c) * 3 + r][1], cur[(2 - c) * 3 + r][0]];
    cur = next;
  }
  return out;
}

function* orders(items) {
  if (items.length <= 1) { yield items; return; }
  for (let i = 0; i < items.length; i++)
    for (const rest of orders([...items.slice(0, i), ...items.slice(i + 1)])) yield [items[i], ...rest];
}

// The layouts (which picture is which face, turned how) whose corners agree best with themselves.
function layouts(grids, fixed) {
  const best = [];
  const pairs = PAIRS.map(([a, b]) => [(a / 18) | 0, a % 18, (b / 18) | 0, b % 18]);
  const turn = [0, 0, 0, 0, 0, 0];
  const each = (photo, from) => {
    const walk = (f) => {
      if (f === 6) {
        let cost = 0;
        for (const [fa, ka, fb, kb] of pairs) {
          const e = grids[photo[fa]][turn[fa]][ka] - grids[photo[fb]][turn[fb]][kb];
          cost += e === e ? Math.min(e * e, CAP) : CAP / 2;
        }
        if (best.length < KEEP || cost < best[best.length - 1].cost) {
          best.push({ cost, photo: photo.slice(), turn: turn.slice() });
          best.sort((a, b) => a.cost - b.cost);
          if (best.length > KEEP) best.pop();
        }
        return;
      }
      for (let t = 0; t < 4; t++) { turn[f] = t; walk(f + 1); }
      turn[f] = 0;
    };
    walk(from);
  };
  // With no faces named the first picture is taken as the top as it stands: that only says how the
  // whole cube is held.
  if (fixed) each(fixed, 0);
  else for (const rest of orders([1, 2, 3, 4, 5])) each([0, ...rest], 1);
  return best;
}

function solveLayouts(grids, fixed) {
  let best = null;
  for (const layout of layouts(grids, fixed)) {
    const obs = new Float64Array(108);
    for (let f = 0; f < 6; f++) obs.set(grids[layout.photo[f]][layout.turn[f]], f * 18);
    for (const mirrored of [false, true]) {
      const r = fit(obs, mirrored);
      if (!best || r.cost < best.cost) best = { ...r, obs, layout, mirrored };
    }
  }
  return best;
}

// photos: six { cells: 3 rows of 3 { w, h } } as the stickers stand in each picture (NaN where a
// side is not known; any unit, each picture its own). marks: the face letter of each picture as
// the user named them, or nothing.
// Returns { ok: false } or {
//   ok, letters: 54 home faces in facelet order (the middles as in middles[0]),
//   layers: per axis [low, middle, high] thicknesses, mirrored,
//   faces: per face { photo, turn } (quarter turns the picture had to be given),
//   free: the faces were found by trying (no marks, or marks that did not fit), marksFit,
//   rms: left-over error of a side (log units), count, capped: sides counted, sides off by more
//     than 30 %,
//   left: per picture, 18 numbers (w, h of each cell, row by row): how far that side is from
//     what the cube found says, in log units (NaN where it was not seen or belongs to a middle),
//   margin: how much worse the next best cube is (other pieces, or pieces swapped and the middles
//     turned to suit), in units of the noise,
//   weak: [{ photo, row, col }] the stickers (as they stand in their picture) whose sizes would
//     tell the found cube from that next best one,
//   middles: [{ letters: six home faces, score }] likeliest first, middleMargin: as margin }
export function readMirror(photos, marks) {
  if (!Array.isArray(photos) || photos.length !== 6 || photos.some((p) => !p || !p.cells)) return { ok: false };
  const grids = photos.map((p) => turns(p.cells));
  const marked = Array.isArray(marks) && FACES.every((f) => marks.filter((m) => m === f).length === 1);
  let best = marked ? solveLayouts(grids, FACES.map((f) => marks.indexOf(f))) : null;
  let free = !marked, marksFit = marked;
  if (marked && (best.cost / best.count > 0.012 || best.far > best.count * 0.15)) {
    // The names do not suit the pictures: see whether another layout does much better.
    const other = solveLayouts(grids, null);
    if (other.cost < best.cost * 0.6) { best = other; free = true; marksFit = false; }
  }
  if (!best) best = solveLayouts(grids, null);
  const { picks, model, obs, x } = best;
  const letters = lettersOf(picks);
  const list = middles(letters, obs, model);
  list[0].letters.forEach((letter, f) => { letters[f * 9 + 4] = letter; });
  const noise = Math.max(best.cost / best.count, 1e-4);
  const { margin, other } = doubt(obs, model);
  // The sides that tell the found cube from the next best one: each says how thick a piece is
  // where the two cubes disagree.
  const weak = [];
  if (other) letters.forEach((letter, i) => {
    if (i % 9 === 4 || other[i] === letter) return;
    REF.forEach((ref, j) => ref.forEach((about, d) => {
      if (about !== i) return;
      const f = (j / 9) | 0, k = FROM[best.layout.turn[f]][(j % 9) * 2 + d] >> 1, photo = best.layout.photo[f];
      if (!weak.some((w) => w.photo === photo && w.row === ((k / 3) | 0) && w.col === k % 3)) weak.push({ photo, row: (k / 3) | 0, col: k % 3 });
    }));
  });
  const left = photos.map(() => new Array(18).fill(NaN));
  best.layout.photo.forEach((photo, f) => {
    for (let k = 0; k < 18; k++) left[photo][FROM[best.layout.turn[f]][k]] = best.left[f * 18 + k];
  });
  return {
    ok: true,
    letters,
    layers: [[x[1], MID, SUM - x[1]], [SUM - x[0], MID, x[0]], [SUM - x[2], MID, x[2]]],
    mirrored: best.mirrored,
    faces: FACES.map((_, f) => ({ photo: best.layout.photo[f], turn: best.layout.turn[f] })),
    free, marksFit,
    rms: Math.sqrt(best.cost / best.count), count: best.count, capped: best.capped, left,
    margin: margin / noise, weak,
    middles: list,
    // The middle stickers are the cleanest ones in a picture, so here the noise is their own.
    middleMargin: (list[1].score - list[0].score) / Math.max(list[0].score / 12, 1e-4),
  };
}

// The same cube with its middle pieces standing another way (one of readMirror's middles).
export function withMiddles(letters, six) {
  const out = letters.slice();
  six.forEach((letter, f) => { out[f * 9 + 4] = letter; });
  return out;
}
