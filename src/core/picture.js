// A picture cube: a 3x3 whose six faces each carry a picture cut into nine tiles. It is read from six
// photos, one per face, taken face on. Colours tell nothing here, so the cube is read as a jigsaw:
//
//   1. the face is found in each photo by the grid its gaps draw (findPictureFace) and cut into nine
//      small tiles (cutTiles). Where a tile stands in the photo says what it is: a middle, an edge
//      (one side on the rim) or a corner (two sides on the rim), so an edge or a corner tile has one
//      way only to lie in a picture slot of its kind; a middle can lie four ways;
//   2. the tiles are shared out among the six pictures (identify). Two things are weighed together:
//      how well a tile fits the same slot of a picture of the solved cube, where such a picture was
//      given (the easy way), and how well it goes on from the tiles beside it across the cut (the
//      hard way, which needs no picture at all). Either works alone; both together are surer;
//   3. which photo shows which face, and turned how, is not asked: it is searched (arrange). The
//      tiles of one piece must belong to pictures on neighbouring faces, so nearly every wrong way
//      to lay the photos on the cube falls out, and with the right one the solved cube follows
//      too: which picture is on which face and which way up;
//   4. a middle that looks the same turned round (a plain one, a circle) may stand any such way.
//
// An image is { data (RGBA bytes), width, height }, as a canvas gives it.

import { Cube, FACES, NORMALS, faceCell, mul, rot, IDENTITY } from './cube.js';
import { assign } from './shots.js';
import { toFaceLetters, reachable } from './validate.js';

export const TILE = 12; // a tile is compared as TILE × TILE colours
const INSET = 0.05;     // share of a tile's own width left out at each side: its rounded rim
const GAP = 0.012;      // half the gap between two tiles, in widths of the face, where it cannot be measured
const N3 = TILE * TILE * 3;

const CELL_OF_SIDE = [1, 5, 7, 3];   // top, right, bottom, left
const CELL_OF_CORNER = [0, 2, 8, 6]; // top left, then clockwise
const SIDE_OF_CELL = [-1, 0, -1, 3, -1, 1, -1, 2, -1];
const CORNER_OF_CELL = [0, -1, 1, -1, -1, -1, 3, -1, 2];
const KIND_OF_CELL = [2, 1, 2, 1, 0, 1, 2, 1, 2]; // 0 middle, 1 edge, 2 corner

// The cell a cell comes to when its face is turned clockwise by q quarter turns.
export function turnCell(j, q) {
  let r = (j / 3) | 0, c = j % 3;
  for (let i = 0; i < (q & 3); i++) [r, c] = [c, 2 - r];
  return r * 3 + c;
}

// ---- the cube's faces, as they are read (cube.js: faceCell) ----

const GEO = (() => {
  const key = (f, j) => faceCell(FACES[f], (j / 3) | 0, j % 3, 3).join(',');
  const edges = new Map(), corners = new Map();
  const push = (map, k, v) => { if (!map.has(k)) map.set(k, []); map.get(k).push(v); };
  for (let f = 0; f < 6; f++)
    for (let a = 0; a < 4; a++) {
      push(edges, key(f, CELL_OF_SIDE[a]), { f, a });
      push(corners, key(f, CELL_OF_CORNER[a]), { f, a });
    }
  // dir[f][g]: the side of face f that borders face g, −1 when they do not touch.
  const dir = [...Array(6)].map(() => new Array(6).fill(-1));
  const edgeList = [];
  for (const [x, y] of edges.values()) {
    dir[x.f][y.f] = x.a;
    dir[y.f][x.f] = y.a;
    edgeList.push([x.f, x.a, y.f, y.a]);
  }
  // The three faces of a corner, the same way round at every corner.
  const det = (a, b, c) => a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
  const cornerList = [];
  const homeCorner = [...Array(6)].map(() => new Array(4).fill(null));
  for (const three of corners.values()) {
    const n = three.map((x) => NORMALS[FACES[x.f]]);
    if (det(n[0], n[1], n[2]) < 0) three.push(three.splice(1, 1)[0]);
    three.forEach((x, place) => { homeCorner[x.f][x.a] = { id: cornerList.length, place }; });
    cornerList.push(three.map((x) => [x.f, x.a]));
  }
  return { dir, edgeList, cornerList, homeCorner };
})();

// For each of the 54 facelets of a 3x3 (in the order of cube.facelets) the sticker that shows there:
// { face (its home face), cell (its home cell, 0..8), turn (quarter turns clockwise it is turned by,
// against how it lies at home) }.
export function stickersNow(cube) {
  const frame = {};
  for (const f of FACES) {
    const o = faceCell(f, 0, 0, 3), r = faceCell(f, 0, 1, 3), d = faceCell(f, 1, 0, 3);
    const cells = new Map();
    for (let j = 0; j < 9; j++) cells.set(faceCell(f, (j / 3) | 0, j % 3, 3).join(','), j);
    frame[f] = { right: r.map((v, i) => (v - o[i]) / 2), down: d.map((v, i) => (v - o[i]) / 2), cells };
  }
  const same = (a, b) => a.every((v, i) => v === b[i]);
  const out = new Array(54).fill(null);
  for (const cubie of cube.cubies) {
    const at = cube.position(cubie).join(',');
    for (const s of cubie.stickers) {
      const now = rot(cubie.m, s.normal);
      const g = FACES.find((f) => same(NORMALS[f], now));
      const right = rot(cubie.m, frame[s.face].right);
      const turn = same(right, frame[g].right) ? 0 : same(right, frame[g].down) ? 1 : same(right, frame[g].right.map((v) => -v)) ? 2 : 3;
      out[FACES.indexOf(g) * 9 + frame[g].cells.get(at)] = { face: s.face, cell: frame[s.face].cells.get(cubie.home.join(',')), turn };
    }
  }
  return out;
}

// ---- finding the face in a photo ----

// The photo made smaller by a whole factor: { width, height, k, rgb (three floats per point) }.
function shrink(image, most) {
  const k = Math.max(1, Math.ceil(Math.max(image.width, image.height) / most));
  const w = Math.floor(image.width / k), h = Math.floor(image.height / k);
  const rgb = new Float32Array(w * h * 3);
  const d = image.data, W = image.width, area = k * k;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let r = 0, g = 0, b = 0;
      for (let dy = 0; dy < k; dy++) {
        let i = ((y * k + dy) * W + x * k) * 4;
        for (let dx = 0; dx < k; dx++, i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
      }
      const o = (y * w + x) * 3;
      rgb[o] = r / area; rgb[o + 1] = g / area; rgb[o + 2] = b / area;
    }
  return { width: w, height: h, k, rgb };
}

function lightOf(s) {
  const out = new Float32Array(s.width * s.height);
  for (let i = 0, o = 0; i < out.length; i++, o += 3) out[i] = 0.299 * s.rgb[o] + 0.587 * s.rgb[o + 1] + 0.114 * s.rgb[o + 2];
  return out;
}

// The map from the unit square (u to the right, v down) onto four corners given as top left, top
// right, bottom right, bottom left.
function squareTo(q) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = den ? (sx * dy2 - dx2 * sy) / den : 0, h = den ? (dx1 * sy - sx * dy1) / den : 0;
  const a = x1 - x0 + g * x1, b = x3 - x0 + h * x3, d = y1 - y0 + g * y1, e = y3 - y0 + h * y3;
  return (u, v) => {
    const w = g * u + h * v + 1;
    return [(a * u + b * v + x0) / w, (d * u + e * v + y0) / w];
  };
}

const CAP = 30; // a line darker than its sides by this much counts as fully there
// Measured on photos of real picture cubes as well: a face seen face on gives 1.0 and more for all
// lines and for the worst one, a cube seen from a corner 0.55-0.67 and 0.30-0.37 for the grid that
// is seen in it by mistake.
const LINES = 0.75; // how well the lines of a grid are seen at the least, all together…
const LINE = 0.45;  // …and the one seen worst
const RIM = 0.2;    // …but for one of the four round the face, which may be as faint as this
const INNER = 0.4;  // …and the lines between the tiles when the photo is cut to the face (0.8 and more there, under 0 in a picture)

// How well the grid of a cube face (lines at 0, ⅓, ⅔ and 1 both ways) lies on the square, from the
// sums of the light: +1 dark lines all the way, −1 light lines all the way.
function gridScore(sum, W, H, x0, y0, s) {
  const th = Math.max(1, s * 0.03), fw = Math.max(1.5, s * 0.06), pad = s * 0.04;
  let total = 0, count = 0;
  for (let i = 0; i < 4; i++) {
    const at = (s * i) / 3;
    // Across the line: the line itself, and a strip before it and after it.
    const l0 = at - th / 2, l1 = at + th / 2, b0 = at - th / 2 - 1 - fw, b1 = at - th / 2 - 1, a0 = at + th / 2 + 1, a1 = at + th / 2 + 1 + fw;
    for (let j = 0; j < 3; j++) {
      const a = (s * j) / 3 + pad, b = (s * (j + 1)) / 3 - pad;
      // This runs for every square of every size, so it is written out plainly: upright lines first.
      for (let upright = 1; upright >= 0; upright--) {
        const line = upright ? boxMean(sum, W, H, x0 + l0, y0 + a, x0 + l1, y0 + b) : boxMean(sum, W, H, x0 + a, y0 + l0, x0 + b, y0 + l1);
        if (line !== line) continue;
        let sides = 0, n = 0;
        if (i > 0) {
          const before = upright ? boxMean(sum, W, H, x0 + b0, y0 + a, x0 + b1, y0 + b) : boxMean(sum, W, H, x0 + a, y0 + b0, x0 + b, y0 + b1);
          if (before === before) { sides += before; n++; }
        }
        if (i < 3) {
          const after = upright ? boxMean(sum, W, H, x0 + a0, y0 + a, x0 + a1, y0 + b) : boxMean(sum, W, H, x0 + a, y0 + a0, x0 + b, y0 + a1);
          if (after === after) { sides += after; n++; }
        }
        if (!n) continue;
        const gap = sides / n - line;
        total += Math.max(-CAP, Math.min(CAP, gap)) / CAP;
        count++;
      }
    }
  }
  return count >= 12 ? total / count : 0;
}

// The mean light of a box, from the sums of the light; NaN for a box with nothing of the photo in it.
function boxMean(sum, W, H, xa, ya, xb, yb) {
  xa = Math.max(0, Math.round(xa)); ya = Math.max(0, Math.round(ya));
  xb = Math.min(W, Math.round(xb)); yb = Math.min(H, Math.round(yb));
  if (xb <= xa || yb <= ya) return NaN;
  return (sum[yb * (W + 1) + xb] - sum[ya * (W + 1) + xb] - sum[yb * (W + 1) + xa] + sum[ya * (W + 1) + xa]) / ((xb - xa) * (yb - ya));
}

// The same, for a square seen a little askew: read point by point along the lines. lines: eight
// pairs [sum, count] that are filled in, one for each line of the grid, to tell how well each is seen.
function quadScore(light, W, H, quad, sign, lines = null) {
  const to = squareTo(quad);
  const read = (u, v) => {
    const [x, y] = to(u, v);
    if (x < 0 || y < 0 || x > W - 1 || y > H - 1) return NaN;
    const xa = Math.floor(x), ya = Math.floor(y), xb = Math.min(W - 1, xa + 1), yb = Math.min(H - 1, ya + 1), fx = x - xa, fy = y - ya;
    return (light[ya * W + xa] * (1 - fx) + light[ya * W + xb] * fx) * (1 - fy) + (light[yb * W + xa] * (1 - fx) + light[yb * W + xb] * fx) * fy;
  };
  let total = 0, soft = 0, count = 0;
  for (let i = 0; i < 4; i++) {
    const at = i / 3;
    for (let n = 0; n < 30; n++) {
      const along = (n + 0.5) / 30;
      if (Math.abs(along * 3 - Math.round(along * 3)) < 0.12) continue;
      for (const upright of [true, false]) {
        const p = (off) => (upright ? read(at + off, along) : read(along, at + off));
        // Mostly the line itself, and a little to either side of it: a line as wide as the gap between
        // two tiles then sits best in the middle of that gap, not anywhere in it.
        const line = 0.6 * p(0) + 0.2 * p(-0.008) + 0.2 * p(0.008);
        if (Number.isNaN(line)) continue;
        const before = i > 0 ? (p(-0.045) + p(-0.07)) / 2 : NaN, after = i < 3 ? (p(0.045) + p(0.07)) / 2 : NaN;
        const sides = [before, after].filter((v) => !Number.isNaN(v));
        if (!sides.length) continue;
        const gap = (sides.reduce((x, y) => x + y, 0) / sides.length - line) * sign;
        const seen = Math.max(-CAP, Math.min(CAP, gap)) / CAP;
        total += seen;
        soft += Math.max(-150, Math.min(150, gap)) / 150;
        count++;
        if (lines) { const l = lines[i * 2 + (upright ? 0 : 1)]; l[0] += seen; l[1]++; }
      }
    }
  }
  // Where every line is seen in full the score no longer tells one place from the next, so how dark
  // the lines are counts for a little as well: that sets each in the middle of its gap.
  return count >= 60 ? (total + 0.05 * soft) / count : -1;
}

const THIRDS = [0, 1, 2].map((i) => [i / 3 + GAP, (i + 1) / 3 - GAP]);

// Where the tiles really begin and end: the lines between them are bands of some width, and the
// corners found may sit a little off. For the three columns and the three rows of the face, from
// where to where a tile runs, in widths of the face. A band that cannot be seen is taken as usual.
function bands(light, W, H, quad, sign) {
  const to = squareTo(quad);
  const read = (u, v) => {
    const [x, y] = to(u, v);
    if (x < 0 || y < 0 || x > W - 1 || y > H - 1) return NaN;
    const xa = Math.floor(x), ya = Math.floor(y), xb = Math.min(W - 1, xa + 1), yb = Math.min(H - 1, ya + 1), fx = x - xa, fy = y - ya;
    return (light[ya * W + xa] * (1 - fx) + light[ya * W + xb] * fx) * (1 - fy) + (light[yb * W + xa] * (1 - fx) + light[yb * W + xb] * fx) * fy;
  };
  const STEP = 0.003, SPAN = 24; // the light across a line is read at 2·SPAN + 1 points, STEP apart
  return [true, false].map((upright) => {
    const edges = []; // per line: [where the band begins, where it ends]
    for (let i = 0; i < 4; i++) {
      const prof = [];
      for (let o = -SPAN; o <= SPAN; o++) {
        let sum = 0, n = 0;
        for (let m = 0; m < 45; m++) {
          const along = (m + 0.5) / 45;
          if (Math.abs(along * 3 - Math.round(along * 3)) < 0.1) continue;
          const v = upright ? read(i / 3 + o * STEP, along) : read(along, i / 3 + o * STEP);
          if (!Number.isNaN(v)) { sum += v; n++; }
        }
        prof.push(n >= 18 ? (sum / n) * sign : NaN);
      }
      // The darkest point near the line, and from it out to where the picture begins on either side.
      let low = -1;
      for (let x = SPAN - 9; x <= SPAN + 9; x++) if (!Number.isNaN(prof[x]) && (low < 0 || prof[x] < prof[low])) low = x;
      const edge = (dir) => {
        if (low < 0) return NaN;
        const flank = [];
        for (let x = SPAN + dir * 14; x >= 0 && x <= 2 * SPAN && Math.abs(x - SPAN) <= SPAN; x += dir) if (!Number.isNaN(prof[x])) flank.push(prof[x]);
        if (flank.length < 5) return NaN;
        const level = medianOf(flank);
        if (level - prof[low] < 12) return NaN;
        const half = (level + prof[low]) / 2;
        for (let x = low; x >= 1 && x < 2 * SPAN; x += dir) {
          const a = prof[x], b = prof[x + dir];
          if (Number.isNaN(b)) return NaN;
          if (b >= half) return i / 3 + (x - SPAN + (dir * (half - a)) / Math.max(1e-6, b - a)) * STEP;
        }
        return NaN;
      };
      edges.push([i > 0 ? edge(-1) : NaN, i < 3 ? edge(1) : NaN]);
    }
    return [0, 1, 2].map((c) => {
      let lo = edges[c][1], hi = edges[c + 1][0];
      if (Number.isNaN(lo) || Math.abs(lo - c / 3) > 0.05) lo = c / 3 + GAP;
      if (Number.isNaN(hi) || Math.abs(hi - (c + 1) / 3) > 0.05) hi = (c + 1) / 3 - GAP;
      return [lo, hi];
    });
  });
}

const ASKEW = 15; // by how many degrees a cube may stand askew in a photo and still be found

// By how many degrees the lines of a photo lean from level and upright: the one or two leans that
// most of its edges share, of those a cube held askew can have (the grid of a face draws many long
// edges, and all of them lean alike). None when the edges are level and upright, or share no lean.
// The light is first made soft, each point the mean of the five by five around it: a sharp edge
// climbs in steps, and every step of it alone stands level or upright.
function leans(sharp, W, H) {
  const SOFT = 2, across = new Float32Array(W * H), light = new Float32Array(W * H);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      let sum = 0, n = 0;
      for (let d = -SOFT; d <= SOFT; d++) if (x + d >= 0 && x + d < W) { sum += sharp[y * W + x + d]; n++; }
      across[y * W + x] = sum / n;
    }
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      let sum = 0, n = 0;
      for (let d = -SOFT; d <= SOFT; d++) if (y + d >= 0 && y + d < H) { sum += across[(y + d) * W + x]; n++; }
      light[y * W + x] = sum / n;
    }
  const BINS = 180, hist = new Float64Array(BINS); // half a degree each, from -45 to 45
  for (let y = 1; y < H - 1; y++)
    for (let x = 1; x < W - 1; x++) {
      const gx = light[y * W + x + 1] - light[y * W + x - 1], gy = light[(y + 1) * W + x] - light[(y - 1) * W + x];
      const strong = Math.hypot(gx, gy);
      if (strong < 4) continue;
      let lean = (((Math.atan2(gy, gx) * 180) / Math.PI) % 90 + 90) % 90;
      if (lean > 45) lean -= 90;
      hist[Math.min(BINS - 1, Math.floor((lean + 45) * 2))] += Math.min(strong, 30);
    }
  const soft = new Float64Array(BINS);
  for (let i = 0; i < BINS; i++) for (let d = -2; d <= 2; d++) soft[i] += hist[(i + d + BINS) % BINS];
  let top = 0;
  for (let i = 0; i < BINS; i++) top = Math.max(top, soft[i]);
  const out = [];
  for (let n = 0; n < 2; n++) {
    let best = -1;
    for (let i = 0; i < BINS; i++) {
      const degrees = (i + 0.5) / 2 - 45;
      if (Math.abs(degrees) > ASKEW || Math.abs(degrees) < 1 || out.some((o) => Math.abs(o - degrees) < 3)) continue;
      if (soft[i] < soft[(i + 1) % BINS] || soft[i] < soft[(i - 1 + BINS) % BINS]) continue;
      if (best < 0 || soft[i] > soft[best]) best = i;
    }
    if (best < 0 || soft[best] < top * 0.6) break;
    let weight = 0, off = 0;
    for (let d = -3; d <= 3; d++) { const w = hist[(best + d + BINS) % BINS]; weight += w; off += w * d; }
    out.push((best + 0.5 + (weight ? off / weight : 0)) / 2 - 45);
  }
  return out;
}

// The light turned about the middle of the photo by an angle: { light, W, H, back (a point of the
// turned photo in the photo itself) }. Points from outside the photo take its mean light, so they
// draw no lines.
function turnLight(light, W, H, angle) {
  if (!angle) return { light, W, H, back: (p) => p };
  const cos = Math.cos(angle), sin = Math.sin(angle);
  const W2 = Math.ceil(W * Math.abs(cos) + H * Math.abs(sin)), H2 = Math.ceil(W * Math.abs(sin) + H * Math.abs(cos));
  const cx = (W - 1) / 2, cy = (H - 1) / 2, cx2 = (W2 - 1) / 2, cy2 = (H2 - 1) / 2;
  const back = ([x, y]) => [cx + (x - cx2) * cos - (y - cy2) * sin, cy + (x - cx2) * sin + (y - cy2) * cos];
  let mean = 0;
  for (let i = 0; i < light.length; i++) mean += light[i];
  mean /= light.length || 1;
  const out = new Float32Array(W2 * H2);
  for (let y = 0; y < H2; y++)
    for (let x = 0; x < W2; x++) {
      const [px, py] = back([x, y]);
      if (px < 0 || py < 0 || px > W - 1 || py > H - 1) { out[y * W2 + x] = mean; continue; }
      const xa = Math.floor(px), ya = Math.floor(py), xb = Math.min(W - 1, xa + 1), yb = Math.min(H - 1, ya + 1), fx = px - xa, fy = py - ya;
      out[y * W2 + x] = (light[ya * W + xa] * (1 - fx) + light[ya * W + xb] * fx) * (1 - fy) + (light[yb * W + xa] * (1 - fx) + light[yb * W + xb] * fx) * fy;
    }
  return { light: out, W: W2, H: H2, back };
}

// The upright squares of a photo's light that look most like the grid of a face, each set as well as
// it goes: [{ v (how well, under 0 for light lines), size (the same without its sign), x0, y0, s }].
// least: the shorter side of the photo, the widest a face can be.
function squaresIn(light, W, H, least) {
  const sum = new Float64Array((W + 1) * (H + 1));
  for (let y = 0; y < H; y++) {
    let row = 0;
    for (let x = 0; x < W; x++) {
      row += light[y * W + x];
      sum[(y + 1) * (W + 1) + x + 1] = sum[y * (W + 1) + x + 1] + row;
    }
  }
  // The best few squares with dark lines and with light ones (a cube of white plastic): things in the
  // pictures and round the cube can look like a grid of either kind, so several are kept, each set a
  // little better, for a closer look. The lines between the tiles can be thinner than two points
  // here: the steps are half of that, and a grid of half the size that sits on two of the real lines
  // each way must not push the real one out of the list.
  const kept = { 1: [], '-1': [] };
  const KEEP = 12;
  for (let s = least * 0.3; s <= least + 1; s *= 1.045) {
    const step = Math.max(1, s / 72);
    for (let y0 = -s * 0.02; y0 + s <= H + s * 0.02; y0 += step)
      for (let x0 = -s * 0.02; x0 + s <= W + s * 0.02; x0 += step) {
        const v = gridScore(sum, W, H, x0, y0, s), size = Math.abs(v);
        if (size < 0.3) continue;
        const list = kept[v > 0 ? 1 : -1];
        if (list.length === KEEP && size <= list[KEEP - 1].size) continue;
        const near = list.findIndex((b) => Math.abs(b.x0 - x0) < b.s * 0.08 && Math.abs(b.y0 - y0) < b.s * 0.08 && Math.abs(b.s - s) < b.s * 0.08);
        if (near >= 0 && list[near].size >= size) continue;
        if (near >= 0) list.splice(near, 1);
        list.push({ v, size, x0, y0, s });
        list.sort((a, b) => b.size - a.size);
        if (list.length > KEEP) list.pop();
      }
  }
  return [...kept[1], ...kept['-1']].map((b) => {
    let { x0, y0, s } = b, size = b.size;
    const way = Math.sign(b.v);
    for (const d of [0.6, 0.3]) {
      for (let round = 0, moved = true; moved && round < 20; round++) {
        moved = false;
        for (const [dx, dy, ds] of [[d, 0, 0], [-d, 0, 0], [0, d, 0], [0, -d, 0], [0, 0, d], [0, 0, -d], [-d, -d, 2 * d], [d, d, -2 * d], [0, -d, d], [-d, 0, d]]) {
          const v = gridScore(sum, W, H, x0 + dx, y0 + dy, s + ds) * way;
          if (v > size + 1e-6) { x0 += dx; y0 += dy; s += ds; size = v; moved = true; }
        }
      }
    }
    return { v: size * way, size, x0, y0, s };
  });
}

// The face of a picture cube in a photo taken face on, upright or a little askew: { corners (top
// left, top right, bottom right, bottom left, in the photo's own points), score, whole, cols, rows
// (from where to where the tiles of each column and row run, in widths of the face) }. whole: no
// grid was seen and the photo is about square, so all of it is taken for the face (a photo cut to
// the face, or the picture itself). Null when neither holds.
export function findPictureFace(image) {
  const coarse = shrink(image, 110), W = coarse.width, H = coarse.height;
  const light = lightOf(coarse);
  const fine = shrink(image, 420), fw = fine.width, fh = fine.height, fl = lightOf(fine);
  // A cube held a little askew stands upright in the photo turned the other way: the squares are
  // looked for in the photo as it is and turned by the leans of its lines, and the best of all go on.
  const all = [];
  for (const degrees of [0, ...leans(fl, fw, fh)]) {
    const turn = turnLight(light, W, H, (degrees * Math.PI) / 180);
    for (const b of squaresIn(turn.light, turn.W, turn.H, Math.min(W, H)))
      all.push({ v: b.v, size: b.size, s: b.s, degrees, quad: [[b.x0, b.y0], [b.x0 + b.s, b.y0], [b.x0 + b.s, b.y0 + b.s], [b.x0, b.y0 + b.s]].map(turn.back) });
  }
  all.sort((a, b) => b.size - a.size);
  const mid = (q) => [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2];
  const tries = [];
  // The same square seen at two leans stays in twice: set finer, either may come out the better.
  const fresh = (b) => !tries.some((t) => t.degrees === b.degrees && Math.hypot(mid(t.quad)[0] - mid(b.quad)[0], mid(t.quad)[1] - mid(b.quad)[1]) < t.s * 0.1 && Math.abs(t.s - b.s) < t.s * 0.12);
  for (const b of all) {
    if (tries.length === 4 || b.size < all[0].size * 0.8) break;
    if (fresh(b)) tries.push(b);
  }
  // A face with dark pictures shows its lines only here and there, and small things in the pictures
  // then look more like a grid than the face does: the best wide squares get their look as well.
  const wide = Math.min(W, H) * 0.6;
  for (const b of all) {
    if (tries.length === 6) break;
    if (b.s >= wide && fresh(b)) tries.push(b);
  }
  // inner: how well the four lines between the tiles are seen when all of the photo is the face (the
  // worst of them): a cube's face cut to its edge has them, a picture has not, nor has a cube seen
  // from a corner.
  const whole = () => {
    const ratio = image.width / image.height;
    if (ratio < 0.92 || ratio > 1.09) return null;
    const w = image.width, h = image.height;
    let inner = -1;
    for (const way of [1, -1]) {
      const lines = [...Array(8)].map(() => [0, 0]);
      quadScore(fl, fw, fh, [[0, 0], [fw - 1, 0], [fw - 1, fh - 1], [0, fh - 1]], way, lines);
      inner = Math.max(inner, Math.min(...lines.slice(2, 6).map(([sum, n]) => (n ? sum / n : -1))));
    }
    return { corners: [[0, 0], [w, 0], [w, h], [0, h]], score: 0, inner, whole: true, cols: THIRDS, rows: THIRDS };
  };
  if (!tries.length) return whole();
  // Finer: the four corners are moved one by one while the lines sit better; of the two squares the
  // one whose lines are then seen best is the face.
  const scale = coarse.k / fine.k;
  let quad = null, score = -1, sign = 1;
  for (const { v, s, quad: first } of tries) {
    const way = Math.sign(v);
    let q = first.map(([x, y]) => [(x + 0.5) * scale - 0.5, (y + 0.5) * scale - 0.5]);
    let got = quadScore(fl, fw, fh, q, way);
    for (const step of [s * scale * 0.02, s * scale * 0.01, s * scale * 0.005, s * scale * 0.0025]) {
      for (let round = 0, moved = true; moved && round < 12; round++) {
        moved = false;
        for (let c = 0; c < 4; c++)
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) {
            const trial = q.map((p, i) => (i === c ? [p[0] + dx * step, p[1] + dy * step] : p));
            const t = quadScore(fl, fw, fh, trial, way);
            if (t > got + 1e-6) { q = trial; got = t; moved = true; }
          }
      }
    }
    if (got > score) { quad = q; score = got; sign = way; }
  }
  // A grid has eight lines and they are seen; the things in a picture that look like one (a window,
  // a horizon) make a few lines at most. The four lines between the tiles must all be there. Of the
  // four round the face one may be faint: dark tiles at the rim of a face held before something dark
  // hardly show where the face ends.
  const lines = [...Array(8)].map(() => [0, 0]);
  if (quad) quadScore(fl, fw, fh, quad, sign, lines);
  const seen = lines.map(([sum, n]) => (n ? sum / n : 0));
  const weak = Math.min(...seen), between = Math.min(...seen.slice(2, 6));
  const rim = [seen[0], seen[1], seen[6], seen[7]].sort((a, b) => a - b);
  // Light lines are also what dark things in the middle of the tiles leave between them, on a cube
  // seen from an edge as well: a grid of light lines has to show all four lines round it.
  if (score < LINES || between < LINE || rim[1] < LINE || rim[0] < (sign > 0 ? RIM : LINE)) return whole();
  const [cols, rows] = bands(fl, fw, fh, quad, sign);
  return { corners: quad.map(([x, y]) => [(x + 0.5) * fine.k, (y + 0.5) * fine.k]), score, weak, whole: false, cols, rows };
}

// A face whose four corners (top left, top right, bottom right, bottom left) were set by hand.
export function markedFace(corners) {
  return { corners: corners.map(([x, y]) => [x, y]), score: 0, weak: false, whole: false, marked: true, cols: THIRDS, rows: THIRDS };
}

// The face of the mixed cube a photo shows: the one set by hand (mark: its four corners, or a face
// found before), else the one found. Null when the photo shows no grid and no lines between the
// tiles either: a cube seen from a corner, or not a cube.
export function shotFace(image, mark = null) {
  const face = (!mark ? null : Array.isArray(mark) ? markedFace(mark) : mark) || findPictureFace(image);
  return face && (face.marked || !(face.whole && face.inner < INNER)) ? face : null;
}

// Whether four corners are a face that can be read: taken in turn (top left, top right, bottom
// right, bottom left) they go round clockwise, no corner bends inwards and no side is shorter than
// least points.
export function faceFits(corners, least = 24) {
  for (let i = 0; i < 4; i++) {
    const [ax, ay] = corners[i], [bx, by] = corners[(i + 1) % 4], [cx, cy] = corners[(i + 2) % 4];
    if (Math.hypot(bx - ax, by - ay) < least) return false;
    if ((bx - ax) * (cy - by) - (by - ay) * (cx - bx) <= 0) return false;
  }
  return true;
}

// The four lines between the tiles of a face with these corners, each as its two ends: for
// drawing the grid over the photo.
export function faceGrid(corners) {
  const to = squareTo(corners);
  return [1 / 3, 2 / 3].flatMap((k) => [[to(k, 0), to(k, 1)], [to(0, k), to(1, k)]]);
}

// The nine tiles of a face (as findPictureFace gives it), each size × size colours (three floats a
// point), row by row. inset: the share of a tile left out at each of its sides.
export function cutTiles(image, face, size = TILE, inset = INSET) {
  const corners = face.corners, cols = face.cols || THIRDS, rows = face.rows || THIRDS;
  const span = Math.hypot(corners[1][0] - corners[0][0], corners[1][1] - corners[0][1]);
  const small = shrink(image, Math.max(image.width, image.height) / Math.max(1, Math.floor(span / (size * 3 * 3))));
  const W = small.width, H = small.height, rgb = small.rgb, k = small.k;
  const to = squareTo(corners.map(([x, y]) => [x / k - 0.5, y / k - 0.5]));
  const out = [];
  const sub = [0.25, 0.75];
  for (let j = 0; j < 9; j++) {
    const tile = new Float32Array(size * size * 3);
    const r = (j / 3) | 0, c = j % 3;
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        let R = 0, G = 0, B = 0;
        for (const sy of sub)
          for (const sx of sub) {
            const u = cols[c][0] + (inset + ((x + sx) / size) * (1 - 2 * inset)) * (cols[c][1] - cols[c][0]);
            const v = rows[r][0] + (inset + ((y + sy) / size) * (1 - 2 * inset)) * (rows[r][1] - rows[r][0]);
            let [px, py] = to(u, v);
            px = Math.max(0, Math.min(W - 1, px)); py = Math.max(0, Math.min(H - 1, py));
            const xa = Math.floor(px), ya = Math.floor(py), xb = Math.min(W - 1, xa + 1), yb = Math.min(H - 1, ya + 1), fx = px - xa, fy = py - ya;
            const a = (ya * W + xa) * 3, b = (ya * W + xb) * 3, d = (yb * W + xa) * 3, e = (yb * W + xb) * 3;
            const wa = (1 - fx) * (1 - fy), wb = fx * (1 - fy), wd = (1 - fx) * fy, we = fx * fy;
            R += rgb[a] * wa + rgb[b] * wb + rgb[d] * wd + rgb[e] * we;
            G += rgb[a + 1] * wa + rgb[b + 1] * wb + rgb[d + 1] * wd + rgb[e + 1] * we;
            B += rgb[a + 2] * wa + rgb[b + 2] * wb + rgb[d + 2] * wd + rgb[e + 2] * we;
          }
        const o = (y * size + x) * 3;
        tile[o] = R / 4; tile[o + 1] = G / 4; tile[o + 2] = B / 4;
      }
    out.push(tile);
  }
  return out;
}

// A tile turned clockwise by a quarter turn.
export function turnTile(tile, size = TILE) {
  const out = new Float32Array(tile.length);
  for (let r = 0; r < size; r++)
    for (let c = 0; c < size; c++) {
      const from = ((size - 1 - c) * size + r) * 3, to = (r * size + c) * 3;
      out[to] = tile[from]; out[to + 1] = tile[from + 1]; out[to + 2] = tile[from + 2];
    }
  return out;
}

// ---- which tile belongs where ----

const far = (a, b) => {
  let s = 0;
  for (let i = 0; i < N3; i++) s += Math.abs(a[i] - b[i]);
  return s / N3;
};

const REACH = 0.8; // how far past its rim a tile's colours are carried on, in points of the tile

// The rim of a tile on each of its four sides (top, right, bottom, left), read along the side and
// carried on a little past the tile the way its colours were going: between two tiles that lie side
// by side there is a gap.
function rims(tile) {
  const out = [0, 1, 2, 3].map(() => new Float32Array(TILE * 3));
  const at = (r, c, ch) => tile[(r * TILE + c) * 3 + ch];
  const L = TILE - 1;
  for (let i = 0; i < TILE; i++)
    for (let ch = 0; ch < 3; ch++) {
      const o = i * 3 + ch;
      out[0][o] = at(0, i, ch) + (at(0, i, ch) - at(1, i, ch)) * REACH;
      out[1][o] = at(i, L, ch) + (at(i, L, ch) - at(i, L - 1, ch)) * REACH;
      out[2][o] = at(L, i, ch) + (at(L, i, ch) - at(L - 1, i, ch)) * REACH;
      out[3][o] = at(i, 0, ch) + (at(i, 0, ch) - at(i, 1, ch)) * REACH;
    }
  return out;
}

// How badly two rims go on from each other: half by their colours, half by their run of light and
// dark alone, so that a photo taken a little brighter still fits its neighbours.
function seam(a, b) {
  let plain = 0, shape = 0;
  for (let ch = 0; ch < 3; ch++) {
    let ma = 0, mb = 0;
    for (let i = ch; i < TILE * 3; i += 3) { ma += a[i]; mb += b[i]; }
    ma /= TILE; mb /= TILE;
    for (let i = ch; i < TILE * 3; i += 3) {
      plain += Math.abs(a[i] - b[i]);
      shape += Math.abs(a[i] - ma - b[i] + mb);
    }
  }
  return (0.5 * plain + 0.5 * shape) / (TILE * 3);
}

const NEAR = [...Array(9)].map((_, j) => {
  const r = (j / 3) | 0, c = j % 3, out = [];
  if (r > 0) out.push([j - 3, 0]);
  if (c < 2) out.push([j + 1, 1]);
  if (r < 2) out.push([j + 3, 2]);
  if (c > 0) out.push([j - 1, 3]);
  return out; // [neighbouring cell, the side it lies on]
});

const sideOf = (t) => (KIND_OF_CELL[t % 9] === 1 ? SIDE_OF_CELL[t % 9] : CORNER_OF_CELL[t % 9]);
const cellOf = (kind, s) => (kind === 1 ? CELL_OF_SIDE[s] : CELL_OF_CORNER[s]);

// Shares the 54 tiles out among six pictures. tiles[t] (t = photo·9 + cell): { turns: the tile turned
// 0..3 quarter turns clockwise, rims: the rims of each }. refs: pictures of the solved faces, nine
// upright tiles each (any number of them, none too).
// at[k][j]: { t, q } — the tile in cell j of picture k and the turn that sets it upright there. A tile
// is weighed against the solved picture, where there is one, and against the tiles beside it: the two
// ways of telling work together.
function sharer(tiles, refs) {
  const R = Math.min(6, refs.length);
  const at = [...Array(6)].map(() => new Array(9).fill(null));
  // Each pair of rims and each tile against each solved cell is weighed once and kept.
  const seams = new Float32Array(864 * 216).fill(NaN), fars = new Float32Array(216 * 54).fill(NaN);
  const join = (t, q, side, t2, q2) => {
    const i = ((t * 4 + q) * 4 + side) * 216 + t2 * 4 + q2;
    if (Number.isNaN(seams[i])) seams[i] = seam(tiles[t].rims[q][side], tiles[t2].rims[q2][(side + 2) & 3]);
    return seams[i];
  };
  const like = (t, q, k, j) => {
    const i = (t * 4 + q) * 54 + k * 9 + j;
    if (Number.isNaN(fars[i])) fars[i] = far(tiles[t].turns[q], refs[k][j]);
    return fars[i];
  };
  // How badly a tile, turned by q, sits in cell j of picture k.
  const fit = (k, j, t, q) => {
    let cost = k < R ? like(t, q, k, j) : 0;
    for (const [j2, side] of NEAR[j]) {
      const other = at[k][j2];
      if (other) cost += join(t, q, side, other.t, other.q);
    }
    return cost;
  };
  const energy = () => {
    let e = 0;
    for (let k = 0; k < 6; k++)
      for (let j = 0; j < 9; j++) {
        const a = at[k][j];
        if (k < R) e += like(a.t, a.q, k, j);
        for (const [j2, side] of NEAR[j]) if (j2 > j) e += join(a.t, a.q, side, at[k][j2].t, at[k][j2].q);
      }
    return e;
  };
  // Always the same run of chance, so that the same photos are read the same way every time.
  let chance = 0x2545f491;
  const rand = () => {
    chance = (chance + 0x6d2b79f5) | 0;
    let x = Math.imul(chance ^ (chance >>> 15), 1 | chance);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
  const key = () => at.map((p) => p.map((a) => a.t + ':' + a.q).join(',')).join('|');
  const copy = () => at.map((p) => p.map((a) => ({ ...a })));
  const load = (state) => state.forEach((p, k) => p.forEach((a, j) => { at[k][j] = { ...a }; }));
  const byKind = [[], [], []];
  for (let t = 0; t < 54; t++) byKind[KIND_OF_CELL[t % 9]].push(t);
  const slots = (kind) => {
    const out = [];
    for (let k = 0; k < 6; k++) for (let s = 0; s < 4; s++) out.push([k, cellOf(kind, s), s]);
    return out;
  };
  // The middle of a picture turned the way it fits best.
  const middles = () => {
    for (let k = 0; k < 6; k++) {
      const m = at[k][4];
      let q = m.q, v = fit(k, 4, m.t, m.q);
      for (let alt = 0; alt < 4; alt++) { const w = fit(k, 4, m.t, alt); if (w < v - 1e-6) { v = w; q = alt; } }
      at[k][4] = { t: m.t, q };
    }
  };

  // First, tile by tile, as if any tile could lie anywhere: enough to see how the photos lie.
  const first = () => {
    const share = (kind) => {
      const list = byKind[kind], where = slots(kind);
      for (const [k, j] of where) at[k][j] = null;
      const cost = list.map((t) => where.map(([k, j, s]) => fit(k, j, t, (s - sideOf(t)) & 3)));
      assign(cost).forEach((col, i) => { const [k, j, s] = where[col]; at[k][j] = { t: list[i], q: (s - sideOf(list[i])) & 3 }; });
    };
    // The solved pictures take their middles; a picture without one is whatever its middle is, as shot.
    const list = byKind[0];
    const cost = [...Array(R)].map((_, k) => list.map((t) => {
      let best = null;
      for (let q = 0; q < 4; q++) { const v = fit(k, 4, t, q); if (!best || v < best.v) best = { v, q }; }
      return best;
    }));
    const taken = R ? assign(cost.map((row) => row.map((x) => x.v))) : [];
    const left = list.map((_, i) => i).filter((i) => !taken.includes(i));
    for (let k = 0; k < 6; k++) { const i = k < R ? taken[k] : left[k - R]; at[k][4] = { t: list[i], q: k < R ? cost[k][i].q : 0 }; }
    let best = null;
    const seen = new Set();
    for (let round = 0; round < 6; round++) {
      share(1);
      share(2);
      if (round) share(1);
      middles();
      const e = energy(), k = key();
      if (!best || e < best.e - 1e-9) best = { e, state: copy() };
      if (seen.has(k)) break;
      seen.add(k);
    }
    load(best.state);
    // Then tiles change places by chance, a worse fit let through less and less often: this gets out
    // of the corners the sharing above runs into.
    const where = [null, slots(1), slots(2)], start = copy();
    let low = Infinity, kept = null;
    const MOVES = 100000, HOT = 9, COLD = 0.4;
    for (let run = 0; run < 2; run++) {
    load(start);
    let e = energy();
    if (e < low) { low = e; kept = copy(); }
    for (let n = 0; n < MOVES; n++) {
      const heat = HOT * (COLD / HOT) ** (n / MOVES);
      const pick = rand();
      let gain;
      if (pick < 0.04) {
        const k = Math.floor(rand() * 6), m = at[k][4], q = (m.q + 1 + Math.floor(rand() * 3)) & 3;
        gain = fit(k, 4, m.t, q) - fit(k, 4, m.t, m.q);
        if (gain < 0 || rand() < Math.exp(-gain / heat)) { at[k][4] = { t: m.t, q }; e += gain; } else continue;
      } else {
        const list = where[pick < 0.52 ? 1 : 2];
        const [ka, ja, sa] = list[Math.floor(rand() * 24)], [kb, jb, sb] = list[Math.floor(rand() * 24)];
        if (ka === kb && ja === jb) continue;
        const A = at[ka][ja], B = at[kb][jb];
        const qa = (sb - sideOf(A.t)) & 3, qb = (sa - sideOf(B.t)) & 3;
        gain = fit(kb, jb, A.t, qa) + fit(ka, ja, B.t, qb) - fit(ka, ja, A.t, A.q) - fit(kb, jb, B.t, B.q);
        if (gain < 0 || rand() < Math.exp(-gain / heat)) { at[kb][jb] = { t: A.t, q: qa }; at[ka][ja] = { t: B.t, q: qb }; e += gain; } else continue;
      }
      if (e < low - 1e-6) { low = e; kept = copy(); }
    }
    }
    load(kept);
  };

  // How much brighter each photo is than the others, colour by colour, by the rims that lie side by
  // side in the pictures as they stand: [photo][colour], about 1.
  const lights = () => {
    const mean = (rim, ch) => { let v = 0; for (let i = ch; i < TILE * 3; i += 3) v += rim[i]; return v / TILE; };
    const pairs = [];
    for (let k = 0; k < 6; k++)
      for (let j = 0; j < 9; j++)
        for (const [j2, side] of NEAR[j]) {
          const a = at[k][j], b = at[k][j2], pa = (a.t / 9) | 0, pb = (b.t / 9) | 0;
          if (j2 < j || pa === pb) continue;
          const ra = tiles[a.t].rims[a.q][side], rb = tiles[b.t].rims[b.q][(side + 2) & 3];
          const logs = [0, 1, 2].map((ch) => { const x = mean(ra, ch), y = mean(rb, ch); return x > 25 && y > 25 ? Math.log(x / y) : NaN; });
          pairs.push({ pa, pb, logs });
        }
    const gain = [...Array(6)].map(() => [0, 0, 0]);
    for (let sweep = 0; sweep < 12; sweep++)
      for (let p = 0; p < 6; p++)
        for (let ch = 0; ch < 3; ch++) {
          const seen = [];
          for (const x of pairs) {
            if (Number.isNaN(x.logs[ch])) continue;
            if (x.pa === p) seen.push(x.logs[ch] + gain[x.pb][ch]);
            else if (x.pb === p) seen.push(gain[x.pa][ch] - x.logs[ch]);
          }
          if (seen.length >= 4) gain[p][ch] = medianOf(seen);
        }
    for (let ch = 0; ch < 3; ch++) {
      const mid = gain.reduce((v, g) => v + g[ch], 0) / 6;
      for (let p = 0; p < 6; p++) gain[p][ch] = Math.max(0.7, Math.min(1.4, Math.exp(gain[p][ch] - mid)));
    }
    return gain;
  };

  // The picture and the place in it of every tile, and the photo that has each picture's middle.
  const names = () => {
    const pic = new Array(54), place = new Array(54), home = new Array(6);
    for (let k = 0; k < 6; k++)
      for (let j = 0; j < 9; j++) {
        const a = at[k][j];
        pic[a.t] = k;
        place[a.t] = j === 4 ? a.q : sideOf(j);
        if (j === 4) home[k] = (a.t / 9) | 0;
      }
    return { pic, place, home };
  };

  // Then piece by piece, the photos laid on the cube (way): the two tiles of an edge piece and the
  // three of a corner piece go to their pictures together, so what comes out is made of real pieces.
  // Returns { corners: per corner place the corner standing there, changes: the other ways nearest to
  // this one, apply(change) }.
  const lay = (way) => {
    const { photo, turn, faceOf, rho } = way;
    const picOn = new Array(6);
    faceOf.forEach((f, k) => { picOn[f] = k; });
    const tileAt = (kind, f, a) => photo[f] * 9 + cellOf(kind, (a - turn[f]) & 3);
    const slotAt = (f, a) => [picOn[f], (a - rho[picOn[f]]) & 3];
    const groups = [
      null,
      GEO.edgeList.map(([f, a, g, b]) => ({ tiles: [tileAt(1, f, a), tileAt(1, g, b)], slots: [slotAt(f, a), slotAt(g, b)] })),
      GEO.cornerList.map((three) => ({ tiles: three.map(([f, a]) => tileAt(2, f, a)), slots: three.map(([f, a]) => slotAt(f, a)) })),
    ];
    // stand[kind][h]: { i, r } — the piece that stands for home piece h and how it is turned there;
    // kind 0: the middle of picture h, { i: its tile, r: its turn }.
    const stand = [new Array(6), new Array(12), new Array(8)];
    const set = (kind, h, i, r) => {
      stand[kind][h] = { i, r };
      if (kind === 0) { at[h][4] = { t: i, q: r }; return; }
      const G = groups[kind], n = kind + 1;
      for (let x = 0; x < n; x++) {
        const [k, s] = G[h].slots[(x + r) % n], t = G[i].tiles[x];
        at[k][cellOf(kind, s)] = { t, q: (s - sideOf(t)) & 3 };
      }
    };
    const clear = (kind) => { for (const g of groups[kind]) for (const [k, s] of g.slots) at[k][cellOf(kind, s)] = null; };
    const costOf = (kind, i, h) => {
      const G = groups[kind], n = kind + 1;
      let best = null;
      for (let r = 0; r < n; r++) {
        let v = 0;
        for (let x = 0; x < n; x++) { const [k, s] = G[h].slots[(x + r) % n], t = G[i].tiles[x]; v += fit(k, cellOf(kind, s), t, (s - sideOf(t)) & 3); }
        if (!best || v < best.v) best = { v, r };
      }
      return best;
    };
    const shareOut = (kind) => {
      clear(kind);
      const G = groups[kind];
      const cost = G.map((_, i) => G.map((__, h) => costOf(kind, i, h)));
      assign(cost.map((row) => row.map((x) => x.v))).forEach((h, i) => set(kind, h, i, cost[i][h].r));
    };
    const keep = () => stand.map((list) => list.map((x) => ({ ...x })));
    let best = null;
    const seen = new Set();
    for (let round = 0; round < 6; round++) {
      shareOut(1);
      shareOut(2);
      shareOut(1);
      middles();
      for (let k = 0; k < 6; k++) stand[0][k] = { i: at[k][4].t, r: at[k][4].q };
      const e = energy(), k = key();
      if (!best || e < best.e - 1e-9) best = { e, stand: keep() };
      if (seen.has(k)) break;
      seen.add(k);
    }
    for (const kind of [0, 1, 2]) best.stand[kind].forEach((x, h) => set(kind, h, x.i, x.r));
    // And pieces change places and turn by chance, as the tiles did before.
    {
      const fitOf = (kind, h, i, r) => {
        const G = groups[kind], n = kind + 1;
        let v = 0;
        for (let x = 0; x < n; x++) { const [k, s2] = G[h].slots[(x + r) % n], t = G[i].tiles[x]; v += fit(k, cellOf(kind, s2), t, (s2 - sideOf(t)) & 3); }
        return v;
      };
      let e = energy(), low = e, kept = keep();
      const MOVES = 30000, HOT = 5, COLD = 0.4;
      for (let n = 0; n < MOVES; n++) {
        const heat = HOT * (COLD / HOT) ** (n / MOVES), pick = rand();
        let gain;
        if (pick < 0.05) {
          const k = Math.floor(rand() * 6), m = stand[0][k], q = (m.r + 1 + Math.floor(rand() * 3)) & 3;
          gain = fit(k, 4, m.i, q) - fit(k, 4, m.i, m.r);
          if (gain < 0 || rand() < Math.exp(-gain / heat)) set(0, k, m.i, q); else continue;
        } else {
          const kind = pick < 0.55 ? 1 : 2, count = kind === 1 ? 12 : 8, turns = kind + 1;
          const h = Math.floor(rand() * count), g = Math.floor(rand() * count);
          const A = stand[kind][h], B = stand[kind][g];
          if (h === g) {
            const r = (A.r + 1 + Math.floor(rand() * (turns - 1))) % turns;
            gain = fitOf(kind, h, A.i, r) - fitOf(kind, h, A.i, A.r);
            if (gain < 0 || rand() < Math.exp(-gain / heat)) set(kind, h, A.i, r); else continue;
          } else {
            const ra = Math.floor(rand() * turns), rb = Math.floor(rand() * turns);
            gain = fitOf(kind, g, A.i, ra) + fitOf(kind, h, B.i, rb) - fitOf(kind, h, A.i, A.r) - fitOf(kind, g, B.i, B.r);
            if (gain < 0 || rand() < Math.exp(-gain / heat)) { set(kind, g, A.i, ra); set(kind, h, B.i, rb); } else continue;
          }
        }
        e += gain;
        if (e < low - 1e-6) { low = e; kept = keep(); }
      }
      for (const kind of [0, 1, 2]) kept[kind].forEach((x, h) => set(kind, h, x.i, x.r));
    }
    const apply = (change) => { for (const [kind, h, i, r] of change.sets) set(kind, h, i, r); };
    // Every single other way: a piece turned where it stands, two pieces changing places, a middle
    // turned a quarter; each with what it costs.
    const changes = () => {
      const base = energy(), list = [];
      const weigh = (sets) => {
        const old = sets.map(([kind, h]) => ({ ...stand[kind][h] }));
        apply({ sets });
        list.push({ sets, gain: energy() - base });
        sets.forEach(([kind, h], n) => set(kind, h, old[n].i, old[n].r));
      };
      for (const kind of [1, 2]) {
        const n = kind + 1, count = groups[kind].length;
        for (let h = 0; h < count; h++) for (let d = 1; d < n; d++) weigh([[kind, h, stand[kind][h].i, (stand[kind][h].r + d) % n]]);
        for (let h = 0; h < count; h++)
          for (let g = h + 1; g < count; g++)
            for (let ra = 0; ra < n; ra++) for (let rb = 0; rb < n; rb++) weigh([[kind, h, stand[kind][g].i, ra], [kind, g, stand[kind][h].i, rb]]);
      }
      for (let k = 0; k < 6; k++) for (const d of [1, 3]) weigh([[0, k, stand[0][k].i, (stand[0][k].r + d) & 3]]);
      return list.sort((a, b) => a.gain - b.gain);
    };
    const corners = () => { const out = new Array(8); stand[2].forEach((x, h) => { out[x.i] = h; }); return out; };
    return { corners, changes, apply, state: () => ({ at: copy(), stand: keep() }), back: (s) => { load(s.at); for (const kind of [0, 1, 2]) s.stand[kind].forEach((x, h) => { stand[kind][h] = { ...x }; }); } };
  };
  return { at, R, first, names, lay, energy, lights, fitOf: fit };
}

// ---- which photo is which face ----

// The corner of face f where it meets faces g and h, going round the same way as cornerList; −1 when
// the three do not meet so.
const CORNER_ON = (() => {
  const out = [...Array(6)].map(() => [...Array(6)].map(() => new Array(6).fill(-1)));
  for (const three of GEO.cornerList)
    for (let i = 0; i < 3; i++) out[three[i][0]][three[(i + 1) % 3][0]][three[(i + 2) % 3][0]] = three[i][1];
  return out;
})();

// The ways to lay the six photos on the cube that most tiles speak for, the first photo taken for the
// front face as it was shot. pic[t]: the picture of tile t; place[t]: the side or the corner of the
// picture it belongs to; home[k]: the photo that has the middle of picture k. A tile speaks for a way
// when the piece it is part of would be a real piece of the cube.
// Each way: { photo: per face its photo, turn: per face the quarter turns clockwise the photo is
// turned by to lie as the face is read, faceOf: per picture its face, rho: per picture the quarter
// turns it is turned by on its face when solved, score: the tiles that speak for it (of 48) }.
function layouts(pic, place, home, most = 8) {
  const { dir, edgeList, cornerList } = GEO;
  const found = [];
  const photo = [0, 0, 0, 0, 0, 0], turn = [0, 0, 0, 0, 0, 0], faceOfPhoto = [0, 0, 0, 0, 0, 0], faceOf = [0, 0, 0, 0, 0, 0];
  const rest = [0, 1, 3, 4, 5], votes = new Int32Array(24), t3 = [0, 0, 0], h3 = [0, 0, 0];
  const weigh = () => {
    votes.fill(0);
    for (const [f, a, g, b] of edgeList) {
      const tx = photo[f] * 9 + CELL_OF_SIDE[(a - turn[f]) & 3], ty = photo[g] * 9 + CELL_OF_SIDE[(b - turn[g]) & 3];
      const kx = pic[tx], ky = pic[ty], hx = faceOf[kx], hy = faceOf[ky];
      if (dir[hx][hy] < 0) continue;
      votes[kx * 4 + ((dir[hx][hy] - place[tx]) & 3)]++;
      votes[ky * 4 + ((dir[hy][hx] - place[ty]) & 3)]++;
    }
    for (const three of cornerList) {
      for (let i = 0; i < 3; i++) { const [f, a] = three[i]; t3[i] = photo[f] * 9 + CELL_OF_CORNER[(a - turn[f]) & 3]; h3[i] = faceOf[pic[t3[i]]]; }
      for (let i = 0; i < 3; i++) {
        const a = CORNER_ON[h3[i]][h3[(i + 1) % 3]][h3[(i + 2) % 3]];
        if (a >= 0) votes[pic[t3[i]] * 4 + ((a - place[t3[i]]) & 3)]++;
      }
    }
    let s = 0;
    for (let k = 0; k < 24; k += 4) s += Math.max(votes[k], votes[k + 1], votes[k + 2], votes[k + 3]);
    return s;
  };
  const used = [true, false, false, false, false, false];
  const lay = (i) => {
    if (i === rest.length) {
      for (let k = 0; k < 6; k++) faceOf[k] = faceOfPhoto[home[k]];
      for (let code = 0; code < 1024; code++) {
        let turned = 0;
        for (let n = 0; n < 5; n++) { turn[rest[n]] = (code >> (2 * n)) & 3; if (turn[rest[n]]) turned++; }
        const score = weigh();
        const last = found[found.length - 1];
        if (found.length >= most && (score < last.score || (score === last.score && turned >= last.turned))) continue;
        const rho = [0, 1, 2, 3, 4, 5].map((k) => { let r = 0; for (let x = 1; x < 4; x++) if (votes[k * 4 + x] > votes[k * 4 + r]) r = x; return r; });
        found.push({ photo: photo.slice(), turn: turn.slice(), faceOf: faceOf.slice(), rho, score, turned });
        found.sort((a, b) => b.score - a.score || a.turned - b.turned);
        if (found.length > most) found.pop();
      }
      return;
    }
    for (let p = 1; p < 6; p++) {
      if (used[p]) continue;
      used[p] = true;
      photo[rest[i]] = p;
      faceOfPhoto[p] = rest[i];
      lay(i + 1);
      used[p] = false;
    }
  };
  photo[2] = 0;
  faceOfPhoto[0] = 2;
  lay(0);
  return found;
}

const QUARTERS = FACES.map((f) => {
  const c = new Cube(3);
  c.apply(f);
  const one = c.cubies.find((x) => x.stickers.length === 1 && x.stickers[0].face === f).m;
  return [IDENTITY, one, mul(one, one), mul(one, mul(one, one))];
});

const oddOrder = (list) => {
  let odd = false;
  const seen = new Array(list.length).fill(false);
  for (let i = 0; i < list.length; i++) {
    if (seen[i]) continue;
    let n = 0;
    for (let j = i; !seen[j]; j = list[j]) { seen[j] = true; n++; }
    if (n % 2 === 0) odd = !odd;
  }
  return odd;
};

// The cube a way of laying the photos gives, or null when turns cannot bring it about.
// id: the names of the tiles; sym[k]: 1, 2 or 4 — in how many of its four turns the middle of
// picture k looks the same; corners: per corner place the corner standing there.
function cubeOf(way, id, sym, corners) {
  const { photo, turn, faceOf, rho } = way;
  const homes = [];
  for (let f = 0; f < 6; f++)
    for (let j = 0; j < 9; j++) homes.push(FACES[faceOf[id.pic[photo[f] * 9 + turnCell(j, -turn[f])]]]);
  const cube = new Cube(3, 'super');
  try { cube.setHomes(homes); } catch { return null; }
  const letters = toFaceLetters(cube.facelets('face'), 3);
  if (!letters || !reachable(letters, 3)) return null;
  // Each middle: how far it is turned from the way it lies when its picture is whole.
  const twists = [0, 0, 0, 0, 0, 0], free = [1, 1, 1, 1, 1, 1];
  for (let f = 0; f < 6; f++) {
    const k = id.pic[photo[f] * 9 + 4];
    twists[f] = (turn[f] - id.place[photo[f] * 9 + 4] - rho[k]) & 3;
    free[f] = sym[k];
  }
  // A middle that looks the same turned round stands the nearest such way; a quarter turn of a
  // corner cycle needs an odd count of quarter turns among the middles, and the other way about.
  for (let f = 0; f < 6; f++) if (free[f] === 2) twists[f] &= 1; else if (free[f] === 4) twists[f] = 0;
  if ((twists.reduce((a, b) => a + b, 0) % 2 === 1) !== oddOrder(corners)) {
    const f = free.indexOf(4);
    if (f < 0) return null;
    twists[f] = 1;
  }
  for (const c of cube.cubies) {
    if (c.stickers.length !== 1) continue;
    const f = FACES.indexOf(c.stickers[0].face);
    c.m = QUARTERS[f][twists[f]].slice();
  }
  return { cube, twists };
}

// ---- the whole reading ----

// In how many of its four turns a middle tile looks the same: 4, 2 or 1.
function turnsAlike(tile, noise) {
  const quarter = turnTile(tile), half = turnTile(quarter);
  const limit = Math.max(5, noise);
  if (far(tile, half) > limit) return 1;
  return far(tile, quarter) > limit ? 2 : 4;
}

const medianOf = (list) => { const s = [...list].sort((a, b) => a - b); return s.length ? s[s.length >> 1] : 0; };

// shots: six photos of the mixed cube, one face each. refs: photos of faces of the solved cube, or
// the pictures themselves; any number, none too.
// Returns { ok: false, error: 'count' | 'face' | 'ref' | 'pieces', photo } or
// { ok: true,
//   ms: a turn (nine numbers) for each piece, in the order of new Cube(3, 'super').cubies,
//   faces: per face (U R F D L B) { photo, turn } — the photo that shows it and the quarter turns
//          clockwise that set the photo as the face is read (the first photo is the front face),
//   tiles: for each home face and cell (6·9, the order of cube.facelets) where its picture is found:
//          { photo, cell, turn }, the turn clockwise setting the tile as it lies when solved,
//   quads: the four corners of the face in each photo,
//   same: per face 1, 2 or 4 — in how many turns its middle looks the same,
//   sure: the tiles (of 48) that spoke for this way of laying the photos,
//   changed: pieces moved or turned against the best fit to make a cube that turns can bring about,
//   given: per face the solved picture (its place in refs) that showed it, −1 for none,
//   givenTurn: per face the quarter turns clockwise that set that picture as the face is read,
//   found, refFound: the face as findPictureFace gave it, in each photo and each solved picture }.
// marked: the faces somebody set by hand, { shots, refs }: per photo and per solved picture nothing,
// the four corners of the face (top left, top right, bottom right, bottom left, in the photo's
// points) or a face as it was found before. A face that is set is not looked for. When a face is
// not found the answer names all of them at once: photo is the first, photos and refs list every
// one, found and refFound hold the faces that were found (null for the others).
export function readPictureCube(shots, refs = [], marked = {}) {
  if (shots.length !== 6) return { ok: false, error: 'count' };
  const quads = [], found = [], refFound = [];
  const tiles = [];
  const set = (list, i) => { const m = list && list[i]; return !m ? null : Array.isArray(m) ? markedFace(m) : m; };
  const lost = [], lostRefs = [];
  for (let p = 0; p < 6; p++) {
    const face = set(marked.shots, p) || findPictureFace(shots[p]);
    // No grid, and no lines between the tiles either: a cube seen from a corner, or not a cube.
    const there = face && (face.marked || !(face.whole && face.inner < INNER));
    found.push(there ? face : null);
    if (!there) lost.push(p);
  }
  for (let i = 0; i < Math.min(6, refs.length); i++) {
    const face = set(marked.refs, i) || findPictureFace(refs[i]);
    refFound.push(face || null);
    if (!face) lostRefs.push(i);
  }
  if (lost.length || lostRefs.length)
    return { ok: false, error: lost.length ? 'face' : 'ref', photo: lost.length ? lost[0] : lostRefs[0], photos: lost, refs: lostRefs, found, refFound };
  for (let p = 0; p < 6; p++) {
    quads.push(found[p].corners);
    for (const tile of cutTiles(shots[p], found[p])) tiles.push({ turns: [tile], rims: null });
  }
  const solved = refFound.map((face, i) => cutTiles(refs[i], face));
  const prepare = () => {
    for (const t of tiles) {
      for (let q = 1; q < 4; q++) t.turns[q] = turnTile(t.turns[q - 1]);
      t.rims = t.turns.map(rims);
    }
  };
  prepare();
  let board = sharer(tiles, solved);
  board.first();
  // The photos' light is brought together, each photo by the tiles found for it, and the tiles are
  // shared out once more: to that of the solved pictures when all six are there, else to each other
  // by the rims that lie side by side.
  if (solved.length < 6) {
    const gain = board.lights();
    for (let p = 0; p < 6; p++)
      for (let ch = 0; ch < 3; ch++)
        for (let j = 0; j < 9; j++) { const tile = tiles[p * 9 + j].turns[0]; for (let i = ch; i < N3; i += 3) tile[i] /= gain[p][ch]; }
    prepare();
    board = sharer(tiles, solved);
    board.first();
  }
  if (solved.length) {
    const ratios = [...Array(6)].map(() => [[], [], []]), all = [[], [], []];
    const mean = (tile, ch) => { let s = 0; for (let i = ch; i < N3; i += 3) s += tile[i]; return s / (TILE * TILE); };
    for (let k = 0; k < board.R; k++)
      for (let j = 0; j < 9; j++) {
        const a = board.at[k][j];
        for (let ch = 0; ch < 3; ch++) {
          const want = mean(solved[k][j], ch), got = mean(tiles[a.t].turns[a.q], ch);
          if (want > 12 && got > 12) { ratios[(a.t / 9) | 0][ch].push(got / want); all[ch].push(got / want); }
        }
      }
    for (let p = 0; p < 6; p++)
      for (let ch = 0; ch < 3; ch++) {
        const list = solved.length === 6 && ratios[p][ch].length >= 4 ? ratios[p][ch] : all[ch];
        const gain = Math.max(0.5, Math.min(2, medianOf(list) || 1));
        for (let j = 0; j < 9; j++) { const tile = tiles[p * 9 + j].turns[0]; for (let i = ch; i < N3; i += 3) tile[i] /= gain; }
      }
    prepare();
    board = sharer(tiles, solved);
    board.first();
  }
  const at = board.at;
  const alike = () => {
    const errs = [];
    for (let k = 0; k < board.R; k++) for (let j = 0; j < 9; j++) errs.push(far(tiles[at[k][j].t].turns[at[k][j].q], solved[k][j]));
    const noise = errs.length ? medianOf(errs) * 0.8 : 0;
    return at.map((p, k) => {
      const m = p[4];
      let same = k < board.R ? turnsAlike(solved[k][4], noise) : turnsAlike(tiles[m.t].turns[m.q], 6);
      // A middle that looks the same turned round but lies better one way than another, by what is
      // beside it, is not the same turned round after all: a soft run of colour goes on over it.
      const fits = [0, 1, 2, 3].map((q) => board.fitOf(k, 4, m.t, (m.q + q) & 3));
      const most = fits[0] + Math.max(5, fits[0] * 0.1);
      if (same === 4 && (fits[1] > most || fits[3] > most)) same = 2;
      if (same === 2 && fits[2] > most) same = 1;
      return same;
    });
  };
  const first = board.names();
  const results = [];
  for (const way of layouts(first.pic, first.place, first.home)) {
    const laid = board.lay(way);
    const make = () => cubeOf(way, board.names(), alike(), laid.corners());
    let made = make(), changed = 0;
    if (!made) {
      // Not a cube that turns can bring about: the nearest other ways are tried, one change, then two.
      const list = laid.changes(), start = laid.state();
      for (const c of list) {
        laid.apply(c);
        made = make();
        if (made) { changed = 1; break; }
        laid.back(start);
      }
      const few = list.slice(0, 40);
      for (let a = 0; !made && a < few.length; a++)
        for (let b = a + 1; !made && b < few.length; b++) {
          if (few[a].sets.some((x) => few[b].sets.some((y) => x[0] === y[0] && x[1] === y[1]))) continue;
          laid.apply(few[a]);
          laid.apply(few[b]);
          made = make();
          if (made) changed = 2; else laid.back(start);
        }
    }
    if (!made) continue;
    const picOn = new Array(6);
    way.faceOf.forEach((f, k) => { picOn[f] = k; });
    const where = [];
    for (let f = 0; f < 6; f++)
      for (let j = 0; j < 9; j++) {
        const k = picOn[f], a = at[k][turnCell(j, -way.rho[k])];
        where.push({ photo: (a.t / 9) | 0, cell: a.t % 9, turn: (a.q + way.rho[k]) & 3 });
      }
    results.push({
      energy: board.energy(),
      out: {
        ok: true,
        ms: made.cube.cubies.map((c) => c.m.slice()),
        faces: way.photo.map((p, f) => ({ photo: p, turn: way.turn[f] })),
        tiles: where,
        quads,
        same: picOn.map((k) => alike()[k]),
        sure: way.score,
        changed,
        given: picOn.map((k) => (k < board.R ? k : -1)),
        givenTurn: picOn.map((k) => way.rho[k]),
        found,
        refFound,
      },
    });
  }
  if (!results.length) return { ok: false, error: 'pieces' };
  // Of the ways that needed no change, the first whose fit is as good as the best; else the best fit.
  const clean = results.filter((r) => !r.out.changed);
  const pool = clean.length ? clean : results;
  const least = Math.min(...pool.map((r) => r.energy));
  return (clean.length ? pool.find((r) => r.energy <= least * 1.03 + 1e-9) : pool.find((r) => r.energy === least)).out;
}


// ---- the pictures themselves ----

export const PIC = 64; // points across one tile of a picture kept for showing

// Nine tiles (each PIC × PIC, three floats a point) set into one picture: { data (RGBA), width, height }.
export function setTiles(tiles) {
  const size = PIC * 3, data = new Uint8ClampedArray(size * size * 4);
  tiles.forEach((tile, j) => {
    const r0 = ((j / 3) | 0) * PIC, c0 = (j % 3) * PIC;
    for (let y = 0; y < PIC; y++)
      for (let x = 0; x < PIC; x++) {
        const from = (y * PIC + x) * 3, to = ((r0 + y) * size + c0 + x) * 4;
        data[to] = tile[from]; data[to + 1] = tile[from + 1]; data[to + 2] = tile[from + 2]; data[to + 3] = 255;
      }
  });
  return { data, width: size, height: size };
}

// One face cut out of its photo as it is seen there, for showing it on the cube before the cube is
// read: face is what findPictureFace or markedFace gives, or four corners (top left, top right,
// bottom right, bottom left). Without a photo: the grey of a face not there yet.
export function facePicture(image, face) {
  if (!image) {
    const size = PIC * 3, data = new Uint8ClampedArray(size * size * 4);
    for (let i = 0; i < data.length; i += 4) { data[i] = 126; data[i + 1] = 130; data[i + 2] = 138; data[i + 3] = 255; }
    return { data, width: size, height: size };
  }
  return setTiles(cutTiles(image, Array.isArray(face) ? markedFace(face) : face, PIC, 0.03));
}

// The six pictures of a cube that was read (read: what readPictureCube gave for these shots and
// refs), for showing it: per face (U R F D L B) one picture of 3 × 3 tiles without the gaps, as the
// face looks when solved. A face whose solved picture was given is taken from that picture, any
// other is put together from the tiles in the photos.
export function picturesFrom(shots, refs, read) {
  const cut = new Map();
  const tilesOf = (list, found, i) => {
    const key = (list === shots ? 's' : 'r') + i;
    if (!cut.has(key)) cut.set(key, cutTiles(list[i], found[i], PIC, 0.03));
    return cut.get(key);
  };
  const turned = (tile, q) => { let out = tile; for (let n = 0; n < (q & 3); n++) out = turnTile(out, PIC); return out; };
  return FACES.map((face, f) => {
    const tiles = new Array(9);
    if (read.given[f] >= 0) {
      const from = tilesOf(refs, read.refFound, read.given[f]), q = read.givenTurn[f];
      for (let j = 0; j < 9; j++) tiles[turnCell(j, q)] = turned(from[j], q);
    } else {
      for (let j = 0; j < 9; j++) {
        const w = read.tiles[f * 9 + j];
        tiles[j] = turned(tilesOf(shots, read.found, w.photo)[w.cell], w.turn);
      }
    }
    return setTiles(tiles);
  });
}

// Six pictures drawn here, for a picture cube nobody has photographed yet: a sun over the sea, hills
// by night, a boat, a tree, a house and a balloon. Per face (U R F D L B) { data (RGBA), width, height }.
export function demoPictures(size = PIC * 3) {
  const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * Math.max(0, Math.min(1, k)));
  const round = (u, v, x, y, r) => Math.hypot(u - x, v - y) < r;
  const box = (u, v, x0, x1, y0, y1) => u >= x0 && u < x1 && v >= y0 && v < y1;
  const scenes = [
    (u, v) => {
      if (v > 0.6) return Math.sin(v * 70 + u * 9) > 0.82 ? [120, 180, 215] : mix([45, 115, 175], [20, 60, 120], (v - 0.6) / 0.4);
      if (round(u, v, 0.68, 0.38, 0.16)) return [255, 240, 170];
      return mix([255, 195, 125], [248, 120, 90], v / 0.6);
    },
    (u, v) => {
      const h = Math.max(0.56 - Math.abs(u - 0.36) * 1.1, 0.42 - Math.abs(u - 0.78));
      if (v > 1 - h) return v < 1 - h + 0.07 ? [230, 235, 240] : [50, 92, 96];
      if (round(u, v, 0.25, 0.22, 0.1) && !round(u, v, 0.29, 0.19, 0.085)) return [242, 240, 215];
      return mix([28, 30, 80], [96, 64, 134], v);
    },
    (u, v) => {
      if (v >= 0.62 && v < 0.74 && Math.abs(u - 0.5) < 0.28 - (v - 0.62) * 0.8) return [150, 72, 42];
      if (box(u, v, 0.49, 0.51, 0.2, 0.62)) return [70, 50, 40];
      if (u >= 0.51 && v >= 0.22 && v < 0.58 && u < 0.51 + (v - 0.22) * 0.75) return [246, 245, 236];
      if (u < 0.49 && v >= 0.3 && v < 0.58 && u > 0.49 - (v - 0.3) * 0.6) return [228, 82, 70];
      if (v > 0.7) return Math.sin(v * 60 - u * 12) > 0.85 ? [110, 185, 200] : [40, 130, 160];
      return mix([150, 210, 240], [214, 236, 250], v / 0.7);
    },
    (u, v) => {
      for (const [x, y] of [[0.34, 0.3], [0.5, 0.26], [0.46, 0.42], [0.6, 0.46]]) if (round(u, v, x, y, 0.028)) return [220, 50, 50];
      if (round(u, v, 0.42, 0.36, 0.24)) return [40, 130, 60];
      if (round(u, v, 0.56, 0.44, 0.14)) return [62, 150, 72];
      if (box(u, v, 0.375, 0.465, 0.5, 0.82)) return [100, 65, 40];
      if (v > 0.8) return [122, 92, 60];
      return mix([204, 232, 164], [140, 200, 120], v / 0.8);
    },
    (u, v) => {
      if (box(u, v, 0.55, 0.64, 0.58, 0.78)) return [110, 70, 50];
      if (box(u, v, 0.32, 0.44, 0.53, 0.65)) return [120, 180, 222];
      if (box(u, v, 0.25, 0.72, 0.45, 0.78)) return [236, 216, 180];
      if (v >= 0.25 && v < 0.45 && Math.abs(u - 0.485) < (v - 0.25) * 1.4 + 0.02) return [182, 60, 50];
      if (box(u, v, 0.62, 0.67, 0.24, 0.4)) return [140, 82, 70];
      if (round(u, v, 0.85, 0.15, 0.07)) return [255, 200, 60];
      if (v > 0.78) return [110, 160, 90];
      return mix([255, 228, 172], [255, 206, 150], v / 0.78);
    },
    (u, v) => {
      if (round(u, v, 0.4, 0.36, 0.22)) return Math.floor((u - 0.18) / 0.0733) % 2 ? [250, 220, 80] : [240, 90, 60];
      if (box(u, v, 0.36, 0.44, 0.68, 0.75)) return [130, 90, 50];
      if (v >= 0.56 && v < 0.68 && (Math.abs(u - (0.3 + (v - 0.56) * 0.5)) < 0.006 || Math.abs(u - (0.5 - (v - 0.56) * 0.5)) < 0.006)) return [90, 70, 50];
      if (round(u, v, 0.75, 0.7, 0.08) || round(u, v, 0.83, 0.72, 0.06) || round(u, v, 0.68, 0.73, 0.055)) return [250, 250, 250];
      return mix([120, 170, 235], [222, 236, 250], v);
    },
  ];
  return scenes.map((scene) => {
    const data = new Uint8ClampedArray(size * size * 4);
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        // Four points a square, so the edges of the shapes are not jagged.
        const c = [0, 0, 0];
        for (const dy of [0.25, 0.75]) for (const dx of [0.25, 0.75]) scene((x + dx) / size, (y + dy) / size).forEach((val, i) => { c[i] += val / 4; });
        data.set([c[0], c[1], c[2], 255], (y * size + x) * 4);
      }
    return { data, width: size, height: size };
  });
}
