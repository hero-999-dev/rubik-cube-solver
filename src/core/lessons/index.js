// Lessons: a beginner method for each puzzle, step by step, every case played on the app's own model.
//
// HOW A LESSON IS MADE (parts 2 and 3 add theirs the same way)
//   LESSONS[puzzle] = { method: textKey, steps: [step, …] }   (puzzle = a name of the puzzle box)
//   step = {
//     id,                 the step's texts are '<id>.title' and '<id>.text' (paragraphs split on a blank line)
//     hold,               whole-puzzle turns (x y z, or a twisty puzzle's own) made before every case: how
//                         the puzzle is held in this step (e.g. 'z2': yellow on top)
//     focus(cubie, n),    which pieces are drawn in colour (by their home); the rest is grey. Optional.
//     goal,               a name in GOALS: what the step makes true
//     keep: [names],      GOALS true before the step that must stay true (what was solved before)
//     cases: [{ id,       its name is '<id>' in the words (a short line), optional '<id>.text' (what to do)
//               pre,      moves that make the rest look mixed without touching what keep and goal ask for
//               alg,      the moves the user learns, (A B C)x3 repeats a group
//               look }],  claims about the start, proven by the tests: { 'UF': ['DF', 'D'] } = the piece
//                         whose home faces are U and F stands at DF with its U sticker facing down;
//                         { U: 2 } = the U centre is turned 180°; big cubes: { up: 3 } = three top
//                         edges show the top's colour ({ frontUp: 0 }: not the front one), { unpaired: 'FR FL' } =
//                         these edges are not paired
//   }
//   A case starts from the solved puzzle + hold + pre + the inverse of alg, and alg brings it to the
//   goal. test/lessons.test.js plays every case of every lesson on the model and asserts: the start
//   matches look, keep holds and goal does not; after alg goal and keep hold. A step whose cases only
//   show something (notation, the pieces) asserts its own claim with goal (e.g. 'turnsLayer').
//   A new puzzle family adds its GOALS (pure functions of the model), its steps, and its words in every
//   words-<lang>.js (test/lessons.test.js checks that all eight languages have every text).
//   A lesson may have vars ({ size: '4x4', … }): its texts may write {size} and are shown filled in.
//   Big cubes (part 2, big.js) make one lesson per size from the same steps, with goals that look at
//   the stickers' colours (a big cube's centre pieces of one colour are alike); twisty puzzles (part 3) use
//   Twisty, whose moves are parsed by the model itself (puzzleOf, play).
//   Twisty puzzles (part 3, twisty.js): a goal names sets of pieces that stand together as on a solved
//   puzzle (some turn of the whole takes them all home); the inverse of a move is the model's own
//   (inverse(alg, name): a Megaminx's U2 is undone by U2'); a notation step's goal is 'turnsPart'; the
//   step texts are in words-twisty-<lang>.js. Pieces drawn in colour: FOCUS 'tw.<puzzle>.<set>'.
//
// SOURCES CONSULTED (the method and the algorithms; the texts are our own):
//   ruwix.com/the-rubiks-cube/how-to-solve-the-rubiks-cube-beginners-method/ (layer by layer, U R U' R' U' F' U F,
//     F R U R' U' F', R U R' U R U2 R' U, U R U' L' U R' U' L, R' D' R D)
//   ruwix.com/twisty-puzzles/2x2x2-rubiks-cube-pocket/ (the 2x2 corners first, then the 3x3 last-layer corners)
//   ruwix.com/twisty-puzzles/void-cube/ (the void cube's parity and why it happens)
//   ruwix.com/twisty-puzzles/3x3x3-rubiks-cube-shape-mods-variations/ ((R U R' U)x5, (M' U M U')x5 for centres,
//     mirror blocks, axis, fisher, mastermorphix, pyramorphix notes)
//   WCA regulations, article 12 (notation: R, R', R2, x y z)
//   Big cubes: their own list in big.js. Twisty puzzles: their own list in twisty.js.
//   The void cube's parity algorithm was found by a search over M and U turns with the app's model (core/cube.js).

import { Cube, NORMALS, FACES, rot, parseMove, parseMoves, invertMove } from '../cube.js';
import { SHAPES } from '../shapes.js';
import { TWISTY, Twisty } from '../twisty.js';
import { Clock } from '../clock.js';
import { Gear } from '../gear.js';
import { Mixup } from '../mixup.js';
import { BIG_GOALS, BIG_FOCUS, BIG_SIZES, bigLesson, topEdgesUp, unpairedOf } from './big.js';
import { TWISTY_GOALS, TWISTY_FOCUS, TWISTY_LESSONS, invertTwisty, turnsPart } from './twisty.js';
import { guide, GUIDED, GUIDE_PARTS } from './guide.js';
import { guideBig, BIG_GUIDED } from './guidebig.js';
export { turnsPart, GUIDE_PARTS };

// ---------- moves ----------
// "(R' D' R D)x3 U" → each move once, with the group it belongs to (for the gaps in the written algorithm).
export function expand(alg) {
  const out = [];
  let group = 0;
  for (const m of (alg || '').matchAll(/\(([^)]*)\)x(\d+)|(\S+)/g)) {
    if (m[3]) { out.push({ move: m[3], group: ++group }); continue; }
    for (let i = 0; i < Number(m[2]); i++) {
      group++;
      for (const move of parseMoves(m[1])) out.push({ move, group, rep: i + 1, of: Number(m[2]) });
    }
  }
  return out;
}
export const flat = (alg) => expand(alg).map((x) => x.move);
// The inverse, as the puzzle named writes it (a Megaminx's U2 is undone by U2', a Square-1's (1,2) by (-1,-2)).
export const inverse = (alg, name) => {
  if (name === 'clock') return flat(alg).reverse().map((m) => (m === 'y2' ? m : m.replace(/[+-]$/, (d) => (d === '+' ? '-' : '+'))));
  const p = name === 'gear' ? new Gear() : name === 'mixup' ? new Mixup() : name && TWISTY[name] ? new Twisty(name) : null;
  return flat(alg).reverse().map((m) => (p ? invertTwisty(p, m) : invertMove(m)));
};

// A solved puzzle of the kind named (the same as the app's puzzle box makes).
export function puzzleOf(name) {
  if (name === 'clock') return new Clock();
  if (name === 'gear') return new Gear();
  if (name === 'mixup') return new Mixup();
  if (TWISTY[name]) return new Twisty(name);
  if (SHAPES[name]) return new Cube(SHAPES[name].n, name);
  if (['mirror', 'void', 'super'].includes(name)) return new Cube(3, name);
  return new Cube(parseInt(name, 10));
}
export const parseOn = (puzzle, move) => (puzzle.twisty ? puzzle.parse(move) : parseMove(move, puzzle.n));
export function play(puzzle, moves) {
  for (const m of moves) puzzle.applyParsed(parseOn(puzzle, m));
  return puzzle;
}
// The start of a case: solved, held as the step says, the rest mixed, then the case itself.
export function startOf(name, step, c) {
  return play(puzzleOf(name), [...flat(step.hold), ...flat(c.pre), ...inverse(c.alg, name)]);
}
// What the lesson's player shows for a case: the puzzle solved (held as the step says), the setup moves
// that build the case turn by turn, then the case's algorithm, which takes it back to solved; a learner
// can do the same on a real puzzle. The case's own mix (pre) is played too only where it is needed: a
// Square-1 whose slash needs a shape first, a case that would otherwise already meet the step's goal,
// not look as its text says, or look like another case of its step. A notation move is shown on the
// solved puzzle.
export function demoOf(name, step, c) {
  if (step.notation) return { start: startOf(name, step, { pre: c.pre, alg: '' }), setup: [] };
  const start = startOf(name, step, {});
  const short = inverse(c.alg, name), mixed = [...flat(c.pre), ...short];
  if (!flat(c.pre).length) return { start, setup: short };
  if (step.cases.some((o) => o !== c && o.alg === c.alg)) return { start, setup: mixed };
  let p;
  try { p = startOf(name, step, { alg: c.alg }); } catch { return { start, setup: mixed }; }
  const goal = GOALS[step.goal];
  if (goal && step.goal !== 'centresStay' && goal(p)) return { start, setup: mixed };
  if (c.look && !looks(p, c.look)) return { start, setup: mixed };
  return { start, setup: short };
}

// ---------- what the pieces are ----------
const same = (a, b) => a.every((v, i) => v === b[i]);
const kindOf = (q) => q.stickers.length; // 1 centre, 2 edge, 3 corner
const faceOf = (v) => FACES.find((f) => same(NORMALS[f], v));
const nameOf = (p) => (p[1] > 0 ? 'U' : p[1] < 0 ? 'D' : '') + (p[2] > 0 ? 'F' : p[2] < 0 ? 'B' : '') + (p[0] > 0 ? 'R' : p[0] < 0 ? 'L' : '');
const homeName = (q) => nameOf(q.home);
export const pieceAt = (puzzle, faces) => puzzle.cubies.find((q) => homeName(q) === faces);

// How the puzzle stands as a whole: the turn that takes every home to where a solved piece stands now.
// On a 3x3 the centres tell it (turned in place they still stand on their face); on a 2x2 (and on a
// void cube, whose middle layers may carry the hidden centres away) the white-green-red corner does.
export function frame(puzzle, by = puzzle.n === 3 ? 'centres' : 'corner') {
  if (by === 'corner') return pieceAt(puzzle, 'UFR').m;
  const at = (faces) => puzzle.position(pieceAt(puzzle, faces)).map((v) => v / 2);
  const x = at('R'), y = at('U');
  const z = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]];
  return [x[0], y[0], z[0], x[1], y[1], z[1], x[2], y[2], z[2]];
}
const top = (q, n) => q.home[1] === n - 1, bottom = (q, n) => q.home[1] === 1 - n, middle = (q) => q.home[1] === 0;
const solvedIn = (F) => (q) => same(q.m, F);
const placedIn = (puzzle, F) => (q) => same(puzzle.position(q), rot(F, q.home));
const facing = (q, face, F) => same(rot(q.m, NORMALS[face]), rot(F, NORMALS[face]));
// Quarter turns a centre stands turned on its face, clockwise as seen from outside (0..3).
export function centreTurn(puzzle, face, F = frame(puzzle)) {
  const q = pieceAt(puzzle, face);
  const n = NORMALS[face], side = FACES.find((f) => !same(NORMALS[f], n) && !same(NORMALS[f], n.map((v) => -v)));
  const want = rot(F, NORMALS[side]), now = rot(q.m, NORMALS[side]), out = rot(F, n);
  for (let k = 0; k < 4; k++) {
    let v = want;
    // v turned k quarters clockwise about the outward normal: v → v × out, k times.
    for (let i = 0; i < k; i++) v = [v[1] * out[2] - v[2] * out[1], v[2] * out[0] - v[0] * out[2], v[0] * out[1] - v[1] * out[0]];
    if (same(v, now)) return k;
  }
  return -1;
}
// Is a claim of a case's look true? { 'UF': ['DF', 'D'] }, { 'UFR': ['DFR'] }, { U: 2 }.
export function looks(puzzle, look, F) {
  if (!look || !Object.keys(look).length) return true;
  F ||= frame(puzzle);
  return Object.entries(look).every(([faces, want]) => {
    // How many yellow corners stand in their places (held as the step holds the puzzle).
    // Big cubes: how many top edges show the top's colour, and which edges are not paired.
    if (faces === 'up') return topEdgesUp(puzzle) === want;
    if (faces === 'frontUp') return topEdgesUp(puzzle, ['UF']) === want;
    if (faces === 'unpaired') return unpairedOf(puzzle) === want;
    if (faces === 'placed') return pieces(puzzle, (q, n) => bottom(q, n) && kindOf(q) === 3).filter(placedIn(puzzle, puzzle.n === 3 ? F : frame(puzzle, 'corner'))).length === want;
    const q = pieceAt(puzzle, faces);
    if (!q) return false;
    if (typeof want === 'number') return centreTurn(puzzle, faces, F) === want;
    const [at, face] = want;
    return nameOf(puzzle.position(q)) === at && (!face || faceOf(rot(q.m, NORMALS[faces[0]])) === face);
  });
}

// Pieces drawn in colour in a step: by home, white on U (home y = n−1), yellow on D.
export const FOCUS = {
  all: () => true,
  centres: (q) => kindOf(q) === 1,
  edges: (q) => kindOf(q) === 2,
  corners: (q) => kindOf(q) === 3,
  cross: (q, n) => kindOf(q) === 1 || (top(q, n) && kindOf(q) === 2),
  firstLayer: (q, n) => kindOf(q) === 1 || top(q, n),
  twoLayers: (q, n) => kindOf(q) === 1 || !bottom(q, n),
  ...BIG_FOCUS,
  // Twisty puzzles (twisty.js): 'tw.<puzzle>.<set>'.
  ...TWISTY_FOCUS,
};

// ---------- goals: what a step makes true ----------
const pieces = (puzzle, test) => puzzle.cubies.filter((q) => test(q, puzzle.n));
export const GOALS = {
  // Shown, not solved: the centres of a 3x3 never leave their place under face turns.
  centresStay: (p) => pieces(p, (q) => kindOf(q) === 1).every((q) => same(p.position(q), q.home)),
  // 3x3, layer by layer (white first, on top; then yellow on top).
  cross: (p) => pieces(p, (q, n) => top(q, n) && kindOf(q) === 2).every(solvedIn(frame(p))),
  corners: (p) => pieces(p, (q, n) => top(q, n) && kindOf(q) === 3).every(solvedIn(frame(p))),
  middle: (p) => pieces(p, (q) => middle(q) && kindOf(q) === 2).every(solvedIn(frame(p))),
  yellowCross: (p) => { const F = frame(p); return pieces(p, (q, n) => bottom(q, n) && kindOf(q) === 2).every((q) => facing(q, 'D', F)); },
  yellowEdges: (p) => pieces(p, (q, n) => bottom(q, n) && kindOf(q) === 2).every(solvedIn(frame(p))),
  cornersPlaced: (p) => pieces(p, (q, n) => bottom(q, n) && kindOf(q) === 3).every(placedIn(p, frame(p))),
  // Every edge and corner home and turned right (centres may still stand turned on a super cube).
  pieces: (p) => pieces(p, (q) => kindOf(q) > 1).every(solvedIn(frame(p))),
  // All of it, centres too, as the app's own check says.
  solved: (p) => p.isSolved(),
  // Every face of one colour, whatever the centre pieces' own places (Fisher 4x4 before its last step).
  looksSolved: (p) => { const a = p.n * p.n, f = p.facelets('color'); return f.every((v, i) => v === f[i - (i % a)]); },
  // 2x2: the white layer whole (its four corners turned alike), then the yellow corners placed to it.
  layer: (p) => pieces(p, (q, n) => top(q, n)).every(solvedIn(frame(p, 'corner'))),
  cornersPlaced2: (p) => pieces(p, (q, n) => bottom(q, n)).every(placedIn(p, frame(p, 'corner'))),
  // Void cube: the first two layers whole, seen from the corners (the hidden centres may have moved),
  // and the last layer's edges and corners of the same parity, as on a cube that has centres.
  twoLayersSeen: (p) => pieces(p, (q, n) => kindOf(q) > 1 && !bottom(q, n)).every(solvedIn(frame(p, 'corner'))),
  yellowUpSeen: (p) => { const F = frame(p, 'corner'); return pieces(p, (q, n) => bottom(q, n) && kindOf(q) === 2).every((q) => facing(q, 'D', F)); },
  evenParity: (p) => {
    const F = frame(p, 'corner');
    const parity = (k) => {
      const list = pieces(p, (q, n) => bottom(q, n) && kindOf(q) === k);
      const slot = list.map((q) => rot(F, q.home).join());
      const to = list.map((q) => slot.indexOf(p.position(q).join()));
      let odd = 0;
      const seen = new Set();
      for (let i = 0; i < to.length; i++) {
        if (seen.has(i)) continue;
        for (let j = i, len = 0; ; j = to[j], len++) { if (seen.has(j)) { odd += len - 1; break; } seen.add(j); }
      }
      return odd % 2;
    };
    return parity(2) === parity(3);
  },
  // Big cubes (big.js): what the stickers show, since their centre pieces of one colour are alike.
  ...BIG_GOALS,
  // Twisty puzzles (twisty.js): which pieces stand together as on a solved puzzle.
  ...TWISTY_GOALS,
};
// Notation: a move turns exactly the layers it names (the pieces that deep under that face): R the
// outer layer, 2R the second one alone, Rw the outer two, 3Rw the outer three.
export function turnsLayer(name, move) {
  const p = puzzleOf(name), before = p.cubies.map((q) => p.position(q).join() + q.m.join());
  play(p, [move]);
  const moved = p.cubies.filter((q, i) => p.position(q).join() + q.m.join() !== before[i]);
  const [, num, face, wide] = /^(\d*)([URFDLB])(w?)/.exec(move);
  const depth = Number(num) || (wide ? 2 : 1);
  const d = NORMALS[face], k = p.n - 1;
  const inside = (q) => {
    const at = rot(q.m, q.home), deep = (k - (at[0] * d[0] + at[1] * d[1] + at[2] * d[2])) / 2 + 1;
    return wide ? deep <= depth : deep === depth;
  };
  return moved.length > 0 && moved.every(inside) && p.cubies.every((q) => moved.includes(q) || !inside(q));
}

// ---------- the steps ----------
const T = "R' D' R D";
// Middle-layer mess that keeps the white layer whole (white on top): the right insertion, mirrored to the bottom.
const UNDER = "D L D' L' D' F' D F";
// Last-layer mess that keeps the first two layers (yellow on top).
const SUNE = "R U R' U R U2 R'";

const intro3 = {
  id: 'cube3.intro', goal: 'centresStay',
  cases: [
    { id: 'cube3.intro.centres', focus: 'centres', alg: "R U F' L D' B" },
    { id: 'cube3.intro.edges', focus: 'edges', alg: "R U F' L D' B" },
    { id: 'cube3.intro.corners', focus: 'corners', alg: "R U F' L D' B" },
  ],
};
const notation = (id) => ({
  id, goal: 'turnsLayer', notation: true,
  cases: ['R', "R'", 'R2', 'L', 'U', 'D', 'F', 'B'].map((m) => ({ id: 'move.' + m.replace("'", 'i'), alg: m })),
});
const cross = {
  id: 'cube3.cross', focus: 'cross', goal: 'cross', keep: [],
  cases: [
    { id: 'cube3.cross.down', pre: "R D R' F D2 F'", alg: 'F2', look: { UF: ['DF', 'D'] } },
    { id: 'cube3.cross.side', pre: "R D R'", alg: "F'", look: { UF: ['FR', 'R'] } },
    { id: 'cube3.cross.front', pre: "R D R'", alg: "U' R U", look: { UF: ['FR', 'F'] } },
    { id: 'cube3.cross.out', pre: "R D R'", alg: "F' U' R U", look: { UF: ['DF', 'F'] } },
    { id: 'cube3.cross.flip', pre: "R D R'", alg: "F U' R U", look: { UF: ['UF', 'F'] } },
  ],
};
const corners = {
  id: 'cube3.corners', focus: 'firstLayer', goal: 'corners', keep: ['cross'],
  cases: [
    { id: 'cube3.corners.right', pre: UNDER + ' D2 ' + UNDER, alg: `(${T})x1`, look: { UFR: ['DFR', 'R'] } },
    { id: 'cube3.corners.down', pre: UNDER + ' D2 ' + UNDER, alg: `(${T})x3`, look: { UFR: ['DFR', 'D'] } },
    { id: 'cube3.corners.front', pre: UNDER + ' D2 ' + UNDER, alg: `(${T})x5`, look: { UFR: ['DFR', 'F'] } },
    { id: 'cube3.corners.stuck', pre: UNDER + ' D2 ' + UNDER, alg: `(${T})x4`, look: { UFR: ['UFR', 'F'] } },
  ],
};
const middleStep = {
  id: 'cube3.middle', hold: 'z2', focus: 'twoLayers', goal: 'middle', keep: ['cross', 'corners'],
  cases: [
    { id: 'cube3.middle.right', pre: SUNE + ' U2', alg: "U R U' R' U' F' U F", look: { FL: ['UF', 'F'] } },
    { id: 'cube3.middle.left', pre: SUNE + ' U2', alg: "U' L' U L U F U' F'", look: { FR: ['UF', 'F'] } },
    { id: 'cube3.middle.stuck', pre: SUNE + ' U2', alg: "(U R U' R' U' F' U F)x1 U2 (U R U' R' U' F' U F)x1", look: { FL: ['FR', 'R'] } },
  ],
};
const FRURUF = "F R U R' U' F'";
const yellowCross = {
  id: 'cube3.ycross', hold: 'z2', goal: 'yellowCross', keep: ['cross', 'corners', 'middle'],
  cases: [
    { id: 'cube3.ycross.line', pre: 'U ' + SUNE, alg: FRURUF, look: { DB: ['UR', 'U'], DR: ['UL', 'U'], DF: ['UF', 'F'], DL: ['UB', 'B'] } },
    { id: 'cube3.ycross.l', pre: 'U ' + SUNE, alg: `${FRURUF} ${FRURUF}`, look: { DF: ['UB', 'U'], DR: ['UL', 'U'], DB: ['UF', 'F'], DL: ['UR', 'R'] } },
    { id: 'cube3.ycross.dot', pre: 'U ' + SUNE, alg: `${FRURUF} U2 ${FRURUF} ${FRURUF}`, look: { DF: ['UB', 'B'], DB: ['UR', 'R'], DL: ['UL', 'L'], DR: ['UF', 'F'] } },
  ],
};
// After a z2 the right side holds the orange (home L) pieces: in space UR wants home DL, UL wants DR.
const TWIST2 = `(${T})x2 U (${T})x4 U'`;
const NIKLAS = "U R U' L' U R' U' L";
const yellowEdges = {
  id: 'cube3.yedges', hold: 'z2', goal: 'yellowEdges', keep: ['cross', 'corners', 'middle', 'yellowCross'],
  cases: [
    { id: 'cube3.yedges.adjacent', pre: `${TWIST2} ${NIKLAS}`, alg: `${SUNE} U`, look: { DB: ['UB'], DL: ['UR'], DF: ['UL'], DR: ['UF'] } },
    { id: 'cube3.yedges.opposite', pre: `${TWIST2} ${NIKLAS}`, alg: `${SUNE} U' ${SUNE}`, look: { DR: ['UL'], DL: ['UR'], DF: ['UB'], DB: ['UF'] } },
  ],
};
const cornersPlaced = {
  id: 'cube3.placed', hold: 'z2', goal: 'cornersPlaced', keep: ['cross', 'corners', 'middle', 'yellowCross', 'yellowEdges'],
  cases: [
    { id: 'cube3.placed.one', pre: TWIST2, alg: NIKLAS, look: { DFL: ['UFR'], DBL: ['UFL'] } },
    { id: 'cube3.placed.twice', pre: TWIST2, alg: `${NIKLAS} ${NIKLAS}`, look: { DFL: ['UFR'], DBR: ['UFL'] } },
    { id: 'cube3.placed.none', pre: TWIST2, alg: `(${NIKLAS})x1 y (${NIKLAS})x1`, look: { placed: 0 } },
  ],
};
const cornersTurned = {
  id: 'cube3.turned', hold: 'z2', goal: 'pieces', keep: ['cross', 'corners', 'middle', 'yellowCross', 'yellowEdges', 'cornersPlaced'],
  cases: [
    { id: 'cube3.turned.two', alg: `(${T})x2 U (${T})x4 U'`, look: { DFL: ['UFR', 'R'], DBL: ['UBR', 'R'] } },
    { id: 'cube3.turned.three', alg: `(${T})x2 U (${T})x2 U (${T})x2 U2`, look: { DFL: ['UFR', 'R'], DBL: ['UBR', 'B'], DBR: ['UBL', 'L'] } },
  ],
};
const CUBE3 = [notation('cube3.notation'), cross, corners, middleStep, yellowCross, yellowEdges, cornersPlaced, cornersTurned];

// Centres that show which way they stand (super cube and the shapes): (R U R' U)x5 turns the top centre a
// half turn; (M' U M U')x5 the front one a quarter one way and the top one a quarter the other way.
const centres = {
  id: 'cube3.centres', hold: 'z2', focus: 'centres', goal: 'solved', keep: ['pieces'],
  cases: [
    { id: 'cube3.centres.half', alg: "(R U R' U)x5", look: { D: 2 } },
    { id: 'cube3.centres.two', alg: "(M' U M U')x5", look: { D: 1, F: 3 } },
    { id: 'cube3.centres.side', alg: "x (R U R' U)x5 x'", look: { F: 2 } },
  ],
};
// On these the turn of the top and bottom centres does not show (core/shapes.js): no case for the top one alone.
const sideCentres = { ...centres, cases: centres.cases.filter((c) => c.id !== 'cube3.centres.half') };
// Void cube: with its middle layers turned an odd number of quarters the hidden centres stand wrong, and
// the last layer has two pieces to swap that a cube with centres never has. This swaps two yellow edges
// (front and left) and leaves everything else.
const VOID_PARITY = "U M' U M' U2 M' U M' U M' U' M' U' M'";
const voidParity = {
  id: 'void.parity', hold: 'z2', goal: 'evenParity', keep: ['twoLayersSeen', 'yellowUpSeen'],
  cases: [{ id: 'void.parity.swap', alg: VOID_PARITY, look: { DF: ['UL', 'U'], DR: ['UF', 'U'] } }],
};

// 2x2: the white layer the way the 3x3's corners go in, then the 3x3's last two steps.
const LAYER_MESS = "L D L' D L D2 L' D";
const layer2 = {
  id: 'cube2.layer', focus: 'firstLayer', goal: 'layer', keep: [],
  cases: [
    { id: 'cube3.corners.right', pre: LAYER_MESS, alg: `(${T})x1`, look: { UFR: ['DFR', 'R'] } },
    { id: 'cube3.corners.down', pre: LAYER_MESS, alg: `(${T})x3`, look: { UFR: ['DFR', 'D'] } },
    { id: 'cube3.corners.front', pre: LAYER_MESS, alg: `(${T})x5`, look: { UFR: ['DFR', 'F'] } },
    { id: 'cube3.corners.stuck', pre: LAYER_MESS, alg: `(${T})x4`, look: { UFR: ['UFR', 'F'] } },
  ],
};
const placed2 = {
  id: 'cube2.placed', hold: 'z2', goal: 'cornersPlaced2', keep: ['layer'],
  cases: [
    { id: 'cube3.placed.one', pre: TWIST2, alg: NIKLAS, look: { DFL: ['UFR'], DBL: ['UFL'] } },
    { id: 'cube3.placed.twice', pre: TWIST2, alg: `${NIKLAS} ${NIKLAS}`, look: { DFL: ['UFR'], DBR: ['UFL'] } },
    { id: 'cube2.placed.none', pre: TWIST2, alg: `(${NIKLAS})x1 U' (${NIKLAS})x1`, look: { placed: 2 } },
  ],
};
const turned2 = { ...cornersTurned, id: 'cube2.turned', goal: 'solved', keep: ['layer', 'cornersPlaced2'] };
const CUBE2 = [notation('cube2.notation'), layer2, placed2, turned2];

const introStep = (id) => ({ ...intro3, id, cases: intro3.cases.map((c) => ({ ...c })) });
const intro2 = { id: 'cube2.intro', goal: null, cases: [{ id: 'cube2.intro.corners', focus: 'all', alg: "R U F' R' U' F" }] };

// A bigger cube in another solid (Fisher 4x4, Mastermorphix 4x4 and 5x5): the steps of its size, where
// "solved" means every face of one colour; on these puzzles each centre piece has a place of its own,
// which the last step gives it with three-piece swaps of centres.
const SWAP_CORNERS = "2U2 2R2 F 2U2 F' 2R2 F 2U2 F' 2U2";
const CENTRES4 = { id: 'fisher4.centres', cases: [{ id: 'fisher4.centres.three', alg: SWAP_CORNERS }] };
// The 5x5 also has a middle that turns, with the eight round it, and centre pieces beside that middle.
const CENTRES5 = { id: 'morphix5.centres', cases: [
  { id: 'morphix5.centres.half', alg: "(R U R' U)x5" },
  { id: 'morphix5.centres.quarter', alg: "(4Rw R' U 4Rw' R U')x5" },
  { id: 'morphix5.centres.corners', alg: SWAP_CORNERS },
  { id: 'morphix5.centres.beside', alg: "2U2 3R2 F 2U2 F' 3R2 F 2U2 F' 2U2" },
] };
function shapeLesson(n, introId, last) {
  const base = bigLesson(n);
  const steps = base.steps.map((s) => (s.id === 'big.intro' ? { ...s, id: introId }
    : s.goal === 'solved' ? { ...s, goal: 'looksSolved' } : s));
  steps.push({ focus: 'centres', goal: 'solved', keep: ['looksSolved'], ...last });
  return { ...base, steps };
}

// The bigger mirror cubes: the steps of a plain cube of that size, with an introduction of their own.
function mirrorLesson(n) {
  const base = bigLesson(n);
  return { ...base, steps: base.steps.map((s) => (s.id === 'big.intro' ? { ...s, id: 'mirrorbig.intro' } : s)) };
}

export const LESSONS = {
  '2x2': { method: 'cube2.method', steps: [intro2, ...CUBE2] },
  '3x3': { method: 'cube3.method', steps: [intro3, ...CUBE3] },
  mirror: { method: 'cube3.method', steps: [introStep('mirror.intro'), ...CUBE3] },
  void: { method: 'cube3.method', steps: [introStep('void.intro'), ...CUBE3, voidParity] },
  super: { method: 'cube3.method', steps: [introStep('super.intro'), ...CUBE3, centres] },
  fisher: { method: 'cube3.method', steps: [introStep('fisher.intro'), ...CUBE3, sideCentres] },
  windmill: { method: 'cube3.method', steps: [introStep('windmill.intro'), ...CUBE3, sideCentres] },
  ghost: { method: 'cube3.method', steps: [introStep('ghost.intro'), ...CUBE3, sideCentres] },
  axis: { method: 'cube3.method', steps: [introStep('axis.intro'), ...CUBE3, centres] },
  morphix: { method: 'cube3.method', steps: [introStep('morphix.intro'), ...CUBE3, centres] },
  octa: { method: 'cube3.method', steps: [introStep('octa.intro'), ...CUBE3, centres] },
  // The barrel's centres are square: their turn does not show, so it has no centres step.
  barrel: { method: 'cube3.method', steps: [introStep('barrel.intro'), ...CUBE3] },
  pyramorphix: { method: 'cube2.method', steps: [{ ...intro2, id: 'pyramorphix.intro' }, ...CUBE2] },
  mirror2: { method: 'cube2.method', steps: [{ ...intro2, id: 'mirror2.intro' }, ...CUBE2] },
  dodeca2: { method: 'cube2.method', steps: [{ ...intro2, id: 'dodeca2.intro' }, ...CUBE2] },
  // 4x4 … 21x21: the reduction method, the same steps on each size with its own slices (big.js).
  ...Object.fromEntries(BIG_SIZES.map((n) => [`${n}x${n}`, bigLesson(n)])),
  fisher4: shapeLesson(4, 'fisher4.intro', CENTRES4),
  morphix4: shapeLesson(4, 'morphix4.intro', CENTRES4),
  morphix5: shapeLesson(5, 'morphix5.intro', CENTRES5),
  mirror4: mirrorLesson(4),
  mirror5: mirrorLesson(5),
  mirror6: mirrorLesson(6),
  mirror7: mirrorLesson(7),
  // The puzzles of core/twisty.js, each its own beginner method (twisty.js).
  ...TWISTY_LESSONS,
};
// Goals that a step only shows (no case text of what to do).
export const SHOWS_ONLY = ['centresStay', 'turnsLayer', 'turnsPart'];
export const lessonFor = (puzzle) => LESSONS[puzzle] || null;

// Every text key a lesson shows (the tests check each is written in every language).
export function textKeys(lesson) {
  const keys = [lesson.method];
  for (const s of lesson.steps) {
    keys.push(s.id + '.title', s.id + '.text');
    for (const c of s.cases || []) {
      // A notation case is named by its move and told by the move's own text; a case of a method
      // step has a name and a line on what to do.
      if (s.notation) keys.push(c.id);
      else keys.push(c.id, ...(s.goal && !SHOWS_ONLY.includes(s.goal) ? [c.id + '.text'] : []));
    }
  }
  return keys;
}

// ---------- the guided solve ----------
// A puzzle of the lesson box that can be solved step by step from any state (lessons/guide.js,
// lessons/guidebig.js): the 2x2, the 3x3 and its shapes and kinds, and the big cubes.
const BIG_NAME = /^(\d+)x\1$/;
export const canGuide = (name) => GUIDED.includes(name) || (BIG_NAME.test(name) && BIG_GUIDED.includes(parseInt(name, 10)));
// guided(name, puzzle) → { ok, steps: [{ step, parts: [{ id, moves }] }] }: the puzzle (left as it is)
// solved the way its lesson teaches, from the state it is in.
export function guided(name, puzzle) {
  if (!canGuide(name)) return { ok: false };
  const r = BIG_NAME.test(name) && puzzle.n >= 4 ? guideBig(puzzle) : guide(name, puzzle);
  return r.ok ? { ok: true, steps: r.steps } : { ok: false };
}
