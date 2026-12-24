// Photos of a picture cube held in the hand, drawn: seen from a corner or an edge, two or three
// faces in one photo, a finger over some tiles, the frame cutting a corner off. For test/tilted.test.js.
import { FACES } from '../src/core/cube.js';
import { stickersNow } from '../src/core/picture.js';
import { toSquare } from './picture-shots.js';

const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
// Each face: which way it looks, and which way its rows run (x to the right, y up, z to the camera).
const LOOKS = { U: [[0, 1, 0], [1, 0, 0]], R: [[1, 0, 0], [0, 0, -1]], F: [[0, 0, 1], [1, 0, 0]], D: [[0, -1, 0], [1, 0, 0]], L: [[-1, 0, 0], [0, 0, 1]], B: [[0, 0, -1], [-1, 0, 0]] };

// show: the faces that look to the camera when nothing is turned ([front, top, right] — any three);
// yaw, pitch, roll in degrees; finger: [x, y, r] in shares of the photo; at: where the cube's middle
// is, large: how large it is, both in shares of the photo.
// Returns { image, quads: { face: its four corners } } for the faces seen well enough to be read.
export function shootHeld(pics, cube, rand, { yaw = 0, pitch = 0, roll = 0, finger = null, at = [0.5, 0.5], large = 0.3, size = 420, light = 1, grain = 3, hold = (v) => v } = {}) {
  const now = stickersNow(cube), a = Math.PI / 180;
  const spin = (v) => {
    let [x, y, z] = hold(v);
    [x, z] = [x * Math.cos(yaw * a) + z * Math.sin(yaw * a), z * Math.cos(yaw * a) - x * Math.sin(yaw * a)];
    [y, z] = [y * Math.cos(pitch * a) - z * Math.sin(pitch * a), z * Math.cos(pitch * a) + y * Math.sin(pitch * a)];
    return [x * Math.cos(roll * a) + y * Math.sin(roll * a), y * Math.cos(roll * a) - x * Math.sin(roll * a), z];
  };
  const FAR = 6, seen = [];
  const project = ([x, y, z]) => { const k = (FAR / (FAR - z)) * large * size; return [at[0] * size + x * k, at[1] * size - y * k]; };
  for (const face of FACES) {
    const [n, r] = LOOKS[face], up = cross(n, r);
    const corner = (i, j) => project(spin(n.map((v, c) => v + i * r[c] + j * up[c])));
    const quad = [corner(-1, 1), corner(1, 1), corner(1, -1), corner(-1, -1)];
    const area = quad.reduce((s, p, i) => s + p[0] * quad[(i + 1) & 3][1] - p[1] * quad[(i + 1) & 3][0], 0) / 2;
    if (area > 0) seen.push({ face, quad, area, back: toSquare(quad) });
  }
  const base = [120 + rand() * 60, 110 + rand() * 60, 100 + rand() * 60], gap = 0.05;
  const colour = (x, y) => {
    if (finger && Math.hypot(x / size - finger[0], y / size - finger[1]) < finger[2]) return [205, 150, 125];
    for (const { face, back } of seen) {
      const [u, v] = back(x, y);
      if (u < 0 || v < 0 || u > 1 || v > 1) continue;
      const col = Math.min(2, Math.floor(u * 3)), row = Math.min(2, Math.floor(v * 3));
      let p = u * 3 - col, q = v * 3 - row;
      if (p < gap || q < gap || p > 1 - gap || q > 1 - gap) return [16, 16, 18];
      const s = now[FACES.indexOf(face) * 9 + row * 3 + col];
      for (let n = 0; n < s.turn; n++) [p, q] = [q, 1 - p];
      return pics[FACES.indexOf(s.face)](((s.cell % 3) + p) / 3, (((s.cell / 3) | 0) + q) / 3);
    }
    return base.map((b) => b + 18 * Math.sin(x / 50 + y / 70));
  };
  const data = new Uint8ClampedArray(size * size * 4);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const c = [0, 0, 0], o = (y * size + x) * 4;
      for (let n = 0; n < 4; n++) colour(x + 0.25 + (n & 1) / 2, y + 0.25 + (n >> 1) / 2).forEach((v, i) => { c[i] += v / 4; });
      for (let i = 0; i < 3; i++) data[o + i] = c[i] * light + (rand() - 0.5) * 2 * grain;
      data[o + 3] = 255;
    }
  return { image: { data, width: size, height: size }, quads: Object.fromEntries(seen.map((s) => [s.face, s.quad])) };
}

// Which face of the drawn photo a found face is, and by how many quarter turns its corners are on;
// off: how far they are from the drawn ones, in points, at the most.
export function whichFace(quads, corners) {
  let best = null;
  for (const [face, quad] of Object.entries(quads))
    for (let q = 0; q < 4; q++) {
      const off = Math.max(...corners.map((p, i) => Math.hypot(p[0] - quad[(i + q) & 3][0], p[1] - quad[(i + q) & 3][1])));
      if (!best || off < best.off) best = { face, q, off };
    }
  return best;
}
