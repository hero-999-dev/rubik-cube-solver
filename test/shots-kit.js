// Photos drawn from a puzzle's model, for the tests of core/shots.js: one face straight on (or a
// little off), on a table, with a dark body round coloured stickers, under uneven light and grain.
// Loaded by the test runner as a file with no tests in it.

import { inset } from '../src/core/shapes.js';

// What a camera makes of the colours: duller and darker than the paint.
export const SEEN = {
  W: [214, 216, 208], Y: [218, 192, 40], R: [170, 30, 40], O: [228, 100, 30], G: [30, 140, 76], B: [28, 70, 160],
  P: [120, 64, 150], K: [236, 136, 180], C: [60, 180, 206], L: [140, 190, 60], E: [150, 154, 160], N: [222, 204, 160],
};

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
const carry = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];

export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// model: photoModel(kind); rs: rotation index per piece; face: the normal looked along (from
// outside); turn: how far the photo is turned (radians); tilt: how far off straight the camera
// stands (radians); margin: sticker inset in model units; arrows: draw a super cube's arrows; away: how
// far off the camera stands, in sizes of the puzzle (its furthest point), what is nearer it looking
// bigger (0: so far that nothing does); shine: how many round glares lie on the face.
export function shoot(model, rs, face, { turn = 0, tilt = 0, size = 900, fill = 0.62, margin = 0.055, noise = 6, random = seeded(3), arrows = false, light = [0.3, 0.8, 0.5], away = 0, shine = 0 } = {}) {
  // The camera: looking along −view.
  let view = unit(face);
  const side = unit(Math.abs(view[1]) > 0.9 ? cross([1, 0, 0], view) : cross([0, 1, 0], view));
  if (tilt) view = unit(view.map((v, i) => v * Math.cos(tilt) + side[i] * Math.sin(tilt)));
  // The photo's frame is the face's (as core/layout.js lays it: the puzzle's top up), tipped with the camera.
  const f = unit(face);
  const u0 = unit(Math.abs(f[1]) > 0.999 ? [1, 0, 0] : cross([0, 1, 0], f));
  const ux = unit(u0.map((x, i) => x - dot(u0, view) * view[i])), uy = cross(view, ux);
  const c = Math.cos(turn), s = Math.sin(turn);
  // Size: the solid's furthest point fills `fill` of the picture.
  let far = 0;
  for (const p of model.parts) for (const f of p.faces) for (const q of f.points) far = Math.max(far, Math.hypot(...q));
  const k = (size * fill) / 2 / far;
  const project = (p) => {
    const near = away ? (away - 1) / (away - dot(p, view) / far) : 1;
    const x = near * dot(p, ux), y = -near * dot(p, uy);
    return [size / 2 + k * (c * x - s * y), size / 2 + k * (s * x + c * y)];
  };
  const polys = [];
  model.parts.forEach((p, j) => {
    const g = model.group[rs[j]];
    for (const f of p.faces) {
      const n = carry(g, f.normal);
      const facing = dot(n, view);
      if (facing < 0.05) continue;
      const pts = f.points.map((q) => carry(g, q));
      const depth = dot(carry(g, f.mid), view);
      const shade = 0.75 + 0.25 * Math.max(0, dot(n, unit(light)));
      polys.push({ depth, pts: pts.map(project), rgb: [26, 24, 24] });
      const st = f.sticker || inset(f.points, f.normal, margin);
      if (st) polys.push({ depth: depth + 1e-4, pts: st.map((q) => project(carry(g, q))), rgb: SEEN[f.color].map((v) => v * shade) });
      if (arrows && p.centre && st) {
        // The 3D view's arrow: a triangle on the sticker, pointing up in its own frame.
        const up = carry(g, arrowUp(f.normal)), right = cross(up, n);
        const at = carry(g, f.mid);
        const tri = [[0, 0.6], [-0.44, -0.4], [0.44, -0.4]].map(([a, b]) => at.map((v, i) => v + a * right[i] + b * up[i]));
        polys.push({ depth: depth + 2e-4, pts: tri.map(project), rgb: [24, 22, 22] });
      }
    }
  });
  polys.sort((a, b) => a.depth - b.depth);
  const rgb = new Float32Array(size * size * 3);
  for (let i = 0; i < size * size; i++) { rgb[i * 3] = 200; rgb[i * 3 + 1] = 186; rgb[i * 3 + 2] = 160; }
  for (const { pts, rgb: col } of polys) {
    const ys = pts.map((p) => p[1]);
    const y0 = Math.max(0, Math.floor(Math.min(...ys))), y1 = Math.min(size - 1, Math.ceil(Math.max(...ys)));
    for (let y = y0; y <= y1; y++) {
      const xs = [];
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
        const [xi, yi] = pts[i], [xj, yj] = pts[j];
        if ((yi > y + 0.5) !== (yj > y + 0.5)) xs.push(xi + ((y + 0.5 - yi) * (xj - xi)) / (yj - yi));
      }
      xs.sort((a, b) => a - b);
      for (let q = 0; q + 1 < xs.length; q += 2)
        for (let x = Math.max(0, Math.ceil(xs[q] - 0.5)); x <= Math.min(size - 1, Math.floor(xs[q + 1] - 0.5)); x++) {
          const o = (y * size + x) * 3;
          rgb[o] = col[0]; rgb[o + 1] = col[1]; rgb[o + 2] = col[2];
        }
    }
  }
  for (let g = 0; g < shine; g++) {
    const cx = size * (0.34 + 0.32 * random()), cy = size * (0.34 + 0.32 * random()), r = size * 0.045;
    for (let y = Math.ceil(cy - r); y < cy + r; y++)
      for (let x = Math.ceil(cx - r); x < cx + r; x++) {
        const d = Math.hypot(x - cx, y - cy) / r;
        if (d < 1) for (let ch = 0; ch < 3; ch++) { const o = (y * size + x) * 3 + ch; rgb[o] += (255 - rgb[o]) * (1 - d * d); }
      }
  }
  const data = new Uint8ClampedArray(size * size * 4);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const i = y * size + x;
      const lit = 0.85 + 0.25 * (x / size) - 0.1 * (y / size);
      for (let ch = 0; ch < 3; ch++) data[i * 4 + ch] = rgb[i * 3 + ch] * lit + (random() - 0.5) * 2 * noise;
      data[i * 4 + 3] = 255;
    }
  return { data, width: size, height: size };
}

// The 3D view's arrow direction on a face at home (see core/shots.js arrowOf).
function arrowUp(n) {
  if (Math.abs(n[2]) > 0.999) return [0, 1, 0];
  const ax = [-n[1], n[0], 0], s = Math.hypot(...ax), c = n[2];
  const k = ax.map((v) => v / s), v = [0, 1, 0];
  const kv = dot(k, v), cr = cross(k, v);
  return v.map((x, i) => x * c + cr[i] * s + k[i] * kv * (1 - c));
}
