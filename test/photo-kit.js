// Drawn photos of a cube, for the tests that read one: no real photo is kept with the app.
import { Cube, scramble, faceCell } from '../src/core/cube.js';

export const COLOUR = { U: 'W', D: 'Y', R: 'R', L: 'O', F: 'G', B: 'B' };
export const PAINT = { W: [236, 236, 234], Y: [248, 212, 24], R: [186, 20, 32], O: [252, 100, 14], G: [4, 152, 74], B: [8, 72, 172] };
const SIDES = { U: 1, R: 0, F: 2 }; // the axis each of the faces that can be seen here looks along
const LIGHT = { U: 1, R: 0.62, F: 0.8 };

export function numbers(seed) {
  let s = seed;
  return () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
}

// The colours of a dealt cube, face by face. paint: stickers given another colour, as 'F1': 'Y'.
export function deal(n, seed, paint = {}) {
  const cube = new Cube(n);
  if (seed) cube.apply(scramble(n, 25, numbers(seed)).join(' '));
  const all = cube.facelets('face').map((f) => COLOUR[f]), out = {};
  ['U', 'R', 'F', 'D', 'L', 'B'].forEach((f, i) => { out[f] = all.slice(i * n * n, (i + 1) * n * n); });
  for (const [at, colour] of Object.entries(paint)) out[at[0]][+at.slice(1)] = colour;
  return out;
}

// A photo of the cube: for every point of the picture, where the line of sight from the camera
// meets the cube. from: which way the camera stands; far: how many cubes away; glare: a spot of
// light laid over the sticker { face, i, by, wide }; paint, body: the colours of the stickers and of the cube
// between them; tint: of the light; outer: how many times as wide as the others the outer layers are.
export function photo(n, faces, { from = [1, 1.05, 1.1], far = 3.4, w = 420, h = 420, glare = null, seed = 1, paint = PAINT, body = [20, 20, 22], tint = [1, 1, 1], outer = 1 } = {}) {
  // Where a point of an even cube lies on this one, and back.
  const inner = 2 * n / (n - 2 + 2 * outer), rim0 = inner * (n - 2) / 2;
  const put = (v) => (Math.abs(v) <= n - 2 ? v * inner / 2 : Math.sign(v) * (rim0 + (Math.abs(v) - n + 2) * inner * outer / 2));
  const even = (v) => (Math.abs(v) <= rim0 ? v * 2 / inner : Math.sign(v) * (n - 2 + (Math.abs(v) - rim0) * 2 / inner / outer));
  const length = Math.hypot(...from), eye = from.map((v) => v / length * far * n * 2), ahead = from.map((v) => -v / length);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const flat = cross(ahead, [0, 1, 0]), right = flat.map((v) => v / Math.hypot(...flat)), up = cross(right, ahead);
  const zoom = 0.27 * h * far;
  const seen = (p) => {
    const d = p.map((v, k) => v - eye[k]), dot = (a) => a[0] * d[0] + a[1] * d[1] + a[2] * d[2], z = dot(ahead);
    return [w / 2 + zoom * dot(right) / z, h / 2 - zoom * dot(up) / z];
  };
  const truth = {}, at = new Map();
  for (const f of Object.keys(SIDES)) {
    if (eye[SIDES[f]] <= n) continue;
    truth[f] = faces[f].map((colour, i) => {
      const cell = faceCell(f, Math.floor(i / n), i % n, n), middle = cell.map(put);
      at.set(f + cell.join(), i);
      middle[SIDES[f]] = n;
      const [x, y] = seen(middle);
      return { x, y, colour };
    });
  }
  const spot = glare && truth[glare.face][glare.i], noise = numbers(seed), data = new Uint8ClampedArray(w * h * 4);
  const look = (x, y) => {
    const ray = ahead.map((v, k) => v + ((x - w / 2) * right[k] - (y - h / 2) * up[k]) / zoom);
    for (const f of Object.keys(truth)) {
      const axis = SIDES[f], t = (n - eye[axis]) / ray[axis], q = eye.map((v, k) => v + t * ray[k]);
      if (q.some((v, k) => k !== axis && Math.abs(v) > n)) continue;
      const p = q.map((v, k) => (k === axis ? v : even(v)));
      const cell = p.map((v, k) => (k === axis ? n - 1 : Math.min(n - 1, 2 * Math.floor((v + n) / 2) - n + 1)));
      const rim = p.some((v, k) => k !== axis && Math.abs(v - cell[k]) > 0.84);
      return (rim ? body : paint[faces[f][at.get(f + cell.join())]]).map((v, k) => v * LIGHT[f] * tint[k]);
    }
    return [122, 118, 112].map((v, k) => v * tint[k]);
  };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const sum = [0, 0, 0], grain = (noise() - 0.5) * 5;
    for (const [dx, dy] of [[0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]]) look(x + dx, y + dy).forEach((v, k) => { sum[k] += v / 4; });
    const more = spot ? glare.by * Math.exp(-((x - spot.x) ** 2 + (y - spot.y) ** 2) / (2 * glare.wide ** 2)) : 0;
    for (let k = 0; k < 3; k++) data[(y * w + x) * 4 + k] = sum[k] + more + grain;
    data[(y * w + x) * 4 + 3] = 255;
  }
  return { image: { data, width: w, height: h }, truth };
}
