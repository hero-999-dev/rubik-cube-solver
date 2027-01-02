// Reads a puzzle that is not a plain cube from photos, one photo straight at each of its faces
// (layout.js says what each face holds). Pure: takes pixels, knows nothing about files or the DOM.
//
// 1. In each photo the stickers are found whatever their shape (stickers.js, findBlobs), and the
//    face's own pattern is laid over them: the turn, size and place that put most of its stickers
//    on stickers found. The colour of every sticker of the pattern is then measured.
// 2. The colours of all photos are shared out among the puzzle's colours, each colour taking as
//    many stickers as the puzzle has of it.
// 3. Which face each photo shows, and turned which way, is the one way of laying all the photos on
//    the puzzle under which every place shows the colours of some piece; then each piece is given
//    its place and its rotation (the assignment that leaves fewest colours unexplained).
// 4. The puzzle is turned as a whole so that the pieces that never leave home are at home.

import { findBlobs } from './stickers.js';
import { colourKinds, greyish, litEnough, manyColours } from './colors.js';
import { TWISTY, Twisty } from './twisty.js';
import { photoModel, BOX_SHOTS, SQ1_LAYERS, sq1Canon, sq1Turn, square1State, square2State, square2Other } from './layout.js';
import { reachable } from './reach.js';
import { inset } from './shapes.js';

// The colours of the 3D view, as the photos are first compared with.
const PAINT = {
  W: [0xf4, 0xf4, 0xf4], Y: [0xff, 0xd4, 0x00], R: [0xc8, 0x10, 0x2e], O: [0xff, 0x6a, 0x00], G: [0x00, 0xa6, 0x51], B: [0x00, 0x51, 0xba],
  P: [0x8e, 0x44, 0xad], K: [0xff, 0x8f, 0xc7], C: [0x35, 0xc8, 0xe0], L: [0x9b, 0xd1, 0x3a], E: [0xa9, 0xae, 0xb6], N: [0xf1, 0xdc, 0xaa],
};
const NEAR = 0.3;   // a sticker found within this share of the step to the next sticker of the pattern is that sticker
const SIZE = [0.4, 2.5]; // and its area is within these times the pattern's
const SAMPLE = 0.6; // the colour is measured on this share of the sticker, round its middle
const BEAM = 120;   // ways of laying the photos kept at each step
// And of a box, whose faces look alike turned: on one turned little up to a thousand are as good as
// each other, the right one anywhere among them.
const BOX_BEAM = 1200;
// A puzzle read only when the user picked it.
const chosen = (model) => TWISTY[model.kind]?.photos === 'chosen';
// The puzzles laid with that many: the boxes, and those of six faces at most read only when chosen, whose
// faces often go together in many ways the colours tell apart late (Helicopter Cube).
const wide = (model) => BOX_SHOTS.includes(model.kind) || (model.planes.length <= 6 && chosen(model));

// ---------- 1. the pattern of a face over a photo ----------

// The similarity m → a·m + t (a, m, t as complex numbers) that best takes points ms to points bs.
function similarity(ms, bs) {
  const n = ms.length;
  let mx = 0, my = 0, bx = 0, by = 0;
  for (let i = 0; i < n; i++) { mx += ms[i][0] / n; my += ms[i][1] / n; bx += bs[i][0] / n; by += bs[i][1] / n; }
  let re = 0, im = 0, den = 0;
  for (let i = 0; i < n; i++) {
    const px = ms[i][0] - mx, py = ms[i][1] - my, qx = bs[i][0] - bx, qy = bs[i][1] - by;
    re += px * qx + py * qy; im += px * qy - py * qx; den += px * px + py * py;
  }
  const ar = re / den, ai = im / den;
  return [ar, -ai, ai, ar, bx - (ar * mx - ai * my), by - (ai * mx + ar * my)];
}

// The affine map that best takes ms to bs, as [a, b, c, d, tx, ty]: x' = a x + b y + tx, y' = c x + d y + ty.
function affine(ms, bs) {
  if (ms.length < 4) return similarity(ms, bs);
  const n = ms.length;
  let mx = 0, my = 0, bx = 0, by = 0;
  for (let i = 0; i < n; i++) { mx += ms[i][0] / n; my += ms[i][1] / n; bx += bs[i][0] / n; by += bs[i][1] / n; }
  let sxx = 0, sxy = 0, syy = 0, ux = 0, uy = 0, vx = 0, vy = 0;
  for (let i = 0; i < n; i++) {
    const px = ms[i][0] - mx, py = ms[i][1] - my, qx = bs[i][0] - bx, qy = bs[i][1] - by;
    sxx += px * px; sxy += px * py; syy += py * py; ux += qx * px; uy += qx * py; vx += qy * px; vy += qy * py;
  }
  const det = sxx * syy - sxy * sxy;
  if (Math.abs(det) < 1e-9 * (sxx * syy + 1e-12)) return similarity(ms, bs);
  const a = (ux * syy - uy * sxy) / det, b = (uy * sxx - ux * sxy) / det;
  const c = (vx * syy - vy * sxy) / det, d = (vy * sxx - vx * sxy) / det;
  return [a, b, c, d, bx - a * mx - b * my, by - c * mx - d * my];
}
const place = (map, [x, y]) => [map[0] * x + map[1] * y + map[4], map[2] * x + map[3] * y + map[5]];
const scaleOf = (map) => Math.sqrt(Math.abs(map[0] * map[3] - map[1] * map[2]));

// The stickers found, sorted into square cells by where they lie, so that those near a point are
// looked at and not all of them (a big cube's photo has hundreds). Kept for each list of stickers.
const cellsOf = new WeakMap();
const cellKey = (cx, cy) => (cx + 32768) * 65536 + cy + 32768;
function blobCells(blobs) {
  if (cellsOf.has(blobs)) return cellsOf.get(blobs);
  const side = Math.max(4, Math.sqrt(blobs.reduce((sum, b) => sum + b.area, 0) / Math.max(1, blobs.length)));
  const cells = new Map();
  blobs.forEach((b, i) => {
    const key = cellKey(Math.floor(b.x / side), Math.floor(b.y / side));
    if (!cells.has(key)) cells.set(key, []);
    cells.get(key).push(i);
  });
  const out = { side, cells };
  cellsOf.set(blobs, out);
  return out;
}

// The stickers found that the pattern under `map` lands on: per slot, a blob index or −1. Of those
// within reach and of about the slot's size, the nearest (the first found, of two as near).
function landing(map, slots, blobs, step) {
  const s2 = scaleOf(map) ** 2;
  const { side, cells } = blobCells(blobs);
  return slots.map((slot, k) => {
    const [x, y] = place(map, slot.xy);
    const reach = NEAR * Math.sqrt(s2) * step[k];
    let best = -1, bestD = reach;
    const look = (i) => {
      const b = blobs[i], d = Math.hypot(b.x - x, b.y - y);
      if (d > bestD || (d === bestD && (best < 0 || i > best)) || d >= reach) return;
      const ratio = b.area / (s2 * slot.area);
      if (ratio < SIZE[0] || ratio > SIZE[1]) return;
      best = i; bestD = d;
    };
    const x0 = Math.floor((x - reach) / side), x1 = Math.floor((x + reach) / side);
    const y0 = Math.floor((y - reach) / side), y1 = Math.floor((y + reach) / side);
    if ((x1 - x0 + 1) * (y1 - y0 + 1) > 64) for (let i = 0; i < blobs.length; i++) look(i);
    else for (let cx = x0; cx <= x1; cx++) for (let cy = y0; cy <= y1; cy++) { const list = cells.get(cellKey(cx, cy)); if (list) for (const i of list) look(i); }
    return best;
  });
}

// The first laying of a big cube's face (slots.grid = n, an n by n grid): trying every pair of slots
// for every pair of stickers, as layPattern does, would take minutes there. A square grid looks the
// same from each of its stickers, so a sticker and one beside it give the grid's step and turn; every
// sticker found then has its place on that grid, and the n by n window holding most of them, counted
// with sums over the rows and columns, says where the face lies. Returns { count, map, hits } or null.
function layGrid(blobs, slots, near) {
  const n = slots.grid, area = slots[0].area, h = (n - 1) / 2, R = 2 * n, W = 2 * R + 1;
  let best = null;
  for (let b1 = 0; b1 < blobs.length; b1++) {
    const p = blobs[b1];
    for (const b2 of near[b1]) {
      const q = blobs[b2], ar = q.x - p.x, ai = q.y - p.y, s2 = ar * ar + ai * ai;
      if (!s2) continue;
      const r1 = p.area / (s2 * area), r2 = q.area / (s2 * area);
      if (r1 < SIZE[0] || r1 > SIZE[1] || r2 < SIZE[0] || r2 > SIZE[1]) continue;
      // Each sticker's place on the grid laid from p, one step to q.
      const at = new Uint8Array(W * W);
      for (const b of blobs) {
        const ratio = b.area / (s2 * area);
        if (ratio < SIZE[0] || ratio > SIZE[1]) continue;
        const dx = b.x - p.x, dy = b.y - p.y, u = (dx * ar + dy * ai) / s2, v = (dy * ar - dx * ai) / s2;
        const iu = Math.round(u), iv = Math.round(v);
        if (Math.abs(iu) > R || Math.abs(iv) > R || Math.hypot(u - iu, v - iv) >= NEAR) continue;
        at[(iv + R) * W + iu + R] = 1;
      }
      const sum = new Int32Array((W + 1) * (W + 1));
      for (let y = 0; y < W; y++)
        for (let x = 0; x < W; x++) sum[(y + 1) * (W + 1) + x + 1] = at[y * W + x] + sum[y * (W + 1) + x + 1] + sum[(y + 1) * (W + 1) + x] - sum[y * (W + 1) + x];
      const box = (x0, y0) => sum[(y0 + n) * (W + 1) + x0 + n] - sum[y0 * (W + 1) + x0 + n] - sum[(y0 + n) * (W + 1) + x0] + sum[y0 * (W + 1) + x0];
      // Windows holding p: their corner from n − 1 places before it up to p itself.
      for (let y0 = R - n + 1; y0 <= R; y0++)
        for (let x0 = R - n + 1; x0 <= R; x0++) {
          const count = box(x0, y0);
          if (best && count <= best.count) continue;
          // Slot (c, r) stands at grid place (x0 − R + c, y0 − R + r): its xy is that less o.
          const ox = x0 - R + h, oy = y0 - R + h;
          best = { count, map: [ar, -ai, ai, ar, p.x + ar * ox - ai * oy, p.y + ai * ox + ar * oy] };
        }
    }
  }
  if (!best) return null;
  const step = slots.map(() => 1);
  best.hits = landing(best.map, slots, blobs, step);
  best.count = best.hits.filter((x) => x >= 0).length;
  return best;
}

// How far off a pattern laid whole is, bent to the photo's slant: the stickers' middles as a share of
// the step between them, and their sizes against the pattern's.
const TIES = 200; // the most other layings of a whole pattern that are looked at
function missOf(map, slots, blobs, hits, step) {
  const fit = slots.length > 3 ? affine(slots.map((s) => s.xy), hits.map((h) => [blobs[h].x, blobs[h].y])) : map;
  const s1 = scaleOf(map), s2 = Math.abs(fit[0] * fit[3] - fit[1] * fit[2]);
  let off = 0;
  slots.forEach((s, k) => {
    const b = blobs[hits[k]], [x, y] = place(fit, s.xy);
    off += Math.hypot(b.x - x, b.y - y) / (s1 * step[k]) + Math.abs(Math.log(b.area / (s2 * s.area)));
  });
  return off / slots.length;
}

// Lays a face's pattern (slots of a plane) over the stickers found in a photo.
// Returns { hits, map } or null. `close`: of the ways it lies whole, the closest one is taken (only for a
// puzzle the user chose: in a guess it would make small patterns fit any photo better).
export function layPattern(blobs, slots, close = false) {
  if (blobs.length < 2 || slots.length < 2) return null;
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const step = slots.map((s, i) => Math.min(...slots.map((o, j) => (i === j ? Infinity : dist(s.xy, o.xy)))));
  const pairs = [];
  slots.forEach((s, i) => slots.map((o, j) => [j, dist(s.xy, o.xy)]).filter(([j]) => j !== i)
    .sort((a, b) => a[1] - b[1]).slice(0, 3).forEach(([j]) => pairs.push([i, j])));
  const near = blobs.map((b, i) => blobs.map((o, j) => [j, Math.hypot(o.x - b.x, o.y - b.y)]).filter(([j]) => j !== i)
    .sort((a, b) => a[1] - b[1]).slice(0, 6).map(([j]) => j));
  const ties = new Map();
  let best = slots.grid > 5 ? layGrid(blobs, slots, near) : null;
  // A face of many small stickers round one large one (Teraminx, Petaminx) is laid from the large one:
  // every pair there is would take half a minute. The rest are tried only when that finds too few, bent to
  // the photo's slant first; on a Petaminx never, as they would take minutes.
  const middle = slots.length > 40 && !slots.grid ? slots.reduce((m, s, k) => (s.area > slots[m].area ? k : m), 0) : -1;
  const large = middle >= 0 ? blobs.map((b, i) => i).sort((a, b) => blobs[b].area - blobs[a].area).slice(0, 16) : [];
  // Refined on all it lands on: first as it is, then bent to the photo's slant.
  // (Of many small stickers the far ones are met only as the near ones bend the pattern to them.)
  const bent = ({ map, hits }) => {
    for (const bend of slots.length > 40 && !slots.grid ? [similarity, ...Array(8).fill(affine)] : [similarity, affine]) {
      const ms = [], bs = [];
      hits.forEach((h, k) => { if (h >= 0) { ms.push(slots[k].xy); bs.push([blobs[h].x, blobs[h].y]); } });
      if (ms.length < 3) break;
      const next = bend(ms, bs);
      const again = landing(next, slots, blobs, step);
      if (again.filter((h) => h >= 0).length >= ms.length) { map = next; hits = again; }
    }
    return { map, hits, count: hits.filter((h) => h >= 0).length };
  };
  const tries = [];
  if (large.length) tries.push([large, pairs.filter(([k]) => k === middle)]);
  if (!large.length || slots.length < 90) tries.push([blobs.map((b, i) => i), pairs]);
  for (const [from, ways] of best ? [] : tries) {
    if (best && bent(best).count >= slots.length * 0.6) break;
    for (const b1 of from) for (const b2 of near[b1])
      for (const [k1, k2] of ways) {
        const m1 = slots[k1].xy, m2 = slots[k2].xy, p = blobs[b1], q = blobs[b2];
        const mx = m2[0] - m1[0], my = m2[1] - m1[1], bx = q.x - p.x, by = q.y - p.y;
        const den = mx * mx + my * my;
        const ar = (bx * mx + by * my) / den, ai = (by * mx - bx * my) / den;
        const s2 = ar * ar + ai * ai;
        const r1 = p.area / (s2 * slots[k1].area), r2 = q.area / (s2 * slots[k2].area);
        if (r1 < SIZE[0] || r1 > SIZE[1] || r2 < SIZE[0] || r2 > SIZE[1]) continue;
        const map = [ar, -ai, ai, ar, p.x - (ar * m1[0] - ai * m1[1]), p.y - (ai * m1[0] + ar * m1[1])];
        const hits = landing(map, slots, blobs, step);
        const count = hits.filter((h) => h >= 0).length;
        if (!best || count > best.count) { best = { count, map, hits }; ties.clear(); }
        else if (close && count === best.count && count === slots.length) {
          // On the same stickers the way that sits closest is kept: a Square-0's four of a side lie nearly alike turned a quarter.
          const key = hits.slice().sort((a, b) => a - b).join(), had = ties.get(key);
          if (!had && ties.size >= TIES) continue;
          const miss = missOf(map, slots, blobs, hits, step);
          if (!had || miss < had.miss) ties.set(key, { count, map, hits, miss });
        }
      }
  }
  // A small pattern can land whole on stickers of the faces beside its own as well: the laying that
  // sits closest, sizes too, is the face. Another must be clearly closer than the first one found.
  if (best && ties.size) {
    let least = missOf(best.map, slots, blobs, best.hits, step) - 0.02;
    for (const t of ties.values()) if (t.miss < least) { least = t.miss; best = t; }
  }
  if (!best || best.count < 2) return null;
  const { map, hits } = bent(best);
  // How far off the stickers found lie, on average, as a share of the step between stickers.
  const s1 = scaleOf(map);
  let err = 0, n = 0;
  hits.forEach((h, k) => {
    if (h < 0) return;
    const [x, y] = place(map, slots[k].xy);
    err += Math.hypot(blobs[h].x - x, blobs[h].y - y) / (s1 * step[k]);
    n++;
  });
  return { map, hits, count: n, err: n ? err / n : 0 };
}

// The colour of a slot under `map`: the middle value of red, green and blue over the inner part
// of the sticker. Null when most of it lies outside the picture.
export function colourAt(seen, slot, map, share = SAMPLE, dull = false) {
  const { rgb, w, h } = seen;
  const poly = slot.poly.map(([x, y]) => [slot.xy[0] + (x - slot.xy[0]) * share, slot.xy[1] + (y - slot.xy[1]) * share]);
  const xs = poly.map((p) => p[0]), ys = poly.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const inside = (x, y) => {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  };
  const R = [], G = [], B = [];
  let tried = 0;
  const N = 14;
  for (let i = 0; i <= N; i++)
    for (let j = 0; j <= N; j++) {
      const mx = x0 + ((x1 - x0) * i) / N, my = y0 + ((y1 - y0) * j) / N;
      if (!inside(mx, my)) continue;
      tried++;
      const [px, py] = place(map, [mx, my]);
      const x = Math.round(px), y = Math.round(py);
      if (x < 0 || y < 0 || x >= w || y >= h) continue;
      const o = (y * w + x) * 3;
      R.push(rgb[o]); G.push(rgb[o + 1]); B.push(rgb[o + 2]);
    }
  if (!tried || R.length < tried * 0.6) return null;
  const mid = (a) => { a.sort((p, q) => p - q); return a[a.length >> 1]; };
  if (dull) {
    // The quarter of the points a shine reached least, and how unlike the brightest quarter they are.
    const at = R.map((_v, i) => i).sort((a, b) => R[a] + G[a] + B[a] - R[b] - G[b] - B[b]), q = Math.max(3, at.length >> 2);
    const of = (list) => [R, G, B].map((c) => mid(list.map((i) => c[i])));
    const low = of(at.slice(0, q)), high = of(at.slice(-q));
    // A shine adds as much to red, green and blue; the edge of a shadow takes a share of each.
    const more = Math.min(...low.map((v, k) => high[k] - v));
    return { rgb: more > SHINE ? low : [mid(R), mid(G), mid(B)], shine: more > SHINE ? more : 0 };
  }
  return [mid(R), mid(G), mid(B)];
}
const SHINE = 25; // a sticker this much brighter at one end than at the other (0-255) has a shine or a shadow's edge on it

// One photo: which kind of face it shows (a class of the model) and the colour of each slot.
// Returns { ok, cls, count, colors: per slot of the class's ref plane (null where unseen) }.
export function readShot(image, model) {
  return readSeen(findBlobs(image, model.solid), model);
}
// The same from the stickers found in the photo (findBlobs).
// only: the classes the photo may show (all when not given). turn: the angles the photo may lie at
// against the class's pattern (a side taken top up: the angles of its spots on that side); a pattern
// that looks much the same turned is then laid the nearest of those ways.
export function readSeen(seen, model, only = null, turn = null) {
  let best = null;
  model.classes.forEach((c, ci) => {
    if (only && !only.includes(ci)) return;
    const slots = model.planes[c.ref].slots;
    let laid = layPattern(seen.blobs, slots, chosen(model));
    if (!laid) return;
    const at = Math.atan2(laid.map[2], laid.map[0]);
    const want = turn == null || !turn.length ? null : turn.reduce((a, b) => (Math.abs(angleOff(at, b)) < Math.abs(angleOff(at, a)) ? b : a));
    if (want != null && Math.abs(angleOff(at, want)) > 0.6) {
      const back = turnTo(laid, slots, seen.blobs, want);
      if (back.count >= laid.count - 1) laid = back;
    }
    // The small faces of a box lie on part of its big ones: what goes on past the pattern counts too.
    const share = BOX_SHOTS.includes(model.kind) ? faceFit(seen, slots, laid) : laid.count / slots.length;
    if (!best || share > best.share + 1e-9 || (Math.abs(share - best.share) < 1e-9 && laid.count > best.count)) best = { ...laid, share, cls: ci };
  });
  if (best) best.share = best.count / model.planes[model.classes[best.cls].ref].slots.length;
  if (!best || best.share < 0.5) return { ok: false, blobs: seen.blobs.length };
  const slots = model.planes[model.classes[best.cls].ref].slots;
  return { ok: true, cls: best.cls, count: best.count, share: best.share, map: best.map, hits: best.hits, colors: slots.map((s) => colourAt(seen, s, best.map)), seen };
}

// ---------- 2. colours ----------

export function lab([r, g, b]) {
  const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  const R = lin(r), G = lin(g), B = lin(b);
  const X = (0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.95047, Y = 0.2126 * R + 0.7152 * G + 0.0722 * B, Z = (0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.08883;
  const f = (t) => (t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116);
  return [116 * f(Y) - 16, 500 * (f(X) - f(Y)), 200 * (f(Y) - f(Z))];
}
export const apart = (p, q) => Math.hypot(0.6 * (p[0] - q[0]), p[1] - q[1], p[2] - q[2]);

// The cheapest way to give each row a different column (rows ≤ columns): column per row.
export function assign(cost) {
  const n = cost.length, m = cost[0].length;
  const u = new Float64Array(n + 1), v = new Float64Array(m + 1), p = new Int32Array(m + 1), way = new Int32Array(m + 1);
  for (let i = 1; i <= n; i++) {
    p[0] = i;
    let j0 = 0;
    const minv = new Float64Array(m + 1).fill(Infinity), used = new Uint8Array(m + 1);
    do {
      used[j0] = 1;
      const i0 = p[j0];
      let delta = Infinity, j1 = 0;
      for (let j = 1; j <= m; j++) {
        if (used[j]) continue;
        const cur = cost[i0 - 1][j - 1] - u[i0] - v[j];
        if (cur < minv[j]) { minv[j] = cur; way[j] = j0; }
        if (minv[j] < delta) { delta = minv[j]; j1 = j; }
      }
      for (let j = 0; j <= m; j++) {
        if (used[j]) { u[p[j]] += delta; v[j] -= delta; } else minv[j] -= delta;
      }
      j0 = j1;
    } while (p[j0] !== 0);
    do { const j1 = way[j0]; p[j0] = p[j1]; j0 = j1; } while (j0);
  }
  const out = new Array(n).fill(-1);
  for (let j = 1; j <= m; j++) if (p[j]) out[p[j] - 1] = j - 1;
  return out;
}

// The same for columns that come in groups all alike (a colour's places): cost[i][g] is row i's cost in
// group g, room[g] how many rows it holds. Rows go in one by one; each may push rows already in from
// group to group along the cheapest chain. Returns the group per row. As good as assign, and on the
// 1212 stickers of a Petaminx far quicker.
export function shareOut(cost, room) {
  const G = room.length, inside = room.map(() => []), at = new Array(cost.length).fill(-1);
  // step[a][b]: the row of group a that goes over to b at the least extra cost.
  const step = room.map(() => new Array(G).fill(null));
  const renew = (a) => {
    for (let b = 0; b < G; b++) {
      let best = null;
      if (b !== a) for (const i of inside[a]) { const c = cost[i][b] - cost[i][a]; if (!best || c < best.c) best = { i, c }; }
      step[a][b] = best;
    }
  };
  for (let i = 0; i < cost.length; i++) {
    const far = cost[i].slice(), from = new Array(G).fill(-1);
    for (let round = 0, moved = true; moved && round < G; round++) {
      moved = false;
      for (let a = 0; a < G; a++)
        for (let b = 0; b < G; b++) {
          const s = step[a][b];
          if (s && far[a] + s.c < far[b] - 1e-9) { far[b] = far[a] + s.c; from[b] = a; moved = true; }
        }
    }
    let end = -1;
    for (let g = 0; g < G; g++) if (inside[g].length < room[g] && (end < 0 || far[g] < far[end])) end = g;
    const changed = new Set([end]);
    for (let g = end; from[g] >= 0; g = from[g]) {
      const a = from[g], { i: row } = step[a][g];
      inside[a].splice(inside[a].indexOf(row), 1);
      inside[g].push(row);
      at[row] = g;
      changed.add(a);
      end = a;
    }
    inside[end].push(i);
    at[i] = end;
    changed.forEach(renew);
  }
  return at;
}
// The light on each sticker when a shadow may lie on part of a photo: in each photo the straight edge is
// sought with a light of its own on either side that brings its stickers nearest to the colours; no edge when
// that is nearly as good.
const LIGHTS = Array.from({ length: 19 }, (_x, i) => 0.7 * 1.075 ** i); // up to 2.6 times as bright
function lightOn(seen, centres, photo, spot, trust, gain, pick = null) {
  const out = new Array(seen.length).fill(1);
  for (const ph of new Set(photo)) {
    const mine = photo.map((_p, i) => i).filter((i) => photo[i] === ph);
    const miss = mine.map((i) => LIGHTS.map((k) => {
      const p = lab(seen[i].map((v) => Math.min(255, v * gain * k)));
      return Math.min(900, ...(pick ? [centres[pick[i]]] : centres).map((c) => apart(p, c) ** 2)) * (trust ? trust[i] : 1);
    }));
    const best = (side) => {
      let least = { sum: 0, k: 1 };
      if (side.length) least = { sum: Infinity, k: 1 };
      if (side.length) LIGHTS.forEach((k, j) => { const sum = side.reduce((t, m) => t + miss[m][j], 0) + EVEN * Math.log(k) ** 2; if (sum < least.sum) least = { sum, k }; });
      return least;
    };
    const all = mine.map((_i, m) => m), whole = best(all);
    let got = { sum: whole.sum - EDGE, sides: [[all, whole.k]] };
    for (let a = 0; a < 12; a++) {
      const [c, s] = [Math.cos((a * Math.PI) / 12), Math.sin((a * Math.PI) / 12)], at = mine.map((i) => c * spot[i][0] + s * spot[i][1]);
      const order = all.slice().sort((x, y) => at[x] - at[y]);
      for (let cut = 1; cut < order.length; cut++) {
        if (at[order[cut]] - at[order[cut - 1]] < 1e-6) continue;
        const [one, two] = [order.slice(0, cut), order.slice(cut)], [p, q] = [best(one), best(two)];
        if (p.sum + q.sum < got.sum) got = { sum: p.sum + q.sum, sides: [[one, p.k], [two, q.k]] };
      }
    }
    for (const [side, k] of got.sides) for (const m of side) out[mine[m]] = k;
  }
  return out;
}
const EVEN = 60, EDGE = 150; // what a light far from even, and an edge, must be worth
// More stickers than this are shared out by shareOut.
const MANY = 700;

// Shares the colours seen out among the puzzle's colours, each taking `counts` of them.
// Returns per seen colour { letter, cost: letter → how far worse that letter fits }. photo: per
// seen colour the photo it came from, so that each photo's light is matched on its own.
export function shareColours(seen, counts, photo = null, { spot = null, trust = null, want = null } = {}) {
  const letters = Object.keys(counts);
  // The light of the photos: the bright stickers are taken as about as bright as the paint.
  const tops = seen.map((c) => Math.max(...c)).sort((a, b) => a - b);
  const gain = Math.min(2.5, Math.max(0.7, 235 / Math.max(1, tops[Math.floor(tops.length * 0.9)])));
  const light = new Map();
  const local = spot && new Float64Array(seen.length).fill(1); // the light on each sticker, where a shadow lies on part of a photo
  const shine = (i) => gain * (photo ? light.get(photo[i]) ?? 1 : 1) * (local ? local[i] : 1);
  let pts = seen.map((c, i) => lab(c.map((v) => Math.min(255, v * shine(i)))));
  let centres = letters.map((l) => lab(PAINT[l] || [128, 128, 128]));
  // Capacities scaled when not every sticker was seen.
  const total = letters.reduce((s, l) => s + counts[l], 0);
  const columns = [];
  letters.forEach((l, li) => { for (let k = 0; k < Math.ceil((counts[l] * seen.length) / total) + 1; k++) columns.push(li); });
  const room = letters.map((_, li) => columns.filter((c) => c === li).length);
  let pick = null;
  const meet = () => letters.map((_l, li) => {
    const mine = pts.filter((_, i) => pick[i] === li && (!trust || trust[i] === 1));
    return mine.length ? [0, 1, 2].map((k) => mine.reduce((s, p) => s + p[k], 0) / mine.length) : centres[li];
  });
  if (want) {
    // The colours the pieces placed before ask for: the light and the colours are measured with them first.
    pick = want.map((l) => letters.indexOf(l));
    for (let turn = 0; turn < 3; turn++) {
      centres = meet();
      if (local) lightOn(seen, centres, photo, spot, trust, gain, pick).forEach((v, i) => { local[i] = v; });
      pts = seen.map((c, i) => lab(c.map((v) => Math.min(255, v * gain * (local ? local[i] : 1)))));
    }
    centres = meet();
  }
  for (let round = 0; round < 8; round++) {
    const cost = (list) => pts.map((p, i) => list.map((li) => apart(p, centres[li]) ** 2 * (trust ? trust[i] : 1)));
    const got = pts.length > MANY ? shareOut(cost(letters.map((_, li) => li)), room) : assign(cost(columns)).map((j) => columns[j]);
    const settled = pick && got.every((v, i) => v === pick[i]);
    pick = got;
    if (photo && !local && round < 4) {
      // Each photo's light: how much brighter its stickers are than the colours they were given.
      const ratios = new Map();
      seen.forEach((c, i) => {
        const want = centres[pick[i]][0], have = lab(c.map((v) => Math.min(255, v * gain)))[0];
        if (have > 8) { if (!ratios.has(photo[i])) ratios.set(photo[i], []); ratios.get(photo[i]).push(want / have); }
      });
      let moved = false;
      for (const [ph, rs] of ratios) {
        rs.sort((a, b) => a - b);
        const k = Math.min(1.4, Math.max(0.7, rs[rs.length >> 1]));
        if (Math.abs(k - (light.get(ph) ?? 1)) > 0.01) moved = true;
        light.set(ph, k);
      }
      if (moved) pts = seen.map((c, i) => lab(c.map((v) => Math.min(255, v * shine(i)))));
    }
    if (local && round < 6) {
      lightOn(seen, centres, photo, spot, trust, gain).forEach((v, i) => { local[i] = v; });
      pts = seen.map((c, i) => lab(c.map((v) => Math.min(255, v * gain * local[i]))));
    }
    if (settled && round >= 4) break;
    centres = meet();
  }
  const spread = Math.max(6, pts.map((p, i) => apart(p, centres[pick[i]])).sort((a, b) => a - b)[Math.floor(pts.length / 2)]);
  return pts.map((p, i) => {
    const own = apart(p, centres[pick[i]]);
    const cost = {};
    letters.forEach((l, li) => { cost[l] = li === pick[i] ? 0 : Math.min(3, Math.max(0.4, (apart(p, centres[li]) - own) / spread + 0.4)) * (trust ? trust[i] : 1); });
    return { letter: letters[pick[i]], cost };
  });
}

// ---------- 3. which face each photo shows, and the pieces ----------

// shots: per photo { cls, colors: per slot of the ref plane, each { letter, cost } or null }.
// Returns the cheapest ways, each { cost, spots: per photo its spot }.
const TAU = 2 * Math.PI;
// How far off upright (radians) a photo taken top up may lie: every way its face can stand within it is
// tried, as on a puzzle of many faces the photo may lie nearer to another face's way than its own.
const LEAN = 0.3;
function layPhotos(model, shots, beside = false) {
  const { planes, places, classes } = model;
  const base = [];
  let total = 0;
  for (const pl of planes) { base.push(total); total += pl.slots.length; }
  const slotPlace = new Int32Array(total);
  planes.forEach((pl, pi) => pl.slots.forEach((s, si) => { slotPlace[base[pi] + si] = s.place; }));
  const placeSlots = places.map((p) => p.slots.map(([pi, si]) => base[pi] + si));
  // The cheapest piece for a place, given what is seen at its slots.
  const placeCost = (seenAt, pi) => {
    const slots = placeSlots[pi];
    let least = Infinity;
    for (const fit of places[pi].fits) {
      let c = 0;
      for (let k = 0; k < slots.length && c < least; k++) {
        const o = seenAt[slots[k]];
        if (o) c += o.cost[fit.colors[k]];
      }
      if (c < least) least = c;
    }
    return least;
  };
  // The first photo is laid in one way of each kind only, when which way is up is not known.
  let beam = [{ cost: 0, spots: new Array(shots.length).fill(null), seenAt: new Array(total).fill(null), placeCost: new Float64Array(places.length), used: 0, checked: 0, score: 0 }];
  // The ways shot i can lie.
  const spotsOf = (i) => {
    const shot = shots[i], c = classes[shot.cls];
    if (shot.turn == null) return c.spots;
    // Photos taken upright (the puzzle's top up) stand only one way on a side face; on the top and
    // bottom faces, which way is up is not known.
    const flat = (sp) => Math.abs(model.planes[sp.plane].n[1]) > 0.9;
    const off = c.spots.map((sp) => Math.abs(((shot.turn - sp.angle) % TAU + TAU + Math.PI) % TAU - Math.PI));
    const least = Math.min(...c.spots.map((sp, k) => (flat(sp) ? Infinity : off[k])));
    return c.spots.filter((sp, k) => flat(sp) || off[k] <= Math.max(least + 0.05, LEAN));
  };
  const once = (i) => { const { spots } = classes[shots[i].cls]; return spots.filter((s, k) => spots.findIndex((o) => o.id === s.id) === k); };
  const lay = (state, i, spot) => {
    const shot = shots[i], seenAt = state.seenAt.slice(), touched = new Set();
    spot.perm.forEach((sk, k) => {
      const at = base[spot.plane] + sk;
      seenAt[at] = shot.colors[k];
      touched.add(slotPlace[at]);
    });
    const pc = state.placeCost.slice();
    let cost = state.cost, checked = state.checked;
    for (const pi of touched) {
      const v = placeCost(seenAt, pi);
      cost += v - pc[pi];
      pc[pi] = v;
      // A piece seen on two photos that agree is a sign the photos were laid side by side right.
      const n = placeSlots[pi].reduce((k, at) => k + (seenAt[at] ? 1 : 0), 0);
      const was = placeSlots[pi].reduce((k, at) => k + (state.seenAt[at] ? 1 : 0), 0);
      if (n >= 2 && was < 2) checked++;
    }
    const spots = state.spots.slice();
    spots[i] = spot;
    return { cost, spots, seenAt, placeCost: pc, used: state.used | (1 << spot.plane), checked, score: cost - 0.05 * checked };
  };
  const width = wide(model) ? BOX_BEAM : BEAM;
  const ways = shots.map((_, i) => spotsOf(i));
  if ((beside || chosen(model)) && !BOX_SHOTS.includes(model.kind) && shots.length === planes.length) {
    // Face by face, each the one that shares most pieces with those laid before it, and every photo
    // left tried on it: the colours then tell from the second photo on. Photo by photo, the first
    // few of a puzzle of twelve faces lie apart, in more ways than are kept, all as good.
    const near = planes.map((_, a) => planes.map((_, b) => places.filter((p) => p.slots.some(([x]) => x === a) && p.slots.some(([x]) => x === b)).length));
    const nextTo = new Map();
    const nextPlane = (used) => {
      if (!nextTo.has(used)) {
        let best = -1, most = -1;
        planes.forEach((_, b) => {
          if (used & (1 << b)) return;
          const n = planes.reduce((k, _, a) => k + (used & (1 << a) ? near[a][b] : 0), 0);
          if (n > most) { most = n; best = b; }
        });
        nextTo.set(used, best);
      }
      return nextTo.get(used);
    };
    planes.forEach((_, step) => {
      const next = [];
      for (const state of beam) {
        if (step === 0 && shots[0].turn == null) { for (const spot of once(0)) next.push(lay(state, 0, spot)); continue; }
        const plane = nextPlane(state.used);
        shots.forEach((_, i) => { if (!state.spots[i]) for (const spot of ways[i]) if (spot.plane === plane) next.push(lay(state, i, spot)); });
      }
      next.sort((a, b) => a.score - b.score);
      // Photos that look alike change places without a difference: such ways are kept once.
      const looks = new Set();
      beam = [];
      for (const state of next) {
        const look = state.seenAt.map((o) => (o ? o.letter : '-')).join('');
        if (looks.has(look)) continue;
        looks.add(look);
        beam.push(state);
        if (beam.length === width) break;
      }
    });
    return { beam, base, placeSlots };
  }
  shots.forEach((_, i) => {
    const next = [];
    for (const state of beam)
      for (const spot of i === 0 && shots[0].turn == null ? once(0) : ways[i])
        if (!(state.used & (1 << spot.plane))) next.push(lay(state, i, spot));
    next.sort((a, b) => a.score - b.score);
    beam = next.slice(0, width);
  });
  return { beam, base, placeSlots };
}

// The pieces for the colours a way of laying the photos gives: per piece its rotation index.
export function placePieces(model, seenAt, placeSlots, extra) {
  const { places, parts } = model;
  const rs = parts.map(() => 0);
  // Places that can hold the same pieces are settled together.
  const groups = [];
  places.forEach((p, pi) => {
    const pieces = new Set(p.fits.map((f) => f.piece));
    const g = groups.find((x) => [...pieces].some((j) => x.pieces.has(j)));
    if (g) { g.places.push(pi); for (const j of pieces) g.pieces.add(j); } else groups.push({ places: [pi], pieces });
  });
  let cost = 0;
  const wrong = [], asked = [];
  for (const g of groups) {
    const pieces = [...g.pieces];
    const best = g.places.map((pi) => {
      const slots = placeSlots[pi];
      const byPiece = new Map();
      for (const fit of places[pi].fits) {
        let c = extra ? extra(pi, fit) : 0;
        slots.forEach((at, k) => { const o = seenAt[at]; if (o) c += o.cost[fit.colors[k]]; });
        const was = byPiece.get(fit.piece);
        if (!was || c < was.c) byPiece.set(fit.piece, { c, fit });
      }
      return byPiece;
    });
    const matrix = best.map((byPiece) => pieces.map((j) => (byPiece.has(j) ? byPiece.get(j).c : 1e6)));
    const pick = assign(matrix);
    g.places.forEach((pi, k) => {
      const { c, fit } = best[k].get(pieces[pick[k]]);
      cost += c;
      rs[fit.piece] = fit.r;
      placeSlots[pi].forEach((at, s) => { const o = seenAt[at]; asked[at] = fit.colors[s]; if (o && o.letter !== fit.colors[s]) wrong.push(at); });
    });
  }
  return { rs, cost, wrong, asked };
}

// ---------- 4. the whole puzzle turned ----------

const carry = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
const same = (a, b) => Math.abs(a[0] - b[0]) < 1e-3 && Math.abs(a[1] - b[1]) < 1e-3 && Math.abs(a[2] - b[2]) < 1e-3;

// A piece with no coloured face (the inside of a 3x3x4) shows no photo where it is: it stays as it is
// at home and does not count.
export function settle(model, rs) {
  const { group, mul, parts, still } = model;
  const shown = parts.map((p) => !!(p.faces.length || p.centre));
  let best = null;
  group.forEach((_, h) => {
    const next = rs.map((r, j) => (shown[j] ? mul[h][r] : 0));
    let off = 0;
    parts.forEach((p, j) => {
      if (!still[j] || !shown[j]) return;
      const g = group[next[j]];
      if (!same(carry(g, p.home), p.home)) off += 2;
      else if (still[j] === 'still' && !p.faces.every((f) => same(carry(g, f.mid), f.mid))) off += 1;
    });
    if (!best || off < best.off) best = { off, rs: next };
  });
  return best;
}

// A void cube's centres cannot be seen: they are put where the corners and edges need them to be
// (an odd swap of edges means the middle slice has been turned a quarter).
function voidCentres(model, rs) {
  const { group, parts } = model;
  const at = (j) => carry(group[rs[j]], parts[j].home);
  const parity = (list) => {
    const index = list.map((j) => list.findIndex((k) => same(parts[k].home, at(j))));
    let odd = 0;
    const seen = new Set();
    for (let i = 0; i < index.length; i++) {
      if (seen.has(i)) continue;
      let len = 0;
      for (let k = i; !seen.has(k); k = index[k]) { seen.add(k); len++; }
      odd ^= (len - 1) & 1;
    }
    return odd;
  };
  const corners = parts.map((p, j) => j).filter((j) => parts[j].faces.length === 3);
  const edges = parts.map((p, j) => j).filter((j) => parts[j].faces.length === 2);
  const out = rs.slice();
  const centres = parts.map((p, j) => j).filter((j) => parts[j].centre);
  const turn = group.findIndex((g) => same([g[0], g[1], g[2]], [1, 0, 0]) && same([g[3], g[4], g[5]], [0, 0, -1]));
  const swap = parity(corners) !== parity(edges);
  for (const j of centres) out[j] = swap && parts[j].home[0] === 0 ? turn : 0;
  return out;
}

// A super cube's centre shows which way it is turned by a mark (the 3D view draws an arrow). The
// mark is what differs from the sticker's own colour; where it points is where it runs out thin.
function markOf(seen, slot, map) {
  const { rgb, w, h } = seen;
  const pts = [];
  const xs = slot.poly.map((p) => p[0]), ys = slot.poly.map((p) => p[1]);
  const N = 24, cx = slot.xy[0], cy = slot.xy[1];
  const half = 0.8 * Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) / 2;
  for (let i = 0; i <= N; i++)
    for (let j = 0; j <= N; j++) {
      const mx = cx - half + (2 * half * i) / N, my = cy - half + (2 * half * j) / N;
      const [px, py] = place(map, [mx, my]);
      const x = Math.round(px), y = Math.round(py);
      if (x < 0 || y < 0 || x >= w || y >= h) continue;
      const o = (y * w + x) * 3;
      pts.push({ x: mx - cx, y: my - cy, c: lab([rgb[o], rgb[o + 1], rgb[o + 2]]) });
    }
  if (pts.length < 50) return null;
  const sorted = (k) => pts.map((p) => p.c[k]).sort((a, b) => a - b);
  const mid = [0, 1, 2].map((k) => sorted(k)[pts.length >> 1]);
  const marked = pts.filter((p) => apart(p.c, mid) > 25);
  if (marked.length < pts.length * 0.04 || marked.length > pts.length * 0.6) return null;
  const mx = marked.reduce((s, p) => s + p.x, 0) / marked.length, my = marked.reduce((s, p) => s + p.y, 0) / marked.length;
  // The third moment along each way: positive toward the thin end.
  const skew = (dx, dy) => marked.reduce((s, p) => s + ((p.x - mx) * dx + (p.y - my) * dy) ** 3, 0) / marked.length / half ** 3;
  return { x: skew(1, 0), y: skew(0, 1) };
}

// Where a super cube's arrow points on each face of a piece at home, as the 3D view draws it: its
// sticker turned from facing the viewer (+z) to the face's normal the shortest way.
function arrowOf(n) {
  if (n[2] > 0.999) return [0, 1, 0];
  if (n[2] < -0.999) return [0, 1, 0];
  const ax = [-n[1], n[0], 0], s = Math.hypot(...ax), c = n[2];
  const k = ax.map((v) => v / s), v = [0, 1, 0];
  const kv = k[0] * v[0] + k[1] * v[1] + k[2] * v[2];
  const cr = [k[1] * v[2] - k[2] * v[1], k[2] * v[0] - k[0] * v[2], k[0] * v[1] - k[1] * v[0]];
  return v.map((x, i) => x * c + cr[i] * s + k[i] * kv * (1 - c));
}

// ---------- 5. states the puzzle can reach ----------

// Photos of a face are often about as good turned (a Floppy's top, a Dino's faces), and the pieces
// they give then make a puzzle no turns can make. The group the turns (and turning the whole
// puzzle) make on the stickers' places is kept as a Schreier–Sims table (Knuth's way), so a state
// can be tested by sifting it through. That is for the 3x3 cubes; a puzzle of twisty.js is judged
// kind by kind instead (core/reach.js): pieces that look alike may stand in each other's places, or
// turned a way that cannot be seen, which the table takes for states no turns make, and for a puzzle
// of many layers it would be far too big.
const reach = new Map();
export function reachOf(model) {
  // A model with a base reads rotations from there.
  if (model.base && model.kind !== 'square1') return (rs) => { const q = model.make(); q.setState(rs.map((r, j) => model.mul[r][model.base[j]])); return reachable(q) !== false; };
  if (reach.has(model.kind)) return reach.get(model.kind);
  if (model.make().twisty && model.kind !== 'square1') {
    reach.set(model.kind, (rs) => { const q = model.make(); q.setState(Array.from(rs)); return reachable(q) !== false; });
    return reach.get(model.kind);
  }
  const { parts, group, mul } = model;
  const key = (v) => v.map((x) => Math.round(x * 100)).join(',');
  const spots = new Map();
  parts.forEach((p) => p.faces.forEach((f) => { if (!spots.has(key(f.mid))) spots.set(key(f.mid), spots.size); }));
  const n = spots.size;
  // A state as where each sticker's place at home has gone.
  const permOf = (rs) => {
    const out = new Int32Array(n).fill(-1);
    parts.forEach((p, j) => p.faces.forEach((f) => { out[spots.get(key(f.mid))] = spots.get(key(carry(group[rs[j]], f.mid))) ?? -1; }));
    return out;
  };
  let moves = [];
  const puzzle = model.make();
  if (puzzle.moves && !puzzle.def?.square1) moves = puzzle.moves();
  else if (!puzzle.moves) moves = ['U', 'D', 'L', 'R', 'F', 'B', 'M', 'E', 'S'];
  if (!moves.length) { reach.set(model.kind, () => true); return reach.get(model.kind); }
  const gens = moves.map((m) => { const q = model.make(); q.apply(m); return permOf(stateOf(model, q)); });
  // A few whole turns that make all the others.
  const made = new Set([0]);
  for (let h = 1; h < group.length && made.size < group.length; h++) {
    if (made.has(h)) continue;
    gens.push(permOf(parts.map(() => h)));
    let grew = true;
    made.add(h);
    while (grew) { grew = false; for (const a of [...made]) for (const b of [...made]) { const c = mul[a][b]; if (!made.has(c)) { made.add(c); grew = true; } } }
  }
  if (gens.some((g) => g.includes(-1))) { reach.set(model.kind, () => true); return reach.get(model.kind); }
  const id = Int32Array.from({ length: n }, (_, i) => i);
  const then = (a, b) => { const c = new Int32Array(n); for (let i = 0; i < n; i++) c[i] = b[a[i]]; return c; };
  const inv = (a) => { const c = new Int32Array(n); for (let i = 0; i < n; i++) c[a[i]] = i; return c; };
  const T = Array.from({ length: n }, (_, k) => { const row = new Array(n).fill(null); row[k] = id; return row; });
  const Ti = Array.from({ length: n }, (_, k) => { const row = new Array(n).fill(null); row[k] = id; return row; });
  const S = Array.from({ length: n }, () => []);
  const isId = (p) => p.every((v, i) => v === i);
  // What is left of p (which fixes the places before k) after sifting it down from level k.
  const sift = (k, p) => {
    for (; k < n; k++) {
      const j = p[k];
      if (!T[k][j]) return { k, p };
      if (j !== k) p = then(p, Ti[k][j]);
    }
    return { k: n, p };
  };
  let work = 0;
  const A = (k, g) => {
    S[k].push(g);
    for (let j = 0; j < n; j++) if (T[k][j]) B(k, then(T[k][j], g));
  };
  const B = (k, g) => {
    if (++work > 4e6) throw new Error('reach');
    const j = g[k];
    if (T[k][j]) {
      const h = then(g, Ti[k][j]);
      const left = sift(k + 1, h);
      if (!isId(left.p)) A(left.k, left.p);
    } else {
      T[k][j] = g; Ti[k][j] = inv(g);
      for (const s of S[k]) B(k, then(g, s));
    }
  };
  let test;
  try {
    for (const g of gens) { const left = sift(0, g); if (!isId(left.p)) A(left.k, left.p); }
    test = (rs) => { const p = permOf(rs); return !p.includes(-1) && isId(sift(0, p).p); };
  } catch {
    test = () => true;
  }
  reach.set(model.kind, test);
  return test;
}
// Pieces that look the same as each other: per look with more than one, the first two and the rotation
// that takes the first's place at home, colours and all, to the second's.
const twinsOf = new Map();
function twins(model) {
  if (twinsOf.has(model.kind)) return twinsOf.get(model.kind);
  const { parts, group } = model, out = [], taken = new Set();
  parts.forEach((p, a) => {
    if (taken.has(a) || !p.faces.length) return;
    let first = true;
    for (let b = a + 1; b < parts.length; b++) {
      const q = parts[b];
      if (taken.has(b) || q.faces.length !== p.faces.length) continue;
      const g = group.findIndex((m) => same(carry(m, p.home), q.home) && p.faces.every((f) => q.faces.some((o) => o.color === f.color && same(carry(m, f.mid), o.mid))));
      if (g < 0) continue;
      taken.add(b);
      if (first) out.push([a, b, g, group.findIndex((m) => same(carry(m, q.home), p.home) && q.faces.every((f) => p.faces.some((o) => same(carry(m, f.mid), o.mid))))]);
      first = false;
    }
  });
  twinsOf.set(model.kind, out);
  return out;
}
// The state as the turns can make it: as it is, or with two pieces that look the same in each other's
// places, of one look or of two (the photos cannot tell them apart, the turns can). Null when neither is.
function madeBy(model, can, rs) {
  if (can(rs)) return rs;
  if (TWISTY[model.kind]?.deep) return null;
  const list = twins(model), { mul } = model;
  const swap = (from, [a, b, g, back]) => { const to = Array.from(from); to[a] = mul[from[b]][g]; to[b] = mul[from[a]][back]; return to; };
  for (const one of list) { const to = swap(rs, one); if (can(to)) return to; }
  for (let i = 0; i < list.length; i++)
    for (let j = i + 1; j < list.length; j++) { const to = swap(swap(rs, list[i]), list[j]); if (can(to)) return to; }
  return null;
}
function stateOf(model, puzzle) {
  if (puzzle.cubies && puzzle.cubies[0] && puzzle.cubies[0].m) return puzzle.cubies.map((c) => model.group.findIndex((g) => g.every((v, i) => v === c.m[i])));
  return puzzle.state;
}

// images: one per face, in any order and each turned any way. Returns
//   { ok: true, state: rotation index per piece, wrong: [{ photo, slot }] stickers whose colour
//     the pieces placed do not show, faces: per photo the plane it was laid on, cost,
//     fits: the turns can make it, others: more states the photos show as well, doubts: of state and
//     of each of those, the sides of pieces that are `wrong`, as core/marks.js marks them }
//   or { ok: false, error: 'count' | 'faces' (with photos: those not read) | 'pieces' }.
// upright: the photos were taken with the puzzle's top up (see layPhotos), which settles faces
// that look the same turned (a Floppy's strips, a Dino's faces).
export function readPhotos(kind, images, { upright } = {}) {
  if (kind === 'square1' || kind === 'square2') return readSquare1(images, { upright, kind });
  if (kind === 'square0') return readShaped(kind, images, upright);
  if (GLUED.includes(kind)) return readGlued(kind, images, upright);
  const model = photoModel(kind);
  if (images.length !== model.planes.length) return { ok: false, error: 'count', need: model.planes.length };
  const reads = images.map((img) => readShot(img, model));
  const lost = reads.map((r, i) => (r.ok ? -1 : i)).filter((i) => i >= 0);
  if (lost.length) return { ok: false, error: 'faces', photos: lost };
  return upright === undefined && BOX_SHOTS.includes(kind) ? readBoth(model, reads) : fromReads(model, reads, { upright });
}

// A puzzle whose turns change its shape, but into few shapes (a Square-0: 140): the photos are laid over
// every shape, and those they fit best are read in full.
const shapesOf = new Map();
function everyShape(kind) {
  if (shapesOf.has(kind)) return shapesOf.get(kind);
  const { pieces, group } = new Twisty(kind).built, start = new Twisty(kind);
  const lookOfShape = (st) => pieces.flatMap((p, i) => p.faces.filter((f) => f.color)
    .map((f) => f.points.map((q) => carry(group[st[i]], q).map((v) => Math.round(v * 50) + 0).join(',')).sort().join(' '))).sort().join('|');
  const seen = new Map([[lookOfShape(start.state), Array.from(start.state)]]);
  for (const st of seen.values())
    for (const move of start.moves()) {
      const next = new Twisty(kind);
      next.setState(st);
      if (!next.allowed(next.parse(move))) continue;
      next.apply(move);
      const look = lookOfShape(next.state);
      if (!seen.has(look)) seen.set(look, Array.from(next.state));
    }
  shapesOf.set(kind, [...seen.values()]);
  return shapesOf.get(kind);
}
const looked = new WeakMap();
function readShaped(kind, images, upright) {
  const home = photoModel(kind);
  if (images.length !== home.planes.length) return { ok: false, error: 'count', need: home.planes.length };
  // Kept while the photos are, as they are read a second time when they were not taken top up.
  if (!looked.has(images)) looked.set(images, { seen: images.map((img) => findBlobs(img)), known: new Map() });
  const { seen, known } = looked.get(images);
  // A pattern fits as well turned by quarters, so it is weighed once for all four.
  const names = new Map();
  const nameOf = (slots) => {
    if (!names.has(slots)) names.set(slots, [[1, 0], [0, 1], [-1, 0], [0, -1]].map(([c, d]) => slots
      .map(({ xy: [x, y] }) => [c * x - d * y, d * x + c * y].map((v) => Math.round(v * 20) + 0).join(',')).sort().join(' ')).sort()[0]);
    return names.get(slots);
  };
  const fitOf = (i, slots) => {
    const key = i + ':' + nameOf(slots);
    if (!known.has(key)) known.set(key, fitScore(seen[i].blobs, slots).score);
    return known.get(key);
  };
  // Each shape with every way of giving the photos to its faces, the best fits first: faces of one shape
  // can look nearly alike, so a second or third way is read too while the colours do not agree.
  const orders = [[]];
  while (orders[0].length < images.length) {
    const list = orders.shift();
    for (let j = 0; j < images.length; j++) if (!list.includes(j)) orders.push([...list, j]);
  }
  const ranked = everyShape(kind).flatMap((st) => {
    const model = photoModel(kind, st), table = seen.map((_, i) => model.planes.map((pl) => -fitOf(i, pl.seen || pl.slots)));
    return orders.map((planes) => ({ model, planes, off: planes.reduce((sum, j, i) => sum + table[i][j], 0) }));
  }).sort((a, b) => a.off - b.off);
  let out = null, tries = 0;
  const done = new Map(), good = [];
  for (const { model, planes, off } of ranked) {
    if (off > ranked[0].off + 9 || tries === 40 || (out && out.fits && out.cost < 1.5)) break;
    // Photos given to faces of one kind among themselves read the same.
    const kinds = planes.map((j) => model.classes.findIndex((c) => c.planes.includes(j)));
    if (!done.has(model)) done.set(model, new Set());
    if (done.get(model).has(kinds.join())) continue;
    done.get(model).add(kinds.join());
    tries++;
    const reads = seen.map((sn, i) => readSeen(sn, model, [kinds[i]]));
    if (reads.some((r) => !r.ok)) continue;
    const r = readOnce(model, reads, { upright });
    if (!r.ok) continue;
    if (r.fits) good.push(r);
    if (!out || (r.fits && !out.fits) || (r.fits === out.fits && r.cost < out.cost)) out = r;
  }
  if (!out) return { ok: false, error: 'faces', photos: seen.map((_, i) => i) };
  // Another shape can fit the photos about as well: then it is among the readings too.
  return out.fits ? together(home, [out, ...good.filter((r) => r !== out && r.cost <= out.cost + 0.5)]) : out;
}
// The first of these readings, with what the rest show that it does not among its others.
function together(model, list) {
  const looks = [], states = [], doubts = [];
  for (const r of list)
    [r.state, ...r.others].forEach((st, i) => {
      const look = lookOf(model, st);
      if (!looks.includes(look)) { looks.push(look); states.push(st); doubts.push(r.doubts[i]); }
    });
  return { ...list[0], others: states.slice(1), doubts };
}

// Cubes with pieces glued together, the glued ones moving about: their faces show the nine squares of a
// plain 3x3, so they are read as one, and the pieces are then found by the colours of the squares.
const GLUED = ['bicube', 'alcatraz'];
// Those whose photos are read all together (readPhotos), as one alone does not tell what it shows.
export const TOGETHER = ['square1', 'square2', 'square0', ...GLUED];
function readGlued(kind, images, upright) {
  const plain = photoModel('plain'), r = readPhotos('plain', images, { upright });
  if (!r.ok) return r;
  const found = [r.state, ...r.others].map((rs) => glueOn(photoModel(kind), plain, rs)).filter(Boolean);
  if (!found.length) return { ok: false, error: 'pieces' };
  return { ...r, state: found[0], others: found.slice(1), doubts: found.map(() => []) }; // the squares are those of the plain cube's pieces
}
// The state of a glued cube that shows the colours a plain 3x3 in state rs does: every piece laid where
// all its squares are of the right colour, no two on one square. Null when there is none.
function glueOn(model, plain, rs) {
  // The two models are of different sizes: a place is told by thirds of the way out to the face.
  const keyIn = (m) => { const out = Math.max(...m.parts[0].faces[0].mid.map(Math.abs)); return (v) => v.map((x) => Math.round((3 * x) / out) + 0).join(','); };
  const key = keyIn(model), keyPlain = keyIn(plain);
  const shown = new Map();
  plain.parts.forEach((p, i) => p.faces.forEach((f) => shown.set(keyPlain(carry(plain.group[rs[i]], f.mid)), f.color)));
  const ways = model.parts.map((p) => model.group.map((g, r) => ({ r, at: p.faces.map((f) => key(carry(g, f.mid))) }))
    .filter(({ at }) => at.every((k, n) => shown.get(k) === p.faces[n].color)));
  const order = model.parts.map((_, i) => i).sort((a, b) => ways[a].length - ways[b].length);
  const state = model.parts.map(() => 0), used = new Set();
  const lay = (n) => {
    if (n === order.length) return true;
    for (const { r, at } of ways[order[n]]) {
      if (at.some((k) => used.has(k))) continue;
      at.forEach((k) => used.add(k));
      state[order[n]] = r;
      if (lay(n + 1)) return true;
      at.forEach((k) => used.delete(k));
    }
    return false;
  };
  return lay(0) ? state : null;
}

// A box's photos when it is not known whether they were taken top up: turned a quarter they can still
// show a real puzzle read as if upright, and a wrong one. So they are read both ways, and every puzzle
// the turns can make that fits about as well as the best is given, those of upright photos first.
export function readBoth(model, reads) {
  reads = shareClasses(model, reads);
  if (!reads) return { ok: false, error: 'kinds' };
  const all = [fromReads(model, reads, { upright: true }), fromReads(model, reads)];
  const good = all.filter((r) => r.ok && r.fits), least = Math.min(...good.map((r) => r.cost));
  const near = good.filter((r) => r.cost <= least + 0.5);
  if (!near.length) return all.find((r) => !r.ok) || { ok: false, error: 'pieces' };
  return together(model, near);
}

// A sticker lost to a shine can make a big face of a box look like a small one. When the photos do
// not come to as many of each kind of face as the box has, each is given a kind anew, all together:
// those that fit best as a whole. Null when they are the faces of another puzzle.
function shareClasses(model, reads) {
  const need = model.classes.map((c) => c.planes.length);
  if (!BOX_SHOTS.includes(model.kind) || reads.length !== model.planes.length || reads.some((r) => !r.seen)) return reads;
  const ours = (list) => (list.reduce((sum, r) => sum + sizeOff(model, r), 0) > SIZE_OFF ? null : list);
  if (need.every((n, ci) => reads.filter((r) => r.cls === ci).length === n)) return ours(reads);
  const columns = need.flatMap((n, ci) => new Array(n).fill(ci));
  const table = reads.map((r) => model.classes.map((c) => faceFit(r.seen, model.planes[c.ref].slots, layPattern(r.seen.blobs, model.planes[c.ref].slots, chosen(model)))));
  const pick = assign(table.map((row) => columns.map((ci) => 1 - row[ci]))).map((j) => columns[j]);
  const out = reads.map((r, i) => (pick[i] === r.cls ? r : readSeen(r.seen, model, [pick[i]])));
  return out.every((r) => r.ok) ? ours(out) : reads;
}
// How far the size of the face in a photo is from the kind of face it was taken for: one for each side
// of the pattern where no sticker was found, or past which the face goes on. SIZE_OFF: the most that
// photos of the right puzzle add up to, as a shine hides a sticker or two; another box, or a cube, has
// whole rows fewer or more on several of its faces and comes to more.
const SIZE_OFF = 2;
export function sizeOff(model, { cls, map, hits, seen }) {
  const { slots } = model.planes[model.classes[cls].ref], past = goesOn(seen, slots, { map, hits }, 1.5);
  const step = Math.min(...slots.slice(1).map((s) => Math.hypot(s.xy[0] - slots[0].xy[0], s.xy[1] - slots[0].xy[1])));
  let off = 0;
  for (const i of [0, 1])
    for (const way of [-1, 1]) {
      const end = Math.max(...slots.map((s) => way * s.xy[i]));
      if (slots.every((s, k) => way * s.xy[i] < end - 0.01 || hits[k] < 0)) off++;
      if (past.filter((q) => way * q[i] > end + 0.5 * step).length > 1) off++;
    }
  return off;
}

// The same from what readShot gave for each photo.
const UNMADE = 4;
export function fromReads(model, reads, { upright = false } = {}) {
  const first = readOnce(model, reads, { upright });
  if ((first.ok ? first.fits && !first.wrong.length : first.error !== 'pieces') || reads.some((r) => !r.seen)) return first;
  // The pieces do not agree with the colours: they are shared out again with an eye to a shadow on part
  // of a photo and to stickers with a shine, and then with the colours the pieces themselves ask for.
  // Believed only when the pieces agree with it better.
  let best = first;
  const good = () => best.ok && best.fits && !best.wrong.length;
  // Colours that turns cannot make weigh as much as a few stickers read wrong, not as much as many.
  const off = (r) => (r.ok ? r.wrong.length + (r.fits ? 0 : UNMADE) : Infinity);
  for (const how of ['', 'shine', 'shadow', 'both']) {
    let r = readOnce(model, reads, { upright, how, beside: true });
    for (let turn = 0; r.ok && turn < 4; turn++) {
      if (off(r) < off(best)) best = r;
      if (good()) return best;
      const next = readOnce(model, reads, { upright, how: 'both', beside: true, asked: r.asked });
      if (!next.ok || next.wrong.length >= r.wrong.length) break;
      r = next;
    }
  }
  return best;
}
// The stickers that are wrong in a way of placing the pieces (laid), on the pieces of the state made of
// it: that one is turned as a whole, and pieces that look the same may have changed places.
function doubtsOf(model, { laid, wrong }, rs, base) {
  if (!wrong.length) return [];
  const { group, parts, planes } = model;
  const sides = parts.flatMap((p, piece) => p.faces.map((f, face) => ({ piece, face, color: f.color, at: carry(group[rs[piece]], f.mid) })));
  const on = (v) => sides.find((s) => same(s.at, v));
  const turn = group.find((g) => parts.every((p, j) => p.faces.every((f) => on(carry(g, carry(group[laid[j]], f.mid)))?.color === f.color)));
  if (!turn) return [];
  return wrong.map((at) => {
    const plane = base.findLastIndex((b) => b <= at), { piece, face } = on(carry(turn, planes[plane].slots[at - base[plane]].mid));
    return { piece, face, mark: 'doubt' };
  });
}
function readOnce(model, reads, { upright = false, how = '', beside = false, asked = null } = {}) {
  reads = shareClasses(model, reads);
  if (!reads) return { ok: false, error: 'kinds' };
  const flat = [];
  reads.forEach((r, i) => r.colors.forEach((c, k) => { if (c) flat.push({ i, k, c }); }));
  const slotOf = (f) => model.planes[model.classes[reads[f.i].cls].ref].slots[f.k];
  let trust = null;
  if (how === 'both' || how === 'shine') {
    trust = flat.map((f) => {
      const c = colourAt(reads[f.i].seen, slotOf(f), reads[f.i].map, 0.8, true);
      if (!c || !c.shine) return 1;
      f.c = c.rgb;
      return Math.max(0.15, 1 - c.shine / 90);
    });
  }
  const named = shareColours(flat.map((f) => f.c), model.counts, flat.map((f) => f.i), { trust, want: asked && flat.map((f) => asked[f.i][f.k]), spot: how === 'both' || how === 'shadow' ? flat.map((f) => slotOf(f).xy) : null });
  const shots = reads.map((r) => ({ cls: r.cls, colors: r.colors.map(() => null), turn: upright ? Math.atan2(r.map[2], r.map[0]) : null }));
  flat.forEach((f, n) => { shots[f.i].colors[f.k] = named[n]; });
  // Each kind of face must have as many photos as the puzzle has faces of it.
  const need = model.classes.map((c) => c.planes.length);
  const have = model.classes.map((_, ci) => shots.filter((s) => s.cls === ci).length);
  if (need.some((n, ci) => n !== have[ci])) return { ok: false, error: 'kinds', need, have };
  const { beam, placeSlots, base } = layPhotos(model, shots, beside);
  const super_ = model.kind === 'super';
  const tried = [];
  beam.sort((a, b) => a.cost - b.cost);
  const top = beam.filter((w) => w.cost <= beam[0].cost + 1).slice(0, wide(model) ? BOX_BEAM : 60);
  for (const way of top.length >= 12 ? top : beam.slice(0, 12)) {
    const marks = super_ ? new Map() : null;
    if (super_)
      way.spots.forEach((spot, i) => {
        const r = reads[i];
        if (!r.seen) return;
        const ref = model.planes[model.classes[r.cls].ref];
        ref.slots.forEach((slot, k) => {
          const at = spot.perm[k];
          const target = model.planes[spot.plane].slots[at];
          if (!model.parts[model.places[target.place].piece].centre) return;
          const m = markOf(r.seen, slot, r.map);
          if (m) marks.set(target.place, { m, plane: spot.plane, angle: spot.angle });
        });
      });
    const extra = super_ ? (pi, fit) => {
      const mark = marks.get(pi);
      if (!mark) return 0;
      const pl = model.planes[mark.plane];
      const a = carry(model.group[fit.r], arrowOf(model.parts[fit.piece].faces[0].normal));
      // The arrow on the face as the photo, laid on the plane by the spot, shows it.
      const x = a[0] * pl.u[0] + a[1] * pl.u[1] + a[2] * pl.u[2], y = -(a[0] * pl.v[0] + a[1] * pl.v[1] + a[2] * pl.v[2]);
      const c = Math.cos(-mark.angle), s = Math.sin(-mark.angle);
      const rx = c * x - s * y, ry = s * x + c * y;
      const len = Math.hypot(mark.m.x, mark.m.y) || 1;
      return 0.5 * (1 - (rx * mark.m.x + ry * mark.m.y) / len);
    } : null;
    const placed = placePieces(model, way.seenAt, placeSlots, extra);
    tried.push({ ...placed, laid: placed.rs, way, marks: marks && marks.size });
  }
  if (!tried.length) return { ok: false, error: 'pieces' };
  // The cheapest way the turns can reach with the pieces that never move where they belong;
  // failing that, the cheapest.
  tried.sort((a, b) => a.cost - b.cost);
  const can = reachOf(model);
  const near = tried.filter((t) => t.cost <= tried[0].cost + 1);
  for (const t of near) { const to = madeBy(model, can, model.kind === 'square2' ? settle(model, t.rs).rs : t.rs); t.can = !!to; if (to) t.rs = to; }
  for (const t of tried) t.settled = settle(model, t.rs);
  const best = near.find((t) => t.settled.off === 0 && t.can) || near.find((t) => t.settled.off === 0) || tried[0];
  const finish = (t) => (model.kind === 'void' ? voidCentres(model, t.settled.rs) : t.settled.rs);
  const rs = finish(best);
  // Other puzzles the photos show just as well (photos of a face that look alike turned): the
  // user is shown them to choose from.
  const others = [], doubts = [doubtsOf(model, best, rs, base)];
  const looks = [lookOf(model, rs)];
  for (const t of near) {
    if (t === best || t.cost > best.cost + 0.5 || t.settled.off !== 0 || !t.can) continue;
    const alt = finish(t);
    const look = lookOf(model, alt);
    if (looks.includes(look)) continue;
    looks.push(look);
    others.push(alt);
    doubts.push(doubtsOf(model, t, alt, base));
  }
  const where = [];
  best.way.spots.forEach((spot, i) => spot.perm.forEach((sk, k) => { where[base[spot.plane] + sk] = { photo: i, slot: k }; }));
  // A model with a base (a Square-1 out of cube shape) reads rotations from there.
  const whole = (st) => (model.base ? st.map((r, j) => model.mul[r][model.base[j]]) : st);
  return { ok: true, state: whole(rs), others: others.map(whole), doubts, wrong: best.wrong.map((at) => where[at]), asked: best.way.spots.map((spot) => spot.perm.map((sk) => best.asked[base[spot.plane] + sk])), faces: best.way.spots.map((s) => s.plane), cost: best.cost, fits: best.settled.off === 0 && !!best.can, marks: best.marks };
}

// ---------- 6. a Square-1 in any shape ----------
//
// The photos of the top and the bottom show the shape of each layer (which steps hold corners and
// which edges), but not how far each layer is turned against the middle: the photos of the sides
// tell that. The few shapes that lay best over the photos are then read in full.

// How well a pattern lies over a photo's stickers under map: those it lands on, less those it
// misses, the stickers found within it that it does not explain, and how far off it lands.
function judge(blobs, slots, map, hits, pad = 0.15) {
  const [a, b, c, d, tx, ty] = map, det = a * d - b * c;
  const xs = slots.map((sl) => sl.xy[0]), ys = slots.map((sl) => sl.xy[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const room = pad * Math.max(x1 - x0, y1 - y0);
  const used = new Set(hits.filter((h) => h >= 0));
  let extra = 0;
  blobs.forEach((bl, i) => {
    if (used.has(i)) return;
    const px = bl.x - tx, py = bl.y - ty;
    const x = (d * px - b * py) / det, y = (-c * px + a * py) / det;
    if (x > x0 - room && x < x1 + room && y > y0 - room && y < y1 + room) extra++;
  });
  const s1 = scaleOf(map), step = stepsOf(slots);
  let err = 0, n = 0;
  hits.forEach((h, k) => {
    if (h < 0) return;
    const [x, y] = place(map, slots[k].xy);
    err += Math.hypot(blobs[h].x - x, blobs[h].y - y) / (s1 * step[k]);
    n++;
  });
  return 2 * n - slots.length - extra - 8 * (n ? err / n : 0);
}
const stepsOf = (slots) => slots.map((s, i) => Math.min(...slots.map((o, j) => (i === j ? Infinity : Math.hypot(s.xy[0] - o.xy[0], s.xy[1] - o.xy[1])))));

// The same, the pattern first laid over the photo as best it goes.
function fitScore(blobs, slots, turn = null, pad = 0.15) {
  const laid = layPattern(blobs, slots);
  if (!laid || (turn != null && Math.abs(Math.atan2(laid.map[2], laid.map[0]) - turn) > 0.6)) return { score: -slots.length, laid: null };
  return { score: judge(blobs, slots, laid.map, laid.hits, pad), laid };
}

// The same on a map already known, bent a little to the photo's slant.
function scoreOn(blobs, slots, map) {
  const r = refit(blobs, slots, map);
  return judge(blobs, slots, r.map, r.hits);
}
const angleOff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
// The pattern laid again turned to `turn`, at laid's size: each slot tried on each sticker, the
// map then bent to the photo; the one landing on most stickers (and closest) kept.
function turnTo(laid, slots, blobs, turn) {
  const k = scaleOf(laid.map), c = Math.cos(turn), sn = Math.sin(turn);
  const a = k * c, b = -k * sn, cc = k * sn, d = k * c;
  let best = null;
  for (const sl of slots)
    for (const bl of blobs) {
      const r = refit(blobs, slots, [a, b, cc, d, bl.x - (a * sl.xy[0] + b * sl.xy[1]), bl.y - (cc * sl.xy[0] + d * sl.xy[1])]);
      r.score = judge(blobs, slots, r.map, r.hits);
      if (!best || r.score > best.score) best = r;
    }
  return best;
}
// The stickers a known map lands on, the map then bent a little to them.
function refit(blobs, slots, map) {
  const step = stepsOf(slots);
  let hits = landing(map, slots, blobs, step);
  const ms = [], bs = [];
  hits.forEach((h, k) => { if (h >= 0) { ms.push(slots[k].xy); bs.push([blobs[h].x, blobs[h].y]); } });
  if (ms.length >= 4) {
    const next = affine(ms, bs), again = landing(next, slots, blobs, step);
    if (again.filter((h) => h >= 0).length >= ms.length) { map = next; hits = again; }
  }
  return { map, hits, count: hits.filter((h) => h >= 0).length };
}

const over = ([a, b, c, d, x, y]) => [-a, -b, -c, -d, x, y]; // the same map upside down
// A Square-2's photos read where they are known to lie. Its sides are often much alike, and alike upside
// down, so every way of giving them out that fits about as well as the best one is read, and the one
// whose pieces agree is kept. Photos all the same way up go first.
function readLaid(tried, seen, sidePlanes, orders, [tops, bottoms], upright) {
  const ways = [];
  for (const t of tried.slice(0, 12)) {
    for (const order of orders)
      for (let flips = 0; flips < (upright ? 1 : 1 << order.length); flips++) {
        const flip = order.map((_, i) => (flips >> i) & 1);
        const score = order.reduce((sum, k, i) => sum + t.ways[flip[i]][i][k].score, 0);
        const other = flip.filter((f) => f).length;
        if (score > t.best - 2) ways.push({ t, order, flip, score: score - t.best + t.score - 0.4 * Math.min(other, order.length - other) });
      }
  }
  ways.sort((a, b) => b.score - a.score);
  let out = null;
  for (const { t, order, flip } of ways.slice(0, 120)) {
    const reads = [], turned = (map, by) => { const [a, b, c, d, x, y] = map, u = Math.cos(by), v = Math.sin(by); return [a * u + b * v, b * u - a * v, c * u + d * v, d * u - c * v, x, y]; };
    const by = (shape, layer) => { let n = 0; while (shape.slice(n) + shape.slice(0, n) !== layer) n++; return n * Math.PI / 6; };
    reads[t.pair.t.photo] = readAt(seen[t.pair.t.photo], t.m, tops, turned(t.pair.t.map, by(t.pair.t.shape, t.top)));
    reads[t.pair.b.photo] = readAt(seen[t.pair.b.photo], t.m, bottoms, turned(t.pair.b.map, by(t.pair.b.shape, t.bottom)));
    t.sides.forEach((i, k) => {
      const pi = sidePlanes[order[k]];
      let map = t.ways[flip[k]][k][order[k]].map;
      for (let round = 0; round < 3; round++) map = refit(seen[i].blobs, t.m.planes[pi].seen, map).map;
      reads[i] = readAt(seen[i], t.m, pi, map);
    });
    if (reads.some((r) => !r)) continue;
    const r = readOnce(t.m, reads, { upright });
    if (r.ok && (!out || r.cost < out.cost - 1e-9 || (!out.fits && r.fits && r.cost < out.cost + 1e-9))) out = r;
    if (out?.cost < 0.5 && out.fits) break;
  }
  // With four stickers or more against it, it is more likely another arrangement than this one misread.
  return out && out.cost < 10 ? out : { ok: false, error: 'faces', photos: seen.map((_, i) => i) };
}
// The colours of a plane's stickers on a photo that lies on it by `map`, given as a read of its kind of face.
function readAt(seen, model, pi, map) {
  const cls = model.classes.findIndex((c) => c.planes.includes(pi)), spot = model.classes[cls].spots.find((sp) => sp.plane === pi);
  const [a, b, c, d, x, y] = map, u = Math.cos(spot.angle), v = Math.sin(spot.angle);
  const colors = spot.perm.map((sk) => colourAt(seen, model.planes[pi].slots[sk], map));
  const n = colors.filter(Boolean).length;
  return { ok: true, cls, count: n, share: n / colors.length, map: [a * u + b * v, b * u - a * v, c * u + d * v, d * u - c * v, x, y], hits: [], colors, seen };
}

// A Square-2's wedges as drawn, and the twelve of its top or bottom found on a photo: { layer: their letters
// (core/layout.js) going clockwise, map, score }, or null.
const WEDGE = (() => {
  const rad = Math.PI / 180, shape = (pts) => { const poly = inset(pts, [0, 0, 1], 0.055).map(([x, y]) => [x, y]); return { poly, ...middleOf(poly) }; };
  const t = Math.tan(15 * rad), turned = (pts, by) => pts.map(([x, y]) => [x * Math.cos(by) - y * Math.sin(by), x * Math.sin(by) + y * Math.cos(by), 0]);
  return { e: shape([[0, 0, 0], [1, -t, 0], [1, t, 0]]), b: shape(turned([[0, 0], [1, t], [1, 1]], -30 * rad)), a: shape(turned([[0, 0], [1, -1], [1, -t]], 30 * rad)) };
})();
function middleOf(poly) {
  let area = 0, x = 0, y = 0;
  poly.forEach(([ax, ay], i) => { const [bx, by] = poly[(i + 1) % poly.length], k = ax * by - ay * bx; area += k / 2; x += (ax + bx) * k / 6; y += (ay + by) * k / 6; });
  return { xy: [x / area, y / area], area: Math.abs(area) };
}
function wedgesIn(blobs) {
  const large = blobs.slice().sort((a, b) => b.area - a.area).slice(0, 20);
  let best = null;
  // The middle of the ring: tried between any two of the large ones, a corner's half lying further out than an edge.
  for (let i = 0; i < large.length; i++) for (let k = i + 1; k < large.length; k++) {
    const more = Math.log(large[i].area / large[k].area), part = Math.abs(more) < 0.2 ? 0.5 : more > 0 ? 0.537 : 0.463;
    const x = large[i].x + (large[k].x - large[i].x) * part, y = large[i].y + (large[k].y - large[i].y) * part, unit = Math.hypot(large[i].x - x, large[i].y - y) / 0.75;
    const ring = Array(12).fill(null), from = Math.atan2(large[i].y - y, large[i].x - x);
    for (const b of large) {
      const far = Math.hypot(b.x - x, b.y - y) / unit, at = (Math.atan2(b.y - y, b.x - x) - from) * 6 / Math.PI, step = Math.round(at);
      if (far < 0.45 || far > 1.05 || Math.abs(at - step) > 0.35) continue;
      const n = ((step % 12) + 12) % 12;
      if (!ring[n] || Math.abs(far - 0.72) < Math.abs(ring[n].far - 0.72)) ring[n] = { b, far };
    }
    if (ring.some((o) => !o)) continue;
    let map = [unit * Math.cos(from), -unit * Math.sin(from), unit * Math.sin(from), unit * Math.cos(from), x, y], letters, off, less = null; // less: how much smaller stickers come out than drawn (a log)
    for (let round = 0; round < 6; round++) {
      const size = Math.abs(map[0] * map[3] - map[1] * map[2]), root = Math.sqrt(size);
      off = 0;
      const sizes = ring.map(({ b }) => Math.log(b.area / size)).sort((a, b) => a - b);
      less ??= (sizes[0] + sizes[11] - Math.log(WEDGE.e.area * WEDGE.a.area)) / 2;
      if (sizes[11] - sizes[0] < 0.2) less = sizes[5] - Math.log(WEDGE[Math.hypot(ring[0].b.x - map[4], ring[0].b.y - map[5]) / root > 0.76 ? 'a' : 'e'].area);
      letters = ring.map(({ b }, n) => {
        let own = null;
        for (const c of 'eab') {
          const [u, v] = place(map, spin(WEDGE[c].xy, n)), d = ((u - b.x) ** 2 + (v - b.y) ** 2) / root ** 2 / 0.03 ** 2 + ((Math.log(b.area / size / WEDGE[c].area) - less) / 0.12) ** 2;
          if (!own || d < own.d) own = { c, d };
        }
        off += own.d;
        return own.c;
      });
      less = ring.reduce((sum, { b }, n) => sum + Math.log(b.area / size / WEDGE[letters[n]].area), 0) / 12;
      map = affine(letters.map((c, n) => spin(WEDGE[c].xy, n)), ring.map(({ b }) => [b.x, b.y]));
    }
    if (!best || off < best.off) best = { off, layer: letters.join(''), map };
  }
  return best && best.off < 60 ? { layer: best.layer, map: best.map, score: -best.off / 10 } : null;
}
const spin = ([x, y], n) => { const c = Math.cos(n * Math.PI / 6), s = Math.sin(n * Math.PI / 6); return [c * x - s * y, s * x + c * y]; };

function readSquare1(images, { upright = false, kind = 'square1' } = {}) {
  const home = photoModel(kind), two = kind === 'square2', stateOfLayers = two ? square2State : square1State;
  if (images.length !== home.planes.length) return { ok: false, error: 'count', need: home.planes.length };
  const seen = images.map((img) => findBlobs(img));
  const tops = home.planes.findIndex((pl) => pl.n[1] > 0.9), bottoms = home.planes.findIndex((pl) => pl.n[1] < -0.9);
  // 1. Each shape of a layer, as the top and as the bottom, over each photo.
  const shapes = [...new Set(SQ1_LAYERS.map((l) => sq1Canon(l.mask)))];
  const corners = new Map(SQ1_LAYERS.map((l) => [l.mask, l.corners]));
  const any = (n) => SQ1_LAYERS.find((l) => l.corners === n).mask;
  const layerSlots = (mask, up) => {
    const st = up ? stateOfLayers(mask, other(mask)) : stateOfLayers(other(mask), mask);
    const m = photoModel(kind, st);
    return m.planes[up ? tops : bottoms].slots;
  };
  const other = two ? square2Other : (mask) => any(8 - corners.get(mask));
  const together = two ? (t, b) => [...'eab'].every((c) => t.split(c).length + b.split(c).length === 10) : (t, b) => corners.get(t) + corners.get(b) === 8;
  const fits = []; // { photo, shape, up, score }
  if (two) seen.forEach((sn, i) => {
    const cap = wedgesIn(sn.blobs);
    if (cap) for (const up of [true, false]) fits.push({ photo: i, shape: cap.layer, up, score: cap.score, map: cap.map });
  });
  else for (const mask of shapes)
    for (const up of [true, false]) {
      const slots = layerSlots(mask, up);
      seen.forEach((sn, i) => fits.push({ photo: i, shape: mask, up, score: fitScore(sn.blobs, slots).score }));
    }
  // The pairs of photos and layer shapes that hold eight corners together, best first.
  const pairs = [];
  const tFits = fits.filter((f) => f.up).sort((a, b) => b.score - a.score).slice(0, 12);
  const bFits = fits.filter((f) => !f.up).sort((a, b) => b.score - a.score).slice(0, 12);
  for (const t of tFits)
    for (const b of bFits)
      if (t.photo !== b.photo && together(t.shape, b.shape)) pairs.push({ t, b, score: t.score + b.score });
  pairs.sort((a, b) => b.score - a.score);
  // 2. How far each layer is turned against the middle, from the photos of the sides. The sides all
  // share one frame (the puzzle's axis up the middle), so each side photo is first laid over a few
  // likely shapes to learn where that frame lies in it; then every way of turning the two layers is
  // scored on those frames, each side photo given to a side of its own.
  const turnsOf = (mask) => [...new Set(Array.from({ length: 12 }, (_, by) => (two ? mask.slice(by) + mask.slice(0, by) : sq1Turn(mask, by))))];
  const perms = (list) => (list.length <= 1 ? [list] : list.flatMap((x, i) => perms([...list.slice(0, i), ...list.slice(i + 1)]).map((r) => [x, ...r])));
  const sidePlanes = home.planes.map((pl, i) => i).filter((i) => Math.abs(home.planes[i].n[1]) < 0.9);
  const orders = perms(sidePlanes.map((_, k) => k));
  const assign = (table) => {
    let best = null;
    for (const order of orders) {
      const score = order.reduce((sum, k, i) => sum + table[i][k], 0);
      if (!best || score > best.score) best = { score, order };
    }
    return best;
  };
  const laid = [], tried = [], likely = seen.map(() => []); // likely: where a Square-2's sides may lie, all pairs' together
  for (const pair of pairs.slice(0, 2)) {
    const sides = seen.map((_, i) => i).filter((i) => i !== pair.t.photo && i !== pair.b.photo);
    // Each layer on its own (its stickers and the middle's): the likeliest turns.
    const layer = (mask, up) => turnsOf(mask).map((turned) => {
      const m = photoModel(kind, up ? stateOfLayers(turned, other(mask)) : stateOfLayers(other(mask), turned));
      const table = sides.map((i) => sidePlanes.map((pi) => {
        const slots = m.planes[pi].seen.filter((sl) => (up ? 1 : -1) * m.parts[sl.piece].home[1] > -0.1);
        return fitScore(seen[i].blobs, slots, upright ? 0 : null, 0.04).score;
      }));
      return { turned, score: assign(table).score };
    }).sort((a, b) => b.score - a.score);
    const ups = layer(pair.t.shape, true).slice(0, 3), downs = layer(pair.b.shape, false).slice(0, 3);
    const maps = sides.map((i) => {
      let best = null;
      for (const u of ups)
        for (const d of downs) {
          const st = stateOfLayers(u.turned, d.turned);
          if (!st) continue;
          const m = photoModel(kind, st);
          for (const pi of sidePlanes) {
            const f = fitScore(seen[i].blobs, m.planes[pi].seen, upright ? 0 : null);
            if (!f.laid) continue;
            // A layer of another shape can be stretched to fit: the rows tell the true size.
            const [a, b, c, d, x, y] = f.laid.map, score = two ? f.score - 12 * Math.abs(Math.log(Math.hypot(a, c) / Math.hypot(b, d))) : f.score;
            const map = two ? [d, b, -b, d, x, y] : f.laid.map;
            if (two) likely[i].push({ score, map: d < 0 ? over(map) : map });
            if (!best || score > best.score) best = { score, map };
          }
        }
      return best && best.map;
    });
    if (maps.some((m) => !m)) continue;
    for (const top of turnsOf(pair.t.shape))
      for (const bottom of turnsOf(pair.b.shape)) {
        const st = stateOfLayers(top, bottom);
        if (!st) continue;
        const m = photoModel(kind, st);
        if (two) { laid.push({ st, m, pair, top, bottom, sides }); continue; }
        const table = sides.map((i, k) => sidePlanes.map((pi) => scoreOn(seen[i].blobs, m.planes[pi].seen, maps[k])));
        const a = assign(table);
        const clsOf = (pi) => m.classes.findIndex((c) => c.planes.includes(pi));
        const only = seen.map(() => null);
        only[pair.t.photo] = [clsOf(tops)];
        only[pair.b.photo] = [clsOf(bottoms)];
        // A side taken top up lies the ways its own spots do.
        const turns = seen.map(() => null);
        sides.forEach((i, k) => {
          const pi = sidePlanes[a.order[k]], ci = clsOf(pi);
          only[i] = [ci];
          if (upright) turns[i] = m.classes[ci].spots.filter((sp) => sp.plane === pi).map((sp) => sp.angle);
        });
        tried.push({ st, only, turns, score: pair.score + a.score });
      }
  }
  if (two) {
    // A few places of each photo, each a different one; a side can look the same upside down, so each
    // is weighed both ways up.
    for (const list of likely) {
      list.sort((a, b) => b.score - a.score);
      const kept = [];
      for (const { map } of list) if (kept.length < 4 && !kept.some((o) => Math.hypot(o[4] - map[4], o[5] - map[5]) < 0.12 * Math.abs(map[3]) && Math.abs(o[1] - map[1]) < 0.12 * Math.abs(map[3]))) kept.push(map);
      list.splice(0, list.length, ...kept);
    }
    for (const t of laid) {
      const best = (i, pi, turn) => likely[i].reduce((top, map) => { const on = turn ? over(map) : map, score = scoreOn(seen[i].blobs, t.m.planes[pi].seen, on); return !top || score > top.score ? { score, map: on } : top; }, null);
      t.ways = (upright ? [0] : [0, 1]).map((turn) => t.sides.map((i) => sidePlanes.map((pi) => best(i, pi, turn))));
      t.best = assign(t.sides.map((_, i) => sidePlanes.map((_, k) => Math.max(...t.ways.map((w) => w[i][k].score))))).score;
      t.score = t.pair.score + t.best;
    }
    return readLaid(laid.sort((a, b) => b.score - a.score), seen, sidePlanes, orders, [tops, bottoms], upright);
  }
  tried.sort((a, b) => b.score - a.score);
  // 3. The best few read in full.
  let out = null;
  for (const { st, only, turns } of tried.slice(0, 4)) {
    const m = photoModel(kind, st);
    const reads = seen.map((sn, i) => readSeen(sn, m, only[i], turns[i]));
    if (reads.some((r) => !r.ok)) continue;
    const r = readOnce(m, reads, { upright });
    if (r.ok && (!out || r.cost < out.cost)) out = r;
  }
  if (out) return out;
  const reads = seen.map((sn) => readSeen(sn, home));
  const lost = reads.map((r, i) => (r.ok ? -1 : i)).filter((i) => i >= 0);
  if (lost.length) return { ok: false, error: 'faces', photos: lost };
  return fromReads(home, reads, { upright });
}

// Which puzzle a set of photos shows. kinds: those to weigh, each a kind the photos are read as
// (photoModel) or a plain cube's size ('2x2' … '21x21': the stickers of a face in a square grid).
// Returns { mirror, kinds: [{ kind, fit }] best first }. fit: how well the photos lie over the
// kind's faces, each photo given to a face of its own (as many photos of each kind of face as the
// puzzle has): 1 when every sticker of every face is found where it should be, of its shape (one
// colour all over it), and nothing else lies within the face. mirror: the stickers are of one
// colour or two all over, as a mirror cube's are.
// A kind with another number of faces than there are photos does not fit (-Infinity), unless
// loose: a kind with fewer faces is then weighed too, several photos showing a face of it, each
// photo lying over the kind of face it fits best. part: one kind weighed in that way though it has
// more faces than there are photos (some of its faces are still to be photographed).
export function photoKinds(images, kinds, loose = false, part = '') {
  const seen = images.map((img) => findBlobs(img));
  // A puzzle of curved stickers has its photos looked through again, for stickers as thin as its own.
  const seenAs = new Map([[1, seen]]);
  const seenFor = (solid) => {
    if (!seenAs.has(solid)) seenAs.set(solid, images.map((img) => findBlobs(img, solid)));
    return seenAs.get(solid);
  };
  // one colour or two: a mirror cube, unless the greys run from black to white (a cube in greys)
  const faces = seen.map((sn) => ({ ok: true, cells: sn.blobs.map((b) => b.rgb) }));
  // (a blurred photo shows too few stickers to go by)
  const mirror = seen.filter((sn) => sn.blobs.length > 3).length * 2 > seen.length && litEnough(faces) && colourKinds(faces) <= 2 && !greyish(faces) && !manyColours(faces);
  const out = kinds.map((kind) => {
    const [a, b] = kind.split('x'), size = a === b && Number(a) > 1 ? Number(a) : 0;
    // Each kind of face: how many the puzzle has, and the patterns it may show.
    const classes = [];
    if (size) classes.push({ count: images.length, faces: [gridSlots(size)] });
    else {
      const m = photoModel(kind);
      for (const c of m.classes) classes.push({ count: c.planes.length, faces: [m.planes[c.ref].slots], planes: c.planes });
      // A Square-1 out of cube shape: a top and a bottom of any shape (two photos), and the sides
      // they make (four).
      if (kind === 'square1') classes.splice(0, classes.length, ...square1Faces());
    }
    const faces = classes.reduce((n, c) => n + c.count, 0);
    if (faces !== images.length && !(loose && faces < images.length) && !(kind === part && faces > images.length)) return { kind, fit: -Infinity };
    const table = seenFor(size || photoModel(kind).solid >= 0.97 ? 1 : photoModel(kind).solid).map((sn) => classes.map((c) => Math.max(...c.faces.map((f) => faceFit(sn, f)))));
    if (faces !== images.length) return { kind, fit: table.reduce((sum, row) => sum + Math.max(...row), 0) / images.length };
    return { kind, fit: bestShare(table, classes.map((c) => c.count)) / images.length };
  });
  return { mirror, kinds: out.sort((a, b) => b.fit - a.fit) };
}
// The faces a Square-1 shows in photos, in any shape: its tops and bottoms, and its sides.
let sq1Faces = null;
function square1Faces() {
  if (sq1Faces) return sq1Faces;
  const caps = new Map(), sides = new Map();
  const key = (slots) => slots.map((sl) => sl.xy.map((v) => Math.round(v * 20)).join(',')).sort().join(' ');
  for (const mask of new Set(SQ1_LAYERS.map((l) => sq1Canon(l.mask)))) {
    const corners = SQ1_LAYERS.find((l) => l.mask === mask).corners;
    const other = SQ1_LAYERS.find((l) => l.corners === 8 - corners).mask;
    for (const pl of photoModel('square1', square1State(mask, other)).planes) {
      if (!pl.slots.length) continue;
      (Math.abs(pl.n[1]) > 0.9 ? caps : sides).set(key(pl.slots), pl.slots);
    }
  }
  sq1Faces = [{ count: 2, faces: [...caps.values()] }, { count: 4, faces: [...sides.values()] }];
  return sq1Faces;
}

// The stickers a pattern laid on a photo leaves out though they lie within a step of it and are about
// as big as those it takes in, as places of the pattern: the face goes on there, past it.
// most: how many times the size of those they may be (the ground beside a puzzle may be cut into
// patches too, mostly larger ones).
function goesOn(sn, slots, { map, hits }, most = 2) {
  const [a, b, c, d, tx, ty] = map, det = a * d - b * c;
  const used = new Set(hits.filter((h) => h >= 0));
  const sizes = [...used].map((i) => sn.blobs[i].area).sort((p, q) => p - q);
  const size = sizes[sizes.length >> 1];
  const step = slots.map((sl, i) => Math.min(...slots.map((o, j) => (i === j ? Infinity : Math.hypot(sl.xy[0] - o.xy[0], sl.xy[1] - o.xy[1])))));
  const past = [];
  sn.blobs.forEach((bl, i) => {
    if (used.has(i) || bl.area < size / 2 || bl.area > size * most) return;
    const px = bl.x - tx, py = bl.y - ty, q = [(d * px - b * py) / det, (-c * px + a * py) / det];
    if (slots.some((sl, k) => Math.hypot(q[0] - sl.xy[0], q[1] - sl.xy[1]) < 1.25 * step[k])) past.push(q);
  });
  return past;
}
// How well one photo shows a face's pattern (see photoKinds). Stickers going on past it count
// against it. laid: the pattern as already laid.
function faceFit(sn, slots, laid = layPattern(sn.blobs, slots)) {
  if (!laid) return -1;
  const { map, hits } = laid;
  const extra = goesOn(sn, slots, laid).length;
  // Each sticker taken in: one colour all over where the slot is, and of the slot's size.
  const s2 = scaleOf(map) ** 2;
  let pure = 0;
  hits.forEach((h, k) => {
    if (h < 0) return;
    const r = sn.blobs[h].area / (s2 * slots[k].area);
    pure += purity(sn, slots[k], map) * Math.min(r, 1 / r);
  });
  const n = hits.filter((h, k) => h >= 0 && hits.indexOf(h) === k).length;
  return n ? (Math.max(0, n - extra) / slots.length) * (pure / n) : -1;
}
// The share of a sticker's inside (where the slot says it is) in the colour of most of it.
function purity(sn, slot, map) {
  const { rgb, w, h } = sn;
  const px = [];
  const N = 6;
  for (let i = 0; i <= N; i++)
    for (let j = 0; j <= N; j++) {
      // A point inside the slot: between its middle and a point of its edge, four fifths out.
      const k = (i * (N + 1) + j) % slot.poly.length, q = slot.poly[k], r = slot.poly[(k + 1) % slot.poly.length];
      const t = j / N, e = [q[0] + (r[0] - q[0]) * t, q[1] + (r[1] - q[1]) * t], f = (0.15 + (0.65 * i) / N);
      const [x, y] = place(map, [slot.xy[0] + (e[0] - slot.xy[0]) * f, slot.xy[1] + (e[1] - slot.xy[1]) * f]);
      const X = Math.round(x), Y = Math.round(y);
      if (X < 0 || Y < 0 || X >= w || Y >= h) continue;
      const o = (Y * w + X) * 3;
      px.push([rgb[o], rgb[o + 1], rgb[o + 2]]);
    }
  if (!px.length) return 0;
  const mid = [0, 1, 2].map((ch) => px.map((v) => v[ch]).sort((p, q) => p - q)[px.length >> 1]);
  return px.filter((v) => Math.hypot(v[0] - mid[0], v[1] - mid[1], v[2] - mid[2]) < 45).length / px.length;
}
// The most a table (photo by kind of face) gives, each photo given to one kind, each kind taking
// as many photos as count says.
function bestShare(table, count) {
  const memo = new Map();
  const go = (i, left) => {
    if (i === table.length) return 0;
    const key = i + ':' + left.join(',');
    if (memo.has(key)) return memo.get(key);
    let best = -Infinity;
    left.forEach((n, c) => {
      if (!n) return;
      const next = left.slice();
      next[c]--;
      best = Math.max(best, table[i][c] + go(i + 1, next));
    });
    memo.set(key, best);
    return best;
  };
  return go(0, count);
}
// The stickers of a plain cube's face, n by n.
function gridSlots(n) {
  const h = 0.42, slots = [];
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++) {
      const x = c - (n - 1) / 2, y = r - (n - 1) / 2;
      const poly = [[x - h, y - h], [x + h, y - h], [x + h, y + h], [x - h, y + h]];
      slots.push({ xy: [x, y], poly, area: (2 * h) ** 2 });
    }
  slots.grid = n; // layPattern lays a big grid its own quicker way
  return slots;
}

// What a state looks like, the same however the whole puzzle is turned: the least, over the
// whole turns, of the colours at every sticker place.
const lookSpots = new WeakMap();
export function lookOf(model, rs) {
  const { parts, group, mul } = model;
  if (!lookSpots.has(model)) lookSpots.set(model, { cells: new Map(), size: 0, at: new Map() });
  const spots = lookSpots.get(model);
  // The number of a spot in space: one worked out along two ways differs a hair, so near is the same.
  const spotOf = (v) => {
    const c = v.map((x) => Math.round(x * 100));
    for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++)
      for (const o of spots.cells.get(`${c[0] + x},${c[1] + y},${c[2] + z}`) || []) if (same(o.v, v)) return o.id;
    const key = c.map((x) => x + 0).join(',');
    if (!spots.cells.has(key)) spots.cells.set(key, []);
    spots.cells.get(key).push({ v, id: spots.size });
    return spots.size++;
  };
  // Where piece j standing at rotation r has its stickers (a super cube's centre: and its arrow).
  const standing = (j, r) => {
    const k = j * group.length + r;
    if (!spots.at.has(k)) spots.at.set(k, parts[j].faces.map((f) => [spotOf(carry(group[r], f.mid)), parts[j].centre && model.kind === 'super' ? spotOf(carry(group[r], f.points[0])) : '']));
    return spots.at.get(k);
  };
  let least = null;
  group.forEach((_, h) => {
    const at = [];
    parts.forEach((p, j) => standing(j, mul[h][rs[j]]).forEach(([spot, arrow], k) => { at[spot] = p.faces[k].color + arrow; }));
    const s = at.join(';');
    if (least === null || s < least) least = s;
  });
  return least;
}
