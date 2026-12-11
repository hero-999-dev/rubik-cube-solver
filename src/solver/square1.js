// Square-1 solver, in two steps. Both are worked out from the puzzle's own geometry (core/twisty.js),
// so what is written here always means what is turned on screen.
//
// The puzzle is read as 24 places of 30° (top 0–11, bottom 12–23) and which piece fills each: an edge
// fills one place, a corner two. The middle layer only says whether its right half is turned over.
// 1. Shape: back to a cube. A table of all shapes (whatever way the layers are turned) says how many
//    «/» each is from a cube. Cube shape alone is not enough: half the ways to it leave the pieces in
//    an order the cube-shape moves cannot fix (the parity), so a short search over shape, that order
//    and the middle finds a way that ends right.
// 2. Pieces: in cube shape the moves are «(x,y) / (x',y')» that leave a cube again, and a last turn.
//    a) A table made once says how far the corners, which edges are up, their order and the middle are
//       from home; the step walks straight down it.
//    b) The edges are then put right by moves that leave everything else as it is (SWAPS).

import { Twisty, stepOf } from '../core/twisty.js';

const PLACES = 24;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const carry = (m, v) => [dot(m.slice(0, 3), v), dot(m.slice(3, 6), v), dot(m.slice(6, 9), v)];
const layerOf = (s) => (s < 12 ? 0 : 12);
const prev = (s) => layerOf(s) + ((s % 12) + 11) % 12;
const next = (s) => layerOf(s) + ((s % 12) + 1) % 12;

let prepared = null;

const SWAPS = [[0,1,14,24,10],[0,2,14,16,10],[0,4,0,24,0],[0,7,0,25,0],[1,1,14,24,9],[1,2,14,16,9],[1,4,0,24,3],[1,7,0,25,3],[2,1,14,24,8],[2,4,0,24,2],[3,1,14,24,11],[3,4,0,24,1],[8,1,14,24,6],[8,4,0,24,12],[9,1,14,24,5],[9,4,0,24,15],[10,1,14,24,4],[10,4,0,24,14],[11,1,14,24,7],[11,4,0,24,13],[0,1,12,12,13,2,2],[0,1,14,3,14,11,0],[0,1,14,7,0,17,10],[0,2,3,14,4,16,0],[0,2,5,0,5,16,10],[0,2,6,0,4,16,10],[0,2,14,3,14,10,0],[0,2,14,6,0,10,10],[0,4,0,3,14,11,10],[0,4,0,4,0,16,0],[0,7,0,1,14,3,10],[0,7,0,4,0,17,0],[0,7,1,14,10,25,10],[0,7,4,0,10,11,10],[0,7,11,1,7,11,14],[0,7,11,8,7,11,11],[0,9,1,14,1,27,5],[0,9,3,14,3,27,15],[0,9,4,0,1,9,5],[0,9,6,0,3,9,5],[0,11,1,14,6,25,10],[0,11,4,0,6,11,10],[0,12,1,2,12,10,2],[0,12,4,12,2,3,2],[0,14,1,14,4,0,8],[0,14,3,14,6,0,2],[0,14,4,0,4,18,2],[0,14,6,0,6,18,2],[1,1,12,12,13,2,1],[1,1,14,3,14,11,3],[1,1,14,7,0,17,9],[1,2,3,14,4,16,3],[1,2,6,0,4,16,9],[1,2,14,3,14,10,3],[1,2,14,6,0,10,9],[1,4,0,3,14,11,9],[1,4,0,4,0,16,3],[1,7,0,1,14,3,9],[1,7,0,4,0,17,3],[1,7,1,14,10,25,9],[1,7,4,0,10,11,9],[1,11,1,14,6,25,9],[1,11,4,0,6,11,9],[1,12,1,2,12,10,1],[1,12,4,12,2,3,1],[1,14,1,14,4,0,11],[1,14,3,14,6,0,1],[4,0,1,14,4,18,14],[4,0,3,14,6,18,4],[8,1,14,7,0,17,6],[9,1,14,7,0,17,5]];

// A point in the middle of each place, and the place a point is in.
const probe = (s) => {
  const a = ((s % 12) * 30 * Math.PI) / 180, y = s < 12 ? 0.6 : -0.6;
  return [0.6 * Math.sin(a), y, 0.6 * Math.cos(a)];
};
const placeOf = (p) => {
  const u = Math.round((Math.atan2(p[0], p[2]) * 180) / Math.PI / 30);
  return (p[1] > 0 ? 0 : 12) + ((u % 12) + 12) % 12;
};
const rank = (perm) => {
  let r = 0;
  for (let i = 0; i < perm.length; i++) {
    let smaller = 0;
    for (let j = i + 1; j < perm.length; j++) if (perm[j] < perm[i]) smaller++;
    r = r * (perm.length - i) + smaller;
  }
  return r;
};
const unrank = (r, n) => {
  const digits = new Array(n);
  for (let i = n - 1; i >= 0; i--) { digits[i] = r % (n - i); r = Math.floor(r / (n - i)); }
  const left = [...Array(n).keys()];
  return digits.map((d) => left.splice(d, 1)[0]);
};

function prepare() {
  if (prepared) return prepared;
  const model = new Twisty('square1');
  const { group, turns, pieces } = model.built;
  const cuts = model.def.cuts;

  // perm[s]: the place whose piece a turn brings to place s.
  const permOf = (key, step) => {
    const t = turns[key], cut = cuts[t.cut], m = group[t.g[step]];
    const perm = new Array(PLACES);
    for (let s = 0; s < PLACES; s++) {
      const p = probe(s);
      perm[t.side * (dot(cut.n, p) - cut.d) > 0 ? placeOf(carry(m, p)) : s] = s;
    }
    return perm;
  };
  const top = [], bottom = [];
  for (let k = 0; k < 12; k++) {
    top.push(k ? permOf('U', stepOf(k, 12)) : [...Array(PLACES).keys()]);
    bottom.push(k ? permOf('D', stepOf(k, 12)) : [...Array(PLACES).keys()]);
  }
  const slash = permOf('/', 1);
  // The places side by side that the cut of «/» runs between: never one piece if «/» is to be made.
  const slashCut = cuts[turns['/'].cut];
  const sideOf = (s) => dot(slashCut.n, probe(s)) - slashCut.d > 0;
  const across = [...Array(PLACES).keys()].filter((s) => sideOf(s) !== sideOf(prev(s)));

  // Which places each piece fills at home: the probe lies inside it.
  const inside = (piece, p) => piece.faces.every((f) => dot(f.normal, p) - dot(f.normal, f.points[0]) < 1e-6);
  const homes = pieces.map((piece) => [...Array(PLACES).keys()].filter((s) => inside(piece, probe(s))));
  const layered = pieces.map((p, i) => i).filter((i) => homes[i].length);
  const middle = pieces.findIndex((p, i) => !homes[i].length && turns['/'].hit[i][0]);

  // Shapes: bit s set when place s holds the same piece as the place before it (a corner's second
  // half). Turning a layer turns its 12 bits round; count them whatever way each layer is turned.
  const shift = (perm) => perm.findIndex((src) => src === 0) % 12; // where place 0's piece goes, as a turn
  const topStep = shift(top[1]), bottomStep = (bottom[1].findIndex((src) => src === 12) - 12 + 12) % 12;
  const turn12 = (bits, k) => ((bits << k) | (bits >>> (12 - k))) & 0xfff;
  const least = (bits) => { let best = bits; for (let k = 1; k < 12; k++) best = Math.min(best, turn12(bits, k)); return best; };
  const classOf = (shape) => least(shape & 0xfff) * 4096 + least(shape >>> 12);
  const turnShape = (shape, x, y) => turn12(shape & 0xfff, (x * topStep) % 12) | (turn12(shape >>> 12, (y * bottomStep) % 12) << 12);
  const linkFrom = slash.map((src, s) => (src === next(slash[prev(s)]) ? src : slash[prev(s)] === next(src) ? slash[prev(s)] : -1));
  const slashShape = (shape) => {
    let out = 0;
    for (let s = 0; s < PLACES; s++) if (linkFrom[s] >= 0 && shape & (1 << linkFrom[s])) out |= 1 << s;
    return out;
  };
  const canSlash = (shape) => across.every((s) => !(shape & (1 << s)));

  const solvedContent = new Array(PLACES);
  layered.forEach((i) => { for (const s of homes[i]) solvedContent[s] = i; });
  const shapeOf = (content) => content.reduce((bits, piece, s) => (piece === content[prev(s)] ? bits | (1 << s) : bits), 0);
  const cube = shapeOf(solvedContent);

  // How many «/» each kind of shape is from a cube. The table is walked from the cube outwards:
  // «/» undoes itself and turning the layers is free, so the steps go both ways.
  const far = new Map([[classOf(cube), 0]]);
  let front = [cube];
  for (let depth = 1; front.length; depth++) {
    const nextFront = [];
    for (const shape of front)
      for (let x = 0; x < 12; x++)
        for (let y = 0; y < 12; y++) {
          const turned = turnShape(shape, x, y);
          if (!canSlash(turned)) continue;
          const after = slashShape(turned), c = classOf(after);
          if (far.has(c)) continue;
          far.set(c, depth);
          nextFront.push(after);
        }
    front = nextFront;
  }

  // Cube shape, its places as at home: the corners' place pairs and the edges' places.
  const cornerPlaces = [], edgePlaces = [];
  for (const i of layered) (homes[i].length === 2 ? cornerPlaces : edgePlaces).push(homes[i]);
  const compose = (...perms) => perms.reduce((acc, p) => acc.map((src) => p[src]));
  // The moves of step 2: (x,y) / (x',y') from cube shape as at home to the same again.
  const macros = [];
  for (let x = 0; x < 12; x++)
    for (let y = 0; y < 12; y++) {
      const turned = turnShape(cube, x, y);
      if (!canSlash(turned)) continue;
      const after = slashShape(turned);
      let back = null;
      for (const bx of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6])
        for (const by of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6])
          if (!back && turnShape(after, (bx + 12) % 12, (by + 12) % 12) === cube) back = [bx, by];
      if (!back) continue;
      // content after = content before taken through: top x, bottom y, «/», top x', bottom y'
      const perm = compose(top[(back[0] + 12) % 12], bottom[(back[1] + 12) % 12], slash, top[x], bottom[y]);
      macros.push({ pre: [stepOf(x, 12), stepOf(y, 12)], post: back, perm });
    }
  // The last turns: both layers by quarters.
  const finals = [];
  for (const x of [0, 3, 6, 9]) for (const y of [0, 3, 6, 9]) finals.push({ turn: [stepOf(x, 12), stepOf(y, 12)], perm: compose(bottom[y], top[x]) });

  // What a move does to which corner (edge) stands where: from[k] = the corner place it comes from.
  const placeIndex = (groups) => { const at = new Map(); groups.forEach((g, k) => g.forEach((s) => at.set(s, k))); return at; };
  const cornerAt = placeIndex(cornerPlaces), edgeAt = placeIndex(edgePlaces);
  const fromOf = (perm, groups, at) => groups.map((g) => at.get(perm[g[0]]));
  for (const m of [...macros, ...finals]) {
    m.corners = fromOf(m.perm, cornerPlaces, cornerAt);
    m.edges = fromOf(m.perm, edgePlaces, edgeAt);
  }
  const FACT8 = 40320;
  const all = Array.from({ length: FACT8 }, (_, r) => unrank(r, 8));
  const table = (key) => macros.map((m) => Int32Array.from(all, (p) => rank(m[key].map((src) => p[src]))));
  const cornerMove = table('corners');
  // A state is solved when one last turn puts it home: the home arrangement taken back by that turn.
  const invert = (p) => { const out = []; p.forEach((v, i) => { out[v] = i; }); return out; };
  const cornerGoals = finals.map((f) => rank(invert(f.corners)));
  // Which four of the eight places hold pieces of the top (home 0–3): one of 70.
  const masks = [];
  for (let b = 0; b < 256; b++) { let n = 0; for (let k = 0; k < 8; k++) n += (b >> k) & 1; if (n === 4) masks.push(b); }
  const maskIndex = new Int16Array(256).fill(-1);
  masks.forEach((b, i) => { maskIndex[b] = i; });
  const patternOf = (perm) => maskIndex[perm.reduce((b, home, k) => (home < 4 ? b | (1 << k) : b), 0)];
  const patternTable = (key) => macros.map((m) => Int8Array.from(masks, (b) => {
    let out = 0;
    m[key].forEach((src, k) => { if ((b >> src) & 1) out |= 1 << k; });
    return maskIndex[out];
  }));
  const edgePattern = patternTable('edges');
  const parityOf = (perm) => {
    let odd = 0;
    for (let i = 0; i < perm.length; i++) for (let j = i + 1; j < perm.length; j++) if (perm[i] > perm[j]) odd ^= 1;
    return odd;
  };
  const edgeParity = macros.map((m) => parityOf(m.edges));
  // Step 2a: how many moves until the corners are home (after one last turn), the edges are in their
  // layers with the right parity, and the middle is straight.
  // Index: ((corners * 70 + which edges are up) * 2 + middle) * 2 + edge parity.
  const size = FACT8 * 70 * 4, cornerFar = new Int8Array(size).fill(-1);
  // The table is filled from home outwards, so it walks the moves backwards.
  // Side by side for each state, so the moves of one state are read together.
  const M = macros.length, backCorner = new Int32Array(FACT8 * M), backPattern = new Int32Array(70 * M), flips = Int32Array.from(edgeParity, (p) => 2 | p);
  cornerMove.forEach((mt, i) => mt.forEach((to, from) => { backCorner[to * M + i] = from * 70; }));
  edgePattern.forEach((mt, i) => mt.forEach((to, from) => { backPattern[to * M + i] = from; }));
  // A queue of states, each looked at once.
  const queue = new Int32Array(size);
  let tail = 0;
  finals.forEach((fin, k) => {
    const edges = invert(fin.edges), s = ((cornerGoals[k] * 70 + patternOf(edges)) * 2) * 2 + parityOf(edges);
    if (cornerFar[s] < 0) { cornerFar[s] = 0; queue[tail++] = s; }
  });
  for (let head = 0; head < tail; head++) {
    const s = queue[head], d = cornerFar[s] + 1;
    const low = s & 3, rest = s >> 2, perm = (rest / 70) | 0, pattern = rest - perm * 70;
    for (let i = 0, a = perm * M, b = pattern * M; i < M; i++) {
      const t = ((backCorner[a + i] + backPattern[b + i]) << 2) | (low ^ flips[i]);
      if (cornerFar[t] < 0) { cornerFar[t] = d; queue[tail++] = t; }
    }
  }
  const at = (c, pattern, mid, par) => ((c * 70 + pattern) * 2 + mid) * 2 + par;

  // Step 2b: moves that leave the corners, the middle and the edges' layers as they are and only
  // swap edges: step 2 moves by number, the last one a last turn. Found once by a search through
  // the step-2 moves of up to six «/» that keeps the corners home.
  const gens = SWAPS.map((list) => {
    const seq = list.slice(0, -1).map((i) => macros[i]), final = finals[list[list.length - 1]];
    let p = [0, 1, 2, 3, 4, 5, 6, 7];
    for (const mc of seq) p = mc.edges.map((src) => p[src]);
    return { q: final.edges.map((src) => p[src]), seq, final };
  });
  // way.get(edges) = the swap that brings that arrangement one step nearer home
  const way = new Map([['01234567', null]]);
  let edgeFront = [[0, 1, 2, 3, 4, 5, 6, 7]];
  while (edgeFront.length) {
    const nextFront = [];
    for (const done of edgeFront)
      for (const g of gens) {
        const before = [];
        g.q.forEach((src, k) => { before[src] = done[k]; });
        const key = before.join('');
        if (!way.has(key)) { way.set(key, g); nextFront.push(before); }
      }
    edgeFront = nextFront;
  }
  prepared = {
    model, group, turns, top, bottom, slash, across, homes, layered, middle, solvedContent, shapeOf, classOf,
    turnShape, slashShape, canSlash, far, cube, cornerPlaces, edgePlaces, macros, finals, cornerMove,
    edgePattern, edgeParity, patternOf, parityOf, cornerGoals, cornerFar, at, way,
  };
  return prepared;
}

// The puzzle as places → pieces, and whether the right half of the middle is turned over.
function read(P, model) {
  const content = new Array(PLACES);
  for (const i of P.layered) {
    const m = P.group[model.cubies[i].r];
    for (const s of P.homes[i]) content[placeOf(carry(m, probe(s)))] = i;
  }
  return { content, mid: model.cubies[P.middle].r === 0 ? 0 : 1 };
}
const take = (content, perm) => perm.map((src) => content[src]);

// state: one rotation index per piece. Returns { ok, moves, stages } or { ok: false, error }.
export function solveSquare1(state) {
  const P = prepare();
  const model = new Twisty('square1');
  try { model.setState(state); } catch { return { ok: false, error: 'state' }; }
  if (model.isSolved()) return { ok: true, moves: [], stages: [] };
  let { content, mid } = read(P, model);
  if (content.some((v) => v === undefined)) return { ok: false, error: 'state' };

  // Step 1: shape. Cube shape alone is not enough: half the ways of reaching it leave the pieces
  // in an order the cube-shape moves cannot fix (the parity), so the search goes on until it is right.
  const STEPS = [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6];
  const turnBy = (list, x, y) => take(take(list, P.top[(x + 12) % 12]), P.bottom[(y + 12) % 12]);
  const cornerHome = new Map(), edgeHome = new Map();
  P.cornerPlaces.forEach((g, k) => cornerHome.set(P.solvedContent[g[0]], k));
  P.edgePlaces.forEach((g, k) => edgeHome.set(P.solvedContent[g[0]], k));
  const lineUp = (list) => {
    const shape = P.shapeOf(list);
    for (const x of STEPS) for (const y of STEPS) if (P.turnShape(shape, (x + 12) % 12, (y + 12) % 12) === P.cube) return [x, y];
    return null;
  };
  // Lined up in cube shape: is step 2 possible from here?
  const fine = (list, m) => {
    const lined = lineUp(list);
    if (!lined) return false;
    const at = turnBy(list, lined[0], lined[1]);
    const corners = P.cornerPlaces.map((g) => cornerHome.get(at[g[0]]));
    const edges = P.edgePlaces.map((g) => edgeHome.get(at[g[0]]));
    return P.cornerFar[P.at(rank(corners), P.patternOf(edges), m, P.parityOf(edges))] >= 0;
  };
  // The order the pieces come in, read place by place: odd or even. Moves change it by an amount
  // that depends on the shape only, so shape, this and the middle make a small map to search.
  const orderOf = (list) => {
    const seen = new Set(), order = [];
    for (const piece of list) if (!seen.has(piece)) { seen.add(piece); order.push(piece); }
    let odd = 0;
    for (let i = 0; i < order.length; i++) for (let j = i + 1; j < order.length; j++) if (order[i] > order[j]) odd ^= 1;
    return odd;
  };
  // Each layer turned to its shape's first position, so one shape is one state.
  const settle = (list) => {
    const shape = P.shapeOf(list), want = P.classOf(shape);
    for (const x of STEPS)
      for (const y of STEPS) {
        const turned = P.turnShape(shape, (x + 12) % 12, (y + 12) % 12);
        if ((turned & 0xfff) * 4096 + (turned >>> 12) === want) return [x, y];
      }
    return null;
  };
  const keyOf = (list, m) => (P.classOf(P.shapeOf(list)) * 2 + orderOf(list)) * 2 + m;
  const opening = settle(content);
  if (!opening) return { ok: false, error: 'shape' };
  const start = turnBy(content, opening[0], opening[1]);
  const visit = new Map([[keyOf(start, mid), { list: start, m: mid, from: null }]]);
  let queue = [visit.get(keyOf(start, mid))], goal = null;
  while (queue.length && !goal) {
    const nextQueue = [];
    for (const node of queue) {
      if (P.far.get(P.classOf(P.shapeOf(node.list))) === 0 && fine(node.list, node.m)) { goal = node; break; }
      const shape = P.shapeOf(node.list);
      for (const x of STEPS)
        for (const y of STEPS) {
          if (!P.canSlash(P.turnShape(shape, (x + 12) % 12, (y + 12) % 12))) continue;
          const after = take(turnBy(node.list, x, y), P.slash), back = settle(after);
          if (!back) continue;
          const list = turnBy(after, back[0], back[1]), key = keyOf(list, node.m ^ 1);
          if (visit.has(key)) continue;
          const child = { list, m: node.m ^ 1, from: node, step: [x, y, back[0], back[1]] };
          visit.set(key, child);
          nextQueue.push(child);
        }
    }
    queue = nextQueue;
  }
  if (!goal) return { ok: false, error: 'shape' };
  const route = [];
  for (let node = goal; node.from; node = node.from) route.unshift(node.step);
  const shapeMoves = [];
  const turnBoth = (x, y) => {
    content = turnBy(content, x, y);
    if (x || y) shapeMoves.push([stepOf(x, 12), stepOf(y, 12)]);
  };
  turnBoth(opening[0], opening[1]);
  for (const [x, y, bx, by] of route) {
    turnBoth(x, y);
    content = take(content, P.slash);
    mid ^= 1;
    shapeMoves.push('/');
    turnBoth(bx, by);
  }
  // Cube shape: turn the layers so the corners stand where they stand at home.
  const lined = lineUp(content);
  turnBoth(lined[0], lined[1]);

  // Step 2: pieces. Which home corner (edge) stands in each corner (edge) place.
  const corners = P.cornerPlaces.map((g) => cornerHome.get(content[g[0]]));
  const edges = P.edgePlaces.map((g) => edgeHome.get(content[g[0]]));
  const pieceMoves = [];
  // 2a: straight down the table.
  let c = rank(corners), e = edges, m = mid;
  for (let d = P.cornerFar[P.at(c, P.patternOf(e), m, P.parityOf(e))]; d > 0; d--) {
    if (d < 0) return { ok: false, error: 'search' };
    let step = -1;
    for (let i = 0; i < P.macros.length && step < 0; i++) {
      const next = P.macros[i].edges.map((src) => e[src]);
      if (P.cornerFar[P.at(P.cornerMove[i][c], P.patternOf(next), m ^ 1, P.parityOf(next))] === d - 1) step = i;
    }
    if (step < 0) return { ok: false, error: 'search' };
    const mc = P.macros[step];
    pieceMoves.push(mc.pre, '/', mc.post);
    c = P.cornerMove[step][c];
    e = mc.edges.map((src) => e[src]);
    m ^= 1;
  }
  const last = P.cornerGoals.indexOf(c);
  if (last < 0 || m) return { ok: false, error: 'search' };
  pieceMoves.push(P.finals[last].turn);
  e = P.finals[last].edges.map((src) => e[src]);
  // 2b: the edges, one swap at a time.
  for (let guard = 0; e.join('') !== '01234567'; guard++) {
    const g = P.way.get(e.join(''));
    if (!g || guard > 20) return { ok: false, error: 'search' };
    for (const mc of g.seq) pieceMoves.push(mc.pre, '/', mc.post);
    pieceMoves.push(g.final.turn);
    e = g.q.map((src) => e[src]);
  }

 
  // Written out, with the turns side by side added together.
  const written = (list) => {
    const out = [];
    for (const m of list) {
      const last = out[out.length - 1];
      if (m !== '/' && Array.isArray(last)) out[out.length - 1] = [last[0] + m[0], last[1] + m[1]];
      else out.push(m === '/' ? '/' : [...m]);
    }
    return out.map((m) => (m === '/' ? '/' : [stepOf(m[0], 12), stepOf(m[1], 12)]))
      .filter((m) => m === '/' || m[0] || m[1])
      .map((m) => (m === '/' ? '/' : `(${m[0]},${m[1]})`));
  };
  // A turn where the two steps meet belongs to the first.
  const moves = written([...shapeMoves, ...pieceMoves]);
  const slashes = shapeMoves.filter((m) => m === '/').length;
  let split = 0;
  for (let seen = 0; split < moves.length && seen < slashes; split++) if (moves[split] === '/') seen++;
  if (split < moves.length && moves[split] !== '/' && shapeMoves.length && shapeMoves[shapeMoves.length - 1] !== '/') split++;
  const first = moves.slice(0, split), second = moves.slice(split);
  const stages = [];
  if (first.length) stages.push({ label: 'Şekil', count: first.length });
  if (second.length) stages.push({ label: 'Parçalar', count: second.length });
  try {
    model.apply(moves.join(' '));
  } catch { return { ok: false, error: 'check' }; }
  if (!model.isSolved()) return { ok: false, error: 'check' };
  return { ok: true, moves, stages };
}
