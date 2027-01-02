// Any puzzle laid flat. The solid the puzzle has when solved is cut open along some of its edges and
// unfolded into the plane; every face of a piece is drawn where it lies on that solid, in the colour
// of the piece standing there now. A puzzle whose shape changes as it turns (Axis, Fisher, a
// Mastermorphix…) is drawn on its solved shape all the same: each place shows the colour of the side
// of the piece now in it that points the way that place faces. A Square-1 changes shape too much for
// that and is drawn as players draw it: its top and its bottom seen from above and below, and its
// sides rolled out into one strip.

import { SHAPES, pieceFaces, cell, inset, twistOf, spin } from './shapes.js';
import { halvesOf } from './twisty.js';
import { markOn, sideKey } from './marks.js';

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

// A mirror puzzle's pieces are of different sizes, so a piece that has turned does not stand on the very
// point where the one before it stood: its place is told by the sides of the cuts it lies on.
const spotOf = (cuts) => (c) => cuts.reduce((at, { n, d }) => add(at, scale(n, dot(c.home, n) > d ? 1 : -1)), [0, 0, 0]);

// The six faces of a cube three pieces wide.
const BOX = [0, 1, 2].flatMap((a) => [1, -1].map((side) => ({ n: [0, 1, 2].map((i) => (i === a ? side : 0)), d: 1.5, color: 'X' })));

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
    // A ghost cube is unfolded whole: every piece turned back with its layer (shapes.js: twist).
    const whole = !shape.twist ? null : (cubie) => {
      const back = -twistOf(shape, cubie.home);
      return faces(cubie).map((f) => ({ ...f, normal: spin(f.normal, back), points: f.points.map((p) => spin(p, back)) }));
    };
    return { planes: shape.planes, faces, whole, metal: !!shape.metal, silver: !!shape.silver };
  }
  // A Gear Cube or a Mixup Cube: a cube whose pieces do not always lie flat on its faces (see bentNet).
  if (cube.gear || cube.mixup) return { planes: BOX, faces: (cubie) => cubie.faces, tilting: true };
  if (cube.alone) return null; // a Clock (see clockNet)
  if (cube.twisty) return { planes: cube.def.planes, faces: (cubie) => cubie.faces, metal: !!cube.def.metal, spot: cube.def.metal ? spotOf(cube.def.cuts) : null };
  return null;
}

// A Rubik's Clock laid flat: its two sides next to each other, the one now in front on the left and the one
// behind on the right, each as seen from straight in front of it. { width, height, radius (of a side), dial (of
// a clock face), sides: [{ side, x, y, dials: [{ x, y, hour, index }] }] }, in units of the drawing.
export function clockNet(cube) {
  const radius = 2.35 * UNIT, dial = 0.5 * UNIT, step = 1.3 * UNIT, pad = 6, top = 14;
  const sides = [cube.flip, 1 - cube.flip].map((side, k) => {
    const x = pad + radius + k * (2 * radius + 2 * pad), y = top + radius;
    return { side, x, y, dials: Array.from({ length: 9 }, (_, i) => (
      { x: x + ((i % 3) - 1) * step, y: y + (Math.floor(i / 3) - 1) * step, hour: cube.dial(side, i).r, index: side * 9 + i })) };
  });
  return { width: 4 * radius + 4 * pad, height: top + 2 * radius + pad, radius, dial, sides };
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
  // Sides that face just as the places do need no search (the core of a Redi Dodecahedron has twelve).
  const exact = score.map((row) => row.findIndex((v) => v > 1 - 1e-6));
  if (!exact.includes(-1) && new Set(exact).size === rows) return exact;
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

// What a place painted ({ slot, dir, color }) asks of the piece that stands there, read just as netOf
// draws it: a function of the piece and its turn that says whether the colour is seen. For a side
// clicked in 3D (side: true, see netStickerOf) that side itself, or the one nearest to it, is meant.
export function asks(cube, { slot, dir, color, side }) {
  const solid = solidOf(cube), facesOf = solid.whole || solid.faces;
  const shown = (c, m) => facesOf(c).filter((f) => f.color).map((f) => ({ n: turn(m, f.normal), color: f.color }));
  if (!side) {
    const faces = unfold(solid.planes).faces, owner = cube.cubies.find((c) => near(c.home, slot, 1e-4));
    const places = (owner ? facesOf(owner) : []).filter((f) => f.color && faces.some((x) => near(x.normal, f.normal, 1e-4))).map((f) => f.normal);
    const at = places.findIndex((n) => near(n, dir, 1e-4));
    if (at >= 0) return (c, m) => {
      const list = shown(c, m), one = list[pair(places.map((n) => list.map((s) => dot(s.n, n))))[at]];
      return !!one && one.color === color;
    };
  }
  return (c, m) => {
    const best = shown(c, m).reduce((a, s) => (!a || dot(s.n, dir) > dot(a.n, dir) ? s : a), null);
    return !!best && dot(best.n, dir) > 0.5 && best.color === color;
  };
}

// Everything to draw, in units of the drawing: { width, height, faces: [[x, y]…], stickers:
// [{ points, color, light, slot, dir, key }], strip? } — light (0.5…1) only on a mirror puzzle, whose pieces differ
// by height, not colour: the further out a side stands, the lighter. slot and dir say where the
// sticker is: the place of the piece and the way that side faces (see repaint); key names the side
// (sideKey in marks.js), on a mirror puzzle.
export function netOf(cube) {
  if (cube.def && (cube.def.square1 || cube.def.layers)) return square1Net(cube);
  const solid = solidOf(cube);
  const net = unfold(solid.planes);
  const facesOf = solid.whole || solid.faces;
  const [x0, y0, w, h] = net.box, pad = 0.12 * Math.max(w, h);
  const to = (v) => [(v[0] - x0 + pad) * UNIT, (v[1] - y0 + pad) * UNIT];
  const faceOf = (normal) => net.faces.findIndex((f) => near(f.normal, normal, 1e-4));
  const spot = solid.spot || ((c) => c.home);
  const where = (c) => turn(c.m, spot(c));
  const homes = cube.cubies.map(spot);
  const at = homes.map((home) => cube.cubies.find((c) => near(where(c), home, 1e-4)));
  const stickers = [];
  const heights = [];
  // A glued puzzle (Bicube): its blocks do not keep to places of one shape, so every side of every
  // piece is drawn where it now stands, with no place to paint.
  if (cube.twisty && cube.def.glued)
    cube.cubies.forEach((c) => facesOf(c).filter((f) => f.color).forEach((f) => {
      const normal = turn(c.m, f.normal), k = faceOf(normal);
      if (k < 0) return;
      const own = f.sticker || inset(f.points, f.normal, 0.05) || f.points;
      stickers.push({ points: own.map((p) => to(net.place[k](turn(c.m, p)))), color: f.color });
    }));
  else if (cube.bent || solid.tilting) return bentNet(cube, solid, net);
  else cube.cubies.forEach((slot, s) => {
    const occupant = at[s];
    if (!occupant) return;
    const shown = facesOf(occupant).filter((f) => f.color).map((f) => ({ f, n: turn(occupant.m, f.normal) }));
    const places = facesOf(slot).filter((f) => f.color && faceOf(f.normal) >= 0);
    const match = pair(places.map((face) => shown.map((s) => dot(s.n, face.normal))));
    places.forEach((face, i) => {
      const pick = shown[match[i]];
      const k = faceOf(face.normal);
      const points = (face.sticker || inset(face.points, face.normal, 0.05) || face.points).map((p) => to(net.place[k](p)));
      // A side of the solved shape that the piece now standing there does not cover.
      const place = { slot: slot.home, dir: face.normal };
      if (!pick) { stickers.push({ points, color: 'X', ...place }); return; }
      const height = dot(pick.f.normal, pick.f.points[0]);
      heights.push(height);
      stickers.push({ points, color: pick.f.color, height, mark: markOn(occupant, pick.f), ...place, ...(solid.metal ? { key: sideKey(cube.cubies.indexOf(occupant), pick.f.normal) } : {}) });
    });
  });
  if (solid.metal) {
    const low = Math.min(...heights), high = Math.max(...heights);
    // (a place its piece does not cover, on a ghost cube, has no height and stays grey)
    for (const s of stickers) if (s.height !== undefined) s.light = 0.5 + 0.5 * (high > low ? (s.height - low) / (high - low) : 1);
  }
  for (const s of stickers) delete s.height;
  return {
    width: (w + 2 * pad) * UNIT, height: (h + 2 * pad) * UNIT,
    faces: net.faces.map((f, k) => f.points.map((p) => to(net.place[k](p)))), stickers, silver: !!solid.silver,
  };
}

// A puzzle out of shape: its pieces stand out over the edges of its faces, so the faces are drawn further apart
// and every side of every piece where it now stands, the ones further out on top; there is no place to paint.
// tilting: a piece may lean, so each side is drawn as it looks from straight in front of the face, on
// every face the piece stands at that it leans towards (a middle of a Mixup Cube on an edge: on two).
const APART = 1.4;
function bentNet(cube, solid, net) {
  const mean = (list) => [0, 1].map((k) => list.reduce((sum, p) => sum + p[k], 0) / list.length);
  const flat = net.faces.map((f, k) => f.points.map((p) => net.place[k](p)));
  const away = flat.map((points) => mean(points).map((v) => v * (APART - 1)));
  const moved = (k, p) => [p[0] + away[k][0], p[1] + away[k][1]];
  // Seen straight at each face, beyond its edges too, where net.place folds a point back: along its first
  // side, and across it to the side the face lies on.
  const onto = net.faces.map(({ points: [a, b, c] }, k) => {
    const [A, B, C] = flat[k], e = unit(sub(b, a)), E = unit([B[0] - A[0], B[1] - A[1], 0]);
    const up = sub(sub(c, a), scale(e, dot(sub(c, a), e))), n = unit(up);
    const s = dot(sub(c, a), e), N = [0, 1].map((i) => (C[i] - A[i] - s * E[i]) / Math.hypot(...up));
    return (p) => { const d = sub(p, a); return [0, 1].map((i) => A[i] + dot(d, e) * E[i] + dot(d, n) * N[i]); };
  });
  const seenOn = (c, normal) => {
    if (!solid.tilting) return [net.faces.findIndex((x) => near(x.normal, normal, 1e-4))];
    const at = cube.position(c);
    return net.faces.flatMap((x, k) => (dot(x.normal, normal) > 0.3 && dot(x.normal, at) > 0.5 ? [k] : []));
  };
  const stickers = cube.cubies.flatMap((c) => solid.faces(c).filter((f) => f.color).flatMap((f) => {
    const normal = turn(c.m, f.normal);
    const points = (f.sticker || inset(f.points, f.normal, 0.05) || f.points).map((p) => turn(c.m, p));
    return seenOn(c, normal).map((k) => ({
      points: points.map((p) => moved(k, onto[k](p))), color: f.color, mark: markOn(c, f),
      out: solid.tilting ? dot(middleOf(points), net.faces[k].normal) : dot(points[0], normal),
    }));
  })).sort((a, b) => a.out - b.out);
  const faces = flat.map((points, k) => points.map((p) => moved(k, p)));
  // Tilting pieces stand out and go back in at every turn: room is kept for them, so the net stays put.
  const room = solid.tilting ? faces.flat().flatMap((p) => [-0.5, 0.5].map((r) => p.map((v) => v + r))) : [];
  const all = [...faces, ...stickers.map((s) => s.points), room].flat(), [low, high] = [Math.min, Math.max].map((of) => [0, 1].map((k) => of(...all.map((p) => p[k]))));
  const pad = 0.04 * Math.max(high[0] - low[0], high[1] - low[1]);
  const to = (points) => points.map((p) => p.map((v, k) => (v - low[k] + pad) * UNIT));
  return {
    width: (high[0] - low[0] + 2 * pad) * UNIT, height: (high[1] - low[1] + 2 * pad) * UNIT,
    faces: faces.map(to), stickers: stickers.map(({ points, color, mark }) => ({ points: to(points), color, mark })), silver: false,
  };
}

// The Square-1 as it stands now: the top seen from above (front down), the bottom seen from below
// (front up), and below them every side rolled out into a strip, from the back round by the left,
// the front and the right to the back again.
function square1Net(cube) {
  const faces = [];
  for (const c of cube.cubies)
    for (const f of c.faces)
      if (f.color) faces.push({ points: f.points.map((p) => turn(c.m, p)), normal: turn(c.m, f.normal), color: f.color, slot: turn(c.m, c.home) });
  const stickers = [], gap = 0.5, side = 2, strip = 8;
  const top = [strip / 4 - side / 2 + 0.5, 0], bottom = [strip * 3 / 4 - side / 2 - 0.5, 0], band = side + gap;
  const R = 4 / Math.PI; // a side of the box (a quarter of the way round) is 2 wide on the strip
  for (const f of faces) {
    const points = inset(f.points, f.normal, 0.04) || f.points;
    const place = { slot: f.slot, dir: f.normal };
    if (f.normal[1] > 0.9) stickers.push({ points: points.map((p) => [top[0] + 1 + p[0], top[1] + 1 + p[2]]), color: f.color, ...place });
    else if (f.normal[1] < -0.9) stickers.push({ points: points.map((p) => [bottom[0] + 1 + p[0], bottom[1] + 1 - p[2]]), color: f.color, ...place });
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
        if (moved.some(([x]) => x > 0 && x < strip)) stickers.push({ points: moved, color: f.color, clip: true, ...place });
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

// ---------- painting on the net ----------

const times = (a, b) => [0, 1, 2].flatMap((i) => [0, 1, 2].map((j) => a[3 * i] * b[j] + a[3 * i + 1] * b[3 + j] + a[3 * i + 2] * b[6 + j]));
const flip = (m) => [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]]; // the inverse of a rotation
// The 24 ways a cube can be turned: what the pieces of a shape mod (a 3x3 inside) can stand in.
export const CUBE_TURNS = (() => {
  const list = [[1, 0, 0, 0, 1, 0, 0, 0, 1]];
  for (let i = 0; i < list.length; i++)
    for (const g of [[1, 0, 0, 0, 0, -1, 0, 1, 0], [0, 0, 1, 0, 1, 0, -1, 0, 0]]) {
      const m = times(g, list[i]);
      if (!list.some((o) => near(o, m, 1e-9))) list.push(m);
    }
  return list;
})();

// Whether the stickers of the net can be painted: not on a mirror puzzle, which has one colour.
// Nor on a glued one (Bicube) or a tilting one, whose stickers have no place of their own.
export const paintable = (cube) => { const solid = solidOf(cube); return !!solid && !solid.metal && !solid.tilting && !(cube.twisty && cube.def.glued); };

// The colours the puzzle's pieces carry, in the order first met.
export function colorsOf(cube) {
  const solid = solidOf(cube), seen = [];
  if (solid) for (const c of cube.cubies) for (const f of solid.faces(c)) if (f.color && !seen.includes(f.color)) seen.push(f.color);
  return seen;
}

// Whether piece c, turned so (m), stands in the place slot. A half of the middle layer of a Square-1 is not
// as wide on both sides of its cut: turned over, its middle lies elsewhere, but it is in the same place.
function standsIn(cube, c, m, slot) {
  if (near(turn(m, c.home), slot, 1e-4)) return true;
  if (!cube.def || !cube.def.square1 || Math.abs(slot[1]) > 0.2) return false;
  const { left, right, over } = halvesOf(cube.kind), i = cube.cubies.indexOf(c);
  return (i === (slot[0] > 0 ? right : left)) && [0, i === right ? over : 0].some((r) => near(cube.built.group[r], m, 1e-6));
}

// A sticker of the net (from netOf) painted colour. A piece's colours belong together, so the piece
// that shows colour there is brought to that place, turned so, and the piece standing there takes
// its old place; of the pieces and turns that do it, the one that keeps most of the place's other
// colours wins, and the piece already there if it can (it is only turned).
// ok(cube), when given, says whether a state can still be solved: a change that would leave the
// puzzle out of reach of any turns is then mended first by the way the piece that was there is
// turned, then by turning one more piece where it stands, then by sending the piece that was there
// on to a third piece's place and that one to the free place. When nothing keeps it in reach the
// change is not made and 'unsolvable' comes back ('unsure' when find could not tell; the middle of a
// Square-1 has two states, both tried here, so there it is never 'unsure') — unless the
// puzzle was out of reach already (read wrong from photos), when the plain change is made. Returns true
// when something changed, false when the puzzle has no such piece.
// pins: the places painted before ({ slot, dir, color }); a change that keeps them all is looked for
// first, so that a puzzle can be entered colour by colour; when none is found, few of them give way.
// find(pins, ms), when given, brings the puzzle to a state in reach that shows them (reachWith in
// core/reach.js), for when none of the changes above does; ms: the time it may take (none given: its
// own). It returns true, false (there is none) or null (not known).
const LAST = 3000; // ms for the search before a colour is refused
const SPARE = 300; // ms for looking which change loses the fewest places, and as long again for the search
export function repaint(cube, sticker, color, ok = null, { pins = [], find = null } = {}) {
  const solid = solidOf(cube);
  if (!solid || solid.metal || !sticker || !sticker.slot || sticker.color === color) return false;
  const wasOk = !ok || ok(cube);
  const group = cube.twisty ? cube.built.group : CUBE_TURNS;
  const posOf = (c) => turn(c.m, c.home);
  const here = cube.cubies.find((c) => standsIn(cube, c, c.m, sticker.slot));
  const showing = (c, m) => solid.faces(c).filter((f) => f.color).map((f) => ({ n: turn(m, f.normal), color: f.color }));
  const facing = (list, dir) => {
    let best = null;
    for (const s of list) if (!best || dot(s.n, dir) > dot(best.n, dir)) best = s;
    return best && dot(best.n, dir) > 0.5 ? best : null;
  };
  const coloured = (c) => solid.faces(c).filter((f) => f.color).length;
  const now = here ? showing(here, here.m).filter((s) => dot(s.n, sticker.dir) < 0.5) : [];
  const options = [], wanted = asks(cube, { ...sticker, color });
  for (const p of cube.cubies) {
    if (!coloured(p)) continue;
    for (const g of group) {
      if (!standsIn(cube, p, g, sticker.slot)) continue;
      if (!wanted(p, g)) continue;
      const shown = showing(p, g);
      const kept = now.filter((s) => { const o = facing(shown, s.n); return o && o.color === s.color; }).length;
      options.push({ score: 2 * kept + (p === here ? 1 : 0), p, g });
    }
  }
  options.sort((a, b) => b.score - a.score);
  const saved = cube.cubies.map((c) => c.m), state = cube.twisty ? cube.state : null;
  const undo = () => (cube.twisty ? cube.setState(state) : cube.cubies.forEach((c, i) => { c.m = saved[i]; }));
  const apply = (moves) => {
    if (cube.twisty) {
      const next = cube.state;
      for (const [c, m] of moves) next[cube.cubies.indexOf(c)] = group.indexOf(m);
      cube.setState(next);
    } else for (const [c, m] of moves) c.m = m.slice();
  };
  const seen = (slot, asked) => {
    const c = cube.cubies.find((q) => standsIn(cube, q, q.m, slot));
    return !!c && asked(c, c.m);
  };
  const shows = () => seen(sticker.slot, wanted);
  // Turns that bring a piece from its home to a place, the one closest to want first.
  const toward = (c, place, want) => {
    const list = group.filter((x) => near(turn(x, c.home), place, 1e-4));
    if (want) list.sort((a, b) => (near(b, want, 1e-6) ? 1 : 0) - (near(a, want, 1e-6) ? 1 : 0));
    return list;
  };
  const same = (a, b) => near(a.slot, b.slot, 1e-4) && near(a.dir, b.dir, 1e-4);
  let kept = pins.filter((pin) => !same(pin, sticker)).map((pin) => ({ pin, asked: asks(cube, pin) })), fallback = null;
  const attempt = (moves) => {
    apply(moves);
    if (!kept.every(({ pin, asked }) => seen(pin.slot, asked))) { undo(); return false; }
    // Whether it can be solved is the quicker question, so it is asked first.
    const reach = !ok || ok(cube);
    if (reach && shows()) return true;
    if (!reach && !fallback && shows()) fallback = moves;
    undo();
    return false;
  };
  // The first changes tried: the piece brought there, and the piece that was there sent where it stood.
  const plans = [];
  for (const { p, g } of options.slice(0, 12)) {
    if (!here || p === here) { plans.push({ p, g, moves: [[p, g]], from: null }); continue; }
    // The piece standing there goes where p stood, turned the way p was turned on its way there.
    const to = posOf(p), hs = toward(here, to, times(times(p.m, flip(g)), here.m));
    if (hs.length) plans.push({ p, g, moves: [[p, g], [here, hs[0]]], from: to, hs });
  }
  let unsure = false;
  const search = (ms) => {
    if (!find || !wasOk || !options.length) return false;
    const got = find([...kept.map((k) => k.pin), { slot: sticker.slot, dir: sticker.dir, color, side: sticker.side }], ms);
    if (got && shows()) return true;
    unsure = got === null;
    undo();
    return false;
  };
  const mend = (attempt) => {
    for (const plan of plans) if (attempt(plan.moves)) return true;
    if (!ok) return false;
    for (const plan of plans.slice(0, 4)) {
      // The piece that was there turned another way where it lands.
      for (const h of (plan.hs || []).slice(1)) if (attempt([[plan.p, plan.g], [here, h]])) return true;
      // One more piece turned where it stands.
      const moved = new Set(plan.moves.map(([c]) => c));
      for (const q of cube.cubies) {
        if (moved.has(q) || !coloured(q)) continue;
        for (const t of toward(q, posOf(q))) if (!near(t, q.m, 1e-6) && attempt([...plan.moves, [q, t]])) return true;
      }
      // The piece that was there goes on to a third piece's place, and that piece to the free place.
      if (!plan.from) continue;
      for (const q of cube.cubies) {
        if (moved.has(q) || coloured(q) !== coloured(here)) continue;
        for (const h of toward(here, posOf(q)))
          for (const t of toward(q, plan.from)) if (attempt([[plan.p, plan.g], [here, h], [q, t]])) return true;
      }
    }
    return false;
  };
  if (mend(attempt)) return true;
  if (kept.length) {
    if (search()) return true;
    // Some place painted before has to give way: of the changes above the one that loses the fewest is
    // taken, unless all but a single one of those it loses can be kept by the search.
    const all = kept, began = performance.now();
    let least = null;
    mend((moves) => {
      apply(moves);
      const lost = all.filter(({ pin, asked }) => !seen(pin.slot, asked));
      if ((!least || lost.length < least.lost.length) && shows()) {
        if (!ok || ok(cube)) least = { moves, lost };
        else fallback = fallback || moves;
      }
      undo();
      return !!least && (least.lost.length < 2 || performance.now() - began > SPARE);
    });
    if (least) {
      for (const one of least.lost.length > 1 ? least.lost : []) {
        if (performance.now() - began > 2 * SPARE) break;
        kept = all.filter((k) => k !== one);
        if (search(SPARE)) return true;
      }
      apply(least.moves);
      return true;
    }
    kept = [];
  }
  if (search(LAST)) return true;
  if (fallback && !wasOk) { apply(fallback); return true; }
  const half = cube.def && cube.def.square1 && Math.abs(sticker.slot[1]) < 0.2;
  return fallback ? (unsure && !half ? 'unsure' : 'unsolvable') : false;
}

// Whether the puzzle shows the colour of a pin ({ slot, dir, color, side }) at its place.
export function showing(cube, pin) {
  const c = cube.cubies.find((q) => standsIn(cube, q, q.m, pin.slot));
  return !!c && asks(cube, pin)(c, c.m);
}

// The sticker of the net a side of a piece seen in 3D stands for: ci the piece, normal the side's
// normal where the piece is at home. On a scrambled shape mod a side can stand where the net has no
// square, or one of another side: then the side itself, in the same form (side: true).
export function netStickerOf(cube, ci, normal) {
  const c = cube.cubies[ci];
  if (!c) return null;
  const slot = turn(c.m, c.home), dir = turn(c.m, normal);
  const own = solidOf(cube).faces(c).filter((f) => f.color).find((f) => near(f.normal, normal, 1e-3));
  if (!own) return null;
  let best = null;
  for (const s of netOf(cube).stickers)
    if (s.slot && near(s.slot, slot, 1e-4) && (!best || dot(s.dir, dir) > dot(best.dir, dir))) best = s;
  return best && dot(best.dir, dir) > 0.999 && best.color === own.color ? best : { slot, dir, color: own.color, side: true };
}
