// Middle edges of a 3x5x5 that stand flipped while all else is right: the turns that keep
// a 3x5x5 in shape (the narrow faces by a half) never lead there, but quarter turns of the narrow faces do, out
// of shape on the way. The moves below flip such edges and nothing else; the app makes them as the extra turns of
// its puzzle (core/twisty.js).
//
// Held with the wide faces on the left and right, F, U: the front and the top layer, E: the very
// middle one of the five lying layers, turned the way the bottom one is.
import { photoModel } from './layout.js';
import { reachable } from './reach.js';

// PAIR flips the two edges at the front and the back of the top face, ONE the one at its front.
export const PAIR = "F E F2 E2 F U2 F' E2 F2 E' F' U2";
export const ONE = "F E F2 E2 F U F' E2 F2 E' F' U'";

const carry = (m, v) => [0, 3, 6].map((r) => m[r] * v[0] + m[r + 1] * v[1] + m[r + 2] * v[2]);
const same = (a, b) => a.every((x, i) => Math.abs(x - b[i]) < 1e-6);
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

// The middle edges as they stand: { piece, back (how it stands flipped), sides (the two faces it lies on) }.
function middleEdges(model, state) {
  const out = [];
  model.parts.forEach((p, piece) => {
    if (p.faces.length !== 2) return;
    const g = model.group[state[piece]], mids = p.faces.map((f) => carry(g, f.mid)), sides = p.faces.map((f) => carry(g, f.normal));
    // In the middle layer, between two narrow faces.
    if (mids.some((m) => Math.abs(m[0]) > 1e-6) || sides.some((n) => Math.abs(n[0]) > 1e-6)) return;
    const back = model.group.findIndex((h) => same(carry(h, p.faces[0].mid), mids[1]) && same(carry(h, p.faces[1].mid), mids[0]));
    if (back >= 0) out.push({ piece, back, sides });
  });
  return out;
}

// The moves of a pass, written for a puzzle held with the face up on top and front in front, by the names
// of the faces they are made on.
const SIDE = { U: [0, 1, 0], D: [0, -1, 0], F: [0, 0, 1], B: [0, 0, -1] };
function placed(moves, up, front) {
  const face = (n) => Object.keys(SIDE).find((k) => same(SIDE[k], n)), U = face(up), F = face(front);
  // E turns the way the layer at the bottom does; the puzzle's own E does as D, its S as F.
  const [middle, other] = { U: ['E', false], D: ['E', true], B: ['S', false], F: ['S', true] }[U];
  return moves.split(' ').map((m) => {
    if (m[0] !== 'E') return (m[0] === 'U' ? U : F) + m.slice(1);
    return middle + (m[1] === '2' ? '2' : (m[1] === "'") !== other ? "'" : '');
  });
}

// For a state turns cannot solve: the fewest middle edges to flip so that they can, or null when that is
// not what is wrong or it is out of shape. { state (after it), count, passes: [{ up, front (the letter in the middle of that face), moves }],
// turns: the moves of all passes by the names they have on the app's puzzle as it stands }
export function edgeFlips(kind, state) {
  if (kind !== 'cuboid355') return null;
  const model = photoModel(kind);
  if (state.some((r) => r >= model.group.length)) return null; // out of shape
  const edges = middleEdges(model, state), cube = model.make();
  const sets = [...Array(1 << edges.length).keys()].slice(1).map((bits) => edges.filter((_e, i) => bits >> i & 1)).sort((a, b) => a.length - b.length);
  for (const set of sets) {
    const after = Array.from(state);
    for (const e of set) after[e.piece] = e.back;
    model.load(cube, after);
    if (reachable(cube) !== true) continue;
    // The middle of a face: the piece of one face whose square lies right on the way the face looks.
    const middle = (n) => model.parts.find((p, j) => {
      if (p.faces.length !== 1) return false;
      const mid = carry(model.group[state[j]], p.faces[0].mid), far = dot(mid, n);
      return far > 0 && same(mid, n.map((x) => x * far));
    }).faces[0].color;
    const top = set.length === 2 && set[0].sides.find((n) => set[1].sides.some((o) => same(n, o)));
    const passes = (top ? [set[0]] : set).map(({ sides }) => {
      const up = top || sides[0], front = sides.find((n) => !same(n, up));
      const moves = top ? PAIR : ONE;
      return { up: middle(up), front: middle(front), moves, turns: placed(moves, up, front) };
    });
    return { state: after, count: set.length, passes, turns: passes.flatMap((p) => p.turns) };
  }
  return null;
}
