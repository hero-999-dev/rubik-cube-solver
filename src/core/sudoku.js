// A Sudoku cube: a 3x3 whose faces each carry the digits 1 to 9, all standing the same way on a
// face. Which digit is at home where differs from maker to maker, and so does the way the digits of
// a face stand, so nothing of that is taken for granted: the cube is read from six photos of it
// mixed, one per face, and its solved state is worked out from the photos alone.
//
//   1. the face is found in each photo and cut into nine tiles (core/picture.js); of a tile only
//      its ink is kept, set into a small grid (inkOf, glyphOf);
//   2. the 54 glyphs are put into classes of the same digit, compared in all four quarter turns, so
//      every tile also gets the way it is turned against the others of its class (classesOf). Nine
//      classes of six, or eight when 6 and 9 are the same glyph turned round (one class of twelve);
//   3. which way a class stands upright is read off digits drawn here (uprightOf). Where that is
//      not sure the next best ways are tried too, the likeliest first (combos);
//   4. which photo shows which face, and turned how, is not asked either: every way to lay the
//      photos on the cube is tried, and kept when the rigid pieces allow a solved state with nine
//      different digits on every face, all upright the same way (findCubes). A corner tile shows
//      which corner of its upright digit points at the cube's corner and an edge tile which side
//      lies on the cube's edge, so nearly every wrong laying falls out at once.
//
// The cube that comes out is a super cube (centres that show their turn) with the six faces as
// pictures put together from the tiles of the photos themselves.
//
// An image is { data (RGBA bytes), width, height }, as a canvas gives it.

import { Cube, FACES, NORMALS, faceCell, mul, IDENTITY } from './cube.js';
import { findPictureFace, markedFace, cutTiles, stickersNow, turnCell, turnTile, setTiles, PIC } from './picture.js';
import { reachable } from './reach.js';

// ---------------------------------------------------------------- digits drawn here

// The strokes of each digit as lines in a box: x 0..1 to the right, y 0..1 down.
const arc = (cx, cy, rx, ry, a0, a1, n = 28) => [...Array(n + 1)].map((_, i) => {
  const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
  return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
});
const bend = (p0, p1, p2, n = 20) => [...Array(n + 1)].map((_, i) => {
  const k = i / n, s = 1 - k;
  return [s * s * p0[0] + 2 * s * k * p1[0] + k * k * p2[0], s * s * p0[1] + 2 * s * k * p1[1] + k * k * p2[1]];
});
const SIX = [arc(0.5, 0.68, 0.42, 0.32, 0, 360, 40), bend([0.08, 0.68], [0.06, 0.15], [0.78, 0.02])];
const STROKES = {
  1: [[[0.22, 0.27], [0.55, 0], [0.55, 1]]],
  2: [[...arc(0.5, 0.28, 0.42, 0.28, 180, 395), [0.06, 1], [0.95, 1]]],
  3: [arc(0.45, 0.26, 0.42, 0.26, -160, 90), arc(0.45, 0.74, 0.45, 0.26, -90, 160)],
  4: [[[0.72, 1], [0.72, 0], [0.04, 0.68], [0.97, 0.68]]],
  5: [[[0.88, 0], [0.2, 0], [0.13, 0.46], ...arc(0.45, 0.68, 0.45, 0.32, -125, 150)]],
  6: SIX,
  7: [[[0.05, 0], [0.95, 0], [0.4, 1]]],
  8: [arc(0.5, 0.25, 0.36, 0.25, 0, 360, 40), arc(0.5, 0.73, 0.43, 0.27, 0, 360, 40)],
  9: SIX.map((line) => line.map(([x, y]) => [1 - x, 1 - y])), // a 6 turned half round, point for point
};
// Other common ways to draw a digit, for telling which way up a glyph of another typeface stands.
const OTHER = [
  { 1: [[[0.5, 0], [0.5, 1]]] },
  { 1: [[[0.2, 0.27], [0.55, 0], [0.55, 1]], [[0.15, 1], [0.95, 1]]] },
  { 4: [[[0.75, 1], [0.75, 0]], [[0.1, 0], [0.1, 0.6], [0.97, 0.6]]] },
  { 7: [[[0.05, 0], [0.95, 0], [0.4, 1]], [[0.3, 0.52], [0.85, 0.52]]] },
  { 9: [arc(0.5, 0.32, 0.42, 0.32, 0, 360, 40), [[0.92, 0.32], [0.92, 0.75], ...arc(0.5, 0.75, 0.42, 0.25, 0, 150)]], 6: [arc(0.5, 0.68, 0.42, 0.32, 0, 360, 40), [[0.08, 0.68], [0.08, 0.25], ...arc(0.5, 0.25, 0.42, 0.25, 180, 330)]] },
  { 3: [[[0.08, 0], [0.9, 0], [0.42, 0.42], ...arc(0.45, 0.7, 0.45, 0.3, -90, 160)]] },
];

// The ink of one tile with a digit drawn on it, 0 (paper) to 1 (ink), size × size. bar: a line under
// 6 and 9. weight: how thick the strokes are, wide: how wide the digit, both in widths of the tile.
function drawDigit(digit, { bar = false, weight = 0.085, wide = 0.38, size = PIC, lines = STROKES } = {}) {
  const marked = bar && (digit === 6 || digit === 9);
  // The digit's box stands in the middle, so that a 9 without a bar is a 6 turned about the tile's middle.
  const x0 = 0.5 - wide / 2, y0 = marked ? 0.15 : 0.19, h = marked ? 0.56 : 0.62;
  const segs = [];
  for (const line of lines[digit])
    for (let i = 0; i + 1 < line.length; i++)
      segs.push([x0 + line[i][0] * wide, y0 + line[i][1] * h, x0 + line[i + 1][0] * wide, y0 + line[i + 1][1] * h]);
  if (marked) segs.push([0.5 - wide * 0.45, 0.845, 0.5 + wide * 0.45, 0.845]);
  const out = new Float32Array(size * size), soft = 1.3 / size;
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const px = (x + 0.5) / size, py = (y + 0.5) / size;
      let best = 9;
      for (const [ax, ay, bx, by] of segs) {
        const dx = bx - ax, dy = by - ay, len = dx * dx + dy * dy;
        const k = len ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len)) : 0;
        const d = Math.hypot(px - ax - k * dx, py - ay - k * dy);
        if (d < best) best = d;
      }
      out[y * size + x] = Math.max(0, Math.min(1, (weight / 2 + soft / 2 - best) / soft));
    }
  return out;
}

// The digits of the cube the app draws while none has been read: six boxes of a filled Sudoku.
const LAYOUT = ['534672198', '678195342', '912348567', '859426713', '761853924', '423791856'];

// The six faces of that cube as pictures (U R F D L B), each { data (RGBA), width, height }: black
// digits on white, a line under 6 and 9, upright as each face is read.
export function sudokuPictures(layout = LAYOUT) {
  const inks = {};
  for (let d = 1; d <= 9; d++) inks[d] = drawDigit(d, { bar: true, weight: 0.1 });
  const size = PIC * 3;
  return layout.map((digits) => {
    const data = new Uint8ClampedArray(size * size * 4);
    for (let j = 0; j < 9; j++) {
      const ink = inks[+digits[j]], r0 = ((j / 3) | 0) * PIC, c0 = (j % 3) * PIC;
      for (let y = 0; y < PIC; y++)
        for (let x = 0; x < PIC; x++) {
          const k = ink[y * PIC + x], o = ((r0 + y) * size + c0 + x) * 4;
          data[o] = 244 - 220 * k; data[o + 1] = 244 - 220 * k; data[o + 2] = 240 - 212 * k; data[o + 3] = 255;
        }
    }
    return { data, width: size, height: size };
  });
}

// ---------------------------------------------------------------- a tile's glyph

export const CUT = 56; // points across a tile as it is cut from the photo
const GRID = 20;       // points across the grid a glyph is compared in
const SAME = 0.1;      // a glyph this near to itself turned half round is taken to look the same both ways

// The ink of a tile cut by cutTiles (size × size, three floats a point): 0 paper .. 1 ink. Paper is
// the colour most of the tile has, ink whatever is far from it, be it darker, lighter or coloured.
export function inkOf(tile, size = CUT) {
  const n = size * size, ink = new Float32Array(n), far = new Float32Array(n), one = new Float32Array(n);
  const paper = [0, 1, 2].map((ch) => {
    for (let i = 0; i < n; i++) one[i] = tile[i * 3 + ch];
    return Float32Array.from(one).sort()[n >> 1];
  });
  for (let i = 0; i < n; i++) far[i] = Math.hypot(tile[i * 3] - paper[0], tile[i * 3 + 1] - paper[1], tile[i * 3 + 2] - paper[2]);
  const top = Float32Array.from(far).sort()[Math.floor(n * 0.995)];
  if (top < 30) return ink; // nothing printed here
  // The cut reaches to the tile's own edge, so what lies round the tile (its border, the gap) is a
  // ring on the rim of the cut: what is far from paper and hangs on the rim is taken away, with the
  // soft fringe beside it (two points). A digit that touches the ring goes with it.
  const gone = new Uint8Array(n);
  const push = (x, y, least, list) => { if (x >= 0 && y >= 0 && x < size && y < size && !gone[y * size + x] && far[y * size + x] > least) { gone[y * size + x] = 1; list.push(x, y); } };
  const stack = [], all = [];
  for (let i = 0; i < size; i++) { push(i, 0, top / 2, stack); push(i, size - 1, top / 2, stack); push(0, i, top / 2, stack); push(size - 1, i, top / 2, stack); }
  while (stack.length) { const y = stack.pop(), x = stack.pop(); all.push(x, y); push(x + 1, y, top / 2, stack); push(x - 1, y, top / 2, stack); push(x, y + 1, top / 2, stack); push(x, y - 1, top / 2, stack); }
  let edge = all;
  const fringe = Math.max(8, top * 0.05);
  for (let step = 0; step < 2; step++) {
    const next = [];
    for (let i = 0; i < edge.length; i += 2) for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) push(edge[i] + dx, edge[i + 1] + dy, fringe, next);
    edge = next;
  }
  // The rim itself, where it is paper in the photo's gap, holds no digit either.
  for (let i = 0; i < size; i++) { gone[i] = 1; gone[(size - 1) * size + i] = 1; gone[i * size] = 1; gone[i * size + size - 1] = 1; }
  let kept = 0;
  for (let i = 0; i < n; i++) if (!gone[i]) one[kept++] = far[i];
  const most = one.subarray(0, kept).sort()[Math.floor(kept * 0.995)] || 0;
  if (most < 30) return ink;
  for (let i = 0; i < n; i++) if (!gone[i]) ink[i] = Math.min(1, far[i] / most);
  return ink;
}

const soften = (g) => {
  const out = new Float32Array(GRID * GRID);
  for (let y = 0; y < GRID; y++)
    for (let x = 0; x < GRID; x++) {
      let sum = 0, w = 0;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx, yy = y + dy;
          if (xx < 0 || yy < 0 || xx >= GRID || yy >= GRID) continue;
          const k = (dx ? 1 : 2) * (dy ? 1 : 2);
          sum += g[yy * GRID + xx] * k; w += k;
        }
      out[y * GRID + x] = sum / w;
    }
  return out;
};
const unit = (g) => {
  let len = 0;
  for (const v of g) len += v * v;
  len = Math.sqrt(len) || 1;
  return g.map((v) => v / len);
};

// The glyph of an ink in a GRID × GRID grid: the box of the ink set in the middle, as large as
// fits, its shape kept; made a little soft; its length set to 1. Null for a tile without ink.
export function glyphOf(ink, size = CUT) {
  let x0 = size, y0 = size, x1 = -1, y1 = -1, mass = 0;
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const v = ink[y * size + x];
      if (v > 0.35) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; mass += v; }
    }
  if (mass < size * size * 0.01) return null;
  const cx = (x0 + x1 + 1) / 2, cy = (y0 + y1 + 1) / 2, span = Math.max(x1 - x0 + 1, y1 - y0 + 1) / (GRID - 4);
  const raw = new Float32Array(GRID * GRID);
  for (let gy = 0; gy < GRID; gy++)
    for (let gx = 0; gx < GRID; gx++) {
      let sum = 0;
      for (const sy of [0.25, 0.75])
        for (const sx of [0.25, 0.75]) {
          const x = cx + (gx + sx - GRID / 2) * span - 0.5, y = cy + (gy + sy - GRID / 2) * span - 0.5;
          if (x < 0 || y < 0 || x > size - 1 || y > size - 1) continue;
          const xa = Math.floor(x), ya = Math.floor(y), xb = Math.min(size - 1, xa + 1), yb = Math.min(size - 1, ya + 1), fx = x - xa, fy = y - ya;
          sum += (ink[ya * size + xa] * (1 - fx) + ink[ya * size + xb] * fx) * (1 - fy) + (ink[yb * size + xa] * (1 - fx) + ink[yb * size + xb] * fx) * fy;
        }
      raw[gy * GRID + gx] = sum / 4;
    }
  return unit(soften(raw));
}

// The glyph of a digit shown on a tile (size × size, three floats a point, as cutTiles gives it):
// for digits of other typefaces handed to readSudokuCube, see its fonts.
export const glyphOfTile = (tile, size = CUT) => glyphOf(inkOf(tile, size), size);

// A grid turned clockwise by a quarter turn (as picture.js turnTile turns a tile), and all four.
const turnGrid = (g) => {
  const out = new Float32Array(GRID * GRID);
  for (let r = 0; r < GRID; r++) for (let c = 0; c < GRID; c++) out[r * GRID + c] = g[(GRID - 1 - c) * GRID + r];
  return out;
};
const fourTurns = (g) => { const out = [g]; for (let q = 1; q < 4; q++) out.push(turnGrid(out[q - 1])); return out; };
const dot = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };

// How far two glyphs are apart, 0 the same .. 1 nothing shared, and the quarter turns clockwise that
// set the second (given in its four turns) as the first lies: { d, q }.
function apart(a, turns) {
  let d = 2, q = 0;
  for (let x = 0; x < 4; x++) { const v = 1 - dot(a, turns[x]); if (v < d) { d = v; q = x; } }
  return { d, q };
}

// ---------------------------------------------------------------- classes of the same digit

// Tiles joined into classes, the nearest two classes first, two classes being as far apart as their
// tiles are on average. joins: how far apart the two were at each join; groupsAt(count): the classes
// when there were that many.
function joinUp(D) {
  const n = D.length;
  let groups = [...Array(n)].map((_, i) => [i]);
  const joins = [], history = [groups.map((g) => g.slice())];
  while (groups.length > 1) {
    let best = null;
    for (let a = 0; a < groups.length; a++)
      for (let b = a + 1; b < groups.length; b++) {
        let sum = 0;
        for (const i of groups[a]) for (const j of groups[b]) sum += D[i][j];
        const d = sum / (groups[a].length * groups[b].length);
        if (!best || d < best.d) best = { a, b, d };
      }
    joins.push(best.d);
    groups = groups.filter((_, i) => i !== best.a && i !== best.b).concat([groups[best.a].concat(groups[best.b])]);
    history.push(groups.map((g) => g.slice()));
  }
  return { joins, groupsAt: (count) => history[n - count] };
}

// The 54 glyphs ({ grid, turns }) in classes of the same digit: nine of six tiles, or seven of six
// and one of twelve (a 6 and a 9 that are the same glyph turned round). Per class { tiles, q (per
// tile the quarter turns clockwise that set it as the class's mean lies), mean, alike (the class of
// twelve), same (it looks the same turned half round) }. Null when the tiles do not fall into such
// classes.
function classesOf(glyphs) {
  const n = glyphs.length, D = [...Array(n)].map(() => new Float32Array(n));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) D[i][j] = D[j][i] = apart(glyphs[i].grid, glyphs[j].turns).d;
  const tree = joinUp(D);
  const sizes = (count) => tree.groupsAt(count).map((g) => g.length).sort((a, b) => a - b).join(',');
  const leap = (count) => tree.joins[n - count] - tree.joins[n - count - 1];
  const fits = [[9, '6,6,6,6,6,6,6,6,6'], [8, '6,6,6,6,6,6,6,12']].filter(([count, want]) => sizes(count) === want).map(([count]) => count);
  if (!fits.length) return null;
  const count = fits.length === 2 && leap(8) > leap(9) ? 8 : fits[0];
  return tree.groupsAt(count).map((tiles) => {
    // The tile nearest to all the others gives the first lie; the mean of all then gives the lie kept.
    let middle = tiles[0], least = Infinity;
    for (const i of tiles) { let sum = 0; for (const j of tiles) sum += D[i][j]; if (sum < least) { least = sum; middle = i; } }
    let mean = glyphs[middle].grid, q = [];
    for (let pass = 0; pass < 2; pass++) {
      q = tiles.map((i) => apart(mean, glyphs[i].turns).q);
      const sum = new Float32Array(GRID * GRID);
      tiles.forEach((i, k) => { const g = glyphs[i].turns[q[k]]; for (let x = 0; x < sum.length; x++) sum[x] += g[x]; });
      mean = unit(sum);
    }
    const turns = fourTurns(mean);
    return { tiles, q, mean, turns, alike: tiles.length === 12, same: tiles.length === 6 && 1 - dot(mean, turns[2]) < SAME };
  });
}

// ---------------------------------------------------------------- which way up

let drawn = null;
// The glyphs of the digits drawn here, each in its four turns: thin and bold, narrow and wide, with
// and without the line under 6 and 9, and a few other ways to draw a digit.
function ownFonts() {
  if (drawn) return drawn;
  drawn = [];
  const add = (digit, opts) => { const grid = glyphOf(drawDigit(digit, { size: CUT, ...opts }), CUT); if (grid) drawn.push({ digit, turns: fourTurns(grid) }); };
  for (const weight of [0.07, 0.13])
    for (const wide of [0.3, 0.4]) {
      for (let d = 1; d <= 9; d++) add(d, { weight, wide });
      for (const d of [6, 9]) add(d, { weight, wide, bar: true });
      for (const lines of OTHER) for (const d of Object.keys(lines)) add(+d, { weight, wide, lines });
    }
  return drawn;
}

// How unlike a digit a class's mean glyph is when the mean is taken to be an upright digit turned
// clockwise by 0, 1, 2 or 3 quarter turns: the smaller, the likelier.
function uprightOf(cls, fonts) {
  const cost = [2, 2, 2, 2];
  for (const font of fonts) for (let u = 0; u < 4; u++) cost[u] = Math.min(cost[u], 1 - dot(cls.mean, font.turns[u]));
  return cost;
}

// The ways to stand the classes upright, the likeliest first: per way { up (per class the quarter
// turns its mean is turned by), extra (how much worse than the best) }. A class that looks the same
// turned half round, and the class of 6 and 9, have two ways only (upright or lying). The class
// that is surest stays as it is in every way: turning all the classes together changes nothing.
//
// Only the ways the cube itself allows are given. On a solved face every corner of the face has one
// corner tile and every side one edge tile, so of the 24 corner tiles six show the top left corner
// of their upright digit at the cube's corner, six the top right and so on, and the same holds for
// the sides of the 24 edge tiles, however the cube is mixed. Nearly every wrong way to stand the
// classes breaks that count.
function combos(classes, fonts, most) {
  const alts = classes.map((cls) => {
    const cost = uprightOf(cls, fonts);
    const list = cls.alike || cls.same ? [0, 1].map((u) => ({ u, cost: Math.min(cost[u], cost[u + 2]) })) : cost.map((c, u) => ({ u, cost: c }));
    return list.sort((x, y) => x.cost - y.cost);
  });
  let sure = -1, margin = -1;
  for (const length of [4, 2]) {
    if (sure >= 0) break;
    alts.forEach((list, c) => { const m = list[1].cost - list[0].cost; if (list.length === length && m > margin) { margin = m; sure = c; } });
  }
  alts[sure] = [alts[sure][0]];
  // Per class how many of its corner tiles and of its edge tiles have which place when it stands as its mean does.
  const counts = classes.map((cls) => {
    const n = [[0, 0, 0, 0], [0, 0, 0, 0]];
    cls.tiles.forEach((t, k) => { const cell = t % 9; if (cell !== 4) n[cell % 2][(PLACE_OF_CELL[cell] + cls.q[k]) & 3]++; });
    return n;
  });
  const out = [], up = [], exact = [[0, 0, 0, 0], [0, 0, 0, 0]], loose = [[0, 0], [0, 0]];
  const fine = (last) => [0, 1].every((kind) => {
    const e = exact[kind], l = loose[kind];
    if (e[0] > 6 || e[1] > 6 || e[2] > 6 || e[3] > 6) return false;
    const even = e[0] + e[2] + l[0], odd = e[1] + e[3] + l[1];
    return last ? even === 12 && odd === 12 : even <= 12 && odd <= 12;
  });
  const walk = (c, extra) => {
    if (c === classes.length) { if (fine(true)) out.push({ up: up.slice(), extra }); return; }
    const two = classes[c].alike || classes[c].same;
    for (const alt of alts[c]) {
      for (let kind = 0; kind < 2; kind++) for (let b = 0; b < 4; b++) { if (two) loose[kind][(b - alt.u) & 1] += counts[c][kind][b]; else exact[kind][(b - alt.u) & 3] += counts[c][kind][b]; }
      up[c] = alt.u;
      if (fine(false)) walk(c + 1, extra + alt.cost - alts[c][0].cost);
      for (let kind = 0; kind < 2; kind++) for (let b = 0; b < 4; b++) { if (two) loose[kind][(b - alt.u) & 1] -= counts[c][kind][b]; else exact[kind][(b - alt.u) & 3] -= counts[c][kind][b]; }
    }
  };
  walk(0, 0);
  out.sort((x, y) => x.extra - y.extra);
  return { ways: out.slice(0, most), all: out.length };
}

// ---------------------------------------------------------------- the cube's faces (cube.js: faceCell)

const CELL_OF_SIDE = [1, 5, 7, 3];   // top, right, bottom, left
const CELL_OF_CORNER = [0, 2, 8, 6]; // top left, then clockwise
const PLACE_OF_CELL = [0, 0, 1, 3, 0, 1, 3, 2, 2]; // the corner or the side a cell is at
// The twelve edges [face, side, face, side] and the eight corners, three [face, corner] each, the
// same way round at every corner.
const GEO = (() => {
  const key = (f, j) => faceCell(FACES[f], (j / 3) | 0, j % 3, 3).join(',');
  const edges = new Map(), corners = new Map();
  const push = (map, k, v) => { if (!map.has(k)) map.set(k, []); map.get(k).push(v); };
  for (let f = 0; f < 6; f++) for (let a = 0; a < 4; a++) { push(edges, key(f, CELL_OF_SIDE[a]), { f, a }); push(corners, key(f, CELL_OF_CORNER[a]), { f, a }); }
  const edgeList = [...edges.values()].map(([x, y]) => [x.f, x.a, y.f, y.a]);
  const det = (a, b, c) => a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]);
  const cornerList = [];
  for (const three of corners.values()) {
    const n = three.map((x) => NORMALS[FACES[x.f]]);
    if (det(n[0], n[1], n[2]) < 0) three.push(three.splice(1, 1)[0]);
    cornerList.push(three.map((x) => [x.f, x.a]));
  }
  return { edgeList, cornerList };
})();

// A corner piece's three places as one number (0..63) that stays the same whichever of the three comes first.
const canon = (a, b, c) => Math.min(a * 16 + b * 4 + c, b * 16 + c * 4 + a, c * 16 + a * 4 + b);
// An edge piece's two places as one number (0..15) that stays the same whichever comes first.
const pair = (a, b) => Math.min(a * 4 + b, b * 4 + a);

const WORDS = 128;                // 4096 bits, one per rho
const ORDER = [2, 0, 1, 3, 4, 5]; // the faces in the order the photos are laid on them: the front first

let tablesMade = null;
// On a solved face whose digits stand turned by rho, a tile of place p lies at corner (side) p + rho.
// rho is one of four per face, 4096 in all (its number: two bits a face).
//   rhos[number]      { rho, corners (how many of the eight corners have which triple of places),
//                       edges (the same for the twelve edges and their pairs) }
//   setOf(kind, ids)                     the one record of a set of triples (kind 0) or pairs (kind 1)
//   atLeast(set, k)                      the rho that have k or more pieces of that set, a bit each
//   cornerAt[face][corner] { s, i }      the corner piece's slot there and which of its three it is
//   edgeAt[face][side] { s, flip }       the edge's slot there and whether it is its second face
//   stages[n] { corners, edges }         the slots whose faces all have a photo once n + 1 are laid
function tables() {
  if (tablesMade) return tablesMade;
  const rhos = [], sets = new Map();
  for (let code = 0; code < 4096; code++) {
    const rho = [0, 1, 2, 3, 4, 5].map((f) => (code >> (2 * f)) & 3), corners = new Uint8Array(64), edges = new Uint8Array(16);
    for (const three of GEO.cornerList) corners[canon(...three.map(([f, a]) => (a - rho[f]) & 3))]++;
    for (const [f, a, g, b] of GEO.edgeList) edges[pair((a - rho[f]) & 3, (b - rho[g]) & 3)]++;
    rhos.push({ rho, corners, edges });
  }
  const cornerAt = [...Array(6)].map(() => new Array(4)), edgeAt = [...Array(6)].map(() => new Array(4));
  GEO.cornerList.forEach((three, s) => three.forEach(([f, a], i) => { cornerAt[f][a] = { s, i }; }));
  GEO.edgeList.forEach(([f, a, g, b], s) => { edgeAt[f][a] = { s, flip: 0 }; edgeAt[g][b] = { s, flip: 1 }; });
  const stage = (faces) => Math.max(...faces.map((f) => ORDER.indexOf(f)));
  const stages = ORDER.map((_, n) => ({
    corners: GEO.cornerList.map((three, v) => v).filter((v) => stage(GEO.cornerList[v].map(([f]) => f)) === n),
    edges: GEO.edgeList.map((e, i) => i).filter((i) => stage([GEO.edgeList[i][0], GEO.edgeList[i][2]]) === n),
  }));
  const setOf = (kind, ids) => {
    const key = kind + ':' + ids.join(',');
    if (!sets.has(key)) sets.set(key, { sid: sets.size, kind, ids, masks: [] });
    return sets.get(key);
  };
  const atLeast = (set, k) => {
    if (set.masks[k]) return set.masks[k];
    const out = new Uint32Array(WORDS);
    rhos.forEach((one, code) => {
      const have = set.kind ? one.edges : one.corners;
      let n = 0;
      for (const id of set.ids) n += have[id];
      if (n >= k) out[code >> 5] |= 1 << (code & 31);
    });
    return (set.masks[k] = out);
  };
  return (tablesMade = { rhos, setOf, atLeast, cornerAt, edgeAt, stages });
}

let quarters = null;
// Per face the turn of its middle piece after 0..3 quarter turns of that face.
const quartersOf = () => (quarters ||= FACES.map((f) => {
  const c = new Cube(3);
  c.apply(f);
  const one = c.cubies.find((x) => x.stickers.length === 1 && x.stickers[0].face === f).m;
  return [IDENTITY, one, mul(one, one), mul(one, mul(one, one))];
}));
const oddOrder = (list) => {
  let odd = false;
  const seen = list.map(() => false);
  for (let i = 0; i < list.length; i++) {
    if (seen[i]) continue;
    let n = 0;
    for (let j = i; !seen[j]; j = list[j]) { seen[j] = true; n++; }
    if (n % 2 === 0) odd = !odd;
  }
  return odd;
};

// The cube an answer of searchCubes stands for, or null when no turns bring it about.
function cubeOf(ans) {
  const cube = new Cube(3, 'super');
  try { cube.setHomes(ans.homes.map((h, i) => FACES[h === null ? (i / 9) | 0 : h])); } catch { return null; }
  if (!reachable(cube)) return null;
  // The middles' quarter turns are odd in number exactly when the corners are swapped an odd number of times.
  if ((ans.twists.reduce((a, b) => a + b, 0) % 2 === 1) !== oddOrder(ans.cornerTo)) return null;
  const turns = quartersOf();
  for (const c of cube.cubies) {
    if (c.stickers.length !== 1) continue;
    const f = FACES.indexOf(c.stickers[0].face);
    c.m = turns[f][ans.twists[f]].slice();
  }
  return cube;
}

// seen[photo·9 + cell]: the ways a tile may be read, [{ digit (0..8), turn (quarter turns clockwise
// its upright digit is turned by in the photo) }]; where there are two, they are half a turn apart.
// Every way to lay the six photos on the cube is tried (the first photo is the front as it is; the
// others any face, turned any way). Returns { found: per laying that gives a cube turns can bring
// about one { photo, turn (per face the photo and its quarter turns clockwise), rho, homes, twists,
// cornerTo, cube }, late (the time ran out) }. most: stop when that many layings are found.
//
// The photos are laid face by face. With every photo more pieces are whole (all their faces laid).
// A whole piece has a set of triples (pairs) of places it may have, and a wider set that is sure
// whichever way its tiles are read (two ways are half a turn apart). A rho stays open only while
// it has as many pieces of each such set as the laying has by now: the rho still open are kept as
// a set of bits and narrowed piece by piece, so a laying that fits no rho is dropped long before
// it is complete. What is left at the end is counted piece for piece (fits) and then set out with
// the digits (pieces, put).
//
// The search is handed out in 20 parts: every next() does one and gives how far it is (0..1), the
// last gives the answer as its value.
export function* searchCubes(seen, { most = 2, until = Infinity } = {}) {
  const T = tables();
  const ways = seen.map((list, t) => list.map((w) => ({ digit: w.digit, turn: w.turn & 3, place: ((t % 9 === 4 ? 0 : PLACE_OF_CELL[t % 9]) - w.turn) & 3 })));
  const found = [], photo = [0, 0, 0, 0, 0, 0], turn = [0, 0, 0, 0, 0, 0];
  const open = ORDER.map(() => new Uint32Array(WORDS));
  open[0].fill(0xffffffff);
  let done = false, late = false;

  // Per tile the places it may have, a bit each; per three (two) such the piece's own set and the
  // wider one (null when they are the same), looked up when first asked for.
  const places = ways.map((list) => list.reduce((bits, w) => bits | (1 << w.place), 0));
  const among = (bits) => [0, 1, 2, 3].filter((p) => bits & (1 << p));
  const widen = (bits) => (bits | (bits << 2) | (bits >> 2)) & 15;
  const sorted = (ids) => [...new Set(ids)].sort((x, y) => x - y);
  const cornerIds = (x, y, z) => sorted(among(x).flatMap((p) => among(y).flatMap((q) => among(z).map((r) => canon(p, q, r)))));
  const edgeIds = (x, y) => sorted(among(x).flatMap((p) => among(y).map((q) => pair(p, q))));
  const both = (own, wide) => ({ own, wide: wide === own ? null : wide });
  const cornerSets = new Array(4096), edgeSets = new Array(256);
  const cornerSet = (x, y, z) => (cornerSets[(x << 8) | (y << 4) | z] ||= both(T.setOf(0, cornerIds(x, y, z)), T.setOf(0, cornerIds(widen(x), widen(y), widen(z)))));
  const edgeSet = (x, y) => (edgeSets[(x << 4) | y] ||= both(T.setOf(1, edgeIds(x, y)), T.setOf(1, edgeIds(widen(x), widen(y)))));

  // How many pieces of each set the laying has so far, and per stage the sets it added.
  const have = new Uint8Array(1024), added = ORDER.map(() => new Uint16Array(32)), addedN = new Uint8Array(6);
  let from = null;
  // One piece more of this set: the rho left when they must have that many.
  const cut = (n, set) => {
    const k = ++have[set.sid];
    added[n][addedN[n]++] = set.sid;
    const mask = set.masks[k] || T.atLeast(set, k), now = open[n];
    let any = 0;
    for (let i = 0; i < WORDS; i++) any |= now[i] = from[i] & mask[i];
    from = now;
    return any !== 0;
  };
  // The rho open once the photo of stage n is laid: those open before that fit every piece now whole.
  const narrow = (n) => {
    for (let m = 5; m >= n; m--) {
      for (let i = 0; i < addedN[m]; i++) have[added[m][i]]--;
      addedN[m] = 0;
    }
    from = open[n - 1];
    for (const v of T.stages[n].corners) {
      const three = GEO.cornerList[v];
      const set = cornerSet(
        places[photo[three[0][0]] * 9 + CELL_OF_CORNER[(three[0][1] - turn[three[0][0]]) & 3]],
        places[photo[three[1][0]] * 9 + CELL_OF_CORNER[(three[1][1] - turn[three[1][0]]) & 3]],
        places[photo[three[2][0]] * 9 + CELL_OF_CORNER[(three[2][1] - turn[three[2][0]]) & 3]]);
      if (!cut(n, set.own) || (set.wide && !cut(n, set.wide))) return false;
    }
    for (const e of T.stages[n].edges) {
      const [f, a, g, b] = GEO.edgeList[e];
      const set = edgeSet(places[photo[f] * 9 + CELL_OF_SIDE[(a - turn[f]) & 3]], places[photo[g] * 9 + CELL_OF_SIDE[(b - turn[g]) & 3]]);
      if (!cut(n, set.own) || (set.wide && !cut(n, set.wide))) return false;
    }
    return true;
  };

  // The pieces of a complete laying: per corner its three tiles, per edge its two, and the triples
  // (pairs) of places they have: those read one way as a list, the others each with all it may have.
  const cornerTiles = new Uint8Array(24), edgeTiles = new Uint8Array(24);
  const sure = [[], []], loose = [[], []], left = [new Uint8Array(64), new Uint8Array(16)];
  const gather = () => {
    for (const kind of [0, 1]) { sure[kind].length = 0; loose[kind].length = 0; }
    GEO.cornerList.forEach((three, v) => {
      three.forEach(([f, a], i) => { cornerTiles[v * 3 + i] = photo[f] * 9 + CELL_OF_CORNER[(a - turn[f]) & 3]; });
      const x = ways[cornerTiles[v * 3]], y = ways[cornerTiles[v * 3 + 1]], z = ways[cornerTiles[v * 3 + 2]];
      if (x.length === 1 && y.length === 1 && z.length === 1) sure[0].push(canon(x[0].place, y[0].place, z[0].place));
      else { const ids = []; for (const p of x) for (const q of y) for (const r of z) { const id = canon(p.place, q.place, r.place); if (!ids.includes(id)) ids.push(id); } loose[0].push(ids); }
    });
    GEO.edgeList.forEach(([f, a, g, b], e) => {
      edgeTiles[e * 2] = photo[f] * 9 + CELL_OF_SIDE[(a - turn[f]) & 3];
      edgeTiles[e * 2 + 1] = photo[g] * 9 + CELL_OF_SIDE[(b - turn[g]) & 3];
      const x = ways[edgeTiles[e * 2]], y = ways[edgeTiles[e * 2 + 1]];
      if (x.length === 1 && y.length === 1) sure[1].push(pair(x[0].place, y[0].place));
      else { const ids = []; for (const p of x) for (const q of y) { const id = pair(p.place, q.place); if (!ids.includes(id)) ids.push(id); } loose[1].push(ids); }
    });
  };
  const share = (kind, n) => {
    if (n === loose[kind].length) return true;
    for (const id of loose[kind][n]) if (left[kind][id]) { left[kind][id]--; const fine = share(kind, n + 1); left[kind][id]++; if (fine) return true; }
    return false;
  };
  // Whether the pieces of the laying are, counted by their places, the pieces this rho has.
  const fits = (one) => {
    for (const kind of [0, 1]) {
      left[kind].set(kind ? one.edges : one.corners);
      for (const id of sure[kind]) if (left[kind][id]-- === 0) return false;
      if (!share(kind, 0)) return false;
    }
    return true;
  };

  // The laying set out for this rho: a home for every piece, so that no face has a digit twice.
  // Piece 0..7 a corner, 8..19 an edge. First the middles, then per piece the slots its places allow
  // (cand), then the pieces with the fewest slots first.
  const mask = new Int32Array(6), mid = new Array(6), homes = new Array(54).fill(null), cornerTo = new Array(8);
  const cand = new Uint8Array(20 * 24), count = new Uint8Array(20), order = new Uint8Array(20), taken = [new Uint8Array(8), new Uint8Array(12)];
  let rho = null;
  // The way a tile is read when it lies at corner (side) a of face h, or null.
  const fit = (t, h, a) => {
    const p = (a - rho[h]) & 3;
    for (const w of ways[t]) if (w.place === p) return mask[h] & (1 << w.digit) ? null : w;
    return null;
  };
  const put = (n) => {
    if (done) return;
    if (n === 20) {
      const ans = { photo: photo.slice(), turn: turn.slice(), rho: rho.slice(), homes: homes.slice(), cornerTo: cornerTo.slice(), twists: mid.map((w, h) => (w.turn + turn[h] - rho[h]) & 3) };
      const cube = cubeOf(ans);
      if (cube) { found.push({ ...ans, cube }); done = true; }
      return;
    }
    const k = order[n];
    for (let c = 0; c < count[k]; c++) {
      const code = cand[k * 24 + c];
      if (k < 8) {
        const s = (code / 3) | 0, r = code % 3;
        if (taken[0][s]) continue;
        const [h0, a0] = GEO.cornerList[s][r], [h1, a1] = GEO.cornerList[s][(r + 1) % 3], [h2, a2] = GEO.cornerList[s][(r + 2) % 3];
        const w0 = fit(cornerTiles[k * 3], h0, a0), w1 = w0 && fit(cornerTiles[k * 3 + 1], h1, a1), w2 = w1 && fit(cornerTiles[k * 3 + 2], h2, a2);
        if (!w2) continue;
        const three = GEO.cornerList[k];
        taken[0][s] = 1; cornerTo[k] = s;
        mask[h0] |= 1 << w0.digit; mask[h1] |= 1 << w1.digit; mask[h2] |= 1 << w2.digit;
        homes[three[0][0] * 9 + CELL_OF_CORNER[three[0][1]]] = h0; homes[three[1][0] * 9 + CELL_OF_CORNER[three[1][1]]] = h1; homes[three[2][0] * 9 + CELL_OF_CORNER[three[2][1]]] = h2;
        put(n + 1);
        taken[0][s] = 0;
        mask[h0] &= ~(1 << w0.digit); mask[h1] &= ~(1 << w1.digit); mask[h2] &= ~(1 << w2.digit);
      } else {
        const e = k - 8, s = code >> 1, flip = code & 1;
        if (taken[1][s]) continue;
        const [f2, a2, g2, b2] = GEO.edgeList[s];
        const h0 = flip ? g2 : f2, s0 = flip ? b2 : a2, h1 = flip ? f2 : g2, s1 = flip ? a2 : b2;
        const w0 = fit(edgeTiles[e * 2], h0, s0), w1 = w0 && fit(edgeTiles[e * 2 + 1], h1, s1);
        if (!w1) continue;
        const [f, a, g, b] = GEO.edgeList[e];
        taken[1][s] = 1;
        mask[h0] |= 1 << w0.digit; mask[h1] |= 1 << w1.digit;
        homes[f * 9 + CELL_OF_SIDE[a]] = h0; homes[g * 9 + CELL_OF_SIDE[b]] = h1;
        put(n + 1);
        taken[1][s] = 0;
        mask[h0] &= ~(1 << w0.digit); mask[h1] &= ~(1 << w1.digit);
      }
      if (done) return;
    }
  };
  const pieces = () => {
    for (let v = 0; v < 8; v++) {
      let n = 0;
      for (const w of ways[cornerTiles[v * 3]])
        for (let h = 0; h < 6; h++) {
          if (mask[h] & (1 << w.digit)) continue;
          const at = T.cornerAt[h][(w.place + rho[h]) & 3], [h1, a1] = GEO.cornerList[at.s][(at.i + 1) % 3], [h2, a2] = GEO.cornerList[at.s][(at.i + 2) % 3];
          if (fit(cornerTiles[v * 3 + 1], h1, a1) && fit(cornerTiles[v * 3 + 2], h2, a2)) cand[v * 24 + n++] = at.s * 3 + at.i;
        }
      if (!n) return;
      count[v] = n;
    }
    for (let e = 0; e < 12; e++) {
      let n = 0;
      for (const w of ways[edgeTiles[e * 2]])
        for (let h = 0; h < 6; h++) {
          if (mask[h] & (1 << w.digit)) continue;
          const at = T.edgeAt[h][(w.place + rho[h]) & 3], [f2, a2, g2, b2] = GEO.edgeList[at.s];
          if (fit(edgeTiles[e * 2 + 1], at.flip ? f2 : g2, at.flip ? a2 : b2)) cand[(8 + e) * 24 + n++] = at.s * 2 + at.flip;
        }
      if (!n) return;
      count[8 + e] = n;
    }
    for (let k = 0; k < 20; k++) { let i = k; for (; i > 0 && count[order[i - 1]] > count[k]; i--) order[i] = order[i - 1]; order[i] = k; }
    put(0);
  };
  const middles = (h) => {
    if (done) return;
    if (h === 6) { pieces(); return; }
    let had = 0;
    for (const w of ways[photo[h] * 9 + 4]) {
      if (had & (1 << w.digit)) continue; // a middle that looks the same turned half round is taken one way
      had |= 1 << w.digit;
      mid[h] = w;
      mask[h] = 1 << w.digit;
      middles(h + 1);
    }
  };

  // A complete laying: every rho still open is tried until one gives a cube.
  const whole = () => {
    gather();
    done = false;
    const now = open[5];
    for (let i = 0; i < WORDS && !done; i++)
      for (let bits = now[i]; bits && !done; ) {
        const b = 31 - Math.clz32(bits);
        bits = (bits & ~(1 << b)) >>> 0;
        const one = T.rhos[i * 32 + b];
        if (fits(one)) { rho = one.rho; middles(0); }
      }
  };
  const lay = (n, used) => {
    const f = ORDER[n];
    for (let p = 1; p < 6; p++) {
      if (used & (1 << p)) continue;
      photo[f] = p;
      for (let q = 0; q < 4; q++) {
        turn[f] = q;
        if (!narrow(n)) continue;
        if (n === 5) whole(); else lay(n + 1, used | (1 << p));
        if (found.length >= most || late) return;
      }
    }
    if (n === 3 && Date.now() > until) late = true;
  };
  let part = 0;
  for (let p = 1; p < 6; p++)
    for (let q = 0; q < 4; q++) {
      photo[ORDER[1]] = p;
      turn[ORDER[1]] = q;
      if (narrow(1)) lay(2, 1 << p);
      if (found.length >= most || late) return { found, late };
      yield ++part / 20;
    }
  return { found, late };
}

// The same in one go.
export function findCubes(seen, opts) {
  const run = searchCubes(seen, opts);
  for (;;) { const step = run.next(); if (step.done) return step.value; }
}

// ---------------------------------------------------------------- the whole reading

// The six faces of the cube that was read as pictures (U R F D L B), each as the face looks when
// solved, put together from the tiles of the photos.
function picturesOf(shots, faces, ans) {
  const now = stickersNow(ans.cube), tiles = [...Array(6)].map(() => new Array(9)), cut = new Map();
  for (let f = 0; f < 6; f++) {
    const p = ans.photo[f];
    if (!cut.has(p)) cut.set(p, cutTiles(shots[p], faces[p], PIC, 0.03));
    for (let j = 0; j < 9; j++) {
      const s = now[f * 9 + j];
      // The photo turned clockwise by turn[f] is the face; the sticker lies turned by s.turn against its home.
      let tile = cut.get(p)[turnCell(j, (4 - ans.turn[f]) & 3)];
      for (let k = (ans.turn[f] - s.turn) & 3; k > 0; k--) tile = turnTile(tile, PIC);
      tiles[FACES.indexOf(s.face)][s.cell] = tile;
    }
  }
  return tiles.map((nine) => setTiles(nine));
}

// A Sudoku cube read from six photos of it mixed, one per face, in any order and turned any way.
// The reading is handed out in parts (sudokuReading): every next() does one and gives { step:
// 'faces' | 'search', part (0..1 of that step) }, the last gives the answer as its value;
// readSudokuCube does it in one go.
// marked: per photo nothing, the four corners of the face set by hand (top left, top right, bottom
// right, bottom left, in the photo's points) or a face as it was found before.
// fonts: more digits to tell the upright way by, [{ digit, grid (glyphOfTile of the digit drawn
// upright) }]. budget: the milliseconds the search may take. tries: how many ways to stand the
// classes upright are tried at most.
// Returns { ok: true, ms (per piece of a super Cube its turn), pictures (the six solved faces, see
// picturesOf), found (the face in each photo), photo, turn (per face its photo and that photo's
// quarter turns), rho (per face the quarter turns its digits stand turned by when solved), alike (6
// and 9 are the same glyph), same (classes that look the same turned half round), tried (ways to
// stand the classes that were tried), stands (ways the cube allows) }
// or { ok: false, error, found } with error
//   'count'   not six photos,
//   'face'    no face found in the photos listed in photos,
//   'digits'  the tiles do not fall into nine digits, six of each (blank: tiles without a digit),
//   'several' the photos fit more than one cube (a cube that is nearly solved),
//   'time'    the search ran out of time,
//   'none'    no cube fits.
export function* sudokuReading(shots, marked = [], { fonts = [], budget = 30000, tries = 32 } = {}) {
  if (shots.length !== 6) return { ok: false, error: 'count' };
  const found = [];
  for (let i = 0; i < 6; i++) {
    const m = marked[i];
    found.push(m ? (Array.isArray(m) ? markedFace(m) : m) : findPictureFace(shots[i]));
    yield { step: 'faces', part: (i + 1) / 6 };
  }
  const lost = found.map((face, i) => (face ? -1 : i)).filter((i) => i >= 0);
  if (lost.length) return { ok: false, error: 'face', photos: lost, found };
  const glyphs = [], blank = [];
  shots.forEach((image, p) => cutTiles(image, found[p], CUT, 0).forEach((tile, j) => {
    const grid = glyphOfTile(tile);
    if (!grid) blank.push(p * 9 + j);
    glyphs.push(grid ? { grid, turns: fourTurns(grid) } : null);
  }));
  if (blank.length) return { ok: false, error: 'digits', blank, found };
  const classes = classesOf(glyphs);
  if (!classes) return { ok: false, error: 'digits', blank, found };
  const all = [...ownFonts(), ...fonts.filter((f) => f && f.grid).map((f) => ({ digit: f.digit, turns: fourTurns(f.grid) }))];
  const until = Date.now() + budget, stands = combos(classes, all, tries);
  let tried = 0, late = false;
  for (const { up } of stands.ways) {
    // A tile is its class's mean turned back by q, and the mean an upright digit turned by up.
    const seen = new Array(54);
    classes.forEach((cls, c) => cls.tiles.forEach((t, k) => {
      const turn = (up[c] - cls.q[k]) & 3;
      seen[t] = cls.alike ? [{ digit: c, turn }, { digit: 8, turn: (turn + 2) & 3 }] : cls.same ? [{ digit: c, turn }, { digit: c, turn: (turn + 2) & 3 }] : [{ digit: c, turn }];
    }));
    tried++;
    const run = searchCubes(seen, { most: 2, until });
    let step = run.next();
    for (; !step.done; step = run.next()) yield { step: 'search', part: step.value, tried };
    const r = step.value;
    const info = { found, alike: classes.some((cls) => cls.alike), same: classes.filter((cls) => cls.same).length, tried, stands: stands.all };
    if (r.found.length > 1) return { ok: false, error: 'several', ...info };
    if (r.found.length === 1 && !r.late) {
      const ans = r.found[0];
      return { ok: true, ms: ans.cube.cubies.map((c) => c.m.slice()), pictures: picturesOf(shots, found, ans), photo: ans.photo, turn: ans.turn, rho: ans.rho, ...info };
    }
    if (r.late) { late = true; break; }
  }
  return { ok: false, error: late ? 'time' : 'none', found, tried, stands: stands.all };
}

export function readSudokuCube(shots, marked, opts) {
  const run = sudokuReading(shots, marked, opts);
  for (;;) { const step = run.next(); if (step.done) return step.value; }
}
