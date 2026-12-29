// The 2x2 mirror cube read from the sizes of its stickers, as mirror.js reads the 3x3. No DOM, no
// three.js.
//
// Its eight pieces are all corners, each as thick along an axis as the layer it belongs to when
// solved, and each thickness is seen head-on on two faces. There is no middle layer to measure
// with, so the scale of each picture is found from the thicknesses it shares with the others.

import { FACES, NORMALS, faceCell } from './cube.js';
import { CORNERS, tables } from './validate.js';

const CAP = 0.09;   // a side off by more than 30 % counts as this much and no more
const KEEP = 24;    // layouts of the pictures that get the full fit
const ROUNDS = 10;
// Half of the cube's side is the unit. The thin layers, of the top, the left and the back: as the
// app draws them (shapes.js, mirror2), and with two changed over, as on a cube seen in a mirror.
const STARTS = [[0.7, 0.75, 0.9], [0.7, 0.9, 0.75]];
const LOW = [0.3, 0.3, 0.3, 0, 0], HIGH = [0.99, 0.99, 0.99, 0.16, 0.16];

const SLOTS = tables(2).corners;
// lets[p * 3 + o]: the home faces the piece p shows on the facelets of a slot when turned o.
const LETS = CORNERS.flatMap((name) => [0, 1, 2].map((o) => [0, 1, 2].map((j) => FACES.indexOf(name[(j - o + 3) % 3]))));

// For each facelet, the facelets of the same corner that face the way its width and its height run.
const REF = (() => {
  const at = new Map(), out = [];
  FACES.forEach((face, f) => { for (let k = 0; k < 4; k++) at.set(faceCell(face, k >> 1, k & 1, 2).join(',') + face, f * 4 + k); });
  for (const face of FACES) {
    const axis = (a, b) => [0, 1, 2].find((x) => a[x] !== b[x]);
    const col = axis(faceCell(face, 0, 0, 2), faceCell(face, 0, 1, 2)), row = axis(faceCell(face, 0, 0, 2), faceCell(face, 1, 0, 2));
    for (let k = 0; k < 4; k++) {
      const pos = faceCell(face, k >> 1, k & 1, 2);
      out.push([col, row].map((x) => at.get(pos.join(',') + FACES.find((g) => NORMALS[g][x] === Math.sign(pos[x])))));
    }
  }
  return out;
})();
// Pairs of sides, on two faces, that show the same thickness: [face, side in it, face, side in it].
const PAIRS = SLOTS.flatMap((idx) => idx.map((about) => {
  const seen = [];
  for (const i of idx) REF[i].forEach((ref, d) => { if (ref === about) seen.push((i / 4) | 0, 2 * (i % 4) + d); });
  return seen;
}));

const layersOf = ([u, l, b]) => [u, 2 - l, 2 - b, 2 - u, l, b]; // in FACES order: U R F D L B

// Where the eight sides of a picture end up when it is turned: FROM[t][k] is the side of the
// picture as it stands that is side k after t quarter turns.
const FROM = [];
for (let t = 0, cur = [0, 1, 2, 3, 4, 5, 6, 7]; t < 4; t++) {
  FROM.push(cur);
  const next = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) { const from = (1 - c) * 2 + r; next.push(cur[from * 2 + 1], cur[from * 2]); }
  cur = next;
}

const cut = (e) => Math.min(e * e, CAP);
const middle = (list) => { const s = list.slice().sort((a, b) => a - b), h = s.length >> 1; return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2; };

// The cheapest way to give every slot a piece of its own with the twists adding up to nothing, as
// { cost, picks }. Any arrangement of the pieces can be turned to. One choice can be forbidden.
function place(costs, banSlot = -1, banChoice = -1) {
  const best = new Float64Array(256 * 3).fill(Infinity), how = new Int8Array(256 * 3);
  best[0] = 0;
  for (let mask = 0; mask < 255; mask++) {
    let s = 0;
    for (let b = mask; b; b &= b - 1) s++;
    for (let t = 0; t < 3; t++) {
      const cur = best[mask * 3 + t];
      if (cur === Infinity) continue;
      for (let x = 0; x < 24; x++) {
        const p = (x / 3) | 0;
        if ((mask >> p) & 1 || (s === banSlot && x === banChoice)) continue;
        const to = (mask | (1 << p)) * 3 + (t + x) % 3, cost = cur + costs[s][x];
        if (cost < best[to]) { best[to] = cost; how[to] = x; }
      }
    }
  }
  const picks = [];
  for (let s = 7, mask = 255, t = 0; s >= 0; s--) {
    const x = how[mask * 3 + t];
    picks[s] = x;
    mask ^= 1 << ((x / 3) | 0);
    t = (t + 3 - (x % 3)) % 3;
  }
  return { cost: best[255 * 3], picks };
}

// How long the model says a side is (as a log, before the scale of its picture): v = the thin
// layers, how much shorter a sticker is than its piece, one over the distance of the camera.
function told(v, T, lets, j, ref, idx) {
  return Math.log(Math.max(T[lets[idx.indexOf(ref)]] - v[3], 0.05)) - Math.log(1 - v[4] * (T[lets[j]] - 1));
}

function costsOf(obs, v, S) {
  const T = layersOf(v);
  return SLOTS.map((idx) => LETS.map((lets) => {
    let cost = 0;
    idx.forEach((i, j) => REF[i].forEach((ref, d) => {
      const seen = obs[2 * i + d];
      if (seen === seen) cost += cut(seen - S[(i / 4) | 0] - told(v, T, lets, j, ref, idx));
    }));
    return cost;
  }));
}

// What is left over with these pieces and this model, the scale of each picture set to suit.
function settle(obs, v, picks) {
  const T = layersOf(v), left = new Float64Array(48).fill(NaN), per = [[], [], [], [], [], []];
  SLOTS.forEach((idx, s) => idx.forEach((i, j) => REF[i].forEach((ref, d) => {
    const seen = obs[2 * i + d];
    if (seen !== seen) return;
    left[2 * i + d] = seen - told(v, T, LETS[picks[s]], j, ref, idx);
    per[(i / 4) | 0].push(left[2 * i + d]);
  })));
  const S = per.map((list) => (list.length ? middle(list) : 0));
  let cost = 0, count = 0, capped = 0;
  left.forEach((e, k) => {
    if (e !== e) return;
    left[k] = e - S[(k / 8) | 0];
    const c = cut(left[k]);
    cost += c;
    count++;
    if (c >= CAP) capped++;
  });
  return { cost, count, capped, left, S };
}

function fit(obs, S, start) {
  let v = [...start, 0.05, 0.05], picks = null, last = '', now = { S };
  for (let round = 0; round < ROUNDS; round++) {
    picks = place(costsOf(obs, v, now.S)).picks;
    const key = picks.join();
    if (key === last) break;
    last = key;
    now = settle(obs, v, picks);
    for (let step = [0.08, 0.08, 0.08, 0.03, 0.03], pass = 0; pass < 60 && step[0] > 0.002; pass++) {
      let moved = false;
      for (let i = 0; i < 5; i++)
        for (const dir of [1, -1]) {
          const w = v.slice();
          w[i] = Math.min(HIGH[i], Math.max(LOW[i], v[i] + dir * step[i]));
          if (w[i] === v[i]) continue;
          const next = settle(obs, w, picks);
          if (next.cost < now.cost - 1e-9) { now = next; v = w; moved = true; }
        }
      if (!moved) step = step.map((x) => x / 2);
    }
  }
  return { ...now, v, picks };
}

function* orders(items) {
  if (items.length <= 1) { yield items; return; }
  for (let i = 0; i < items.length; i++)
    for (const rest of orders([...items.slice(0, i), ...items.slice(i + 1)])) yield [items[i], ...rest];
}

// The scale of each picture that makes the pairs agree best (least squares: every face shares two
// pairs with each of the four beside it, so a few rounds of averaging settle it), and what is left.
function scales(grids, photo, turn) {
  const gaps = PAIRS.map(([a, i, b, j]) => grids[photo[a]][turn[a]][i] - grids[photo[b]][turn[b]][j]);
  let S = [0, 0, 0, 0, 0, 0];
  for (let round = 0; round < 6; round++) {
    const sum = [0, 0, 0, 0, 0, 0], n = [0, 0, 0, 0, 0, 0];
    PAIRS.forEach(([a, , b], k) => {
      const e = gaps[k];
      if (e !== e) return;
      sum[a] += S[b] + e; n[a]++;
      sum[b] += S[a] - e; n[b]++;
    });
    S = S.map((s, f) => (n[f] ? (s + sum[f] / n[f]) / 2 : s));
  }
  let cost = 0;
  PAIRS.forEach(([a, , b], k) => { const e = gaps[k] - S[a] + S[b]; cost += e === e ? cut(e) : CAP / 2; });
  return { S, cost };
}

// The layouts (which picture is which face, turned how) whose corners agree best with themselves.
function layouts(grids, fixed) {
  const rough = [];
  const each = (photo, first) => {
    for (let code = 0; code < (first ? 1024 : 4096); code++) {
      const turn = [0, 1, 2, 3, 4, 5].map((f) => (first ? (f ? (code >> (2 * f - 2)) & 3 : 0) : (code >> (2 * f)) & 3));
      let cost = 0;
      for (const [a, i, b, j] of PAIRS) {
        const e = grids[photo[a]][turn[a]][i] - grids[photo[b]][turn[b]][j];
        cost += e === e ? cut(e) : CAP / 2;
      }
      rough.push({ cost, photo, turn });
    }
  };
  // With no faces named the first picture is the top as it stands: that only says how the cube is held.
  if (fixed) each(fixed, false);
  else for (const rest of orders([1, 2, 3, 4, 5])) each([0, ...rest], true);
  rough.sort((a, b) => a.cost - b.cost);
  return rough.slice(0, 8000).map((l) => ({ ...l, ...scales(grids, l.photo, l.turn) })).sort((a, b) => a.cost - b.cost).slice(0, KEEP);
}

function solveLayouts(grids, fixed) {
  let best = null;
  const tried = [];
  for (const layout of layouts(grids, fixed)) {
    const obs = new Float64Array(48);
    for (let f = 0; f < 6; f++) obs.set(grids[layout.photo[f]][layout.turn[f]], f * 8);
    for (const start of STARTS) {
      const r = { ...fit(obs, layout.S, start), obs, layout };
      tried.push({ cost: r.cost, layout });
      if (!best || r.cost < best.cost) best = r;
    }
  }
  // The next best way the pictures go together.
  best.other = Math.min(Infinity, ...tried.filter((x) => x.layout !== best.layout).map((x) => x.cost));
  return best;
}

const lettersOf = (picks) => {
  const letters = new Array(24);
  picks.forEach((x, s) => SLOTS[s].forEach((at, j) => { letters[at] = FACES[LETS[x][j]]; }));
  return letters;
};

// photos: six { cells: 2 rows of 2 { w, h } } as the stickers stand in each picture (NaN where a side
// is not known; each picture in a unit of its own). marks: the face letter of each picture, or nothing.
// Returns { ok: false } or { ok, letters: 24 home faces in facelet order, thin: the layers of the
// top, the left and the back (half the cube's side is 1), usual: they come in the order the app
// draws them, faces: per face { photo, turn }, free, marksFit, rms, count, capped, left: per
// picture 8 numbers (w, h of each cell) how far off each side is, margin: how much worse the next
// best cube is, in units of the noise } — as readMirror gives them.
export function readMirror2(photos, marks) {
  if (!Array.isArray(photos) || photos.length !== 6 || photos.some((p) => !p || !p.cells)) return { ok: false };
  const grids = photos.map((p) => {
    const flat = p.cells.flat().flatMap((c) => [Math.log(c.w), Math.log(c.h)]);
    const known = flat.filter((v) => v === v), mean = known.reduce((a, b) => a + b, 0) / (known.length || 1);
    return FROM.map((from) => from.map((k) => flat[k] - mean));
  });
  const marked = Array.isArray(marks) && FACES.every((f) => marks.filter((m) => m === f).length === 1);
  let best = solveLayouts(grids, marked ? FACES.map((f) => marks.indexOf(f)) : null);
  let free = !marked, marksFit = marked;
  if (marked && (best.cost / best.count > 0.006 || best.capped > 2)) {
    // The names do not suit the pictures: see whether another layout does much better.
    const other = solveLayouts(grids, null);
    if (other.cost < best.cost * 0.5) { best = other; free = true; marksFit = false; }
  }
  if (!(best.count >= 36)) return { ok: false };
  const costs = costsOf(best.obs, best.v, best.S), base = place(costs).cost;
  const next = Math.min(...best.picks.map((x, s) => place(costs, s, x).cost));
  const noise = Math.max(best.cost / best.count, 1e-4);
  const left = photos.map(() => new Array(8).fill(NaN));
  best.layout.photo.forEach((photo, f) => { for (let k = 0; k < 8; k++) left[photo][FROM[best.layout.turn[f]][k]] = best.left[f * 8 + k]; });
  // The corner thin along all three axes is named as the app draws it, thinnest at the top: the names
  // are changed over in a ring (U to L to B), which only says how the solved cube is held.
  const got = best.v.slice(0, 3), least = got.indexOf(Math.min(...got)), thin = [0, 1, 2].map((i) => got[(i + least) % 3]);
  const RING = ['ULB', 'DRF'];
  const letters = lettersOf(best.picks).map((l) => { const ring = RING.find((s) => s.includes(l)); return ring[(ring.indexOf(l) + 3 - least) % 3]; });
  return {
    ok: true, letters, thin, usual: thin[1] <= thin[2],
    faces: FACES.map((_, f) => ({ photo: best.layout.photo[f], turn: best.layout.turn[f] })),
    free, marksFit, rms: Math.sqrt(best.cost / best.count), count: best.count, capped: best.capped, left,
    margin: Math.min(next - base, best.other - best.cost) / noise,
  };
}
