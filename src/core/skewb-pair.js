// A Skewb from photos of two opposite corners. Each photo shows three faces whole, so the two show all
// thirty stickers and nothing is guessed. Pure; runs in the solver process (core/few-ask.js).
//
// The square sticker in the middle of a face stands on its tip: its tips lie at the middles of the face's
// edges. So where one of them lies in the photo tells where the whole face does, and three faces of one
// cube are three such stickers whose faces meet in a corner and whose tips meet on the edges between them.

import { resize, findQuads, solve } from './corner.js';
import { photoModel } from './layout.js';
import { shareColours, placePieces, settle, reachOf, lookOf } from './shots.js';

const LONG = 480;        // the photo's longer side while the stickers are looked for (pixels)
const MOST = 40;         // the largest patches tried as a middle sticker
const TIPS = [0.84, 0.88, 0.92, 0.96, 1]; // how far a tip may lie from the face's middle, the edge being 1
const OFF = 0.11;        // how far apart what should meet may lie, as a share of a face's side
const WRONG = 2;         // stickers that may fit no piece before the reading is not believed
const COST = 2;          // and how badly the colours may fit altogether

const far = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);

// The map of the plane that takes the four points `from` to `to`.
function plane(from, to) {
  const A = [], b = [];
  from.forEach(([x, y], i) => {
    const [u, v] = to[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v);
  });
  const s = solve(A, b);
  return s && (([x, y]) => { const d = s[6] * x + s[7] * y + 1; return [(s[0] * x + s[1] * y + s[2]) / d, (s[3] * x + s[4] * y + s[5]) / d]; });
}

// The face a patch would be the middle sticker of, its corners in the order of the patch's sides.
function faceOf(quad, tip) {
  const map = plane([[tip, 0], [0, tip], [-tip, 0], [0, -tip]], [0, 1, 2, 3].map((i) => quad[i]));
  if (!map) return null;
  const corners = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(map), mids = [[0, 1], [-1, 0], [0, -1], [1, 0]].map(map);
  const side = corners.reduce((s, c, i) => s + far(c, corners[(i + 1) % 4]), 0) / 4;
  return corners.flat().every(Number.isFinite) && side > 0 ? { map, corners, mids, side } : null;
}

// Two faces that meet: corner i of a and corner j of b are the photo's nearest corner, the edge that goes on
// from it in one is the edge that comes to it in the other (the patches all go round the same way).
function meet(a, i, b, j) {
  const side = Math.min(a.side, b.side);
  const at = far(a.corners[i], b.corners[j]) / side, mid = far(a.mids[i], b.mids[(j + 3) % 4]) / side;
  const end = far(a.corners[(i + 1) % 4], b.corners[(j + 3) % 4]) / side;
  return at < OFF && mid < OFF && end < 2 * OFF ? at + mid + end / 2 : null;
}

const area = (q) => q.reduce((s, p, i) => s + p[0] * q[(i + 1) % 4][1] - q[(i + 1) % 4][0] * p[1], 0) / 2;

// The three faces a photo shows, each meeting the next one round the corner: [{ map, corner }] or null.
function threeFaces(pic) {
  const quads = findQuads(pic).list.filter((q) => q.area > pic.w * pic.h / 400).sort((a, b) => b.area - a.area).slice(0, MOST)
    .map(({ quad }) => (area(quad) < 0 ? quad.slice().reverse() : quad));
  let best = null;
  for (const tip of TIPS) {
    const faces = quads.map((q) => faceOf(q, tip));
    const links = [];
    faces.forEach((a, x) => a && faces.forEach((b, y) => {
      if (!b || x === y) return;
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
        const off = meet(a, i, b, j);
        if (off !== null) links.push({ x, i, y, j, off });
      }
    }));
    for (const p of links) for (const q of links) {
      if (q.x !== p.y || q.i !== p.j || q.y === p.x) continue;
      const r = links.find((l) => l.x === q.y && l.i === q.j && l.y === p.x && l.j === p.i);
      if (!r) continue;
      const off = p.off + q.off + r.off;
      if (!best || off < best.off) best = { off, faces: [[p.x, p.i], [q.x, q.i], [r.x, r.i]].map(([k, corner]) => ({ map: faces[k].map, corner })) };
    }
  }
  return best && best.faces;
}

// The colour round a point of a face: the middle one of what lies there.
function colourAt({ rgb, w, h }, map, x, y, r) {
  const seen = [[], [], []];
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
    const [u, v] = map([x + i * r / 3, y + j * r / 3]).map(Math.round);
    if (u < 0 || v < 0 || u >= w || v >= h) continue;
    for (let k = 0; k < 3; k++) seen[k].push(rgb[(v * w + u) * 3 + k]);
  }
  return seen[0].length < 25 ? null : seen.map((l) => l.sort((a, b) => a - b)[l.length >> 1]);
}

// Where a face's five stickers lie, counted from the corner nearest the camera: the middle, that corner,
// the next one round, the one across and the last. The faces' sides are 2 long.
const ROUND = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
const DEEP = 0.72; // how far out a corner sticker's middle lies

// One photo: { ok, faces: three of [middle, near, next, across, last] colours, each face meeting the one
// after it on the edge from near to next } or { ok: false }.
export function readSkewbCorner({ image }) {
  const pic = resize(image, LONG), found = threeFaces(pic);
  if (!found) return { ok: false };
  const faces = found.map(({ map, corner }) => [colourAt(pic, map, 0, 0, 0.3),
    ...[0, 1, 2, 3].map((i) => { const [x, y] = ROUND[(corner + i) % 4]; return colourAt(pic, map, DEEP * x, DEEP * y, 0.1); })]);
  return faces.flat().every(Boolean) ? { ok: true, faces } : { ok: false };
}

// The stickers of the model in the order a photo of its corner gives them: per face [middle, near, next,
// across, last] as [plane, slot]. at: the corner, three signs; turn: which face comes first.
function slotsAt(model, at, turn) {
  // The photo's faces follow each other against the clock (each patch goes round with it, see meet), and so,
  // seen from outside, do x, y and z at the corner where all are plus.
  const axes = at[0] * at[1] * at[2] > 0 ? [0, 1, 2] : [0, 2, 1];
  const order = [0, 1, 2].map((i) => axes[(i + turn) % 3]);
  return order.map((axis, i) => {
    const plane = model.planes.findIndex((p) => Math.round(p.n[axis]) === at[axis]);
    const shared = 3 - axis - order[(i + 1) % 3], other = 3 - axis - shared; // the edge to the next face runs along `shared`
    const slot = (s, o) => model.planes[plane].slots.findIndex((x) => Math.sign(Math.round(x.mid[shared])) === s && Math.sign(Math.round(x.mid[other])) === o);
    const [s, o] = [at[shared], at[other]];
    return [slot(0, 0), slot(s, o), slot(-s, o), slot(-s, -o), slot(s, -o)].map((k) => [plane, k]);
  });
}

// The Skewb two photos show: { ok, state: a rotation for each piece, others: the states that fit about as
// well, wrong: how many stickers fitted no piece, pair } or { ok: false }.
export function joinSkewb({ photos }) {
  const model = photoModel('skewb'), can = reachOf(model);
  const base = [];
  model.planes.reduce((n, p) => { base.push(n); return n + p.slots.length; }, 0);
  const placeSlots = model.places.map((p) => p.slots.map(([pl, s]) => base[pl] + s));
  let found = null;
  for (let a = 0; a < photos.length; a++)
    for (let b = a + 1; b < photos.length; b++) {
      const seen = shareColours([photos[a], photos[b]].flatMap((p) => p.faces.flat()), model.counts, Array.from({ length: 30 }, (_x, i) => (i < 15 ? 0 : 1)));
      // The corners of a Skewb are of two kinds, and either may be the one in the first photo.
      for (const at of [[1, 1, 1], [-1, 1, 1]])
        for (let turn = 0; turn < 3; turn++) {
          const seenAt = [];
          [...slotsAt(model, at, 0), ...slotsAt(model, at.map((v) => -v), turn)].flat().forEach(([pl, s], i) => { seenAt[base[pl] + s] = seen[i]; });
          const way = placePieces(model, seenAt, placeSlots), stands = settle(model, way.rs);
          if (stands.off || !can(way.rs) || way.wrong.length > WRONG || way.cost > COST) continue;
          (found ||= []).push({ state: stands.rs, cost: way.cost, wrong: way.wrong.length, pair: [a, b] });
        }
    }
  if (!found) return { ok: false };
  found.sort((x, y) => x.cost - y.cost);
  const looks = new Set(), kept = found.filter((f) => f.cost <= found[0].cost + 0.5 && !looks.has(lookOf(model, f.state)) && looks.add(lookOf(model, f.state)));
  return { ok: true, ...kept[0], others: kept.slice(1).map((f) => f.state) };
}
