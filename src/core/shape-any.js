// Every puzzle that is read as a whole from photos looking straight at its turning sides, whichever
// reader does it: the shape cubes by colour and outline, those of one metal by their cuts and
// outlines, the Super Square-1 by the patterns of its layers.

import { Cube } from './cube.js';
import { reachable } from './reach.js';
import { GROUP, readsShape, readShapePhotos, shapeModel, orbitsOf } from './shape-photo.js';
import { readsBigMirror, readBigMirror } from './mirrorbig.js';
import { readsGhost, readGhost } from './ghost.js';
import { readsPyra, readMirrorPyra } from './mirrorpyra.js';
import { readsSuper4, readSuper4 } from './super4.js';
import { turned } from './outline.js';

// The ones whose photos are one of each face (the others': one of each turning layer).
export const readsFaces = (kind) => readsBigMirror(kind) || readsGhost(kind) || readsPyra(kind) || readsSuper4(kind);
export const readsWhole = (kind) => readsShape(kind) || readsFaces(kind);
export const shotsFor = (kind) => (readsPyra(kind) ? 4 : 6);

// Returns { ok, guess, turns: a turn (of GROUP in core/shape-photo.js) per piece of a cube, or state: of a
// Twisty } or { ok: false, why: 'missing' (with photo) | 'fit' | 'close' }. A big mirror cube comes with doubts
// too: the pieces that are not certain.
export function readWhole(kind, images, step) {
  const r = readBy(kind, images, step);
  if (!r.ok || !r.turns) return r;
  const turns = solvable(kind, r.turns);
  if (!r.doubts) return { ...r, turns };
  // A doubt is about a place: it goes to the piece that stands there now.
  const home = shapeModel(kind).cube.cubies.map((c) => c.home), at = (all, i) => turned(GROUP[all[i]], home[i]).join();
  const places = new Set(r.doubts.map((i) => at(r.turns, i)));
  return { ...r, turns, doubts: turns.map((_, i) => i).filter((i) => places.has(at(turns, i))) };
}

// Pieces that look the same cannot be told apart on a photo, so two of them may have been taken for each other
// and the cube as read be one no turn reaches. Then such pairs change places, which shows nowhere.
export function solvable(kind, turns) {
  const model = shapeModel(kind), cube = new Cube(model.n, kind), at = (i, r) => turned(GROUP[r], cube.cubies[i].home).join();
  const fits = (all) => { cube.cubies.forEach((c, i) => { c.m = GROUP[all[i]].slice(); }); return reachable(cube) !== false; };
  if (fits(turns)) return turns;
  const look = (i, r) => model.faces[i].filter((f) => f.color).map((f) => f.color + f.points.map((p) => turned(GROUP[r], p).map((v) => Math.round(v * 50) + 0).join()).sort().join(' ')).sort().join('|');
  // For every kind of piece one pair that can change places: [piece, its turn there, piece, its turn there].
  const pairs = orbitsOf(model).flatMap(({ pieces }) => {
    for (const i of pieces) for (const j of pieces) {
      if (j <= i) continue;
      const to = (p, q) => GROUP.findIndex((_, r) => at(p, r) === at(q, turns[q]) && look(p, r) === look(q, turns[q])), a = to(i, j), b = a < 0 ? -1 : to(j, i);
      if (b >= 0) return [[i, a, j, b]];
    }
    return [];
  });
  for (let few = 1; few < 1 << pairs.length; few++) {
    const all = turns.slice();
    pairs.forEach(([i, a, j, b], k) => { if (few >> k & 1) { all[i] = a; all[j] = b; } });
    if (fits(all)) return all;
  }
  return turns;
}

function readBy(kind, images, step) {
  if (readsBigMirror(kind)) return readBigMirror(kind, images, step);
  if (readsGhost(kind)) return readGhost(kind, images, step);
  if (readsPyra(kind)) return readMirrorPyra(images, step);
  if (readsSuper4(kind)) return readSuper4(images, step);
  return readShapePhotos(kind, images, step);
}
