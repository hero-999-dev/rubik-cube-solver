// Twisty puzzles (part 3): a beginner method for each puzzle of core/twisty.js, played on its own model.
//
// A twisty puzzle has no fixed centres to hold it by, so a goal here says which pieces stand together
// as on a solved puzzle: some turn of the whole puzzle takes each of them home at once (together()).
// The goals grow from step to step (each holds the pieces of the steps before it), so the earlier
// pieces pin the frame. Every algorithm of a step also leaves those pieces where they were, not only
// together: test/lessons.test.js checks it (inPlace), so the 3D shows the finished part standing still.
// The model has no whole-puzzle turns: the first layer is built at the bottom (the yellow face, on the
// Megaminx and the Kilominx the grey one) and the last one is solved on top, where the view looks.
// Moves are written as the app writes them (core/twisty.js): skewb-like puzzles name a turn by its
// corner (UFR), the dodecahedra and the FTO by their faces, a Square-1 move is (x,y) or «/».
//
// SOURCES CONSULTED (methods and algorithms; every algorithm was checked, and most found, on the app's
// own models by search; the texts are our own):
//   ruwix.com/twisty-puzzles/pyraminx-triangle-rubiks-cube/ (tips, centres, edges; the three-edge cycles
//     and the two-edge flip, written there with one-tip letters)
//   ruwix.com/twisty-puzzles/skewb-cube-puzzle-solution/ (first face, then the centres with two
//     sledgehammers from two sides, then the corners with the sledgehammer twice)
//   ruwix.com/twisty-puzzles/megaminx-gigaminx-teraminx-petaminx/ (star, layers, F R U R' U' F',
//     R U R' U R U2' R' U, L' U2 R U2' L U2 R' U2', R' D' R D)
//   ruwix.com/twisty-puzzles/kilominx/ (corners layer by layer, R' D' R D)
//   ruwix.com/twisty-puzzles/square-1-back-to-square-one/ (cube shape, corners and edges to their layers,
//     corners, edges, parity; its algorithms written for the app's model: the app counts (x,y) the other
//     way round, so the signs are turned over, e.g. its parity / (3,3) / (1,0) / … becomes / (-3,-3) / (-1,0) / …)
//   jaapsch.net/puzzles/square1.htm (cube shape: the layer shapes square, mushroom, shield, fist, paw, barrel,
//     scallop, kite; method 1, six corners in one layer and five sequences by the edges between the other two
//     corners, used here with the signs turned as for ruwix; method 3 after Robert Richter, twin layers split
//     scallops → barrels → kites → squares) and jaapsch.net/puzzles/square1d.htm (the shapes by corners per layer)
//   cubezone.be/square1step1.html (the shape names by corners: star; paired, perpendicular, parallel edges;
//     the ten four-corner shapes; the two-corner layers 4-4 … 8)
//   The routes into a known shape (star below or twin layers) were found by a search on the app's model.
//   worldcubeassociation.org/regulations/ article 12 (notation: Pyraminx U/u, Skewb, Megaminx, Square-1)
//   jaapsch.net/puzzles/diamond.htm (Skewb Diamond: the three top corners, the three bottom ones, then the
//     free face centres; R'D'R, LDL', R'BD'RL', DL'BRB'L, LR'L'R'LR'L'R', RLRL'RLRL', RDRDRB'L'B'L'B').
//     Jaap turns four faces only (L, R, D, B: the front face's three neighbours and the face behind it),
//     clockwise seen from the face, as the app does. With the white face (UFR) at the front, where the view
//     looks, his L R D B are the app's UFL UBR DFR DBL; written so, each sequence does on the model what
//     the page says (e.g. R'D'R = UBR' DFR' UBR). Also afortmadeofbooks.blogspot.com/2024/12/
//     diamond-skewb-tutorial.html (the same order: corners, then centres).
//   jaapsch.net/puzzles/dinocube.htm (Dino: the three edges round one corner, the six next to them, each
//     put in by top corner, bottom corner, top corner back; the last three take at most one turn). Jaap
//     writes no letters: the inserts here are his three-move pattern with the app's corners (UFL UFR UFL',
//     DFR UFR' DFR', …). ruwix.com/twisty-puzzles/dino-cube/ (first face, middle, last layer) was read too.
//   jaapsch.net/puzzles/floppy.htm (Floppy: back-left corner; LBL and BLB flip the back and the left edge;
//     the back-right corner with R or FR; RFRFR flips the right edge; F the front). Jaap's letters are half
//     turns, the app writes them R2 L2 F2 B2: L2 B2 L2, B2 L2 B2, R2 / F2 R2, R2 F2 R2 F2 R2, F2. Also
//     ruwix.com/twisty-puzzles/super-floppy-cube/ and thecuberscorner.blogspot.com/2010/05/
//     how-to-solve-floppy-cube-1x3x3.html.
//   2x2x3 and FTO: no beginner page loaded for them; their methods follow the usual layer-by-layer plan
//   (FTO: corners, edges, centres by commutators) and every algorithm was found by a search on the app's model.

import { Twisty, stepOf } from '../twisty.js';
import { Gear } from '../gear.js';
import { Mixup } from '../mixup.js';


// ---------- pieces ----------
const colours = (q) => q.faces.filter((f) => f.color).map((f) => f.color);
const has = (q, c) => colours(q).includes(c);
const size = (q) => colours(q).length;
const far = (q) => Math.hypot(...q.home);
// Whether a piece stands on an axis of the cube (a centre), wherever its planes cut it.
const onAxis = (q) => Math.max(...q.home.map(Math.abs)) > 0.85 * far(q);
// Which pieces of a puzzle a test picks, by index (cached per puzzle and test).
const CACHE = new Map();
function pick(p, name, test) {
  const key = p.kind + ':' + name;
  if (!CACHE.has(key)) CACHE.set(key, p.built.pieces.map((q, i) => i).filter((i) => p.built.pieces[i].colored && test(p.built.pieces[i])));
  return CACHE.get(key);
}
// The rotations g (as indices) under which every listed piece looks as on a solved puzzle.
function frames(p, list) {
  const { group, pieces } = p.built;
  const { solved } = p.built;
  return group.map((_, g) => g).filter((g) => list.every((i) => solved[g].has(pieces[i].look[p.cubies[i].r])));
}
export const together = (p, list) => frames(p, list).length > 0;
const near = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 1e-6);
const carry = (m, v) => [0, 1, 2].map((r) => m[r * 3] * v[0] + m[r * 3 + 1] * v[1] + m[r * 3 + 2] * v[2]);
// Placed: the piece stands where the frame g puts its home (it may still be turned).
const placedIn = (p, g, i) => near(p.position(p.cubies[i]), carry(p.built.group[g], p.built.pieces[i].home));
// Facing: the sticker of colour c points where the frame g puts that colour's face.
function facingIn(p, g, i, c) {
  const f = p.built.pieces[i].faces.find((x) => x.color === c);
  return near(carry(p.cubies[i].m, f.normal), carry(p.built.group[g], f.normal));
}

// Piece sets of each puzzle (by colours and home), and the goals made of them.
const SETS = {
  pyraminx: {
    tips: (q) => far(q) > 1.5, axials: (q) => size(q) === 3 && far(q) < 1.5, edges: (q) => size(q) === 2,
    layerAxials: (q) => size(q) === 3 && far(q) < 1.5 && has(q, 'Y'), layerTips: (q) => far(q) > 1.5 && has(q, 'Y'),
    layerEdges: (q) => size(q) === 2 && has(q, 'Y'),
  },
  mixup: { corners: (q) => size(q) === 3, centres: (q) => size(q) === 1, edges: (q) => size(q) === 2 },
  gear: { corners: (q) => size(q) === 3, centres: (q) => size(q) === 1, gears: (q) => size(q) === 2 },
  // Tetraminx: a Pyraminx without tips.
  tetraminx: { axials: (q) => size(q) === 3, edges: (q) => size(q) === 2, layer: (q) => has(q, 'Y'), layerAxials: (q) => size(q) === 3 && has(q, 'Y') },
  skewb: { corners: (q) => size(q) === 3, centres: (q) => size(q) === 1, layer: (q) => has(q, 'Y') },
  // Skewb Diamond (as Jaap's method): only the faces UFL, UBR, DFR, DBL are turned, so their triangles
  // never leave (fixed); the other four move (free). Top: the corners round the purple face (up, left, back).
  diamond: {
    corners: (q) => size(q) === 4, fixed: (q) => size(q) === 1 && 'ORGY'.includes(colours(q)[0]),
    free: (q) => size(q) === 1 && 'WPBK'.includes(colours(q)[0]),
    top: (q) => size(q) === 4 && (q.home[1] > 0.5 || q.home[0] < -0.5 || q.home[2] < -0.5),
  },
  // Dino: the three edges round the yellow-blue-orange corner (down, back, left), the six next to them,
  // the three round the white-green-red one.
  dino: {
    first: (q) => colours(q).every((c) => 'YBO'.includes(c)), last: (q) => colours(q).every((c) => 'WGR'.includes(c)),
    middle: (q) => size(q) === 2 && !colours(q).every((c) => 'YBO'.includes(c)) && !colours(q).every((c) => 'WGR'.includes(c)),
  },
  tower: { bottom: (q) => has(q, 'Y') && size(q) === 3, middle: (q) => size(q) === 2, top: (q) => has(q, 'W') && size(q) === 3 },
  // Floppy (as Jaap's method), each set holding the ones before it: the back-left corner, the back and left
  // edges, the back-right corner, the right edge.
  floppy: {
    corners: (q) => size(q) === 4, edges: (q) => size(q) === 3, centre: (q) => size(q) === 2,
    firstCorner: (q) => size(q) === 4 && has(q, 'O') && has(q, 'B'),
    firstEdges: (q) => SETS.floppy.firstCorner(q) || (size(q) === 3 && (has(q, 'B') || has(q, 'O'))),
    secondCorner: (q) => SETS.floppy.firstEdges(q) || (size(q) === 4 && has(q, 'R') && has(q, 'B')),
    rightEdge: (q) => SETS.floppy.secondCorner(q) || (size(q) === 3 && has(q, 'R')),
  },
  fto: { corners: (q) => size(q) === 4, edges: (q) => size(q) === 2, centres: (q) => size(q) === 1 },
  megaminx: {
    centres: (q) => size(q) === 1, edges: (q) => size(q) === 2, corners: (q) => size(q) === 3,
    star: (q) => size(q) === 1 || (size(q) === 2 && has(q, 'E')), first: (q) => size(q) === 1 || has(q, 'E'),
    lower: (q) => !has(q, 'W') || size(q) === 1, topEdges: (q) => size(q) === 2 && has(q, 'W'), topCorners: (q) => size(q) === 3 && has(q, 'W'),
  },
  kilominx: { first: (q) => has(q, 'E'), lower: (q) => !has(q, 'W'), top: (q) => has(q, 'W') },
  gigaminx: {
    centres: (q) => size(q) === 1, edges: (q) => size(q) === 2, corners: (q) => size(q) === 3,
    noCorners: (q) => size(q) < 3,
  },
  square1: {
    corners: (q) => size(q) === 3 && far(q) > 0.6, edges: (q) => size(q) === 2, middle: (q) => size(q) === 3 && far(q) < 0.6,
    cornersAndMiddle: (q) => size(q) === 3,
  },
  // Square-2: every wedge shows two colours; an edge lies nearer the middle than half a corner does.
  square2: {
    corners: (q) => size(q) === 2 && far(q) > 0.95, edges: (q) => size(q) === 2 && far(q) <= 0.95, middle: (q) => size(q) === 3,
    bottom: (q) => size(q) === 2 && has(q, 'Y'), top: (q) => size(q) === 2 && has(q, 'W'),
  },
  // Mini Pyraminx: four tips round one middle piece that shows on every face.
  minipyraminx: { tips: (q) => size(q) === 3, core: (q) => size(q) === 4 },
  // Master Pyraminx: a tip and a corner piece at each corner, one piece in the middle of each face, and on
  // each edge a middle piece between two wings.
  masterpyraminx: {
    tips: (q) => size(q) === 3 && far(q) > 2, corners: (q) => size(q) === 3 && far(q) < 2, centres: (q) => size(q) === 1,
    middles: (q) => size(q) === 2 && far(q) < 1.2, wings: (q) => size(q) === 2 && far(q) > 1.2,
    first: (q) => size(q) !== 2, noWings: (q) => !(size(q) === 2 && far(q) > 1.2),
  },
  // Professor Pyraminx: as the Master, with three more one-coloured pieces round each face's middle and
  // five pieces on each edge (inner: the two beside the middle one).
  professorpyraminx: {
    tips: (q) => size(q) === 3 && far(q) > 2.5, corners: (q) => size(q) === 3 && far(q) < 2.5,
    centres: (q) => size(q) === 1, middle: (q) => size(q) === 1 && far(q) < 1, edges: (q) => size(q) === 2,
    first: (q) => size(q) === 3 || (size(q) === 1 && far(q) < 1), noEdges: (q) => size(q) !== 2,
    inner: (q) => size(q) === 2 && far(q) < 1.5, upToDeep: (q) => size(q) !== 2 || far(q) < 1.5,
  },
  // Skewb Ultimate: eight small pieces of three colours, six big ones of four; the layer is what lies lowest.
  ultimate: {
    small: (q) => size(q) === 3, big: (q) => size(q) === 4, layer: (q) => q.home[1] < -0.5,
    layerBig: (q) => size(q) === 4 || q.home[1] < -0.5,
  },
  dino4: {
    green: (q) => has(q, 'G'), blue: (q) => has(q, 'B'), yellow: (q) => has(q, 'Y'), red: (q) => has(q, 'R'),
    greenBlue: (q) => has(q, 'G') || has(q, 'B'),
  },
  redi: { corners: (q) => size(q) === 3, edges: (q) => size(q) === 2 },
  ivy: { corners: (q) => size(q) === 3, leaves: (q) => size(q) === 1 },
  pyraminxduo: { corners: (q) => size(q) === 3, centres: (q) => size(q) === 1 },
  // Glued 3x3s: a block carries more than a corner's three stickers.
  fused: { blocks: (q) => size(q) > 3, corners: (q) => size(q) === 3, edges: (q) => size(q) === 2, noEdges: (q) => size(q) !== 2 },
  bigblock: { blocks: (q) => size(q) > 3, corners: (q) => size(q) === 3, edges: (q) => size(q) === 2, noEdges: (q) => size(q) !== 2 },
  alcatraz: { blocks: (q) => size(q) > 3 || (size(q) === 3 && far(q) < 1.5), corners: (q) => size(q) === 3 && far(q) > 1.5, edges: (q) => size(q) === 2 },
  jing: {
    corners: (q) => size(q) === 3, edges: (q) => size(q) === 2, centres: (q) => size(q) === 1, noCentres: (q) => size(q) > 1,
  },
  // The two mirrors: their planes lie off the middle, so pieces are told by where they stand, not by colours.
  mirrorskewb: {
    corners: (q) => !onAxis(q), centres: onAxis, bottom: (q) => !onAxis(q) && q.home[1] < 0,
  },
  mirrorpyra: {
    tips: (q) => far(q) > 1.5, axials: (q) => size(q) === 3 && far(q) > 0.5 && far(q) < 1.5, edges: (q) => size(q) === 2,
    layerAxials: (q) => size(q) === 3 && far(q) > 0.5 && far(q) < 1.5 && has(q, 'Y'),
    tipsAndAxials: (q) => size(q) === 3, layer: (q) => has(q, 'Y'),
  },
  helicopter: { corners: (q) => size(q) === 3, triangles: (q) => size(q) === 1 },
  curvycopter: { edges: (q) => size(q) === 2, corners: (q) => size(q) === 3, petals: (q) => size(q) === 1 },
  // Super Square-1: the outer two layers and the inner two, which never trade pieces.
  supersquare1: { outer: (q) => Math.abs(q.home[1]) > 0.5, inner: (q) => Math.abs(q.home[1]) < 0.5 },
  redidodeca: { corners: (q) => size(q) === 3, edges: (q) => size(q) === 2 },
  starminx1: { corners: (q) => size(q) === 3, edges: (q) => size(q) === 2 },
  // The tips of the stars stand further out than the centres; both have one colour.
  starminx2: {
    edges: (q) => size(q) === 2, centres: (q) => size(q) === 1 && far(q) < 1.13,
    tips: (q) => size(q) === 1 && far(q) > 1.13, noTips: (q) => size(q) === 2 || (size(q) === 1 && far(q) < 1.13),
  },
  pentultimate: { corners: (q) => size(q) === 3, centres: (q) => size(q) === 1 },
  masterkilominx: {
    centres: (q) => size(q) === 1, edges: (q) => size(q) === 2, corners: (q) => size(q) === 3, noCorners: (q) => size(q) < 3,
  },
  // Pyraminx 6x6: along an edge, from the middle out: middle (1.50), beside it (1.95), second (1.84), wing (2.46). Deep: the first and the third.
  pyraminx6: {
    first: (q) => size(q) === 3, centres: (q) => size(q) === 1, edges: (q) => size(q) === 2,
    deep: (q) => size(q) === 2 && far(q) < 1.9, noEdges: (q) => size(q) !== 2, upToDeep: (q) => size(q) !== 2 || far(q) < 1.9,
  },
  petaminx: {
    centres: (q) => size(q) === 1, edges: (q) => size(q) === 2, corners: (q) => size(q) === 3,
    noCorners: (q) => size(q) < 3,
  },
  // Bicube: the one free corner stands out at a corner of the cube; every block reaches further in.
  bicube: { free: (q) => size(q) === 3 && far(q) > 1.6, blocks: (q) => !(size(q) === 3 && far(q) > 1.6) },
  // Master Skewb: the middle of a face lies nearer the centre than the four one-coloured pieces round it.
  masterskewb: { corners: (q) => size(q) === 3, edges: (q) => size(q) === 2, centres: (q) => size(q) === 1 && far(q) < 1.4, wings: (q) => size(q) === 1 && far(q) > 1.4 },
  // Rex: likewise the middle of a face and its four petals.
  rex: { edges: (q) => size(q) === 2, centres: (q) => size(q) === 1 && far(q) < 1.25, petals: (q) => size(q) === 1 && far(q) > 1.25 },
  // Fadi: a middle of an edge lies nearer the centre than a wing.
  fadi: { corners: (q) => size(q) === 3, middles: (q) => size(q) === 2 && far(q) < 1.9, wings: (q) => size(q) === 2 && far(q) > 1.9 },
  domino: { centres: (q) => size(q) === 1, corners: (q) => size(q) === 3, edges: (q) => size(q) === 2 },
  // 3x3x4: the inner edges stand upright in the two middle layers, the outer ones lie in the top and bottom.
  cuboid334: {
    centres: (q) => size(q) === 1, corners: (q) => size(q) === 3,
    inner: (q) => size(q) === 2 && Math.abs(q.home[1]) < 1, outer: (q) => size(q) === 2 && Math.abs(q.home[1]) > 1,
    middle: (q) => size(q) === 1 || (size(q) === 2 && Math.abs(q.home[1]) < 1), noOuter: (q) => !(size(q) === 2 && Math.abs(q.home[1]) > 1),
  },
  // 1x2x3: four corners at the two ends, two middle pieces between them.
  cuboid123: { corners: (q) => Math.abs(q.home[0]) > 0.5, middles: (q) => Math.abs(q.home[0]) < 0.5 },
  // 2x2x4: the upright edges are the two middle layers.
  cuboid224: { inner: (q) => size(q) === 2, corners: (q) => size(q) === 3 },
  // 2x3x4: as the 3x3x4, one layer thinner.
  cuboid234: {
    corners: (q) => size(q) === 3, inner: (q) => size(q) === 2 && Math.abs(q.home[1]) < 1, centres: (q) => size(q) === 1,
    outer: (q) => size(q) === 2 && Math.abs(q.home[1]) > 1,
    cornersInner: (q) => size(q) === 3 || SETS.cuboid234.inner(q), noOuter: (q) => !SETS.cuboid234.outer(q),
  },
  // 4x4x5: centres of the top and the bottom, upright edges, side centres, corners, top and bottom edges.
  cuboid445: {
    centres: (q) => size(q) === 1 && Math.abs(q.home[1]) > 1.5, upright: (q) => size(q) === 2 && Math.abs(q.home[1]) < 1.5,
    sides: (q) => size(q) === 1 && Math.abs(q.home[1]) < 1.5, corners: (q) => size(q) === 3,
    outer: (q) => size(q) === 2 && Math.abs(q.home[1]) > 1.5,
    centresUpright: (q) => SETS.cuboid445.centres(q) || SETS.cuboid445.upright(q),
    middle: (q) => size(q) === 1 || SETS.cuboid445.upright(q), noOuter: (q) => !SETS.cuboid445.outer(q),
  },
  // 3x4x4: the slice is the middle layer between right and left; its four edges only meet each other.
  cuboid344: {
    centres: (q) => size(q) === 1, corners: (q) => size(q) === 3,
    slice: (q) => size(q) === 2 && Math.abs(q.home[0]) < 0.5, edges: (q) => size(q) === 2 && Math.abs(q.home[0]) > 0.5,
    centresSlice: (q) => size(q) === 1 || (size(q) === 2 && Math.abs(q.home[0]) < 0.5), noEdges: (q) => !(size(q) === 2 && Math.abs(q.home[0]) > 0.5),
  },
  // 3x5x5: likewise, with three edges side by side instead of two.
  cuboid355: {
    centres: (q) => size(q) === 1, corners: (q) => size(q) === 3,
    slice: (q) => size(q) === 2 && Math.abs(q.home[0]) < 0.5, edges: (q) => size(q) === 2 && Math.abs(q.home[0]) > 0.5,
    centresSlice: (q) => size(q) === 1 || (size(q) === 2 && Math.abs(q.home[0]) < 0.5), noEdges: (q) => !(size(q) === 2 && Math.abs(q.home[0]) > 0.5),
  },
  crystal: {
    corners: (q) => size(q) === 3, edges: (q) => size(q) === 2,
    first: (q) => size(q) === 3 && has(q, 'E'), lower: (q) => size(q) === 3 && !has(q, 'W'), top: (q) => size(q) === 3 && has(q, 'W'),
  },
  teraminx: {
    centres: (q) => size(q) === 1, edges: (q) => size(q) === 2, corners: (q) => size(q) === 3,
    noCorners: (q) => size(q) < 3,
  },
  // Square-0: eight blocks in two layers and the two halves of the middle.
  square0: {
    blocks: (q) => far(q) > 0.6, middle: (q) => far(q) < 0.6,
    bottom: (q) => far(q) > 0.6 && has(q, 'Y'), top: (q) => far(q) > 0.6 && has(q, 'W'),
    lower: (q) => far(q) < 0.6 || has(q, 'Y'),
  },
};
const set = (p, name) => pick(p, name, SETS[p.kind][name]);
const sets = (p, names) => names.flatMap((n) => set(p, n));
// A goal: these sets stand together (and, with more, a test of its own in that frame).
const all = (kind, names, more) => (p) => {
  if (p.kind !== kind) return false;
  const gs = frames(p, sets(p, names));
  return gs.length > 0 && (!more || gs.some((g) => more(p, g)));
};
// A goal on a puzzle that cannot stand turned as a whole (the Floppy's edges never leave their side):
// these sets stand at home.
const home = (kind, names) => (p) => p.kind === kind
  && sets(p, names).every((i) => p.built.solved[0].has(p.built.pieces[i].look[p.cubies[i].r]));

// Square-2: whether the top's pieces stand in an even order (the bottom being at home, they are all
// on top). Three pieces going round keep the order even or odd as it was; one step of the top changes it.
const spot = (v) => ((Math.round(Math.atan2(v[0], v[2]) / (Math.PI / 6)) % 12) + 12) % 12;
function topEven(p) {
  const to = new Array(12).fill(-1), seen = new Array(12).fill(false);
  for (const i of set(p, 'top')) to[spot(p.built.pieces[i].home)] = spot(p.position(p.cubies[i]));
  if (new Set(to).size !== 12 || to.includes(-1)) return false;
  let even = true;
  for (let s = 0; s < 12; s++) {
    let n = 0;
    for (let t = s; !seen[t]; t = to[t]) { seen[t] = true; n++; }
    if (n && n % 2 === 0) even = !even;
  }
  return even;
}

// Square-1: cube shape = each layer goes corner, edge, corner, edge … all round (it may stand turned),
// and the middle layer's right half is not turned over.
function layerOrder(p) {
  const out = { up: [], down: [] };
  p.cubies.forEach((c, i) => {
    const q = p.built.pieces[i];
    if (far(q) < 0.6) return;
    const at = p.position(c);
    out[at[1] > 0 ? 'up' : 'down'].push([Math.atan2(at[0], at[2]), i]);
  });
  for (const k of Object.keys(out)) out[k].sort((a, b) => a[0] - b[0]);
  return out;
}
export function cubeShape(p) {
  const mid = set(p, 'middle'), { pieces } = p.built;
  if (!mid.every((i) => pieces[i].canon[p.cubies[i].r] === pieces[i].canon[0])) return false;
  const L = layerOrder(p);
  return Object.values(L).every((list) => list.length === 8
    && list.every(([, i], j) => size(pieces[i]) !== size(pieces[list[(j + 1) % 8][1]])));
}
// Super Square-1: cube shape = each of its four layers goes wide, narrow, wide, narrow … all round.
function fourSquare(p) {
  const rows = new Map();
  p.cubies.forEach((c, i) => {
    const at = p.position(c), row = Math.round(at[1] * 4), home = p.built.pieces[i].home;
    const wide = Math.min(Math.abs(home[0]), Math.abs(home[2])) > 0.1;
    rows.set(row, [...(rows.get(row) || []), [Math.atan2(at[0], at[2]), wide]]);
  });
  return [...rows.values()].every((list) => {
    list.sort((a, b) => a[0] - b[0]);
    return list.length === 8 && list.every(([, wide], j) => wide !== list[(j + 1) % 8][1]);
  });
}
// All white pieces in the top layer, all yellow ones in the bottom one.
const whiteUp = (p) => layerOrder(p).up.every(([, i]) => has(p.built.pieces[i], 'W'));

// The shape of a layer, by the names beginner guides use. A layer read round as c (corner) and e (edge),
// the same shape however it stands turned or seen from below (so a left and a right fist are one fist):
// six corners: the star; four: square, kite, barrel, scallop, shield, mushroom, fist, paw; five: the two
// edges paired, perpendicular or parallel; two: how many edges lie on the shorter way between the corners.
const FOUR = {
  cececece: 'square', cceceece: 'kite', cceeccee: 'barrel', cccceeee: 'scallop', ccceecee: 'shield',
  ccecceee: 'mushroom', cceecece: 'fist', ccceceee: 'paw',
};
const FIVE = { cccccee: 'paired', ccccece: 'perpendicular', cccecce: 'parallel' };
function nameOf(word) {
  const turns = (w) => [...w].map((_, k) => w.slice(k) + w.slice(0, k));
  const all = [...turns(word), ...turns([...word].reverse().join(''))];
  const corners = [...word].filter((x) => x === 'c').length;
  const known = Object.entries(corners === 4 ? FOUR : corners === 5 ? FIVE : {}).find(([w]) => all.includes(w));
  if (known) return known[1];
  if (corners === 6) return 'star';
  if (corners === 2) {
    const k = all.find((w) => w[0] === 'c').indexOf('c', 1) - 1;
    return 'two' + Math.min(k, 8 - k);
  }
  return corners + 'corners';
}
export function layerShapes(p) {
  const L = layerOrder(p), word = (list) => list.map(([, i]) => (size(p.built.pieces[i]) === 3 ? 'c' : 'e')).join('');
  return { up: nameOf(word(L.up)), down: nameOf(word(L.down)) };
}
// A shape a beginner knows the way from: the star below (six corners in the bottom layer), or both layers
// alike as square, kite, barrel or scallop (the middle may be bent), or the cube itself.
const TWINS = ['square', 'kite', 'barrel', 'scallop'];
export function knownShape(p) {
  const s = layerShapes(p);
  return s.down === 'star' || (s.up === s.down && TWINS.includes(s.up)) || cubeShape(p);
}

export const TWISTY_GOALS = {
  // Rubik's Clock: on the first side (the one in front at the start), the five middle dials, then all nine.
  clockCross: (p) => !!p.clock && [1, 3, 4, 5, 7].every((i) => p.cubies[i].r === 0),
  gearCorners: (p) => !!p.gear && p.standing().corners,
  gearPlaces: (p) => !!p.gear && p.standing().corners && p.standing().places,
  mixupCorners: (p) => !!p.mixup && p.standing().corners,
  mixupCentres: (p) => !!p.mixup && p.standing().corners && p.standing().centres,
  mixupPlaces: (p) => !!p.mixup && p.standing().corners && p.standing().places,
  clockFront: (p) => !!p.clock && p.cubies.slice(0, 9).every((c) => c.r === 0),
  // Pyraminx: each tip turned as its centre, then the three centres around the yellow face, its edges.
  pyraTips: (p) => p.kind === 'pyraminx' && set(p, 'tips').every((t) => {
    const tip = p.built.pieces[t], axial = set(p, 'axials').find((a) => near(p.built.pieces[a].home.map((v) => v * 2), tip.home));
    return together(p, [t, axial]);
  }),
  pyraCentres: (p) => TWISTY_GOALS.pyraTips(p) && all('pyraminx', ['layerAxials', 'layerTips'])(p),
  pyraLayer: (p) => TWISTY_GOALS.pyraTips(p) && all('pyraminx', ['layerAxials', 'layerTips', 'layerEdges'])(p),
  // Skewb: the yellow face (centre and four corners), the centres, the corners.
  skewbLayer: all('skewb', ['layer']),
  skewbCentres: all('skewb', ['layer', 'centres']),
  // Skewb Diamond: the three top corners, all six corners (the fixed triangles pin the frame), the free triangles.
  diamondTop: all('diamond', ['fixed', 'top']),
  diamondCorners: all('diamond', ['fixed', 'corners']),
  // Dino: the three edges round one corner, the six next to them, the last three.
  dinoFirst: all('dino', ['first']),
  dinoMiddle: all('dino', ['first', 'middle']),
  // 2x2x3: the yellow layer, the middle pieces, the white layer.
  towerBottom: all('tower', ['bottom']),
  towerMiddle: all('tower', ['bottom', 'middle']),
  // Floppy: the back-left corner, the back and left edges, the back-right corner, the right edge.
  floppyCorner: home('floppy', ['firstCorner']),
  floppyEdges: home('floppy', ['firstEdges']),
  floppyBack: home('floppy', ['secondCorner']),
  floppyRight: home('floppy', ['rightEdge']),
  // FTO: corners, edges, centres.
  ftoCorners: all('fto', ['corners']),
  ftoEdges: all('fto', ['corners', 'edges']),
  // Megaminx: the grey star, the grey face, the layers up to the last face, then the last face as a 3x3's.
  megaStar: all('megaminx', ['star']),
  megaFirst: all('megaminx', ['first']),
  megaLower: all('megaminx', ['lower']),
  megaEdgesUp: all('megaminx', ['lower'], (p, g) => set(p, 'topEdges').every((i) => facingIn(p, g, i, 'W'))),
  megaEdges: all('megaminx', ['lower', 'topEdges']),
  megaCornersPlaced: all('megaminx', ['lower', 'topEdges'], (p, g) => set(p, 'topCorners').every((i) => placedIn(p, g, i))),
  // Kilominx: the grey face, the corners up to the last face, the last corners placed.
  // Gigaminx: every face one colour inside (its inner pieces look alike and may stand in each other's
  // places), then every edge whole.
  gigaCentres: all('gigaminx', ['centres']),
  gigaEdges: all('gigaminx', ['centres', 'edges']),
  kiloFirst: all('kilominx', ['first']),
  kiloLower: all('kilominx', ['lower']),
  kiloPlaced: all('kilominx', ['lower'], (p, g) => set(p, 'top').every((i) => placedIn(p, g, i))),
  // Square-1: a known shape, cube shape, the colours in their layers, the corners (with the middle), all.
  sq1Known: (p) => p.kind === 'square1' && knownShape(p),
  sq1Shape: (p) => p.kind === 'square1' && cubeShape(p),
  sq1Split: (p) => p.kind === 'square1' && cubeShape(p) && whiteUp(p),
  sq1Corners: (p) => p.kind === 'square1' && cubeShape(p) && whiteUp(p) && together(p, set(p, 'cornersAndMiddle')),
  // Square-2 (its left middle half never moves, so nothing stands turned as a whole): the middle,
  // the bottom layer, a top that three at a time can finish.
  sq2Middle: home('square2', ['middle']),
  sq2Bottom: home('square2', ['middle', 'bottom']),
  sq2Even: (p) => home('square2', ['middle', 'bottom'])(p) && topEven(p),
  rediCorners: home('redi', ['corners']),
  ivyCorners: home('ivy', ['corners']),
  duoCorners: home('pyraminxduo', ['corners']),
  // Four corners that share no edge always change places among themselves, three at a time by a turn;
  // the later steps only swap them two and two. So all four at home or none: never just one.
  msPlaces: (p) => p.kind === 'masterskewb' && [1, -1].every((side) => {
    const four = set(p, 'corners').filter((i) => Math.sign(p.built.pieces[i].home.reduce((a, v) => a * v, 1)) === side);
    return four.filter((i) => p.position(p.cubies[i]).every((v, k) => Math.abs(v - p.built.pieces[i].home[k]) < 1e-3)).length !== 1;
  }),
  msEdges: home('masterskewb', ['edges']),
  msCentres: home('masterskewb', ['edges', 'centres']),
  msWings: home('masterskewb', ['edges', 'centres', 'wings']),
  rexEdges: home('rex', ['edges']),
  rexCentres: home('rex', ['edges', 'centres']),
  fadiCorners: home('fadi', ['corners']),
  fadiMiddles: home('fadi', ['corners', 'middles']),
  dino4First: all('dino4', ['green']),
  dino4Second: all('dino4', ['green', 'blue']),
  ultLayer: all('ultimate', ['layer']),
  // The big pieces at their places; each may still be turned over.
  ultBig: all('ultimate', ['layer'], (p, g) => set(p, 'big').every((i) => placedIn(p, g, i))),
  ultSmall: all('ultimate', ['layer', 'small'], (p, g) => set(p, 'big').every((i) => placedIn(p, g, i))),
  crystalFirst: all('crystal', ['first']),
  crystalLower: all('crystal', ['lower']),
  crystalPlaced: all('crystal', ['lower'], (p, g) => set(p, 'top').every((i) => placedIn(p, g, i))),
  crystalCorners: all('crystal', ['corners']),
  mpFirst: all('masterpyraminx', ['tips', 'corners', 'centres']),
  mpMiddles: all('masterpyraminx', ['tips', 'corners', 'centres', 'middles']),
  ppFirst: all('professorpyraminx', ['tips', 'corners', 'middle']),
  ppCentres: all('professorpyraminx', ['tips', 'corners', 'centres']),
  ppInner: all('professorpyraminx', ['tips', 'corners', 'centres', 'inner']),
  teraCentres: all('teraminx', ['centres']),
  teraEdges: all('teraminx', ['centres', 'edges']),
  dominoCorners: all('domino', ['centres', 'corners']),
  tetraCentres: all('tetraminx', ['layerAxials']),
  tetraLayer: all('tetraminx', ['layer']),
  fusedCorners: home('fused', ['corners']),
  bigCorners: home('bigblock', ['corners']),
  jingCorners: all('jing', ['corners']),
  jingEdges: all('jing', ['corners', 'edges']),
  mskewbBottom: all('mirrorskewb', ['bottom']),
  mskewbCorners: all('mirrorskewb', ['corners']),
  mpyraTips: (p) => p.kind === 'mirrorpyra' && set(p, 'tips').every((t) => {
    const tip = p.built.pieces[t], beside = (a) => Math.hypot(...p.built.pieces[a].home.map((v, k) => v - tip.home[k]));
    return together(p, [t, set(p, 'axials').reduce((a, b) => (beside(b) < beside(a) ? b : a))]);
  }),
  mpyraCentres: all('mirrorpyra', ['layerAxials']),
  mpyraLayer: all('mirrorpyra', ['layer']),
  heliCorners: all('helicopter', ['corners']),
  curvyEdges: all('curvycopter', ['edges']),
  curvyCorners: all('curvycopter', ['edges', 'corners']),
  ss1Shape: (p) => p.kind === 'supersquare1' && fourSquare(p),
  ss1Inner: (p) => p.kind === 'supersquare1' && fourSquare(p) && home('supersquare1', ['inner'])(p),
  redidoCorners: all('redidodeca', ['corners']),
  star1Corners: all('starminx1', ['corners']),
  star2Edges: all('starminx2', ['edges']),
  star2Centres: all('starminx2', ['edges', 'centres']),
  pentCorners: all('pentultimate', ['corners']),
  mkiloCentres: all('masterkilominx', ['centres']),
  mkiloEdges: all('masterkilominx', ['centres', 'edges']),
  p6First: all('pyraminx6', ['first']),
  p6Centres: all('pyraminx6', ['first', 'centres']),
  p6Deep: all('pyraminx6', ['first', 'centres', 'deep']),
  petaCentres: all('petaminx', ['centres']),
  petaEdges: all('petaminx', ['centres', 'edges']),
  c123Corners: all('cuboid123', ['corners']),
  c224Inner: all('cuboid224', ['inner']),
  c234Corners: all('cuboid234', ['corners']),
  c234Inner: all('cuboid234', ['corners', 'inner']),
  c234Centres: all('cuboid234', ['corners', 'inner', 'centres']),
  c445Centres: all('cuboid445', ['centres']),
  c445Upright: all('cuboid445', ['centres', 'upright']),
  c445Sides: all('cuboid445', ['centres', 'upright', 'sides']),
  c445Corners: all('cuboid445', ['centres', 'upright', 'sides', 'corners']),
  c334Inner: all('cuboid334', ['inner']),
  c334Centres: all('cuboid334', ['inner', 'centres']),
  c334Corners: all('cuboid334', ['inner', 'centres', 'corners']),
  c344Centres: all('cuboid344', ['centres']),
  c344Slice: all('cuboid344', ['centres', 'slice']),
  c344Corners: all('cuboid344', ['centres', 'slice', 'corners']),
  c355Centres: all('cuboid355', ['centres']),
  c355Slice: all('cuboid355', ['centres', 'slice']),
  c355Corners: all('cuboid355', ['centres', 'slice', 'corners']),
  // Square-0 is a cube again once every block is in its own layer (a block in the other layer stands mirrored).
  sq0Split: (p) => p.kind === 'square0' && set(p, 'blocks').every((i) => p.position(p.cubies[i])[1] * p.built.pieces[i].home[1] > 0),
  sq0Mid: (p) => TWISTY_GOALS.sq0Split(p) && home('square0', ['middle'])(p),
  sq0Bottom: (p) => TWISTY_GOALS.sq0Split(p) && home('square0', ['middle', 'bottom'])(p),
};

// The pieces a goal asks for stand at home, the puzzle not turned as a whole (the view shows them still).
const GOAL_SETS = {
  pyraTips: ['tips', 'axials'], pyraCentres: ['layerAxials', 'layerTips'], pyraLayer: ['layerAxials', 'layerTips', 'layerEdges'],
  skewbLayer: ['layer'], skewbCentres: ['layer', 'centres'],
  diamondTop: ['fixed', 'top'], diamondCorners: ['fixed', 'corners'],
  dinoFirst: ['first'], dinoMiddle: ['first', 'middle'], towerBottom: ['bottom'], towerMiddle: ['bottom', 'middle'],
  floppyCorner: ['firstCorner'], floppyEdges: ['firstEdges'], floppyBack: ['secondCorner'], floppyRight: ['rightEdge'],
  ftoCorners: ['corners'], ftoEdges: ['corners', 'edges'],
  megaStar: ['star'], megaFirst: ['first'], megaLower: ['lower'], megaEdgesUp: ['lower'], megaEdges: ['lower', 'topEdges'], megaCornersPlaced: ['lower', 'topEdges'],
  kiloFirst: ['first'], kiloLower: ['lower'], kiloPlaced: ['lower'],
  gigaCentres: ['centres'], gigaEdges: ['centres', 'edges'],
  sq2Middle: ['middle'], sq2Bottom: ['middle', 'bottom'], sq2Even: ['middle', 'bottom'],
  rediCorners: ['corners'], fusedCorners: ['corners'], bigCorners: ['corners'], jingCorners: ['corners'], jingEdges: ['corners', 'edges'],
  mskewbBottom: ['bottom'], mskewbCorners: ['corners'], mpyraCentres: ['layerAxials'], mpyraLayer: ['layer'], heliCorners: ['corners'],
  redidoCorners: ['corners'], p6First: ['first'], p6Centres: ['first', 'centres'], p6Deep: ['first', 'centres', 'deep'],
  petaCentres: ['centres'], petaEdges: ['centres', 'edges'],
  star1Corners: ['corners'], star2Edges: ['edges'], star2Centres: ['edges', 'centres'], pentCorners: ['corners'],
  mkiloCentres: ['centres'], mkiloEdges: ['centres', 'edges'],
  ivyCorners: ['corners'], duoCorners: ['corners'],
  msEdges: ['edges'], msCentres: ['edges', 'centres'], msWings: ['edges', 'centres', 'wings'], rexEdges: ['edges'], rexCentres: ['edges', 'centres'],
  dino4First: ['green'], dino4Second: ['green', 'blue'],
  ultLayer: ['layer'], ultBig: ['layer'], ultSmall: ['layer', 'small'],
  crystalFirst: ['first'], crystalLower: ['lower'], crystalPlaced: ['lower'], crystalCorners: ['corners'],
  mpFirst: ['tips', 'corners', 'centres'], mpMiddles: ['tips', 'corners', 'centres', 'middles'],
  ppFirst: ['tips', 'corners', 'middle'], ppCentres: ['tips', 'corners', 'centres'], ppInner: ['tips', 'corners', 'centres', 'inner'],
  teraCentres: ['centres'], teraEdges: ['centres', 'edges'], dominoCorners: ['centres', 'corners'],
  tetraCentres: ['layerAxials'], tetraLayer: ['layer'], c123Corners: ['corners'], c224Inner: ['inner'],
  c234Corners: ['corners'], c234Inner: ['corners', 'inner'], c234Centres: ['corners', 'inner', 'centres'],
  c445Centres: ['centres'], c445Upright: ['centres', 'upright'], c445Sides: ['centres', 'upright', 'sides'],
  c445Corners: ['centres', 'upright', 'sides', 'corners'],
  c334Inner: ['inner'], c334Centres: ['inner', 'centres'], c334Corners: ['inner', 'centres', 'corners'],
  c344Centres: ['centres'], c344Slice: ['centres', 'slice'], c344Corners: ['centres', 'slice', 'corners'],
  c355Centres: ['centres'], c355Slice: ['centres', 'slice'], c355Corners: ['centres', 'slice', 'corners'],
  sq0Bottom: ['middle', 'bottom'], ss1Inner: ['inner'],
};
export function inPlace(p, goal) {
  if (!GOAL_SETS[goal]) return true;
  const { pieces } = p.built;
  // Pyraminx tips: the tip of the top corner may stand turned with its centre (both turn with U).
  const list = goal === 'pyraTips' ? [] : sets(p, GOAL_SETS[goal]);
  return list.every((i) => p.built.solved[0].has(pieces[i].look[p.cubies[i].r]));
}

// Pieces drawn in colour in a step (the rest grey): FOCUS keys 'tw.<puzzle>.<set>'.
const cubieTest = (kind, name) => (cubie) => {
  const q = { home: cubie.home, faces: cubie.faces };
  return SETS[kind][name](q);
};
export const TWISTY_FOCUS = Object.fromEntries(Object.entries(SETS).flatMap(([kind, list]) => Object.keys(list).map((name) => ['tw.' + kind + '.' + name, cubieTest(kind, name)])));
const anyOf = (...keys) => (cubie) => keys.some((k) => TWISTY_FOCUS[k](cubie));
Object.assign(TWISTY_FOCUS, {
  'tw.pyraminx.tipsAndAxials': anyOf('tw.pyraminx.tips', 'tw.pyraminx.axials'),
  'tw.pyraminx.layer': anyOf('tw.pyraminx.layerAxials', 'tw.pyraminx.layerTips', 'tw.pyraminx.layerEdges'),
  'tw.diamond.topFixed': anyOf('tw.diamond.top', 'tw.diamond.fixed'),
  'tw.diamond.cornersFixed': anyOf('tw.diamond.corners', 'tw.diamond.fixed'),
  'tw.dino.lower': anyOf('tw.dino.first', 'tw.dino.middle'),
  'tw.tower.lower': anyOf('tw.tower.bottom', 'tw.tower.middle'),
  'tw.fto.cornersEdges': anyOf('tw.fto.corners', 'tw.fto.edges'),
});

// ---------- moves ----------
// The inverse of a move on a twisty puzzle: U2 on a Megaminx is undone by U2', «/» by itself.
export function invertTwisty(p, move) {
  if (move === '/') return move;
  if (/^\(.*\)$/.test(move)) return `(${move.slice(1, -1).split(',').map((v) => -v).join(',')})`;
  const x = p.parse(move), t = p.turnOf(x.turn);
  return p.moveText(x.turn, stepOf(-x.step, t.order));
}
// Notation: the move turns some pieces, its inverse brings them back, and made again and again it
// comes back to the start (a turn of a part, not of the whole).
export function turnsPart(name, move) {
  const p = name === 'gear' ? new Gear() : name === 'mixup' ? new Mixup() : new Twisty(name);
  p.apply(move);
  if (p.isSolved() && p.state.every((r) => r === 0)) return false;
  const moved = p.state.some((r) => r !== 0) && !p.state.every((r) => r === p.state[0]);
  p.apply(invertTwisty(p, move));
  if (!p.state.every((r) => r === 0)) return false;
  for (let k = 1; k <= 12; k++) { p.apply(move); if (p.state.every((r) => r === 0)) return moved; }
  return false;
}

// ---------- the lessons ----------
const notation = (puzzle, moves) => ({
  id: puzzle + '.notation', goal: 'turnsPart', notation: true,
  cases: moves.map(([key, alg]) => ({ id: 'move.' + puzzle + '.' + key, alg })),
});
const intro = (puzzle, alg, parts) => ({
  id: puzzle + '.intro', goal: null,
  cases: parts.map((part) => ({ id: puzzle + '.intro.' + part, focus: 'tw.' + puzzle + '.' + part, alg })),
});
const c = (id, alg, pre) => ({ id, alg, ...(pre ? { pre } : {}) });

// Pyraminx: tips, the three centres round the yellow face, its edges, the last three edges.
const PYRA_LL = "R U R' U R U R'";
const PYRAMINX = {
  method: 'pyraminx.method',
  steps: [
    intro('pyraminx', "R U' L B' u r'", ['tips', 'axials', 'edges']),
    notation('pyraminx', [['U', 'U'], ['Ui', "U'"], ['u', 'u'], ['L', 'L'], ['R', 'R'], ['B', 'B']]),
    { id: 'pyraminx.tips', focus: 'tw.pyraminx.tipsAndAxials', goal: 'pyraTips', keep: [], cases: [
      c('pyraminx.tips.one', 'u', "R U' L B R' U"), c('pyraminx.tips.back', "b'", "R U' L B R' U"), c('pyraminx.tips.all', "u l' r b", "R U' L B R' U"),
    ] },
    { id: 'pyraminx.centres', focus: 'tw.pyraminx.layer', goal: 'pyraCentres', keep: ['pyraTips'], cases: [
      c('pyraminx.centres.one', 'L', "U R U' R' L' U L B U' B'"), c('pyraminx.centres.two', "R' B", "U R U' R' L' U L B U' B'"),
    ] },
    { id: 'pyraminx.layer', focus: 'tw.pyraminx.layer', goal: 'pyraLayer', keep: ['pyraCentres'], cases: [
      c('pyraminx.layer.left', "R U' R'", PYRA_LL + ' U'), c('pyraminx.layer.right', "L' U L", PYRA_LL + ' U'), c('pyraminx.layer.front', "U R U' R'", PYRA_LL + ' U'),
    ] },
    { id: 'pyraminx.last', goal: 'solved', keep: ['pyraLayer'], cases: [
      c('pyraminx.last.right', PYRA_LL), c('pyraminx.last.left', "R' U' R U' R' U' R"),
      c('pyraminx.last.flip', "R' L R L' U L' U' L"), c('pyraminx.last.turn', 'U'),
    ] },
  ],
};

// Skewb (as ruwix's beginner method): the yellow face, the five other centres, the top corners.
const SLEDGE = "UFR' UFL UFR UFL'";
const SKEWB = {
  method: 'skewb.method',
  steps: [
    intro('skewb', "UFR DBL' UBR DFL'", ['corners', 'centres']),
    notation('skewb', [['UFR', 'UFR'], ['UFRi', "UFR'"], ['UBL', 'UBL'], ['DFR', 'DFR']]),
    { id: 'skewb.layer', focus: 'tw.skewb.layer', goal: 'skewbLayer', keep: [], cases: [
      c('skewb.layer.left', "UFR'", SLEDGE + " UBR' UFR UBR UFR'"), c('skewb.layer.back', 'UFR', SLEDGE + " UBR' UFR UBR UFR'"),
      c('skewb.layer.twisted', "UFL UFR UFL' UFR'", SLEDGE + " UBR' UFR UBR UFR'"), c('skewb.layer.up', "UFR' UFL UFR' UFL'", SLEDGE + " UBR' UFR UBR UFR'"),
    ] },
    { id: 'skewb.centres', focus: 'tw.skewb.centres', goal: 'skewbCentres', keep: ['skewbLayer'], cases: [
      c('skewb.centres.right', "UBR UBL' UBR' UBL UFL UFR' UFL' UFR", `(${SLEDGE})x2`),
      c('skewb.centres.left', "UFR' UFL UFR UFL' UBL' UBR UBL UBR'", `(${SLEDGE})x2`),
      c('skewb.centres.pairs', "(UBL UBR UFL' UFR')x2 UFL UFR UBR UFL UBR' UFL' UBR' UFR'", `(${SLEDGE})x2`),
    ] },
    { id: 'skewb.corners', focus: 'tw.skewb.corners', goal: 'solved', keep: ['skewbCentres'], cases: [
      c('skewb.corners.four', `(${SLEDGE})x2`), c('skewb.corners.other', "(UFL UFR' UFL' UFR)x2"),
      c('skewb.corners.two', `(${SLEDGE})x2 (UBR' UFR UBR UFR')x2`),
    ] },
  ],
};

// Skewb Diamond (Jaap Scherphuis's method): only four faces turn, Jaap's L R D B = UFL UBR DFR DBL, so
// their triangles stay and pin the frame. The three top corners (round the purple face) one by one from
// the bottom corner (R'D'R, LDL', R'BD'RL' flips one in place), the three bottom corners by turning D and
// twisting two (DL'BRB'L), then the four free triangles (two three-cycles and a double swap).
const DIA_TWIST = "DFR UFL' DBL UBR DBL' UFL";
const DIA_CENTRES = "(UFL UBR' UFL' UBR')x2";
const DIA_MESS = `${DIA_TWIST} DFR ${DIA_CENTRES}`; // the bottom corners and the free triangles only
const DIAMOND = {
  method: 'diamond.method',
  steps: [
    intro('diamond', "UBR DFR' UFL DBL'", ['corners', 'fixed', 'free']),
    notation('diamond', [['UBR', 'UBR'], ['UBRi', "UBR'"], ['UFL', 'UFL'], ['DFR', 'DFR'], ['DBL', 'DBL']]),
    { id: 'diamond.top', focus: 'tw.diamond.topFixed', goal: 'diamondTop', keep: [], cases: [
      c('diamond.top.right', "UBR' DFR' UBR", DIA_MESS), c('diamond.top.left', "UFL DFR UFL'", DIA_MESS),
      c('diamond.top.turn', "DFR UBR' DFR' UBR", DIA_MESS), c('diamond.top.flip', "UBR' DBL DFR' UBR UFL'", DIA_MESS),
    ] },
    { id: 'diamond.bottom', focus: 'tw.diamond.cornersFixed', goal: 'diamondCorners', keep: ['diamondTop'], cases: [
      c('diamond.bottom.turn', 'DFR', DIA_CENTRES), c('diamond.bottom.back', "DFR'", DIA_CENTRES),
      c('diamond.bottom.twist', DIA_TWIST, DIA_CENTRES),
    ] },
    { id: 'diamond.centres', focus: 'tw.diamond.free', goal: 'solved', keep: ['diamondCorners'], cases: [
      c('diamond.centres.anti', DIA_CENTRES), c('diamond.centres.clock', "(UBR UFL UBR UFL')x2"),
      c('diamond.centres.swap', "UBR DFR UBR DFR UBR DBL' UFL' DBL' UFL' DBL'"),
    ] },
  ],
};

// Dino (Jaap Scherphuis's method): the three edges round the yellow-blue-orange corner, the six next to
// them, each put in by a top corner, a bottom corner and the top corner back, then the last three edges
// round the white-green-red corner with at most one turn.
const DINO_MIX = "UFR UBR' DFR UFL'"; // none of the first three edges
const DINO = {
  method: 'dino.method',
  steps: [
    intro('dino', "UFR DBL' UBR DFL'", ['first', 'middle', 'last']),
    notation('dino', [['UFR', 'UFR'], ['UFRi', "UFR'"], ['UFL', 'UFL'], ['UBL', 'UBL'], ['DFR', 'DFR']]),
    { id: 'dino.first', focus: 'tw.dino.first', goal: 'dinoFirst', keep: [], cases: [
      c('dino.first.back', "UBL'", DINO_MIX), c('dino.first.left', 'UBL', DINO_MIX), c('dino.first.far', 'UFL UBL', DINO_MIX),
    ] },
    { id: 'dino.middle', focus: 'tw.dino.lower', goal: 'dinoMiddle', keep: ['dinoFirst'], cases: [
      c('dino.middle.side', "UFL UFR UFL'", 'UFR'), c('dino.middle.top', "UFL UFR' UFL'", 'UFR'),
      c('dino.middle.down', "DFR UFR' DFR'", 'UFR'),
    ] },
    { id: 'dino.last', goal: 'solved', keep: ['dinoMiddle'], cases: [
      c('dino.last.clock', 'UFR'), c('dino.last.anti', "UFR'"),
    ] },
  ],
};

// 2x2x3: the yellow layer, the middle pieces, the white corners by three-cycles.
const TOWER = {
  method: 'tower.method',
  steps: [
    intro('tower', "R2 U F2 D' L2 U'", ['bottom', 'middle', 'top']),
    notation('tower', [['U', 'U'], ['Ui', "U'"], ['D', 'D'], ['R2', 'R2'], ['F2', 'F2']]),
    { id: 'tower.bottom', focus: 'tw.tower.bottom', goal: 'towerBottom', keep: [], cases: [
      c('tower.bottom.above', "R2 U R2 U' R2", 'U R2 U2 R2 U2 R2 U'), c('tower.bottom.back', "U R2 U R2 U' R2", 'U R2 U2 R2 U2 R2 U'),
    ] },
    { id: 'tower.middle', focus: 'tw.tower.lower', goal: 'towerMiddle', keep: ['towerBottom'], cases: [
      c('tower.middle.swap', 'R2 U2 R2 U2 R2 U2', "U'"), c('tower.middle.cycle', "R2 D' U F2 D U'", "U'"),
    ] },
    { id: 'tower.top', goal: 'solved', keep: ['towerMiddle'], cases: [
      c('tower.top.turn', 'U'), c('tower.top.right', "F2 U F2 R2 D R2 D' R2 U R2"), c('tower.top.left', "R2 U' F2 D R2 D' R2 U F2 R2"),
    ] },
  ],
};

// Floppy (Jaap Scherphuis's method; his half turns B F L R are the app's B2 F2 L2 R2): the back-left
// corner, the back and left edges (LBL, BLB), the back-right corner (R or FR), the right edge (RFRFR),
// then F puts the front edge and the front corners right together.
const FLOPPY = {
  method: 'floppy.method',
  steps: [
    intro('floppy', 'R2 F2 L2 B2 R2', ['corners', 'edges']),
    notation('floppy', [['R2', 'R2'], ['L2', 'L2'], ['F2', 'F2'], ['B2', 'B2']]),
    { id: 'floppy.corner', focus: 'tw.floppy.firstCorner', goal: 'floppyCorner', keep: [], cases: [
      c('floppy.corner.left', 'L2', 'R2 F2'), c('floppy.corner.back', 'B2', 'R2 F2'), c('floppy.corner.across', 'F2 L2', 'R2 F2'),
    ] },
    { id: 'floppy.edges', focus: 'tw.floppy.firstEdges', goal: 'floppyEdges', keep: ['floppyCorner'], cases: [
      c('floppy.edges.back', 'L2 B2 L2', 'R2 F2'), c('floppy.edges.left', 'B2 L2 B2', 'R2 F2'),
      c('floppy.edges.both', 'L2 B2 L2 B2 L2 B2', 'R2 F2'),
    ] },
    { id: 'floppy.corner2', focus: 'tw.floppy.secondCorner', goal: 'floppyBack', keep: ['floppyEdges'], cases: [
      c('floppy.corner2.front', 'R2', 'F2'), c('floppy.corner2.left', 'F2 R2', 'F2'),
    ] },
    { id: 'floppy.right', focus: 'tw.floppy.rightEdge', goal: 'floppyRight', keep: ['floppyBack'], cases: [
      c('floppy.right.flip', 'R2 F2 R2 F2 R2', 'F2'),
    ] },
    { id: 'floppy.front', goal: 'solved', keep: ['floppyRight'], cases: [c('floppy.front.flip', 'F2')] },
  ],
};

// FTO: corners by face turns, edges by a six-move cycle, centres by a commutator.
const FTO_EDGES = "F U F U' F' U'";
const FTO_CENTRES = "U F R F' U' L U F R' F' U' L'";
const FTO = {
  method: 'fto.method',
  steps: [
    intro('fto', "U R' F L' BR D'", ['corners', 'edges', 'centres']),
    notation('fto', [['U', 'U'], ['Ui', "U'"], ['F', 'F'], ['R', 'R'], ['BR', 'BR']]),
    { id: 'fto.corners', focus: 'tw.fto.corners', goal: 'ftoCorners', keep: [], cases: [
      c('fto.corners.turn', 'U', FTO_EDGES + ' ' + FTO_CENTRES), c('fto.corners.cycle', "U F' U'", FTO_EDGES + ' ' + FTO_CENTRES),
      c('fto.corners.twist', "R U R' F' U'", FTO_EDGES + ' ' + FTO_CENTRES),
    ] },
    { id: 'fto.edges', focus: 'tw.fto.cornersEdges', goal: 'ftoEdges', keep: ['ftoCorners'], cases: [
      c('fto.edges.right', FTO_EDGES, FTO_CENTRES), c('fto.edges.left', "U F U F' U' F'", FTO_CENTRES),
    ] },
    { id: 'fto.centres', goal: 'solved', keep: ['ftoEdges'], cases: [
      c('fto.centres.right', FTO_CENTRES), c('fto.centres.left', "L U F R F' U' L' U F R' F' U'"),
    ] },
  ],
};

// Megaminx: the grey star, the grey corners, the layers up to the last face, then four last steps.
const MEGA_TOP = "U R F' U2 L BR'";
const MEGA_LL = "F R U R' U' F'";
const MEGA_EP = "R U R' U R U2' R' U";
const MEGA_CP = "L' U2 R U2' L U2 R' U2'";
const T5 = "R' DR' R DR";
const MEGAMINX = {
  method: 'megaminx.method',
  steps: [
    intro('megaminx', "R U F' DR L2 U'", ['centres', 'edges', 'corners']),
    notation('megaminx', [['U', 'U'], ['Ui', "U'"], ['U2', 'U2'], ['R', 'R'], ['F', 'F'], ['DR', 'DR']]),
    { id: 'megaminx.star', focus: 'tw.megaminx.star', goal: 'megaStar', keep: [], cases: [
      c('megaminx.star.side', "DR2'", MEGA_TOP), c('megaminx.star.between', "F DR2'", MEGA_TOP), c('megaminx.star.top', "F2 DR2'", MEGA_TOP),
    ] },
    { id: 'megaminx.corners', focus: 'tw.megaminx.first', goal: 'megaFirst', keep: ['megaStar'], cases: [
      c('megaminx.corners.right', "DR F DR'", MEGA_TOP), c('megaminx.corners.left', "DL' F' DL", MEGA_TOP),
      c('megaminx.corners.front', "DR F2 DR' F' DR F DR'", MEGA_TOP), c('megaminx.corners.twisted', "DR F2 DR' F2' DR F DR'", MEGA_TOP),
    ] },
    { id: 'megaminx.layers', focus: 'tw.megaminx.lower', goal: 'megaLower', keep: ['megaFirst'], cases: [
      c('megaminx.layers.cornerRight', "R U R'", MEGA_LL), c('megaminx.layers.cornerFront', "F' U' F", MEGA_LL),
      c('megaminx.layers.edgeRight', "U R U' R' U' F' U F", MEGA_LL), c('megaminx.layers.edgeLeft', "U' L' U L U F U' F'", MEGA_LL),
    ] },
    { id: 'megaminx.eo', goal: 'megaEdgesUp', keep: ['megaLower'], cases: [
      c('megaminx.eo.next', "F U R U' R' F'", MEGA_EP), c('megaminx.eo.apart', MEGA_LL, MEGA_EP),
    ] },
    { id: 'megaminx.ep', goal: 'megaEdges', keep: ['megaLower', 'megaEdgesUp'], cases: [
      c('megaminx.ep.right', MEGA_EP, MEGA_CP), c('megaminx.ep.left', "U' R U2 R' U' R U' R'", MEGA_CP),
    ] },
    { id: 'megaminx.cp', goal: 'megaCornersPlaced', keep: ['megaEdges'], cases: [
      c('megaminx.cp.right', MEGA_CP, `(${T5})x2 U (${T5})x4 U'`), c('megaminx.cp.left', "R U2' L' U2 R' U2' L U2", `(${T5})x2 U (${T5})x4 U'`),
    ] },
    { id: 'megaminx.co', goal: 'solved', keep: ['megaCornersPlaced'], cases: [
      c('megaminx.co.two', `(${T5})x2 U (${T5})x4 U'`), c('megaminx.co.three', `(${T5})x2 U (${T5})x2 U (${T5})x2 U2'`),
    ] },
  ],
};

// Kilominx: the Megaminx's corners alone.
// Gigaminx: three pieces at a time (a turn, a second turn, both back), the kinds from the inside
// out, so that what a step disturbs is always a kind that comes later.
const GIGAMINX = {
  method: 'gigaminx.method',
  steps: [
    intro('gigaminx', "Rw U F' DRw L2 Uw'", ['centres', 'edges', 'corners']),
    notation('gigaminx', [['U', 'U'], ['Uw', 'Uw'], ['Uwi', "Uw'"], ['DRw', 'DRw']]),
    { id: 'gigaminx.centres', focus: 'tw.gigaminx.centres', goal: 'gigaCentres', keep: [], cases: [
      c('gigaminx.centres.cross', "F Uw F' Uw'"), c('gigaminx.centres.points', "F DRw F' Uw F DRw' F' Uw'"),
    ] },
    { id: 'gigaminx.edges', focus: 'tw.gigaminx.noCorners', goal: 'gigaEdges', keep: ['gigaCentres'], cases: [
      c('gigaminx.edges.middle', "F U F' U'"), c('gigaminx.edges.wing', "F DR F' Uw F DR' F' Uw'"),
    ] },
    { id: 'gigaminx.corners', goal: 'solved', keep: ['gigaEdges'], cases: [
      c('gigaminx.corners.three', "F DR F' U F DR' F' U'"),
    ] },
  ],
};

const KILOMINX = {
  method: 'kilominx.method',
  steps: [
    intro('kilominx', "R U F' DR L2 U'", ['first', 'lower', 'top']),
    notation('kilominx', [['U', 'U'], ['Ui', "U'"], ['U2', 'U2'], ['R', 'R'], ['DR', 'DR']]),
    { id: 'kilominx.first', focus: 'tw.kilominx.first', goal: 'kiloFirst', keep: [], cases: [
      c('megaminx.corners.right', "DR F DR'", MEGA_TOP), c('megaminx.corners.left', "DL' F' DL", MEGA_TOP),
      c('megaminx.corners.front', "DR F2 DR' F' DR F DR'", MEGA_TOP),
    ] },
    { id: 'kilominx.layers', focus: 'tw.kilominx.lower', goal: 'kiloLower', keep: ['kiloFirst'], cases: [
      c('megaminx.layers.cornerRight', "R U R'", MEGA_CP), c('megaminx.layers.cornerFront', "F' U' F", MEGA_CP),
    ] },
    { id: 'kilominx.cp', goal: 'kiloPlaced', keep: ['kiloLower'], cases: [
      c('megaminx.cp.right', MEGA_CP, `(${T5})x2 U (${T5})x4 U'`), c('megaminx.cp.left', "R U2' L' U2 R' U2' L U2", `(${T5})x2 U (${T5})x4 U'`),
    ] },
    { id: 'kilominx.co', goal: 'solved', keep: ['kiloPlaced'], cases: [
      c('megaminx.co.two', `(${T5})x2 U (${T5})x4 U'`), c('megaminx.co.three', `(${T5})x2 U (${T5})x2 U (${T5})x2 U2'`),
    ] },
  ],
};

// Square-1: cube shape first (into a known shape, then the star's or the twin layers' route to the cube),
// then the colours to their layers, the corners, the edges, the parity.
const SQ_CORNERS = '/ (3,-3) / (0,3) / (-3,0) / (3,0) / (-3,0) /';
const SQ_EDGES = '(0,-2) / (0,3) / (-1,-1) / (1,-2) / (0,2)';
const SQ_PARITY = '/ (-3,-3) / (-1,0) / (2,2) / (-2,0) / (-2,-2) / (1,0) / (3,3) / (2,0) / (-3,-3) / (-3,0) / (1,1) / (3,0) / (-1,-1) / (4,3)';
const SQ_STAR = [
  '/ (2,4) / (1,2) / (3,3) /', '/ (-2,2) / (3,4) / (-4,3) / (5,4) / (-6,3) /', '/ (4,2) / (1,-4) / (3,0) /',
  '/ (4,0) / (-5,-4) / (-2,3) / (5,4) / (-6,3) /', '/ (-2,-2) / (0,1) / (-3,-3) /',
];
const SQUARE1 = {
  method: 'square1.method',
  steps: [
    intro('square1', '/ (0,3) / (-3,-3) / (1,0)', ['corners', 'edges', 'middle']),
    notation('square1', [['u1', '(1,0)'], ['d1', '(0,1)'], ['u3', '(3,0)'], ['slash', '/'], ['ud', '(-1,0)']]),
    // Into a known shape (the star below, or twin layers): «/» swaps the right halves, so a half with
    // more corners on top than below sends corners down. Each start is a shape of its own (pre = a way to
    // it and the case played forwards, so the start is that shape and the case ends in the star).
    { id: 'square1.known', goal: 'sq1Known', keep: [], cases: [
      c('square1.known.three', '(-4,0) /', '/ (3,3) / (2,1) / (0,-4) / (-4,0) /'),
      c('square1.known.four', '(4,-2) / (-4,-2) /', '/ (0,3) / (0,1) / (0,2) / (2,0) / (-1,0) / (4,-2) / (-4,-2) /'),
      c('square1.known.starUp', '/ (6,6) /', '/ (0,3) / (2,-5) / (4,2) / / (6,6) /'),
    ] },
    // From the star (six corners below) to the cube: the two top corners with 0 … 4 edges between them
    // on the shorter way; Jaap Scherphuis's five sequences with the signs turned for the app's model.
    { id: 'square1.star', goal: 'sq1Shape', keep: ['sq1Known'], cases: SQ_STAR.map((alg, k) => c('square1.star.e' + k, alg)) },
    // Twin layers fall one shape per «/»: scallops → barrels → kites → squares; then the middle.
    { id: 'square1.twins', goal: 'sq1Shape', keep: ['sq1Known'], cases: [
      c('square1.twins.kite', '(1,0) /'), c('square1.twins.barrel', '/ (-3,-3) /'),
      c('square1.twins.scallop', '/ (-2,-1) / (-3,-3) /'), c('square1.twins.middle', '/ (6,0) / (6,0) /'),
    ] },
    { id: 'square1.split', goal: 'sq1Split', keep: ['sq1Shape'], cases: [
      c('square1.split.corner', '/ (0,-3) / (0,-1)'), c('square1.split.edges', '/ (1,1) / (0,-1)'),
    ] },
    { id: 'square1.corners', focus: 'tw.square1.cornersAndMiddle', goal: 'sq1Corners', keep: ['sq1Split'], cases: [
      c('square1.corners.down', SQ_CORNERS, SQ_EDGES), c('square1.corners.up', '/ (-3,3) / (3,0) / (0,-3) / (0,3) / (0,-3) /', SQ_EDGES),
    ] },
    { id: 'square1.edges', goal: 'solved', keep: ['sq1Corners'], cases: [c('square1.edges.swap', SQ_EDGES)] },
    { id: 'square1.parity', goal: 'solved', keep: ['sq1Corners'], cases: [
      c('square1.parity.two', SQ_PARITY),
    ] },
  ],
};

// Square-2: one sequence does all the work. SQ2_SWAP swaps the top's front piece with the one right of
// it and the two under them; made between «/ (-1,0)» and its undoing it swaps the top's back piece with
// the bottom's front one (and two top pieces); made twice with a top step between, the swaps below undo
// each other and three top pieces go round. (Found on the model: solver/square2.js uses the same swap.)
const SQ2_SWAP = '/ (-1,0) / (1,1) / (0,-1) /';
const SQUARE2 = {
  method: 'square2.method',
  steps: [
    intro('square2', '/ (1,0) / (0,2) / (-3,1)', ['corners', 'edges', 'middle']),
    notation('square2', [['u1', '(1,0)'], ['d1', '(0,1)'], ['slash', '/'], ['ud', '(-1,0)']]),
    { id: 'square2.middle', focus: 'tw.square2.middle', goal: 'sq2Middle', keep: [], cases: [c('square2.middle.over', '/')] },
    { id: 'square2.bottom', focus: 'tw.square2.bottom', goal: 'sq2Bottom', keep: ['sq2Middle'], cases: [
      c('square2.bottom.in', `/ (-1,0) ${SQ2_SWAP} (1,0) /`),
    ] },
    // The order of the top: one step of the top is twelve pieces going round, which three at a time
    // cannot make; the case is that step alone.
    { id: 'square2.parity', focus: 'tw.square2.top', goal: 'sq2Even', keep: ['sq2Bottom'], cases: [c('square2.parity.step', '(1,0)')] },
    { id: 'square2.top', goal: 'solved', keep: ['sq2Even'], cases: [
      c('square2.top.round', `${SQ2_SWAP} (1,0) ${SQ2_SWAP} (-1,0)`), c('square2.top.back', `(1,0) ${SQ2_SWAP} (-1,0) ${SQ2_SWAP}`),
    ] },
  ],
};

// Mini Pyraminx: only the tips turn, each on its own.
const MINIPYRAMINX = {
  method: 'minipyraminx.method',
  steps: [
    intro('minipyraminx', "u l' r b'", ['tips', 'core']),
    notation('minipyraminx', [['u', 'u'], ['ui', "u'"], ['l', 'l'], ['r', 'r'], ['b', 'b']]),
    { id: 'minipyraminx.tips', focus: 'tw.minipyraminx.tips', goal: 'solved', keep: [], cases: [
      c('minipyraminx.tips.one', 'u'), c('minipyraminx.tips.back', "b'"), c('minipyraminx.tips.all', "u l' r b"),
    ] },
  ],
};

// Master Pyraminx: corner pieces and tips against the face middles, then the middle edges (three at a
// time, each with its wings), then the wings by a three-cycle that moves nothing else.
const MP_WINGS = "L Uw L' Uw'";
const MASTERPYRAMINX = {
  method: 'masterpyraminx.method',
  steps: [
    intro('masterpyraminx', "Uw L' Rw B' u", ['tips', 'corners', 'centres', 'middles', 'wings']),
    notation('masterpyraminx', [['u', 'u'], ['U', 'U'], ['Uw', 'Uw'], ['Uwi', "Uw'"], ['L', 'L']]),
    { id: 'masterpyraminx.first', focus: 'tw.masterpyraminx.first', goal: 'mpFirst', keep: [], cases: [
      c('masterpyraminx.first.corner', 'U', MP_WINGS), c('masterpyraminx.first.tip', 'u', MP_WINGS),
    ] },
    { id: 'masterpyraminx.middles', focus: 'tw.masterpyraminx.noWings', goal: 'mpMiddles', keep: ['mpFirst'], cases: [
      c('masterpyraminx.middles.right', "(Lw Uw Lw' Uw')x2", MP_WINGS), c('masterpyraminx.middles.left', "(Uw Lw Uw' Lw')x2", MP_WINGS),
    ] },
    { id: 'masterpyraminx.wings', goal: 'solved', keep: ['mpMiddles'], cases: [
      c('masterpyraminx.wings.right', MP_WINGS), c('masterpyraminx.wings.left', "Uw L Uw' L'"),
    ] },
  ],
};

// Professor Pyraminx: the Master's first step, the one-coloured pieces, the inner edge pieces, then
// the middle edges and the wings by three-cycles that move nothing else.
const PP_MID = "Lw Uw Lw' Uw'";
const PROFESSORPYRAMINX = {
  method: 'professorpyraminx.method',
  steps: [
    intro('professorpyraminx', "4Uw L' Rw B' u", ['tips', 'corners', 'centres', 'edges']),
    notation('professorpyraminx', [['u', 'u'], ['U', 'U'], ['Uw', 'Uw'], ['4Uw', '4Uw'], ['4Uwi', "4Uw'"]]),
    { id: 'masterpyraminx.first', focus: 'tw.professorpyraminx.first', goal: 'ppFirst', keep: [], cases: [
      c('masterpyraminx.first.corner', 'U', PP_MID), c('masterpyraminx.first.tip', 'u', PP_MID),
    ] },
    { id: 'professorpyraminx.centres', focus: 'tw.professorpyraminx.noEdges', goal: 'ppCentres', keep: ['ppFirst'], cases: [
      c('professorpyraminx.centres.three', "4Lw Uw 4Lw' Uw 4Lw Uw' 4Lw' Uw'", PP_MID),
    ] },
    { id: 'professorpyraminx.inner', focus: 'tw.professorpyraminx.upToDeep', goal: 'ppInner', keep: ['ppCentres'], cases: [
      c('professorpyraminx.inner.three', "(4Lw Uw 4Bw Uw 4Bw' Uw' 4Lw' Uw')x2", PP_MID),
    ] },
    { id: 'professorpyraminx.edges', goal: 'solved', keep: ['ppInner'], cases: [
      c('professorpyraminx.edges.middle', PP_MID), c('professorpyraminx.edges.wing', "4Lw U 4Lw' U'"),
    ] },
  ],
};

// Skewb Ultimate: the Skewb's method (lowest layer, big pieces as centres, small ones as corners), then
// the big pieces that stand turned over, two at a time.
const ULT_MIX = SLEDGE + " UBR' UFR UBR UFR'";
const ULT_TOP = "UBR UBL' UBR' UBL UFL UFR' UFL' UFR UFL UFR' UFL' UFR UBR UBL' UBR' UBL";
const ULT_SIDE = "DFL' UFL DFL UFL' UFR' DFR UFR DFR' UFR' DFR UFR DFR' DFL' UFL DFL UFL'";
const ULTIMATE = {
  method: 'ultimate.method',
  steps: [
    intro('ultimate', "UFR DBL' UBR DFL'", ['small', 'big']),
    notation('ultimate', [['UFR', 'UFR'], ['UFRi', "UFR'"], ['UBL', 'UBL'], ['DFR', 'DFR']]),
    { id: 'ultimate.layer', focus: 'tw.ultimate.layer', goal: 'ultLayer', keep: [], cases: [
      c('ultimate.layer.left', "UFR'", ULT_MIX), c('ultimate.layer.back', 'UFR', ULT_MIX),
      c('ultimate.layer.twisted', "UFL UFR UFL' UFR'", ULT_MIX),
    ] },
    { id: 'ultimate.big', focus: 'tw.ultimate.layerBig', goal: 'ultBig', keep: ['ultLayer'], cases: [
      c('ultimate.big.three', "UBR UBL' UBR' UBL UFL UFR' UFL' UFR", `(${SLEDGE})x2`),
      c('ultimate.big.pairs', "UFR UBR UFR' UFL' UBR' UFL' UBR UFL", `(${SLEDGE})x2`),
    ] },
    { id: 'ultimate.small', goal: 'ultSmall', keep: ['ultBig'], cases: [
      c('ultimate.small.four', `(${SLEDGE})x2`, ULT_TOP), c('ultimate.small.two', `(${SLEDGE})x2 (UBR' UFR UBR UFR')x2`, ULT_TOP),
    ] },
    { id: 'ultimate.flips', goal: 'solved', keep: ['ultSmall'], cases: [
      c('ultimate.flips.top', ULT_TOP), c('ultimate.flips.side', ULT_SIDE), c('ultimate.flips.four', `(${SLEDGE})x6`),
    ] },
  ],
};

// Dino with four colours: the three edges round a corner show one colour, so a colour is done as soon
// as its three places hold it. Green, blue, yellow; red is then right by itself.
const DINO4 = {
  method: 'dino4.method',
  steps: [
    intro('dino4', "UFR DBL' UBR DFL'", ['green', 'blue', 'yellow', 'red']),
    notation('dino', [['UFR', 'UFR'], ['UFRi', "UFR'"], ['UFL', 'UFL'], ['UBL', 'UBL'], ['DFR', 'DFR']]),
    { id: 'dino4.first', focus: 'tw.dino4.green', goal: 'dino4First', keep: [], cases: [
      c('dino4.first.top', 'UBR', "UFL UBL'"), c('dino4.first.front', "DFR'", "UFL UBL'"),
    ] },
    { id: 'dino4.second', focus: 'tw.dino4.greenBlue', goal: 'dino4Second', keep: ['dino4First'], cases: [
      c('dino4.second.left', "UFL UFR' UFL'", "DFR UFR' DFR'"), c('dino4.second.back', "UBR' UFR UBR", "DFR UFR' DFR'"),
    ] },
    { id: 'dino4.last', goal: 'solved', keep: ['dino4Second'], cases: [
      c('dino4.last.left', "UFL' UFR UFL"), c('dino4.last.down', "DFR UFR' DFR'"),
    ] },
  ],
};

// Ivy: four corners turn, each in its place, so the corners first. Two of them share one leaf, so one,
// the other and both back carry three leaves round and leave the corners as they were (found by
// playing the turns on the app's model: U to B, F to U, B to F).
const IVY_LEAVES = "UFR UBL UFR' UBL'";
const IVY = {
  method: 'ivy.method',
  steps: [
    intro('ivy', "UFR DBR' UBL DFL'", ['corners', 'leaves']),
    notation('ivy', [['UFR', 'UFR'], ['UFRi', "UFR'"], ['UBL', 'UBL'], ['DFL', 'DFL'], ['DBR', 'DBR']]),
    { id: 'ivy.corners', focus: 'tw.ivy.corners', goal: 'ivyCorners', keep: [], cases: [
      c('ivy.corners.clock', "UFR'", IVY_LEAVES), c('ivy.corners.anti', 'UFR', IVY_LEAVES),
    ] },
    { id: 'ivy.leaves', goal: 'solved', keep: ['ivyCorners'], cases: [
      c('ivy.leaves.right', IVY_LEAVES), c('ivy.leaves.left', "UBL UFR UBL' UFR'"),
    ] },
  ],
};

// Pyraminx Duo: as the Ivy, four corners that only turn in their places, then the four centres, which
// change places in two pairs (one corner, the next, both back).
const DUO_CENTRES = "U L U' L'";
// Bicube: most faces are locked by a glued block in most positions, so there are no algorithms to
// learn; short scrambles are undone by hand, with the turns that can be made.
const BICUBE_LESSON = {
  method: 'bicube.method',
  steps: [
    intro('bicube', "U' R'", ['blocks', 'free']),
    notation('bicube', [['U', 'U'], ['Ui', "U'"], ['R', 'R'], ['F', 'F']]),
    { id: 'bicube.solve', goal: 'solved', keep: [], cases: [c('bicube.solve.two', 'R U'), c('bicube.solve.three', "R F' U'")] },
  ],
};

const PYRAMINXDUO = {
  method: 'pyraminxduo.method',
  steps: [
    intro('pyraminxduo', "U L' R B'", ['corners', 'centres']),
    notation('pyraminxduo', [['U', 'U'], ['Ui', "U'"], ['L', 'L'], ['R', 'R'], ['B', 'B']]),
    { id: 'pyraminxduo.corners', focus: 'tw.pyraminxduo.corners', goal: 'duoCorners', keep: [], cases: [
      c('pyraminxduo.corners.clock', "U'", DUO_CENTRES), c('pyraminxduo.corners.anti', 'U', DUO_CENTRES),
    ] },
    { id: 'pyraminxduo.centres', goal: 'solved', keep: ['duoCorners'], cases: [
      c('pyraminxduo.centres.right', DUO_CENTRES), c('pyraminxduo.centres.left', "U R U' R'"),
    ] },
  ],
};

// Master Skewb and Rex: no turn leaves the rest alone, so the pieces go one kind after another, each
// with turns that leave the kinds already done as they were (found by playing them on the app's model):
// a pair of corners turned to and fro twice moves no middle; three times, no edge; one pair played
// against another moves only the petals of a Rex (on the Master Skewb, the one-coloured pieces round the
// middles and the corners), and with the last turn on the far side only the corners of a Master Skewb.
const MS_PAIR = "UFR UBR UFR' UBR'";
const MS_WINGS = "UFR DFL' UFR' DFL DFR DFL' UFR DFL UFR' DFR'";
const MASTERSKEWB = {
  method: 'masterskewb.method',
  steps: [
    intro('masterskewb', "UFR DBL' UBR DFL'", ['corners', 'edges', 'centres', 'wings']),
    notation('masterskewb', [['UFR', 'UFR'], ['UFRi', "UFR'"], ['UBR', 'UBR'], ['DFL', 'DFL']]),
    { id: 'masterskewb.places', focus: 'tw.masterskewb.corners', goal: 'msPlaces', keep: [], cases: [
      c('masterskewb.places.clock', 'UFR'), c('masterskewb.places.anti', "UFR'"),
    ] },
    { id: 'masterskewb.edges', focus: 'tw.masterskewb.edges', goal: 'msEdges', keep: ['msPlaces'], cases: [
      c('masterskewb.edges.one', MS_PAIR), c('masterskewb.edges.two', `(${MS_PAIR})x2`),
    ] },
    { id: 'masterskewb.centres', focus: 'tw.masterskewb.centres', goal: 'msCentres', keep: ['msPlaces', 'msEdges'], cases: [
      c('masterskewb.centres.three', `(${MS_PAIR})x3`), c('masterskewb.centres.far', "(UFR DFL UFR' DFL')x2"),
    ] },
    { id: 'masterskewb.wings', focus: 'tw.masterskewb.wings', goal: 'msWings', keep: ['msPlaces', 'msCentres'], cases: [
      c('masterskewb.wings.right', MS_WINGS), c('masterskewb.wings.left', "UFR DFL' UFR' DFL DFR' DFL' UFR DFL UFR' DFR"),
    ] },
    { id: 'masterskewb.corners', goal: 'solved', keep: ['msPlaces', 'msWings'], cases: [
      c('masterskewb.corners.right', "UFR DFL' UFR' DFL UBL DFL' UFR DFL UFR' UBL'"),
      c('masterskewb.corners.left', "UFR DFL' UFR' DFL UBL' DFL' UFR DFL UFR' UBL"),
    ] },
  ],
};
const REX = {
  method: 'rex.method',
  steps: [
    intro('rex', "UFR DBL' UBR DFL'", ['edges', 'centres', 'petals']),
    notation('rex', [['UFR', 'UFR'], ['UFRi', "UFR'"], ['UBR', 'UBR'], ['DFL', 'DFL']]),
    { id: 'rex.edges', focus: 'tw.rex.edges', goal: 'rexEdges', keep: [], cases: [
      c('rex.edges.one', MS_PAIR), c('rex.edges.two', `(${MS_PAIR})x2`),
    ] },
    { id: 'rex.centres', focus: 'tw.rex.centres', goal: 'rexCentres', keep: ['rexEdges'], cases: [
      c('rex.centres.far', "(UFR DFL UFR' DFL')x2"), c('rex.centres.other', "(UFR UBL UFR' UBL')x2"),
    ] },
    { id: 'rex.petals', goal: 'solved', keep: ['rexCentres'], cases: [
      c('rex.petals.right', MS_WINGS), c('rex.petals.left', "UFR DFL' UFR' DFL DFR' DFL' UFR DFL UFR' DFR"),
    ] },
  ],
};

// Redi: a corner only turns in its place, so the corners first; then the edges three at a time.
const REDI_EDGES = "UBR UFR UBR' UFR'";
const REDI = {
  method: 'redi.method',
  steps: [
    intro('redi', "UFR DBL' UBR DFL'", ['corners', 'edges']),
    notation('dino', [['UFR', 'UFR'], ['UFRi', "UFR'"], ['UFL', 'UFL'], ['UBL', 'UBL'], ['DFR', 'DFR']]),
    { id: 'redi.corners', focus: 'tw.redi.corners', goal: 'rediCorners', keep: [], cases: [
      c('redi.corners.clock', "UFR'", REDI_EDGES), c('redi.corners.anti', 'UFR', REDI_EDGES),
    ] },
    { id: 'redi.edges', goal: 'solved', keep: ['rediCorners'], cases: [
      c('redi.edges.right', REDI_EDGES), c('redi.edges.left', "UFR UBR UFR' UBR'"),
    ] },
  ],
};

// Fadi (Mosaic): the corners as on a Redi; then the middles of the edges three at a time with two deep
// turns (the wings go round with them); then the wings three at a time, a shallow turn against the
// deep turn of the corner next to it. Found with the app's model (core/twisty.js).
const FADI_MIDDLES = "UFRw UBRw UFRw' UBRw'";
const FADI = {
  method: 'fadi.method',
  steps: [
    intro('fadi', "UFR DBLw' UBR DFLw'", ['corners', 'middles', 'wings']),
    notation('fadi', [['UFR', 'UFR'], ['UFRi', "UFR'"], ['UFRw', 'UFRw'], ['UFRwi', "UFRw'"], ['UBRw', 'UBRw']]),
    { id: 'fadi.corners', focus: 'tw.fadi.corners', goal: 'fadiCorners', keep: [], cases: [
      c('fadi.corners.clock', "UFR'", FADI_MIDDLES), c('fadi.corners.anti', 'UFR', FADI_MIDDLES),
    ] },
    { id: 'fadi.middles', focus: 'tw.fadi.middles', goal: 'fadiMiddles', keep: ['fadiCorners'], cases: [
      c('fadi.middles.right', FADI_MIDDLES), c('fadi.middles.left', "UBRw UFRw UBRw' UFRw'"),
    ] },
    { id: 'fadi.wings', focus: 'tw.fadi.wings', goal: 'solved', keep: ['fadiMiddles'], cases: [
      c('fadi.wings.right', "UFR UBRw UFR' UBRw'"), c('fadi.wings.left', "UBRw UFR UBRw' UFR'"), c('fadi.wings.other', "UBR UFRw UBR' UFRw'"),
    ] },
  ],
};

// 2x3x3: the corners, then the edges; three-cycles that move nothing else, and one swap of two edges.
const DOMINO_SWAP = 'U2 R2 U2 R2 U2 R2';
const CUBOID_CORNERS = "R2 U F2 U' R2 U R2 U F2 U' R2 U'", CUBOID_EDGES = "(R2 U F2 U F2 U' R2 U')x2";
const DOMINO = {
  method: 'domino.method',
  steps: [
    intro('domino', "R2 U F2 D' L2 U'", ['corners', 'edges']),
    { id: 'domino.notation', goal: 'turnsPart', notation: true, cases: [
      { id: 'move.tower.U', alg: 'U' }, { id: 'move.tower.Ui', alg: "U'" }, { id: 'move.tower.D', alg: 'D' }, { id: 'move.domino.R2', alg: 'R2' },
    ] },
    { id: 'domino.corners', focus: 'tw.domino.corners', goal: 'dominoCorners', keep: [], cases: [
      c('domino.corners.down', 'R2', DOMINO_SWAP), c('domino.corners.turn', 'U', DOMINO_SWAP), c('domino.corners.three', CUBOID_CORNERS, DOMINO_SWAP),
    ] },
    { id: 'domino.edges', goal: 'solved', keep: ['dominoCorners'], cases: [
      c('domino.edges.three', CUBOID_EDGES), c('domino.edges.swap', DOMINO_SWAP),
    ] },
  ],
};

// 3x3x4: the upright edges of the two middle layers, the side centres, the corners, the edges of the
// top and bottom layers.
const C334_OUTER = 'Uw2 R2 F2 Uw2 F2 R2 Uw2 F2';
const CUBOID334 = {
  method: 'cuboid334.method',
  steps: [
    intro('cuboid334', "R2 Uw F2 D' L2 U'", ['inner', 'centres', 'corners', 'outer']),
    { id: 'cuboid334.notation', goal: 'turnsPart', notation: true, cases: [
      { id: 'move.tower.U', alg: 'U' }, { id: 'move.cuboid334.Uw', alg: 'Uw' }, { id: 'move.cuboid334.Uwi', alg: "Uw'" }, { id: 'move.domino.R2', alg: 'R2' },
    ] },
    { id: 'cuboid334.inner', focus: 'tw.cuboid334.inner', goal: 'c334Inner', keep: [], cases: [
      c('cuboid334.inner.layer', "Uw U'", 'U'), c('cuboid334.inner.half', 'R2', 'U'),
      c('cuboid334.inner.three', "R2 Uw F2 Uw' R2 Uw R2 Uw F2 Uw' R2 Uw'", 'U'),
    ] },
    { id: 'cuboid334.centres', focus: 'tw.cuboid334.middle', goal: 'c334Centres', keep: ['c334Inner'], cases: [
      c('cuboid334.centres.swap', 'Uw2 R2 Uw2 R2 Uw2 R2', 'U'),
    ] },
    { id: 'cuboid334.corners', focus: 'tw.cuboid334.noOuter', goal: 'c334Corners', keep: ['c334Centres'], cases: [
      c('domino.corners.turn', 'U', C334_OUTER), c('domino.corners.three', CUBOID_CORNERS, C334_OUTER),
    ] },
    { id: 'cuboid334.outer', goal: 'solved', keep: ['c334Corners'], cases: [
      c('domino.edges.three', CUBOID_EDGES), c('cuboid334.outer.swap', C334_OUTER),
    ] },
  ],
};

// Tetraminx: the Pyraminx's steps without its tips.
const TETRAMINX = {
  method: 'tetraminx.method',
  steps: [
    intro('tetraminx', "R U' L B' U R'", ['axials', 'edges']),
    notation('tetraminx', [['U', 'U'], ['Ui', "U'"], ['R', 'R'], ['L', 'L'], ['B', 'B']]),
    { id: 'tetraminx.centres', focus: 'tw.tetraminx.layer', goal: 'tetraCentres', keep: [], cases: [
      c('tetraminx.centres.one', 'L', "U R U' R' L' U L B U' B'"), c('pyraminx.centres.two', "R' B", "U R U' R' L' U L B U' B'"),
    ] },
    { id: 'tetraminx.layer', focus: 'tw.tetraminx.layer', goal: 'tetraLayer', keep: ['tetraCentres'], cases: [
      c('pyraminx.layer.left', "R U' R'", PYRA_LL + ' U'), c('pyraminx.layer.right', "L' U L", PYRA_LL + ' U'), c('pyraminx.layer.front', "U R U' R'", PYRA_LL + ' U'),
    ] },
    { id: 'tetraminx.last', goal: 'solved', keep: ['tetraLayer'], cases: [
      c('pyraminx.last.right', PYRA_LL), c('pyraminx.last.left', "R' U' R U' R' U' R"),
      c('pyraminx.last.flip', "R' L R L' U L' U' L"), c('pyraminx.last.turn', 'U'),
    ] },
  ],
};

// 1x2x3: the four corners, then the two middle pieces, which only ever turn over.
const C123_FLIP = '(R2 F2)x3';
const CUBOID123 = {
  method: 'cuboid123.method',
  steps: [
    intro('cuboid123', 'R2 F2 L2 B2 R2', ['corners', 'middles']),
    { id: 'floppy.notation', goal: 'turnsPart', notation: true, cases: [
      { id: 'move.cuboid123.R2', alg: 'R2' }, { id: 'move.cuboid123.L2', alg: 'L2' }, { id: 'move.cuboid123.F2', alg: 'F2' }, { id: 'move.cuboid123.B2', alg: 'B2' },
    ] },
    { id: 'cuboid123.corners', focus: 'tw.cuboid123.corners', goal: 'c123Corners', keep: [], cases: [
      c('cuboid123.corners.right', 'R2', C123_FLIP), c('cuboid123.corners.front', 'F2', C123_FLIP), c('cuboid123.corners.three', 'R2 F2', C123_FLIP),
    ] },
    { id: 'cuboid123.middles', goal: 'solved', keep: ['c123Corners'], cases: [
      c('cuboid123.middles.one', C123_FLIP), c('cuboid123.middles.two', 'R2 L2 F2 R2 L2 B2'),
    ] },
  ],
};

// 2x2x4: the upright edges of the two middle layers, then the corners.
const C334_INNER = "R2 Uw F2 Uw' R2 Uw R2 Uw F2 Uw' R2 Uw'";
const CUBOID224 = {
  method: 'cuboid224.method',
  steps: [
    intro('cuboid224', "R2 Uw F2 D' L2 U'", ['inner', 'corners']),
    { id: 'cuboid334.notation', goal: 'turnsPart', notation: true, cases: [
      { id: 'move.tower.U', alg: 'U' }, { id: 'move.cuboid334.Uw', alg: 'Uw' }, { id: 'move.cuboid334.Uwi', alg: "Uw'" }, { id: 'move.domino.R2', alg: 'R2' },
    ] },
    { id: 'cuboid334.inner', focus: 'tw.cuboid224.inner', goal: 'c224Inner', keep: [], cases: [
      c('cuboid334.inner.layer', "Uw U'", 'U'), c('cuboid334.inner.half', 'R2', 'U'), c('cuboid334.inner.three', C334_INNER, 'U'),
    ] },
    { id: 'cuboid224.corners', goal: 'solved', keep: ['c224Inner'], cases: [
      c('domino.corners.turn', 'U'), c('domino.corners.three', CUBOID_CORNERS),
    ] },
  ],
};

// 2x3x4 (half turns only): the corners, the upright edges, the side centres, the top and bottom edges.
const C234_SWAP = '(Uw2 R2)x3';
const CUBOID234 = {
  method: 'cuboid234.method',
  steps: [
    intro('cuboid234', 'R2 Uw2 F2 D2 L2 U2', ['corners', 'inner', 'centres', 'outer']),
    { id: 'cuboid234.notation', goal: 'turnsPart', notation: true, cases: [
      { id: 'move.cuboid344.U2', alg: 'U2' }, { id: 'move.cuboid344.Uw2', alg: 'Uw2' }, { id: 'move.domino.R2', alg: 'R2' }, { id: 'move.tower.F2', alg: 'F2' },
    ] },
    { id: 'cuboid234.corners', focus: 'tw.cuboid234.corners', goal: 'c234Corners', keep: [], cases: [
      c('cuboid234.corners.layer', 'U2', C234_SWAP), c('cuboid234.corners.side', 'R2', C234_SWAP), c('cuboid234.corners.both', 'R2 U2', C234_SWAP),
    ] },
    { id: 'cuboid234.inner', focus: 'tw.cuboid234.cornersInner', goal: 'c234Inner', keep: ['c234Corners'], cases: [
      c('cuboid234.inner.layer', 'Uw2 U2', C234_SWAP), c('cuboid234.inner.back', 'R2 U2 Uw2 R2', C234_SWAP), c('cuboid234.inner.sides', 'F2 U2 Uw2 F2', C234_SWAP),
    ] },
    { id: 'cuboid234.centres', focus: 'tw.cuboid234.noOuter', goal: 'c234Centres', keep: ['c234Inner'], cases: [
      c('cuboid234.centres.depth', C234_SWAP),
    ] },
    { id: 'cuboid234.outer', goal: 'solved', keep: ['c234Centres'], cases: [
      c('cuboid234.outer.three', '(U2 R2 F2 R2)x2'), c('cuboid234.outer.two', '(R2 F2)x3'), c('cuboid234.outer.pairs', 'U2 R2 L2 D2 R2 L2'),
    ] },
  ],
};

// 4x4x5: the centres of the top and the bottom, the upright edges, the side centres, the corners, the
// top and bottom edges; almost all three-cycles that move nothing else.
const C445_EDGES = "B2 Bw2 D B2 D' Bw2 B2 D B2 D'";
const CUBOID445 = {
  method: 'cuboid445.method',
  steps: [
    intro('cuboid445', "R2 Uw Fw2 D' L2 U'", ['centres', 'upright', 'sides', 'corners', 'outer']),
    { id: 'cuboid445.notation', goal: 'turnsPart', notation: true, cases: [
      { id: 'move.tower.U', alg: 'U' }, { id: 'move.cuboid334.Uw', alg: 'Uw' }, { id: 'move.domino.R2', alg: 'R2' }, { id: 'move.cuboid445.Rw2', alg: 'Rw2' },
    ] },
    { id: 'cuboid445.centres', focus: 'tw.cuboid445.centres', goal: 'c445Centres', keep: [], cases: [
      c('cuboid445.centres.three', "(F2 Bw2 D' Fw2 U)x2", 'R2'),
    ] },
    { id: 'cuboid445.upright', focus: 'tw.cuboid445.centresUpright', goal: 'c445Upright', keep: ['c445Centres'], cases: [
      c('cuboid334.inner.layer', "Uw U'", C445_EDGES), c('cuboid334.inner.three', C334_INNER, C445_EDGES), c('cuboid445.upright.middle', '(Dw2 R2 Dw2 B2)x2', C445_EDGES),
    ] },
    { id: 'cuboid445.sides', focus: 'tw.cuboid445.middle', goal: 'c445Sides', keep: ['c445Upright'], cases: [
      c('cuboid445.sides.middle', '(Uw2 Lw2 Uw2 F2 Fw2)x2', C445_EDGES), c('cuboid445.sides.outer', "(Dw Lw2 L2 Dw' R2)x2", C445_EDGES),
    ] },
    { id: 'cuboid445.corners', focus: 'tw.cuboid445.noOuter', goal: 'c445Corners', keep: ['c445Sides'], cases: [
      c('domino.corners.turn', 'U', C445_EDGES), c('domino.corners.three', CUBOID_CORNERS, C445_EDGES),
    ] },
    { id: 'cuboid445.outer', goal: 'solved', keep: ['c445Corners'], cases: [
      c('cuboid445.outer.three', C445_EDGES), c('cuboid445.outer.back', "D B2 D' B2 Bw2 D B2 D' Bw2 B2"),
    ] },
  ],
};

// 3x4x4: the one-coloured pieces, the four edges of the middle slice, the corners, the other edges.
const CUBOID344 = {
  method: 'cuboid344.method',
  steps: [
    intro('cuboid344', "R Uw2 F2 D2 L' U2", ['centres', 'slice', 'corners', 'edges']),
    notation('cuboid344', [['R', 'R'], ['Ri', "R'"], ['U2', 'U2'], ['Uw2', 'Uw2']]),
    { id: 'cuboid344.centres', focus: 'tw.cuboid344.centres', goal: 'c344Centres', keep: [], cases: [
      c('cuboid344.centres.outer', 'U2 F2 Uw2 F2 U2 Uw2'), c('cuboid344.centres.side', "U2 R Uw2 L' Uw2 L Uw2 R' U2 Uw2"),
    ] },
    { id: 'cuboid344.slice', focus: 'tw.cuboid344.centresSlice', goal: 'c344Slice', keep: ['c344Centres'], cases: [
      c('cuboid355.slice.two', 'U2', 'R'), c('cuboid344.slice.three', 'R2 F2 R2 U2 R2 F2 R2 U2', 'R'),
    ] },
    { id: 'cuboid344.corners', focus: 'tw.cuboid344.noEdges', goal: 'c344Corners', keep: ['c344Slice'], cases: [
      c('cuboid344.corners.turn', 'R', C334_OUTER), c('cuboid344.corners.three', "R D2 R' U2 R D2 R' U2", C334_OUTER),
    ] },
    { id: 'cuboid344.edges', goal: 'solved', keep: ['c344Corners'], cases: [
      c('cuboid344.edges.three', "R U2 R' U2 Uw2 R U2 R' U2 Uw2"), c('cuboid344.edges.four', C334_OUTER),
    ] },
  ],
};

// 3x5x5: as the 3x4x4. A face of it also has pieces beside its middle, and an edge its own middle.
const C355_MIDDLES = 'Uw2 R2 Uw2 F2 Uw2 R2 Uw2 F2';
const CUBOID355 = {
  method: 'cuboid355.method',
  steps: [
    intro('cuboid355', "R Uw2 F2 D2 L' U2", ['centres', 'slice', 'corners', 'edges']),
    notation('cuboid355', [['R', 'R'], ['Ri', "R'"], ['U2', 'U2'], ['Uw2', 'Uw2']]),
    { id: 'cuboid355.centres', focus: 'tw.cuboid355.centres', goal: 'c355Centres', keep: [], cases: [
      c('cuboid344.centres.outer', 'U2 F2 Uw2 F2 U2 Uw2'), c('cuboid344.centres.side', "U2 R Uw2 L' Uw2 L Uw2 R' U2 Uw2"),
      c('cuboid355.centres.beside', 'Uw2 R2 Uw2 Fw2 Uw2 R2 Uw2 Fw2'),
    ] },
    { id: 'cuboid355.slice', focus: 'tw.cuboid355.centresSlice', goal: 'c355Slice', keep: ['c355Centres'], cases: [
      c('cuboid355.slice.two', 'U2', 'R'), c('cuboid344.slice.three', 'R2 F2 R2 U2 R2 F2 R2 U2', 'R'),
    ] },
    { id: 'cuboid355.corners', focus: 'tw.cuboid355.noEdges', goal: 'c355Corners', keep: ['c355Slice'], cases: [
      c('cuboid344.corners.turn', 'R', C355_MIDDLES), c('cuboid344.corners.three', "R D2 R' U2 R D2 R' U2", C355_MIDDLES),
    ] },
    { id: 'cuboid355.edges', goal: 'solved', keep: ['c355Corners'], cases: [
      c('cuboid344.edges.three', "R U2 R' U2 Uw2 R U2 R' U2 Uw2"), c('cuboid355.edges.middle', C355_MIDDLES),
      c('cuboid355.edges.swap', C334_OUTER),
    ] },
  ],
};

// Pyraminx Crystal: its corners are a Kilominx (the same steps and cases); the edges then go round
// three at a time by a sequence that moves nothing else.
const CRYSTAL_EDGES = "DR U DR' U'";
const CRYSTAL = {
  method: 'crystal.method',
  steps: [
    intro('crystal', "R U F' DR L2 U'", ['corners', 'edges']),
    notation('megaminx', [['U', 'U'], ['Ui', "U'"], ['U2', 'U2'], ['R', 'R'], ['F', 'F'], ['DR', 'DR']]),
    { id: 'kilominx.first', focus: 'tw.crystal.first', goal: 'crystalFirst', keep: [], cases: [
      c('megaminx.corners.right', "DR F DR'", MEGA_TOP), c('megaminx.corners.left', "DL' F' DL", MEGA_TOP),
      c('megaminx.corners.front', "DR F2 DR' F' DR F DR'", MEGA_TOP),
    ] },
    { id: 'kilominx.layers', focus: 'tw.crystal.lower', goal: 'crystalLower', keep: ['crystalFirst'], cases: [
      c('megaminx.layers.cornerRight', "R U R'", MEGA_CP), c('megaminx.layers.cornerFront', "F' U' F", MEGA_CP),
    ] },
    { id: 'kilominx.cp', focus: 'tw.crystal.corners', goal: 'crystalPlaced', keep: ['crystalLower'], cases: [
      c('megaminx.cp.right', MEGA_CP, `(${T5})x2 U (${T5})x4 U'`), c('megaminx.cp.left', "R U2' L' U2 R' U2' L U2", `(${T5})x2 U (${T5})x4 U'`),
    ] },
    { id: 'crystal.co', focus: 'tw.crystal.corners', goal: 'crystalCorners', keep: ['crystalPlaced'], cases: [
      c('megaminx.co.two', `(${T5})x2 U (${T5})x4 U'`, CRYSTAL_EDGES), c('megaminx.co.three', `(${T5})x2 U (${T5})x2 U (${T5})x2 U2'`, CRYSTAL_EDGES),
    ] },
    { id: 'crystal.edges', goal: 'solved', keep: ['crystalCorners'], cases: [
      c('crystal.edges.right', CRYSTAL_EDGES), c('crystal.edges.left', "U DR U' DR'"),
    ] },
  ],
};

// Teraminx: as the Gigaminx with one more layer: the one-coloured pieces from the centre outwards,
// the edges from the middle outwards, the corners; each sequence moves only pieces of later cases.
const TERAMINX = {
  method: 'teraminx.method',
  steps: [
    intro('teraminx', "3Rw U F' DRw L2 Uw'", ['centres', 'edges', 'corners']),
    notation('teraminx', [['U', 'U'], ['Uw', 'Uw'], ['3Uw', '3Uw'], ['3Uwi', "3Uw'"]]),
    { id: 'teraminx.centres', focus: 'tw.teraminx.centres', goal: 'teraCentres', keep: [], cases: [
      c('teraminx.centres.cross', "F 3Uw F' 3Uw'"), c('teraminx.centres.points', "F 3DRw F' 3Uw F 3DRw' F' 3Uw'"),
      c('teraminx.centres.outerCross', "F Uw F' Uw'"), c('teraminx.centres.between', "F 3DRw F' Uw F 3DRw' F' Uw'"),
      c('teraminx.centres.betweenOther', "F DRw F' 3Uw F DRw' F' 3Uw'"),
      c('teraminx.centres.outerPoints', "F DRw F' Uw F DRw' F' Uw'"),
    ] },
    { id: 'teraminx.edges', focus: 'tw.teraminx.noCorners', goal: 'teraEdges', keep: ['teraCentres'], cases: [
      c('teraminx.edges.middle', "F U F' U'"), c('teraminx.edges.inner', "F DR F' 3Uw F DR' F' 3Uw'"),
      c('teraminx.edges.outer', "F DR F' Uw F DR' F' Uw'"),
    ] },
    { id: 'gigaminx.corners', goal: 'solved', keep: ['teraEdges'], cases: [
      c('gigaminx.corners.three', "F DR F' U F DR' F' U'"),
    ] },
  ],
};

// Square-0: first every block into its own layer (the puzzle is a cube again), the middle, then the
// bottom and the top by turns and three-cycles of one layer.
const SQ0_TOP = "/ U D' / U / U' / D / U' /";
const SQUARE0 = {
  method: 'square0.method',
  steps: [
    intro('square0', "U / D' / U2", ['blocks', 'middle']),
    notation('square0', [['U', 'U'], ['Ui', "U'"], ['D', 'D'], ['slash', '/']]),
    { id: 'square0.split', focus: 'tw.square0.blocks', goal: 'sq0Split', keep: [], cases: [
      c('square0.split.two', '/', 'U'), c('square0.split.one', "/ U' /", 'U'),
    ] },
    { id: 'square0.middle', focus: 'tw.square0.middle', goal: 'sq0Mid', keep: ['sq0Split'], cases: [
      c('square0.middle.flip', '/ U2 / U2 / U2', 'U'),
    ] },
    { id: 'square0.bottom', focus: 'tw.square0.lower', goal: 'sq0Bottom', keep: ['sq0Mid'], cases: [
      c('square0.bottom.turn', 'D', SQ0_TOP), c('square0.bottom.three', "/ D U' / D / D' / U / D' /", SQ0_TOP),
    ] },
    { id: 'square0.top', goal: 'solved', keep: ['sq0Bottom'], cases: [
      c('square0.top.turn', 'U'), c('square0.top.right', SQ0_TOP), c('square0.top.left', "/ U D' / U' / D / D' / D /"),
    ] },
  ],
};

// Rubik's Clock: the five middle dials of the first side, its four corners (which set the back's corners
// too, through the gears), then the back's middles with the clock turned over.
const CLOCK_LESSON = {
  method: 'clock.method',
  steps: [
    { id: 'clock.intro', goal: null, cases: [{ id: 'clock.intro.dials', alg: 'UR3+ DL2- y2 ALL1+' }, { id: 'clock.intro.pins', alg: 'U2+ R1- D3+' }] },
    { id: 'clock.cross', goal: 'clockCross', keep: [], cases: [c('clock.cross.top', 'D2+ ALL1-')] },
    { id: 'clock.corners', goal: 'clockFront', keep: ['clockCross'], cases: [
      c('clock.corners.right', 'DL2- D2+ L2+ ALL2-'), c('clock.corners.left', 'DR1+ R1- D1- ALL1+'),
    ] },
    { id: 'clock.back', goal: 'solved', keep: ['clockCross'], cases: [
      c('clock.back.all', 'y2 ALL3- y2'), c('clock.back.plus', 'y2 U1- R1- D1- L1- ALL2+ y2'),
    ] },
  ],
};

// Gear Cube: the corners (24 ways they can stand, at most four moves), then the places of centres and
// gears (U2, R2 and F2 keep the corners), then the gears' own turning (U4 turns four gears, nothing else).
const GEAR_LESSON = {
  method: 'gear.method',
  steps: [
    intro('gear', "R U' F2", ['corners', 'centres', 'gears']),
    notation('gear', [['U', 'U'], ['Ui', "U'"], ['U2', 'U2'], ['R', 'R'], ['F', 'F']]),
    { id: 'gear.corners', focus: 'tw.gear.corners', goal: 'gearCorners', keep: [], cases: [
      c('gear.corners.one', 'U'), c('gear.corners.two', 'R U'), c('gear.corners.four', 'R F R U'),
    ] },
    { id: 'gear.places', goal: 'gearPlaces', keep: ['gearCorners'], cases: [
      c('gear.places.layer', 'U2'), c('gear.places.pairs', "U' R2 U'"), c('gear.places.gears', "R2 U' R2 U'"),
    ] },
    { id: 'gear.spins', goal: 'solved', keep: ['gearPlaces'], cases: [
      c('gear.spins.one', 'U4'), c('gear.spins.other', "U4'"), c('gear.spins.two', "F4 U4'"),
    ] },
  ],
};

// Mixup Cube: the corners by the faces, like a 2x2; the centres with middle layers between turns that
// are undone; then the edges, three at a time, and last the ones turned in their places. The algorithms
// come from the solver's own tables (solver/mixup.js).
const MIXUP_LESSON = {
  method: 'mixup.method',
  steps: [
    intro('mixup', "R U' M", ['corners', 'centres', 'edges']),
    notation('mixup', [['U', 'U'], ['R', 'R'], ['M', 'M'], ['M2', 'M2'], ['E', 'E'], ['S', 'S']]),
    { id: 'mixup.corners', focus: 'tw.mixup.corners', goal: 'mixupCorners', keep: [], cases: [
      c('mixup.corners.one', "R U R' U R U2 R'"), c('mixup.corners.two', "R U2 R' U' R U' R'"),
    ] },
    { id: 'mixup.centres', focus: 'tw.mixup.centres', goal: 'mixupCentres', keep: ['mixupCorners'], cases: [
      c('mixup.centres.layer', 'S'), c('mixup.centres.two', "M' E"),
    ] },
    { id: 'mixup.places', goal: 'mixupPlaces', keep: ['mixupCentres'], cases: [
      c('mixup.places.three', "S U2 S U2 S' U2 S' U2"),
    ] },
    { id: 'mixup.spins', goal: 'solved', keep: ['mixupPlaces'], cases: [
      c('mixup.spins.half', "E F2 E F2 E' F2 E' F2 E' L2 E' L2 E L2 E L2"), c('mixup.spins.quarter', "L2 E' L2 E' L2 E L' E' L2 E L2 E L2 E' L E"),
    ] },
  ],
};

// ---------- glued cubes, the two mirrors, the Jing's, and puzzles whose pieces go round three at a time ----------
const GLUED_NOTATION = notation('bicube', [['U', 'U'], ['Ui', "U'"], ['R', 'R'], ['F', 'F']]);
const FUSED_EDGES = 'F2 R2 U2 R2 F2 R2 U2 R2';
const FUSED = {
  method: 'fused.method',
  steps: [
    intro('fused', "R U F' R2 U'", ['blocks', 'corners', 'edges']),
    GLUED_NOTATION,
    { id: 'fused.corners', focus: 'tw.fused.noEdges', goal: 'fusedCorners', keep: [], cases: [
      c('glued.corners.turn', 'R', FUSED_EDGES), c('fused.corners.three', "F2 R' U R U' F2 U R' U' R", FUSED_EDGES),
      c('fused.corners.twist', "(F' R' F' R U2 F U2 R' F R)x2", FUSED_EDGES),
    ] },
    { id: 'fused.edges', goal: 'solved', keep: ['fusedCorners'], cases: [
      c('fused.edges.three', FUSED_EDGES), c('fused.edges.flip', "(F' U' F U' R U2 R')x3"),
    ] },
  ],
};
const BIG_EDGES = "U' R' U R2 U2 R2 U' R U R U2 R'";
const BIGBLOCK = {
  method: 'fused.method',
  steps: [
    intro('bigblock', "R U R' U2 R2", ['blocks', 'corners', 'edges']),
    { id: 'bigblock.notation', goal: 'turnsPart', notation: true, cases: [['U', 'U'], ['Ui', "U'"], ['R', 'R']].map(([k, alg]) => ({ id: 'move.bicube.' + k, alg })) },
    { id: 'bigblock.corners', focus: 'tw.bigblock.noEdges', goal: 'bigCorners', keep: [], cases: [
      c('glued.corners.turn', 'R', BIG_EDGES), c('bigblock.corners.pairs', "(U' R U R')x3", BIG_EDGES),
      c('bigblock.corners.five', "R2 U' R' U R U' R2 U R2 U' R' U R U' R2 U", BIG_EDGES),
    ] },
    { id: 'bigblock.edges', goal: 'solved', keep: ['bigCorners'], cases: [
      c('bigblock.edges.three', BIG_EDGES), c('bigblock.edges.pairs', '(U2 R2)x3'),
    ] },
  ],
};
const ALCATRAZ = {
  method: 'bicube.method',
  steps: [
    intro('alcatraz', "U' R'", ['blocks', 'corners', 'edges']),
    GLUED_NOTATION,
    { id: 'bicube.solve', goal: 'solved', keep: [], cases: [c('bicube.solve.two', 'R U'), c('alcatraz.solve.three', "U' R' U")] },
  ],
};
// Jing's Pyraminx: a turn takes a corner, three edges and three centres; once the edges are home the centres
// can only stand in two swapped pairs.
const JING_CENTRES = "(U' L' U L)x3";
const JING = {
  method: 'jing.method',
  steps: [
    intro('jing', "R U' L B' U R'", ['corners', 'edges', 'centres']),
    { id: 'tetraminx.notation', goal: 'turnsPart', notation: true, cases: [['U', 'U'], ['Ui', "U'"], ['R', 'R'], ['L', 'L'], ['B', 'B']].map(([k, alg]) => ({ id: 'move.tetraminx.' + k, alg })) },
    { id: 'jing.corners', focus: 'tw.jing.corners', goal: 'jingCorners', keep: [], cases: [
      c('jing.corners.one', 'U', "U' L' U L"), c('jing.corners.two', "R' B", "U' L' U L"),
    ] },
    { id: 'jing.edges', focus: 'tw.jing.noCentres', goal: 'jingEdges', keep: ['jingCorners'], cases: [
      c('jing.edges.three', "U' L' U L"), c('jing.edges.other', "L' U' L U"),
      c('jing.edges.flip', "L R B' U R' U' B R' L' U R U'", JING_CENTRES),
    ] },
    { id: 'jing.centres', goal: 'solved', keep: ['jingEdges'], cases: [
      c('jing.centres.front', JING_CENTRES), c('jing.centres.other', "(U' R' U R)x3"),
    ] },
  ],
};
const MSKEWB_CENTRES = "UFR UFL UBR' UBL' UFR UFL UBR' UBL'";
const MIRRORSKEWB = {
  method: 'mirrorskewb.method',
  steps: [
    intro('mirrorskewb', "UFR DBL' UBR DFL'", ['corners', 'centres']),
    { id: 'skewb.notation', goal: 'turnsPart', notation: true, cases: [['UFR', 'UFR'], ['UFRi', "UFR'"], ['UBL', 'UBL']].map(([k, alg]) => ({ id: 'move.skewb.' + k, alg })) },
    { id: 'mirrorskewb.bottom', focus: 'tw.mirrorskewb.bottom', goal: 'mskewbBottom', keep: [], cases: [
      c('mirrorskewb.bottom.down', "UFR'", SLEDGE + " UBR' UFR UBR UFR'"), c('mirrorskewb.bottom.twisted', "UFL UFR UFL' UFR'", SLEDGE + " UBR' UFR UBR UFR'"),
    ] },
    { id: 'mirrorskewb.top', focus: 'tw.mirrorskewb.corners', goal: 'mskewbCorners', keep: ['mskewbBottom'], cases: [
      c('mirrorskewb.top.four', `(${SLEDGE})x2`, MSKEWB_CENTRES), c('mirrorskewb.top.other', "(UFL UFR' UFL' UFR)x2", MSKEWB_CENTRES),
      c('mirrorskewb.top.two', `(${SLEDGE})x2 (UBR' UFR UBR UFR')x2`, MSKEWB_CENTRES),
    ] },
    { id: 'mirrorskewb.centres', goal: 'solved', keep: ['mskewbCorners'], cases: [
      c('mirrorskewb.centres.three', MSKEWB_CENTRES), c('mirrorskewb.centres.pairs', `(${SLEDGE})x3`),
      c('mirrorskewb.centres.one', "(UFL UBL UFL UBL DFL' DBL')x3"), c('mirrorskewb.centres.two', "(UBR' UBL DBL DBR UBR' DBR')x3"),
    ] },
  ],
};
const MIRRORPYRA = {
  method: 'mirrorpyra.method',
  steps: [
    intro('mirrorpyra', "R U' L B' u r'", ['tips', 'axials', 'edges']),
    { id: 'mirrorpyra.notation', goal: 'turnsPart', notation: true, cases: [['U', 'U'], ['Ui', "U'"], ['u', 'u'], ['L', 'L'], ['R', 'R'], ['B', 'B']].map(([k, alg]) => ({ id: 'move.pyraminx.' + k, alg })) },
    { id: 'mirrorpyra.tips', focus: 'tw.mirrorpyra.tipsAndAxials', goal: 'mpyraTips', keep: [], cases: [
      c('pyraminx.tips.one', 'u', "R U' L B R' U"), c('pyraminx.tips.back', "b'", "R U' L B R' U"), c('pyraminx.tips.all', "u l' r b", "R U' L B R' U"),
    ] },
    { id: 'mirrorpyra.centres', focus: 'tw.mirrorpyra.layer', goal: 'mpyraCentres', keep: ['mpyraTips'], cases: [
      c('pyraminx.centres.one', 'L', "U R U' R' L' U L B U' B'"), c('pyraminx.centres.two', "R' B", "U R U' R' L' U L B U' B'"),
    ] },
    { id: 'mirrorpyra.layer', focus: 'tw.mirrorpyra.layer', goal: 'mpyraLayer', keep: ['mpyraCentres'], cases: [
      c('mirrorpyra.layer.left', "R U' R'", PYRA_LL + ' U'), c('mirrorpyra.layer.right', "L' U L", PYRA_LL + ' U'), c('mirrorpyra.layer.front', "U R U' R'", PYRA_LL + ' U'),
    ] },
    { id: 'mirrorpyra.last', goal: 'solved', keep: ['mpyraLayer'], cases: [
      c('mirrorpyra.last.right', PYRA_LL), c('mirrorpyra.last.left', "R' U' R U' R' U' R"),
      c('pyraminx.last.flip', "R' L R L' U L' U' L"), c('pyraminx.last.turn', 'U'),
    ] },
  ],
};
const HELI_THREE = 'UF FR UF UR UF FR UF UR';
const HELICOPTER = {
  method: 'helicopter.method',
  steps: [
    intro('helicopter', 'UF UR FR DF UL', ['corners', 'triangles']),
    notation('helicopter', [['UF', 'UF'], ['UR', 'UR'], ['FR', 'FR'], ['DF', 'DF']]),
    { id: 'helicopter.corners', focus: 'tw.helicopter.corners', goal: 'heliCorners', keep: [], cases: [
      c('helicopter.corners.two', 'UF', HELI_THREE), c('helicopter.corners.three', 'UF UR UF UL UF UR UF UL', HELI_THREE),
    ] },
    { id: 'helicopter.triangles', goal: 'solved', keep: ['heliCorners'], cases: [
      c('helicopter.triangles.front', HELI_THREE), c('helicopter.triangles.right', 'UR FR UR UF UR FR UR UF'),
    ] },
  ],
};
// Curvy Copter: a Helicopter Cube with edges that only turn over where they stand. The sequences for the
// corners and the petals turn each edge an even number of times, so the edges stay as they are.
const CURVYCOPTER = {
  method: 'curvycopter.method',
  steps: [
    intro('curvycopter', 'UF UR FR DF UL', ['edges', 'corners', 'petals']),
    notation('curvycopter', [['UF', 'UF'], ['UR', 'UR'], ['FR', 'FR'], ['DF', 'DF']]),
    { id: 'curvycopter.edges', focus: 'tw.curvycopter.edges', goal: 'curvyEdges', keep: [], cases: [
      c('curvycopter.edges.one', 'UF'), c('curvycopter.edges.two', 'UF UR'),
    ] },
    { id: 'curvycopter.corners', focus: 'tw.curvycopter.corners', goal: 'curvyCorners', keep: ['curvyEdges'], cases: [
      c('curvycopter.corners.three', 'UF UR UF UL UF UR UF UL', HELI_THREE), c('curvycopter.corners.back', 'UL UF UR UF UL UF UR UF', HELI_THREE),
    ] },
    { id: 'curvycopter.petals', goal: 'solved', keep: ['curvyCorners'], cases: [
      c('curvycopter.petals.front', HELI_THREE), c('curvycopter.petals.right', 'UR FR UR UF UR FR UR UF'),
    ] },
  ],
};
// Super Square-1: two Square-1s that share «/». A Square-1 sequence with an even number of «/», made with
// the outer two layers or with the inner two, leaves the other two layers as they were.
const outer = (alg) => alg.replace(/\((-?\d+),(-?\d+)\)/g, '($1,0,0,$2)');
const inner = (alg) => alg.replace(/\((-?\d+),(-?\d+)\)/g, '(0,$1,$2,0)');
const SUPERSQUARE1 = {
  method: 'supersquare1.method',
  steps: [
    intro('supersquare1', '/ (0,3,0,3) / (-3,0,-3,0) / (1,0,0,0)', ['outer', 'inner']),
    notation('supersquare1', [['a', '(1,0,0,0)'], ['b', '(0,1,0,0)'], ['c', '(0,0,1,0)'], ['d', '(0,0,0,1)'], ['slash', '/']]),
    { id: 'supersquare1.shape', goal: 'ss1Shape', keep: [], cases: [
      c('supersquare1.shape.outer', outer(SQ_STAR[4])), c('supersquare1.shape.inner', inner(SQ_STAR[4])),
    ] },
    { id: 'supersquare1.inner', focus: 'tw.supersquare1.inner', goal: 'ss1Inner', keep: ['ss1Shape'], cases: [
      c('supersquare1.inner.corners', inner(SQ_CORNERS), outer(SQ_EDGES)), c('supersquare1.inner.edges', inner(SQ_EDGES), outer(SQ_EDGES)),
    ] },
    { id: 'supersquare1.outer', goal: 'solved', keep: ['ss1Inner'], cases: [
      c('supersquare1.outer.corners', outer(SQ_CORNERS)), c('supersquare1.outer.edges', outer(SQ_EDGES)), c('supersquare1.outer.parity', outer(SQ_PARITY)),
    ] },
  ],
};
const REDIDO_EDGES = "U-F-L U-F-R U-F-L' U-F-R'";
const REDIDODECA = {
  method: 'redidodeca.method',
  steps: [
    intro('redidodeca', "U-F-R U-F-L' U-R-BR", ['corners', 'edges']),
    notation('redidodeca', [['UFR', 'U-F-R'], ['UFRi', "U-F-R'"], ['UFL', 'U-F-L']]),
    { id: 'redidodeca.corners', focus: 'tw.redidodeca.corners', goal: 'redidoCorners', keep: [], cases: [
      c('redidodeca.corners.clock', "U-F-R'", REDIDO_EDGES), c('redidodeca.corners.anti', 'U-F-R', REDIDO_EDGES),
    ] },
    { id: 'redidodeca.edges', goal: 'solved', keep: ['redidoCorners'], cases: [
      c('redidodeca.edges.left', REDIDO_EDGES), c('redidodeca.edges.right', "U-R-BR U-F-R U-R-BR' U-F-R'"),
    ] },
  ],
};
const P6_WING = "5Lw U 5Lw' U'";
const PYRAMINX6 = {
  method: 'pyraminx6.method',
  steps: [
    intro('pyraminx6', "5Uw L' Rw 4Bw' u", ['first', 'centres', 'edges']),
    notation('pyraminx6', [['u', 'u'], ['U', 'U'], ['Uw', 'Uw'], ['4Uw', '4Uw'], ['5Uw', '5Uw'], ['5Uwi', "5Uw'"]]),
    { id: 'pyraminx6.first', focus: 'tw.pyraminx6.first', goal: 'p6First', keep: [], cases: [
      c('pyraminx6.first.corner', 'U', P6_WING), c('masterpyraminx.first.tip', 'u', P6_WING),
    ] },
    { id: 'pyraminx6.centres', focus: 'tw.pyraminx6.noEdges', goal: 'p6Centres', keep: ['p6First'], cases: [
      c('pyraminx6.centres.first', "5Lw 4Uw 5Lw' 4Uw 5Lw 4Uw' 5Lw' 4Uw'", P6_WING), c('pyraminx6.centres.second', "4Lw 5Uw 4Bw' 4Uw 4Bw 5Uw' 4Lw' 4Uw'", P6_WING),
      c('pyraminx6.centres.third', "5Lw Uw 5Lw' Uw 5Lw Uw' 5Lw' Uw'", P6_WING),
    ] },
    { id: 'pyraminx6.deep', focus: 'tw.pyraminx6.upToDeep', goal: 'p6Deep', keep: ['p6Centres'], cases: [
      c('pyraminx6.deep.middle', "(5Lw 4Bw 5Lw' 4Uw 5Lw 4Bw' 5Lw' 4Uw')x2", P6_WING), c('pyraminx6.deep.second', "(5Lw Rw 5Lw' Uw 5Lw Rw' 5Lw' Uw')x2", P6_WING),
    ] },
    { id: 'pyraminx6.flat', goal: 'solved', keep: ['p6Deep'], cases: [
      c('pyraminx6.flat.beside', "4Lw Uw 4Lw' Uw'"), c('pyraminx6.flat.wing', P6_WING),
    ] },
  ],
};
const PETAMINX = {
  method: 'teraminx.method',
  steps: [
    intro('petaminx', "4Rw U F' 3DRw L2 Uw'", ['centres', 'edges', 'corners']),
    notation('petaminx', [['U', 'U'], ['Uw', 'Uw'], ['3Uw', '3Uw'], ['4Uw', '4Uw'], ['4Uwi', "4Uw'"]]),
    { id: 'petaminx.centres', focus: 'tw.petaminx.centres', goal: 'petaCentres', keep: [], cases: [
      c('petaminx.centres.cross', "F 4Uw F' 4Uw'"), c('petaminx.centres.points', "F 4DRw F' 4Uw F 4DRw' F' 4Uw'"),
      c('petaminx.centres.between', "F 4DRw F' 3Uw F 4DRw' F' 3Uw'"), c('petaminx.centres.outer', "F DRw F' Uw F DRw' F' Uw'"),
    ] },
    { id: 'petaminx.edges', focus: 'tw.petaminx.noCorners', goal: 'petaEdges', keep: ['petaCentres'], cases: [
      c('teraminx.edges.middle', "F U F' U'"), c('petaminx.edges.beside', "F DR F' 4Uw F DR' F' 4Uw'"),
      c('petaminx.edges.next', "F DR F' 3Uw F DR' F' 3Uw'"), c('teraminx.edges.outer', "F DR F' Uw F DR' F' Uw'"),
    ] },
    { id: 'gigaminx.corners', goal: 'solved', keep: ['petaEdges'], cases: [
      c('gigaminx.corners.three', "F DR F' U F DR' F' U'"),
    ] },
  ],
};

// Starminx I turns as the Redi Dodecahedron does, so its two steps are the same.
const STARMINX1 = {
  method: 'redidodeca.method',
  steps: [
    intro('starminx1', "U-F-R U-F-L' U-R-BR", ['corners', 'edges']),
    notation('starminx1', [['UFR', 'U-F-R'], ['UFRi', "U-F-R'"], ['UFL', 'U-F-L']]),
    { id: 'redidodeca.corners', focus: 'tw.starminx1.corners', goal: 'star1Corners', keep: [], cases: [
      c('redidodeca.corners.clock', "U-F-R'", REDIDO_EDGES), c('redidodeca.corners.anti', 'U-F-R', REDIDO_EDGES),
    ] },
    { id: 'redidodeca.edges', goal: 'solved', keep: ['star1Corners'], cases: [
      c('redidodeca.edges.left', REDIDO_EDGES), c('redidodeca.edges.right', "U-R-BR U-F-R U-R-BR' U-F-R'"),
    ] },
  ],
};
const STARMINX2 = {
  method: 'starminx2.method',
  steps: [
    intro('starminx2', "U F' DR L2 U'", ['edges', 'centres', 'tips']),
    notation('starminx2', [['U', 'U'], ['Ui', "U'"], ['U2', 'U2'], ['DR', 'DR']]),
    { id: 'starminx2.edges', focus: 'tw.starminx2.edges', goal: 'star2Edges', keep: [], cases: [
      c('starminx2.edges.one', "U DR U' DR'"), c('starminx2.edges.two', "U DR2 U' DR2'"),
    ] },
    { id: 'starminx2.centres', focus: 'tw.starminx2.noTips', goal: 'star2Centres', keep: ['star2Edges'], cases: [
      c('starminx2.centres.one', "(U F2 DR' DBL F2')x5"), c('starminx2.centres.two', "(U F2' DL' F2 DBR')x5"),
    ] },
    { id: 'starminx2.tips', goal: 'solved', keep: ['star2Centres'], cases: [
      c('starminx2.tips.one', "DR2 U D' DL2' U DL2 D U' DR2' U'"), c('starminx2.tips.two', "DR2 U' D DBR2' U DBR2 D' U DR2' U'"),
    ] },
  ],
};
const PENTULTIMATE = {
  method: 'pentultimate.method',
  steps: [
    intro('pentultimate', "U F' R BL2 U'", ['corners', 'centres']),
    notation('pentultimate', [['U', 'U'], ['Ui', "U'"], ['U2', 'U2'], ['F', 'F']]),
    { id: 'pentultimate.corners', focus: 'tw.pentultimate.corners', goal: 'pentCorners', keep: [], cases: [
      c('pentultimate.corners.one', "(U F BL2' L' R2 U')x2"), c('pentultimate.corners.two', "(U F L2 R' BR2' U')x2"),
    ] },
    { id: 'pentultimate.centres', goal: 'solved', keep: ['pentCorners'], cases: [
      c('pentultimate.centres.one', "(U F U2' R2' U F')x4"), c('pentultimate.centres.two', "(U F U' F R2' F2')x4"),
    ] },
  ],
};
const MASTERKILOMINX = {
  method: 'gigaminx.method',
  steps: [
    intro('masterkilominx', "Rw U F' DRw L2 Uw'", ['centres', 'edges', 'corners']),
    notation('masterkilominx', [['U', 'U'], ['Uw', 'Uw'], ['Uwi', "Uw'"], ['DRw', 'DRw']]),
    { id: 'masterkilominx.centres', focus: 'tw.masterkilominx.centres', goal: 'mkiloCentres', keep: [], cases: [
      c('masterkilominx.centres.three', "F DRw F' Uw F DRw' F' Uw'"),
    ] },
    { id: 'masterkilominx.edges', focus: 'tw.masterkilominx.noCorners', goal: 'mkiloEdges', keep: ['mkiloCentres'], cases: [
      c('masterkilominx.edges.wing', "F DR F' Uw F DR' F' Uw'"),
    ] },
    { id: 'gigaminx.corners', goal: 'solved', keep: ['mkiloEdges'], cases: [
      c('gigaminx.corners.three', "F DR F' U F DR' F' U'"),
    ] },
  ],
};

export const TWISTY_LESSONS = {
  clock: CLOCK_LESSON, gear: GEAR_LESSON, mixup: MIXUP_LESSON,
  pyraminx: PYRAMINX, skewb: SKEWB, diamond: DIAMOND, dino: DINO, tower: TOWER, floppy: FLOPPY,
  fto: FTO, megaminx: MEGAMINX, gigaminx: GIGAMINX, kilominx: KILOMINX, square1: SQUARE1, square2: SQUARE2,
  minipyraminx: MINIPYRAMINX, masterpyraminx: MASTERPYRAMINX, professorpyraminx: PROFESSORPYRAMINX,
  ultimate: ULTIMATE, dino4: DINO4, redi: REDI, ivy: IVY, pyraminxduo: PYRAMINXDUO, bicube: BICUBE_LESSON, masterskewb: MASTERSKEWB, rex: REX, fadi: FADI, domino: DOMINO, cuboid334: CUBOID334, tetraminx: TETRAMINX, cuboid123: CUBOID123, cuboid224: CUBOID224, cuboid234: CUBOID234, cuboid445: CUBOID445, cuboid344: CUBOID344, cuboid355: CUBOID355,
  crystal: CRYSTAL, teraminx: TERAMINX, square0: SQUARE0,
  fused: FUSED, bigblock: BIGBLOCK, alcatraz: ALCATRAZ, jing: JING, mirrorskewb: MIRRORSKEWB, mirrorpyra: MIRRORPYRA,
  helicopter: HELICOPTER, curvycopter: CURVYCOPTER, supersquare1: SUPERSQUARE1, redidodeca: REDIDODECA, pyraminx6: PYRAMINX6, petaminx: PETAMINX,
  masterkilominx: MASTERKILOMINX, pentultimate: PENTULTIMATE, starminx1: STARMINX1, starminx2: STARMINX2,
};

