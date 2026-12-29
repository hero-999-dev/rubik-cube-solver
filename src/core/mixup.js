// Mixup Cube: a 3x3 cut so that the layer between two faces is a regular octagon. That layer turns by
// 45° as well, which takes centres to where edges were and edges to where centres were; the faces turn
// by quarters. Eighteen places, six in the faces and twelve on the edges, are thus one kind, and any of
// the eighteen pieces can come to any of them, standing in any of four ways. No turn ever locks another.
//
// 8!·3^7·18!·4^12 / 24 positions, about 3.9·10^29: a centre's own turning cannot be seen, and the
// whole cube turned in the hand is the same position.
//
// Made like a Twisty (the same methods), with a model of its own. The solver is solver/mixup.js.
import { cell } from './shapes.js';

const HALF = 1.5, CUT = HALF * (Math.SQRT2 - 1); // the cut that makes the octagon regular
const mod = (v, n) => ((v % n) + n) % n;
const times = (a, b) => [0, 1, 2].flatMap((r) => [0, 1, 2].map((k) => a[r * 3] * b[k] + a[r * 3 + 1] * b[3 + k] + a[r * 3 + 2] * b[6 + k]));
const carry = (m, v) => [0, 1, 2].map((r) => m[r * 3] * v[0] + m[r * 3 + 1] * v[1] + m[r * 3 + 2] * v[2]);
const across = (m) => [0, 1, 2].flatMap((r) => [0, 1, 2].map((k) => m[k * 3 + r])); // a rotation turned back
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (axis, side = 1) => [0, 1, 2].map((i) => (i === axis ? side : 0));
const near = (v) => v.map((x) => Math.round(x * 100) || 0).join(); // tells the directions there are apart
// Anticlockwise by the angle about a unit vector along an axis of the cube, seen from its end.
function spinAbout([x, y, z], angle) {
  const c = Math.cos(angle), s = Math.sin(angle), k = 1 - c;
  return [c + x * x * k, x * y * k - z * s, x * z * k + y * s, y * x * k + z * s, c + y * y * k, y * z * k - x * s, z * x * k - y * s, z * y * k + x * s, c + z * z * k];
}

const FACES = [
  ['U', 1, 1, 'Üst katmanı', 'W'], ['R', 0, 1, 'Sağ katmanı', 'R'], ['F', 2, 1, 'Ön katmanı', 'G'],
  ['D', 1, -1, 'Alt katmanı', 'Y'], ['L', 0, -1, 'Sol katmanı', 'O'], ['B', 2, -1, 'Arka katmanı', 'B'],
];
const colorOf = (axis, side) => FACES.find((f) => f[1] === axis && f[2] === side)[4];
// A middle layer's turn is seen from the face it is named with: M from the left, E from below, S from the front.
const MIDDLES = [
  ['M', 0, -1, 'Sağ ile sol arasındaki orta katmanı, sol yüze bakarak {how}'],
  ['E', 1, -1, 'Üst ile alt arasındaki orta katmanı, alt yüze bakarak {how}'],
  ['S', 2, 1, 'Ön ile arka arasındaki orta katmanı, ön yüze bakarak {how}'],
];
const QUARTERS = [1, -1, 2], EIGHTHS = [1, -1, 2, -2, 3, -3, 4];
const TURNS = {
  ...Object.fromEntries(FACES.map(([key, axis, side, text]) => [key,
    { axis, side, middle: false, dir: unit(axis, side), unit: Math.PI / 2, order: 4, steps: QUARTERS, text }])),
  ...Object.fromEntries(MIDDLES.map(([key, axis, side, text]) => [key,
    { axis, side, middle: true, dir: unit(axis, side), unit: Math.PI / 4, order: 8, steps: EIGHTHS, text }])),
};
export const KEYS = Object.keys(TURNS);

// ---------- the places ----------
const HOMES = [];
for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) if (x || y || z) HOMES.push([x, y, z]);
const isCorner = (home) => home.every((v) => v);
// The eighteen places between the corners. How a piece stands in one is a frame: the way out, and one
// of four ways across it. A stand is the place times four plus that way.
export const PLACES = HOMES.filter((h) => !isCorner(h));
export const CENTRE = PLACES.map((h) => h.filter((v) => v).length === 1);
const FRAMES = PLACES.flatMap((home) => {
  const long = Math.hypot(...home), out = home.map((v) => v / long);
  const ways = [unit(home.indexOf(0))];
  for (let q = 1; q < 4; q++) ways.push(cross(out, ways[q - 1]));
  return ways.map((way) => ({ out, way }));
});
const frameAt = new Map(FRAMES.map(({ out, way }, i) => [near(out) + '|' + near(way), i]));
const carried = (m, i) => frameAt.get(near(carry(m, FRAMES[i].out)) + '|' + near(carry(m, FRAMES[i].way)));
const matrixOf = ({ out, way }) => across([...out, ...way, ...cross(out, way)]);

// The 24 ways a cube can be held, the first as it is.
const ONE = [1, 0, 0, 0, 1, 0, 0, 0, 1];
const WAYS = [ONE];
for (const way of WAYS) for (let a = 0; a < 3; a++) {
  const next = times(spinAbout(unit(a), Math.PI / 2), way).map((v) => Math.round(v) || 0);
  if (!WAYS.some((w) => near(w) === near(next))) WAYS.push(next);
}
const wayAt = new Map(WAYS.map((m, i) => [near(m), i]));

// ---------- the pieces ----------
function facesOf(home) {
  const sides = [0, 1, 2].filter((a) => home[a]);
  const outer = sides.map((a) => ({ n: unit(a, home[a]), d: HALF, color: colorOf(a, home[a]) }));
  if (sides.length === 3) return cell([...outer, ...sides.map((a) => ({ n: unit(a, -home[a]), d: -CUT, color: null }))]);
  const across_ = [0, 1, 2].filter((a) => !home[a]).flatMap((a) => [1, -1].map((side) => ({ n: unit(a, side), d: CUT, color: null })));
  if (sides.length === 2) return cell([...outer, ...across_, ...sides.map((a) => ({ n: unit(a, -home[a]), d: -CUT, color: null }))]);
  // Under a centre a roof turned over, so that it fits between the faces when it stands on an edge.
  const roof = [0, 1, 2].filter((a) => !home[a]).flatMap((a) => [1, -1].map((side) => (
    { n: [0, 1, 2].map((i) => (home[i] ? -home[i] : i === a ? side : 0) * Math.SQRT1_2), d: -CUT, color: null })));
  return cell([...outer, ...across_, ...roof]);
}
const PIECES = HOMES.map((home) => {
  const place = PLACES.indexOf(home);
  return { home, place, corner: place < 0, faces: facesOf(home) };
});
const LOOKS = PIECES.map((p) => ({ home: p.home, faces: p.faces, colored: true })); // for the lessons (what a Twisty's pieces tell)
const FIXED = HOMES.findIndex((h) => h.every((v) => v === -1)); // the corner U, R and F leave alone

// How a piece stands is one number, nought at home: a corner's is the way it is held (of the 24), any
// other's its stand counted on from its own.
const standOf = (piece, r) => (piece.place * 4 + r) % 72;
const countOf = (piece, stand) => mod(stand - piece.place * 4, 72);
const moved = (turn, at) => (turn.middle ? at[turn.axis] === 0 : at[turn.axis] === turn.side);
const stepOf = (turn) => spinAbout(turn.dir, -turn.unit);
// Where one clockwise step of a turn takes each stand; and each way a corner can be held.
export const STANDS = Object.fromEntries(KEYS.map((key) => {
  const turn = TURNS[key], m = stepOf(turn);
  return [key, FRAMES.map((_f, i) => (moved(turn, PLACES[i >> 2]) ? carried(m, i) : i))];
}));
const cornerNext = Object.fromEntries(FACES.map(([key]) => {
  const turn = TURNS[key], m = stepOf(turn);
  return [key, PIECES.map((p) => (!p.corner ? null : WAYS.map((way, i) => (moved(turn, carry(way, p.home)) ? wayAt.get(near(times(m, way))) : i))))];
}));
const nextOf = (i, r, key) => {
  const piece = PIECES[i];
  if (piece.corner) return cornerNext[key] ? cornerNext[key][i][r] : r;
  return countOf(piece, STANDS[key][standOf(piece, r)]);
};
export const turned = (state, key, count = 1) => {
  let out = state;
  for (let k = 0; k < count; k++) out = out.map((r, i) => nextOf(i, r, key));
  return out;
};
const backStands = WAYS.map(() => null); // memo: where each stand comes to when that way of holding is undone

// The puzzle as it is with the corner down, left and at the back held in its place: { held, state }.
export function settled(state) {
  const way = state[FIXED], held = WAYS[way], back = across(held);
  const to = (backStands[way] ||= FRAMES.map((_f, i) => carried(back, i)));
  return { held, state: state.map((r, i) => (PIECES[i].corner ? wayAt.get(near(times(back, WAYS[r]))) : countOf(PIECES[i], to[standOf(PIECES[i], r)]))) };
}
export const CORNERS = PIECES.flatMap((p, i) => (p.corner ? [i] : []));
// Where each of the eighteen other pieces stands, by its own place.
export const standsOf = (state) => PIECES.flatMap((p, i) => (p.corner ? [] : [standOf(p, state[i])]));
// A move of the cube as it was settled, for the cube as it is held: { key, step }.
export function heldMove(held, key, step) {
  const dir = carry(held, TURNS[key].dir), axis = dir.findIndex((v) => Math.abs(v) > 0.5), side = Math.sign(dir[axis]);
  const other = KEYS.find((k) => TURNS[k].middle === TURNS[key].middle && TURNS[k].axis === axis && (TURNS[k].middle || TURNS[k].side === side));
  return { key: other, step: TURNS[other].side === side ? step : -step };
}
export function moveText(key, step) {
  const { order } = TURNS[key], k = mod(step, order), way = k > order / 2 ? k - order : k;
  return key + (Math.abs(way) > 1 ? Math.abs(way) : '') + (way < 0 ? "'" : '');
}
const isState = (list) => Array.isArray(list) && list.length === PIECES.length
  && list.every((r, i) => Number.isInteger(r) && r >= 0 && r < (PIECES[i].corner ? 24 : 72));
// Whether turns can bring this about: every place taken once, and the corners' twists even out. The
// rest is free: a middle layer changes the order of the eighteen without the corners, and an edge
// turned in its place is made good by a centre, on which it does not show.
export function canBe(list) {
  if (!isState(list)) return false;
  if (new Set(standsOf(list).map((s) => s >> 2)).size !== PLACES.length) return false;
  let twist = 0;
  const taken = new Set();
  for (const i of CORNERS) {
    const { home } = PIECES[i], way = WAYS[list[i]], at = carry(way, home);
    taken.add(at.join());
    // Where the white or yellow side went, counted round the corner it is at now.
    const axis = carry(way, unit(1)).findIndex((v) => v);
    twist += axis === 1 ? 0 : (axis === 2) === (at[0] * at[1] * at[2] > 0) ? 1 : 2;
  }
  return taken.size === CORNERS.length && twist % 3 === 0;
}

const fill = (text, vars = {}) => text.replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m);

export const MIXUP = { label: 'Mixup Cube', size: 3, turns: TURNS };

export class Mixup {
  constructor() {
    this.kind = 'mixup';
    this.twisty = true;
    this.mixup = true;
    this.alone = true; // a model and a solver of its own
    this.n = 0;
    this.def = MIXUP;
    this.built = { def: MIXUP, turns: TURNS, pieces: LOOKS };
    this.cubies = PIECES.map((p) => ({ home: p.home, faces: p.faces, stickers: [], r: 0, m: ONE }));
  }

  get hand() { return TURNS; }
  turnOf(key) { return TURNS[key]; }
  extraMoves() { return []; }

  reset() { return this.setState(this.cubies.map(() => 0)); }
  get state() { return this.cubies.map((c) => c.r); }
  setState(list) {
    if (!isState(list)) throw new Error('Bad state');
    this.cubies.forEach((c, i) => {
      const p = PIECES[i];
      c.r = list[i];
      c.m = p.corner ? WAYS[c.r] : c.r ? times(matrixOf(FRAMES[standOf(p, c.r)]), across(matrixOf(FRAMES[p.place * 4]))) : ONE;
    });
    return this;
  }
  facelets() { return this.state; }
  // The place a piece is at, as the home of the piece that belongs there.
  position(cubie) {
    const p = PIECES[this.cubies.indexOf(cubie)];
    return p.corner ? carry(WAYS[cubie.r], p.home) : PLACES[standOf(p, cubie.r) >> 2];
  }

  // A face by quarters (U, U', U2), a middle layer by eighths (M, M', M2, M2', M3, M3', M4).
  moveText(turn, step) { return moveText(turn, step); }
  parse(text) {
    const m = /^(?:([URFDLB])(2?)('?)|([MES])([2-4]?)('?))$/.exec(String(text).trim());
    if (!m) throw new Error('Bad move: ' + text);
    const turn = m[1] || m[4], step = Number(m[2] || m[5] || 1) * (m[3] || m[6] ? -1 : 1);
    return { turn, step, dir: TURNS[turn].dir, angle: -step * TURNS[turn].unit, text: m[0] };
  }

  allowed() { return true; }
  affected({ turn }) { return this.cubies.filter((c) => moved(TURNS[turn], this.position(c))); }
  applyParsed(move) { return this.setState(turned(this.state, move.turn, mod(move.step, TURNS[move.turn].order))); }
  apply(text) {
    for (const m of String(text).trim().split(/\s+/).filter(Boolean)) this.applyParsed(this.parse(m));
    return this;
  }

  // What already stands right for the corner down, left and at the back.
  standing() {
    const { state } = settled(this.state);
    const all = (test) => state.every((r, i) => test(PIECES[i], r));
    return {
      corners: all((p, r) => !p.corner || r === 0),
      centres: all((p, r) => p.corner || !CENTRE[p.place] || r < 4),
      places: all((p, r) => p.corner || r < 4),
      edges: all((p, r) => p.corner || CENTRE[p.place] || r === 0),
    };
  }
  isSolved() { const s = this.standing(); return s.corners && s.centres && s.edges; }

  handMoves() { return this.moves(); }
  mix(length) { return this.scramble(length); }
  // This order is kept for good: the numbers in a link are places in it (core/share.js).
  moves() { return KEYS.flatMap((key) => TURNS[key].steps.map((step) => moveText(key, step))); }

  scramble(length = 30) {
    for (let tries = 0; ; tries++) {
      const out = [];
      let last = -1;
      while (out.length < length) {
        const key = KEYS[Math.floor(Math.random() * KEYS.length)], { axis, steps } = TURNS[key];
        if (axis === last) continue; // turns about one axis undo each other
        last = axis;
        out.push(moveText(key, steps[Math.floor(Math.random() * steps.length)]));
      }
      if (tries >= 20 || !new Mixup().setState(this.state).apply(out.join(' ')).isSolved()) return out;
    }
  }

  describe(text, say = fill) {
    let move;
    try { move = this.parse(text); } catch { return String(text); }
    const { unit: one, middle } = TURNS[move.turn], d = Math.round(Math.abs(move.step) * one * 180 / Math.PI);
    const how = say(move.step < 0 ? 'saat yönünün tersine çevir ({d}°)' : 'saat yönünde çevir ({d}°)', { d });
    const { text: what } = TURNS[move.turn];
    const out = middle ? say(what, { how }) : say('{what}, {look} {how}', { what: say(what), look: say('o yüze bakarak'), how });
    return out.charAt(0).toUpperCase() + out.slice(1);
  }

  // The layers a piece is in, as turns a drag can make.
  grips(cubie) {
    const at = this.position(cubie);
    return KEYS.filter((key) => moved(TURNS[key], at)).map((key) => ({ turn: key, dir: TURNS[key].dir, unit: TURNS[key].unit }));
  }
  // The move that k steps of a grip, anticlockwise seen from its end, come to; null when it is none.
  gripMove(grip, k) { return mod(k, TURNS[grip.turn].order) ? this.parse(moveText(grip.turn, -k)) : null; }
}
