// Drawn Sudoku cubes for the tests: digits in typefaces of their own (none of them the one
// core/sudoku.js draws its digits in), laid on the six faces, and the truth about every tile of a
// photo, to judge a reading by.

import { Cube, FACES } from '../src/core/cube.js';
import { stickersNow, turnCell } from '../src/core/picture.js';
import { rng } from './picture-shots.js';

const RASTER = 96; // points across one drawn tile

// A digit of seven bars, as on a clock: 1, 2, 5 and 8 look the same turned half round, 6 is a 9.
const BARS = { a: [[0, 0], [1, 0]], b: [[1, 0], [1, 0.5]], c: [[1, 0.5], [1, 1]], d: [[0, 1], [1, 1]], e: [[0, 0.5], [0, 1]], f: [[0, 0], [0, 0.5]], g: [[0, 0.5], [1, 0.5]] };
const LIT = { 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
// A digit of straight strokes, leaning to the right.
const SIX = [[0.85, 0.05], [0.45, 0], [0.12, 0.3], [0.08, 0.7], [0.3, 1], [0.7, 1], [0.92, 0.8], [0.9, 0.55], [0.6, 0.42], [0.12, 0.55]];
const STRAIGHT = {
  1: [[[0.3, 0.2], [0.6, 0], [0.6, 1]]],
  2: [[[0.05, 0.2], [0.3, 0], [0.75, 0], [0.95, 0.2], [0.95, 0.4], [0.05, 1], [0.95, 1]]],
  3: [[[0.05, 0.1], [0.5, 0], [0.9, 0.15], [0.9, 0.38], [0.45, 0.5], [0.92, 0.62], [0.92, 0.88], [0.5, 1], [0.05, 0.9]]],
  4: [[[0.65, 1], [0.65, 0], [0.05, 0.7], [0.95, 0.7]]],
  5: [[[0.9, 0], [0.15, 0], [0.1, 0.45], [0.55, 0.38], [0.92, 0.55], [0.92, 0.85], [0.55, 1], [0.08, 0.9]]],
  6: [SIX],
  7: [[[0.05, 0], [0.95, 0], [0.45, 1]]],
  8: [[[0.5, 0], [0.15, 0.12], [0.15, 0.38], [0.5, 0.48], [0.88, 0.62], [0.88, 0.88], [0.5, 1], [0.12, 0.88], [0.12, 0.62], [0.5, 0.48], [0.85, 0.38], [0.85, 0.12], [0.5, 0]]],
  9: [SIX.map(([x, y]) => [1 - x, 1 - y])],
};
// name → { lines (digit → strokes in a box, x to the right, y down), lean, weight, wide, half (the
// digits that look the same turned half round) }
export const FONTS = {
  bars: { lines: (d) => [...LIT[d]].map((k) => BARS[k]), lean: 0, weight: 0.1, wide: 0.3, half: [1, 2, 5, 8] },
  leaning: { lines: (d) => STRAIGHT[d], lean: 0.16, weight: 0.11, wide: 0.36, half: [8] },
};

// The ink of a digit on its tile, 0..1. bar: a line under 6 and 9.
function inkOf(digit, font, bar) {
  const marked = bar && (digit === 6 || digit === 9);
  const x0 = 0.5 - font.wide / 2, y0 = marked ? 0.15 : 0.19, h = marked ? 0.56 : 0.62;
  const at = ([x, y]) => [x0 + (x + (0.5 - y) * font.lean) * font.wide, y0 + y * h];
  const segs = [];
  for (const line of font.lines(digit)) for (let i = 0; i + 1 < line.length; i++) segs.push([...at(line[i]), ...at(line[i + 1])]);
  if (marked) segs.push([0.5 - font.wide * 0.45, 0.845, 0.5 + font.wide * 0.45, 0.845]);
  const out = new Float32Array(RASTER * RASTER), soft = 1.3 / RASTER;
  for (let y = 0; y < RASTER; y++)
    for (let x = 0; x < RASTER; x++) {
      const px = (x + 0.5) / RASTER, py = (y + 0.5) / RASTER;
      let best = 9;
      for (const [ax, ay, bx, by] of segs) {
        const dx = bx - ax, dy = by - ay, len = dx * dx + dy * dy;
        const k = len ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len)) : 0;
        best = Math.min(best, Math.hypot(px - ax - k * dx, py - ay - k * dy));
      }
      out[y * RASTER + x] = Math.max(0, Math.min(1, (font.weight / 2 + soft / 2 - best) / soft));
    }
  return out;
}

// Six faces, each 1..9 once in a chance order: layout[face][cell] = digit.
export function layoutOf(seed) {
  const rand = rng(seed);
  return [...Array(6)].map(() => {
    const d = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    for (let i = 8; i > 0; i--) { const n = Math.floor(rand() * (i + 1)); [d[i], d[n]] = [d[n], d[i]]; }
    return d;
  });
}

export const PAPERS = [[240, 240, 238], [240, 150, 140], [150, 215, 150], [245, 230, 120], [245, 180, 110], [150, 180, 240]];

// The six faces as pictures for picture-shots.js: (u, v) → [r, g, b], each sticker with a thin dark
// rim. paper: per face the colour of its stickers (default all white), ink: the colour of the digits.
export function digitFaces(layout, font, { bar = false, paper = null, ink = [22, 22, 26] } = {}) {
  const inks = {};
  for (let d = 1; d <= 9; d++) inks[d] = inkOf(d, font, bar);
  return layout.map((digits, f) => {
    const white = paper ? paper[f] : PAPERS[0];
    return (u, v) => {
      const col = Math.min(2, Math.max(0, Math.floor(u * 3))), row = Math.min(2, Math.max(0, Math.floor(v * 3)));
      const a = u * 3 - col, b = v * 3 - row;
      if (a < 0.055 || b < 0.055 || a > 0.945 || b > 0.945) return [38, 38, 42];
      const g = inks[digits[row * 3 + col]];
      const x = Math.max(0, Math.min(RASTER - 1.001, a * RASTER - 0.5)), y = Math.max(0, Math.min(RASTER - 1.001, b * RASTER - 0.5));
      const xa = Math.floor(x), ya = Math.floor(y), fx = x - xa, fy = y - ya;
      const k = (g[ya * RASTER + xa] * (1 - fx) + g[ya * RASTER + xa + 1] * fx) * (1 - fy) + (g[(ya + 1) * RASTER + xa] * (1 - fx) + g[(ya + 1) * RASTER + xa + 1] * fx) * fy;
      return white.map((c, i) => c * (1 - k) + ink[i] * k);
    };
  });
}

// For each of the 54 tiles in the photos of shootCube (photo·9 + cell): { digit, turn (the quarter
// turns clockwise its upright digit is turned by in the photo) }.
export function truthOf(cube, order, turns, layout) {
  const now = stickersNow(cube), out = [];
  for (let p = 0; p < 6; p++)
    for (let c = 0; c < 9; c++) {
      const s = now[order[p] * 9 + turnCell(c, turns[p])];
      out.push({ digit: layout[FACES.indexOf(s.face)][s.cell], turn: (s.turn - turns[p]) & 3 });
    }
  return out;
}

// Per home face of the cube that was read its nine tiles as they lie when it is solved: [{ digit,
// way (the quarter turns clockwise the digit stands turned by on its face) }].
export function solvedFaces(r, truth) {
  const cube = new Cube(3, 'super');
  cube.cubies.forEach((c, i) => { c.m = r.ms[i].slice(); });
  const now = stickersNow(cube), faces = [...Array(6)].map(() => new Array(9));
  for (let f = 0; f < 6; f++)
    for (let j = 0; j < 9; j++) {
      const s = now[f * 9 + j], t = truth[r.photo[f] * 9 + turnCell(j, (4 - r.turn[f]) & 3)];
      faces[FACES.indexOf(s.face)][s.cell] = { digit: t.digit, way: (t.turn + r.turn[f] - s.turn) & 3 };
    }
  return faces;
}

// Whether that is a solved Sudoku cube to the eye: on every face nine different digits, all standing
// the same way. half: the digits that look the same turned half round. alike: a 9 is a 6 turned
// half round, so a face may as well show two of either, one of them upside down.
export function solvedToTheEye(faces, { half = [], alike = false } = {}) {
  return faces.every((tiles) => [0, 1, 2, 3].some((w) => {
    const had = new Set();
    for (const t of tiles) {
      let digit = t.digit, way = (t.way - w) & 3;
      if (alike && digit === 9) { digit = 6; way = (way + 2) & 3; }
      if (half.includes(digit)) way &= 1;
      if (alike && digit === 6) { if (way & 1) return false; digit = way ? 9 : 6; } else if (way) return false;
      if (had.has(digit)) return false;
      had.add(digit);
    }
    return had.size === 9;
  }));
}
