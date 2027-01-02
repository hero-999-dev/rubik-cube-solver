// Finds a box puzzle (2x2x3, 2x3x3, 3x3x4, 3x4x4, 3x5x5) in a photo taken from a corner, three faces
// meeting at the corner nearest the camera. Pure: takes pixels, knows nothing about files or the DOM.
//
// Unlike core/corner.js, which finds a cube of any size, the puzzle is known here, and so is how many
// cells lie along each of its edges. What is not known is how wide each layer is (the outer layers of a
// real 3x5x5 are nearly twice as wide as the ones between), and on a puzzle without stickers two cells of
// one colour show hardly a line between them. So the box is fitted as a whole: two patches that meet
// along an edge are taken for the corner piece and say how the camera stands; every four-sided patch
// that lies on the grid then (a cell, or a run of cells that look like one) is taken in, and camera and
// widths are fitted again, until nothing changes. The box is believed when enough of its lines are seen.
//
// The box here has its nearest corner at 0, and its three axes run away from there: axis 0 is the one
// with another count than the two alike. Face a is the one that lies across axis a.

import { resize, findQuads, seeds, solve } from './corner.js';

const LONG = 1000;       // the longer side of the picture the search runs on
const FAR = 0.8;         // the focal length of a phone, in longer sides of its picture (0.7 for its plain camera)
const PARAMS = 12;       // turn (3), shift (3), focal length, length of an odd cell, widths (3), rim
const REST = [0, 0, 0, 0, 0, 0, 0.35, 0.12, 0.35, 0.35, 0.35, 0.05]; // how far each may stray from its usual value (0: freely)
const RIM = 0.05;        // a sticker's usual distance from the edge of its cell
const INNER = [0, -0.5];  // how wide the layers between are beside the outer ones (in the log): as wide, or six tenths
const LINES = 0.62;      // the least share of the lines of the grid that must be seen
const FACE_LINES = 0.4;  // and of any one face
const ALMOST = 0.5;       // less than that is no box puzzle of any size
const PAST = 0.6;        // this share of the rows with a cell past the edge: the puzzle has more layers
const PLAIN = 0.92;      // so many of them seen, and it is this size for certain
const BUDGET = 30000;    // ms for the box, and as long again for the other sizes: a slow or busy computer needs six times a free one's 3 s
const PATCHES = 45000;   // ms for the patches before: on a busy computer they must not eat the time of the rest

const mulM = (a, b) => {
  const c = new Array(9);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) c[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j];
  return c;
};
function turnBy(x, y, z) {
  const t = Math.hypot(x, y, z);
  if (t < 1e-12) return [1, 0, 0, 0, 1, 0, 0, 0, 1];
  const a = x / t, b = y / t, c = z / t, s = Math.sin(t), k = Math.cos(t), v = 1 - k;
  return [v * a * a + k, v * a * b - s * c, v * a * c + s * b, v * a * b + s * c, v * b * b + k, v * b * c - s * a, v * a * c - s * b, v * b * c + s * a, v * c * c + k];
}

// Where the lines across an axis of n cells lie: the outer layers are alike, and so are the ones under them.
function linesOf(n, unit, s, t) {
  const widths = n === 2 ? [1, 1] : n === 3 ? [1, s, 1] : n === 4 ? [1, s, s, 1] : [1, s, t, s, 1];
  const out = [0];
  for (const w of widths) out.push(out.at(-1) + w * unit);
  return out;
}

// A box as fitted: { R, v } — R the turn, v the rest (see PARAMS).
class Box {
  constructor(n, w, h, inner = 0) {
    this.n = n; this.usual = [0, 0, 0, 0, 0, inner, inner, inner, RIM]; this.cx = w / 2; this.cy = h / 2; this.long = Math.max(w, h);
    this.R = [1, 0, 0, 0, 1, 0, 0, 0, 1];
    this.v = [0, 0, 5, 0, 0, inner, inner, inner, RIM]; // tx, ty, tz, focal, odd, width of odd, widths of even (2), rim
  }
  copy() { const b = Object.assign(Object.create(Box.prototype), this); b.R = this.R.slice(); b.v = this.v.slice(); return b; }
  grid() {
    const { n, v } = this, e = Math.exp(v[6]), f = Math.exp(v[7]);
    const even = linesOf(n[1], 1, e, f);
    return [linesOf(n[0], Math.exp(v[4]), Math.exp(v[5]), 1), even, even];
  }
  focal() { return this.long * FAR * Math.exp(this.v[3]); }
  // Where a point of the box stands in the picture.
  at(p) {
    const { R, v } = this, f = this.focal();
    const z = R[6] * p[0] + R[7] * p[1] + R[8] * p[2] + v[2];
    return [this.cx + f * (R[0] * p[0] + R[1] * p[1] + R[2] * p[2] + v[0]) / z, this.cy + f * (R[3] * p[0] + R[4] * p[1] + R[5] * p[2] + v[1]) / z];
  }
  // The point of face a seen at a point of the picture: [along the next axis, along the one after].
  back(a) {
    const { R, v } = this, f = this.focal(), b = (a + 1) % 3, c = (a + 2) % 3;
    const H = [f * R[b] + this.cx * R[6 + b], f * R[c] + this.cx * R[6 + c], f * v[0] + this.cx * v[2],
      f * R[3 + b] + this.cy * R[6 + b], f * R[3 + c] + this.cy * R[6 + c], f * v[1] + this.cy * v[2],
      R[6 + b], R[6 + c], v[2]];
    const m = [H[4] * H[8] - H[5] * H[7], H[2] * H[7] - H[1] * H[8], H[1] * H[5] - H[2] * H[4],
      H[5] * H[6] - H[3] * H[8], H[0] * H[8] - H[2] * H[6], H[2] * H[3] - H[0] * H[5],
      H[3] * H[7] - H[4] * H[6], H[1] * H[6] - H[0] * H[7], H[0] * H[4] - H[1] * H[3]];
    return ([x, y]) => { const w = m[6] * x + m[7] * y + m[8]; return [(m[0] * x + m[1] * y + m[2]) / w, (m[3] * x + m[4] * y + m[5]) / w]; };
  }
  // Whether the three faces look at the camera, and the box stands in front of it.
  facing() {
    const { R, v } = this;
    if (v[2] < 1) return false;
    // The outward normal of face a is −axis a; the camera stands at 0, the corner at t.
    for (let a = 0; a < 3; a++) if (R[a] * v[0] + R[3 + a] * v[1] + R[6 + a] * v[2] < 0.03 * Math.hypot(v[0], v[1], v[2])) return false;
    return true;
  }
  moved(d) {
    const b = this.copy();
    b.R = mulM(turnBy(d[0], d[1], d[2]), this.R);
    for (let i = 0; i < 9; i++) b.v[i] += d[3 + i];
    return b;
  }
  // pairs: { a, i, j, si, sj, u, w } — on face a the corner of a patch lies at line i of the next axis and
  // line j of the one after, moved in by the rim towards si, sj; seen at u; w: weight (one over a cell's
  // size in the picture). Or { a, x, i, y, along, u, w } — the line i across axis x of face a passes, `along`
  // cells along axis y, by the point u: only the distance across the line counts (nx, ny: its normal).
  offs(pairs) {
    const g = this.grid(), rim = this.v[8], out = new Float64Array(pairs.length * 2 + 9), p = [0, 0, 0];
    pairs.forEach((q, k) => {
      if (q.line) {
        p[q.a] = 0; p[q.x] = g[q.x][q.i]; p[q.y] = q.along;
        const at = this.at(p);
        out[2 * k] = ((at[0] - q.u[0]) * q.nx + (at[1] - q.u[1]) * q.ny) * q.w;
        return;
      }
      const b = (q.a + 1) % 3, c = (q.a + 2) % 3;
      p[q.a] = 0; p[b] = g[b][q.i] + q.si * rim; p[c] = g[c][q.j] + q.sj * rim;
      const at = this.at(p);
      out[2 * k] = (at[0] - q.u[0]) * q.w; out[2 * k + 1] = (at[1] - q.u[1]) * q.w;
    });
    for (let i = 0; i < 9; i++) if (REST[3 + i]) out[pairs.length * 2 + i] = 0.06 * (this.v[i] - this.usual[i]) / REST[3 + i];
    return out;
  }
  fit(pairs, rounds = 12) {
    let now = this, r = now.offs(pairs), damp = 1e-3;
    // Far-off corners pull less (Huber).
    const heavy = (e) => { const s = new Float64Array(e.length).fill(1); for (let k = 0; k < pairs.length; k++) { const d = Math.hypot(e[2 * k], e[2 * k + 1]); if (d > 0.08) s[2 * k] = s[2 * k + 1] = 0.08 / d; } return s; };
    const sum = (e, s) => { let t = 0; for (let i = 0; i < e.length; i++) t += s[i] * e[i] * e[i]; return t; };
    for (let round = 0; round < rounds; round++) {
      const s = heavy(r), J = [];
      for (let i = 0; i < PARAMS; i++) {
        const d = new Float64Array(PARAMS), step = i >= 3 && i < 6 ? 1e-4 * now.v[2] : 1e-4;
        d[i] = step;
        const e = now.moved(d).offs(pairs);
        for (let k = 0; k < e.length; k++) e[k] = (e[k] - r[k]) / step;
        J.push(e);
      }
      const A = J.map((x) => J.map((y) => { let t = 0; for (let k = 0; k < r.length; k++) t += s[k] * x[k] * y[k]; return t; }));
      const b = J.map((x) => { let t = 0; for (let k = 0; k < r.length; k++) t -= s[k] * x[k] * r[k]; return t; });
      const was = sum(r, s);
      let better = false;
      for (let go = 0; go < 6; go++) {
        const d = solve(A.map((row, i) => { const c = row.slice(); c[i] += damp * (row[i] + 1e-9) + 1e-12; return c; }), b.slice());
        if (!d) return null;
        const next = now.moved(d), e = next.v[2] > 0.5 ? next.offs(pairs) : null, t = e ? sum(e, s) : Infinity;
        if (t < was) { better = was - t > 1e-7 * was + 1e-12; now = next; r = e; damp = Math.max(1e-7, damp / 5); break; }
        damp *= 8;
      }
      if (!better) break;
    }
    let off = 0;
    for (let k = 0; k < pairs.length; k++) off += Math.hypot(r[2 * k], r[2 * k + 1]);
    now.off = off / pairs.length;
    return now;
  }
}

// The box a corner piece would belong to: three points of it in the picture away from the corner o, along
// axes that follow each other as those of the box do. points: [x, y, z in cells, picture point].
function start(n, w, h, inner, o, axes, points) {
  const box = new Box(n, w, h, inner);
  let c = 0, s = 0, len = 0;
  axes.forEach((v, i) => { const t = Math.atan2(v[1], v[0]) - i * 2 * Math.PI / 3; c += Math.cos(t); s += Math.sin(t); len += Math.hypot(...v) / 3; });
  const turn = Math.atan2(s, c), out = Math.sqrt(2 / 3), deep = Math.sqrt(1 / 3);
  for (let i = 0; i < 3; i++) { const t = turn + i * 2 * Math.PI / 3; box.R[i] = out * Math.cos(t); box.R[3 + i] = out * Math.sin(t); box.R[6 + i] = deep; }
  const f = box.focal(), z = f * out / len;
  box.v[0] = (o[0] - box.cx) * z / f; box.v[1] = (o[1] - box.cy) * z / f; box.v[2] = z;
  const pairs = points.map(([a, i, j, u]) => ({ a, i, j, si: i ? -1 : 1, sj: j ? -1 : 1, u, w: 1 / len }));
  const got = box.fit(pairs, 15);
  return got && got.facing() && got.off < 0.12 ? got : null;
}

// Every patch that lies on the grid of a face: { q, a, box: [i0, i1, j0, j1] }.
function onGrid(box, quads, tol, reach) {
  const g = box.grid(), rim = box.v[8], out = [], n = box.n;
  const back = [0, 1, 2].map((a) => box.back(a));
  const snap = (lines, v, side) => {
    let best = 0;
    for (let i = 1; i < lines.length; i++) if (Math.abs(lines[i] + side * rim - v) < Math.abs(lines[best] + side * rim - v)) best = i;
    const next = Math.min(best ? lines[best] - lines[best - 1] : Infinity, best < lines.length - 1 ? lines[best + 1] - lines[best] : Infinity);
    return [best, (v - lines[best] - side * rim) / next];
  };
  quads.forEach((q, k) => {
    let best = null;
    for (let a = 0; a < 3; a++) {
      const p = q.quad.map(back[a]), b = (a + 1) % 3, c = (a + 2) % 3;
      const mid = [0, 1].map((x) => p.reduce((s, r) => s + r[x], 0) / 4);
      if (!(mid[0] > 0 && mid[1] > 0 && mid[0] < g[b][n[b]] && mid[1] < g[c][n[c]])) continue;
      const cells = p.map((r) => { const si = r[0] < mid[0] ? 1 : -1, sj = r[1] < mid[1] ? 1 : -1; const [i, di] = snap(g[b], r[0], si), [j, dj] = snap(g[c], r[1], sj); return { i, j, si, sj, d: Math.hypot(di, dj) }; });
      const worst = Math.max(...cells.map((x) => x.d));
      if (worst > tol || best && worst > best.worst) continue;
      const i0 = Math.min(...cells.map((x) => x.i)), i1 = Math.max(...cells.map((x) => x.i)), j0 = Math.min(...cells.map((x) => x.j)), j1 = Math.max(...cells.map((x) => x.j));
      if (i0 === i1 || j0 === j1 || i0 > reach || j0 > reach) continue;
      if (!cells.every((x) => x.i === (x.si > 0 ? i0 : i1) && x.j === (x.sj > 0 ? j0 : j1))) continue;
      if (new Set(cells.map((x) => x.si * 3 + x.sj)).size < 4) continue;
      best = { q: k, a, i0, i1, j0, j1, worst, cells };
    }
    if (best) out.push(best);
  });
  return out;
}
const pairsOf = (on, quads) => on.flatMap((o) => {
  const w = Math.sqrt((o.i1 - o.i0) * (o.j1 - o.j0) / quads[o.q].area);
  return o.cells.map((c, k) => ({ a: o.a, i: c.i, j: c.j, si: c.si, sj: c.sj, u: quads[o.q].quad[k], w }));
});

// The share of the lines of each face that a patch ends at.
function linesSeen(box, on) {
  const n = box.n;
  return [0, 1, 2].map((a) => {
    const nb = n[(a + 1) % 3], nc = n[(a + 2) % 3], hit = new Set();
    for (const o of on) {
      if (o.a !== a) continue;
      for (let j = o.j0; j < o.j1; j++) { hit.add(`i${o.i0} ${j}`); hit.add(`i${o.i1} ${j}`); }
      for (let i = o.i0; i < o.i1; i++) { hit.add(`j${o.j0} ${i}`); hit.add(`j${o.j1} ${i}`); }
    }
    return hit.size / ((nb + 1) * nc + (nc + 1) * nb);
  });
}

function grow(box, quads) {
  let on = [], key = '';
  for (let round = 0; round < 10; round++) {
    on = onGrid(box, quads, round < 2 ? 0.34 : 0.28, round);
    if (on.length < 3 || new Set(on.map((o) => o.a)).size < Math.min(3, round + 1)) return null;
    const next = box.fit(pairsOf(on, quads), 6);
    if (!next || !next.facing()) return null;
    box = next;
    const now = on.map((o) => [o.q, o.a, o.i0, o.i1, o.j0, o.j1].join()).join(' ');
    if (round > 5 && now === key) break;
    key = now;
  }
  box.on = on;
  box.lines = linesSeen(box, on);
  box.score = (box.lines[0] + box.lines[1] + box.lines[2]) / 3 - box.off;
  return box;
}

// Along every line of the grid, cell by cell: where near it the colour changes fastest. Gives the points to
// draw the lines to, and the share of the lines of each face that are seen — where the colour changes
// clearly faster at the line than between it and the next.
function edges(box, { steep, w, h }, wide) {
  const g = box.grid(), n = box.n, pairs = [], shares = [];
  for (let a = 0; a < 3; a++) {
    let seen = 0, all = 0;
    for (const [x, y] of [[(a + 1) % 3, (a + 2) % 3], [(a + 2) % 3, (a + 1) % 3]])
      for (let i = 0; i <= n[x]; i++)
        for (let j = 0; j < n[y]; j++) {
          // The cell beside the line, and how far apart the lines are there.
          const cell = i < n[x] ? g[x][i + 1] - g[x][i] : g[x][i] - g[x][i - 1];
          let there = 0;
          for (const part of [0.25, 0.5, 0.75]) {
            const p = [0, 0, 0], q = [0, 0, 0], along = g[y][j] + (g[y][j + 1] - g[y][j]) * part;
            p[x] = g[x][i]; q[x] = p[x] + cell * (i < n[x] ? 0.5 : -0.5); p[y] = q[y] = along;
            const o = box.at(p), m = box.at(q), dx = 2 * (m[0] - o[0]), dy = 2 * (m[1] - o[1]), len = Math.hypot(dx, dy);
            const at = (t) => { const c = Math.round(o[0] + dx * t), r = Math.round(o[1] + dy * t); return c > 0 && r > 0 && c < w - 1 && r < h - 1 ? steep[r * w + c] : 0; };
            const by = Math.max(0.02, 0.7 / len);
            let most = 0, far = 0, inside = 0;
            for (let t = -wide; t <= wide; t += by) { const v = at(t) * (1 - 0.5 * (t / wide) ** 2); if (v > most) { most = v; far = t; } }
            for (let t = 0.32; t <= 0.68; t += by) inside = Math.max(inside, at(t));
            if (most < 0.012 || most < 1.5 * inside) continue;
            there++;
            const other = box.at(Object.assign([0, 0, 0], { [x]: g[x][i], [y]: along + 0.01 }));
            let nx = -(other[1] - o[1]), ny = other[0] - o[0];
            const l = Math.hypot(nx, ny) || 1;
            pairs.push({ line: true, a, x, y, i, along, u: [o[0] + dx * far, o[1] + dy * far], nx: nx / l, ny: ny / l, w: 0.5 * cell / len });
          }
          all++;
          if (there > 1) seen++;
        }
    shares.push(seen / all);
  }
  return { pairs, shares };
}
// The box drawn to the lines of the picture as well.
function tighten(box, quads, pic) {
  for (const wide of [0.3, 0.25, 0.2, 0.15]) {
    const next = box.fit(pairsOf(onGrid(box, quads, 0.28, 9), quads).concat(edges(box, pic, wide).pairs), 6);
    if (!next || !next.facing()) break;
    box = next;
  }
  box.on = onGrid(box, quads, 0.28, 9);
  box.lines = edges(box, pic, 0.15).shares;
  box.score = (box.lines[0] + box.lines[1] + box.lines[2]) / 3;
  return box;
}

// The best box in the patches of a picture, or null.
function fitBox(n, { list: quads, near, steep }, w, h, until = Infinity) {
  const found = [];
  for (const s of seeds(quads, near)) {
    if (performance.now() > until) break;
    for (const flip of [0, 1]) {
      // The shared edge is run along from the corner, whichever of its ends that is.
      const a = flip ? [s.a[1], s.a[0], s.a[3], s.a[2]] : s.a, b = flip ? [s.b[1], s.b[0], s.b[3], s.b[2]] : s.b;
      const Y = flip ? s.Y.map((v) => -v) : s.Y, o = [(a[0][0] + b[0][0]) / 2, (a[0][1] + b[0][1]) / 2];
      const right = s.X[0] * Y[1] - s.X[1] * Y[0] > 0;
      const ways = right ? [s.X, Y, s.Z] : [s.Z, Y, s.X];
      // [first way, second way, picture point] on each patch; way 0, 1, 2 as in ways.
      const [x, z] = right ? [0, 2] : [2, 0];
      const pts = [[a[0], x, 0, 0], [a[3], x, 1, 0], [a[1], x, 0, 1], [a[2], x, 1, 1], [b[0], z, 0, 0], [b[2], z, 1, 0], [b[1], z, 0, 1], [b[3], z, 1, 1]];
      for (let odd = 0; odd < 3; odd++) {
        // Turned round so that the odd axis comes first.
        const axis = (k) => (k - odd + 3) % 3, axes = [0, 1, 2].map((k) => ways[(k + odd) % 3]);
        const points = pts.map(([u, way, i, j]) => {
          const p = [0, 0, 0]; p[axis(way)] = i; p[axis(1)] = j;
          const across = 3 - axis(way) - axis(1);
          return [across, p[(across + 1) % 3], p[(across + 2) % 3], u];
        });
        for (const inner of n[1] > 2 || n[0] > 2 ? INNER : [0]) {
          const first = start(n, w, h, inner, o, axes, points), box = first && grow(first, quads);
          if (box) found.push(box);
        }
      }
    }
  }
  // The best few, each drawn to the lines of the picture before they are compared.
  found.sort((p, q) => q.score - p.score);
  const few = [];
  for (const box of found) if (few.length < 5 && !few.some((o) => o.score === box.score)) few.push(box);
  return few.map((box) => tighten(box, quads, { steep, w, h })).sort((p, q) => q.score - p.score)[0] || null;
}

// Whether the puzzle goes on past the far edge of the box: cells there of the size the layers have,
// on the lines of the ones before the edge. Then it has more layers than looked for.
function goesOn(box, quads) {
  const g = box.grid(), n = box.n, rim = box.v[8];
  let most = 0;
  for (let a = 0; a < 3; a++) {
    const back = box.back(a), past = [new Set(), new Set()];
    for (const q of quads) {
      const p = q.quad.map(back);
      for (const [k, x, y] of [[0, (a + 1) % 3, (a + 2) % 3], [1, (a + 2) % 3, (a + 1) % 3]]) {
        const end = g[x][n[x]], wide = end - g[x][n[x] - 1];
        const xs = p.map((r) => r[k]).sort((s, t) => s - t), ys = p.map((r) => r[1 - k]).sort((s, t) => s - t);
        const from = (xs[0] + xs[1]) / 2, to = (xs[2] + xs[3]) / 2, low = (ys[0] + ys[1]) / 2, high = (ys[2] + ys[3]) / 2;
        // Drawn over the edge from the last layer, the patch would be that layer itself.
        if (Math.abs(from - end - rim) > 0.2 * wide || to - from < 0.35 * wide || to - from > 2 * wide) continue;
        if (xs[1] - xs[0] > 0.15 * wide || xs[3] - xs[2] > 0.2 * wide) continue;
        const j = g[y].findIndex((v, i) => i < n[y] && Math.abs(v + rim - low) < 0.15 * (g[y][i + 1] - v) && Math.abs(g[y][i + 1] - rim - high) < 0.15 * (g[y][i + 1] - v));
        if (j >= 0) past[k].add(j);
      }
    }
    most = Math.max(most, past[0].size / n[(a + 2) % 3], past[1].size / n[(a + 1) % 3]);
  }
  return most;
}

// The colour of every cell of the three faces: the middle value over the inside of the cell, null where
// that lies outside the picture.
function coloursOf(box, { rgb, w, h }) {
  const g = box.grid(), n = box.n;
  return [0, 1, 2].map((a) => {
    const b = (a + 1) % 3, c = (a + 2) % 3, cells = [];
    for (let i = 0; i < n[b]; i++)
      for (let j = 0; j < n[c]; j++) {
        const all = [[], [], []];
        for (let s = 0; s < 9; s++)
          for (let t = 0; t < 9; t++) {
            const p = [0, 0, 0];
            p[b] = g[b][i] + (g[b][i + 1] - g[b][i]) * (0.28 + 0.055 * s);
            p[c] = g[c][j] + (g[c][j + 1] - g[c][j]) * (0.28 + 0.055 * t);
            const [x, y] = box.at(p).map(Math.round);
            if (x < 0 || y < 0 || x >= w || y >= h) continue;
            for (let ch = 0; ch < 3; ch++) all[ch].push(rgb[(y * w + x) * 3 + ch]);
          }
        cells.push(all[0].length < 60 ? null : all.map((v) => v.sort((p, q) => p - q)[v.length >> 1]));
      }
    return cells;
  });
}

// The box puzzle of n cells ([odd one, even, even]) in a photo from a corner:
// { ok, score, faces: per face a its cells' colours, cell i along the next axis and j along the one after
// at i * (cells along the last) + j }. Or why not: 'noStickers', 'noBox', or 'size' — a box puzzle is there,
// but it goes on past the size asked for, or one of the other sizes given lies on it better (other: that
// size). lines, past: how it was judged.
export function findBox(image, n, sizes = []) {
  const pic = resize(image, LONG), quads = findQuads(pic, performance.now() + PATCHES);
  if (quads.list.length < 4) return { ok: false, reason: 'noStickers' };
  const box = fitBox(n, quads, pic.w, pic.h, performance.now() + BUDGET);
  const told = box ? { score: box.score, lines: box.lines, past: goesOn(box, quads.list) } : { score: 0, lines: [0, 0, 0], past: 0 };
  const more = told.past >= PAST && told.score >= ALMOST;
  // Lines seen as clearly as this leave no room for another size, unless the puzzle goes on past them.
  if (more || told.score < PLAIN) {
    let best = null;
    const until = performance.now() + BUDGET;
    for (const m of sizes) {
      if (m.join() === n.join() || performance.now() > until) continue;
      const o = fitBox(m, quads, pic.w, pic.h, until);
      if (o && o.score >= LINES && (!best || o.score > best.score) && goesOn(o, quads.list) < PAST) best = { score: o.score, m };
    }
    if (best && (more || best.score > told.score + 0.04)) return { ok: false, reason: 'size', other: best.m, ...told };
  }
  if (more) return { ok: false, reason: 'size', ...told };
  if (told.score < LINES || Math.min(...told.lines) < FACE_LINES) return { ok: false, reason: 'noBox', ...told };
  return { ok: true, ...told, faces: coloursOf(box, pic) };
}

// The one of these sizes ([odd one, even, even], a plain cube n, n, n) that lies best on a puzzle photographed
// from a corner, or null when none lies on it well or two lie on it about as well.
export function sizeSeen(image, sizes) {
  const pic = resize(image, LONG), quads = findQuads(pic, performance.now() + PATCHES);
  if (quads.list.length < 4) return null;
  const fits = [];
  for (const n of sizes) {
    const box = fitBox(n, quads, pic.w, pic.h, performance.now() + BUDGET);
    if (box && box.score >= LINES && Math.min(...box.lines) >= FACE_LINES && goesOn(box, quads.list) < PAST) fits.push({ n, score: box.score });
  }
  fits.sort((a, b) => b.score - a.score);
  return fits.length && (fits.length < 2 || fits[0].score > fits[1].score + 0.04) ? fits[0].n : null;
}
