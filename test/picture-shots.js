// Photos of a picture cube, drawn: six made-up pictures, each face shot face on with gaps between the
// tiles, a little askew, each photo with its own light and grain. For test/picture.test.js.
import { Cube, FACES, scramble } from '../src/core/cube.js';
import { stickersNow } from '../src/core/picture.js';

export const rng = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Six pictures: a slope of two colours, soft spots and a wave. plain: the middle of that picture is
// one flat colour, so its middle tile looks the same however it is turned.
export function pictures(seed, plain = -1) {
  const rand = rng(seed);
  const colour = () => [40 + rand() * 200, 40 + rand() * 200, 40 + rand() * 200];
  return [...Array(6)].map((_, k) => {
    const a = colour(), b = colour(), angle = rand() * Math.PI * 2;
    const spots = [...Array(7)].map(() => ({ x: rand(), y: rand(), r: 0.08 + rand() * 0.2, c: colour() }));
    const wave = { fx: 1 + rand() * 3, fy: 1 + rand() * 3, c: colour(), p: rand() * 6 };
    return (u, v) => {
      if (k === plain && Math.abs(u - 0.5) < 1 / 6 && Math.abs(v - 0.5) < 1 / 6) return a;
      const m = Math.max(0, Math.min(1, 0.5 + (u - 0.5) * Math.cos(angle) + (v - 0.5) * Math.sin(angle)));
      const out = [0, 1, 2].map((i) => a[i] * (1 - m) + b[i] * m);
      const w = 0.25 * (0.5 + 0.5 * Math.sin(wave.fx * u * 6.28 + wave.fy * v * 6.28 + wave.p));
      for (let i = 0; i < 3; i++) out[i] = out[i] * (1 - w) + wave.c[i] * w;
      for (const s of spots) {
        const d = Math.hypot(u - s.x, v - s.y) / s.r;
        const on = d < 0.8 ? 1 : d < 1 ? (1 - d) / 0.2 : 0;
        for (let i = 0; i < 3; i++) out[i] = out[i] * (1 - on) + s.c[i] * on;
      }
      return out;
    };
  });
}

// The map that takes a point of the photo back to the unit square of four corners.
export function toSquare(q) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / den, h = (dx1 * sy - sx * dy1) / den;
  const m = [x1 - x0 + g * x1, x3 - x0 + h * x3, x0, y1 - y0 + g * y1, y3 - y0 + h * y3, y0, g, h, 1];
  const [a, b, c, d, e, f, gg, hh, i] = m;
  const inv = [e * i - f * hh, c * hh - b * i, b * f - c * e, f * gg - d * i, a * i - c * gg, c * d - a * f, d * hh - e * gg, b * gg - a * hh, a * e - b * d];
  return (x, y) => {
    const w = inv[6] * x + inv[7] * y + inv[8];
    return [(inv[0] * x + inv[1] * y + inv[2]) / w, (inv[3] * x + inv[4] * y + inv[5]) / w];
  };
}

// A photo of one face. shown: per cell of the face { face, cell, turn } (stickersNow); quarter: the
// photo is taken turned, so that this many quarter turns clockwise set it as the face is read.
// gaps: false draws the picture alone, edge to edge (a picture given as it is). askew: the cube is
// held turned by this many degrees; sway: and by up to this many more, either way, as chance has it.
// A turned cube is drawn as a camera sees it, each point the mean of nine: its lines have no steps.
export function shoot(pics, shown, { quarter = 0, rand, size = 300, gaps = true, light = 1, grain = 3, askew = 0, sway = 0 } = {}) {
  const data = new Uint8ClampedArray(size * size * 4);
  const j = () => (gaps ? (rand() - 0.5) * size * 0.03 : 0), m = gaps ? size * 0.14 : 0;
  let quad = [[m + j(), m + j()], [size - m + j(), m + j()], [size - m + j(), size - m + j()], [m + j(), size - m + j()]];
  const lean = ((askew + (sway ? (rand() - 0.5) * 2 * sway : 0)) * Math.PI) / 180;
  if (lean) quad = quad.map(([x, y]) => [size / 2 + (x - size / 2) * Math.cos(lean) - (y - size / 2) * Math.sin(lean), size / 2 + (x - size / 2) * Math.sin(lean) + (y - size / 2) * Math.cos(lean)]);
  const back = toSquare(quad), gap = gaps ? 0.035 : 0, rim = gaps ? 0.02 : 0;
  const base = [90 + rand() * 80, 90 + rand() * 80, 90 + rand() * 80];
  const at = (x, y, px, py) => {
    let [u, v] = back(px, py);
    if (u < -rim || v < -rim || u > 1 + rim || v > 1 + rim) return base.map((b) => b + 20 * Math.sin(x / 40 + y / 60));
    for (let q = 0; q < quarter; q++) [u, v] = [1 - v, u];
    const col = Math.min(2, Math.max(0, Math.floor(u * 3))), row = Math.min(2, Math.max(0, Math.floor(v * 3)));
    let a = u * 3 - col, b = v * 3 - row;
    if (u < 0 || v < 0 || u > 1 || v > 1 || a < gap || b < gap || a > 1 - gap || b > 1 - gap) return [14, 14, 16];
    const s = shown[row * 3 + col];
    for (let q = 0; q < s.turn; q++) [a, b] = [b, 1 - a];
    return pics[FACES.indexOf(s.face)](((s.cell % 3) + a) / 3, (((s.cell / 3) | 0) + b) / 3);
  };
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      let c;
      if (!lean) c = at(x, y, x + 0.5, y + 0.5);
      else {
        c = [0, 0, 0];
        for (let n = 0; n < 9; n++) at(x, y, x + ((n % 3) + 0.5) / 3, y + (((n / 3) | 0) + 0.5) / 3).forEach((value, i) => { c[i] += value / 9; });
      }
      const o = (y * size + x) * 4;
      for (let i = 0; i < 3; i++) data[o + i] = c[i] * light + (rand() - 0.5) * 2 * grain;
      data[o + 3] = 255;
    }
  return { image: { data, width: size, height: size }, quad };
}

// Photos of a cube: the first is the front face as it is read, the others come in any order, turned
// any way. Returns { shots, quads (the four corners of the face in each photo), order (the face of
// each photo), turns }.
export function shootCube(pics, cube, rand, opts = {}) {
  const now = stickersNow(cube);
  const rest = [0, 1, 3, 4, 5];
  for (let i = rest.length - 1; i > 0; i--) { const n = Math.floor(rand() * (i + 1)); [rest[i], rest[n]] = [rest[n], rest[i]]; }
  const order = [2, ...rest], turns = [0, ...rest.map(() => Math.floor(rand() * 4))];
  const made = order.map((f, i) => shoot(pics, now.slice(f * 9, f * 9 + 9), { quarter: turns[i], rand, light: 0.88 + rand() * 0.24, ...opts }));
  return { shots: made.map((m) => m.image), quads: made.map((m) => m.quad), order, turns };
}

export const solvedShots = (pics, rand, which, opts = {}) => {
  const now = stickersNow(new Cube(3, 'super'));
  return which.map((f) => shoot(pics, now.slice(f * 9, f * 9 + 9), { quarter: Math.floor(rand() * 4), rand, light: 0.95 + rand() * 0.1, ...opts }).image);
};

export const mixed = (rand, length = 25) => {
  const cube = new Cube(3, 'super');
  const moves = scramble(3, length, rand);
  cube.apply(Array.isArray(moves) ? moves.join(" ") : moves);
  return cube;
};
