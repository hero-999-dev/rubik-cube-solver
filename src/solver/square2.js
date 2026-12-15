// Square-2 solver. A Square-2 is a Square-1 with every corner cut in two: each thick layer holds
// twelve pieces of 30°, so «/» is never blocked and every order of the 24 pieces can be reached.
//
// The puzzle is read as 24 places (top 0–11, bottom 12–23) and which piece fills each; the middle
// layer only says whether its right half is turned over. All of it is worked out from the puzzle's
// own geometry (core/twisty.js), so what is written here always means what is turned on screen.
// 1. Middle: one «/» when the right half is turned over.
// 2. Parity: «/» swaps six pairs and a layer turned one step moves twelve pieces round, so one step
//    of the top makes an order three-cycles cannot fix into one they can.
// 3. Pieces: «/ (a,0) / (−a,b) / (0,−b) /» swaps two pieces of the top and the two under them, so two
//    pairs of places change their pieces at once; made twice with the top a step on between, the
//    swaps below undo each other and three pieces of the top go round, which ends what pairs cannot.
//    Tables made once say the shortest turns that bring any four (or three) places to those of the
//    swap (or the cycle); they are made before it and undone after it.

import { Twisty } from '../core/twisty.js';

const PLACES = 24;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const carry = (m, v) => [dot(m.slice(0, 3), v), dot(m.slice(3, 6), v), dot(m.slice(6, 9), v)];
const RIGHT = (() => { const a = (15 * Math.PI) / 180; return [Math.cos(a), 0, -Math.sin(a)]; })(); // across the cut of «/»
// The place a point of a thick layer is in: its angle from the front towards the right, in steps of
// 30° from the cut of «/».
const placeOf = (p) => {
  const deg = (Math.atan2(p[0], p[2]) * 180) / Math.PI;
  return (p[1] > 0 ? 0 : 12) + Math.floor(((((deg - 15) % 360) + 360) % 360) / 30 + 1e-9) % 12;
};
const then = (a, b) => a.map((t) => b[t]); // a, then b: where what stood at each place ends
const power = (p, n) => { let out = p.map((_, i) => i); for (let i = 0; i < n; i++) out = then(out, p); return out; };
const textOf = (x, y) => `(${x},${y})`;
const signed = (k) => (k > 6 ? k - 12 : k);

let prepared = null;

function prepare() {
  if (prepared) return prepared;
  const model = new Twisty('square2');
  const { group, pieces } = model.built;
  const wedges = pieces.map((p, i) => i).filter((i) => Math.abs(pieces[i].home[1]) > 0.3);
  const middles = pieces.map((p, i) => i).filter((i) => Math.abs(pieces[i].home[1]) <= 0.3);
  // place[i][r]: the place piece i fills when it stands at rotation r.
  const place = pieces.map((p, i) => (wedges.includes(i) ? group.map((m) => placeOf(carry(m, p.home))) : null));
  const permOf = (text) => {
    const q = new Twisty('square2');
    q.apply(text);
    const out = new Array(PLACES).fill(-1), st = q.state;
    for (const i of wedges) out[place[i][0]] = place[i][st[i]];
    return out;
  };
  const U = permOf('(1,0)'), D = permOf('(0,1)'), S = permOf('/');
  // Every turn of the layers, then «/» alone.
  const moves = [];
  for (let x = 0; x < 12; x++)
    for (let y = 0; y < 12; y++)
      if (x || y) moves.push({ text: textOf(signed(x), signed(y)), perm: then(power(U, x), power(D, y)), x, y });
  moves.push({ text: '/', perm: S, slash: true });
  const run = (words) => words.reduce((p, w) => then(p, w === '/' ? S : (() => { const [x, y] = w.slice(1, -1).split(',').map(Number); return then(power(U, (x + 12) % 12), power(D, (y + 12) % 12)); })()), power(U, 0));
  const movedBy = (p) => p.map((t, i) => (t === i ? -1 : i)).filter((i) => i >= 0);
  // The swap and the three-cycle made of it.
  let swap = null, cycle = null;
  for (const a of [1, -1])
    for (const b of [1, -1])
      for (const k of [1, -1]) {
        if (cycle) continue;
        const words = ['/', textOf(a, 0), '/', textOf(-a, b), '/', textOf(0, -b), '/'];
        const p = run(words), at = movedBy(p);
        if (at.length !== 4 || at.some((s) => p[p[s]] !== s)) continue;
        const twice = [...words, textOf(k, 0), ...words, textOf(-k, 0)];
        const q = run(twice), round = movedBy(q);
        if (round.length !== 3) continue;
        const other = at.find((s) => s !== at[0] && s !== p[at[0]]);
        swap = { words, places: [at[0], p[at[0]], other, p[other]] };
        cycle = { words: twice, places: [round[0], q[round[0]], q[q[round[0]]]] };
      }
  if (!cycle) throw new Error('no cycle for the Square-2');
  // A table for some places in a row: setup[key] is the move to make first to bring them towards the
  // target's, found from the target outwards (back[m] undoes move m); far[key] counts the moves.
  const back = moves.map((m) => { const inv = new Array(PLACES); m.perm.forEach((t, i) => { inv[t] = i; }); return inv; });
  const table = (target) => {
    const n = target.length, keyOf = (list) => list.reduce((k, s) => k * PLACES + s, 0);
    const setup = new Int16Array(PLACES ** n).fill(-2), far = new Int8Array(PLACES ** n);
    const at = new Array(n), from = new Array(n);
    let front = [keyOf(target)];
    setup[front[0]] = -1;
    while (front.length) {
      const next = [];
      for (const key of front) {
        for (let i = n - 1, k = key; i >= 0; i--, k = (k - (k % PLACES)) / PLACES) at[i] = k % PLACES;
        for (let m = 0; m < moves.length; m++) {
          for (let i = 0; i < n; i++) from[i] = back[m][at[i]];
          const k = keyOf(from);
          if (setup[k] !== -2) continue;
          setup[k] = m;
          far[k] = far[key] + 1;
          next.push(k);
        }
      }
      front = next;
    }
    // The moves that bring the places listed to the target's, or null.
    const way = (list) => {
      const out = [];
      let t = list;
      if (setup[keyOf(t)] === -2) return null;
      while (setup[keyOf(t)] >= 0) {
        const m = moves[setup[keyOf(t)]];
        out.push(m);
        t = t.map((s) => m.perm[s]);
      }
      return out;
    };
    return { far: (list) => (setup[keyOf(list)] === -2 ? Infinity : far[keyOf(list)]), way };
  };
  swap.table = table(swap.places);
  cycle.table = table(cycle.places);
  prepared = { model, group, pieces, wedges, middles, place, moves, swap, cycle };
  return prepared;
}

// Layer turns that follow each other are made as one, and «/» twice is nothing.
function tidy(words) {
  const out = words.slice();
  const steps = (w) => w.slice(1, -1).split(',').map(Number);
  for (let i = 0; i < out.length - 1; ) {
    const a = out[i], b = out[i + 1];
    if (a === '/' && b === '/') out.splice(i, 2);
    else if (a !== '/' && b !== '/') {
      const [px, py] = steps(a), [x, y] = steps(b);
      const nx = signed((((px + x) % 12) + 12) % 12), ny = signed((((py + y) % 12) + 12) % 12);
      out.splice(i, 2, ...(nx || ny ? [textOf(nx, ny)] : []));
    } else { i++; continue; }
    i = Math.max(0, i - 1);
  }
  return out;
}

// state: one rotation index per piece (Twisty.state). Returns { ok, moves, stages } or { ok: false, error }.
export function solveSquare2(state) {
  const { model, group, pieces, wedges, middles, place, moves, swap, cycle } = prepare();
  try { model.setState(state); } catch { return { ok: false, error: 'state' }; }
  if (model.isSolved()) return { ok: true, moves: [], stages: [] };
  // The half of the middle on the left never moves: the puzzle is solved round it.
  const side = (i) => dot(RIGHT, carry(group[state[i]], pieces[i].home));
  const left = middles.find((i) => side(i) < -1e-6), right = middles.find((i) => side(i) > 1e-6);
  if (left === undefined || right === undefined) return { ok: false, error: 'state' };
  const g0 = state[left];
  const at = new Array(PLACES).fill(-1); // at[place]: the place its piece belongs in
  for (const i of wedges) {
    const s = place[i][state[i]];
    if (at[s] !== -1) return { ok: false, error: 'state' };
    at[s] = place[i][g0];
  }
  const words = [];
  const make = (m) => {
    words.push(m.text);
    const next = new Array(PLACES);
    for (let s = 0; s < PLACES; s++) next[m.perm[s]] = at[s];
    for (let s = 0; s < PLACES; s++) at[s] = next[s];
  };
  const slash = moves.find((m) => m.slash), up = moves.find((m) => m.x === 1 && m.y === 0);
  // 1. the middle
  if (state[right] !== g0) make(slash);
  // 2. the parity
  const odd = () => {
    const seen = new Array(PLACES).fill(false);
    let swaps = 0;
    for (let s = 0; s < PLACES; s++) for (let t = s; !seen[t]; t = at[t]) { seen[t] = true; if (t !== s) swaps++; }
    return swaps % 2 === 1;
  };
  if (odd()) make(up);
  // 3. the pieces. A pair is a place and the place its piece belongs in: swapped, that piece is right
  //    (and both are when each holds the other's). Two pairs with no place in common are swapped at
  //    once, the two whose way to the swap's places is shortest; three places left going round end it.
  const undo = (m) => (m.slash ? m : moves.find((o) => !o.slash && (o.x + m.x) % 12 === 0 && (o.y + m.y) % 12 === 0));
  const made = (op, places) => {
    const there = op.table.way(places);
    if (!there) return false;
    for (const m of there) make(m);
    for (const w of op.words) make(moves.find((m) => m.text === w));
    for (const m of there.slice().reverse()) make(undo(m));
    return true;
  };
  for (let guard = 0; guard < 40; guard++) {
    const pairs = [];
    for (let s = 0; s < PLACES; s++) if (at[s] !== s && !(at[at[s]] === s && at[s] < s)) pairs.push([s, at[s], at[at[s]] === s ? 2 : 1]);
    if (!pairs.length) break;
    let best = null;
    for (let i = 0; i < pairs.length; i++)
      for (let j = i + 1; j < pairs.length; j++) {
        const [a, b, g] = pairs[i], [c, d, h] = pairs[j];
        if (a === c || a === d || b === c || b === d) continue;
        for (const list of [[a, b, c, d], [b, a, c, d], [a, b, d, c], [b, a, d, c], [c, d, a, b], [d, c, a, b], [c, d, b, a], [d, c, b, a]]) {
          const cost = swap.table.far(list) - 2 * (g + h);
          if (!best || cost < best.cost) best = { op: swap, list, cost };
        }
      }
    if (!best) {
      // Three places going round: a's piece belongs in b, b's in c, c's in a.
      const [a, b] = pairs[0], c = at[b];
      if (at[c] !== a) return { ok: false, error: 'search' };
      for (const list of [[a, b, c], [b, c, a], [c, a, b]]) {
        const cost = cycle.table.far(list);
        if (!best || cost < best.cost) best = { op: cycle, list, cost };
      }
    }
    if (!made(best.op, best.list)) return { ok: false, error: 'search' };
  }
  if (at.some((s, i) => s !== i)) return { ok: false, error: 'search' };
  const out = tidy(words);
  try { for (const w of out) model.apply(w); } catch { return { ok: false, error: 'check' }; }
  if (!model.isSolved()) return { ok: false, error: 'check' };
  return { ok: true, moves: out, stages: [{ label: 'Parçalar', count: out.length }] };
}
