// Big cubes (4x4 … 21x21): the reduction method, one lesson made for each size by bigLesson(n).
//
//   1. the centres: white, yellow, then the four sides (each a block of (n−2)×(n−2) pieces), built in bars
//      and put in with a commutator: a slice brings the bar in, the face turns, the slice goes back
//      (2R U2 2R', 2U L2 2U', 2U' R2 2U); the slice back restores every other centre;
//   2. the edges: the n−2 pieces of each edge paired (2U' R U R' 2U joins two pieces at the front right
//      and puts the edge away on top; 2D R F' U R' F 2D' pairs the last ones);
//   3. then the cube is turned like a 3x3 (only outer turns), and the even sizes may show the two
//      parities a 3x3 never has: one edge flipped (OLL parity) and two edges swapped (PLL parity).
//      An odd cube has a middle edge piece that fixes each edge, so it has neither; its only odd case is
//      the last edge whose two outer pieces stand swapped while pairing, fixed by the OLL parity's moves.
//
// The goals here look at colours only (the stickers in space, core/cube.js facelets): on a big cube the
// centre pieces of one colour are alike and an even cube has no fixed centre, so "the white centre is
// whole" means some face shows white on its whole centre block, and the centres together must stand
// as on a solved cube (one turn of the whole cube takes each home colour to its face).
// Every algorithm is played on each size by test/lessons.test.js (4x4 … 21x21).
//
// SOURCES CONSULTED for this part (the method; every algorithm checked on the app's model; texts our own):
//   ruwix.com/twisty-puzzles/4x4x4-rubiks-cube-rubiks-revenge/ (centres with Rw U2 Rw', the edges with
//     Uw' R U R' Uw, the last edges with Dw R F' U R' F Dw', the flip r2 B2 U2 l U2 r' U2 r U2 F2 r F2 l' B2 r2)
//   ruwix.com/twisty-puzzles/4x4x4-rubiks-cube-rubiks-revenge/parity/ (when OLL and PLL parity show)
//   en.wikipedia.org/wiki/Rubik%27s_Revenge (reduction; the flipped edge and the two swapped edges)
//   en.wikipedia.org/wiki/Professor%27s_Cube (odd cubes do not have the 4x4's parity)
//   WCA regulations article 12a (big cube notation: Rw, 3Rw); speedsolving.com's wiki refused the fetch.
//   The PLL parity r2 U2 r2 Uw2 r2 u2 is the commonly used one (not on the pages above); like every other
//   algorithm it is proven by the tests. Our own: single slices (2U, 2D, 2R) where the pages use wide
//   turns (both work, the tests play ours); on 6x6 and up the inner slice r of the parity algorithms
//   becomes the block of inner layers up to the middle (3Rw2 R2 on a 6x6), which acts as r does on a 4x4;
//   and the flip with the wide turns fixes an odd cube's last edge whose outer pieces stand swapped.

import { FACES, NORMALS, DEFAULT_COLORS, QUARTER, IDENTITY, mul, rot, faceCell } from '../cube.js';

// ---------- what the stickers show ----------
// The 24 ways a cube can stand.
const ROTATIONS = (() => {
  const out = [IDENTITY], key = (m) => m.join();
  const seen = new Set([key(IDENTITY)]);
  for (let i = 0; i < out.length; i++)
    for (const q of QUARTER) {
      const m = mul(q, out[i]);
      if (!seen.has(key(m))) { seen.add(key(m)); out.push(m); }
    }
  return out;
})();
const faceAt = (v) => FACES.find((f) => NORMALS[f].every((x, i) => x === v[i]));
const at = (n, face, r, c) => FACES.indexOf(face) * n * n + r * n + c;

// The cells of a face's centre block, and of each edge (the n−2 stickers between two corners, per face).
const CELLS = new Map();
function cellsOf(n) {
  if (CELLS.has(n)) return CELLS.get(n);
  const k = n - 1, centre = {}, edge = {};
  for (const f of FACES) {
    centre[f] = [];
    for (let r = 1; r < k; r++) for (let c = 1; c < k; c++) centre[f].push(at(n, f, r, c));
    for (const g of FACES) {
      const d = NORMALS[g];
      if (g === f || NORMALS[f].every((x, i) => x === -d[i])) continue;
      edge[f + g] = [];
      for (let r = 0; r < n; r++)
        for (let c = 0; c < n; c++) {
          const p = faceCell(f, r, c, n);
          if (p[0] * d[0] + p[1] * d[1] + p[2] * d[2] === k && p.filter((v) => Math.abs(v) === k).length === 2) edge[f + g].push(at(n, f, r, c));
        }
    }
  }
  const out = { centre, edge };
  CELLS.set(n, out);
  return out;
}
const SLOTS = ['UF', 'UR', 'UB', 'UL', 'DF', 'DR', 'DB', 'DL', 'FR', 'FL', 'BR', 'BL'];
const alike = (f, list) => list.every((i) => f[i] === f[list[0]]);

// The centres of these colours are whole and stand as on a solved cube.
export function centresWhole(p, colours, f = p.facelets()) {
  const { centre } = cellsOf(p.n);
  const homes = FACES.filter((h) => colours.includes(DEFAULT_COLORS[h]));
  return ROTATIONS.some((m) => homes.every((h) => centre[faceAt(rot(m, NORMALS[h]))].every((i) => f[i] === DEFAULT_COLORS[h])));
}
// Every piece of the edge between these two faces (in space) shows one colour on each of the two faces.
export function edgePaired(p, slot, f = p.facelets()) {
  const { edge } = cellsOf(p.n);
  return alike(f, edge[slot]) && alike(f, edge[slot[1] + slot[0]]);
}
// How many top edges show the top centre's colour upward.
export function topEdgesUp(p, slots = ['UF', 'UR', 'UB', 'UL']) {
  const n = p.n, f = p.facelets(), { edge } = cellsOf(n), top = f[at(n, 'U', 1, 1)];
  return slots.filter((s) => f[edge[s][0]] === top).length;
}
// The edges not paired, by place: 'FR FL'.
export const unpairedOf = (p) => { const f = p.facelets(); return SLOTS.filter((s) => !edgePaired(p, s, f)).join(' '); };
const paired = (slots) => (p) => { const f = p.facelets(); return slots.every((s) => edgePaired(p, s, f)); };
const CENTRES = ['W', 'Y', 'G', 'R', 'B', 'O'];

export const BIG_GOALS = {
  centresW: (p) => centresWhole(p, ['W']),
  centresWY: (p) => centresWhole(p, ['W', 'Y']),
  // White, yellow, green and red: the third and fourth centres, side by side as on a solved cube.
  centresSides: (p) => centresWhole(p, ['W', 'Y', 'G', 'R']),
  centres: (p) => centresWhole(p, CENTRES),
  // The edges of the top and bottom layers paired (where the pairing puts them away).
  edges8: paired(SLOTS.slice(0, 8)),
  edges: paired(SLOTS),
  // Centres and edges done: from here on the cube is turned like a 3x3.
  reduced: (p) => centresWhole(p, CENTRES) && paired(SLOTS)(p),
  // Yellow on top: everything but the top layer solved.
  bigF2L: (p) => {
    const n = p.n, f = p.facelets();
    const down = [];
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) down.push(at(n, 'D', r, c));
    if (!alike(f, down)) return false;
    return ['F', 'R', 'B', 'L'].every((s) => {
      const cells = [];
      for (let r = 1; r < n; r++) for (let c = 0; c < n; c++) cells.push(at(n, s, r, c));
      return alike(f, cells);
    });
  },
  // The top edges showing the top's colour upward are an even number (0, 2 or 4), as a 3x3 always has.
  edgesUpEven: (p) => topEdgesUp(p) % 2 === 0,
};
// Pieces drawn in colour: while pairing edges the corners do not matter.
export const BIG_FOCUS = {
  noCorners: (q) => q.stickers.length < 3,
};

// ---------- the moves ----------
const invert = (alg) => alg.split(/\s+/).reverse().map((m) => (m.endsWith("'") ? m.slice(0, -1) : /2$/.test(m) ? m : m + "'")).join(' ');
const FRURUF = "F R U R' U' F'";
const NIKLAS = "U R U' L' U R' U' L";
// The last two edges: each has a piece of the other. The slice swaps them, R F' U R' F puts the pairs
// right, the slice goes back.
const LAST_TWO = (d) => `${d}D R F' U R' F ${d}D'`;

export function bigLesson(n) {
  const h = Math.floor(n / 2), even = n % 2 === 0, inner = h > 2;
  // The outer layers up to the middle (on an odd cube: all but the middle one).
  const W = h === 2 ? 'Rw' : h + 'Rw', L = h === 2 ? 'Lw' : h + 'Lw';
  // One edge flipped: r2 B2 U2 l U2 r' U2 r U2 F2 r F2 l' B2 r2 with the wide turns (it also moves the
  // top layer's other pieces, which are solved after it anyway).
  const FLIP = `${W}2 B2 U2 ${L} U2 ${W}' U2 ${W} U2 F2 ${W} F2 ${L}' B2 ${W}2`;
  // Two edges swapped, UF and UB: r2 U2 r2 Uw2 r2 u2; on 6x6 and up r is the block of inner layers.
  const r2 = n === 4 ? '2R2' : `${W}2 R2`, Uw2 = n === 4 ? 'Uw2' : `${h}Uw2`, u2 = n === 4 ? '2U2' : `${h}Uw2 U2`;
  const SWAP = `${r2} U2 ${r2} ${Uw2} ${r2} ${u2}`;
  // Mixes that leave the goal of the step as it is: slices of the horizontal layers move only side centres.
  const SIDES_MIX = `2U R 2D' F' ${h}U2 B L'`;
  const OUTER_MIX = "R U F' L D' B";
  // Edges of the middle layer unpaired (top and bottom paired, centres whole).
  const EDGE_MIX = `y ${invert(LAST_TWO(2))} y' ${invert(LAST_TWO(2))} y2 ${invert(LAST_TWO(h))} y2`;

  const bars = (pre, move) => [
    { id: 'big.bar', pre, alg: move('2') },
    { id: 'big.bar.turn', pre, alg: 'F ' + move('2') },
    ...(inner ? [{ id: 'big.bar.inner', pre, alg: move(h) }] : []),
  ];
  const rows = (move, turn) => [
    { id: 'big.row', pre: OUTER_MIX, alg: move('2') },
    { id: 'big.row.turn', pre: OUTER_MIX, alg: turn + ' ' + move('2') },
    ...(inner ? [{ id: 'big.row.inner', pre: OUTER_MIX, alg: move(h) }] : []),
  ];
  const notation = ['R', "R'", 'Rw', "Rw'", '2R', 'U', 'Uw', '2U', ...(inner ? ['3Rw', '3R'] : [])];
  const steps = [
    { id: 'big.intro', goal: null, cases: [
      { id: 'cube3.intro.centres', focus: 'centres', alg: "R 2U F' Rw D' 2B" },
      { id: 'cube3.intro.edges', focus: 'edges', alg: "R 2U F' Rw D' 2B" },
      { id: 'cube3.intro.corners', focus: 'corners', alg: "R 2U F' Rw D' 2B" },
    ] },
    { id: 'big.notation', goal: 'turnsLayer', notation: true, cases: notation.map((m) => ({ id: 'move.' + m.replace("'", 'i'), alg: m })) },
    // The white centre on top: a white bar on the front, standing in the column the slice takes up,
    // the gap in the top's opposite column; the slice up, U2, the slice back (it leaves D and B whole).
    { id: 'big.c1', focus: 'centres', goal: 'centresW', keep: [], cases: bars(SIDES_MIX, (d) => `${d}R U2 ${d}R'`) },
    // The yellow centre on top, white below: the same moves, which never touch the bottom centre.
    { id: 'big.c2', hold: 'x2', focus: 'centres', goal: 'centresWY', keep: ['centresW'], cases: bars(SIDES_MIX, (d) => `${d}R U2 ${d}R'`) },
    // The side centres with white on top: a bar lying on the front goes into the left side (green
    // stands at the back); then the last two, the bar from the front into the right side.
    { id: 'big.sides', hold: 'y2', focus: 'centres', goal: 'centresSides', keep: ['centresWY'], cases: rows((d) => `${d}U L2 ${d}U'`, 'F') },
    { id: 'big.last', hold: 'y2', focus: 'centres', goal: 'centres', keep: ['centresSides'], cases: rows((d) => `${d}U' R2 ${d}U`, 'F') },
    { id: 'big.edges', focus: 'noCorners', goal: 'edges8', keep: ['centres'], cases: [
      { id: 'big.edges.top', pre: EDGE_MIX, alg: "2U' R U R' 2U", look: { unpaired: 'UB FR FL BR BL' } },
      { id: 'big.edges.bottom', pre: EDGE_MIX, alg: "2D R U R' 2D'", look: { unpaired: 'UB FR FL BR BL' } },
      ...(inner ? [{ id: 'big.edges.inner', pre: EDGE_MIX, alg: `${h}U' R U R' ${h}U`, look: { unpaired: 'UB FR FL BR BL' } }] : []),
    ] },
    { id: even ? 'big.edges2' : 'big.edges2odd', focus: 'noCorners', goal: 'edges', keep: ['centres'], cases: [
      { id: 'big.edges2.two', alg: LAST_TWO(2), look: { unpaired: 'FR FL' } },
      ...(inner ? [{ id: 'big.edges2.inner', alg: LAST_TWO(h), look: { unpaired: 'FR FL' } }] : []),
      ...(even ? [] : [{ id: 'big.edges2.flip', alg: FLIP, look: { unpaired: 'UF' } }]),
    ] },
    { id: even ? 'big.as3' : 'big.as3odd', hold: 'z2', goal: 'solved', keep: ['reduced'], cases: [
      { id: 'cube3.ycross.line', alg: FRURUF },
      { id: 'cube3.placed.one', alg: NIKLAS },
    ] },
    ...(even ? [
      { id: 'big.oll', hold: 'z2', goal: 'edgesUpEven', keep: ['reduced', 'bigF2L'], cases: [
        { id: 'big.oll.three', alg: FLIP, look: { up: 3, frontUp: 0 } },
        { id: 'big.oll.one', pre: FRURUF + " U'", alg: FLIP, look: { up: 1, frontUp: 0 } },
      ] },
      { id: 'big.pll', hold: 'z2', goal: 'solved', keep: ['reduced', 'bigF2L'], cases: [{ id: 'big.pll.swap', alg: SWAP }] },
    ] : []),
  ];
  const vars = { size: `${n}x${n}`, block: `${n - 2}×${n - 2}`, pieces: String(n - 2), wide: W };
  return { method: 'big.method', steps, vars };
}
export const BIG_SIZES = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
