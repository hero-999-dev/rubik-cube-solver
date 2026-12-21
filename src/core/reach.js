// Whether turns can bring a puzzle into the state it stands in, so that a colour fixed by hand does
// not leave a puzzle no turn can solve. A plain cube is judged by its colours (core/validate.js), a
// mirror, void or super cube by where its pieces stand; a Square-1 by whether every piece still shows
// its top or bottom colour up or down (it has no other bounds: any order of its pieces can be
// reached); every other puzzle as follows.
//
// Every coloured side of a piece is marked by one point, a little out from the middle of its sticker, together with
// the place the piece stands in. A turn moves those points as it moves the pieces; all the turns
// together make a group of permutations of the points. A state can be reached when some element of
// that group sends every point of the solved puzzle where the state sends it. A piece turned in a way
// that shows no difference (a centre whose one sticker spins in place) moves no point, so it costs
// nothing here either. Pieces that look the same as each other are told apart all the same.
//
// The group is held as a stabiliser chain (random Schreier–Sims) whose base is the points of the
// solved puzzle, in order: a state is sifted through it level by level. The chain is built from random
// elements and stops after 60 sifts in a row change nothing; should it still be short of the whole
// group, a state that can be reached may be called out of reach, never the other way round.

import { TWISTY, Twisty } from './twisty.js';
import { SHAPES } from './shapes.js';
import { Cube } from './cube.js';
import { solidOf, CUBE_TURNS } from './unfold.js';
import { isValid, toFaceLetters, reachable as cubeReachable } from './validate.js';

const turn = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
const times = (a, b) => [0, 3, 6].flatMap((r) => [0, 1, 2].map((c) => a[r] * b[c] + a[r + 1] * b[c + 3] + a[r + 2] * b[c + 6]));
const keyOf = (v) => v.map((x) => (Math.round(x * 1000) / 1000 || 0).toFixed(3)).join(',');
const middleOf = (points) => [0, 1, 2].map((i) => points.reduce((s, p) => s + p[i], 0) / points.length);
// The point that stands for a sticker: a little out from its middle, so a slanted side (Axis cube) whose
// middle stays while it tips over counts as moved.
const markOf = (f) => middleOf(f.points).map((v, i) => v + 0.41 * f.normal[i]);

// The keys some numbers may be filed under. Two ways round to one point differ in their last digits,
// and a coordinate at the edge of a rounding step would then make two points of one (a Pyraminx
// Crystal has such points): the step beside is a key too. The first key is the number's own.
function keysOf(numbers) {
  let keys = [''];
  for (const x of numbers) {
    const s = x * 1000, r = Math.round(s), d = s - r;
    const steps = Math.abs(d) > 0.45 ? [r, r + Math.sign(d)] : [r];
    keys = keys.flatMap((k) => steps.map((step) => k + (step || 0) + ','));
  }
  return keys;
}
const lookUp = (map, numbers) => {
  for (const k of keysOf(numbers)) if (map.has(k)) return map.get(k);
  return undefined;
};

const memo = new Map();

// The checker of a puzzle of the kinds below, or null for one it cannot judge.
export function reachOf(cube) {
  if (cube.clock) return null;
  const name = cube.twisty ? cube.kind : SHAPES[cube.kind] ? cube.kind : null;
  if (!name) return null;
  if (cube.twisty && TWISTY[name].square2) return SQUARE2;
  if (cube.twisty && TWISTY[name].square1) return SQUARE1;
  if (cube.twisty && TWISTY[name].layers) return layersOf(name);
  if (cube.twisty && TWISTY[name].glued) return null; // a glued puzzle is not judged: most turns are blocked from solved
  if (!memo.has(name)) memo.set(name, TWISTY[name] && TWISTY[name].deep ? buildKinds(name) : build(name));
  return memo.get(name);
}

// Whether the puzzle as it stands can be reached by turns (true), cannot (false), or is not judged (null).
export function reachable(cube) {
  // Every setting of a clock's dials can be reached (its corners behind are the same gears).
  if (cube.clock) return true;
  if (!cube.twisty && !SHAPES[cube.kind]) {
    if (cube.kind === 'nxn') return isValid(cube.facelets(), cube.n);
    if (cube.n !== 3) return null;
    const f = toFaceLetters(cube.facelets('face'), 3);
    return !!f && cubeReachable(f, 3);
  }
  const r = reachOf(cube);
  return r ? r.test(cube) : null;
}

// A piece of a shape mod (a 3x3 inside) can stand turned in a way that shows no difference: a one-colour
// edge of a Fisher cube the other way up. reachable() rightly lets that pass, but the 3x3 inside cannot be
// solved from there, so a state put together by hand (paint, photos) is settled first: of the pieces whose
// turning cannot be seen, at most one corner, one edge and one centre are turned until turns can make the
// state, unseen turns and all. Returns whether the puzzle stands so now. Its colours never change; only
// the arrow the 3D draws on a one-coloured triangle (shapes.js, marks) can point another way.
// The 3x3 inside is the same for every shape, so all share one chain.
let whole = null;
const unseen = new Map();
export function settle(cube) {
  if (cube.twisty || cube.n !== 3 || !SHAPES[cube.kind]) return true;
  const name = cube.kind;
  if (!unseen.has(name)) {
    const solid = solidOf(cube), kinds = new Map(); // stickers inside (1 to 3) → [piece, its unseen turns]
    cube.cubies.forEach((c, i) => {
      const seen = [c.home, ...solid.faces(c).filter((f) => f.color).map((f) => markOf(f))];
      const turns = CUBE_TURNS.slice(1).filter((g) => seen.every((v) => turn(g, v).every((x, k) => Math.abs(x - v[k]) < 1e-4)));
      if (turns.length > (kinds.get(c.stickers.length) || [0, []])[1].length) kinds.set(c.stickers.length, [i, turns]);
    });
    unseen.set(name, [...kinds.values()]);
    whole ||= build(name, null, true);
  }
  const chain = whole, list = unseen.get(name);
  const from = list.map(([i]) => cube.cubies[i].m);
  const tryFrom = (k) => {
    if (k === list.length) return chain.test(cube);
    const c = cube.cubies[list[k][0]];
    if (tryFrom(k + 1)) return true;
    for (const g of list[k][1]) { c.m = times(from[k], g); if (tryFrom(k + 1)) return true; }
    c.m = from[k];
    return false;
  };
  return !!chain && tryFrom(0);
}

// A puzzle of a few rigid parts of layers (a Square-0, about eighty thousand states): its pieces
// leave their home places when the right half is turned over, so it is not judged place by place;
// every state turns reach is counted once, and a state can be reached when it, turned over as a
// whole some way, is one of them.
const layered = new Map();
function layersOf(name) {
  if (!layered.has(name)) {
    const { turns, mul, group } = new Twisty(name).built;
    const moves = Object.values(turns).flatMap((t) => t.steps.map((step) => ({ hit: t.hit, g: t.g[step] })));
    const start = new Twisty(name).state, seen = new Set([start.join()]);
    for (let list = [start]; list.length;) {
      const next = [];
      for (const s of list)
        for (const m of moves) {
          const to = s.map((r, i) => (m.hit[i][r] ? mul[m.g][r] : r));
          const key = to.join();
          if (!seen.has(key)) { seen.add(key); next.push(to); }
        }
      list = next;
    }
    layered.set(name, { points: seen.size, test: (cube) => group.some((_, g) => seen.has(cube.state.map((r) => mul[g][r]).join())) });
  }
  return layered.get(name);
}

const turnY = (m, v) => m[3] * v[0] + m[4] * v[1] + m[5] * v[2];
const SQUARE1 = {
  test: (cube) => cube.cubies.every((c) => c.faces.every((f) => !f.color || Math.abs(f.normal[1]) < 0.9 || Math.abs(turnY(c.m, f.normal)) > 0.9)),
};

// A Square-2: the left half of its middle never moves and the right half stands as at home or turned
// over by «/»; its 24 wedges are all as wide as each other, so turns bring them into any order
// (solver/square2.js brings every order home). What is left to ask: no two stand in one place.
let sq2 = null;
const SQUARE2 = {
  test: (cube) => {
    if (!sq2) {
      const p = new Twisty(cube.kind), { pieces } = p.built;
      const middle = pieces.map((q, i) => i).filter((i) => Math.abs(pieces[i].home[1]) < 0.2);
      const right = middle.find((i) => pieces[i].home[0] > 0), left = middle.find((i) => i !== right);
      sq2 = { left, right, over: p.apply('/').cubies[right].r };
    }
    const { left, right, over } = sq2;
    if (cube.cubies[left].r !== 0 || ![0, over].includes(cube.cubies[right].r)) return false;
    return new Set(cube.cubies.map((c, i) => (i === left || i === right ? '' : keyOf(cube.position(c))))).size === cube.cubies.length - 1;
  },
};

// A puzzle of many layers (a Gigaminx), judged kind by kind: its kinds of pieces are free of each
// other (each has three-cycles of its own, see solver/twisty.js), so the state can be reached when
// each kind's can. Pieces of one colour that look alike may stand in each other's places: that kind
// is always right.
function buildKinds(name) {
  const { pieces } = new Twisty(name).built;
  const kinds = new Map();
  pieces.forEach((q, i) => {
    if (!q.colored) return;
    const colours = q.faces.filter((f) => f.color).map((f) => f.color).sort().join('');
    const key = colours.length + ':' + Math.hypot(...q.home).toFixed(2);
    if (!kinds.has(key)) kinds.set(key, []);
    kinds.get(key).push([i, colours]);
  });
  const parts = [];
  for (const list of kinds.values()) {
    if (list[0][1].length === 1 && new Set(list.map(([, c]) => c)).size < list.length) continue;
    parts.push(build(name, new Set(list.map(([i]) => i))));
  }
  if (parts.some((part) => !part)) return null;
  return { points: parts.reduce((sum, part) => sum + part.points, 0), test: (cube) => parts.every((part) => part.test(cube)) };
}

// only: the pieces judged (all when not given). every: a turn of a piece that cannot be seen counts too
// (each piece is marked by a point that no turn leaves in place, not by its stickers).
const ANY = [0.31, 0.57, 0.83];
function build(name, only = null, every = false) {
  const fresh = () => (TWISTY[name] ? new Twisty(name) : new Cube(SHAPES[name].n, name));
  const model = fresh();
  const solid = solidOf(model);
  const homes = model.cubies.map((c) => c.home);
  const at = new Map(homes.map((h, i) => [keysOf(h)[0], i]));

  // The middle of every sticker, piece by piece, where the solved puzzle has it.
  const marks = model.cubies.map((c, i) => (every ? [ANY] : only && !only.has(i) ? [] : solid.faces(c).filter((f) => f.color).map((f) => markOf(f))));

  // Every turn (and turning the whole puzzle over) as the rotation it gives the piece in each place.
  const moveTexts = TWISTY[name]
    ? Object.entries(model.built.turns).map(([key, t]) => model.moveText(key, t.steps[0]))
    : ['U', 'R', 'F', 'D', 'L', 'B', ...(model.n === 3 ? ['M', 'E', 'S'] : []),
      // every inner layer of a bigger one, counted from the top, the right and the front
      ...Array.from({ length: model.n > 3 ? model.n - 2 : 0 }, (_, k) => [k + 2 + 'U', k + 2 + 'R', k + 2 + 'F']).flat(), 'x', 'y', 'z'];
  const motions = moveTexts.map((text) => fresh().apply(text).cubies.map((c) => c.m));
  if (TWISTY[name]) {
    const seen = new Set();
    for (const t of Object.values(model.built.turns)) {
      const g = model.built.group[t.g[t.steps[0]]];
      const k = g && g.join(',');
      if (!g || seen.has(k)) continue;
      seen.add(k);
      motions.push(homes.map(() => g));
    }
  }

  // The points: every place a sticker's mark can be brought to, found by turning from solved.
  const index = new Map(), points = [];
  const add = (pos, v) => {
    const p = lookUp(index, [...pos, ...v]);
    if (p !== undefined) return p;
    index.set(keysOf([...pos, ...v])[0], points.length);
    points.push({ pos, v });
    return points.length - 1;
  };
  const base = [];
  marks.forEach((list, i) => list.forEach((v) => base.push(add(homes[i], v))));
  for (let p = 0; p < points.length; p++) {
    const { pos, v } = points[p];
    const i = lookUp(at, pos);
    if (i === undefined) return null; // a piece left the places of the solved puzzle: not judged
    for (const motion of motions) add(turn(motion[i], pos), turn(motion[i], v));
  }
  const perms = motions.map((motion) => Int32Array.from(points, ({ pos, v }) => {
    const i = lookUp(at, pos);
    return lookUp(index, [...turn(motion[i], pos), ...turn(motion[i], v)]);
  }));
  const N = points.length;

  const chain = schreierSims(perms, base, N);
  return {
    points: N,
    test(cube) {
      // Where the state sends each point of the solved puzzle, then sifted.
      const image = [];
      for (let i = 0; i < cube.cubies.length; i++) {
        const c = cube.cubies[i];
        for (const v of marks[i]) {
          const p = lookUp(index, [...turn(c.m, homes[i]), ...turn(c.m, v)]);
          if (p === undefined) return false;
          image.push(p);
        }
      }
      return chain.has(image);
    },
  };
}

// A stabiliser chain with the given base. has(image): image[k] is where base[k] goes.
function schreierSims(gens, base, N) {
  const ident = () => { const p = new Int32Array(N); for (let i = 0; i < N; i++) p[i] = i; return p; };
  const compose = (a, b) => { const p = new Int32Array(N); for (let i = 0; i < N; i++) p[i] = a[b[i]]; return p; }; // a after b
  const invert = (a) => { const p = new Int32Array(N); for (let i = 0; i < N; i++) p[a[i]] = i; return p; };
  // levels[k]: { gens, orbit: Map point → [u, u⁻¹] with u(base[k]) = point }
  const levels = base.map(() => ({ gens: [], orbit: null }));
  const grow = (k) => {
    const L = levels[k], b = base[k], id = ident();
    L.orbit = new Map([[b, [id, id]]]);
    const queue = [b];
    for (let q = 0; q < queue.length; q++) {
      const p = queue[q], u = L.orbit.get(p)[0];
      for (const s of L.gens) {
        const t = s[p];
        if (L.orbit.has(t)) continue;
        const w = compose(s, u);
        L.orbit.set(t, [w, invert(w)]);
        queue.push(t);
      }
    }
  };
  levels.forEach((_, k) => grow(k));
  // Sifts a whole permutation: the level where it falls out and what is left of it, or null.
  const sift = (g) => {
    let h = g;
    for (let k = 0; k < levels.length; k++) {
      const hit = levels[k].orbit.get(h[base[k]]);
      if (!hit) return { k, h };
      h = compose(hit[1], h);
    }
    return null;
  };
  const addGen = (k, h) => {
    for (let j = 0; j <= k; j++) { levels[j].gens.push(h); grow(j); }
  };
  for (const g of gens) { const r = sift(g); if (r) addGen(r.k, r.h); }

  // Random elements by product replacement, from a fixed seed so the chain is the same every time.
  let seed = 12345;
  const rand = (n) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; };
  const pool = [];
  for (let i = 0; i < Math.max(10, gens.length); i++) pool.push(gens[i % gens.length]);
  let acc = ident();
  for (let i = 0; i < 50; i++) step();
  function step() {
    const i = rand(pool.length);
    let j = rand(pool.length - 1);
    if (j >= i) j++;
    pool[i] = rand(2) ? compose(pool[i], pool[j]) : compose(pool[j], pool[i]);
    acc = compose(acc, pool[i]);
    return acc;
  }
  for (let quiet = 0; quiet < 60; ) {
    const r = sift(step());
    if (r) { addGen(r.k, r.h); quiet = 0; } else quiet++;
  }

  return {
    has(image) {
      const r = image.slice();
      for (let k = 0; k < levels.length; k++) {
        const hit = levels[k].orbit.get(r[k]);
        if (!hit) return false;
        const back = hit[1];
        for (let j = k; j < r.length; j++) r[j] = back[r[j]];
      }
      return true;
    },
  };
}
