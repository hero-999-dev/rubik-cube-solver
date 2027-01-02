// Puzzles of one metal are read by the outlines of their stickers: how far every outline a piece would
// have lies from the nearest border between light and dark on the photo. Shared by their readers.

const CAP = 0.16;     // how far off a border counts at the most, in units of the puzzle
export const GAP = 0.09; // how far apart the points along an outline are

export const turned = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
const far = (c, p) => Math.hypot(0.5 * (c[0] - p[0]), c[1] - p[1], c[2] - p[2]);

// How far every point of a photo is from the nearest border between a sticker and what is not one.
export function bordersOf({ w, h, labs }, paints) {
  const light = new Uint8Array(w * h), dist = new Float32Array(w * h).fill(1e6);
  for (let i = 0; i < w * h; i++) {
    const c = [labs[i * 3], labs[i * 3 + 1], labs[i * 3 + 2]];
    light[i] = Math.min(...paints.slice(1).map((p) => far(c, p))) < far(c, paints[0]) ? 1 : 0;
  }
  for (let y = 1; y < h; y++) for (let x = 1; x < w; x++) {
    const i = y * w + x;
    if (light[i] !== light[i - 1] || light[i] !== light[i - w]) dist[i] = 0;
  }
  return spread(w, h, dist);
}

// The same by where the light changes sharply from one point to the next, whatever the colours: shiny metal
// can be white and as dark as the body within one photo. Less exact than the other on dull metal.
const SHARP = 9;
export function edgesOf({ w, h, labs }) {
  const dist = new Float32Array(w * h).fill(1e6), steep = new Float32Array(w * h), ways = new Uint8Array(w * h), steps = [1, w, w + 1, w - 1];
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const i = y * w + x;
    for (let way = 0; way < 4; way++) {
      const a = (i + steps[way]) * 3, b = (i - steps[way]) * 3, v = Math.hypot(labs[a] - labs[b], labs[a + 1] - labs[b + 1], labs[a + 2] - labs[b + 2]) * (way > 1 ? 0.8 : 1);
      if (v > steep[i]) { steep[i] = v; ways[i] = way; }
    }
  }
  for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) {
    const i = y * w + x, k = steps[ways[i]];
    if (steep[i] > SHARP && steep[i] >= steep[i - k] && steep[i] >= steep[i + k]) dist[i] = 0;
  }
  return spread(w, h, dist);
}

// From the points marked 0 to how far every other one is from them.
function spread(w, h, dist) {
  const D = Math.SQRT2, pass = (i, a, b, c, d) => { dist[i] = Math.min(dist[i], dist[a] + 1, dist[b] + 1, dist[c] + D, dist[d] + D); };
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; pass(i, i - 1, i - w, i - w - 1, i - w + 1); }
  for (let y = h - 2; y > 0; y--) for (let x = w - 2; x > 0; x--) { const i = y * w + x; pass(i, i + 1, i + w, i + w + 1, i + w - 1); }
  return { w, h, dist };
}

// The points along a closed outline, put behind those in out.
export function along(pts, out) {
  pts.forEach((p, k) => {
    const q = pts[(k + 1) % pts.length], n = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) / GAP));
    for (let t = 0; t < n; t++) out.push(...p.map((v, a) => v + (q[a] - v) * (t + 0.5) / n));
  });
}

// How badly an outline lies on the borders, seen by cam = [x, y, unit, turn, a, b, near], as in draw().
export function offOf(pic, L, pts, cam, skip = 1) {
  const [mx, my, s, turn, a, b, near] = cam, ct = Math.cos(turn) * s, st = Math.sin(turn) * s;
  const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cap = CAP * s;
  let sum = 0, n = 0;
  for (let i = 0; i < pts.length; i += 3 * skip) {
    const y2 = ca * pts[i + 1] - sa * pts[i + 2] + sa * L, z2 = sa * pts[i + 1] + ca * pts[i + 2];
    const x = cb * pts[i] + sb * z2 - sb * L, z = cb * z2 - sb * pts[i], f = 1 / (1 - near * (z - L));
    const X = Math.round(mx + f * (ct * x + st * y2)), Y = Math.round(my + f * (st * x - ct * y2));
    const d = X < 0 || Y < 0 || X >= pic.w || Y >= pic.h ? cap : pic.dist[Y * pic.w + X];
    sum += d < cap ? d : cap;
    n++;
  }
  return n ? sum / (n * s) : CAP;
}

// The camera that fits best, downhill from cam; lists: the outlines of each cell that may be the right one.
export function aim({ level, reach }, pic, cam, lists, size, rounds, skip = 1) {
  const cost = (c, most = Infinity) => {
    let sum = 0;
    for (const list of lists) { if (sum >= most) break; let least = Infinity; for (const pts of list) { const v = offOf(pic, level, pts, c, skip); if (v < least) least = v; } sum += least; }
    return sum;
  };
  const S = cam[2], ct = Math.cos(cam[3]), st = Math.sin(cam[3]), R = reach;
  // Leaning moves the high parts against the low ones, so it is also tried with a move of the whole.
  const ways = [[0.05 * S], [0, 0.05 * S], [0, 0, 0.02 * S], [0, 0, 0, 0.025], [0, 0, 0, 0, 0.05], [0, 0, 0, 0, 0, 0.05], [0, 0, 0, 0, 0, 0, 0.03]];
  for (const k of [0.5, -0.5]) ways.push([k * st * 0.05 * S * R, -k * ct * 0.05 * S * R, 0, 0, 0.05], [k * ct * 0.05 * S * R, k * st * 0.05 * S * R, 0, 0, 0, 0.05], [0, 0, k * 0.03 * S * R, 0, 0, 0, 0.03]);
  let least = cost(cam);
  for (let k = 0; k < rounds && size > 0.04; k++) {
    let moved = false;
    for (const v of ways) for (const d of [size, -size]) {
      const next = cam.map((c, a) => c + d * (v[a] || 0));
      if (next[6] < 0 || next[6] > 0.2 || Math.abs(next[4]) > 0.25 || Math.abs(next[5]) > 0.25) continue;
      const now = cost(next, least);
      if (now < least) { least = now; cam = next; moved = true; break; }
    }
    if (!moved) size /= 2;
  }
  return { cam, least };
}
