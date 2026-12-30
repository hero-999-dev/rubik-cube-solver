// What photos of a puzzle can show, worked out from the puzzle's own model: its pieces as coloured
// flat faces, the rotations they can stand at, and for every outer face of the solid the stickers
// that lie on it, drawn flat as a photo taken straight at that face would show them. Made for the
// puzzles of twisty.js and for the 3x3 cubes whose pieces are told apart by more than their colours
// (void: no centres to see; super: centres that show which way they are turned).
//
// A place is where a piece stands when the puzzle is solved; a slot is one sticker of a place. A
// photo shows the slots of one face. Which piece stands at a place, turned which way, decides the
// colour of each of its slots: the candidates of a place are all the (piece, rotation) that fit it.

import { Twisty, TWISTY } from './twisty.js';
import { Cube, NORMALS, DEFAULT_COLORS } from './cube.js';
import { inset } from './shapes.js';
import { hullArea } from './stickers.js';

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const carry = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
const times = (a, b) => {
  const out = new Array(9);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) out[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j];
  return out;
};
const close = (a, b, by = 1e-4) => Math.abs(a[0] - b[0]) < by && Math.abs(a[1] - b[1]) < by && Math.abs(a[2] - b[2]) < by;
const middle = (points) => points.reduce((s, p) => s.map((v, i) => v + p[i] / points.length), [0, 0, 0]);
const area2 = (poly) => {
  let a = 0;
  for (let i = 0; i < poly.length; i++) { const p = poly[i], q = poly[(i + 1) % poly.length]; a += p[0] * q[1] - p[1] * q[0]; }
  return Math.abs(a) / 2;
};

// The middle of a flat shape by its area, which is where a photo's patch has its middle: the corners' own
// mean lies elsewhere on a sticker with a curved side, whose corners crowd along the curve.
const weight = (poly) => {
  let a = 0, x = 0, y = 0;
  poly.forEach((p, i) => { const q = poly[(i + 1) % poly.length], c = p[0] * q[1] - p[1] * q[0]; a += c; x += (p[0] + q[0]) * c; y += (p[1] + q[1]) * c; });
  return [x / (3 * a), y / (3 * a)];
};
// How much of the tightest outline round a shape the shape fills: 1, or less for one with a side curved inwards.
export const fullness = (poly) => area2(poly) / hullArea(poly);

// Kinds of the cube family read here.
export const CUBE_KINDS = ['void', 'super'];
// (A puzzle marked noPhotos in core/twisty.js is set by hand: the 24 wedges of a Square-2 are too narrow to read, say.)
export const canRead = (kind) => (!!TWISTY[kind] && !TWISTY[kind].noPhotos) || CUBE_KINDS.includes(kind);
// The boxes whose sides are not all alike. The pattern of their smaller faces lies on part of a bigger
// one too, and photos of them often fit more than one real puzzle (core/shots.js).
export const BOXES = ['tower', 'domino', 'cuboid334', 'cuboid344', 'cuboid355'];
// Every box read from a photo of each face: those, and the ones read in no other way.
export const BOX_SHOTS = [...BOXES, 'cuboid123', 'cuboid224', 'cuboid234', 'cuboid445'];

// The 24 turns of a cube, as matrices.
function cubeTurns() {
  const q = [[1, 0, 0, 0, 0, -1, 0, 1, 0], [0, 0, 1, 0, 1, 0, -1, 0, 0], [0, -1, 0, 1, 0, 0, 0, 0, 1]];
  const out = [[1, 0, 0, 0, 1, 0, 0, 0, 1]];
  for (let i = 0; i < out.length; i++)
    for (const t of q) {
      const m = times(t, out[i]);
      if (!out.some((o) => o.every((v, k) => v === m[k]))) out.push(m);
    }
  return out;
}

// The pieces of a kind: [{ home, faces: [{ normal, color, points, mid }] (coloured ones only) }],
// the rotations, and how a state (one rotation index per piece) is put on the puzzle object.
// at: a state whose shape is taken as home (a Square-1 out of cube shape): every piece stands as
// that state has it, and a rotation read is one from there.
function partsOf(kind, at = null) {
  if (TWISTY[kind]) {
    const t = new Twisty(kind);
    const { group, mul, pieces, def, turns } = t.built;
    const parts = pieces.map((p, i) => {
      const g = at ? group[at[i]] : null, move = (v) => (g ? carry(g, v) : v);
      return {
        home: move(p.home),
        faces: p.faces.filter((f) => f.color).map((f) => {
          const points = f.points.map(move);
          return { normal: move(f.normal), color: f.color, points, mid: middle(points), ...(f.sticker && { sticker: f.sticker.map(move) }) };
        }),
      };
    });
    // Pieces the turns that solve it never carry away from home stay at home on every puzzle.
    const still = pieces.map((p, i) => {
      let fixed = true, moved = false;
      for (const key of def.solve.length ? def.solve : Object.keys(turns)) {
        const turn = turns[key];
        if (!turn.hit[i][0]) continue;
        moved = true;
        for (const g of Object.values(turn.g)) if (!close(carry(group[g], p.home), p.home)) fixed = false;
      }
      return !moved ? 'still' : fixed ? 'home' : null;
    });
    return {
      parts, group, mul, still, margin: 0.055,
      make: () => new Twisty(kind),
      load: (puzzle, rs) => puzzle.setState(rs),
    };
  }
  const group = cubeTurns();
  const index = (m) => group.findIndex((g) => g.every((v, k) => Math.abs(v - m[k]) < 1e-9));
  const mul = group.map((a) => group.map((b) => index(times(a, b))));
  const cube = new Cube(3, kind);
  const parts = cube.cubies.map((c) => ({
    home: c.home,
    centre: c.stickers.length === 1,
    faces: (kind === 'void' && c.stickers.length === 1) ? [] : c.stickers.map((s) => {
      const n = s.normal, mid = c.home.map((v, i) => v + n[i]);
      const a = Math.abs(n[0]) ? [0, 1, 0] : [1, 0, 0];
      const b = cross(n, a);
      const points = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([x, y]) => mid.map((v, i) => v + x * a[i] + y * b[i]));
      return { normal: n, color: DEFAULT_COLORS[Object.keys(NORMALS).find((f) => NORMALS[f].every((v, i) => v === n[i]))], points, mid };
    }),
  }));
  // The centres of a 3x3 never leave their places.
  const still = parts.map((p) => (p.centre ? 'home' : null));
  return {
    parts, group, mul, still, margin: 0.14,
    make: () => new Cube(3, kind),
    load: (puzzle, rs) => { puzzle.cubies.forEach((c, i) => { c.m = group[rs[i]].slice(); }); },
  };
}

const built = new Map(), shaped = [];

// Everything about photos of a kind, worked out once:
//   parts, group, mul, still (per piece: 'still' never moves, 'home' never leaves its place),
//   planes: [{ n, u, v, slots: [{ place, face, mid, xy, poly, area }] }] — xy and poly as a photo
//     taken straight at the face shows them, x to the right and y down, in the puzzle's own units,
//   places: [{ piece, slots: [[plane, slot]], fits: [{ piece, r, colors: per slot }] }],
//   classes: [{ planes, ref, spots: [{ plane, perm, id }] }] — faces that look alike in a photo; a
//     spot is one way a photo of the class can lie on the puzzle (perm[k]: the slot of the plane
//     that the ref's slot k lands on); spots with the same id are the same up to turning the whole
//     puzzle,
//   counts: colour → how many stickers have it.
//   base: the state taken as home (see partsOf), or null.
// A model with a base has the faces of the puzzle at home, and each sticker is drawn on the face
// it looks most towards, slanted as a photo taken straight at that face shows it.
export function photoModel(kind, at = null) {
  const key = at ? kind + ':' + at.join(',') : kind;
  if (built.has(key)) return built.get(key);
  const { parts, group, mul, still, margin, make, load } = partsOf(kind, at);
  const normals = [];
  if (at) normals.push(...photoModel(kind).planes.map((pl) => pl.n));
  else for (const p of parts) for (const f of p.faces) if (!normals.some((n) => close(n, f.normal))) normals.push(f.normal);
  const facing = (n) => normals.reduce((best, m, i) => (dot(m, n) > dot(normals[best], n) ? i : best), 0);
  const planes = normals.map((n) => {
    const u = unit(Math.abs(n[1]) > 0.999 ? [1, 0, 0] : cross([0, 1, 0], n));
    return { n, u, v: cross(n, u), slots: [] };
  });
  const flat = (plane, p) => [dot(p, plane.u), -dot(p, plane.v)];
  const places = [];
  parts.forEach((p, i) => {
    if (!p.faces.length) return;
    const place = { piece: i, slots: [], fits: [] };
    p.faces.forEach((f, k) => {
      const pi = at ? facing(f.normal) : planes.findIndex((pl) => close(pl.n, f.normal));
      const plane = planes[pi];
      const sticker = f.sticker || inset(f.points, f.normal, margin) || f.points;
      const poly = sticker.map((q) => flat(plane, q));
      plane.slots.push({ place: places.length, face: k, mid: f.mid, xy: weight(poly), poly, area: area2(poly) });
      place.slots.push([pi, plane.slots.length - 1]);
    });
    places.push(place);
  });
  // A model with a base: what a photo straight at each face shows, slanted stickers of the faces
  // beside it too (shown, not read: they tell the shape).
  if (at)
    for (const plane of planes) {
      plane.seen = [];
      parts.forEach((p, j) => p.faces.forEach((f) => {
        if (dot(f.normal, plane.n) < 0.2) return;
        const sticker = f.sticker || inset(f.points, f.normal, margin) || f.points;
        const poly = sticker.map((q) => flat(plane, q));
        plane.seen.push({ piece: j, xy: flat(plane, f.mid), poly, area: area2(poly) });
      }));
    }
  // The candidates of each place.
  for (const place of places) {
    const mids = place.slots.map(([pi, si]) => planes[pi].slots[si].mid);
    const home = parts[place.piece].home;
    parts.forEach((p, j) => {
      if (p.faces.length !== mids.length) return;
      const seen = new Set();
      group.forEach((g, r) => {
        if (!close(carry(g, p.home), home, 1e-3)) return;
        const colors = new Array(mids.length);
        for (const f of p.faces) {
          const at = carry(g, f.mid);
          const k = mids.findIndex((m) => close(m, at, 1e-3));
          if (k < 0 || colors[k]) return;
          colors[k] = f.color;
        }
        // Rotations that leave the piece looking the same are one candidate, but for the centres
        // of a super cube: they show which way they are turned.
        const sig = colors.join('');
        if (!(kind === 'super' && p.centre) && seen.has(sig)) return;
        seen.add(sig);
        place.fits.push({ piece: j, r, colors });
      });
    });
  }
  // Faces that look alike, and the ways a photo of one lies on another.
  const turnsBetween = (a, b) => {
    if (a.slots.length !== b.slots.length) return [];
    const far = a.slots.reduce((x, s) => (Math.hypot(...s.xy) > Math.hypot(...x.xy) ? s : x), a.slots[0]);
    const r0 = Math.hypot(...far.xy);
    if (r0 < 1e-6) return [];
    const out = [];
    for (const s of b.slots) {
      if (Math.abs(Math.hypot(...s.xy) - r0) > 1e-3 || Math.abs(s.area - far.area) > 0.1 * far.area) continue;
      const t = Math.atan2(s.xy[1], s.xy[0]) - Math.atan2(far.xy[1], far.xy[0]);
      const c = Math.cos(t), sn = Math.sin(t);
      const perm = a.slots.map((q) => {
        const x = c * q.xy[0] - sn * q.xy[1], y = sn * q.xy[0] + c * q.xy[1];
        return b.slots.findIndex((o) => Math.abs(o.xy[0] - x) < 1e-3 && Math.abs(o.xy[1] - y) < 1e-3 && Math.abs(o.area - q.area) < 0.1 * q.area);
      });
      if (perm.every((k) => k >= 0) && new Set(perm).size === perm.length) out.push({ angle: t, perm });
    }
    return out;
  };
  const classes = [];
  planes.forEach((plane, pi) => {
    const home = classes.find((c) => turnsBetween(planes[c.ref], plane).length);
    if (home) home.planes.push(pi);
    else classes.push({ ref: pi, planes: [pi], spots: [] });
  });
  for (const c of classes) {
    for (const pi of c.planes)
      for (const { perm, angle } of turnsBetween(planes[c.ref], planes[pi])) c.spots.push({ plane: pi, perm, angle, id: -1 });
    // The same up to turning the whole puzzle: some rotation takes one's slots onto the other's.
    const at = (s, k) => planes[s.plane].slots[s.perm[k]].mid;
    c.spots.forEach((s, i) => {
      if (s.id >= 0) return;
      s.id = i;
      for (const o of c.spots.slice(i + 1))
        if (o.id < 0 && group.some((g) => s.perm.every((_, k) => close(carry(g, at(s, k)), at(o, k), 1e-3)))) o.id = i;
    });
  }
  const counts = {};
  for (const p of parts) for (const f of p.faces) counts[f.color] = (counts[f.color] || 0) + 1;
  const solid = Math.min(...planes.flatMap((pl) => pl.slots.map((s) => fullness(s.poly))));
  const model = { kind, solid, parts, group, mul, still, planes, places, classes, counts, make, load, base: at };
  if (at) {
    // Shapes are tried by the hundred: only the latest are kept.
    shaped.push(key);
    if (shaped.length > 300) built.delete(shaped.shift());
  }
  built.set(key, model);
  return model;
}

// ---------- the shapes of a Square-1 ----------
//
// A layer of a Square-1 is twelve steps of 30° round the middle: an edge takes one step, a corner
// two. A layer is written as the set of steps a piece starts on (bit u: step u, centred on u·30°,
// as the angle from +x towards +z); the gaps between starts are 1 (an edge) or 2 (a corner).

const gapsOf = (mask) => {
  const starts = [];
  for (let u = 0; u < 12; u++) if (mask & (1 << u)) starts.push(u);
  return starts.map((u, i) => ((starts[(i + 1) % starts.length] - u + 12) % 12) || 12);
};
const turnMask = (mask, by) => ((mask << by) | (mask >>> (12 - by))) & 0xfff;

// Every layer there can be, each turned every way: [{ mask, corners }].
export const SQ1_LAYERS = (() => {
  const out = [];
  for (let mask = 1; mask < 4096; mask++) {
    const gaps = gapsOf(mask);
    // Eight edges in all: a layer holds at least two corners.
    if (gaps.every((g) => g === 1 || g === 2) && gaps.filter((g) => g === 1).length <= 8) out.push({ mask, corners: gaps.filter((g) => g === 2).length });
  }
  return out;
})();
// The same up to turning: the least of its turns.
export const sq1Canon = (mask) => Math.min(...Array.from({ length: 12 }, (_, by) => turnMask(mask, by)));
export const sq1Turn = turnMask;

// A Square-1 state with the top layer `top` and the bottom layer `bottom` (masks, the bottom's
// steps by the same angles as the top's), the middle as at home; null when the two layers do not
// hold eight corners together. Which piece goes where is of no matter: it is a shape.
export function square1State(top, bottom) {
  const t = new Twisty('square1');
  const { group, pieces } = t.built;
  const pool = { 2: [1, 3, 5, 7, 9, 11, 13, 15], 1: [0, 2, 4, 6, 8, 10, 12, 14] };
  const state = pieces.map(() => 0);
  for (const [mask, ref] of [[top, { 2: 1, 1: 2 }], [bottom, { 2: 9, 1: 10 }]]) {
    const gaps = gapsOf(mask);
    let u = 0;
    while (!(mask & (1 << u))) u++;
    for (const g of gaps) {
      const j = pool[g].shift();
      if (j === undefined) return null;
      const h = pieces[ref[g]].home, r = Math.hypot(h[0], h[2]);
      const a = ((u * 30 + (g === 2 ? 15 : 0)) * Math.PI) / 180;
      const want = [r * Math.cos(a), h[1], r * Math.sin(a)];
      const k = group.findIndex((m) => close(carry(m, pieces[j].home), want, 1e-3));
      if (k < 0) return null;
      state[j] = k;
      u = (u + g) % 12;
    }
  }
  return pool[2].length || pool[1].length ? null : state;
}

// ---------- the shapes of a Square-2 ----------
//
// Each layer is twelve wedges of 30° in any order: an edge (e), or half a corner, its point on the side
// that comes first (a) or last (b) going clockwise as seen from the layer's own outside. A layer is written as its
// twelve letters going that way; there are eight of each in all, and a wedge keeps its letter wherever it is.
let wedges = null;
function wedgesOf() {
  if (wedges) return wedges;
  const { group, pieces } = new Twisty('square2').built;
  wedges = { size: pieces.length, e: [], a: [], b: [] }; // per letter: [{ piece, at: 'layer,step' -> the rotation that brings it there }]
  pieces.forEach((p, j) => {
    if (Math.abs(p.home[1]) < 0.1) return; // the middle
    const cap = p.faces.find((f) => f.color && Math.abs(f.normal[1]) > 0.9), at = new Map();
    let letter;
    group.forEach((g, r) => {
      const up = Math.sign(carry(g, p.home)[1]), step = (q) => up * Math.atan2(q[2], q[0]) * 6 / Math.PI;
      const pts = cap.points.map((q) => carry(g, q)).filter((q) => Math.hypot(q[0], q[2]) > 0.5).sort((x, y) => Math.hypot(y[0], y[2]) - Math.hypot(x[0], x[2]));
      const ends = pts.map(step), far = ends[0], near = far + (((ends[1] - far) % 12) + 18) % 12 - 6, mid = (far + near) / 2;
      letter = Math.hypot(pts[0][0], pts[0][2]) < 1.2 ? 'e' : far > near ? 'b' : 'a';
      at.set(up + ',' + ((Math.round(mid) % 12) + 12) % 12, r);
    });
    wedges[letter].push({ piece: j, at });
  });
  return wedges;
}
// A state of these two layers, the middle as at home; null when there are not eight of each letter.
export function square2State(top, bottom) {
  const all = wedgesOf(), used = { e: 0, a: 0, b: 0 }, state = new Array(all.size).fill(0);
  for (const [layer, up] of [[top, 1], [bottom, -1]])
    for (let k = 0; k < 12; k++) {
      const one = all[layer[k]][used[layer[k]]++];
      if (!one) return null;
      state[one.piece] = one.at.get(up + ',' + k);
    }
  return state;
}
// A layer that goes with this one, in any order.
export const square2Other = (layer) => [...'eab'].map((c) => c.repeat(8 - layer.split(c).length + 1)).join('');
