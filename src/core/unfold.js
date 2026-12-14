// Any puzzle laid flat. The solid the puzzle has when solved is cut open along some of its edges and
// unfolded into the plane; every face of a piece is drawn where it lies on that solid, in the colour
// of the piece standing there now. A puzzle whose shape changes as it turns (Axis, Fisher, a
// Mastermorphix…) is drawn on its solved shape all the same: each place shows the colour of the side
// of the piece now in it that points the way that place faces. A Square-1 changes shape too much for
// that and is drawn as players draw it: its top and its bottom seen from above and below, and its
// sides rolled out into one strip.

import { SHAPES, pieceFaces, cell, inset } from './shapes.js';

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const scale = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => scale(a, 1 / (Math.hypot(a[0], a[1], a[2]) || 1));
const near = (a, b, e = 1e-5) => a.every((v, i) => Math.abs(v - b[i]) < e);
const turn = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
const middleOf = (points) => scale(points.reduce(add), 1 / points.length);

const UNIT = 20; // one length of the solid on the drawing
const pieceMemo = new Map(); // shape → the faces of each of its pieces, by home

// The solid (planes n·p ≤ d) and the flat faces of every piece where it stands when solved.
export function solidOf(cube) {
  const shape = SHAPES[cube.kind];
  if (shape) {
    const memo = pieceMemo.get(shape) || new Map();
    pieceMemo.set(shape, memo);
    const faces = (cubie) => {
      const key = cubie.home.join(',');
      if (!memo.has(key)) memo.set(key, pieceFaces(shape, cubie.home));
      return memo.get(key);
    };
    return { planes: shape.planes, faces, metal: !!shape.metal };
  }
  if (cube.twisty) return { planes: cube.def.planes, faces: (cubie) => cubie.faces, metal: false };
  return null;
}

// Whether the puzzle is drawn by this file (the cubes with six square faces are drawn by net.js).
export const unfolds = (cube) => !!solidOf(cube);

// ---------- cutting the solid open ----------

// A rule that puts the points of one face of the solid onto the plane: the first face is seen from
// outside with the world's up pointing up; every other one is turned flat about the edge it shares
// with the face it hangs from.
const placeRoot = (face) => {
  let up = sub([0, 1, 0], scale(face.normal, face.normal[1]));
  if (Math.hypot(...up) < 1e-6) up = scale([0, 0, -1], Math.sign(face.normal[1]) || 1);
  up = unit(up);
  const right = cross(up, face.normal), o = middleOf(face.points);
  return (p) => { const d = sub(p, o); return [dot(d, right), -dot(d, up)]; };
};
const placeChild = (a, b, A, B, away) => {
  const e = unit(sub(b, a)), len = Math.hypot(B[0] - A[0], B[1] - A[1]);
  const E = [(B[0] - A[0]) / len, (B[1] - A[1]) / len];
  let N = [-E[1], E[0]];
  if (N[0] * (away[0] - A[0]) + N[1] * (away[1] - A[1]) > 0) N = [-N[0], -N[1]];
  return (p) => {
    const d = sub(p, a), s = dot(d, e), t = Math.hypot(...sub(d, scale(e, s)));
    return [A[0] + s * E[0] + t * N[0], A[1] + s * E[1] + t * N[1]];
  };
};

// Two convex outlines overlap (touching along an edge does not count).
function overlap(p, q) {
  for (const poly of [p, q])
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length], n = [a[1] - b[1], b[0] - a[0]];
      const span = (list) => list.map((v) => v[0] * n[0] + v[1] * n[1]);
      const x = span(p), y = span(q);
      const tol = 1e-6 * Math.hypot(...n) * 10;
      if (Math.max(...x) <= Math.min(...y) + tol || Math.max(...y) <= Math.min(...x) + tol) return false;
    }
  return true;
}

// A small random-number source that gives the same numbers every time, so a net never changes.
const seeded = (seed) => () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };

// The faces of the solid and where each goes on the plane: { faces, place[i] (point → [x, y]) }.
// Many ways of cutting are tried; the one kept has no faces on top of each other and fits a screen
// best (about 4 wide to 3 high, as small as can be, the faces hanging close to the first one), the
// first face facing the front if it can.
const nets = new Map();
export function unfold(planes) {
  const key = JSON.stringify(planes);
  if (nets.has(key)) return nets.get(key);
  const faces = cell(planes.map((p) => ({ n: p.n, d: p.d, color: p.color })));
  const shared = (f, g) => f.points.filter((p) => g.points.some((q) => near(p, q)));
  const next = faces.map((f, i) => faces.map((g, j) => (i !== j && shared(f, g).length >= 2 ? j : -1)).filter((j) => j >= 0));
  const random = seeded(7);
  let best = null;
  const order = faces.map((f, i) => i).sort((i, j) => faces[j].normal[2] - faces[i].normal[2]);
  // Shapes with a usual net get it. A box or any other upright prism is laid out as a cube is: the
  // front in the middle, the other sides in a band to its left and right, the top above it and the
  // bottom below. A dodecahedron is laid out
  // as two flowers: the front with its five neighbours, and the back with its five, joined at one edge.
  let plans = null;
  const U = faces.findIndex((f) => near(f.normal, [0, 1, 0], 1e-6)), D = faces.findIndex((f) => near(f.normal, [0, -1, 0], 1e-6));
  const sides = faces.map((f, i) => i).filter((i) => i !== U && i !== D);
  if (U >= 0 && D >= 0 && sides.every((i) => Math.abs(faces[i].normal[1]) < 1e-6)) {
    // Round the band from the left, front first; the band runs one fewer face to the left than right.
    const angle = (i) => Math.atan2(faces[i].normal[0], faces[i].normal[2]);
    sides.sort((i, j) => angle(i) - angle(j));
    const F = sides.reduce((a, b) => (faces[b].normal[2] > faces[a].normal[2] + 1e-9 ? b : a));
    const k = sides.indexOf(F), n = sides.length, left = Math.floor((n - 1) / 2);
    const at = (s) => sides[(k + s + n) % n];
    const plan = [[F, U], [F, D]];
    for (let s = 1; s <= left; s++) plan.push([at(-s + 1), at(-s)]);
    for (let s = 1; s < n - left; s++) plan.push([at(s - 1), at(s)]);
    if (sides.every((i, s) => next[i].includes(sides[(s + 1) % n])) && plan.every(([a, b]) => next[a].includes(b))) plans = [[F, plan]];
  }
  if (faces.length === 12 && next.every((n) => n.length === 5)) {
    const front = order[0], back = faces.findIndex((f) => near(f.normal, scale(faces[front].normal, -1), 1e-6));
    if (back >= 0) {
      plans = [];
      for (const n1 of next[front])
        for (const m1 of next[n1].filter((m) => next[back].includes(m)))
          plans.push([front, [...next[front].map((r) => [front, r]), [n1, m1], [m1, back], ...next[back].filter((m) => m !== m1).map((m) => [back, m])]]);
    }
  }
  for (const [root, plan] of plans || order.slice(0, 4).map((r) => [r, null]))
    for (let attempt = 0; attempt < (plan ? 1 : 200); attempt++) {
      const place = new Array(faces.length), flat = new Array(faces.length);
      place[root] = placeRoot(faces[root]);
      flat[root] = faces[root].points.map(place[root]);
      const done = [root], depth = { [root]: 0 };
      let ok = true;
      while (done.length < faces.length && ok) {
        let edges = done.flatMap((i) => next[i].filter((j) => !place[j]).map((j) => [i, j]));
        // Mostly grown outwards ring by ring, so the faces hang close round the first one.
        const low = Math.min(...edges.map(([i]) => depth[i]));
        if (random() < 0.75) edges = edges.filter(([i]) => depth[i] === low);
        const [i, j] = plan ? plan[done.length - 1] : edges[Math.floor(random() * edges.length)];
        const [a, b] = shared(faces[i], faces[j]);
        place[j] = placeChild(a, b, place[i](a), place[i](b), middleOf(flat[i]));
        flat[j] = faces[j].points.map(place[j]);
        depth[j] = depth[i] + 1;
        ok = done.every((k) => !overlap(flat[k], flat[j]));
        done.push(j);
      }
      if (!ok) continue;
      const all = flat.flat(), xs = all.map((v) => v[0]), ys = all.map((v) => v[1]);
      const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
      const score = Math.sqrt(w * h) * (1 + Math.abs(Math.log(w / h / (4 / 3)))) * (1.3 - 0.3 * faces[root].normal[2])
        * (1 + 0.25 * Object.values(depth).reduce((a, b) => a + b, 0) / faces.length);
      if (!best || score < best.score - 1e-9) best = { score, place, faces, box: [Math.min(...xs), Math.min(...ys), w, h] };
    }
  nets.set(key, best);
  return best;
}

// ---------- drawing ----------

// Each place (row) gets a different side (column), so that the sides of a piece, taken together, point
// as nearly as they can the way the places face: score[i][j] = how well side j suits place i. A
// place left over gets -1. A piece has a few sides only, so every way is tried.
function pair(score) {
  const rows = score.length, cols = rows ? score[0].length : 0;
  let best = null, bestSum = -Infinity;
  const used = new Array(cols).fill(false), now = [];
  const go = (i, sum) => {
    if (i === rows) { if (sum > bestSum + 1e-9) { bestSum = sum; best = now.slice(); } return; }
    if (rows - i > cols - now.filter((j) => j >= 0).length) { now.push(-1); go(i + 1, sum); now.pop(); }
    for (let j = 0; j < cols; j++) {
      if (used[j]) continue;
      used[j] = true; now.push(j);
      go(i + 1, sum + score[i][j]);
      now.pop(); used[j] = false;
    }
  };
  go(0, 0);
  return best || [];
}

// Everything to draw, in units of the drawing: { width, height, faces: [[x, y]…], stickers:
// [{ points, color, light }], strip? } — light (0.5…1) only on a mirror puzzle, whose pieces differ
// by height, not colour: the further out a side stands, the lighter.
export function netOf(cube) {
  if (cube.def && cube.def.square1) return square1Net(cube);
  const solid = solidOf(cube);
  const net = unfold(solid.planes);
  const [x0, y0, w, h] = net.box, pad = 0.12 * Math.max(w, h);
  const to = (v) => [(v[0] - x0 + pad) * UNIT, (v[1] - y0 + pad) * UNIT];
  const faceOf = (normal) => net.faces.findIndex((f) => near(f.normal, normal, 1e-4));
  const where = (c) => turn(c.m, c.home);
  const homes = cube.cubies.map((c) => c.home);
  const at = homes.map((home) => cube.cubies.find((c) => near(where(c), home, 1e-4)));
  const stickers = [];
  const heights = [];
  cube.cubies.forEach((slot, s) => {
    const occupant = at[s];
    if (!occupant) return;
    const shown = solid.faces(occupant).filter((f) => f.color).map((f) => ({ f, n: turn(occupant.m, f.normal) }));
    const places = solid.faces(slot).filter((f) => f.color && faceOf(f.normal) >= 0);
    const match = pair(places.map((face) => shown.map((s) => dot(s.n, face.normal))));
    places.forEach((face, i) => {
      const pick = shown[match[i]];
      const k = faceOf(face.normal);
      const points = (inset(face.points, face.normal, 0.05) || face.points).map((p) => to(net.place[k](p)));
      // A side of the solved shape that the piece now standing there does not cover.
      if (!pick) { stickers.push({ points, color: 'X' }); return; }
      const height = dot(pick.f.normal, pick.f.points[0]);
      heights.push(height);
      stickers.push({ points, color: pick.f.color, height });
    });
  });
  if (solid.metal) {
    const low = Math.min(...heights), high = Math.max(...heights);
    for (const s of stickers) s.light = 0.5 + 0.5 * (high > low ? (s.height - low) / (high - low) : 1);
  }
  for (const s of stickers) delete s.height;
  return {
    width: (w + 2 * pad) * UNIT, height: (h + 2 * pad) * UNIT,
    faces: net.faces.map((f, k) => f.points.map((p) => to(net.place[k](p)))), stickers,
  };
}

// The Square-1 as it stands now: the top seen from above (front down), the bottom seen from below
// (front up), and below them every side rolled out into a strip, from the back round by the left,
// the front and the right to the back again.
function square1Net(cube) {
  const faces = [];
  for (const c of cube.cubies)
    for (const f of c.faces)
      if (f.color) faces.push({ points: f.points.map((p) => turn(c.m, p)), normal: turn(c.m, f.normal), color: f.color });
  const stickers = [], gap = 0.5, side = 2, strip = 8;
  const top = [strip / 4 - side / 2 + 0.5, 0], bottom = [strip * 3 / 4 - side / 2 - 0.5, 0], band = side + gap;
  const R = 4 / Math.PI; // a side of the box (a quarter of the way round) is 2 wide on the strip
  for (const f of faces) {
    const points = inset(f.points, f.normal, 0.04) || f.points;
    if (f.normal[1] > 0.9) stickers.push({ points: points.map((p) => [top[0] + 1 + p[0], top[1] + 1 + p[2]]), color: f.color });
    else if (f.normal[1] < -0.9) stickers.push({ points: points.map((p) => [bottom[0] + 1 + p[0], bottom[1] + 1 - p[2]]), color: f.color });
    else {
      const mid = middleOf(f.points), a0 = Math.atan2(mid[0], mid[2]);
      const flat = points.map((p) => {
        let a = Math.atan2(p[0], p[2]);
        while (a - a0 > Math.PI) a -= 2 * Math.PI;
        while (a - a0 < -Math.PI) a += 2 * Math.PI;
        return [strip / 2 + a * R, band + 1 - p[1]];
      });
      for (const shift of [-strip, 0, strip]) {
        const moved = flat.map(([x, y]) => [x + shift, y]);
        if (moved.some(([x]) => x > 0 && x < strip)) stickers.push({ points: moved, color: f.color, clip: true });
      }
    }
  }
  const pad = 0.4;
  const to = ([x, y]) => [(x + pad) * UNIT, (y + pad) * UNIT];
  const square = ([x, y]) => [[x, y], [x + side, y], [x + side, y + side], [x, y + side]].map(to);
  return {
    width: (strip + 2 * pad) * UNIT, height: (band + side + 2 * pad) * UNIT,
    faces: [square(top), square(bottom), [[0, band], [strip, band], [strip, band + side], [0, band + side]].map(to)],
    stickers: stickers.map((s) => ({ ...s, points: s.points.map(to) })),
    strip: [[0, band], [strip, band + side]].map(to),
  };
}
