// Rubik's Clock from two photos, one of each side, taken from straight in front with twelve at the top.
// Nine round dials in a square grid are looked for by their rims (every edge votes for the middles it
// could belong to), then in each dial the way its hand points is measured. The corner dials of the two
// sides are one gear each: the hours read must add up to twelve, so a wrong reading rarely passes.
import { Clock } from './clock.js';

const SMALL = 240; // the longer side of the picture the dials are looked for in
const WAY = 180; // directions a hand is looked for in
const RIM = 0.3; // the least part of a rim to be seen, of the worst dial
const OFF = 9; // degrees a hand may stand off its hour
const EDGE = [60, 160], FAINT = [24, 64]; // edges looked for first, and when those show no dials (glare, dark dials on a dark clock)
const SURE = { rim: 0.6, off: 5 }; // rims this clear and hands this near their hours need no second look
const CLEARER = 0.15; // how much clearer the faint edges must show the rims to be believed over the strong ones
const STRAY = 0.025; // steps of the grid a dial's middle may be off its place
const HAND = 24; // the least a hand differs from its dial (of 255)

// The picture made smaller, each pixel the mean of those it covers.
function shrink({ data, width, height }) {
  const k = Math.max(1, Math.max(width, height) / SMALL), w = Math.floor(width / k), h = Math.floor(height / k), out = new Float32Array(w * h * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const x0 = Math.floor(x * k), x1 = Math.max(x0 + 1, Math.floor((x + 1) * k)), y0 = Math.floor(y * k), y1 = Math.max(y0 + 1, Math.floor((y + 1) * k));
    let n = 0, r = 0, g = 0, b = 0;
    for (let v = y0; v < y1; v++) for (let u = x0; u < x1; u++) { const i = (v * width + u) * 4; r += data[i]; g += data[i + 1]; b += data[i + 2]; n++; }
    out.set([r / n, g / n, b / n], (y * w + x) * 3);
  }
  return { rgb: out, w, h, k };
}

// Every edge of the small picture: where it is and which way it goes, by the colour that changes most.
// least, full: how strong an edge must be to count, and to count in full.
function edges({ rgb, w, h }, [least, full]) {
  const list = [];
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    let best = 0, gx = 0, gy = 0;
    for (let c = 0; c < 3; c++) {
      const at = (u, v) => rgb[((y + v) * w + x + u) * 3 + c];
      const dx = at(1, -1) + 2 * at(1, 0) + at(1, 1) - at(-1, -1) - 2 * at(-1, 0) - at(-1, 1);
      const dy = at(-1, 1) + 2 * at(0, 1) + at(1, 1) - at(-1, -1) - 2 * at(0, -1) - at(1, -1);
      const g = dx * dx + dy * dy;
      if (g > best) { best = g; gx = dx; gy = dy; }
    }
    const g = Math.sqrt(best);
    if (g > least) list.push([x, y, gx / g, gy / g, Math.min(1, g / full)]);
  }
  return list;
}

// How much of a rim of radius r there is about every point. way: +1 for dials lighter than what is about
// them, -1 for darker ones, 0 for either: glare can make some dials of one side lighter and others darker.
function rims(list, w, h, r, way) {
  const a = new Float32Array(w * h), out = new Float32Array(w * h);
  for (const [x, y, dx, dy, g] of list) {
    for (const to of way ? [way] : [1, -1]) {
      const u = Math.round(x + dx * r * to), v = Math.round(y + dy * r * to);
      if (u >= 0 && v >= 0 && u < w && v < h) a[v * w + u] += g;
    }
  }
  // summed over the few pixels the middles of one dial are spread on; an edge is about two pixels wide
  for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) {
    let s = 0;
    for (let v = -2; v <= 2; v++) for (let u = -2; u <= 2; u++) s += a[(y + v) * w + x + u];
    out[y * w + x] = Math.min(1, s / (4 * Math.PI * r));
  }
  return out;
}

const GRID = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => [(i % 3) - 1, Math.floor(i / 3) - 1]);

// The best grid of nine rims: { x, y, s, a, r, map } in the small picture, or null.
function findGrid(list, w, h, ways) {
  let best = null;
  const least = Math.min(w, h);
  for (const way of ways) for (let r = 7; r <= least * 0.17; r += r < 14 ? 1 : 2) {
    const map = rims(list, w, h, r, way);
    for (let s = r * 2.05; s <= r * 3.4 && s * 2 + r * 1.6 < least; s += Math.max(1.5, s * 0.05))
      for (let deg = -24; deg <= 24; deg += 4) {
        const c = Math.cos(deg * Math.PI / 180) * s, d = Math.sin(deg * Math.PI / 180) * s;
        const steps = GRID.map(([i, j]) => [Math.round(i * c - j * d), Math.round(i * d + j * c)]);
        const jump = steps.map(([u, v]) => v * w + u), edge = Math.ceil(Math.abs(c) + Math.abs(d)) + 1;
        for (let y = edge; y < h - edge; y += 2) for (let x = edge; x < w - edge; x += 2) {
          const at = y * w + x;
          if (map[at] < 0.2) continue;
          let sum = 0, low = 1;
          for (let k = 0; k < 9; k++) { const v = map[at + jump[k]]; sum += v; if (v < low) low = v; }
          const score = sum / 9 + low;
          if (!best || score > best.score) best = { score, x, y, c, d, s, r, way, map };
        }
      }
  }
  return best;
}

const median = (list) => list.sort((a, b) => a - b)[list.length >> 1];

// A dial's middle and radius measured in the photo itself, from where its rim is met going out from
// about its middle (x, y); r: about its radius. Rays that meet something else are left out.
function refine({ data, width, height }, x, y, r) {
  const RAYS = 60, at = (u, v) => (Math.min(height - 1, Math.max(0, Math.round(v))) * width + Math.min(width - 1, Math.max(0, Math.round(u)))) * 4;
  for (let round = 0; round < 3; round++) {
    const reach = round ? 0.18 : 0.28, step = Math.max(0.5, r / 50), gap = Math.max(1, r * 0.05), hits = [];
    for (let k = 0; k < RAYS; k++) {
      const t = (k / RAYS) * 2 * Math.PI, c = Math.cos(t), d = Math.sin(t);
      let top = 0, where = 0;
      for (let q = r * (1 - reach); q <= r * (1 + reach); q += step) {
        const i = at(x + c * (q - gap), y + d * (q - gap)), j = at(x + c * (q + gap), y + d * (q + gap));
        const v = Math.abs(data[i] - data[j]) + Math.abs(data[i + 1] - data[j + 1]) + Math.abs(data[i + 2] - data[j + 2]);
        if (v > top) { top = v; where = q; }
      }
      hits.push([where, c, d]);
    }
    // Where = radius + the middle's shift along the ray; fitted again without the rays far from the fit.
    let fit = [median(hits.map((h) => h[0])), 0, 0];
    for (let again = 0; again < 4; again++) {
      const miss = hits.map(([q, c, d]) => Math.abs(q - fit[0] - fit[1] * c - fit[2] * d));
      const most = Math.max(r * 0.03, median(miss.slice()) * 2.5), good = hits.filter((_, i) => miss[i] <= most);
      if (good.length < RAYS / 3) return null;
      fit = solve(good.map(([q, c, d]) => [[1, c, d], q]));
      if (!fit) return null;
    }
    x += fit[1]; y += fit[2]; r = fit[0];
  }
  return { x, y, r };
}
// Least squares: the unknowns x for which row . x comes nearest to value, over [row, value].
function solve(list) {
  const n = list[0][0].length, m = Array.from({ length: n }, () => new Array(n + 1).fill(0));
  for (const [row, value] of list) for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) m[i][j] += row[i] * row[j]; m[i][n] += row[i] * value; }
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let j = i + 1; j < n; j++) if (Math.abs(m[j][i]) > Math.abs(m[p][i])) p = j;
    [m[i], m[p]] = [m[p], m[i]];
    if (Math.abs(m[i][i]) < 1e-9) return null;
    for (let j = 0; j < n; j++) if (j !== i) { const f = m[j][i] / m[i][i]; for (let z = i; z <= n; z++) m[j][z] -= f * m[i][z]; }
  }
  return m.map((row, i) => row[n] / row[i]);
}

// The way the grid lies in the photo, seen at a slant too: where each place (i, j) of it comes, and
// which way right and down go there. found: the nine middles; one or two that stand off the grid of the
// others (a faint rim, the marks taken for it) are left out of it.
function lay(found) {
  let left = GRID.map((_, q) => q), grid = layBy(found, left);
  for (let out = 0; out < 2 && grid; out++) {
    const miss = missOf(found, grid);
    if (Math.max(...left.map((q) => miss[q])) < STRAY) break;
    // The one without which the others lie best.
    const tries = left.map((q) => { const rest = left.filter((o) => o !== q), g = layBy(found, rest); return g && { rest, g, worst: Math.max(...rest.map((o) => missOf(found, g)[o])) }; }).filter(Boolean);
    if (!tries.length) break;
    const best = tries.reduce((a, b) => (b.worst < a.worst ? b : a));
    left = best.rest;
    grid = best.g;
  }
  return grid && { ...grid, left };
}
// How far each middle is from its place, in steps of the grid.
const missOf = (found, grid) => found.map((m, q) => { const p = grid.at(GRID[q]); return Math.hypot(m.x - p.x, m.y - p.y) / grid.wide; });
function layBy(found, left) {
  const x0 = found[4].x, y0 = found[4].y, wide = Math.hypot(found[5].x - found[3].x, found[5].y - found[3].y) / 2;
  const p = solve(left.flatMap((q) => {
    const m = found[q], [i, j] = GRID[q], x = (m.x - x0) / wide, y = (m.y - y0) / wide;
    return [[[i, j, 1, 0, 0, 0, -i * x, -j * x], x], [[0, 0, 0, i, j, 1, -i * y, -j * y], y]];
  }));
  if (!p) return null;
  const [a, b, c, d, e, f, g, h] = p;
  return { wide, at: ([i, j]) => {
    const w = 1 + g * i + h * j, x = (a * i + b * j + c) / w, y = (d * i + e * j + f) / w;
    return { x: x0 + x * wide, y: y0 + y * wide, right: [(a - g * x) / w, (d - g * y) / w], down: [(b - h * x) / w, (e - h * y) / w] };
  } };
}

// One side: { ok, hours: nine 0..11 row by row, off: the farthest a hand stands off its hour (degrees),
// rim, hand: how clear the least clear rim and hand are }, or { ok: false, error: 'dials' | 'hands' }.
export function findDials(image) {
  const small = shrink(image), clear = dialsBy(image, small, EDGE, [1, -1]);
  if (clear.ok && clear.rim >= SURE.rim && clear.off <= SURE.off) return clear;
  const faint = dialsBy(image, small, FAINT, [0]);
  // Hands in doubt stay in doubt, unless the dials they were read on were badly found themselves:
  // dark dials on a dark clock can come out a little off their places, and every hand then off its hour.
  return faint.ok && (clear.error === 'dials' || faint.rim > clear.rim + CLEARER) ? faint : clear;
}
function dialsBy(image, small, strength, ways) {
  const { w, h, k } = small, grid = findGrid(edges(small, strength), w, h, ways);
  if (!grid) return { ok: false, error: 'dials' };
  // Each dial's own middle, near where the grid has it, and the grid that suits those best.
  const near = Math.max(2, Math.round(grid.s * 0.14));
  const mids = GRID.map(([i, j]) => {
    const x0 = Math.round(grid.x + i * grid.c - j * grid.d), y0 = Math.round(grid.y + i * grid.d + j * grid.c);
    let top = 0, su = 0, sv = 0, n = 0;
    for (let v = y0 - near; v <= y0 + near; v++) for (let u = x0 - near; u <= x0 + near; u++)
      if (u >= 0 && v >= 0 && u < w && v < h) top = Math.max(top, grid.map[v * w + u]);
    for (let v = y0 - near; v <= y0 + near; v++) for (let u = x0 - near; u <= x0 + near; u++)
      if (u >= 0 && v >= 0 && u < w && v < h && grid.map[v * w + u] >= top * 0.92) { su += u; sv += v; n++; }
    return { x: su / n, y: sv / n, rim: top };
  });
  const rim = Math.min(...mids.map((m) => m.rim));
  if (!(rim >= RIM)) return { ok: false, error: 'dials', rim };
  const found = mids.map((m) => refine(image, (m.x + 0.5) * k, (m.y + 0.5) * k, grid.r * k));
  if (found.some((m) => !m)) return { ok: false, error: 'dials', rim };
  // Middles that do not lie in one grid are not a clock's.
  const grids = lay(found), places = grids && GRID.map(grids.at), miss = grids && missOf(found, grids);
  if (!grids || grids.left.some((q) => miss[q] > 0.08) || miss.some((v) => v > 0.3)) return { ok: false, error: 'dials', rim };
  // All dials are one size on the clock: how large one is next to a step of the grid.
  const sizeOf = (q) => { const { right: [xi, yi], down: [xj, yj] } = places[q]; return found[q].r / Math.sqrt(Math.abs(xi * yj - xj * yi)); };
  const scale = median(grids.left.map(sizeOf));
  const { data, width, height } = image, hours = [];
  let off = 0, hand = 255;
  for (const [q, m] of found.entries()) {
    // The clock's own right and down as they lie in the photo at this dial, as long as its radius.
    const { right: [xi, yi], down: [xj, yj] } = places[q], { x: cx, y: cy } = miss[q] > STRAY ? places[q] : m, spokes = [], all = [[], [], []];
    for (let a = 0; a < WAY; a++) {
      const t = (a / WAY) * 2 * Math.PI, i = Math.sin(t) * scale, j = -Math.cos(t) * scale, spoke = [];
      for (let far = 0.3; far <= 0.68; far += 0.04) {
        const x = Math.round(cx + (i * xi + j * xj) * far), y = Math.round(cy + (i * yi + j * yj) * far);
        const at = (Math.min(height - 1, Math.max(0, y)) * width + Math.min(width - 1, Math.max(0, x))) * 4;
        const c = [data[at], data[at + 1], data[at + 2]];
        spoke.push(c);
        c.forEach((v, z) => all[z].push(v));
      }
      spokes.push(spoke);
    }
    const plain = all.map(median);
    // How unlike the dial each spoke is along most of its length: the short tail behind a hand is no hand.
    const unlike = spokes.map((spoke) => spoke.map((c) => Math.hypot(c[0] - plain[0], c[1] - plain[1], c[2] - plain[2]) / 1.73).sort((a, b) => a - b)[Math.floor(spoke.length * 0.3)]);
    const sum = unlike.map((_, a) => [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].reduce((x, d) => x + unlike[(a + d + WAY) % WAY], 0));
    const top = sum.indexOf(Math.max(...sum));
    let sx = 0, sy = 0;
    for (let d = -12; d <= 12; d++) { const v = unlike[(top + d + WAY) % WAY], t = ((top + d) / WAY) * 2 * Math.PI; sx += v * Math.sin(t); sy += v * Math.cos(t); }
    const hour = (Math.atan2(sx, sy) / Math.PI) * 6, whole = Math.round(hour);
    // The clearest spoke, less the clearest one well away from it: another mark as strong is no hand.
    const rest = Math.max(...unlike.filter((_, a) => { const d = Math.abs(a - top); return Math.min(d, WAY - d) > 22; }));
    hand = Math.min(hand, unlike[top] - rest);
    off = Math.max(off, Math.abs(hour - whole) * 30);
    hours.push(((whole % 12) + 12) % 12);
  }
  if (hand < HAND || off > OFF) return { ok: false, error: 'hands', rim, hand, off };
  return { ok: true, hours, off, rim, hand };
}

// The clock two sides show, the first in front: { ok, state }, or { ok: false, error: 'count' | 'find' | 'fit' }.
export function readClock(sides) {
  if (sides.length !== 2) return { ok: false, error: 'count' };
  if (sides.some((s) => !s.ok)) return { ok: false, error: 'find' };
  const [front, back] = sides.map((s) => s.hours);
  if ([[0, 2], [2, 0], [6, 8], [8, 6]].some(([a, b]) => (front[a] + back[b]) % 12)) return { ok: false, error: 'fit' };
  return { ok: true, state: new Clock().setState([...front, ...back, 0]).state };
}
