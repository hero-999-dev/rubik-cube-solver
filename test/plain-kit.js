// Photos of a plain cube's faces as a bad camera takes them, drawn for the tests: blurred, dark, washed
// out, in a coloured light, grainy and packed hard as JPEG.
// Loaded by the test runner as a file with no tests in it.

import { Cube, scramble } from '../src/core/cube.js';

export const PAINT = { W: [224, 226, 220], Y: [226, 200, 44], R: [176, 30, 36], O: [236, 110, 32], G: [30, 146, 76], B: [26, 74, 166] };

export function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// The facelets of a mixed cube, in U R F D L B order.
export const mixed = (n, seed) => new Cube(n).apply(scramble(n, 0, seeded(seed)).join(' ')).facelets();

// Blurs a picture of three numbers a point: along every row, then down every column.
function soften(img, size, sigma) {
  const reach = Math.ceil(sigma * 2.6), weights = Float64Array.from({ length: 2 * reach + 1 }, (_v, i) => Math.exp(-((i - reach) ** 2) / (2 * sigma * sigma)));
  const all = weights.reduce((a, b) => a + b, 0), line = new Float32Array(size + 2 * reach);
  for (const [step, next] of [[3, size * 3], [size * 3, 3]]) for (let a = 0; a < size; a++) for (let ch = 0; ch < 3; ch++) {
    const from = a * next + ch;
    for (let b = -reach; b < size + reach; b++) line[b + reach] = img[from + Math.min(size - 1, Math.max(0, b)) * step];
    for (let b = 0; b < size; b++) {
      let sum = 0;
      for (let k = 0; k <= 2 * reach; k++) sum += weights[k] * line[b + k];
      img[from + b * step] = sum / all;
    }
  }
}

// What JPEG does: every block of eight by eight as waves, their strengths rounded; colour at half the size.
const TABLES = [[16, 11, 10, 16, 24, 40, 51, 61, 12, 12, 14, 19, 26, 58, 60, 55, 14, 13, 16, 24, 40, 57, 69, 56, 14, 17, 22, 29, 51, 87, 80, 62, 18, 22, 37, 56, 68, 109, 103, 77, 24, 35, 55, 64, 81, 104, 113, 92, 49, 64, 78, 87, 103, 121, 120, 101, 72, 92, 95, 98, 112, 100, 103, 99],
  [17, 18, 24, 47, 99, 99, 99, 99, 18, 21, 26, 66, 99, 99, 99, 99, 24, 26, 56, 99, 99, 99, 99, 99, 47, 66, ...Array(38).fill(99)]];
const WAVE = Array.from({ length: 64 }, (_v, i) => ((i >> 3) ? 0.5 : Math.SQRT1_2 / 2) * Math.cos((2 * (i & 7) + 1) * (i >> 3) * Math.PI / 16));
function packed(plane, side, table, quality) {
  const by = quality < 50 ? 5000 / quality : 200 - 2 * quality, steps = table.map((v) => Math.min(255, Math.max(1, Math.floor((v * by + 50) / 100))));
  const out = new Float32Array(plane.length), block = new Float32Array(64), half = new Float32Array(64), waves = new Float32Array(64);
  for (let y0 = 0; y0 < side; y0 += 8) for (let x0 = 0; x0 < side; x0 += 8) {
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) block[y * 8 + x] = plane[Math.min(side - 1, y0 + y) * side + Math.min(side - 1, x0 + x)] - 128;
    for (let y = 0; y < 8; y++) for (let u = 0; u < 8; u++) { let s = 0; for (let x = 0; x < 8; x++) s += block[y * 8 + x] * WAVE[u * 8 + x]; half[y * 8 + u] = s; }
    for (let v = 0; v < 8; v++) for (let u = 0; u < 8; u++) { let s = 0; for (let y = 0; y < 8; y++) s += half[y * 8 + u] * WAVE[v * 8 + y]; waves[v * 8 + u] = Math.round(s / steps[v * 8 + u]) * steps[v * 8 + u]; }
    for (let v = 0; v < 8; v++) for (let x = 0; x < 8; x++) { let s = 0; for (let u = 0; u < 8; u++) s += waves[v * 8 + u] * WAVE[u * 8 + x]; half[v * 8 + x] = s; }
    for (let y = 0; y < 8 && y0 + y < side; y++) for (let x = 0; x < 8 && x0 + x < side; x++) { let s = 0; for (let v = 0; v < 8; v++) s += half[v * 8 + x] * WAVE[v * 8 + y]; out[(y0 + y) * side + x0 + x] = s + 128; }
  }
  return out;
}
function jpeg(img, size, quality) {
  const half = Math.ceil(size / 2), light = new Float32Array(size * size), blue = new Float32Array(half * half), red = new Float32Array(half * half), count = new Float32Array(half * half);
  for (let i = 0; i < size * size; i++) {
    const [r, g, b] = [0, 1, 2].map((ch) => Math.min(255, Math.max(0, img[i * 3 + ch]))), at = (Math.floor(i / size) >> 1) * half + ((i % size) >> 1);
    light[i] = 0.299 * r + 0.587 * g + 0.114 * b;
    blue[at] += 128 - 0.1687 * r - 0.3313 * g + 0.5 * b;
    red[at] += 128 + 0.5 * r - 0.4187 * g - 0.0813 * b;
    count[at]++;
  }
  for (let i = 0; i < count.length; i++) { blue[i] /= count[i]; red[i] /= count[i]; }
  const [l, b, r] = [packed(light, size, TABLES[0], quality), packed(blue, half, TABLES[1], quality), packed(red, half, TABLES[1], quality)];
  for (let i = 0; i < size * size; i++) {
    const at = (Math.floor(i / size) >> 1) * half + ((i % size) >> 1), cb = b[at] - 128, cr = r[at] - 128;
    img[i * 3] = l[i] + 1.402 * cr; img[i * 3 + 1] = l[i] - 0.3441 * cb - 0.7141 * cr; img[i * 3 + 2] = l[i] + 1.772 * cb;
  }
}

// A face drawn from in front. turn (degrees), near (how much nearer one corner is): how it is held; fill: how much
// of the picture it takes. Then, in this order: blur (the spread, as a share of the face's side), light (times as
// bright; over 1 it burns out), cast (what the lamp does to red, green and blue), haze ([grey laid over, share of the
// picture left]), noise, quality (of the JPEG, 0: none).
export function badPhoto(face, { size = 600, fill = 0.72, turn = 0, near = 0, slope = 0.15, table = [196, 178, 150], body = [30, 28, 28], blur = 0, light = 1, cast = [1, 1, 1], haze = null, noise = 4, quality = 0, random = seeded(3) } = {}) {
  const n = Math.round(Math.sqrt(face.length)), half = size * fill / 2, cos = Math.cos(turn * Math.PI / 180), sin = Math.sin(turn * Math.PI / 180);
  const img = new Float32Array(size * size * 3);
  const at = (x, y) => {
    const a = (x - size / 2) / half, b = (y - size / 2) / half, w = 1 + near * (a - b) / 2, u = (a * cos + b * sin) * w, v = (-a * sin + b * cos) * w;
    if (Math.abs(u) > 1.03 || Math.abs(v) > 1.03) return table;
    const c = (u + 1) * n / 2, r = (v + 1) * n / 2, i = Math.floor(r), j = Math.floor(c);
    if (i < 0 || j < 0 || i >= n || j >= n) return body;
    // a sticker with round corners
    const p = Math.max(0, Math.abs(c - j - 0.5) - 0.36), q = Math.max(0, Math.abs(r - i - 0.5) - 0.36);
    return Math.hypot(p, q) < 0.09 ? PAINT[face[i * n + j]] : body;
  };
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const k = 1 + slope * (x / size - 0.5) - slope * 0.5 * (y / size - 0.5);
    for (const [dx, dy] of [[0.25, 0.25], [0.75, 0.75]]) {
      const rgb = at(x + dx, y + dy);
      for (let ch = 0; ch < 3; ch++) img[(y * size + x) * 3 + ch] += rgb[ch] * k / 2;
    }
  }
  if (blur) soften(img, size, blur * 2 * half);
  for (let i = 0; i < img.length; i++) {
    let v = Math.min(255, img[i] * light * cast[i % 3]);
    if (haze) v = haze[0] + v * haze[1];
    img[i] = v + (random() + random() - 1) * noise;
  }
  if (quality) jpeg(img, size, quality);
  const data = new Uint8ClampedArray(size * size * 4);
  for (let i = 0; i < size * size; i++) { for (let ch = 0; ch < 3; ch++) data[i * 4 + ch] = img[i * 3 + ch]; data[i * 4 + 3] = 255; }
  return { data, width: size, height: size };
}
