// The mirror cubes of four to seven layers read from six photos, one looked at straight along each axis, in
// any order and turned any way. No DOM, no three.js.
//
// All of their stickers have one colour, so a piece is told by its size. The cuts run straight through the
// whole cube however it is mixed, as dark lines at even distances: they show where the photo lies. Then the
// four edges of every sticker are measured. An outer edge tells how thick the piece is there; and what stands
// nearer the camera looks a little larger, which tells the pieces in the middle of a side apart (barely).
import { SHAPES } from './shapes.js';
import { rot, mul } from './cube.js';
import { GROUP, shapeModel, small, paintsOf, joinShape, orbitsOf, far } from './shape-photo.js';

const SIDE = 1200;    // the photos are made this small
const INSET = 0.055;  // how far a sticker stays inside its piece, to begin with
const LOOSE = 0.05;   // an edge this far off costs COST; twice as far, four times as much, up to MOST
const COST = 0.03, MOST = 0.3;
const STARTS = { 4: 40, 5: 30, 6: 12, 7: 8 }; // how many ways of laying the photos are settled: with more layers each takes longer
const WAYS = 3;       // so many cameras are kept for a photo (joinShape can tell no more apart)
const EXACT = 0.002; // photos that fit so well are laid rightly
const CLEAN = 5e-4;   // and so well only when the pieces are right too
const MORE = 5;       // so many more ways are settled after one that is EXACT, for a better one beside it
const GOOD = 0.0055;  // how far off the edges may be, on average, for the photos to be believed (rightly read: 0.001 to 0.005)
const DRIFT = 0.16;   // how far the sizes may lie from those the app draws
const ROUNDS = 12;    // the most rounds of pieces, cameras and sizes by turns
const PLAIN = 40;     // how much worse (in squares of what an edge is usually off) another piece has to fit to be ruled out
const LINES = 24;     // an edge is measured on so many lines to either side of its middle
const NOISE = 0.001;  // how far off a measured edge usually is
const QUIET = 7e-4;   // no photo is believed to be better than this
const ASTRAY = 12;    // an edge so many times further off was measured wrong

export const readsBigMirror = (kind) => !!SHAPES[kind] && SHAPES[kind].n > 3 && !!SHAPES[kind].metal;

// Every so many points of a photo: enough to learn the colours from.
function thin({ w, h, labs }) {
  const k = Math.max(1, Math.round(Math.max(w, h) / 420)), W = Math.floor(w / k), H = Math.floor(h / k), out = new labs.constructor(W * H * 3);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) for (let c = 0; c < 3; c++) out[(y * W + x) * 3 + c] = labs[(y * k * w + x * k) * 3 + c];
  return { w: W, h: H, labs: out };
}

// ---- Where the photo lies ------------------------------------------------------------------------

// The lines of the cuts. Returns [x, y of the middle, pixels to a unit, turn], best first.
// cuts: where they lie; ends: how far out the cube reaches, at the least and at the most.
export function findCuts(pic, paints, cuts, ends) {
  const { w, h, labs } = pic, step = Math.max(1, Math.round(Math.max(w, h) / 300)), pts = [];
  const rim = [];
  for (let i = 0; i < 40; i++) {
    const x = Math.floor((i + 0.5) * w / 40), y = Math.floor((i + 0.5) * h / 40);
    for (const o of [w + x, (h - 2) * w + x, y * w + 1, y * w + w - 2]) rim.push([labs[o * 3], labs[o * 3 + 1], labs[o * 3 + 2]]);
  }
  const around = []; // the colours round the edge of the photo, alike ones together
  for (const c of rim) { const a = around.find((o) => far(o.c, c) < 5); if (a) a.n++; else around.push({ c, n: 1 }); }
  let x0 = 0, y0 = 0, metal = 0;
  for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) {
    const o = (y * w + x) * 3, c = [labs[o], labs[o + 1], labs[o + 2]];
    const dark = far(c, paints[0]), bright = Math.min(...paints.slice(1).map((p) => far(c, p)));
    let like = 0;
    if (dark > 14) for (const r of around) if (far(c, r.c) < 10) like += r.n;
    if (like > 12 || Math.min(dark, bright) > 45) continue;
    const d = dark < bright ? 1 : 0;
    pts.push(x, y, d);
    if (!d) { x0 += x; y0 += y; metal++; }
  }
  if (metal < 400) return [];
  x0 /= metal; y0 /= metal;
  // How large the cube is, by what it covers.
  const about = Math.sqrt(pts.length / 3) * step / (ends[0] + ends[1]), R = Math.ceil(about * ends[1] * 1.9), N = 2 * R + 1;
  const along = (turn, few) => [0, 1].map((axis) => {
    const c = Math.cos(turn), s = Math.sin(turn), dark = new Float32Array(N), all = new Float32Array(N);
    for (let i = 0; i < pts.length; i += 3 * few) {
      const x = pts[i] - x0, y = pts[i + 1] - y0, u = Math.round((axis ? s * x - c * y : c * x + s * y)) + R;
      if (u < 0 || u >= N) continue;
      all[u] += few; dark[u] += few * pts[i + 2];
    }
    const full = about * (ends[0] + ends[1]) / step / step;
    return { dark: dark.map((v, i) => v / Math.max(all[i], full * 0.3)), lit: all.map((v, i) => Math.min(1, (v - dark[i]) / full)) };
  });
  const mids = [cuts[0] - 0.4, ...cuts.slice(1).map((c, i) => (c + cuts[i]) / 2), cuts.at(-1) + 0.4];
  const comb = ({ dark, lit }, unit, at) => {
    const get = (a, u) => { const i = Math.round(at + u * unit) + R; return i < 0 || i >= N ? 0 : a[i]; };
    let sum = 0;
    for (const c of cuts) sum += get(dark, c);
    sum /= cuts.length;
    let on = 0;
    for (const m of mids) on += Math.min(1, get(lit, m)) - 0.5 * get(dark, m);
    return sum + on / mids.length - 0.5 * (get(lit, -ends[1] - 0.15) + get(lit, ends[1] + 0.15));
  };
  const best = (turn, units, few = 1) => {
    const sides = along(turn, few);
    let top = null;
    for (const unit of units) {
      const own = sides.map((side) => {
        let b = { v: -9 };
        for (let at = -0.8 * unit; at <= 0.8 * unit; at += Math.max(1, unit / 50)) { const v = comb(side, unit, at); if (v > b.v) b = { v, at }; }
        return b;
      });
      const v = own[0].v + own[1].v;
      if (!top || v > top.v) top = { v, unit, turn, at: own.map((o) => o.at) };
    }
    return top;
  };
  const range = (from, to, n) => Array.from({ length: n }, (_, i) => about * from * (to / from) ** (i / (n - 1)));
  let list = [];
  for (let t = 0; t < 60; t++) list.push(best((t / 60) * Math.PI / 2, range(0.84, 1.2, 19), 7));
  list.sort((a, b) => b.v - a.v);
  list = list.filter((a, i) => !list.slice(0, i).some((b) => { const d = Math.abs(a.turn - b.turn) % (Math.PI / 2); return Math.min(d, Math.PI / 2 - d) < 0.06; })).slice(0, 3);
  return list.map((a) => {
    let b = a;
    for (const d of [0.01, 0.004]) for (const k of [-2, -1, 1, 2]) {
      const c = best(a.turn + k * d, [0.98, 0.99, 1, 1.01, 1.02].map((f) => f * b.unit));
      if (c.v > b.v) b = c;
    }
    const c = Math.cos(b.turn), s = Math.sin(b.turn);
    return { pose: [x0 + c * b.at[0] + s * b.at[1], y0 + s * b.at[0] - c * b.at[1], b.unit, b.turn], score: b.v };
  }).sort((a, b) => b.score - a.score);
}

// ---- The edges of the stickers -------------------------------------------------------------------

// cam: [x, y, pixels to a unit, turn, lean, lean the other way, nearness, inset, askew, askew the other way, bend]
// askew: the cube does not lie in the middle of the photo, so the photo is not square to the look at it;
// bend: a lens that makes straight lines round.
const USUAL = [0, 0, 0, 0, 0, 0, 0.05, INSET, 0, 0, 0], SPREAD = [Infinity, Infinity, Infinity, Infinity, 0.15, 0.15, 0.06, 0.02, 0.004, 0.004, 5e-4];
let aimed = null, sines = null; // of the camera last looked through: see() is asked for it many times in a row
function see(cam, L, x, y, z) {
  if (cam !== aimed) { aimed = cam; sines = cam.slice(3, 6).flatMap((v) => [Math.cos(v), Math.sin(v)]); }
  const [c, n, ca, sa, cb, sb] = sines, d = z - L;
  const y2 = ca * y - sa * d, z2 = sa * y + ca * d, x2 = cb * x + sb * z2, z3 = cb * z2 - sb * x;
  const deep = 1 - cam[6] * z3 + cam[8] * x2 + cam[9] * y2, f = cam[2] / deep * (1 + cam[10] * (x2 * x2 + y2 * y2) / (deep * deep));
  return [cam[0] + f * (c * x2 + n * y2), cam[1] + f * (n * x2 - c * y2)];
}
const OUT = [[1, 0], [-1, 0], [0, 1], [0, -1]]; // the four edges of a sticker

// For every cell the points where its sticker ends: [[x, y] or null, four]. Looked for from the middle out.
function edgesOf(pic, model, pose) {
  const { w, h, labs } = pic, [mx, my, s, turn] = pose, c = Math.cos(turn), n = Math.sin(turn);
  const at = (x, y) => {
    if (x < 1 || y < 1 || x >= w - 2 || y >= h - 2) return null;
    const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, o = (j * w + i) * 3, q = o + w * 3, out = [0, 0, 0];
    for (let k = 0; k < 3; k++) out[k] = (labs[o + k] * (1 - u) + labs[o + 3 + k] * u) * (1 - v) + (labs[q + k] * (1 - u) + labs[q + 3 + k] * u) * v;
    return out;
  };
  const point = (x, y) => at(mx + s * (c * x + n * y), my + s * (n * x - c * y));
  const inner = (lo, hi) => (lo < -50 ? [hi - 0.5, hi] : hi > 50 ? [lo, lo + 0.5] : [lo, hi]);
  const edge = model.edges;
  return model.cells.map((cell) => {
    const k = model.n - 1, i = (cell.slot[0] + k) / 2, j = (cell.slot[1] + k) / 2;
    const [x0, x1] = inner(i ? edge[i] : -99, i < k ? edge[i + 1] : 99), [y0, y1] = inner(j ? edge[j] : -99, j < k ? edge[j + 1] : 99);
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, hx = (x1 - x0) / 2, hy = (y1 - y0) / 2, own = [];
    for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { const p = point(cx + a * 0.25 * hx, cy + b * 0.25 * hy); if (p) own.push(p); }
    if (own.length < 20) return [null, null, null, null];
    const colour = [0, 1, 2].map((a) => own.map((p) => p[a]).sort((x, y) => x - y)[own.length >> 1]);
    return OUT.map(([ox, oy]) => {
      const found = [], long = ox ? hy : hx;
      for (let r = -LINES; r <= LINES; r++) {
        const part = r / LINES * 0.7 * long, sx = cx + (ox ? 0 : part), sy = cy + (oy ? 0 : part);
        let last = 0, before = null;
        for (let t = 0.12; t < 1.9; t += 0.8 / s) {
          const p = point(sx + ox * t, sy + oy * t), d = p ? far(p, colour) : 99;
          if (d > 20) { // and it stays away: not a scratch
            const q = point(sx + ox * (t + 2.5 / s), sy + oy * (t + 2.5 / s));
            if (q && far(q, colour) < 20) { last = d; before = t; continue; }
            found.push(before === null ? t : before + (t - before) * (20 - last) / Math.max(1e-3, d - last));
            break;
          }
          last = d; before = t;
        }
      }
      if (found.length < LINES) return null;
      found.sort((a, b) => a - b);
      const rim = Math.ceil(found.length / 6), held = found.slice(rim, -rim);
      if (held.at(-1) - held[0] > 0.12) return null; // no straight edge
      // The mean of many lines, for a height shows in a fraction of a pixel.
      const t = held.reduce((sum, v) => sum + v, 0) / held.length, x = cx + ox * t, y = cy + oy * t;
      return [mx + s * (c * x + n * y), my + s * (n * x - c * y)];
    });
  });
}

// ---- What a piece shows --------------------------------------------------------------------------

// The box round every piece at home: [-x, x, -y, y, -z, z], and which of the six sizes each comes from (-1: a cut).
function boxesOf(model) {
  if (model.boxes) return model.boxes;
  const k = model.n - 1, edge = model.edges;
  model.boxes = model.cube.cubies.map(({ home }) => home.flatMap((v) => { const i = (v + k) / 2; return [{ size: i ? -1 : 0, at: edge[i] }, { size: i < k ? -1 : 1, at: edge[i + 1] }]; })
    .map((e, a) => ({ size: e.size < 0 ? -1 : (a >> 1) * 2 + e.size, at: e.at, sign: e.size })));
  return model.boxes;
}
// The top of piece i turned by r, seen along z: [right, left, up, down, height], each { size, at } (of its home box).
const LOOK = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1]];
function topOf(model, i, r) {
  const key = i * 24 + r, known = model.tops || (model.tops = new Map());
  let top = known.get(key);
  if (!top) {
    const g = GROUP[r], box = boxesOf(model)[i];
    top = LOOK.map((d) => { // the home direction that is carried to d
      const v = [0, 1, 2].map((a) => d[0] * g[a] + d[1] * g[3 + a] + d[2] * g[6 + a]), a = v.findIndex((q) => Math.abs(q) > 0.5), e = box[a * 2 + (v[a] > 0 ? 1 : 0)];
      return { size: e.size, at: Math.abs(e.at) < 50 ? v[a] * e.at : 0 };
    });
    known.set(key, top);
  }
  return top;
}
const reach = (e, sizes) => (e.size < 0 ? e.at : sizes[e.size]);

// How far the measured edges lie outside of where the piece would have them, in units.
// beside: the height of the piece on the other side of each cut, where it is known. Seen at a slant, one
// that stands higher hides the edge behind it: then the sticker ends where that piece begins.
function offs(model, cam, sizes, marks, top, beside) {
  const [R, L, U, D, H] = top.map((e) => reach(e, sizes)), inset = cam[7], x = (R - L) / 2, y = (U - D) / 2, wide = (R + L) / 4, tall = (U + D) / 4;
  // Seen at a slant an edge does not run along the sides of the photo: the mark is held against the line through two of its points.
  const past = (mark, px, py, h, u, v) => {
    const p = see(cam, model.level, px - v * wide, py + u * tall, h), q = see(cam, model.level, px + v * wide, py - u * tall, h), a = q[0] - p[0], b = q[1] - p[1];
    return ((mark[0] - p[0]) * b - (mark[1] - p[1]) * a) / Math.hypot(a, b) / cam[2];
  };
  return [[R - inset, y], [-L + inset, y], [x, U - inset], [x, -D + inset]].map(([px, py], k) => {
    if (!marks[k]) return null;
    const [u, v] = OUT[k], off = past(marks[k], px, py, H, u, v), high = beside && beside[k] ? reach(beside[k], sizes) : -1;
    return high <= H ? off : Math.max(off, past(marks[k], px + u * inset, py + v * inset, high, u, v));
  });
}

function solve(a, b) {
  const n = b.length;
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let r = i + 1; r < n; r++) if (Math.abs(a[r][i]) > Math.abs(a[p][i])) p = r;
    [a[i], a[p]] = [a[p], a[i]]; [b[i], b[p]] = [b[p], b[i]];
    for (let r = i + 1; r < n; r++) { const k = a[r][i] / a[i][i]; for (let c = i; c < n; c++) a[r][c] -= k * a[i][c]; b[r] -= k * b[i]; }
  }
  for (let i = n - 1; i >= 0; i--) { for (let c = i + 1; c < n; c++) b[i] -= a[i][c] * b[c]; b[i] /= a[i][i]; }
  return b;
}
const STEP = [0.5, 0.5, 0.05, 1e-3, 2e-3, 2e-3, 2e-3, 1e-3, 2e-4, 2e-4, 5e-5];
const heavy = (d) => 1 / (1 + (d / 0.04) ** 2); // an edge far off says little

// The camera that fits best with the pieces given: [{ marks, top }]. free: how many of its numbers may change.
function fitCam(model, cam, sizes, list, rounds = 3, free = cam.length) {
  for (let k = 0; k < rounds; k++) {
    const a = USUAL.map((_, i) => USUAL.map((__, j) => (i === j ? (i < free ? 1e-9 + (NOISE / SPREAD[i]) ** 2 : 1e12) : 0))), b = USUAL.map((v, i) => (SPREAD[i] < 9 ? (v - cam[i]) * (NOISE / SPREAD[i]) ** 2 : 0));
    const moved = STEP.map((d, i) => { const c = cam.slice(); c[i] += d; return c; });
    for (const { marks, top, beside } of list) {
      const now = offs(model, cam, sizes, marks, top, beside), next = moved.map((c) => offs(model, c, sizes, marks, top, beside));
      now.forEach((d, e) => {
        if (d === null) return;
        const row = next.map((o, i) => (d - o[e]) / STEP[i]), w = heavy(d);
        row.forEach((v, i) => { b[i] += w * v * d; row.forEach((u, j) => { a[i][j] += w * v * u; }); });
      });
    }
    cam = cam.map(((by) => (v, i) => v + by[i])(solve(a, b)));
  }
  return cam;
}
// The six sizes that fit best, near those the app draws.
function fitSizes(model, sizes, usual, sets) {
  const a = sizes.map((_, i) => sizes.map((__, j) => (i === j ? (NOISE / 0.1) ** 2 : 0))), b = sizes.map((v, i) => (usual[i] - v) * (NOISE / 0.1) ** 2), d = 1e-3;
  for (const { cam, list } of sets) for (const { marks, top, beside } of list) {
    const own = [...new Set(top.map((e) => e.size).filter((s) => s >= 0))];
    if (!own.length) continue;
    const now = offs(model, cam, sizes, marks, top, beside), next = own.map((s) => offs(model, cam, sizes.map((v, i) => (i === s ? v + d : v)), marks, top, beside));
    now.forEach((v, e) => {
      if (v === null) return;
      const row = next.map((o) => (v - o[e]) / d), w = heavy(v);
      row.forEach((p, i) => { b[own[i]] += w * p * v; row.forEach((q, j) => { a[own[i]][own[j]] += w * p * q; }); });
    });
  }
  return sizes.map(((by) => (v, i) => v + by[i])(solve(a, b)));
}

// What every piece would cost in every cell of a photo. Once it is known how far off an edge usually is on it
// (side.noise), one that lies much further from where any of them has it was measured wrong (a slanted look can
// hide the gap beside a sticker) and tells nothing, and a photo whose edges are all less exact counts for less.
const costsAt = (model, side, sizes) => model.cells.map((cell, j) => {
  const { noise, trust = 1 } = side, astray = noise ? ASTRAY * noise : Infinity;
  const all = cell.ways.map(({ i, r }) => offs(model, side.cam, sizes, side.edges[j], topOf(model, i, r), side.beside && side.beside[j]));
  const held = OUT.map((_, e) => side.edges[j][e] && all.some((d) => Math.abs(d[e]) < astray));
  return Float32Array.from(all, (d) => trust * d.reduce((sum, v, e) => sum + (v === null ? 0 : held[e] ? Math.min(MOST, COST * (v / LOOSE) ** 2) : MOST), 0));
});

// ---- The cube ------------------------------------------------------------------------------------

// images: six. Returns { ok, turns: a rotation (of GROUP) per piece, guess, doubts: the
// pieces that are not certain (none when the guess is about the whole cube), off, sizes } or { ok: false, why:
// 'missing' (photo: which) | 'fit' }.
export function readBigMirror(kind, images, step = () => {}) {
  const model = shapeModel(kind), pics = images.map((image) => small(image, SIDE)), paints = paintsOf(model, pics.map(thin)), usual = SHAPES[kind].planes.reduce((out, p) => {
    const a = p.n.findIndex((v) => Math.abs(v) > 0.5);
    out[a * 2 + (p.n[a] > 0 ? 1 : 0)] = p.d;
    return out;
  }, []);
  orbitsOf(model); // makes cellAt and wayAt
  const cuts = model.edges.slice(1, -1), ends = [Math.min(...usual), Math.max(...usual)];
  const mean = usual.reduce((s, v) => s + v, 0) / 6, sides = [];
  for (const [photo, pic] of pics.entries()) {
    let best = null;
    for (const { pose } of findCuts(pic, paints, cuts, ends)) {
      const edges = edgesOf(pic, model, pose), count = edges.flat().filter(Boolean).length;
      // The cuts alone first: what stands beside them is as good as level, and only how the cube lies and leans.
      const list = model.cells.map((c, j) => ({ marks: edges[j].map((m, e) => (c.slot[e >> 1] === (e % 2 ? -1 : 1) * (model.n - 1) ? null : m)), top: topOf(model, c.ways[0].i, c.ways[0].r) }));
      const flat = usual.map(() => model.level);
      const cam = fitCam(model, [...pose, ...USUAL.slice(4)], flat, list.map((l) => ({ ...l, top: [...l.top.slice(0, 4), { size: -1, at: model.level }] })), 4, 6);
      const cost = costsAt(model, { cam, edges }, usual).reduce((s, row) => s + Math.min(...row), 0) + 0.1 * (edges.length * 4 - count);
      if (!best || cost < best.cost) best = { cost, cam, edges, count };
    }
    if (!best || best.count < model.cells.length * 2.4) return { ok: false, why: 'missing', photo };
    sides.push(camerasOf(model, best, usual));
    step(photo + 1);
  }
  const most = STARTS[model.n];
  const starts = [], told = new Set(), reached = new Set();
  for (const end of joinShape(model, sides.map((ways) => ({ ways, costs: ways.map((s) => costsAt(model, s, usual)) })), WAYS, 3 * most)) {
    const key = end.laid.map((l) => [l.k, l.w, l.hold].join()).join(' ');
    if (!told.has(key) && told.add(key)) starts.push(end);
  }
  if (!starts.length) return { ok: false, why: 'fit' };
  // Layers of nearly one thickness look alike in more than one way of laying the photos; only the cameras
  // and sizes settled for each of them tell which is right.
  let best = null, close = 0, named = null; // named: the best of those whose sides have their names changed about
  for (const start of starts.slice(0, most)) {
    const own = sides.map((ways, k) => ({ ...ways[start.laid.find((l) => l.k === k).w] }));
    const got = settle(model, own, { ...start, laid: start.laid.map((l) => ({ ...l, w: 0 })) }, usual);
    if (renamed(got.sizes, usual)) { if (!named || got.end.off < named.end.off) named = got; continue; }
    if (!best || got.end.off < best.end.off) best = got;
    // Laid rightly beyond doubt, or well enough and come to from two ways.
    if (best.end.off < EXACT) { if (best.end.off < CLEAN || close++ === MORE) break; continue; }
    const same = got.end.turns.join() + got.end.laid.map((l) => l.k + ',' + l.hold).join(' ');
    if (got.end.off < 1.5 * EXACT && reached.has(same)) break;
    reached.add(same);
  }
  // The sizes the app draws are believed, but what fits with others as well leaves a doubt about the whole cube.
  const rival = !!named && (!best || named.end.off < best.end.off + NOISE / 2);
  if (!best || (named && named.end.off < best.end.off - NOISE / 2)) best = named;
  const { end, sizes } = best, drift = Math.max(...sizes.map((v, i) => Math.abs(v - usual[i])));
  if (end.off >= GOOD || drift >= DRIFT) return { ok: false, why: 'fit', off: end.off };
  const doubts = doubtsOf(model, best.sides, end, sizes);
  return { ok: true, turns: end.turns, off: end.off, sizes, doubts, guess: rival || doubts.length > 0 };
}

// Whether these sizes are nearer to the usual ones of other sides than to their own. Some of them are only 0.05 apart,
// so a cube a few turns from solved also fits as another cube, whose sides have each other's sizes.
function renamed(sizes, usual) {
  const away = (from) => Math.max(...sizes.map((v, i) => Math.abs(v - usual[from(i)]))), own = away((i) => i);
  for (const order of [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]) for (let over = 0; over < 8; over++)
    if (away((i) => order[i >> 1] * 2 + (i % 2 ^ (over >> (i >> 1) & 1))) < own) return true;
  return false;
}

// What stands beside every cell, for offs().
function neighbours(model, side, list) {
  list.forEach((c, j) => {
    const [x, y] = model.cells[j].slot;
    c.beside = OUT.map(([ox, oy]) => { const o = model.cellAt.get((x + 2 * ox) + ',' + (y + 2 * oy)); return o === undefined ? null : list[o].top[4]; });
  });
  side.beside = list.map((c) => c.beside);
}

// The cameras a photo may have been taken with, the best first. A higher piece and a nearer camera look much alike,
// so a camera fitted to wrong pieces can hold them for right: it is begun from each side a solved cube has as well.
function camerasOf(model, side, sizes) {
  const begun = [side], looks = new Set(), found = new Map();
  GROUP.forEach((g, h) => {
    const at = new Map(model.cube.cubies.map((c, i) => [rot(g, c.home).join(), i]));
    const list = model.cells.map((c, j) => ({ marks: side.edges[j], top: topOf(model, at.get([c.slot[0], c.slot[1], model.n - 1].join()), h) }));
    const high = list[0].top[4].size;
    if (looks.has(high) || !looks.add(high)) return;
    const own = { ...side };
    neighbours(model, own, list);
    own.cam = fitCam(model, side.cam, sizes, list, 4, 6);
    begun.push(own);
  });
  for (const one of begun) {
    const { key, cost, ...own } = alone(model, { ...one }, sizes);
    if (!found.has(key) || cost < found.get(key).cost) found.set(key, { cost, own });
  }
  return [...found.values()].sort((a, b) => a.cost - b.cost).slice(0, WAYS).map((f) => f.own);
}

// A photo by itself: in every cell the piece that fits it best, and the camera by those, by turns. Only how the
// cube lies and leans until the pieces stay the same: with more to choose the camera runs after wrong pieces.
function alone(model, side, sizes) {
  let key = '', cost = 0;
  for (const free of [6, USUAL.length]) {
    for (let k = 0, past = ''; k < 8; k++) {
      const costs = costsAt(model, side, sizes), took = costs.map((row) => row.indexOf(Math.min(...row)));
      key = took.join(); cost = costs.reduce((sum, row) => sum + Math.min(...row), 0);
      if (key === past) break;
      past = key;
      const list = model.cells.map((c, j) => ({ marks: side.edges[j], top: topOf(model, c.ways[took[j]].i, c.ways[took[j]].r) }));
      neighbours(model, side, list);
      side.cam = fitCam(model, side.cam, sizes, list, 3, free);
    }
  }
  return { ...side, key, cost };
}

// The pieces, the cameras and the sizes by turns, from one way of laying the photos, until nothing changes.
function settle(model, sides, end, usual) {
  let sizes = usual, past = '', had = Infinity;
  for (let round = 0; ; round++) {
    // Everything laid anew with the pieces that stand there.
    const at = new Map(end.turns.map((r, i) => [rot(GROUP[r], model.cube.cubies[i].home).join(), i]));
    const sets = end.laid.map((l) => {
      const back = GROUP[l.hold], list = model.cells.map((c, j) => {
        const slot = [0, 1, 2].map((a) => c.slot[0] * back[a] + c.slot[1] * back[3 + a] + c.slot[2] * back[6 + a]), i = at.get(slot.join());
        return { marks: sides[l.k].edges[j], top: topOf(model, i, turnNo(mul(back, GROUP[end.turns[i]]))) };
      });
      neighbours(model, sides[l.k], list);
      return { side: sides[l.k], list };
    });
    for (let k = 0; k < 3; k++) {
      for (const s of sets) s.cam = s.side.cam = fitCam(model, s.side.cam, sizes, s.list, 2);
      sizes = fitSizes(model, sizes, usual, sets);
    }
    const all = [];
    for (const s of sets) {
      const own = s.list.flatMap(({ marks, top, beside }) => offs(model, s.cam, sizes, marks, top, beside)).filter((d) => d !== null).map((d) => Math.min(0.15, Math.abs(d))).sort((a, b) => a - b);
      // How far off an edge usually is on this photo, whatever a few of them that were measured wrong say.
      s.side.noise = Math.max(QUIET, 1.5 * own[own.length >> 1]);
      all.push(...own);
    }
    end.noise = Math.min(...sides.map((s) => s.noise));
    for (const s of sides) s.trust = (end.noise / s.noise) ** 2;
    end.off = all.reduce((sum, d) => sum + d, 0) / all.length;
    const now = end.turns.join();
    if (now === past || round === ROUNDS || (end.off > 1.5 * EXACT && end.off > 0.92 * had)) return { end, sizes, sides };
    past = now; had = end.off;
    const next = joinShape(model, sides.map((s) => ({ ways: [{}], costs: [costsAt(model, s, sizes)] })), 1)[0];
    if (!next) return { end, sizes, sides };
    end = next;
  }
}
const turnNo = (m) => GROUP.findIndex((g) => g.every((v, i) => v === m[i]));

// The pieces in whose place another one that looks different could as well stand. Each piece exists once, so
// another one in a place means a round of pieces that all move on by one; it is a doubt when the cheapest such
// round costs less than PLAIN squares of what the edges are usually off, each on its own photo. A photo less exact
// than the best may have its camera fitted to a wrong piece, so what it says against another one counts for less.
function doubtsOf(model, sides, end, sizes) {
  const rows = new Map(end.laid.map((l) => [l.k, costsAt(model, sides[l.k], sizes)])), k = model.n - 1, out = [];
  const topsAt = (slot) => end.laid.filter((l) => rot(GROUP[l.hold], slot)[2] === k);
  const look = (slot, { i, r }) => topsAt(slot).map(({ hold }) => topOf(model, i, turnNo(mul(GROUP[hold], GROUP[r]))).map((e) => reach(e, sizes).toFixed(3))).join('|');
  const price = (slot, { i, r }) => topsAt(slot).reduce((sum, l) => {
    const at = rot(GROUP[l.hold], slot), j = model.cellAt.get(at[0] + ',' + at[1]);
    return sum + sides[l.k].trust * rows.get(l.k)[j][model.wayAt[j].get(i * 24 + turnNo(mul(GROUP[l.hold], GROUP[r])))];
  }, 0);
  const most = PLAIN * COST * (end.noise / LOOSE) ** 2;
  const where = new Map(end.turns.map((r, i) => [rot(GROUP[r], model.cube.cubies[i].home).join(), { i, r }]));
  for (const { pieces, core, slots } of orbitsOf(model)) {
    if (core) continue; // the middles of an odd cube are held by its axes, and so told by all the others
    const many = slots.length, held = slots.map((s) => where.get(s.slot.join())), no = new Map(held.map((h, a) => [h.i, a]));
    // over[a][b]: what the piece of place a costs in place b more than the one there; way: turned how.
    const over = pieces.map(() => new Float64Array(many).fill(Infinity)), way = pieces.map(() => []), other = Array(many).fill(Infinity);
    slots.forEach(({ slot, ways }, b) => {
      const now = price(slot, held[b]), mine = look(slot, held[b]);
      for (const w of ways) {
        const a = no.get(w.i), more = price(slot, w) - now;
        if (a === b) { if (w.r !== held[b].r && look(slot, w) !== mine) other[b] = Math.min(other[b], more); } // the same piece turned in its place
        else if (more < over[a][b]) { over[a][b] = more; way[a][b] = w; }
      }
    });
    const round = over.map((row, a) => row.map((v, b) => (a === b ? 0 : v)));
    for (let m = 0; m < many; m++) for (let a = 0; a < many; a++) for (let b = 0; b < many; b++) if (a !== b) round[a][b] = Math.min(round[a][b], round[a][m] + round[m][b]);
    slots.forEach(({ slot }, b) => {
      const mine = look(slot, held[b]);
      if (other[b] < most || held.some((_, a) => a !== b && over[a][b] + round[b][a] < most && look(slot, way[a][b]) !== mine)) out.push(held[b].i);
    });
  }
  return out;
}
