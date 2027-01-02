// Checks whether a facelet list is a cube that can be reached by turning, and repairs what a photo
// reader most often gets wrong: a face read rotated, or two faces put in each other's place.
// Sizes 2 and 3 are checked piece by piece here; a bigger cube is checked as the small cube its
// corners (and middle edges) make, and then by telling every other piece from its colours.

import { Cube, FACES, NORMALS, DEFAULT_COLORS, faceCell, rot } from './cube.js';

export const CORNERS = ['URF', 'UFL', 'ULB', 'UBR', 'DFR', 'DLF', 'DBL', 'DRB'];
export const EDGES = ['UR', 'UF', 'UL', 'UB', 'DR', 'DF', 'DL', 'DB', 'FR', 'FL', 'BL', 'BR'];
// Cell of each corner / edge facelet, numbered 1..9 on a 3x3 face as in Kociemba's notation.
const CORNER_CELLS = [[9, 1, 3], [7, 1, 3], [1, 1, 3], [3, 1, 3], [3, 9, 7], [1, 9, 7], [7, 9, 7], [9, 9, 7]];
const EDGE_CELLS = [[6, 2], [8, 2], [4, 2], [2, 2], [6, 8], [2, 8], [4, 8], [8, 8], [6, 4], [4, 6], [6, 4], [4, 6]];

function cellIndex(face, cell, n) {
  const r = Math.floor((cell - 1) / 3), c = (cell - 1) % 3;
  // 0, 1, 2 on a 3x3 become first, middle, last on any size.
  const pick = (v) => (v === 0 ? 0 : v === 2 ? n - 1 : (n - 1) / 2);
  return FACES.indexOf(face) * n * n + pick(r) * n + pick(c);
}
const cache = {};
export function tables(n) {
  if (!cache[n]) {
    cache[n] = {
      corners: CORNERS.map((name, i) => [...name].map((f, j) => cellIndex(f, CORNER_CELLS[i][j], n))),
      edges: n === 3 ? EDGES.map((name, i) => [...name].map((f, j) => cellIndex(f, EDGE_CELLS[i][j], n))) : [],
    };
  }
  return cache[n];
}

function parity(perm) {
  const seen = new Array(perm.length).fill(false);
  let p = 0;
  for (let i = 0; i < perm.length; i++) {
    if (seen[i]) continue;
    let j = i, len = 0;
    while (!seen[j]) { seen[j] = true; j = perm[j]; len++; }
    p ^= (len - 1) & 1;
  }
  return p;
}

// f: face letters (U R F D L B) per facelet. Returns the corner permutation, or null when the
// corners are not eight different real pieces with a twist sum of zero.
function cornerPerm(f, n) {
  const perm = [];
  let twist = 0;
  for (const idx of tables(n).corners) {
    const a = [f[idx[0]], f[idx[1]], f[idx[2]]];
    const o = a.findIndex((x) => x === 'U' || x === 'D');
    if (o < 0) return null;
    const piece = CORNERS.indexOf(a[o] + a[(o + 1) % 3] + a[(o + 2) % 3]);
    if (piece < 0 || perm.includes(piece)) return null;
    perm.push(piece);
    twist += o;
  }
  return twist % 3 === 0 ? perm : null;
}

function edgePerm(f) {
  const perm = [];
  let flip = 0;
  for (const idx of tables(3).edges) {
    const a = f[idx[0]], b = f[idx[1]];
    let piece = EDGES.indexOf(a + b);
    if (piece < 0) { piece = EDGES.indexOf(b + a); flip++; }
    if (piece < 0 || perm.includes(piece)) return null;
    perm.push(piece);
  }
  return flip % 2 === 0 ? perm : null;
}

// A list of colours, one for each square of the cube.
const whole = (colors, n) => Array.isArray(colors) && colors.length === 6 * n * n;

// Colour → face letter, null when they cannot be told. 3x3: from the centres. 2x2: the piece sitting at D-B-L names three faces,
// and the colour that never shares a piece with another one is its opposite.
export function toFaceLetters(colors, n) {
  if (!whole(colors, n)) return null;
  const map = new Map();
  if (n === 3) {
    FACES.forEach((f, i) => map.set(colors[i * 9 + 4], f));
  } else if (n === 2) {
    const t = tables(2).corners;
    const together = new Map();
    for (const idx of t) {
      for (const i of idx) {
        if (!together.has(colors[i])) together.set(colors[i], new Set());
        for (const j of idx) together.get(colors[i]).add(colors[j]);
      }
    }
    const all = [...together.keys()];
    if (all.length !== 6) return null;
    const opposite = (c) => {
      const rest = all.filter((x) => !together.get(c).has(x));
      return rest.length === 1 ? rest[0] : undefined;
    };
    const dbl = t[6].map((i) => colors[i]);
    const pairs = [['D', 'U'], ['B', 'F'], ['L', 'R']];
    for (let i = 0; i < 3; i++) {
      const o = opposite(dbl[i]);
      if (o === undefined) return null;
      map.set(dbl[i], pairs[i][0]);
      map.set(o, pairs[i][1]);
    }
  } else {
    return null;
  }
  if (map.size !== 6) return null;
  const out = colors.map((c) => map.get(c));
  return out.includes(undefined) ? null : out;
}

// { colour: its home face } of a real cube of any size, null when they cannot be told. With given (such a
// map) it is returned if the cube's pieces are made that way, however the cube is held; null if not.
export function colourFaces(colors, n, given = null) {
  const s = n % 2 ? 3 : 2, small = n > 3 ? skeleton(colors, n) : colors, letters = toFaceLetters(small, s);
  if (!letters) return null;
  const own = Object.fromEntries(small.map((c, i) => [c, letters[i]]));
  if (!given) return own;
  // The same six colours, and round every corner in the same order.
  if (Object.keys(own).some((c) => !given[c])) return null;
  const real = (piece) => CORNERS.some((name) => (name + name).includes(piece));
  return tables(s).corners.every((idx) => real(idx.map((i) => given[small[i]]).join(''))) ? given : null;
}

// True when the face-letter list is a state turning can reach.
export function reachable(f, n) {
  if (n === 2) return cornerPerm(f, 2) !== null;
  if (n !== 3) return false;
  const c = cornerPerm(f, 3);
  if (!c) return false;
  const e = edgePerm(f);
  return !!e && parity(c) === parity(e);
}

export function isValid(colors, n) {
  if (!whole(colors, n)) return false;
  if (n > 3) return isValid(skeleton(colors, n), n % 2 ? 3 : 2) && piecesOf(colors, n).ok;
  const f = toFaceLetters(colors, n);
  return !!f && reachable(f, n);
}

// A corner piece by its three colours, read round it from the one that comes first in the alphabet.
const round = (c) => [c[0] + c[1] + c[2], c[1] + c[2] + c[0], c[2] + c[0] + c[1]].sort()[0];
// The eight corner pieces of a cube painted as cubes usually are: white opposite yellow, red
// opposite orange, green opposite blue, and red to the right of green when white is on top.
const USUAL = CORNERS.map((name) => round([...name].map((f) => DEFAULT_COLORS[f]))).sort().join(' ');

// True when the corners are those eight pieces, however the cube is held and turned. Of two cubes
// that six photos fit, the one painted the usual way is the likelier.
export function usualColors(colors, n) {
  return tables(n).corners.map((idx) => round(idx.map((i) => colors[i]))).sort().join(' ') === USUAL;
}

// ---- sizes 4 and up ----

// The small cube a big one holds: its corners (even sizes, a 2x2), or its corners, middle edges
// and centres (odd sizes, a 3x3). list: one face (n² values) or all six (6·n²).
function skeleton(list, n) {
  const at = n % 2 ? [0, (n - 1) / 2, n - 1] : [0, n - 1], out = [];
  for (let from = 0; from < list.length; from += n * n)
    for (const r of at) for (const c of at) out.push(list[from + r * n + c]);
  return out;
}

const transpose = (m) => [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

// What is the same for every cube of a size: the places of its pieces, where in a facelet list the
// stickers of the piece at each place are read (in the order of that place's own stickers), the 24
// ways a cube can be turned as a whole, and the rings of places a centre piece can travel between.
const frames = {};
function frame(n) {
  if (frames[n]) return frames[n];
  const ref = new Cube(n), size = n * n;
  const index = new Map(ref.cubies.map((c, i) => [c.home.join(','), i]));
  const where = new Map();
  FACES.forEach((f, fi) => {
    for (let r = 0; r < n; r++)
      for (let c = 0; c < n; c++) where.set(faceCell(f, r, c, n).join(',') + f, fi * size + r * n + c);
  });
  const cells = ref.cubies.map((c) => c.stickers.map((st) => where.get(c.home.join(',') + st.face)));
  const turns = [];
  for (const tilt of ['', 'x', 'x2', "x'", 'z', "z'"])
    for (const spin of ['', 'y', 'y2', "y'"]) turns.push(new Cube(3).apply(tilt + ' ' + spin).cubies[0].m);
  const rings = [], seen = new Set();
  ref.cubies.forEach((c, i) => {
    if (c.stickers.length !== 1 || seen.has(i)) return;
    const members = [...new Set(turns.map((m) => index.get(rot(m, c.home).join(','))))];
    for (const p of members) seen.add(p);
    rings.push(members);
  });
  return (frames[n] = { ref, index, cells, turns, rings });
}

// The pieces of a cube of size 4 and up, told from its colours: which piece stands at every place
// and how it is turned. That is what the solver of these sizes works on.
//   Which colour is which face: as on the small cube inside (odd sizes: the centres say it; even
//   sizes: the corner at down-back-left is taken to be at home).
//   A corner or an edge piece shows two or three faces, and that leaves one piece and one way it
//   can be turned: an edge piece of a big cube cannot stand in its place the other way round.
//   Centre pieces of one colour cannot be told apart and need not be: in every ring of 24 places
//   there must be four of each colour, and which four pieces they are taken to be does not matter
//   to a solver that sorts centres by colour. One standing on its own face is taken to be at home.
// Not checked here: whether the corners and middle edges can be reached by turning (twists, flips,
// two pieces changed over); isValid asks that of the small cube.
// colors: 6·n² colours. Returns { ok, ms: one rotation matrix per piece, in the order of
// new Cube(n).cubies, letters: the home face of every sticker } or { ok: false, problem: 'frame'
// (the small cube names no six faces) | 'pieces', bad: the stickers that belong to no piece, to a
// piece seen twice, or are too many of their colour in a ring of centres }.
export function piecesOf(colors, n) {
  const small = skeleton(colors, n), named = toFaceLetters(small, n % 2 ? 3 : 2);
  if (!named) return { ok: false, problem: 'frame', bad: [] };
  const face = new Map(small.map((c, i) => [c, named[i]]));
  const letters = colors.map((c) => face.get(c));
  if (letters.includes(undefined)) return { ok: false, problem: 'frame', bad: letters.flatMap((l, i) => (l === undefined ? [i] : [])) };
  const { ref, index, cells, turns, rings } = frame(n);
  const ms = new Array(ref.cubies.length).fill(null), from = new Array(ref.cubies.length).fill(-1), bad = new Set();
  ref.cubies.forEach((c, place) => {
    if (c.stickers.length < 2) return;
    // The turn that takes the faces shown to the sides they are shown on.
    const shown = cells[place].map((i) => NORMALS[letters[i]]);
    const [a, b] = shown, n1 = c.stickers[0].normal, n2 = c.stickers[1].normal;
    let m = null;
    if (a[0] * b[0] + a[1] * b[1] + a[2] * b[2] === 0) {
      const a3 = cross(a, b), n3 = cross(n1, n2);
      m = [];
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) m.push(n1[i] * a[j] + n2[i] * b[j] + n3[i] * a3[j]);
      if (c.stickers.length === 3 && rot(m, shown[2]).join() !== c.stickers[2].normal.join()) m = null;
    }
    const piece = m ? index.get(rot(transpose(m), c.home).join(',')) : undefined;
    if (piece === undefined) { for (const i of cells[place]) bad.add(i); return; }
    if (from[piece] >= 0) { for (const i of [...cells[place], ...cells[from[piece]]]) bad.add(i); return; }
    from[piece] = place;
    ms[piece] = m;
  });
  for (const ring of rings)
    for (const f of FACES) {
      // The places of a ring that lie on a face are the homes of its pieces of that colour.
      const homes = ring.filter((p) => ref.cubies[p].stickers[0].face === f);
      const shows = ring.filter((p) => letters[cells[p][0]] === f);
      if (shows.length !== homes.length) {
        if (shows.length > homes.length) for (const p of shows) bad.add(cells[p][0]);
        else bad.add(-1); // too few of this colour: the colours there are too many of name the stickers
        continue;
      }
      const free = homes.filter((h) => !shows.includes(h));
      for (const p of shows) {
        const home = homes.includes(p) ? p : free.pop();
        ms[home] = turns.find((m) => index.get(rot(m, ref.cubies[home].home).join(',')) === p);
      }
    }
  if (bad.size) return { ok: false, problem: 'pieces', bad: [...bad].filter((i) => i >= 0) };
  return { ok: true, ms, letters };
}

export function colorCounts(colors) {
  const counts = {};
  for (const c of colors) counts[c] = (counts[c] || 0) + 1;
  return counts;
}

export function rotateFace(face, n, times) {
  let cur = face;
  for (let t = 0; t < times; t++) {
    const next = new Array(n * n);
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) next[r * n + c] = cur[(n - 1 - c) * n + r];
    cur = next;
  }
  return cur;
}

function* permutations(items) {
  if (items.length <= 1) { yield items; return; }
  for (let i = 0; i < items.length; i++)
    for (const rest of permutations([...items.slice(0, i), ...items.slice(i + 1)])) yield [items[i], ...rest];
}

// faces: six lists of n² colours in U R F D L B order, as read from the photos.
// Result: { ok, colors, change: 'none' | 'rotated' | 'moved', alternatives, problem }
// 'rotated' = some faces had to be turned in place, 'moved' = faces also had to change places.
// alternatives counts the other equally small repairs, so the caller can warn that it guessed.
export function repair(faces, n) {
  const flat = faces.flat();
  const counts = colorCounts(flat);
  const kinds = Object.keys(counts);
  if (kinds.length !== 6 || kinds.some((c) => counts[c] !== n * n))
    return { ok: false, colors: flat, problem: 'counts', counts };
  if (isValid(flat, n)) return { ok: true, colors: flat, change: 'none', alternatives: 0 };
  if (n > 3) {
    // A big cube has too many pieces to weigh every repair against the others: the first that
    // gives a cube is taken, faces turned in place before faces changing places.
    for (const placed of [true, false]) {
      const found = layouts(faces, n, placed, 2);
      if (found.length) return { ok: true, colors: found[0].colors, change: placed ? 'rotated' : 'moved', alternatives: found.length - 1 };
    }
    return { ok: false, colors: flat, problem: 'unreachable', counts };
  }

  const turned = faces.map((f) => [0, 1, 2, 3].map((t) => rotateFace(f, n, t)));
  let best = null, bestCost = Infinity, ties = 0;
  const consider = (order, rots, cost) => {
    if (cost > bestCost) return;
    const colors = [];
    for (let s = 0; s < 6; s++) for (const v of turned[order[s]][rots[s]]) colors.push(v);
    if (!isValid(colors, n)) return;
    if (cost < bestCost) { best = colors; bestCost = cost; ties = 0; } else ties++;
  };
  const eachRotation = (order, from, moved) => {
    const rots = [0, 0, 0, 0, 0, 0];
    const walk = (s) => {
      if (s === 6) { consider(order, rots, moved * 10 + rots.filter(Boolean).length); return; }
      for (let t = 0; t < 4; t++) { rots[s] = t; walk(s + 1); }
      rots[s] = 0;
    };
    walk(from);
  };

  eachRotation([0, 1, 2, 3, 4, 5], 0, 0);
  if (best) return { ok: true, colors: best, change: 'rotated', alternatives: ties };

  // Faces in other places. The first face stays where and how it is: that only fixes how the whole
  // cube is held, so nothing is lost.
  for (const rest of permutations([1, 2, 3, 4, 5])) {
    const order = [0, ...rest];
    const moved = order.filter((v, i) => v !== i).length;
    if (moved === 0) continue;
    eachRotation(order, 1, moved);
  }
  if (best) return { ok: true, colors: best, change: 'moved', alternatives: ties };
  return { ok: false, colors: flat, problem: 'unreachable', counts };
}

// All the cubes six photographed faces can be. faces: six lists of n² colours, each as its photo
// shows it, so turned by an unknown number of quarter turns. placed: the lists stand in U R F D L B
// order (the user said which photo is which face) and only the turns are sought; otherwise the
// first list is the top face as it lies (that only says how the whole cube is held) and the others
// are tried in every place too.
// A cube of size 4 and up is first sought as the small cube inside it; what that gives is kept
// when the other pieces are a cube's too (whole = false: kept without asking).
// Returns the different cubes found, at most `most`: [{ colors, order: which list stands at each
// face, turns }].
export function layouts(faces, n, placed, most = 3, whole = true) {
  const s = n < 4 ? n : n % 2 ? 3 : 2, size = s * s;
  const turned = faces.map((f) => [0, 1, 2, 3].map((k) => rotateFace(s === n ? f : skeleton(f, n), s, k)));
  const out = [], seen = new Set(), small = new Array(6 * size), turns = [0, 0, 0, 0, 0, 0];
  const walk = (order, at) => {
    if (out.length >= most) return;
    if (at < 6) {
      for (let k = 0; k < 4; k++) { turns[at] = k; walk(order, at + 1); }
      turns[at] = 0;
      return;
    }
    for (let f = 0; f < 6; f++) {
      const face = turned[order[f]][turns[f]];
      for (let i = 0; i < size; i++) small[f * size + i] = face[i];
    }
    if (!isValid(small, s)) return;
    const colors = s === n ? small.slice() : order.flatMap((k, f) => rotateFace(faces[k], n, turns[f]));
    if (s !== n && whole && !piecesOf(colors, n).ok) return;
    const key = colors.join('');
    if (seen.has(key)) return;
    seen.add(key);
    out.push({ colors, order: order.slice(), turns: turns.slice() });
  };
  if (placed) walk([0, 1, 2, 3, 4, 5], 0);
  else for (const rest of permutations([1, 2, 3, 4, 5])) walk([0, ...rest], 1);
  return out;
}

// The reading of six photos made into a cube. doubts: pairs of stickers [[list, cell], [list, cell]]
// whose colours may have been taken for each other, likeliest first: when the reading as it is
// gives no cube, each pair is changed over in turn. Faces said to be placed are tried where they
// were said to be and in other places as well, as a face may have been named wrong: the cubes
// that keep what was said come before the others painted alike.
// Result: { ok, colors, order, turns, ways: how many different cubes fitted, usual: how many of
// them are painted as cubes usually are (those come first), others: the cubes that fitted besides
// the one given, each { colors, order, turns, moved }, moved: faces were said and this cube puts
// some photos on other faces, free: the places were not said, or the cube given is moved, swap:
// which pair was changed over, or null } or { ok: false, problem, counts, near }. near (sizes 4 and up): the small cube inside fitted in one way only and other pieces did
// not; bad: the stickers of those pieces as [list, cell], for showing where to look.
const MOST = 12; // no more cubes than this are sought for six photos

// How the six faces go round when the whole cube is held another way: for each of the 24 ways,
// the face each face then lies on, as indices into FACES.
let holds = null;
function faceHolds() {
  if (holds) return holds;
  const key = (v) => v.join(',');
  const at = new Map(FACES.map((f, i) => [key(NORMALS[f]), i]));
  return (holds = frame(3).turns.map((m) => FACES.map((f) => at.get(key(rot(m, NORMALS[f]))))));
}
// order: which list stands at each face of a cube found, the lists being the faces as the user
// said (list k said to be FACES[k]). How many of the six stay where they were said to be, the
// cube found held the way that keeps the most: one face or two named wrong leave the others.
function marksKept(order) {
  let most = 0;
  for (const hold of faceHolds()) most = Math.max(most, order.filter((k, f) => hold[f] === k).length);
  return most;
}
export function fitFaces(faces, n, { placed = false, doubts = [] } = {}) {
  const counts = colorCounts(faces.flat());
  const kinds = Object.keys(counts);
  if (!Number.isInteger(n) || n < 2 || n > 21) return { ok: false, problem: 'size', counts };
  if (faces.length !== 6 || kinds.length !== 6 || kinds.some((c) => counts[c] !== n * n)) return { ok: false, problem: 'counts', counts };
  const tries = [faces, ...doubts.map(([[fa, ia], [fb, ib]]) => {
    const list = faces.map((f) => f.slice());
    [list[fa][ia], list[fb][ib]] = [list[fb][ib], list[fa][ia]];
    return list;
  })];
  for (let k = 0; k < tries.length; k++) {
    // Faces said: the cubes that keep them, and those where some photos lie on other faces than
    // said (a face named wrong), the second held whichever way keeps the most of what was said.
    // A cube of the second kind that keeps all six is one of the first, held another way.
    const kept = placed ? layouts(tries[k], n, true, MOST) : [];
    const moved = layouts(tries[k], n, false, MOST).map((way) => ({ ...way, moved: placed, keeps: placed ? marksKept(way.order) : 0 }))
      .filter((way) => way.keeps < 6).sort((a, b) => b.keeps - a.keeps);
    if (!kept.length && !moved.length) continue;
    // Painted the usual way first, a cube that keeps what was said before one that does not:
    // a face named wrong mirrors the corners, and a mirrored cube is seldom painted the usual way.
    // One that does neither only when there is nothing else.
    const usual = (way) => usualColors(way.colors, n);
    // Beside cubes that keep all that was said, only those with one pair of faces named the
    // other way round, four kept.
    const sure = kept.some(usual);
    let list = [...kept.filter(usual), ...moved.filter((w) => usual(w) && (!sure || w.keeps >= 4)), ...kept.filter((w) => !usual(w))];
    if (!list.length) list = moved;
    list = list.slice(0, MOST);
    const first = list[0];
    return { ok: true, ...first, ways: list.length, usual: list.filter(usual).length, others: list.slice(1), free: !placed || !!first.moved, swap: k ? k - 1 : null };
  }
  let near = null;
  if (n > 3) {
    const loose = layouts(faces, n, placed, 2, false);
    if (loose.length === 1) {
      const { order, turns } = loose[0], size = n * n, ids = Array.from({ length: size }, (_v, i) => i);
      const bad = piecesOf(loose[0].colors, n).bad || [];
      near = { order, turns, bad: bad.map((i) => [order[Math.floor(i / size)], rotateFace(ids, n, turns[Math.floor(i / size)])[i % size]]) };
    }
  }
  return { ok: false, problem: 'unreachable', counts, near };
}
