// Reads a Mirror Skewb from a photo of each of its six sides. Its stickers all have one colour, so
// the pieces are told apart by their sizes: every corner piece reaches a little further out, or less
// far, along each of its three axes than the others, and every centre stands higher or lower.
//
// On a side seen straight on, a corner's sticker is a triangle with its two sharp ends cut off. Its
// outer edges tell how far the piece reaches along the two axes in the picture, and its long inner
// edge how far it reaches towards the camera, for the cuts run through the puzzle's middle: x + y is
// the height of the side there (or the centre's, where that stands higher and covers it). The centre is a square on its point; how far its sides are from the
// middle tells its height, and which of its points are cut off tells how it is turned.
//
// All 8,748 settings of the corners that turns can reach (the puzzle held one way) are laid over what
// was measured, each side of the puzzle over each photo in each of the four ways it can be held. The
// best of them are fitted closely, with the camera a little askew and not far off, and with the
// sizes of the puzzle itself, for another maker's are not quite those the app draws.

import { Twisty } from './twisty.js';
import { findBlobs } from './stickers.js';

const KIND = 'mirrorskewb';
const R2 = Math.SQRT2;
const AXES = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]; // the six ways out
// Each way out as a photo of that side has it: what is to the right, and what is up.
const RIGHT = [[0, 0, -1], [0, 0, 1], [1, 0, 0], [1, 0, 0], [1, 0, 0], [-1, 0, 0]];
const UP = [[0, 1, 0], [0, 1, 0], [0, 0, -1], [0, 0, 1], [0, 1, 0], [0, 1, 0]];
const INSET = 0.055; // how far a sticker stays inside its piece, at first
const NOISE = 0.02;  // how far off a measured edge is, in the same units (the puzzle is 3 across)
const KEEP = 60;     // settings of the corners fitted closely
const GOOD = 0.025;  // how far off the edges may be, all in all, for the photos to be believed
const FAR = 0.045;   // ... and for them to be read at all, the sizes being those of a known make
const DRIFT = 0.04;  // how far from such a make a size may be then: photos of two puzzles pull them apart

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const carry = (m, v) => [0, 3, 6].map((r) => m[r] * v[0] + m[r + 1] * v[1] + m[r + 2] * v[2]);
const wayOf = (v) => AXES.findIndex((a) => dot(a, v) > 0.9);

// ---- What is measured on one photo --------------------------------------------------------------

// Where the pixels end along (nx, ny): the line at which half of the edge's length is reached.
function edgeAlong(pixels, w, nx, ny) {
  const at = pixels.map((p) => (p % w) * nx + ((p / w) | 0) * ny);
  let top = -Infinity;
  for (const v of at) if (v > top) top = v;
  const bins = new Float32Array(24);
  for (const v of at) { const b = Math.floor(top - v); if (b < 24) bins[b]++; }
  const full = Array.from(bins.subarray(5, 12)).sort((a, b) => a - b)[3];
  let i = 0;
  while (i < 12 && bins[i] < full / 2) i++;
  const before = i ? bins[i - 1] : 0, part = bins[i] > before ? (full / 2 - before) / (bins[i] - before) : 0;
  return top - i - Math.min(1, Math.max(0, part)) + 0.5;
}

// The first and the last pixel of each row of a patch, one after the other.
function endsOf(pixels, w) {
  const rows = new Map();
  for (const p of pixels) {
    const y = (p / w) | 0, r = rows.get(y);
    if (!r) rows.set(y, [p, p]); else if (p < r[0]) r[0] = p; else if (p > r[1]) r[1] = p;
  }
  return [...rows.values()].flat();
}

// How sharply the pixels end along (nx, ny): the largest rise of the edge's length within two pixels.
function sharp(pixels, w, nx, ny) {
  let top = -Infinity;
  for (const p of pixels.ends) { const v = (p % w) * nx + ((p / w) | 0) * ny; if (v > top) top = v; }
  // A row of the picture enters the band under the edge at one of its ends: count from there.
  const bins = new Float32Array(20), { ends } = pixels;
  for (let i = 0; i < ends.length; i += 2) {
    const y = ((ends[i] / w) | 0) * ny;
    const from = ends[i] % w, to = ends[i + 1] % w, step = nx > 0 ? -1 : 1;
    for (let x = nx > 0 ? to : from; x >= from && x <= to; x += step) { const b = Math.floor(top - x * nx - y); if (b >= 20) break; bins[b]++; }
  }
  let best = 0;
  for (let i = 0; i < 18; i++) best = Math.max(best, bins[i + 1] + bins[i] - (i > 1 ? bins[i - 1] + bins[i - 2] : 0));
  return best;
}

// The five stickers of a side: the centre, and four round it a quarter turn apart. A centre that stands
// high may cover most of one, or a glare hide it: then the other three will do.
function fiveOf(blobs) {
  const large = blobs.slice().sort((a, b) => b.area - a.area).slice(0, 10);
  let best = null, three = null;
  for (const c of large) {
    const round = large.filter((b) => b !== c && b.area > c.area * 0.02 && b.area < c.area * 1.2)
      .map((b) => ({ b, far: Math.hypot(b.x - c.x, b.y - c.y) / Math.sqrt(c.area), way: Math.atan2(c.y - b.y, b.x - c.x) }))
      .filter((o) => o.far > 0.5 && o.far < 1.3).sort((a, b) => a.way - b.way);
    const n = round.length;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++)
      for (const set of [[round[i], round[j], round[k]], [round[j], round[k], round[i]], [round[k], round[i], round[j]]]) {
        const mean = set.reduce((s, o) => s + o.far, 0) / 3, step = (a, b) => (b.way - a.way + 4 * Math.PI) % (2 * Math.PI) - Math.PI / 2;
        const off = step(set[0], set[1]) ** 2 + step(set[1], set[2]) ** 2 + (step(set[2], set[0]) - Math.PI / 2) ** 2 + set.reduce((s, o) => s + (o.far / mean - 1) ** 2, 0);
        if (!three || off < three.off) three = { off, centre: c, four: set };
      }
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) for (let l = k + 1; l < n; l++) {
      const four = [round[i], round[j], round[k], round[l]];
      const mean = four.reduce((s, o) => s + o.far, 0) / 4;
      let off = 0;
      four.forEach((o, q) => {
        const step = (four[(q + 1) & 3].way - o.way + 4 * Math.PI) % (2 * Math.PI);
        off += (step - Math.PI / 2) ** 2 + (o.far / mean - 1) ** 2;
      });
      if (!best || off < best.off) best = { off, centre: c, four };
    }
  }
  return best && best.off < 0.9 ? best : three && three.off < 0.7 ? three : null;
}

// image: { data (RGBA bytes), width, height }. Returns { ok: false }, or { ok, corners: four, going
// round against the clock (null: not found), of [out along the first axis, out along the second, the inner edge]
// (the second axis is the first of the next corner), centre: how far out its sides are, the one
// towards the first corner first, tips: how far its points reach along the axes, angle, box, unit }.
// All are distances from the centre's middle, in pixels of the working size, y up.
export function findSkewbSide(image) {
  const seen = findBlobs(image, 0.8, true);
  const five = fiveOf(seen.blobs);
  if (!five) return { ok: false };
  const { w, f } = seen, { centre, four } = five;
  // The corners lie about halfway between the axes; the axes are then where the edges are sharpest.
  let sx = 0, sy = 0;
  for (const o of four) { sx += Math.cos(4 * o.way); sy += Math.sin(4 * o.way); }
  const about = (Math.atan2(sy, sx) + Math.PI) / 4;
  const quarter = Math.PI / 2;
  const first = four.map((o) => Math.round((o.way - about) / quarter - 0.5));
  if (new Set(first.map((q) => ((q % 4) + 4) % 4)).size < four.length) return { ok: false };
  const along = (a) => [Math.cos(a), -Math.sin(a)]; // the picture's rows run down
  for (const b of [centre, ...four.map((o) => o.b)]) b.pixels.ends = endsOf(b.pixels, w);
  const score = (a) => {
    let s = 0;
    four.forEach((o, i) => {
      const from = a + first[i] * quarter;
      s += sharp(o.b.pixels, w, ...along(from)) + sharp(o.b.pixels, w, ...along(from + quarter)) + sharp(o.b.pixels, w, ...along(from + quarter / 2 + Math.PI));
    });
    for (let q = 0; q < 4; q++) s += sharp(centre.pixels, w, ...along(a + quarter / 2 + q * quarter));
    return s;
  };
  let angle = about, best = -1;
  const tryAt = (a) => { const s = score(a); if (s > best) { best = s; angle = a; } };
  for (let d = -20; d <= 20; d++) tryAt(about + (d * Math.PI) / 180);
  const near = angle;
  for (const d of [-0.75, -0.5, -0.25, 0.25, 0.5, 0.75]) tryAt(near + (d * Math.PI) / 180);

  const order = [0, 1, 2, 3].map((q) => four[first.findIndex((v) => ((v % 4) + 4) % 4 === q)]?.b);
  const middle = (n) => centre.x * n[0] + centre.y * n[1];
  // The finder has worn every sticker down by WORN pixels along the picture's rows and columns.
  const worn = (n) => WORN * (Math.abs(n[0]) + Math.abs(n[1]));
  const reach = (blob, a) => { const n = along(a); return edgeAlong(blob.pixels, w, ...n) + worn(n) - middle(n); };
  const corners = order.map((b, q) => {
    if (!b) return null;
    const from = angle + q * quarter;
    return [reach(b, from), reach(b, from + quarter), -reach(b, from + quarter / 2 + Math.PI)];
  });
  const sides = [0, 1, 2, 3].map((q) => reach(centre, angle + quarter / 2 + q * quarter));
  // A point's reach: where the sticker is still a few pixels wide; blunt: how much of a point that is
  // not cut off is lost to the wearing down and to that.
  const blunt = [0, 1, 2, 3].map((q) => {
    const at = angle + q * quarter;
    return (worn(along(at + quarter / 2)) + worn(along(at - quarter / 2))) * DIAG - worn(along(at)) + TIP / 2;
  });
  const tips = [0, 1, 2, 3].map((q) => {
    const n = along(angle + q * quarter), rows = new Map();
    for (const p of centre.pixels) { const v = Math.floor((p % w) * n[0] + ((p / w) | 0) * n[1] - middle(n)); rows.set(v, (rows.get(v) || 0) + 1); }
    return Math.max(...[...rows].filter(([, k]) => k >= TIP).map(([v]) => v)) + 1 + worn(n);
  });
  const spots = [centre, ...order].filter(Boolean).map((b) => ({ x: b.x * f, y: b.y * f, area: b.area * f * f }));
  return { ok: true, corners, sides, tips, blunt, angle, spots, rgb: centre.rgb };
}
const TIP = 3, WORN = 3; // WORN: THIN of core/stickers.js

// ---- The puzzle ---------------------------------------------------------------------------------

let known = null;
function puzzle() {
  if (known) return known;
  const t = new Twisty(KIND), { pieces, group, mul, turns } = t.built;
  // The ways out a piece has a side of its own in: three for a corner; one for a centre, the way all
  // of its cuts look away from (its cut-off points have colour too).
  const corner = [], centre = [];
  const outer = pieces.map((p, i) => {
    const out = p.faces.filter((f) => f.color).map((f) => wayOf(f.normal)), cuts = p.faces.filter((f) => !f.color);
    (cuts.length === 3 ? corner : centre).push(i);
    return cuts.length === 3 ? out : out.filter((a) => cuts.every((f) => dot(f.normal, AXES[a]) < 0));
  });
  const size = Array(6);
  pieces.forEach((p) => p.faces.forEach((f) => { if (f.color) size[wayOf(f.normal)] = Math.abs(dot(f.points[0], f.normal)); }));
  // to[r][a]: the way out that pose r carries way a to.
  const to = group.map((m) => AXES.map((a) => wayOf(carry(m, a))));
  const moves = Object.values(turns).map((x) => ({ hit: x.hit, g: x.g[1] }));
  const reachAll = (list) => {
    const code = (s) => s.reduce((a, r) => a * group.length + r, 0);
    const start = list.map(() => 0), seen = new Map([[code(start), start]]);
    for (const s of seen.values())
      for (const m of moves) {
        const n = s.map((r, k) => (m.hit[list[k]][r] ? mul[m.g][r] : r)), c = code(n);
        if (!seen.has(c)) seen.set(c, n);
      }
    return [...seen.values()];
  };
  // The corners and the centres can be set apart from each other: every setting of the one goes
  // with every setting of the other (counted, test/mirrorskewb.test.js).
  const corners = reachAll(corner).filter((s) => s[0] === 0), centres = reachAll(centre);
  // What each side shows of a setting of the corners: for its four corners, going round, which of the
  // six sizes is seen along the first axis, along the second and towards the camera.
  const rounds = AXES.map((_, s) => { const r = wayOf(RIGHT[s]), u = wayOf(UP[s]); return [r, u, r ^ 1, u ^ 1]; });
  const looks = corners.map((state) => {
    const at = new Map();
    state.forEach((r, k) => {
      const now = outer[corner[k]].map((a) => [to[r][a], a]);
      at.set(now.reduce((m, [a]) => m | (1 << a), 0), new Map(now));
    });
    const look = new Uint8Array(72);
    rounds.forEach((ways, s) => {
      for (let q = 0; q < 4; q++) {
        const a = ways[q], b = ways[(q + 1) & 3], p = at.get((1 << a) | (1 << b) | (1 << s));
        look[s * 12 + q * 3] = p.get(a); look[s * 12 + q * 3 + 1] = p.get(b); look[s * 12 + q * 3 + 2] = p.get(s);
      }
    });
    return look;
  });
  known = { group, outer, corner, centre, size, to, corners, centres, looks, rounds, count: pieces.length };
  return known;
}

// ---- Laying one over the other ------------------------------------------------------------------

const modelOf = (kind, e) => (kind === 2 ? e / R2 : e);
const ins = (kind) => (kind === 2 ? 1 : -1); // a sticker's inset moves its outer edges in, the inner one out

// Solves a small set of equations a·x = b (a: rows; both are written over).
function solve(a, b) {
  const n = b.length;
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let r = i + 1; r < n; r++) if (Math.abs(a[r][i]) > Math.abs(a[p][i])) p = r;
    [a[i], a[p]] = [a[p], a[i]]; [b[i], b[p]] = [b[p], b[i]];
    for (let r = i + 1; r < n; r++) {
      const k = a[r][i] / a[i][i];
      for (let c = i; c < n; c++) a[r][c] -= k * a[i][c];
      b[r] -= k * b[i];
    }
  }
  for (let i = n - 1; i >= 0; i--) { for (let c = i + 1; c < n; c++) b[i] -= a[i][c] * b[c]; b[i] /= a[i][i]; }
  return b;
}

// One photo laid over one side: how large it is taken, where its middle is, how far askew and how far
// off the camera stands, the stickers' inset and the centre's height, all found together. What is
// not told by the edges stays near what is usual (USUAL, and how far from it is still common).
//               size  middle x, y  askew x, y  inset  nearness  centre
const USUAL = [1, 0, 0, 0, 0, INSET, 0.05, 1.44];
const SPREAD = [0.3, 0.3, 0.3, 0.1, 0.1, 0.03, 0.06, 0.4];
const DIAG = Math.SQRT1_2;
const NORMAL = [0, 1, 2, 3].map((q) => {
  const a = [[1, 0], [0, 1], [-1, 0], [0, -1]], x = a[q], y = a[(q + 1) & 3];
  return [x, y, [(x[0] + y[0]) * DIAG, (x[1] + y[1]) * DIAG]];
});
// How high the centre stands, as its four sides tell it.
const heightOf = (photo, unit) => R2 * ((photo.sides[0] + photo.sides[1] + photo.sides[2] + photo.sides[3]) / 4 / unit + INSET);
function rowsOf(photo, unit, look, side, turn, size) {
  const rows = [], mid = heightOf(photo, unit);
  for (let q = 0; q < 4; q++) {
    const at = side * 12 + ((q + turn) & 3) * 3, high = size[look[at + 2]];
    for (let k = 0; k < 3 && photo.corners[q]; k++) {
      const e = modelOf(k, size[look[at + k]]), n = NORMAL[q][k];
      if (k === 2 && high * DIAG + INSET < mid * DIAG) { // the centre covers the inner edge
        rows.push({ is: photo.corners[q][k] / unit, row: [0, n[0], n[1], mid * n[0], mid * n[1], 0, mid * mid * DIAG, DIAG], size: -1 });
        continue;
      }
      rows.push({ is: photo.corners[q][k] / unit, row: [e, n[0], n[1], high * n[0], high * n[1], ins(k), e * high, 0], size: look[at + k], k, high });
    }
    const n = NORMAL[q][2];
    rows.push({ is: photo.sides[q] / unit, row: [0, n[0], n[1], mid * n[0], mid * n[1], -1, mid * mid * DIAG, DIAG], size: -1 });
  }
  return rows;
}
function fitSide(rows) {
  const n = USUAL.length, a = [], b = [];
  for (let i = 0; i < n; i++) { a.push(new Array(n).fill(0)); a[i][i] = 1 / SPREAD[i] ** 2; b.push(USUAL[i] / SPREAD[i] ** 2); }
  const w = 1 / NOISE ** 2;
  for (const { is, row } of rows) for (let i = 0; i < n; i++) { if (!row[i]) continue; b[i] += w * row[i] * is; for (let j = 0; j < n; j++) a[i][j] += w * row[i] * row[j]; }
  const x = solve(a, b);
  let off = 0;
  for (const { is, row } of rows) off += (row.reduce((s, v, i) => s + v * x[i], 0) - is) ** 2;
  return { x, off, cost: off * w + x.reduce((s, v, i) => s + ((v - USUAL[i]) / SPREAD[i]) ** 2, 0) };
}

// The best way to give the six photos to the six sides. table[photo][side]: { cost }.
function deal(table) {
  const best = new Float64Array(64).fill(Infinity), from = new Int8Array(64);
  best[0] = 0;
  for (let used = 0; used < 63; used++) {
    let photo = 0;
    for (let b = used; b; b &= b - 1) photo++;
    for (let s = 0; s < 6; s++) {
      const next = used | (1 << s), cost = best[used] + table[photo * 6 + s];
      if (!(used & (1 << s)) && cost < best[next]) { best[next] = cost; from[next] = s; }
    }
  }
  const sides = Array(6);
  for (let used = 63, photo = 5; photo >= 0; photo--) { sides[photo] = from[used]; used &= ~(1 << from[used]); }
  return { cost: best[63], sides };
}

// The settings of the corners that fit best when only the size of each photo is free (tried in steps).
const STEPS = 13;
function shortlist(photos, size) {
  const { looks } = puzzle();
  const mean = size.reduce((s, e) => s + e, 0) / 6 - INSET;
  // cost[photo][step][corner of the photo][first][second][third size]
  const cost = new Float32Array(6 * STEPS * 4 * 216), units = [];
  photos.forEach((p, i) => {
    const shown = p.corners.filter(Boolean), usual = shown.reduce((s, c) => s + c[0] + c[1], 0) / (2 * shown.length) / mean;
    for (let g = 0; g < STEPS; g++) {
      const unit = usual * (1 + (g - (STEPS - 1) / 2) * 0.02), cover = (heightOf(p, unit)) * DIAG;
      units.push(unit);
      for (let q = 0; q < 4; q++) {
        const at = (((i * STEPS) + g) * 4 + q) * 216;
        if (!p.corners[q]) continue; // not found: tells nothing
        const [a, b, d] = p.corners[q].map((v) => v / unit);
        const far = [size.map((e) => (e - INSET - a) ** 2), size.map((e) => (e - INSET - b) ** 2), size.map((e) => (Math.max(e * DIAG + INSET, cover) - d) ** 2)];
        for (let x = 0; x < 6; x++) for (let y = 0; y < 6; y++) for (let z = 0; z < 6; z++) cost[at + x * 36 + y * 6 + z] = far[0][x] + far[1][y] + far[2][z];
      }
    }
  });
  // Many settings show the same side: each of those is laid over the photos once.
  const sides = new Map();
  const over = (look, s) => {
    const own = [0, 1, 2, 3].map((q) => look[s * 12 + q * 3] * 36 + look[s * 12 + q * 3 + 1] * 6 + look[s * 12 + q * 3 + 2]);
    const key = ((own[0] * 216 + own[1]) * 216 + own[2]) * 216 + own[3];
    let found = sides.get(key);
    if (!found) {
      found = { cost: new Float64Array(6).fill(Infinity), turn: new Uint8Array(6), step: new Uint8Array(6) };
      for (let i = 0; i < 6; i++) for (let g = 0; g < STEPS; g++) {
        const at = (i * STEPS + g) * 864;
        for (let t = 0; t < 4; t++) {
          const sum = cost[at + own[t]] + cost[at + 216 + own[(1 + t) & 3]] + cost[at + 432 + own[(2 + t) & 3]] + cost[at + 648 + own[(3 + t) & 3]];
          if (sum < found.cost[i]) { found.cost[i] = sum; found.turn[i] = t; found.step[i] = g; }
        }
      }
      sides.set(key, found);
    }
    return found;
  };
  const table = new Float64Array(36), list = [];
  let worst = Infinity;
  for (let i = 0; i < looks.length; i++) {
    const seen = [0, 1, 2, 3, 4, 5].map((s) => over(looks[i], s));
    for (let p = 0; p < 6; p++) for (let s = 0; s < 6; s++) table[p * 6 + s] = seen[s].cost[p];
    const dealt = deal(table);
    if (dealt.cost >= worst) continue;
    list.push({ i, cost: dealt.cost, sides: dealt.sides, turns: dealt.sides.map((s, p) => seen[s].turn[p]), units: dealt.sides.map((s, p) => units[p * STEPS + seen[s].step[p]]) });
    if (list.length >= KEEP * 4) { list.sort((a, b) => a.cost - b.cost); list.length = KEEP; worst = list[KEEP - 1].cost; }
  }
  return list.sort((a, b) => a.cost - b.cost).slice(0, KEEP);
}

function fitAll(photos, units, c, size) {
  const look = puzzle().looks[c.i];
  const fits = photos.map((p, k) => { const rows = rowsOf(p, units[k], look, c.sides[k], c.turns[k], size); return { rows, ...fitSide(rows) }; });
  return { fits, cost: fits.reduce((s, f) => s + f.cost, 0) };
}

// The puzzle's own six sizes, from the photos as they are laid now; what they do not tell stays near start.
function sizesFrom(fits, start) {
  const a = start.map((_, i) => start.map((__, j) => (i === j ? 1 / 0.12 ** 2 : 0))), b = start.map((e) => e / 0.12 ** 2);
  for (const { rows, x } of fits)
    for (const { is, row, size, k, high } of rows) {
      if (size < 0) continue;
      const part = modelOf(k, 1) * (x[0] + high * x[6]); // how much the edge moves with that size
      const rest = is - (x[1] * row[1] + x[2] * row[2] + x[3] * row[3] + x[4] * row[4] + x[5] * row[5]);
      a[size][size] += (part / NOISE) ** 2; b[size] += (part * rest) / NOISE ** 2;
    }
  return solve(a, b);
}

// The centres: of all settings turns can reach, the one whose heights and points fit best.
function centresFrom(photos, units, c, fits, size) {
  const { centres, centre, outer, to, rounds } = puzzle();
  const cost = centre.map(() => new Map()); // piece → pose → cost
  const at = Array(6);
  c.sides.forEach((s, p) => { at[s] = p; });
  // The middle of each centre's sticker, from its own four sides.
  const mids = photos.map(({ sides: d }) => [(d[0] - d[1] - d[2] + d[3]) * DIAG / 2, (d[0] + d[1] - d[2] - d[3]) * DIAG / 2]);
  const price = (k, r) => {
    const own = outer[centre[k]][0], s = to[r][own], p = at[s], x = fits[p].x;
    const grow = x[0] + 1.44 * x[6];
    let sum = ((x[7] / x[0] - size[own]) / 0.035) ** 2;
    for (let q = 0; q < 4; q++) {
      const way = rounds[s][(q + c.turns[p]) & 3], home = to[r].indexOf(way), n = NORMAL[q][0];
      const wide = photos[p].blunt[q] / units[p];
      const ends = Math.min(size[own] * grow - R2 * x[5] - wide, size[home] * grow - x[5]);
      const is = (photos[p].tips[q] - n[0] * mids[p][0] - n[1] * mids[p][1]) / units[p];
      sum += Math.min(9, ((is - ends) / 0.03) ** 2);
    }
    return sum;
  };
  let best = null, next = Infinity;
  for (const state of centres) {
    let sum = 0;
    for (let k = 0; k < 6; k++) {
      const r = state[k];
      if (!cost[k].has(r)) cost[k].set(r, price(k, r));
      sum += cost[k].get(r);
    }
    if (!best || sum < best.sum) { next = best ? best.sum : Infinity; best = { state, sum }; } else if (sum < next) next = sum;
  }
  return { state: best.state, cost: best.sum, next };
}

// photos: what findSkewbSide found on six photos, in any order and each held any way.
// Returns { ok, state: for a Twisty of this kind, off: how far off the edges are on average, in
// shares of half the puzzle, clear: how much worse the corners' next setting fits, centres: the same
// for the centres, close: another setting fits nearly as well, sure: nothing speaks against it, size: how far out each side stands, usual: about as the app draws it, faces: the
// side each photo shows ('R', ...) }, or { ok: false, error: 'count' | 'fit' }.
export function readMirrorSkewb(photos) {
  if (photos.length !== 6) return { ok: false, error: 'count' };
  const { corners, corner, centre, size: own, count } = puzzle();
  // The sizes as the app draws them, and those of a puzzle made as in a mirror.
  const starts = [own, [own[1], own[0], ...own.slice(2)]];
  let best = null;
  const all = [];
  for (const start of starts) {
    let size = start;
    for (let round = 0; round < 2; round++) {
      const list = shortlist(photos, size).map((c) => {
        const { units } = c;
        let mine = size, fit = fitAll(photos, units, c, mine);
        for (let k = 0; k < 4; k++) { mine = sizesFrom(fit.fits, start); fit = fitAll(photos, units, c, mine); }
        const strain = mine.reduce((s, e, i) => s + ((e - start[i]) / 0.12) ** 2, 0);
        return { c, units, size: mine, fits: fit.fits, cost: fit.cost + strain };
      }).sort((a, b) => a.cost - b.cost);
      all.push(...list.slice(0, 8));
      if (!best || list[0].cost < best.cost) best = list[0];
      size = list[0].size;
    }
  }
  const off = Math.sqrt(best.fits.reduce((s, f) => s + f.off, 0) / best.fits.reduce((s, f) => s + f.rows.length, 0));
  const other = all.filter((o) => o.c.i !== best.c.i).reduce((m, o) => Math.min(m, o.cost), Infinity);
  const mid = centresFrom(photos, best.units, best.c, best.fits, best.size);
  const state = Array(count).fill(0);
  corner.forEach((i, k) => { state[i] = corners[best.c.i][k]; });
  centre.forEach((i, k) => { state[i] = mid.state[k]; });
  const drift = Math.min(...starts.map((s) => Math.max(...best.size.map((e, i) => Math.abs(e - s[i])))));
  if (off > FAR || (off > GOOD && drift > DRIFT)) return { ok: false, error: 'fit', off };
  const clear = other - best.cost, centres = mid.next - mid.cost;
  return { ok: true, state, off, clear, centres, close: Math.min(clear, centres) < 0.5, sure: off <= GOOD && Math.min(clear, centres) >= 0.5, size: best.size,
    usual: best.size.every((e, i) => Math.abs(e - own[i]) < 0.08), faces: best.c.sides.map((s) => 'RLUDFB'[s]) };
}
