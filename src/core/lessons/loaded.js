// The solver's cube taken into the guided solve. A plain cube put together from photos, a link or by
// hand has every piece at home and only its stickers painted (Cube.setFacelets), so how the pieces stand
// is read from its colours first.
import { Cube, DEFAULT_COLORS } from '../cube.js';
import { isValid, colourFaces } from '../validate.js';
import { puzzleOf } from './index.js';

// A puzzle's state: each piece's turn and the colours of its stickers.
export const stateOf = (p) => p.cubies.map((q) => ({ m: q.m.slice(), c: q.stickers.map((s) => s.color) }));
export function putState(p, state) {
  p.cubies.forEach((q, i) => {
    q.m = state[i].m.slice();
    q.stickers.forEach((s, j) => { s.color = state[i].c[j]; });
  });
  return p;
}
export const puzzleIn = (name, state) => putState(puzzleOf(name), state);

const FACE_OF = Object.fromEntries(Object.entries(DEFAULT_COLORS).map(([f, c]) => [c, f]));

// Returns { show: the puzzle as it looks, solve: the same one as the guided solve reads it, odd: its
// colours are not arranged as on the usual cube }; the moves that solve one solve the other. null when
// the colours are not those of a cube that can be solved.
export function loaded(name, cube) {
  const n = cube.n, plain = cube.kind === 'nxn';
  // Any other puzzle has its pieces where they stand, in the lesson's own colours (a picture cube is taught as the super cube).
  const show = puzzleOf(name), own = stateOf(cube);
  putState(show, plain ? own : stateOf(show).map((q, i) => ({ m: own[i].m, c: q.c })));
  if (!plain || cube.cubies.every((q) => q.stickers.every((s) => s.color === DEFAULT_COLORS[s.face]))) return { show, solve: show, odd: false };
  const colors = cube.facelets();
  if (!isValid(colors, n)) return null;
  const usual = colourFaces(colors, n, FACE_OF);
  const faces = usual ? FACE_OF : colourFaces(colors, n);
  if (!faces) return null;
  const colorOn = Object.fromEntries(Object.entries(faces).map(([c, f]) => [f, c]));
  if (n > 3) {
    if (usual) return { show, solve: show, odd: false };
    const solve = puzzleIn(name, stateOf(cube));
    for (const q of solve.cubies) for (const s of q.stickers) s.color = DEFAULT_COLORS[faces[s.color]];
    return { show, solve, odd: true };
  }
  // The pieces put where the colours say they are; the squares look the same as before.
  const placed = new Cube(n).setHomes(colors.map((c) => faces[c]));
  for (const q of placed.cubies) for (const s of q.stickers) s.color = colorOn[s.face];
  return { show: placed, solve: placed, odd: !usual };
}
