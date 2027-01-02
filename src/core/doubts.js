// The pieces of a shape cube of one metal (Mirror 4x4 to 7x7) that were read from photos with doubt: they
// are marked, and two of them can be made to change places until the cube is the one in hand. Pure.
//
// These pieces differ by their size alone, so there is no colour to paint them with. A side is named by
// sideKey() of marks.js.
import { SHAPES, pieceFaces } from './shapes.js';
import { GROUP } from './shape-photo.js';
import { solvable } from './shape-any.js';
import { clearMarks } from './marks.js';
import { turned } from './outline.js';

const near = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 1e-6);
const turnOf = (m) => GROUP.findIndex((g) => near(g, m));
const placeOf = (c) => turned(c.m, c.home).join();

// places: where the doubted pieces stand; all others clear.
function markPlaces(cube, places) {
  clearMarks(cube);
  for (const c of cube.cubies) {
    if (places.has(placeOf(c))) c.marks = Object.fromEntries(pieceFaces(SHAPES[cube.kind], c.home).filter((f) => f.color).map((f) => [f.normal.join(), 'doubt']));
  }
}
export const markDoubts = (cube, pieces) => markPlaces(cube, new Set(pieces.map((i) => placeOf(cube.cubies[i]))));

export const isDoubted = (cube, key) => !!cube.cubies[parseInt(key, 10)]?.marks;
// The piece is the right one: its mark goes.
export const settleDoubt = (cube, key) => { delete cube.cubies[parseInt(key, 10)].marks; };

// The two pieces change places, side a landing where side b is and b where a is; two sides of one piece turn it
// in its place. Both places stay marked: what stands there now is no surer. False when they cannot: a middle
// and an edge.
export function swapDoubts(cube, a, b) {
  const [p, q] = [a, b].map((key) => {
    const [piece, normal] = key.split('/'), c = cube.cubies[piece], dir = normal.split(',').map(Number);
    return { i: Number(piece), c, dir, to: turned(c.m, dir), at: turned(c.m, c.home) };
  });
  const way = (from, to) => GROUP.findIndex((g) => near(turned(g, from.c.home), to.at) && near(turned(g, from.dir), to.to));
  const there = way(p, q), back = way(q, p);
  if (there < 0 || back < 0) return false;
  const turns = cube.cubies.map((c) => turnOf(c.m)), places = new Set(cube.cubies.filter((c) => c.marks).map(placeOf));
  turns[q.i] = back;
  turns[p.i] = there;
  solvable(cube.kind, turns).forEach((r, i) => { cube.cubies[i].m = GROUP[r].slice(); });
  markPlaces(cube, places);
  return true;
}
