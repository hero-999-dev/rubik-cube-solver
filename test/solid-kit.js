// Photos drawn from a puzzle whose pieces do not lie flat on its faces (gears, tilted slices), for the
// tests of its reader: every point of the picture shows what lies nearest the camera there.
// Loaded by the test runner as a file with no tests in it.

import { SEEN, seeded } from './shots-kit.js';

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
const carry = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];

// cube: a puzzle whose cubies have faces { normal, points, sticker, color } and a turn m. face: the
// normal looked along, from outside; its top is the puzzle's top. turn, tilt, lean (radians): the photo
// turned, the camera to the side and above; away: how far off it stands, in sizes of the puzzle (0: so far
// that nothing looks bigger for being nearer); paint: colours in place of the usual ones; shine: polished
// metal, which goes from nearly black to white (burnt out) as it is turned to the lamp.
export function shootSolid(cube, face, { turn = 0, tilt = 0, lean = 0, size = 700, fill = 0.8, noise = 6, random = seeded(3), away = 0, shift = [0, 0], paint = SEEN, inset = 0.9, shine = 0 } = {}) {
  const f = unit(face), ux0 = unit(Math.abs(f[1]) > 0.999 ? [1, 0, 0] : cross([0, 1, 0], f)), uy0 = cross(f, ux0);
  const view = unit(f.map((v, i) => v + Math.tan(tilt) * ux0[i] + Math.tan(lean) * uy0[i]));
  const ux = unit(ux0.map((v, i) => v - dot(ux0, view) * view[i])), uy = cross(view, ux);
  const c = Math.cos(turn), s = Math.sin(turn), far = 1.5 * Math.sqrt(3), k = (size * fill) / 2 / (1.5 * Math.SQRT2);
  const project = (p) => {
    const d = dot(p, view), near = away ? (away - 1) / (away - d / far) : 1;
    const x = near * dot(p, ux), y = -near * dot(p, uy);
    return [size / 2 + shift[0] * size + k * (c * x - s * y), size / 2 + shift[1] * size + k * (s * x + c * y), d];
  };
  const rgb = new Float32Array(size * size * 3), depth = new Float32Array(size * size).fill(-Infinity);
  for (let i = 0; i < size * size; i++) { rgb[i * 3] = 200; rgb[i * 3 + 1] = 186; rgb[i * 3 + 2] = 160; }
  const lamp = unit([0.3, 0.8, 0.5]);
  const triangle = (a, b, d, col, lift) => {
    const den = (b[0] - a[0]) * (d[1] - a[1]) - (d[0] - a[0]) * (b[1] - a[1]);
    if (Math.abs(den) < 1e-6) return;
    const x0 = Math.max(0, Math.ceil(Math.min(a[0], b[0], d[0]))), x1 = Math.min(size - 1, Math.floor(Math.max(a[0], b[0], d[0])));
    const y0 = Math.max(0, Math.ceil(Math.min(a[1], b[1], d[1]))), y1 = Math.min(size - 1, Math.floor(Math.max(a[1], b[1], d[1])));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const p = ((x - a[0]) * (d[1] - a[1]) - (d[0] - a[0]) * (y - a[1])) / den, q = ((b[0] - a[0]) * (y - a[1]) - (x - a[0]) * (b[1] - a[1])) / den;
      if (p < -1e-6 || q < -1e-6 || p + q > 1 + 1e-6) continue;
      const z = a[2] + p * (b[2] - a[2]) + q * (d[2] - a[2]) + lift, i = y * size + x;
      if (z <= depth[i]) continue;
      depth[i] = z;
      rgb[i * 3] = col[0]; rgb[i * 3 + 1] = col[1]; rgb[i * 3 + 2] = col[2];
    }
  };
  for (const piece of cube.cubies) for (const side of piece.faces) {
    const n = carry(piece.m, side.normal);
    if (dot(n, view) < 0.02) continue;
    const up = dot(n, lamp), shade = shine ? 0.35 + shine * Math.max(0, up) ** 2 : 0.75 + 0.25 * Math.max(0, up);
    const draw = (points, col, lift) => {
      const at = points.map((p) => project(carry(piece.m, p)));
      for (let i = 1; i < at.length - 1; i++) triangle(at[0], at[i], at[i + 1], col, lift);
    };
    draw(side.points, [26, 24, 24], 0);
    if (!side.color) continue;
    const mid = side.points.reduce((sum, p) => sum.map((v, i) => v + p[i] / side.points.length), [0, 0, 0]);
    draw(side.sticker || side.points.map((p) => p.map((v, i) => mid[i] + inset * (v - mid[i]))), paint[side.color].map((v) => v * shade), 0.004);
  }
  const data = new Uint8ClampedArray(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = y * size + x, lit = 0.85 + 0.25 * (x / size) - 0.1 * (y / size);
    for (let ch = 0; ch < 3; ch++) data[i * 4 + ch] = rgb[i * 3 + ch] * lit + (random() - 0.5) * 2 * noise;
    data[i * 4 + 3] = 255;
  }
  return { data, width: size, height: size };
}
