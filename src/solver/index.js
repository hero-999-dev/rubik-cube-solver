// One door for every solve request: picks the solver by size and by the way of solving asked for.

import { Cube, FACES, invertMove, mergeTurns } from '../core/cube.js';
import { toFaceLetters, reachable, isValid, piecesOf } from '../core/validate.js';
import { patternMoves, PATTERNS } from '../core/patterns.js';
import { reachable as turnsReach } from '../core/reach.js';
import { Twisty } from '../core/twisty.js';
import { init, solveTwo, solveThree } from './solve.js';
import { solveBig } from './big.js';
import { solveLayers } from './layers.js';
import { solveTwisty } from './twisty.js';

export { init };

const PARTIAL = { cross: 'cross', first: 'first', f2l: 'f2l', layers: 'all' };

// ---- centre pieces that show which way they are turned (shape puzzles, picture cubes) ----

const same = (a, b) => a.every((v, i) => v === b[i]);
// a · bᵀ for two rotation matrices kept as nine numbers, row by row.
function overTransposed(a, b) {
  const out = new Array(9);
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) out[i * 3 + j] = a[i * 3] * b[j * 3] + a[i * 3 + 1] * b[j * 3 + 1] + a[i * 3 + 2] * b[j * 3 + 2];
  return out;
}

// Quarter turns of each centre against the rest of the cube, by the place it sits at
// (+x, −x, +y, −y, +z, −z; counted about the positive axis). Null when corners and edges do not
// all stand the same way, that is when the cube is not solved apart from its centres.
function centreTwists(cube) {
  const frame = cube.cubies.find((c) => c.stickers.length === 3).m;
  const twists = [0, 0, 0, 0, 0, 0];
  for (const c of cube.cubies) {
    if (c.stickers.length > 1) {
      if (!same(c.m, frame)) return null;
      continue;
    }
    const at = cube.position(c);
    const a = at.findIndex((v) => v !== 0), b = (a + 1) % 3, d = (a + 2) % 3;
    const t = overTransposed(c.m, frame);
    twists[a * 2 + (at[a] > 0 ? 0 : 1)] = t[b * 3 + b] === 1 ? 0 : t[d * 3 + b] === 1 ? 1 : t[b * 3 + b] === -1 ? 2 : 3;
  }
  return twists;
}

// Sequences that turn centres in place and leave everything else alone are not listed here by hand:
// two families are tried on a model and the ones that do exactly that are kept. Then every mix of
// twists is reached from them, fewest sequences first.
//   P T P' T' with P = X Y X' (two middle layers) and T a face — one centre a quarter, another back;
//   (T a b T2 a' b') twice with a, b the faces beside T — one centre half a turn.
let twistTable = null;
function twistPaths() {
  if (twistTable) return twistTable;
  const key = (t) => t.reduce((sum, v) => sum * 4 + v, 0);
  const found = new Map();
  const consider = (moves) => {
    const cube = new Cube(3).apply(moves.join(' '));
    const t = centreTwists(cube);
    if (!t || !t.some(Boolean) || !same(cube.cubies[0].m, new Cube(3).cubies[0].m)) return;
    if (!found.has(key(t)) || found.get(key(t)).moves.length > moves.length) found.set(key(t), { t, moves });
  };
  const middles = ['M', "M'", 'E', "E'", 'S', "S'"];
  const quarters = FACES.flatMap((f) => [f, f + "'"]);
  for (const x of middles)
    for (const y of middles) {
      if (x[0] === y[0]) continue;
      for (const turn of quarters)
        consider([x, y, invertMove(x), turn, x, invertMove(y), invertMove(x), invertMove(turn)]);
    }
  for (const turn of FACES)
    for (const pair of [['R', 'L'], ['U', 'D'], ['F', 'B']]) {
      if (pair.includes(turn)) continue;
      for (const sa of ['', "'"])
        for (const sb of ['', "'"]) {
          const a = pair[0] + sa, b = pair[1] + sb;
          const half = [turn, a, b, turn + '2', invertMove(a), invertMove(b)];
          consider([...half, ...half]);
        }
    }
  const steps = [...found.values()];
  const from = new Map([[0, null]]);
  let layer = [[0, 0, 0, 0, 0, 0]];
  while (layer.length) {
    const next = [];
    for (const t of layer)
      for (const step of steps) {
        const n = t.map((v, i) => (v + step.t[i]) % 4);
        if (from.has(key(n))) continue;
        from.set(key(n), { back: t, step });
        next.push(n);
      }
    layer = next;
  }
  twistTable = { from, key };
  return twistTable;
}

// Moves that bring every centre round to match the rest. cube: solved apart from its centres.
function fixCentres(cube) {
  const twists = centreTwists(cube);
  if (!twists) return null;
  const { from, key } = twistPaths();
  let at = twists.map((v) => (4 - v) % 4);
  if (!from.has(key(at))) return null;
  const moves = [];
  for (let link = from.get(key(at)); link; link = from.get(key(at))) {
    moves.push(...link.step.moves);
    at = link.back;
  }
  return mergeTurns(moves);
}

// ---- a 4x4 whose centres each have their own place (a shape puzzle) ----
// The big solver puts the centres by colour only. What is left is a shuffle of centres alone, which
// 3-cycles finish: commutators [X, F Y F'] (X, Y inner slices, F a face) that move three centres and
// nothing else, set up by up to two turns, cover every 3-cycle of the 24 centres. With everything
// else in place the shuffle is always even, so 3-cycles always do it.
const BIG_FACES = ['U', 'D', 'R', 'L', 'F', 'B'];
let centreTable = null;
export function centreCycles() {
  if (centreTable) return centreTable;
  const ID = [1, 0, 0, 0, 1, 0, 0, 0, 1];
  const fresh = () => new Cube(4);
  const model = fresh();
  const centre = model.cubies.map((c, i) => (c.stickers.length === 1 ? i : -1)).filter((i) => i >= 0);
  const slotOf = new Map(centre.map((i, k) => [model.cubies[i].home.join(), k]));
  const permOf = (moves) => {
    const c = fresh().apply(moves.join(' '));
    return centre.map((i) => slotOf.get(c.position(c.cubies[i]).join()));
  };
  const turnsOf = (f) => [f, f + "'", f + '2'];
  const faces = BIG_FACES.flatMap(turnsOf), slices = BIG_FACES.flatMap((f) => turnsOf('2' + f));
  const all = [...faces, ...slices];
  const movePerm = new Map(all.map((m) => [m, permOf([m])]));
  const pathPerm = (moves) => moves.reduce((p, m) => p.map((v) => movePerm.get(m)[v]), centre.map((_, k) => k));
  const undo = (moves) => moves.slice().reverse().map(invertMove);
  const keyOf = (p) => {
    const moved = p.map((v, k) => (v !== k ? k : -1)).filter((k) => k >= 0);
    if (moved.length !== 3) return null;
    const a = Math.min(...moved);
    return a + ',' + p[a] + ',' + p[p[a]];
  };
  const cycles = new Map();
  const record = (p, moves) => {
    const key = keyOf(p);
    if (key && (!cycles.has(key) || cycles.get(key).length > moves.length)) cycles.set(key, moves);
  };
  const pures = [];
  for (const X of slices)
    for (const Y of slices)
      for (const F of faces) {
        const B = [F, Y, invertMove(F)];
        const moves = [X, ...B, invertMove(X), ...undo(B)];
        const c = fresh().apply(moves.join(' '));
        if (!c.cubies.every((q, i) => centre.includes(i) || same(q.m, ID))) continue;
        const p = pathPerm(moves);
        if (keyOf(p)) { pures.push({ moves, p }); record(p, moves); }
      }
  // A pure move set up by s: the centre in slot k goes to s⁻¹(p(s(k))).
  let setups = [[]];
  for (let depth = 1; depth <= 2; depth++) {
    setups = setups.flatMap((s) => all.filter((m) => !s.length || m.replace(/['2]$/, '') !== s[s.length - 1].replace(/['2]$/, '')).map((m) => [...s, m]));
    for (const s of setups) {
      const sp = pathPerm(s), back = [];
      sp.forEach((v, k) => { back[v] = k; });
      for (const { moves, p } of pures) record(centre.map((_, k) => back[p[sp[k]]]), [...s, ...moves, ...undo(s)]);
    }
  }
  centreTable = { centre, slotOf, cycles, keyOf };
  return centreTable;
}

// Moves that put every centre of a 4x4 in its own place. cube: solved apart from where its centres
// stand, possibly turned as a whole (the moves are then turned with it).
function placeCentres(cube) {
  const { centre, slotOf, cycles, keyOf } = centreCycles();
  const frame = cube.cubies.find((c) => c.stickers.length === 3).m;
  // A place as seen from the cube's own frame: frameᵀ·v.
  const own = (v) => [0, 1, 2].map((b) => frame[b] * v[0] + frame[3 + b] * v[1] + frame[6 + b] * v[2]);
  const where = centre.map((i) => slotOf.get(own(cube.position(cube.cubies[i])).join()));
  if (where.some((v) => v === undefined)) return null;
  const moves = [];
  for (let a = 0; a < where.length; a++) {
    if (where[a] === a) continue;
    // The centre of slot a stands at b: the cycle b → a → x → b brings it home.
    const b = where[a];
    let done = false;
    for (let x = a + 1; x < where.length && !done; x++) {
      if (x === b) continue;
      const p = centre.map((_, k) => k);
      p[b] = a; p[a] = x; p[x] = b;
      const found = cycles.get(keyOf(p));
      if (!found) continue;
      for (let j = 0; j < where.length; j++) where[j] = where[j] === b ? a : where[j] === a ? x : where[j] === x ? b : where[j];
      moves.push(...found);
      done = true;
    }
    if (!done) return null;
  }
  // The table is for a cube standing at home: each face letter becomes the face it now points to.
  const letterOf = new Map(BIG_FACES.map((f) => {
    const n = { U: [0, 1, 0], D: [0, -1, 0], R: [1, 0, 0], L: [-1, 0, 0], F: [0, 0, 1], B: [0, 0, -1] }[f];
    const w = [0, 1, 2].map((r) => frame[r * 3] * n[0] + frame[r * 3 + 1] * n[1] + frame[r * 3 + 2] * n[2]);
    return [f, BIG_FACES.find((g) => same({ U: [0, 1, 0], D: [0, -1, 0], R: [1, 0, 0], L: [-1, 0, 0], F: [0, 0, 1], B: [0, 0, -1] }[g], w))];
  }));
  return mergeTurns(moves.map((m) => m.replace(/[UDRLFB]/, (f) => letterOf.get(f))));
}

// Whether no turns bring a twisty puzzle to this state.
function beyondTurns(name, state) {
  const model = new Twisty(name);
  try { model.setState(state); } catch { return true; }
  return turnsReach(model) === false;
}

// { n, colors, cubies, method, pattern, twists } — or { twisty, state, check } for a puzzle of
// core/twisty.js (its name and one rotation index per piece), which is solved the short way only.
//   check: whether turns can solve it is looked at first ('unreachable' when they cannot)
//   colors: 6·n² facelets (sizes 2 and 3; sizes 4 and up when the cube was painted or read from
//   photos, so that its pieces have to be told from its colours); cubies: one rotation matrix per
//   cubie, in the order of new Cube(n).cubies (sizes 4 and up, and size 3 when twists is set)
//   method: 'short' (default), 'layers', or a part of it: 'cross', 'first', 'f2l' (3x3 only)
//   pattern: '' or a key of PATTERNS, made after the cube is solved
//   twists: the centres must end the right way round too (3x3), or each in its own place (4x4)
// Returns { ok, moves, stages: [{ label, count }] } or { ok: false, error }.
export function solveAny({ n, colors, cubies, method = 'short', pattern = '', twists = false, twisty, state, check = false }) {
  if (twisty) {
    if (method !== 'short' || pattern) return { ok: false, error: 'method' };
    return check && beyondTurns(twisty, state) ? { ok: false, error: 'unreachable' } : solveTwisty(twisty, state);
  }
  const extra = pattern ? patternMoves(pattern, n) : [];
  if (!extra) return { ok: false, error: 'pattern' };
  if (PARTIAL[method] && (n !== 3 || (pattern && method !== 'layers'))) return { ok: false, error: 'method' };
  let moves, stages;
  if (n >= 4) {
    if (!cubies && (!Array.isArray(colors) || colors.length !== 6 * n * n || !isValid(colors, n))) return { ok: false, error: 'unreachable' };
    const r = solveBig(n, cubies || piecesOf(colors, n).ms);
    if (!r.ok) return r;
    ({ moves, stages } = r);
    if (twists) {
      if (n !== 4 || !cubies) return { ok: false, error: 'size' };
      const model = new Cube(4);
      model.cubies.forEach((c, i) => { c.m = cubies[i].slice(); });
      model.apply(moves.join(' '));
      const fix = placeCentres(model);
      if (!fix) return { ok: false, error: 'check' };
      if (fix.length) {
        moves = [...moves, ...fix];
        stages = [...stages, { label: 'Merkezlerin yeri', count: fix.length }];
      }
    }
  } else {
    if (n !== 2 && n !== 3) return { ok: false, error: 'size' };
    const letters = toFaceLetters(colors, n);
    if (!letters || !reachable(letters, n)) return { ok: false, error: 'unreachable' };
    const text = letters.join('');
    if (PARTIAL[method]) {
      const r = solveLayers(text, PARTIAL[method]);
      ({ moves, stages } = r);
      if (!r.done) {
        if (method !== 'layers') return { ok: false, error: 'search' };
        // A stage found no way with its own sequences: the rest goes the short way.
        const rest = solveThree(r.state);
        moves = [...moves, ...rest];
        stages = [...stages, { label: 'Kalanı (en kısa yol)', count: rest.length }];
      }
    } else {
      moves = n === 2 ? solveTwo(text) : solveThree(text);
      if (!moves) return { ok: false, error: 'unreachable' };
      stages = moves.length ? [{ label: 'En kısa yol', count: moves.length }] : [];
    }
    if (twists && n === 3 && (method === 'short' || method === 'layers')) {
      const model = new Cube(3);
      if (!Array.isArray(cubies) || cubies.length !== model.cubies.length) return { ok: false, error: 'state' };
      model.cubies.forEach((c, i) => { c.m = cubies[i].slice(); });
      model.apply(moves.join(' '));
      const fix = fixCentres(model);
      if (!fix) return { ok: false, error: 'check' };
      if (fix.length) {
        moves = [...moves, ...fix];
        stages = [...stages, { label: 'Merkezlerin yönü', count: fix.length }];
      }
    }
  }
  if (extra.length) {
    moves = [...moves, ...extra];
    stages = [...stages, { label: 'Desen: ' + PATTERNS[pattern].label, count: extra.length }];
  }
  return { ok: true, moves, stages };
}
