// Gear Cube: a 3x3 whose twelve edges are gears. A face turns by half turns only; the layer next to it
// follows by a quarter turn the same way, the face across stays, and the four gears of that middle
// layer, rolling between the two, each spin a sixth of a turn. So a face comes back after twelve steps.
//
// 41,472 positions, none more than six moves from solved (counted through with this model).
//
// Made like a Twisty (the same methods), with a model of its own: the app's buttons, undo, links and
// lessons turn it, view3d.js draws its pieces from their faces, and renderer/gear3d.js moves them.
import { cell } from './shapes.js';

const HALF = 1.5, STEPS = [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6], ORDER = 12, SIXTH = Math.PI / 3;
const mod = (v, n) => ((v % n) + n) % n;
const times = (a, b) => [0, 1, 2].flatMap((r) => [0, 1, 2].map((k) => a[r * 3] * b[k] + a[r * 3 + 1] * b[3 + k] + a[r * 3 + 2] * b[6 + k]));
const carry = (m, v) => [0, 1, 2].map((r) => m[r * 3] * v[0] + m[r * 3 + 1] * v[1] + m[r * 3 + 2] * v[2]);
const across = (m) => [0, 1, 2].flatMap((r) => [0, 1, 2].map((k) => m[k * 3 + r])); // a rotation turned back
const add = (a, b) => a.map((v, i) => v + b[i]);
const scale = (a, k) => a.map((v) => v * k);
const keyOf = (m) => m.map((v) => Math.round(v) || 0).join();
// Anticlockwise by the angle about a unit vector, seen from its end.
function spinAbout([x, y, z], angle) {
  const c = Math.cos(angle), s = Math.sin(angle), k = 1 - c;
  return [c + x * x * k, x * y * k - z * s, x * z * k + y * s, y * x * k + z * s, c + y * y * k, y * z * k - x * s, z * x * k - y * s, z * y * k + x * s, c + z * z * k];
}

// The 24 ways a cube can be held, the first as it is; QUARTER: anticlockwise about x, y and z.
const ONE = [1, 0, 0, 0, 1, 0, 0, 0, 1];
const QUARTER = [[1, 0, 0, 0, 0, -1, 0, 1, 0], [0, 0, 1, 0, 1, 0, -1, 0, 0], [0, -1, 0, 1, 0, 0, 0, 0, 1]];
const WAYS = [ONE];
for (const way of WAYS) for (const q of QUARTER) {
  const next = times(q, way);
  if (!WAYS.some((w) => keyOf(w) === keyOf(next))) WAYS.push(next);
}
const wayAt = new Map(WAYS.map((m, i) => [keyOf(m), i]));

const FACES = [
  ['U', 1, 1, 'Üst katmanı', 'W'], ['R', 0, 1, 'Sağ katmanı', 'R'], ['F', 2, 1, 'Ön katmanı', 'G'],
  ['D', 1, -1, 'Alt katmanı', 'Y'], ['L', 0, -1, 'Sol katmanı', 'O'], ['B', 2, -1, 'Arka katmanı', 'B'],
];
const unit = (axis, side = 1) => [0, 1, 2].map((i) => (i === axis ? side : 0));
const colorOf = (axis, side) => FACES.find((f) => f[1] === axis && f[2] === side)[4];
const TURNS = Object.fromEntries(FACES.map(([key, axis, side, text]) => [key, {
  axis, side, dir: unit(axis, side), unit: (2 * Math.PI) / ORDER, order: ORDER, steps: STEPS, text,
}]));

// ---------- the pieces ----------
const REACH = 0.7, VALLEY = 0.47, DEEP = 1.02; // a gear's teeth and the notches between them, and how far in it goes
const EDGE = 0.72, MIDDLE = 0.5; // where the corners begin and the centres end: clear of the teeth

// A gear: twelve points round the axis that goes out through the middle of the edge, under the two
// sides of the cube, which meet over it: half the teeth have one side's colour, half the other's.
function gearFaces(home) {
  const sides = [0, 1, 2].filter((a) => home[a]).map((a) => unit(a, home[a]));
  const out = scale(add(sides[0], sides[1]), Math.SQRT1_2), along = unit(home.indexOf(0));
  const ridge = scale(out, HALF * Math.SQRT2);
  const faces = [];
  for (const [i, n] of sides.entries()) {
    const in_ = scale(add(n, scale(sides[1 - i], -1)), -Math.SQRT1_2); // away from this side's own face…
    const down = scale(in_, -1); // …so this way the side falls from the ridge
    // A place on this side: t along the ridge, s off it.
    const at = (t, s) => add(add(ridge, scale(along, t)), add(scale(down, s), scale(out, -s)));
    const hand = carryCross(along, down).reduce((sum, v, k) => sum + v * n[k], 0) > 0 ? 1 : -1;
    const rim = [];
    for (let k = 0; k <= 6; k++) {
      // Notches on the ridge, teeth at 30°, 90° and 150° from it.
      const r = [0, 2, 4, 6].includes(k) ? VALLEY : REACH, angle = (k * Math.PI) / 6;
      if (r === REACH) for (const turn of [-0.17, 0.17]) rim.push([r * Math.cos(angle + turn), r * Math.sin(angle + turn)]);
      else rim.push([r * Math.cos(angle), r * Math.sin(angle)]);
    }
    if (hand < 0) rim.reverse();
    const points = [[0, 0], ...rim].map(([t, s]) => at(t, s));
    // The sticker: the same outline drawn in, off the ridge.
    const sticker = [[0, 0], ...rim].map(([t, s]) => at(t * 0.88, s * 0.88 + 0.035));
    faces.push({ normal: n, color: colorOf(n.findIndex((v) => v), n.find((v) => v)), points, sticker });
    // The teeth's walls, straight in along the axis.
    const low = (p) => add(p, scale(out, DEEP - p.reduce((sum, v, k) => sum + v * out[k], 0)));
    for (let k = 1; k < points.length - 1; k++) {
      const a = points[k], b = points[k + 1], wall = carryCross(add(low(a), scale(a, -1)), add(b, scale(a, -1))), len = Math.hypot(...wall);
      faces.push({ normal: scale(wall, 1 / len), color: null, points: [a, low(a), low(b), b] });
    }
    faces.push({ normal: scale(out, -1), color: null, points: points.map(low).reverse() });
  }
  return faces;
}
function carryCross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }

function facesOf(home) {
  const many = home.filter((v) => v).length;
  if (many === 2) return gearFaces(home);
  const planes = [0, 1, 2].flatMap((a) => (home[a] ? [
    { n: unit(a, home[a]), d: HALF, color: colorOf(a, home[a]) },
    { n: unit(a, -home[a]), d: many === 3 ? -EDGE : 0, color: null },
  ] : [{ n: unit(a), d: MIDDLE, color: null }, { n: unit(a, -1), d: MIDDLE, color: null }]));
  const faces = cell(planes);
  if (many === 3) return faces;
  // Under a centre a dark plate, wider than it, so that nobody looks through between the pieces.
  const a = home.findIndex((v) => v);
  return [...faces, ...cell([0, 1, 2].flatMap((i) => (i === a
    ? [{ n: unit(a, home[a]), d: 0.7, color: null }, { n: unit(a, -home[a]), d: 0, color: null }]
    : [{ n: unit(i), d: 0.7, color: null }, { n: unit(i, -1), d: 0.7, color: null }])))];
}

const HOMES = [];
for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) if (x || y || z) HOMES.push([x, y, z]);
const PIECES = HOMES.map((home) => {
  const size = home.filter((v) => v).length;
  return { home, size, faces: facesOf(home), out: scale(home, 1 / Math.hypot(...home)), along: size === 2 ? unit(home.indexOf(0)) : null };
});
const FIXED = HOMES.findIndex((h) => h.every((v) => v === -1)); // the corner U, R and F leave alone

// How a piece stands is one number: the way it is held (of the 24) times six, and a gear's spin in
// sixths, anticlockwise seen from outside.
const wayOf = (r) => WAYS[Math.floor(r / 6)];
// A half turn about its own axis takes a gear to the other way its place allows: three sixths.
const spinOf = (piece, r) => mod((r % 6) + (carry(wayOf(r), piece.along).some((v) => v < -0.5) ? 3 : 0), 6);
// What can be told of it from outside: a centre's own turning cannot.
function lookOf(piece, r) {
  if (piece.size === 3) return Math.floor(r / 6);
  const [x, y, z] = carry(wayOf(r), piece.home), place = (x + 1) * 9 + (y + 1) * 3 + z + 1;
  return piece.size === 1 ? place : place * 6 + spinOf(piece, r);
}
// Where one clockwise step of a face takes a piece.
function stepped(piece, r, turn) {
  const at = carry(wayOf(r), piece.home)[turn.axis];
  if (at === -turn.side) return r;
  let q = QUARTER[turn.axis];
  if (turn.side > 0) q = across(q);
  if (at === turn.side) q = times(q, q);
  // The gears between the turning face and the still one roll, always the same way seen from outside.
  const spin = at === 0 && piece.size === 2 ? 1 : 0;
  return wayAt.get(keyOf(times(q, wayOf(r)))) * 6 + ((r % 6) + spin) % 6;
}
const next = new Map(); // memo: every piece in every way under every turn
function nextOf(i, r, key) {
  let table = next.get(key + i);
  if (!table) next.set(key + i, table = []);
  return (table[r] ??= stepped(PIECES[i], r, TURNS[key]));
}
// A state after so many clockwise steps of a face.
export const turned = (state, key, count = 1) => {
  let out = state;
  for (let k = 0; k < count; k++) out = out.map((r, i) => nextOf(i, r, key));
  return out;
};

const fill = (text, vars = {}) => text.replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m);

export const GEAR = {
  label: 'Gear Cube', size: 3, look: 'o yüze bakarak', turns: TURNS,
};

export class Gear {
  constructor() {
    this.kind = 'gear';
    this.twisty = true;
    this.gear = true;
    this.alone = true; // a model and a solver of its own
    this.n = 0;
    this.def = GEAR;
    this.built = { def: GEAR, turns: TURNS };
    this.cubies = PIECES.map((p) => ({ home: p.home, faces: p.faces, stickers: [], r: 0, m: ONE }));
  }

  get hand() { return TURNS; }
  turnOf(key) { return TURNS[key]; }
  extraMoves() { return []; }

  reset() { return this.setState(this.cubies.map(() => 0)); }
  get state() { return this.cubies.map((c) => c.r); }
  setState(list) {
    if (!Array.isArray(list) || list.length !== PIECES.length
      || list.some((r, i) => !Number.isInteger(r) || r < 0 || r >= WAYS.length * 6 || (PIECES[i].size !== 2 && r % 6))) throw new Error('Bad state');
    this.cubies.forEach((c, i) => {
      c.r = list[i];
      const spin = c.r % 6;
      c.m = spin ? times(wayOf(c.r), spinAbout(PIECES[i].out, spin * SIXTH)) : wayOf(c.r);
    });
    return this;
  }
  facelets() { return this.state; }
  position(cubie) { return carry(wayOf(cubie.r), cubie.home); }

  // One step is a half turn of the face, and the number counts the steps: U, U', U2 … U6.
  moveText(turn, step) {
    const k = mod(step, ORDER), way = k > ORDER / 2 ? k - ORDER : k;
    return turn + (Math.abs(way) > 1 ? Math.abs(way) : '') + (way < 0 ? "'" : '');
  }
  parse(text) {
    const m = /^([URFDLB])([2-6]?)('?)$/.exec(String(text).trim());
    if (!m) throw new Error('Bad move: ' + text);
    const step = Number(m[2] || 1) * (m[3] ? -1 : 1);
    return { turn: m[1], step, text: m[0] };
  }

  allowed() { return true; }
  // Every piece a turn carries: the face and the layer behind it.
  affected({ turn }) {
    const { axis, side } = TURNS[turn];
    return this.cubies.filter((c) => this.position(c)[axis] !== -side);
  }
  applyParsed(move) { return this.setState(turned(this.state, move.turn, mod(move.step, ORDER))); }
  apply(text) {
    for (const m of String(text).trim().split(/\s+/).filter(Boolean)) this.applyParsed(this.parse(m));
    return this;
  }

  // The puzzle as it is with the corner down, left and at the back held in its place, and how it is held.
  settled() {
    const held = wayOf(this.cubies[FIXED].r), back = across(held);
    return { held, state: this.state.map((r) => wayAt.get(keyOf(times(back, wayOf(r)))) * 6 + (r % 6)) };
  }
  // What already stands right for that corner: the corners, and the places of centres and gears.
  standing() {
    const { state } = this.settled();
    const all = (test) => state.every((r, i) => test(PIECES[i], r));
    return {
      corners: all((q, r) => q.size !== 3 || r === 0),
      places: all((q, r) => q.size === 3 || carry(wayOf(r), q.home).every((v, k) => v === q.home[k])),
    };
  }
  isSolved() { return looks(this.settled().state) === SOLVED; }

  handMoves() { return this.moves(); }
  mix() { return this.scramble(); }
  // This order is kept for good: the numbers in a link are places in it (core/share.js).
  moves() { return FACES.flatMap(([key]) => STEPS.map((step) => this.moveText(key, step))); }

  scramble(length = 10) {
    for (let tries = 0; ; tries++) {
      const out = [];
      let last = -1;
      while (out.length < length) {
        // Not one axis twice running: D does what U does, only with the puzzle held differently.
        const [key, axis] = FACES[Math.floor(Math.random() * FACES.length)];
        if (axis === last) continue;
        last = axis;
        out.push(this.moveText(key, STEPS[Math.floor(Math.random() * STEPS.length)]));
      }
      if (tries >= 20 || !new Gear().setState(this.state).apply(out.join(' ')).isSolved()) return out;
    }
  }

  describe(text, say = fill) {
    let move;
    try { move = this.parse(text); } catch { return String(text); }
    const how = say(move.step < 0 ? 'saat yönünün tersine çevir ({d}°)' : 'saat yönünde çevir ({d}°)', { d: Math.abs(move.step) * 180 });
    const out = say('{what}, {look} {how}', { what: say(TURNS[move.turn].text), look: say(GEAR.look), how });
    return out.charAt(0).toUpperCase() + out.slice(1);
  }

  // The faces a piece is on, as turns a drag can make: by half turns.
  grips(cubie) {
    const at = this.position(cubie);
    return FACES.filter(([, axis, side]) => at[axis] === side).map(([key]) => ({ turn: key, dir: TURNS[key].dir, unit: Math.PI }));
  }
  // The move that k half turns of a grip, anticlockwise seen from outside, come to; null when it is none.
  gripMove(grip, k) { return mod(k, ORDER) ? this.parse(this.moveText(grip.turn, -k)) : null; }

  // The shortest way back, found from both ends: all that is up to three moves from solved, and from
  // here up to three moves toward it.
  solve() {
    const { held, state } = this.settled(), known = nearSolved(), seen = new Set([looks(state)]);
    let level = [{ state, moves: [] }];
    for (let depth = 0; ; depth++) {
      let best = null;
      for (const at of level) {
        const rest = known.get(looks(at.state));
        if (rest && (!best || at.moves.length + rest.length < best.length)) best = [...at.moves, ...rest];
      }
      if (best) return { ok: true, stages: [], moves: best.map(([key, step]) => this.moveText(faceAt(carry(held, TURNS[key].dir)), step)) };
      if (depth === 3) return { ok: false, error: 'unreachable' };
      level = onward(level, seen);
    }
  }
}

const lookAt = PIECES.map(() => []); // memo
const looks = (state) => {
  let out = '';
  for (let i = 0; i < state.length; i++) out += String.fromCharCode(lookAt[i][state[i]] ??= lookOf(PIECES[i], state[i]));
  return out;
};
const SOLVED = looks(PIECES.map(() => 0));
const faceAt = (dir) => FACES.find(([, axis, side]) => dir[axis] === side)[0];
// Every place one move of U, R or F further on that was not seen yet, with the moves that led there.
function onward(level, seen) {
  const out = [];
  for (const at of level) for (const key of 'URF') {
    if (at.moves.length && at.moves.at(-1)[0] === key) continue;
    let state = at.state;
    for (let k = 1; k < ORDER; k++) {
      state = turned(state, key);
      const look = looks(state);
      if (seen.has(look)) continue;
      seen.add(look);
      out.push({ state, moves: [...at.moves, [key, k]] });
    }
  }
  return out;
}
let near = null;
// How each place up to three moves from solved is solved.
function nearSolved() {
  if (near) return near;
  near = new Map([[SOLVED, []]]);
  const seen = new Set([SOLVED]);
  let level = [{ state: PIECES.map(() => 0), moves: [] }];
  for (let depth = 0; depth < 3; depth++) {
    level = onward(level, seen);
    for (const at of level) near.set(looks(at.state), at.moves.slice().reverse().map(([key, k]) => [key, -k]));
  }
  return near;
}
