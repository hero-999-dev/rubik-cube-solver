// Whether turns can bring a puzzle into the state it stands in, so that a colour fixed by hand does
// not leave a puzzle no turn can solve. A plain cube is judged by its colours (core/validate.js), a
// mirror, void or super cube by where its pieces stand; a Square-1 by whether every piece still shows
// its top or bottom colour up or down and its middle is as «/» leaves it (it has no other bounds: any
// order of its pieces can be reached); every other puzzle as follows.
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

import { canBe } from './mixup.js';
import { TWISTY, Twisty, halvesOf } from './twisty.js';
import { SHAPES } from './shapes.js';
import { Cube } from './cube.js';
import { solidOf, asks, CUBE_TURNS } from './unfold.js';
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
  if (cube.alone) return null;
  const name = cube.twisty ? cube.kind : SHAPES[cube.kind] ? cube.kind : null;
  if (!name) return null;
  if (cube.twisty && TWISTY[name].square2) return SQUARE2;
  if (cube.twisty && TWISTY[name].rounds) return SQUARE4;
  if (cube.twisty && TWISTY[name].square1) return SQUARE1;
  if (cube.twisty && TWISTY[name].layers) return layersOf(name);
  if (cube.twisty && TWISTY[name].glued) return null; // a glued puzzle is not judged: most turns are blocked from solved
  if (cube.twisty && TWISTY[name].metal) return null; // nor a mirror one: its pieces are of different sizes and cannot be painted or read
  if (!memo.has(name)) memo.set(name, TWISTY[name] && TWISTY[name].deep ? buildKinds(name) : build(name));
  return memo.get(name);
}

// Whether the puzzle as it stands can be reached by turns (true), cannot (false), or is not judged (null).
export function reachable(cube) {
  // Every setting of a clock's dials can be reached (its corners behind are the same gears).
  if (cube.clock) return true;
  if (cube.gear) return cube.solve().ok;
  if (cube.mixup) return canBe(cube.state);
  if (cube.bent) return null; // out of shape
  if (!cube.twisty && !SHAPES[cube.kind]) {
    if (cube.kind === 'nxn') return isValid(cube.facelets(), cube.n);
    if (cube.n !== 3) return null;
    const f = toFaceLetters(cube.facelets('face'), 3);
    return !!f && cubeReachable(f, 3);
  }
  const r = reachOf(cube);
  return r ? r.test(cube) : null;
}

// Brings the puzzle, which turns can reach as it stands, into the nearest state turns can also reach
// that shows every colour asked for: pins, a list of { slot, dir, color } (as the stickers of netOf).
// Nearest: the fewest pieces moved, as far as the search gets. Returns true when it was found, false when
// there is no such state, and null when that is not known: the time (ms) ran out, or the puzzle is not
// one that can be searched so.
export function reachWith(cube, pins, ms = PATIENCE) {
  const r = reachOf(cube), began = performance.now();
  if (!r || r.near === undefined) return null;
  if (r.near && r.near(cube, pins, began + ms / 3)) return true;
  // Too many pieces to move for that search, or pieces that look alike and are not told apart in it. A chain whose first places are the painted ones needs none:
  // once those are filled right, every place after them can be filled some way. (Making one for a
  // puzzle of the Megaminx's size takes seconds.)
  if (cube.cubies.length * (cube.twisty ? cube.built.group : CUBE_TURNS).length > 2500) return null;
  // The places fewest pieces can fill come first, so that a wrong way is seen early.
  const first = new Map(pins.map((p) => [keyOf(p.slot), 0])), right = askAll(cube, pins);
  for (const c of cube.cubies) for (const g of cube.twisty ? cube.built.group : CUBE_TURNS) {
    const pos = turn(g, c.home), key = keyOf(pos);
    if (first.has(key) && right(c, g, pos)) first.set(key, first.get(key) + 1);
  }
  const homes = cube.cubies.map((c) => first.get(keyOf(c.home)) ?? Infinity);
  const order = homes.map((_, i) => i).sort((a, b) => (homes[a] === homes[b] ? a - b : homes[a] - homes[b]));
  const chain = build(cube.kind, null, true, [], order, began + ms);
  return chain ? chain.fill(cube, pins, order, began + ms) : null;
}

// Whether a piece turned by g to the place pos shows there what the pins ask.
const askAll = (cube, pins) => {
  const list = pins.map((pin) => ({ slot: pin.slot, asked: asks(cube, pin) }));
  return (c, g, pos) => list.every(({ slot, asked }) => !pos.every((x, i) => Math.abs(x - slot[i]) < 1e-4) || asked(c, g));
};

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

// Whether the middle of a Square-1 or a Square-2 stands as turns can bring it.
function middleGood(cube) {
  const { left, right, over } = halvesOf(cube.kind);
  return cube.cubies[left].r === 0 && [0, over].includes(cube.cubies[right].r);
}

const turnY = (m, v) => m[3] * v[0] + m[4] * v[1] + m[5] * v[2];
const SQUARE1 = {
  test: (cube) => middleGood(cube) && cube.cubies.every((c) => c.faces.every((f) => !f.color || Math.abs(f.normal[1]) < 0.9 || Math.abs(turnY(c.m, f.normal)) > 0.9)),
};

// A Super Square-1: two Square-1s that share «/», without a middle layer. A piece stands upright or upside
// down and stays in its pair of layers, the outer or the inner one; within a pair any order can be reached
// (solver/square4.js brings each home), whether the number of «/» made is even or odd.
const SQUARE4 = {
  test: (cube) => cube.cubies.every((c) => Math.abs(Math.abs(c.m[4]) - 1) < 1e-6 && Math.abs(Math.abs(cube.position(c)[1]) - Math.abs(c.home[1])) < 1e-6),
};

// A Square-2: its 24 wedges are all as wide as each other, so turns bring them into any order
// (solver/square2.js brings every order home). What is left to ask: no two stand in one place.
const SQUARE2 = {
  test: (cube) => {
    if (!middleGood(cube)) return false;
    const { left, right } = halvesOf(cube.kind);
    return new Set(cube.cubies.map((c, i) => (i === left || i === right ? '' : keyOf(cube.position(c))))).size === cube.cubies.length - 1;
  },
};

// A puzzle of many layers. Pieces of one colour that look alike may stand in each other's places, so
// of such a kind (a crowd) only the colours are judged, see build(). The kinds are judged together, for they can hang on each other: a
// Master Pyraminx's corner and the tip on it are turned by the same turns. Only a puzzle of many
// pieces (a Gigaminx, a Teraminx) is judged kind by kind, which is far quicker; there every setting of
// one kind goes with every setting of the others (counted: the settings of the kinds multiplied are
// the settings of all of them together).
const TOGETHER = 60; // pieces
function buildKinds(name) {
  const { pieces } = new Twisty(name).built;
  const kinds = [];
  pieces.forEach((q, i) => {
    if (!q.colored) return;
    const colours = q.faces.filter((f) => f.color).map((f) => f.color).sort().join('');
    const far = Math.hypot(...q.home);
    // The nearest two kinds of any puzzle here are 0.02 apart; the same kind differs by rounding alone.
    let kind = kinds.find((k) => k.sides === colours.length && Math.abs(k.far - far) < 0.01);
    if (!kind) kinds.push(kind = { sides: colours.length, far, list: [], colours: new Set() });
    kind.list.push(i);
    kind.colours.add(colours);
  });
  const alike = (k) => k.sides === 1 && k.colours.size < k.list.length;
  const told = kinds.filter((k) => !alike(k)).map((k) => k.list), crowds = kinds.filter(alike).map((k) => k.list);
  const parts = told.flat().length <= TOGETHER ? [build(name, new Set(told.flat()), false, crowds)]
    : [...told.map((list) => build(name, new Set(list))), ...crowds.map((list) => build(name, new Set(), false, [list]))];
  if (parts.some((part) => !part)) return null;
  return { points: parts.reduce((sum, part) => sum + part.points, 0), test: (cube) => parts.every((part) => part.test(cube)), near: null };
}

// only: the pieces judged (all when not given). every: a turn of a piece that cannot be seen counts too
// (each piece is marked by a point that no turn leaves in place, not by its stickers).
// crowds: kinds of one-coloured pieces that look alike. Their places fall into the smallest sets that
// hold whole colours and that every turn carries onto each other; within a set any order can be
// reached. With one set the kind is always right. With more (the long centres of a 3x4x4: a colour of
// the top never gets among those of the front) the sets are judged as if each were one piece.
const ANY = [0.31, 0.57, 0.83];
const NODES = 60000; // pieces tried in one search of reachWith, at most
const PATIENCE = 900; // ... and ms for all of it, as the window waits for the colour just painted
// order: the pieces' places in the order the chain is to take them (as they are numbered if not given);
// such a chain is made while someone waits, so null comes back when it is not ready by the time until.
function build(name, only = null, every = false, crowds = [], order = null, until = Infinity) {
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
  (order || homes.map((_, i) => i)).forEach((i) => marks[i].forEach((v) => base.push(add(homes[i], v))));
  const crowded = crowds.map((list) => list.map((i) => {
    const face = solid.faces(model.cubies[i]).find((f) => f.color), v = markOf(face);
    return { i, v, color: face.color, point: add(homes[i], v) };
  }));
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
  let N = points.length;

  // sets: [the pieces of a set, ...] of every crowd that has more than one; setOf: point → its set's number.
  const root = points.map((_, p) => p), setOf = new Map(), sets = [];
  const find = (p) => { while (root[p] !== p) p = root[p]; return p; };
  for (const list of crowded) {
    const own = points.map((_, p) => p).filter((p) => list.some((q) => q.point === p));
    for (const q of list) root[find(q.point)] = find(list.find((o) => o.color === q.color).point);
    // Two places of one set must be carried into one set by every turn.
    for (let more = true; more;) {
      more = false;
      for (const perm of perms) for (const p of own) {
        const a = find(perm[p]), b = find(perm[find(p)]);
        if (a !== b) { root[a] = b; more = true; }
      }
    }
    const roots = [...new Set(own.map(find))];
    if (roots.length < 2) continue;
    for (const p of own) setOf.set(p, sets.length + roots.indexOf(find(p)));
    for (const r of roots) sets.push(list.filter((q) => find(q.point) === r));
  }
  // Each set is one more point.
  if (sets.length) {
    perms.forEach((perm, k) => {
      const all = new Int32Array(N + sets.length);
      all.set(perm);
      sets.forEach((set, s) => { all[N + s] = N + setOf.get(perm[set[0].point]); });
      perms[k] = all;
    });
    sets.forEach((_, s) => base.push(N + s));
  }
  const plainN = N;
  N += sets.length;

  const chain = base.length ? schreierSims(perms, base, N, until) : { has: () => true };
  if (!chain) return null;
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
      for (const set of sets) {
        const to = new Set(set.map(({ i, v }) => {
          const { m } = cube.cubies[i];
          return setOf.get(lookUp(index, [...turn(m, homes[i]), ...turn(m, v)]));
        }));
        if (to.size > 1 || to.has(undefined)) return false;
        image.push(plainN + [...to][0]);
      }
      return chain.has(image);
    },
    // null for a puzzle judged by sets or in parts: one state's pieces cannot be read off those.
    near: sets.length || crowds.length || every || only ? null : nearState,
    fill: every ? fillPlaces : null,
  };

  // The pieces are given their places one by one, each only where the chain still allows it (so every
  // state met is one turns reach), the way it stands now first; with one piece moved at most, then two, ...
  function nearState(cube, pins, end) {
    const group = cube.twisty ? cube.built.group : CUBE_TURNS, right = askAll(cube, pins);
    const list = [];
    for (let i = 0; i < cube.cubies.length; i++) {
      if (!marks[i].length) continue;
      const imageOf = (g) => marks[i].map((v) => lookUp(index, [...turn(g, homes[i]), ...turn(g, v)]));
      const now = imageOf(cube.cubies[i].m).join(), seen = new Set(), ways = [];
      for (const g of [cube.cubies[i].m, ...group]) {
        const image = imageOf(g), key = image.join();
        if (seen.has(key) || image.includes(undefined)) continue;
        seen.add(key);
        if (right(cube.cubies[i], g, turn(g, homes[i]))) ways.push({ g, image, moved: key === now ? 0 : 1 });
      }
      if (!ways.length) return false;
      list.push({ i, ways });
    }
    const chosen = [];
    let left = 0;
    const go = (k, level, back, budget) => {
      if (k === list.length) return true;
      for (const w of list[k].ways) {
        if (w.moved > budget) continue;
        if (--left < 0 || (!(left % 64) && performance.now() > end)) return false;
        let b = back;
        for (let j = 0; j < w.image.length && b; j++) b = chain.sift(level + j, w.image[j], b);
        if (!b) continue;
        chosen[k] = w.g;
        if (go(k + 1, level + w.image.length, b, budget - w.moved)) return true;
      }
      return false;
    };
    for (const budget of [1, 2, 3, 4]) {
      if (performance.now() > end) return false;
      left = NODES;
      if (!go(0, 0, chain.start(), budget)) continue;
      if (cube.twisty) {
        const next = cube.state;
        list.forEach(({ i }, k) => { const r = group.indexOf(chosen[k]); if (r >= 0) next[i] = r; });
        cube.setState(next);
      } else list.forEach(({ i }, k) => { cube.cubies[i].m = chosen[k].slice(); });
      return true;
    }
    return false;
  }

  // Place by place in the chain's order: which piece fills it, turned which way; the one there now
  // first. (The chain then holds the way back: the element that takes the state to the solved puzzle.)
  // Returns true, false when no filling shows the pins, null when the search was cut short.
  function fillPlaces(cube, pins, places, end) {
    const group = cube.twisty ? cube.built.group : CUBE_TURNS, right = askAll(cube, pins);
    const back = (g) => [g[0], g[3], g[6], g[1], g[4], g[7], g[2], g[5], g[8]];
    const list = places.map((j) => {
      const ways = [];
      cube.cubies.forEach((c, i) => {
        for (const g of group) {
          const pos = turn(g, homes[i]);
          if (!pos.every((x, k) => Math.abs(x - homes[j][k]) < 1e-4)) continue;
          if (!right(c, g, pos)) continue;
          const here = turn(c.m, homes[i]).every((x, k) => Math.abs(x - homes[j][k]) < 1e-4);
          const point = lookUp(index, [...homes[i], ...turn(back(g), ANY)]);
          if (point !== undefined) ways.push({ i, g, point, first: here ? (c.m.every((x, k) => Math.abs(x - g[k]) < 1e-4) ? 2 : 1) : 0 });
        }
      });
      return ways.sort((a, b) => b.first - a.first);
    });
    const chosen = [];
    let left = 0, late = false;
    const go = (k, undone) => {
      if (k === list.length) return true;
      for (const w of list[k]) {
        if (late || --left < 0 || (!(left % 64) && performance.now() > end)) { late = true; return false; }
        const b = chain.sift(k, w.point, undone);
        if (!b) continue;
        chosen[k] = w;
        if (go(k + 1, b)) return true;
      }
      return false;
    };
    // A search that went a wrong way early seldom comes back from it: after NODES tries it begins again
    // with the ways in another order, for as long as there is time.
    let seed = 1;
    const any = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor(seed / 65536) % n; };
    for (;;) {
      left = NODES;
      late = false;
      if (go(0, chain.start())) break;
      if (!late) return false;
      if (performance.now() > end) return null;
      for (const ways of list) for (let i = ways.length - 1; i > 0; i--) { const j = any(i + 1); [ways[i], ways[j]] = [ways[j], ways[i]]; }
    }
    if (cube.twisty) {
      const next = cube.state;
      for (const w of chosen) next[w.i] = group.indexOf(w.g);
      cube.setState(next);
    } else for (const w of chosen) cube.cubies[w.i].m = w.g.slice();
    return true;
  }
}

// A stabiliser chain with the given base. has(image): image[k] is where base[k] goes. Null when it is
// not ready by the time until.
function schreierSims(gens, base, N, until = Infinity) {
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
      if (performance.now() > until) return;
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
  for (const g of gens) {
    if (performance.now() > until) return null;
    const r = sift(g);
    if (r) addGen(r.k, r.h);
  }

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
    if (performance.now() > until) return null;
    const r = sift(step());
    if (r) { addGen(r.k, r.h); quiet = 0; } else quiet++;
  }

  return {
    start: ident,
    // One point at a time: back undoes the points before level k; back with base[k] → point undone too,
    // or null when no element of the group goes on so.
    sift(k, point, back) {
      const hit = levels[k].orbit.get(back[point]);
      return hit ? compose(hit[1], back) : null;
    },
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
