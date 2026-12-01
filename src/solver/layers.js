// Layer by layer, the way a beginner solves a 3x3, bottom layer first and the cube never turned over:
// bottom cross → bottom corners → middle edges → top cross → top face → top corners → top edges.
//
// Nothing here is a table of cases. Every stage has a goal (stickers that must be home) and a handful
// of the usual short sequences; the stage tries those sequences, each after 0–3 turns of the top
// layer, a few deep, until the goal holds. The cross alone uses a distance table over its four edges.

import { Cube, FACES, faceCell, mergeTurns } from '../core/cube.js';

const names = [];
const perms = []; // perms[m][i] = the place whose sticker ends up at i
for (const f of FACES)
  for (const s of ['', '2', "'"]) {
    names.push(f + s);
    perms.push(new Cube(3).setFacelets(Array.from({ length: 54 }, (_, i) => i)).apply(f + s).facelets());
  }
const turn = (state, perm) => { const out = new Uint8Array(54); for (let i = 0; i < 54; i++) out[i] = state[perm[i]]; return out; };

const cells = [];
for (const f of FACES) for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) cells.push(faceCell(f, r, c, 3).join(','));
const stickersOf = (coords) => cells.map((c, i) => (c === coords.join(',') ? i : -1)).filter((i) => i >= 0);
const holds = (state, list) => { for (const i of list) if (state[i] !== Math.floor(i / 9)) return false; return true; };

// The four places around the cube, each written as seen with that place at front-right.
const RING = ['F', 'R', 'B', 'L'];
const SLOTS = [[2, 2], [2, -2], [-2, -2], [-2, 2]].map(([x, z]) => ({
  corner: stickersOf([x, -2, z]), edge: stickersOf([x, 0, z]),
}));
const CROSS = [[0, -2, 2], [2, -2, 0], [0, -2, -2], [-2, -2, 0]].map(stickersOf);
const TOP_EDGES_UP = [1, 3, 5, 7];
const TOP_FACE = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const TOP_CORNERS = [[2, 2, 2], [2, 2, -2], [-2, 2, -2], [-2, 2, 2]].flatMap(stickersOf);
const ALL = Array.from({ length: 54 }, (_, i) => i);

// A sequence written for the front-right place, moved k places round the cube.
const moved = (text, k) => text.split(' ').map((m) => {
  const at = RING.indexOf(m[0]);
  return at < 0 ? m : RING[(at + k) % 4] + m.slice(1);
});
function unit(moves) {
  let perm = ALL;
  for (const m of moves) { const p = perms[names.indexOf(m)]; perm = perm.map((_v, i) => perm[p[i]]); }
  return { moves, perm };
}
// Each sequence at each allowed place, after 0–3 turns of the top layer.
function units(sequences, places, alone = false) {
  const out = [];
  for (const pre of [[], ['U'], ['U2'], ["U'"]]) {
    if (alone && pre.length) out.push(unit(pre));
    for (const k of places) for (const s of sequences) out.push(unit([...pre, ...moved(s, k)]));
  }
  return out;
}

const TRIGGERS = ["R U R'", "R U' R'", "R U2 R'", "F' U F", "F' U' F", "F' U2 F"];
const INSERTS = ["U R U' R' U' F' U F", "U' F' U F U R U' R'"];
const TOP_CROSS = ["F R U R' U' F'"];
const SUNES = ["R U R' U R U2 R'", "R U2 R' U' R U' R'"];
const CORNER_SWAPS = ["R' F R' B2 R F' R' B2 R2", "R2 B2 R F R' B2 R F' R"];
const EDGE_SWAPS = ["R U' R U R U R U' R' U' R2", "R2 U R U R' U' R' U' R' U R'"];
const EVERYWHERE = [0, 1, 2, 3];

// Shortest list of units after which one of the goals holds, up to `deep` units.
function reach(state, goals, list, deep) {
  const path = [];
  const dive = (s, left) => {
    if (left === 0) return goals.some((g) => holds(s, g));
    for (const u of list) {
      path.push(u);
      if (dive(turn(s, u.perm), left - 1)) return true;
      path.pop();
    }
    return false;
  };
  for (let d = 0; d <= deep; d++) if (dive(state, d)) return path.slice();
  return null;
}

// ---- the cross: how far each arrangement of its four edges is from home ----
let cross = null;
function crossTable() {
  if (cross) return cross;
  const edgeStickers = ALL.filter((i) => stickersOf(cells[i].split(',').map(Number)).length === 2);
  const slot = new Map(edgeStickers.map((i, l) => [i, l]));
  const mate = edgeStickers.map((i) => stickersOf(cells[i].split(',').map(Number)).find((j) => j !== i));
  const to = perms.map((p) => {
    const goes = new Array(54);
    for (let i = 0; i < 54; i++) goes[p[i]] = i;
    return edgeStickers.map((i) => slot.get(goes[i]));
  });
  // Each cross edge is followed by its bottom sticker.
  const home = CROSS.map((pair) => slot.get(pair.find((i) => Math.floor(i / 9) === 3)));
  const side = CROSS.map((pair) => Math.floor(pair.find((i) => Math.floor(i / 9) !== 3) / 9));
  const key = (l) => ((l[0] * 24 + l[1]) * 24 + l[2]) * 24 + l[3];
  const dist = new Int8Array(24 ** 4).fill(-1);
  let layer = [home];
  dist[key(home)] = 0;
  for (let d = 1; layer.length; d++) {
    const next = [];
    for (const l of layer)
      for (const t of to) {
        const n = [t[l[0]], t[l[1]], t[l[2]], t[l[3]]];
        if (dist[key(n)] < 0) { dist[key(n)] = d; next.push(n); }
      }
    layer = next;
  }
  const locate = (state) => side.map((colour) => {
    const l = edgeStickers.findIndex((i, j) => state[i] === 3 && state[mate[j]] === colour);
    if (l < 0) throw new Error('not a cube');
    return l;
  });
  cross = { to, dist, key, locate };
  return cross;
}
function solveCross(state) {
  const { to, dist, key, locate } = crossTable();
  const out = [];
  let l = locate(state);
  while (dist[key(l)] > 0) {
    const m = to.findIndex((t) => dist[key([t[l[0]], t[l[1]], t[l[2]], t[l[3]]])] === dist[key(l)] - 1);
    out.push(names[m]);
    l = [to[m][l[0]], to[m][l[1]], to[m][l[2]], to[m][l[3]]];
  }
  return out;
}

// text: 54 face letters (U R F D L B order) of a cube that can be reached by turning.
// upTo: 'cross', 'first' (bottom layer), 'f2l' (two layers) or 'all'.
// Returns { moves, stages: [{ label, count }], done, state } — done is false when a stage found no way;
// state is the cube after the moves, as face letters.
export function solveLayers(text, upTo = 'all') {
  let state = Uint8Array.from(text, (ch) => 'URFDLB'.indexOf(ch));
  const moves = [];
  const stages = [];
  const result = (done) => ({ moves, stages, done, state: Array.from(state, (v) => 'URFDLB'[v]).join('') });
  const play = (label, list) => {
    const clean = mergeTurns(list);
    for (const m of clean) state = turn(state, perms[names.indexOf(m)]);
    if (clean.length) stages.push({ label, count: clean.length });
    moves.push(...clean);
  };
  const flat = (path) => path.flatMap((u) => u.moves);

  play('Alt artı', solveCross(state));
  if (upTo === 'cross') return result(true);

  // One piece at a time; whichever missing piece is closest goes first.
  const fill = (label, part, sequences, deep) => {
    const base = () => [...CROSS.flat(), ...SLOTS.flatMap((s) => (part === 'edge' ? s.corner : [])),
      ...SLOTS.filter((s) => holds(state, s[part])).flatMap((s) => s[part])];
    const list = [];
    const before = state;
    for (;;) {
      const open = EVERYWHERE.filter((k) => !holds(state, SLOTS[k][part]));
      if (!open.length) break;
      const kept = base();
      const path = reach(state, open.map((k) => [...kept, ...SLOTS[k][part]]), units(sequences, open), deep);
      if (!path) { state = before; play(label, list); return false; }
      for (const m of flat(path)) { list.push(m); state = turn(state, perms[names.indexOf(m)]); }
    }
    state = before;
    play(label, list);
    return true;
  };
  if (!fill('Alt köşeler', 'corner', TRIGGERS, 4)) return result(false);
  if (upTo === 'first') return result(true);
  if (!fill('Orta katman kenarları', 'edge', INSERTS, 4)) return result(false);
  if (upTo === 'f2l') return result(true);

  const lower = [...CROSS.flat(), ...SLOTS.flatMap((s) => [...s.corner, ...s.edge])];
  const last = [
    ['Üst artı', [...lower, ...TOP_EDGES_UP], units(TOP_CROSS, EVERYWHERE), 3],
    ['Üst yüz', [...lower, ...TOP_FACE], units(SUNES, EVERYWHERE), 4],
    ['Üst köşelerin yeri', [...lower, ...TOP_FACE, ...TOP_CORNERS], units(CORNER_SWAPS, EVERYWHERE, true), 3],
    ['Üst kenarların yeri', ALL, units(EDGE_SWAPS, EVERYWHERE, true), 3],
  ];
  for (const [label, goal, list, deep] of last) {
    const path = reach(state, [goal], list, deep);
    if (!path) return result(false);
    play(label, flat(path));
  }
  return result(true);
}
