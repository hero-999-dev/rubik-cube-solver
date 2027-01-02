// Reads one angled photo of a cube (2x2 to 5x5) in which three faces meet at a corner, or two at an
// edge. Pure: takes pixels, knows nothing about files or the DOM.
//
// How: the picture is cut along the lines where red, green or blue change fast, and the patches
// left that are four-sided are stickers, perhaps. Two of them that lie edge to edge and are turned
// against each other the way two sides of a cube are (never two of one flat face) start a cube:
// they say where its three directions run in the picture. From there the cube is grown sticker by
// sticker, the camera (a full perspective one) being fitted anew after each round, so that a
// sticker is taken only where the cube says one must be. The cube is believed when it closes: as
// many rows on every face as on the others, nearly all of them seen, and all of them standing
// where one single camera puts them. A sticker not seen is read at its place when the place is of
// one even colour, and said to be a guess.
//
// The colours are named afterwards: see corner-colors.js.

export { nameCorner, DOUBT } from './corner-colors.js';

const PASSES = [1000, 1600]; // the longer side of the picture the search runs on; the second when the first sees no cube
const CUTS = [0.022, 0.035, 0.055, 0.085, 0.13]; // changes of colour (per pixel, of the log) tried as "fast"
const VALLEY = 0.55; // the body between stickers: at most this share as bright as what lies beside it
const REACH = 5;     // "beside": within this many pixels
const FOUR = 0.8;    // a patch fills at least this share of the four-sided outline drawn round it
const SIZES = [2, 3, 4, 5];
const FACES = ['U', 'R', 'F'];
const BUDGET = 9000; // how long (ms) a cube is looked for: a plain photo takes 2 to 3 s on a computer, more on a phone; a wall of coloured tiles would keep the search busy for far longer

// ---------- the picture ----------

// The picture at a size where its longer side is `long`: averaged down, or drawn larger.
export function resize({ data, width, height }, long) {
  const k = long / Math.max(width, height), w = Math.max(8, Math.round(width * k)), h = Math.max(8, Math.round(height * k));
  const mid = new Float32Array(w * height * 3), rgb = new Float32Array(w * h * 3);
  const weights = (from, to) => Array.from({ length: to }, (_v, i) => {
    const f = from / to, c = (i + 0.5) * f - 0.5, r = Math.max(1, f);
    const list = [];
    let sum = 0;
    for (let j = Math.ceil(c - r); j <= c + r; j++) {
      const weight = 1 - Math.abs(j - c) / r;
      if (weight <= 0) continue;
      list.push([Math.min(from - 1, Math.max(0, j)), weight]);
      sum += weight;
    }
    return list.map(([j, v]) => [j, v / sum]);
  });
  const across = weights(width, w), down = weights(height, h);
  for (let y = 0; y < height; y++)
    for (let x = 0; x < w; x++) {
      let r = 0, g = 0, b = 0;
      for (const [j, v] of across[x]) { const i = (y * width + j) * 4; r += data[i] * v; g += data[i + 1] * v; b += data[i + 2] * v; }
      const o = (y * w + x) * 3;
      mid[o] = r; mid[o + 1] = g; mid[o + 2] = b;
    }
  for (let y = 0; y < h; y++)
    for (const [j, v] of down[y])
      for (let x = 0, a = y * w * 3, o = j * w * 3; x < w * 3; x++) rgb[a + x] += mid[o + x] * v;
  return { rgb, w, h, k };
}

// How fast the colour changes at every pixel, and how bright it is beside the brightest near it.
function relief({ rgb, w, h }) {
  const n = w * h, steep = new Float32Array(n), bright = new Float32Array(n);
  const log = new Float32Array(n), row = new Float32Array(n), smooth = new Float32Array(n);
  for (let ch = 0; ch < 4; ch++) {
    for (let i = 0; i < n; i++) {
      const v = ch < 3 ? rgb[i * 3 + ch] : Math.max(rgb[i * 3], rgb[i * 3 + 1], rgb[i * 3 + 2]);
      log[i] = Math.log(v + (ch < 3 ? 30 : 12));
    }
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        row[i] = (log[x ? i - 1 : i] + log[i] + log[x < w - 1 ? i + 1 : i]) / 3;
      }
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        smooth[i] = (row[y ? i - w : i] + row[i] + row[y < h - 1 ? i + w : i]) / 3;
      }
    for (let y = 1; y < h - 1; y++)
      for (let x = 1; x < w - 1; x++) {
        const i = y * w + x, dx = smooth[i + 1] - smooth[i - 1], dy = smooth[i + w] - smooth[i - w];
        const s = (dx * dx + dy * dy) / 4;
        if (s > steep[i]) steep[i] = s;
      }
    if (ch === 3) bright.set(log);
  }
  for (let i = 0; i < n; i++) steep[i] = Math.sqrt(steep[i]);
  const top = highest(bright, w, h, REACH);
  return { steep, bright, top };
}

// The largest value within `by` pixels of every pixel, across and down.
function highest(field, w, h, by) {
  const across = new Float32Array(w * h), out = new Float32Array(w * h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let m = -Infinity;
      for (let k = Math.max(0, x - by), to = Math.min(w - 1, x + by); k <= to; k++) if (field[y * w + k] > m) m = field[y * w + k];
      across[y * w + x] = m;
    }
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let m = -Infinity;
      for (let k = Math.max(0, y - by), to = Math.min(h - 1, y + by); k <= to; k++) if (across[k * w + x] > m) m = across[k * w + x];
      out[y * w + x] = m;
    }
  return out;
}

// Wears a mask down by `by` pixels all round.
function wear(mask, w, h, by) {
  const across = new Uint8Array(w * h), out = new Uint8Array(w * h);
  for (let y = 0; y < h; y++)
    for (let x = 0, run = 0; x < w; x++) { run = mask[y * w + x] ? run + 1 : 0; if (run > 2 * by) across[y * w + x - by] = 1; }
  for (let x = 0; x < w; x++)
    for (let y = 0, run = 0; y < h; y++) { run = across[y * w + x] ? run + 1 : 0; if (run > 2 * by) out[(y - by) * w + x] = 1; }
  return out;
}

// ---------- four-sided patches ----------

const cross = (ax, ay, bx, by) => ax * by - ay * bx;

function hullOf(points) {
  const p = points.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const turn = (o, a, b) => cross(a[0] - o[0], a[1] - o[1], b[0] - o[0], b[1] - o[1]);
  const half = (list) => {
    const out = [];
    for (const q of list) { while (out.length >= 2 && turn(out[out.length - 2], out[out.length - 1], q) <= 0) out.pop(); out.push(q); }
    out.pop();
    return out;
  };
  return half(p).concat(half(p.slice().reverse()));
}
const areaOf = (poly) => poly.reduce((s, a, i) => { const b = poly[(i + 1) % poly.length]; return s + cross(a[0], a[1], b[0], b[1]); }, 0) / 2;

// The four-sided outline drawn round a convex one: its shortest-to-give-up sides go one by one, the
// sides beside each being drawn on until they meet. A sticker's rounded corners go first.
function fourSides(hull) {
  const lines = hull.map((a, i) => { const b = hull[(i + 1) % hull.length]; return { p: a, d: [b[0] - a[0], b[1] - a[1]] }; });
  const meet = (l, m) => {
    const c = cross(l.d[0], l.d[1], m.d[0], m.d[1]);
    if (c <= 1e-9 * Math.hypot(...l.d) * Math.hypot(...m.d)) return null;
    const t = cross(m.p[0] - l.p[0], m.p[1] - l.p[1], m.d[0], m.d[1]) / c;
    return [l.p[0] + l.d[0] * t, l.p[1] + l.d[1] * t];
  };
  const corners = hull.slice(); // corners[i]: where side i starts
  while (lines.length > 4) {
    let best = -1, least = Infinity, at = null;
    for (let i = 0; i < lines.length; i++) {
      const n = lines.length, m = meet(lines[(i + n - 1) % n], lines[(i + 1) % n]);
      if (!m) continue;
      const a = corners[i], b = corners[(i + 1) % n];
      const extra = Math.abs(cross(b[0] - a[0], b[1] - a[1], m[0] - a[0], m[1] - a[1]));
      if (extra < least) { least = extra; best = i; at = m; }
    }
    if (best < 0) return null;
    corners[(best + 1) % lines.length] = at;
    lines.splice(best, 1); corners.splice(best, 1);
  }
  return lines.length === 4 ? corners : null;
}

// Every side of a convex outline moved out by `by`.
function spread(quad, by) {
  const sides = quad.map((a, i) => {
    const b = quad[(i + 1) % 4], dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
    return { p: [a[0] + dy / len * by, a[1] - dx / len * by], d: [dx, dy] };
  });
  return quad.map((_a, i) => {
    const l = sides[(i + 3) % 4], m = sides[i], c = cross(l.d[0], l.d[1], m.d[0], m.d[1]);
    const t = cross(m.p[0] - l.p[0], m.p[1] - l.p[1], m.d[0], m.d[1]) / c;
    return [l.p[0] + l.d[0] * t, l.p[1] + l.d[1] * t];
  });
}

// The four-sided patches of a mask worn down by `by`.
function quadsOf(mask, w, h, by, out) {
  const n = w * h, seen = new Uint8Array(n), stack = new Int32Array(n), list = new Int32Array(n);
  const least = Math.max(30, n * 0.00006), most = n * 0.13;
  for (let start = 0; start < n; start++) {
    if (!mask[start] || seen[start]) continue;
    let top = 0, count = 0, edge = false, x0 = w, x1 = 0, y0 = h, y1 = 0;
    stack[top++] = start; seen[start] = 1;
    while (top) {
      const p = stack[--top], x = p % w, y = (p - x) / w;
      list[count++] = p;
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      if (x === 0 || y === 0 || x === w - 1 || y === h - 1) { edge = true; continue; }
      if (mask[p - 1] && !seen[p - 1]) { seen[p - 1] = 1; stack[top++] = p - 1; }
      if (mask[p + 1] && !seen[p + 1]) { seen[p + 1] = 1; stack[top++] = p + 1; }
      if (mask[p - w] && !seen[p - w]) { seen[p - w] = 1; stack[top++] = p - w; }
      if (mask[p + w] && !seen[p + w]) { seen[p + w] = 1; stack[top++] = p + w; }
    }
    if (edge || count < least || count > most) continue;
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
    if (Math.max(bw, bh) > 9 * Math.min(bw, bh)) continue;
    // Where every row and every column starts and ends: holes (a logo, a glint) do not count.
    const lo = new Int32Array(bh).fill(1e9), hi = new Int32Array(bh).fill(-1), up = new Int32Array(bw).fill(1e9), down = new Int32Array(bw).fill(-1);
    for (let i = 0; i < count; i++) {
      const x = list[i] % w, y = (list[i] - x) / w;
      if (x < lo[y - y0]) lo[y - y0] = x; if (x > hi[y - y0]) hi[y - y0] = x;
      if (y < up[x - x0]) up[x - x0] = y; if (y > down[x - x0]) down[x - x0] = y;
    }
    let rows = 0, cols = 0;
    const points = [];
    for (let y = 0; y < bh; y++) { rows += hi[y] - lo[y] + 1; points.push([lo[y] - 0.5, y + y0 - 0.5], [lo[y] - 0.5, y + y0 + 0.5], [hi[y] + 0.5, y + y0 - 0.5], [hi[y] + 0.5, y + y0 + 0.5]); }
    for (let x = 0; x < bw; x++) cols += down[x] - up[x] + 1;
    const full = Math.min(rows, cols);
    if (count < 0.55 * full) continue;
    const hull = hullOf(points), area = areaOf(hull);
    if (full < 0.86 * area - 0.5 * hull.length) continue;
    const four = fourSides(hull);
    if (!four) continue;
    const whole = areaOf(four);
    if (area < FOUR * whole) continue;
    const quad = spread(four, by + 1);
    const len = quad.map((a, i) => { const b = quad[(i + 1) % 4]; return Math.hypot(a[0] - b[0], a[1] - b[1]); });
    if (Math.min(...len) < 5 || Math.max(len[0], len[2]) > 1.8 * Math.min(len[0], len[2]) || Math.max(len[1], len[3]) > 1.8 * Math.min(len[1], len[3])) continue;
    out.push({ quad, area: areaOf(quad), x: quad.reduce((s, p) => s + p[0], 0) / 4, y: quad.reduce((s, p) => s + p[1], 0) / 4, good: area / whole * full / area, seen: 1 });
  }
}

// Patches by place: add one, or list the places in the list of those whose middle is within r of a point.
function byPlace(cell) {
  const list = [], grid = new Map(), at = (v) => Math.floor(v / cell);
  return {
    list,
    add(q) {
      const k = at(q.x) + at(q.y) * 1000;
      if (!grid.has(k)) grid.set(k, []);
      grid.get(k).push(list.push(q) - 1);
    },
    near(x, y, r) {
      const out = [];
      for (let gy = at(y - r); gy <= at(y + r); gy++)
        for (let gx = at(x - r); gx <= at(x + r); gx++)
          for (const i of grid.get(gx + gy * 1000) || []) if (Math.hypot(list[i].x - x, list[i].y - y) <= r) out.push(i);
      return out;
    },
  };
}

// All four-sided patches of the picture, the same one found by several cuts kept once.
export function findQuads(pic, until = Infinity) {
  const { w, h } = pic, n = w * h, { steep, bright, top } = relief(pic);
  const mask = new Uint8Array(n), all = [];
  const fall = Math.log(VALLEY), dark = Math.log(12 + 22);
  const cut = (keep) => {
    for (let i = 0; i < n; i++) mask[i] = keep(i) ? 1 : 0;
    for (const by of [1, 3]) quadsOf(wear(mask, w, h, by), w, h, by, all);
  };
  for (const limit of CUTS) if (performance.now() < until) cut((i) => steep[i] < limit && bright[i] > dark);
  cut((i) => bright[i] - top[i] > fall && steep[i] < 0.2 && bright[i] > dark);
  all.sort((a, b) => b.good - a.good);
  const kept = byPlace(20);
  for (const q of all) {
    const twins = kept.near(q.x, q.y, 0.12 * Math.sqrt(q.area)).filter((i) => kept.list[i].area < q.area * 1.35 && q.area < kept.list[i].area * 1.35);
    if (twins.length) kept.list[Math.min(...twins)].seen++; else kept.add(q);
  }
  kept.steep = steep; // how fast the colour changes: core/box-corner.js looks along its lines
  return kept;
}

// ---------- the camera ----------
// A point (x, y, z) of the cube, counted in stickers, stands in the picture at
// u = (a·p + ta) / (1 + c·p), v = (b·p + tb) / (1 + c·p).

const project = (P, p) => {
  const d = 1 + P[8] * p[0] + P[9] * p[1] + P[10] * p[2];
  return [(P[0] * p[0] + P[1] * p[1] + P[2] * p[2] + P[3]) / d, (P[4] * p[0] + P[5] * p[1] + P[6] * p[2] + P[7]) / d];
};

export function solve(A, b) {
  const n = b.length;
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
    if (Math.abs(A[p][i]) < 1e-12) return null;
    [A[i], A[p]] = [A[p], A[i]]; [b[i], b[p]] = [b[p], b[i]];
    for (let r = i + 1; r < n; r++) {
      const f = A[r][i] / A[i][i];
      if (!f) continue;
      for (let c = i; c < n; c++) A[r][c] -= f * A[i][c];
      b[r] -= f * b[i];
    }
  }
  for (let i = n - 1; i >= 0; i--) { for (let c = i + 1; c < n; c++) b[i] -= A[i][c] * b[c]; b[i] /= A[i][i]; }
  return b;
}

// The camera that puts the points where they were seen; few points say little about perspective, so
// it is held back a little. pairs: [[x, y, z], [u, v], weight].
function fitCamera(pairs, step) {
  let cx = 0, cy = 0;
  for (const [, u] of pairs) { cx += u[0]; cy += u[1]; }
  cx /= pairs.length; cy /= pairs.length;
  const A = Array.from({ length: 11 }, () => new Float64Array(11)), b = new Float64Array(11), row = new Float64Array(11);
  const add = (value, weight) => {
    for (let i = 0; i < 11; i++) if (row[i]) { const f = row[i] * weight; for (let j = 0; j < 11; j++) A[i][j] += f * row[j]; b[i] += f * value; }
  };
  for (const [p, at, weight] of pairs) {
    const u = (at[0] - cx) / step, v = (at[1] - cy) / step;
    row.fill(0); row[0] = p[0]; row[1] = p[1]; row[2] = p[2]; row[3] = 1; row[8] = -u * p[0]; row[9] = -u * p[1]; row[10] = -u * p[2]; add(u, weight);
    row.fill(0); row[4] = p[0]; row[5] = p[1]; row[6] = p[2]; row[7] = 1; row[8] = -v * p[0]; row[9] = -v * p[1]; row[10] = -v * p[2]; add(v, weight);
  }
  for (let i = 0; i < 11; i++) A[i][i] += i < 8 ? 1e-6 : 0.25;
  const s = solve(A, b);
  if (!s) return null;
  // Back to pixels.
  const P = Array.from(s);
  for (let i = 0; i < 3; i++) { P[i] = s[i] * step + cx * s[8 + i]; P[4 + i] = s[4 + i] * step + cy * s[8 + i]; }
  P[3] = s[3] * step + cx; P[7] = s[7] * step + cy;
  return P;
}

// Seen from far away a cube's three directions, as complex numbers of the picture, have squares
// that add up to nothing (Gauss); how far from it they are, 0 to 1.
function skew(X, Y, Z) {
  const re = [X, Y, Z].reduce((s, v) => s + v[0] * v[0] - v[1] * v[1], 0), im = [X, Y, Z].reduce((s, v) => s + 2 * v[0] * v[1], 0);
  return Math.hypot(re, im) / [X, Y, Z].reduce((s, v) => s + v[0] * v[0] + v[1] * v[1], 0);
}

// ---------- growing a cube ----------
// Two faces meet along the y axis: face 0 lies in z = 0 with cells (i, j) at x = i, y = j; face 1 in
// x = 0 with cells (i, j) at z = i, y = j; face 2, the third, in y = top with cells (i, j) at x = i,
// z = j. i counts away from the edge; j of the first two is free until the cube closes.
const place = (f, i, j, top) => (f === 0 ? [i, j, 0] : f === 1 ? [0, j, i] : [i, top, j]);
const keyOf = (f, i, j) => f * 10000 + (i + 50) * 100 + j + 50;

function cellCorners(P, f, i, j, top, s = 1) {
  const e = (1 - s) / 2, a = e, b = 1 - e;
  return [[a, a], [b, a], [b, b], [a, b]].map(([di, dj]) => project(P, place(f, i + di, j + dj, top)));
}

// How well a patch lies on a cell: the mean distance of its corners from the cell's, as a share of
// the cell's shorter side.
function matchCell(quad, corners) {
  const q = areaOf(corners) < 0 ? corners.slice().reverse() : corners;
  let best = Infinity, order = null;
  for (let turn = 0; turn < 4; turn++) {
    let sum = 0;
    for (let i = 0; i < 4; i++) sum += Math.hypot(quad[i][0] - q[(i + turn) % 4][0], quad[i][1] - q[(i + turn) % 4][1]);
    if (sum < best) { best = sum; order = turn; }
  }
  const short = Math.min(...q.map((a, i) => { const b = q[(i + 1) % 4]; return Math.hypot(a[0] - b[0], a[1] - b[1]); }));
  return { off: best / 4 / short, order, short };
}

class Cube {
  constructor(quads, near) { this.quads = quads; this.near = near; this.cells = new Map(); this.used = new Set(); this.top = 0; this.fill = 0.86; }

  put(f, i, j, q) { this.cells.set(keyOf(f, i, j), { f, i, j, q }); this.used.add(q); }

  // The camera from the stickers taken so far, their middles and their corners.
  fit() {
    const pairs = [];
    let step = 0;
    for (const { f, i, j, q } of this.cells.values()) {
      const quad = this.quads[q];
      step += Math.sqrt(quad.area);
      pairs.push([place(f, i + 0.5, j + 0.5, this.top), [quad.x, quad.y], 1]);
      if (!this.P) continue;
      const corners = cellCorners(this.P, f, i, j, this.top, this.fill);
      const flip = areaOf(corners) < 0, ref = flip ? corners.slice().reverse() : corners;
      const { order } = matchCell(quad.quad, corners);
      const e = (1 - this.fill) / 2, at = [[e, e], [1 - e, e], [1 - e, 1 - e], [e, 1 - e]];
      const own = flip ? at.slice().reverse() : at;
      for (let c = 0; c < 4; c++) { const [di, dj] = own[(c + order) % ref.length]; pairs.push([place(f, i + di, j + dj, this.top), quad.quad[c], this.cells.size < 5 ? 0.25 : 0.05]); }
    }
    this.step = step / this.cells.size;
    const P = fitCamera(pairs, this.step);
    if (P) this.P = P;
    return !!P;
  }

  // How large the stickers are against their cells, side against side.
  measureFill() {
    const list = [];
    for (const { f, i, j, q } of this.cells.values()) list.push(Math.sqrt(this.quads[q].area / Math.abs(areaOf(cellCorners(this.P, f, i, j, this.top)))));
    list.sort((a, b) => a - b);
    this.fill = Math.min(1, Math.max(0.6, list[list.length >> 1]));
  }

  // The patch lying on a cell, or -1.
  find(f, i, j, loose) {
    const corners = cellCorners(this.P, f, i, j, this.top, this.fill);
    if (corners.some((p) => !Number.isFinite(p[0]) || !Number.isFinite(p[1]))) return -1;
    const area = Math.abs(areaOf(corners));
    if (area < 20) return -1;
    const cx = corners.reduce((s, p) => s + p[0], 0) / 4, cy = corners.reduce((s, p) => s + p[1], 0) / 4;
    let best = -1, least = loose;
    for (const q of this.near(cx, cy, Math.sqrt(area) * 0.6)) {
      if (this.used.has(q)) continue;
      const quad = this.quads[q];
      if (quad.area < 0.45 * area || quad.area > 1.6 * area) continue;
      const { off } = matchCell(quad.quad, corners);
      const cost = off - 0.02 * Math.min(4, quad.seen);
      if (off < loose && cost < least) { least = cost; best = q; }
    }
    return best;
  }

  // Takes in the stickers beside those there are until no more is found. allow(f, i, j): the cells
  // that may be filled.
  grow(allow) {
    for (let round = 0; round < 14; round++) {
      const loose = this.cells.size < 4 ? 0.38 : 0.3;
      const want = new Map();
      for (const { f, i, j } of this.cells.values()) {
        for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) want.set(keyOf(f, i + di, j + dj), [f, i + di, j + dj]);
        if (i === 0 && f < 2) want.set(keyOf(1 - f, 0, j), [1 - f, 0, j]);
        if (this.third) {
          if (f < 2 && j === this.edge) want.set(f ? keyOf(2, 0, i) : keyOf(2, i, 0), f ? [2, 0, i] : [2, i, 0]);
          if (f === 2 && j === 0) want.set(keyOf(0, i, this.edge), [0, i, this.edge]);
          if (f === 2 && i === 0) want.set(keyOf(1, j, this.edge), [1, j, this.edge]);
        }
      }
      let more = 0;
      for (const [key, [f, i, j]] of want) {
        if (this.cells.has(key) || !allow(f, i, j)) continue;
        const q = this.find(f, i, j, loose);
        if (q >= 0) { this.put(f, i, j, q); more++; }
      }
      if (!this.fit()) return false;
      if (this.cells.size >= 4) this.measureFill();
      if (this.prune()) this.fit();
      if (!more) break;
    }
    return true;
  }

  // Lets go of stickers that stand off their cell by now.
  prune() {
    let gone = 0;
    if (this.cells.size < 5) return 0;
    for (const [key, { f, i, j, q }] of this.cells) {
      const { off } = matchCell(this.quads[q].quad, cellCorners(this.P, f, i, j, this.top, this.fill));
      if (off > 0.32) { this.cells.delete(key); this.used.delete(q); gone++; }
    }
    return gone;
  }

  directions(at) {
    const o = project(this.P, at);
    return [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((d) => { const p = project(this.P, [at[0] + d[0] * 0.5, at[1] + d[1] * 0.5, at[2] + d[2] * 0.5]); return [(p[0] - o[0]) * 2, (p[1] - o[1]) * 2]; });
  }

  // How far the stickers' middles stand from where the camera puts them, in sticker steps.
  residual() {
    let sum = 0;
    for (const { f, i, j, q } of this.cells.values()) {
      const p = project(this.P, place(f, i + 0.5, j + 0.5, this.top)), side = Math.sqrt(Math.abs(areaOf(cellCorners(this.P, f, i, j, this.top))));
      sum += ((p[0] - this.quads[q].x) ** 2 + (p[1] - this.quads[q].y) ** 2) / (side * side);
    }
    return Math.sqrt(sum / this.cells.size);
  }

  copy() {
    const c = new Cube(this.quads, this.near);
    Object.assign(c, { cells: new Map(this.cells), used: new Set(this.used), top: this.top, fill: this.fill, P: this.P.slice(), step: this.step, third: this.third, edge: this.edge });
    return c;
  }
}

// Pairs of patches lying edge to edge as two faces of a cube do.
export function* seeds(quads, near) {
  for (let q = 0; q < quads.length; q++) {
    const a = quads[q], size = Math.sqrt(a.area);
    for (const r of near(a.x, a.y, size * 2.2)) {
      if (r <= q) continue;
      const b = quads[r];
      for (let i = 0; i < 4; i++) {
        const a0 = a.quad[i], a1 = a.quad[(i + 1) % 4], ya = [a1[0] - a0[0], a1[1] - a0[1]], la = Math.hypot(...ya);
        for (let j = 0; j < 4; j++) {
          // The outlines run the same way round, so sides lying together run against each other.
          const b1 = b.quad[j], b0 = b.quad[(j + 1) % 4], yb = [b1[0] - b0[0], b1[1] - b0[1]], lb = Math.hypot(...yb);
          if (la > 1.3 * lb || lb > 1.3 * la) continue;
          if ((ya[0] * yb[0] + ya[1] * yb[1]) < 0.94 * la * lb) continue;
          const mx = (b0[0] + b1[0] - a0[0] - a1[0]) / 2, my = (b0[1] + b1[1] - a0[1] - a1[1]) / 2;
          const along = Math.abs(mx * ya[0] + my * ya[1]) / la, across = cross(ya[0], ya[1], mx, my) / la;
          if (along > 0.3 * la || Math.abs(across) > 0.45 * la) continue;
          // Away from the shared edge on each patch: from the middle of that side to the opposite one.
          const a2 = a.quad[(i + 2) % 4], a3 = a.quad[(i + 3) % 4], b2 = b.quad[(j + 2) % 4], b3 = b.quad[(j + 3) % 4];
          const X = [(a2[0] + a3[0] - a0[0] - a1[0]) / 2, (a2[1] + a3[1] - a0[1] - a1[1]) / 2];
          const Z = [(b2[0] + b3[0] - b0[0] - b1[0]) / 2, (b2[1] + b3[1] - b0[1] - b1[1]) / 2];
          const Y = [(ya[0] + yb[0]) / 2, (ya[1] + yb[1]) / 2];
          if (cross(...X, ...Y) * cross(...Y, ...Z) <= 0) continue;
          if (skew(X, Y, Z) > 0.3) continue;
          yield { q, r, X, Y, Z, a: [a0, a1, a2, a3], b: [b0, b1, b2, b3] };
        }
      }
    }
  }
}

// The cube in the patches, or { ok: false, reason }. late: time ran out before every start was tried.
function buildCube({ list: quads, near }, size = 0, until = Infinity) {
  let best = null, started = 0;
  const done = new Set(), ends = [];
  for (const s of seeds(quads, near)) {
    if (done.has(`${s.q} ${s.r}`)) continue;
    if (++started > 4000 || performance.now() > until) break;
    const cube = new Cube(quads, near), a = quads[s.q], b = quads[s.r];
    // A first camera from far away, from the two patches.
    const g = 1 / cube.fill, X = s.X.map((v) => v * g), Y = s.Y.map((v) => v * g), Z = s.Z.map((v) => v * g);
    const ox = (a.x - X[0] / 2 + b.x - Z[0] / 2) / 2 - Y[0] / 2, oy = (a.y - X[1] / 2 + b.y - Z[1] / 2) / 2 - Y[1] / 2;
    cube.P = [X[0], Y[0], Z[0], ox, X[1], Y[1], Z[1], oy, 0, 0, 0];
    cube.put(0, 0, 0, s.q); cube.put(1, 0, 0, s.r);
    if (!cube.fit()) continue;
    if (!cube.grow((f, i, j) => i >= 0 && i < 5 && j > -5 && j < 5)) continue;
    if (cube.cells.size < 5) continue;
    for (const c of cube.cells.values()) if (c.f === 0 && c.i === 0) { const o = cube.cells.get(keyOf(1, 0, c.j)); if (o) { done.add(`${c.q} ${o.q}`); done.add(`${o.q} ${c.q}`); } }
    const closed = close(cube, null, size ? [size] : SIZES);
    if (closed) ends.push(closed);
    if (closed && (!best || closed.score > best.score)) best = closed;
  }
  const over = performance.now() > until, late = started > 4000 || over;
  if (!best) return { ok: false, reason: over ? 'time' : started ? 'noCube' : 'noStickers', late };
  // Another cube in the picture, as good and somewhere else: which one is meant?
  const mids = (c) => [...c.cells.values()].map((v) => v.q);
  const own = new Set(mids(best));
  const rival = ends.find((c) => c !== best && c.score > 0.75 * best.score && !mids(c).some((q) => own.has(q)));
  return { ok: true, ...best, rival: !!rival, late };
}

// Finds the size of a grown pair of faces, adds the third face, and says how well the cube closes.
function close(cube, only = null, sizes = SIZES) {
  const windows = only ? only.slice() : [];
  const cells = [...cube.cells.values()];
  if (!only) for (const n of sizes)
    for (let j0 = -4; j0 + n <= 5; j0++) {
      const inside = cells.filter((c) => c.i < n && c.j >= j0 && c.j < j0 + n);
      const each = [0, 1].map((f) => inside.filter((c) => c.f === f).length);
      if (Math.min(...each) < n * n * 0.34) continue;
      const score = inside.length - (2 * n * n - inside.length) - 0.6 * (cells.length - inside.length);
      windows.push({ n, j0, score });
    }
  windows.sort((a, b) => b.score - a.score);
  let best = null;
  for (const { n, j0 } of windows.slice(0, 5)) {
    const c = cube.copy();
    let out = 0;
    for (const [key, v] of c.cells) if (v.i >= n || v.j < j0 || v.j >= j0 + n) { c.cells.delete(key); c.used.delete(v.q); out++; }
    if (!c.fit()) continue;
    // The third face stands at the end of the edge where it is turned to the camera.
    const turned = (y) => { const [X, Y, Z] = c.directions([0, y, 0]); const s = y === j0 ? 1 : -1; const sign = Math.sign(cross(...X, ...Y) * s); return { open: sign * cross(...Z, ...X), side: Math.abs(cross(...X, ...Y)) + Math.abs(cross(...Y, ...Z)) }; };
    const lo = turned(j0), hi = turned(j0 + n);
    const y = lo.open / lo.side >= hi.open / hi.side ? j0 : j0 + n, look = y === j0 ? lo : hi;
    c.top = y; c.edge = y === j0 ? j0 : j0 + n - 1;
    const share = look.open / look.side * 2; // how large a cell of the third face is against the others
    let third = 0;
    if (share > 0.08) {
      c.third = true;
      c.grow((f, i, j) => i >= 0 && i < n && (f === 2 ? j >= 0 && j < n : j >= j0 && j < j0 + n));
      third = [...c.cells.values()].filter((v) => v.f === 2).length;
      if (third < n * n * 0.34) {
        for (const [key, v] of c.cells) if (v.f === 2) { c.cells.delete(key); c.used.delete(v.q); }
        third = 0; c.fit();
      }
    }
    const faces = third ? 3 : 2, seen = c.cells.size;
    const score = seen - (faces * n * n - seen) - 0.6 * out;
    if (!best || score > best.score) best = { raw: cube, cells: c.cells, cube: c, n, j0, y, faces, share, score, out };
  }
  return best;
}

// ---------- the reading ----------

const MISSING = 0.34;  // the most of the stickers of a face that may be read without having been seen
const STRAY = 0.11;   // how far (in steps) the stickers may stand from where the camera puts them
const GROOVE = 0.12;  // how much the colour (in the log) must change on the way out of a sticker for its rim to be seen
const HIDDEN = 0.12;  // the most of all stickers that may be hidden by something
const UNEVEN = 0.16;  // how much the colour may change over a place no sticker was seen at

// The colour in the middle of a cell, and how even it is there.
function sample({ rgb, w, h }, P, f, i, j, top, fill) {
  const points = [], N = 9, half = 0.3 * fill;
  for (let a = 0; a < N; a++)
    for (let b = 0; b < N; b++) {
      const p = project(P, place(f, i + 0.5 + (a / (N - 1) - 0.5) * 2 * half, j + 0.5 + (b / (N - 1) - 0.5) * 2 * half, top));
      const x = Math.round(p[0]), y = Math.round(p[1]);
      if (!(x >= 0 && y >= 0 && x < w && y < h)) continue;
      const o = (y * w + x) * 3;
      points.push([rgb[o], rgb[o + 1], rgb[o + 2]]);
    }
  if (points.length < N * N * 0.7) return null;
  // The points burnt out are left aside when enough others are there; of the rest, the middle ones.
  const sum = (c) => c[0] + c[1] + c[2];
  const whole = points.filter((c) => Math.max(...c) < 250 || Math.min(...c) < 200 && Math.max(...c) < 254);
  const list = (whole.length >= points.length / 4 ? whole : points).sort((a, b) => sum(a) - sum(b));
  const from = list.length >> 2, part = list.slice(from, list.length - from);
  const color = [0, 1, 2].map((k) => part.reduce((s, c) => s + c[k], 0) / part.length);
  const logs = points.map((c) => c.map((v) => Math.log(v + 30)));
  const mean = [0, 1, 2].map((k) => logs.reduce((s, c) => s + c[k], 0) / logs.length);
  const uneven = Math.sqrt(logs.reduce((s, c) => s + ((c[0] - mean[0]) ** 2 + (c[1] - mean[1]) ** 2 + (c[2] - mean[2]) ** 2) / 3, 0) / logs.length);
  return { color, uneven, burnt: 1 - whole.length / points.length };
}

// Whether a sticker's own rim is seen round a cell where no patch was found: on the way out over each
// of its four sides the colour must change, on most of the ways, by far more than it does inside.
// Bare table or skin where a sticker would have to be shows no such rim.
function rimmed({ rgb, w, h }, P, f, i, j, top, got) {
  const need = Math.max(GROOVE, 2.2 * got.uneven), own = got.color.map((v) => Math.log(v + 30));
  let sides = 0;
  for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    let hit = 0;
    for (const s of [-0.24, -0.12, 0, 0.12, 0.24]) {
      let most = 0;
      for (let t = 0.36; t <= 0.62; t += 0.02) {
        const p = project(P, place(f, i + 0.5 + di * t + dj * s, j + 0.5 + dj * t + di * s, top)), x = Math.round(p[0]), y = Math.round(p[1]);
        if (!(x >= 0 && y >= 0 && x < w && y < h)) { most = 1; break; }
        const o = (y * w + x) * 3;
        most = Math.max(most, Math.hypot(Math.log(rgb[o] + 30) - own[0], Math.log(rgb[o + 1] + 30) - own[1], Math.log(rgb[o + 2] + 30) - own[2]) / 1.732);
      }
      if (most > need) hit++;
    }
    if (hit >= 4) sides++;
  }
  return sides;
}

// image: { data (RGBA bytes), width, height }; size: how many stickers a side the cube has, when
// that is known (else it is found out, which with a small cube can go wrong: the picture may show
// only a part of a larger one); quick: only the first, smaller, look at the picture; ms: how long
// to look.
// Returns { ok: false, reason, late } or { ok: true, n, faces, touch, partial, sizeSure, late, ... }.
// faces: two or three faces { face, quad, cells }. Three are named U, R and F, the way they stand
// round the corner URF; U is the one the corner's steepest edge hangs down from, which is mostly but
// not always the one highest in the picture, so on the screen point at its quad and never call it
// "the top". Two are F and R, F on the left when their edge is held upright. The letters are places
// in the picture, not the cube's own faces: which those are the colours in the middles say.
// A face's cells are its n² stickers row by row in the order the app keeps a face in (U seen from
// above with F below it, F and R from the front with U above them), each { x, y: its middle in the
// picture, found: whether the sticker was seen, hidden: whether something lies over it, rgb: its
// colour, uneven: how much that changes over it, burnt: how much of it the light burnt out };
// quad: the corners of the face, those of its first row first, clockwise.
// touch: which row or column of one face lies along which of another.
// partial: a third face seems to be there but could not be read.
// sizeSure: false for a 2x2 nobody said is one: it may be a part of a 3x3 seen in part, so ask.
// late: time ran out before the whole picture was looked through.
// reasons: time (it ran out before any cube was found: there may well be one), noStickers, noCube,
// size (rows do not agree), hidden (too little of a face is seen, or
// something lies over a sticker), bent (the stickers do not stand as on one cube: a turned layer),
// two (two cubes, none of them plainly the one meant).
export function findCorner(image, { quick = false, size = 0, ms = BUDGET } = {}) {
  const start = performance.now(), until = start + ms;
  let out = null;
  // The picture was not looked through to the end: no cube seen in it says nothing then.
  const cutShort = () => { out.late = true; if (out.reason === 'noCube' || out.reason === 'noStickers') out.reason = 'time'; };
  for (const long of quick ? PASSES.slice(0, 1) : PASSES) {
    if (out && long > 1.4 * Math.max(image.width, image.height)) break;
    // The second look takes longer than the first: with less time left than that took, it is of no use.
    if (out && (performance.now() - start) * 2 > ms) { cutShort(); break; }
    const pic = resize(image, long);
    const got = readCorner(pic, findQuads(pic, until), { size, until });
    if (!out || got.ok && (!out.ok || got.faces.length > out.faces.length)) out = got;
    else if (got.late) cutShort();
    if (out.ok && out.faces.length === 3) break;
  }
  if (out.ok) out.sizeSure = size === out.n || out.n > 2;
  return out;
}

// Whether the cube goes on beyond the size it was given: a whole layer of places next to it that look
// like stickers too, as when only the middle of a larger cube was found.
function goesOn(pic, got) {
  const { cube, n, j0, y, faces, raw } = got, range = Array.from({ length: n }, (_, k) => k);
  const beyond = y === j0 ? j0 + n : j0 - 1, layers = [
    range.map((k) => [0, n, j0 + k]), range.map((k) => [1, n, j0 + k]),
    [...range.map((k) => [0, k, beyond]), ...range.map((k) => [1, k, beyond])],
  ];
  if (faces === 3) { for (const k of range) { layers[0].push([2, n, k]); layers[1].push([2, k, n]); } }
  return layers.some((layer) => layer.filter(([f, i, j]) => {
    if (f < 2 && raw.cells.has(keyOf(f, i, j))) return true;
    const s = sample(pic, cube.P, f, i, j, cube.top, cube.fill);
    return s && s.uneven < UNEVEN && rimmed(pic, cube.P, f, i, j, cube.top, s) === 4;
  }).length >= layer.length / (n === 2 ? 4 : 2));
}

function readCorner(pic, quads, { size, until }) {
  let got = buildCube(quads, size, until);
  while (!size && got.ok && goesOn(pic, got)) {
    const n = got.n + 1;
    const wider = n > 5 ? null : close(got.raw, [{ n, j0: got.j0 }, { n, j0: got.j0 - 1 }]);
    if (!wider) return { ok: false, reason: 'size', n: got.n, late: got.late };
    got = { ok: true, rival: got.rival, late: got.late, ...wider };
  }
  if (!got.ok) return got;
  const { cube, n, j0, y, faces: count, late } = got, seen = cube.cells, stray = cube.residual();
  const fail = (reason) => ({ ok: false, reason, n, stray, late });
  if (got.rival) return fail('two');
  if (stray > STRAY) return fail('bent');
  if (got.out > 2) return fail('size');
  const [X, Y, Z] = cube.directions([n / 2, j0 + n / 2, n / 2]);
  if (skew(X, Y, Z) > 0.3) return fail('bent');
  // What there is at every place: a sticker seen, a place with a sticker's rim round it, or something
  // that hides it. The third face is looked at even when no patch of it was found.
  const looked = new Map();
  let faceCount = count;
  for (let f = 0; f < 3; f++) {
    if (f === 2 && count === 2 && got.share < 0.15) break;
    const js = f < 2 ? j0 : 0, state = [];
    let good = 0;
    for (let a = 0; a < n; a++) {
      state.push([]);
      for (let b = 0; b < n; b++) {
        const key = keyOf(f, a, js + b), got1 = sample(pic, cube.P, f, a, js + b, cube.top, cube.fill), found = seen.has(key);
        const rim = found ? 4 : got1 ? rimmed(pic, cube.P, f, a, js + b, cube.top, got1) : 0;
        const is = found ? 2 : got1 && rim >= 3 ? 1 : 0;
        if (is) good++;
        state[a].push(is);
        looked.set(key, { got: got1, is });
      }
    }
    const lines = state.every((_r, a) => state[a].some(Boolean) && state.some((r) => r[a])), sure = good >= n * n * (1 - MISSING);
    if (f === 2 && count === 2) { if (lines && sure) faceCount = 3; continue; }
    // Every row and column of every face must show a sticker, or its size is only a guess.
    if (!lines) return fail('size');
    if (!sure) return fail('hidden');
  }
  // The cube's own directions, from the corner (or the edge) where the faces meet.
  const base = y === j0 ? 1 : -1; // along the edge, away from the third face
  const at = (f, i, j) => { // cell (i, j) counted from the corner on each face
    if (f === 2) return [f, i, j];
    return [f, i, base > 0 ? j0 + j : j0 + n - 1 - j];
  };
  // axes: face 0 holds x and y, face 1 z and y, face 2 x and z. Clockwise in the picture?
  const dir = cube.directions([0, y, 0]), away = [dir[0], dir[1].map((v) => v * base), dir[2]];
  // Face opposite each axis: x -> face 1 (zy), y -> face 2 (xz), z -> face 0 (xy).
  const across = [1, 2, 0];
  // Seen from outside, the axes x, y, z run round the corner clockwise or against it.
  const clockwise = cross(...away[0], ...away[1]) > 0; // y points down in a picture: positive is clockwise
  // Round the corner URF, the axes that lead away from it: along U|F to the left (L), along R|U to
  // the back (B), along F|R down (D). In the picture clockwise from the top left: L, B, D.
  let order = clockwise ? [0, 1, 2] : [0, 2, 1];
  if (faceCount === 3) {
    // D is the axis pointing down most: then U, which lies across from it, is mostly the highest.
    const down = order.slice().sort((a, b) => away[b][1] / Math.hypot(...away[b]) - away[a][1] / Math.hypot(...away[a]))[0];
    while (order[2] !== down) order = [order[1], order[2], order[0]];
  } else {
    // Two faces along the y axis: that is the edge F|R, held upright.
    while (order[2] !== 1) order = [order[1], order[2], order[0]];
  }
  let [L, B, D] = order;
  const faceAxes = { U: [L, B], R: [B, D], F: [L, D] };
  const flipTwo = faceCount === 2 && away[1][1] < 0; // the third face, unseen, lies below: turn the cube over
  const read = (letter, r, c) => {
    // How far row r, column c of the face lies from the corner along each axis.
    const go = [0, 0, 0];
    if (letter === 'U') { go[L] = n - 1 - c; go[B] = n - 1 - r; }
    if (letter === 'F') { go[L] = n - 1 - c; go[D] = r; }
    if (letter === 'R') { go[B] = c; go[D] = r; }
    return go;
  };
  const cellAt = (f, go) => (f === 0 ? at(0, go[0], go[1]) : f === 1 ? at(1, go[2], go[1]) : at(2, go[0], go[2]));
  const wanted = faceCount === 3 ? FACES : ['F', 'R'];
  const faces = [];
  let veiled = 0;
  for (const letter of wanted) {
    // Turned over (half a turn about the axis towards the viewer), F and R change places.
    const from = flipTwo ? (letter === 'F' ? 'R' : 'F') : letter;
    const missing = [L, B, D].find((a) => !faceAxes[from].includes(a)), f = across[missing];
    const cells = [];
    for (let r = 0; r < n; r++)
      for (let c = 0; c < n; c++) {
        const go = flipTwo ? read(from, n - 1 - r, n - 1 - c) : read(from, r, c);
        const [ff, i, j] = cellAt(f, go), key = keyOf(ff, i, j);
        const mid = project(cube.P, place(ff, i + 0.5, j + 0.5, cube.top)), { got: got1, is } = looked.get(key);
        const hidden = !got1 || (is === 0) || (is === 1 && got1.uneven > UNEVEN);
        if (hidden) veiled++;
        cells.push({ x: mid[0] / pic.k, y: mid[1] / pic.k, found: is === 2, hidden, rgb: got1 ? got1.color : [0, 0, 0], uneven: got1 ? got1.uneven : 1, burnt: got1 ? got1.burnt : 0 });
      }
    // The corners of the face, from the outer corners of its corner cells.
    const corner = (r, c) => { // how far the corner of the face lies from the cube's, along each axis
      const go = flipTwo ? read(from, r ? -0.5 : n - 0.5, c ? -0.5 : n - 0.5) : read(from, r ? n - 0.5 : -0.5, c ? n - 0.5 : -0.5);
      const [ff, i, j] = cellAt(f, go);
      return project(cube.P, place(ff, i + 0.5, j + 0.5, cube.top)).map((v) => v / pic.k);
    };
    const quad = [corner(0, 0), corner(0, 1), corner(1, 1), corner(1, 0)];
    faces.push({ face: letter, quad, cells });
  }
  if (veiled > HIDDEN * wanted.length * n * n) return fail('hidden');
  const touch = faceCount === 3
    ? [{ a: 'U', edgeA: 'bottom', b: 'F', edgeB: 'top' }, { a: 'U', edgeA: 'right', b: 'R', edgeB: 'top', reversed: true }, { a: 'F', edgeA: 'right', b: 'R', edgeB: 'left' }]
    : [{ a: 'F', edgeA: 'right', b: 'R', edgeB: 'left' }];
  return { ok: true, n, faces, touch, stray, late, hidden: veiled, partial: faceCount === 2 && got.share > 0.15, guessed: faces.flatMap((f) => f.cells).filter((c) => !c.found).length };
}

