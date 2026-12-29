// Rubik's Clock: nine clock faces on each side and four pins. A move sets some pins up and turns a
// wheel; every dial tied to an up pin's corner turns on the side in front, and the four corner dials
// are geared through to the back, so the corner dial behind turns the other way. The moves are
// written as the WCA writes them: the pins up (UR, DR, DL, UL, U, R, D, L, ALL), how many hours
// and which way (UR3+ clockwise, UR2- the other way), and y2 to turn the clock over.
//
// The model keeps the hour of every dial: cubies 0..8 the front dials and 9..17 the back dials, each
// side read row by row as seen from that side, and cubie 18 the frame, whose r says which side is in
// front (0 the front, 1 the back). It answers to the same calls as a puzzle of twisty.js, so the
// app's buttons, timer, undo and lessons can turn it; it is drawn by view3d.js (buildClock).

export const CLOCK = {
  label: "Rubik's Clock",
  size: 2.6,
  look: 'önden bakarak',
};

const HOUR = Math.PI / 6;
// The dials each corner's wheel turns on its side, as read from that side.
const BLOCKS = { UL: [0, 1, 3, 4], UR: [1, 2, 4, 5], DL: [3, 4, 6, 7], DR: [4, 5, 7, 8] };
const CORNER = { UL: 0, UR: 2, DL: 6, DR: 8 };
// The same corner seen from the other side: left and right change places.
const TWIN = { 0: 2, 2: 0, 6: 8, 8: 6 };
export const PIN_SETS = {
  UR: ['UR'], DR: ['DR'], DL: ['DL'], UL: ['UL'],
  U: ['UL', 'UR'], R: ['UR', 'DR'], D: ['DL', 'DR'], L: ['UL', 'DL'], ALL: ['UL', 'UR', 'DL', 'DR'],
};
export const CLOCK_ORDER = ['UR', 'DR', 'DL', 'UL', 'U', 'R', 'D', 'L', 'ALL'];
// The WCA's order: nine moves on the front, the clock turned over, five on the back.
const BACK_ORDER = ['U', 'R', 'D', 'L', 'ALL'];
const STEPS = [1, 2, 3, 4, 5, 6, -1, -2, -3, -4, -5];
const SPACING = 1.3, DEPTH = 0.32;

const mod12 = (v) => ((v % 12) + 12) % 12;
const fill = (text, vars = {}) => text.replace(/\{(\w+)\}/g, (all, name) => (name in vars ? vars[name] : all));
const turnZ = (a) => { const c = Math.cos(a), s = Math.sin(a); return [c, -s, 0, s, c, 0, 0, 0, 1]; };
const ONE = [1, 0, 0, 0, 1, 0, 0, 0, 1];
// The clock turned over: half a turn about the vertical.
const OVER = [-1, 0, 0, 0, 1, 0, 0, 0, -1];
const times = (a, b) => [0, 1, 2].flatMap((r) => [0, 1, 2].map((k) => a[r * 3] * b[k] + a[r * 3 + 1] * b[3 + k] + a[r * 3 + 2] * b[6 + k]));

// The dials a move changes on the side in front, and the corner dials behind it, with how much.
function effect(pins) {
  const front = [...new Set(pins.flatMap((p) => BLOCKS[p]))];
  const back = pins.map((p) => TWIN[CORNER[p]]);
  return { front, back };
}

export const PIN_WORDS = {
  UR: 'Sağ üst pim yukarıda', DR: 'Sağ alt pim yukarıda', DL: 'Sol alt pim yukarıda', UL: 'Sol üst pim yukarıda',
  U: 'Üstteki iki pim yukarıda', R: 'Sağdaki iki pim yukarıda', D: 'Alttaki iki pim yukarıda', L: 'Soldaki iki pim yukarıda',
  ALL: 'Dört pim de yukarıda',
};

export class Clock {
  constructor() {
    this.kind = 'clock';
    this.twisty = true;
    this.clock = this.alone = true; // alone: a model and a solver of its own
    this.n = 0;
    // Each turn as a twisty puzzle's: the undo and lesson code reads its order and steps.
    const turns = Object.fromEntries(CLOCK_ORDER.map((key) => [key, { unit: HOUR, order: 12, steps: STEPS, text: PIN_WORDS[key] }]));
    turns.y2 = { unit: Math.PI, order: 2, steps: [1], text: 'Saati ters çevir' };
    this.def = { ...CLOCK, turns };
    this.built = { def: this.def, turns };
    this.cubies = [];
    for (let side = 0; side < 2; side++)
      for (let i = 0; i < 9; i++) {
        const x = ((i % 3) - 1) * SPACING * (side ? -1 : 1), y = (1 - Math.floor(i / 3)) * SPACING;
        this.cubies.push({ home: [x, y, side ? -DEPTH : DEPTH], side, dial: i, faces: [], stickers: [], r: 0, m: ONE });
      }
    this.cubies.push({ home: [0, 0, 0], frame: true, faces: [], stickers: [], r: 0, m: ONE });
  }

  get flip() { return this.cubies[18].r; }
  dial(side, i) { return this.cubies[side * 9 + i]; }

  reset() { return this.setState(this.cubies.map(() => 0)); }
  get state() { return this.cubies.map((c) => c.r); }
  setState(list) {
    if (!Array.isArray(list) || list.length !== 19 || list.some((r, i) => !Number.isInteger(r) || r < 0 || r > (i === 18 ? 1 : 11))) throw new Error('Bad state');
    this.cubies.forEach((c, i) => { c.r = list[i]; });
    for (const c of this.cubies) this.place(c);
    return this;
  }
  // A dial's hand: turned clockwise as seen from its own side by its hours, and with the whole clock
  // when it is turned over (m is how the piece stands in space, as a cubie's is).
  place(c) {
    const over = this.flip ? OVER : ONE;
    c.m = c.frame ? over : times(over, turnZ((c.side ? 1 : -1) * c.r * HOUR));
  }
  facelets() { return this.state; }
  position(cubie) { return cubie.home; }

  moveText(turn, step) {
    if (turn === 'y2') return 'y2';
    return turn + Math.abs(step) + (step < 0 ? '-' : '+');
  }

  // "UR3+", "ALL2-", "y2" → { turn, step, text, pins } (0 hours, as a WCA scramble may write, turns nothing).
  parse(text) {
    const s = String(text).trim();
    if (s === 'y2') return { turn: 'y2', step: 1, flip: true, text: 'y2' };
    const m = /^(UR|DR|DL|UL|U|R|D|L|ALL)([0-6])([+-])$/.exec(s);
    if (!m) throw new Error('Bad move: ' + text);
    const step = Number(m[2]) * (m[3] === '-' ? -1 : 1);
    return { turn: m[1], step, pins: PIN_SETS[m[1]], text: m[1] + m[2] + m[3] };
  }

  allowed() { return true; }

  // The dials a move turns as the clock stands (which side is in front decides), or every piece for y2.
  affected(move) {
    if (move.flip) return this.cubies.slice();
    if (!move.step) return [];
    const side = this.flip, { front, back } = effect(move.pins);
    return [...front.map((i) => this.dial(side, i)), ...back.map((i) => this.dial(1 - side, i))];
  }
  // How far the hands a move turns go, about the clock's own axis (all of them alike: the dials behind
  // turn the other way as seen from behind, which is the same way in space).
  angleOf(move) { return (this.flip ? 1 : -1) * move.step * HOUR; }

  applyParsed(move) {
    if (move.flip) {
      this.cubies[18].r ^= 1;
      for (const c of this.cubies) this.place(c);
      return this;
    }
    const side = this.flip, { front, back } = effect(move.pins);
    for (const i of front) this.dial(side, i).r = mod12(this.dial(side, i).r + move.step);
    for (const i of back) this.dial(1 - side, i).r = mod12(this.dial(1 - side, i).r - move.step);
    for (const c of this.cubies) this.place(c);
    return this;
  }

  apply(text) {
    for (const m of String(text).trim().split(/\s+/).filter(Boolean)) this.applyParsed(this.parse(m));
    return this;
  }

  // Every dial at twelve, whichever side is in front.
  isSolved() { return this.cubies.every((c) => c.frame || c.r === 0); }

  handMoves() { return this.moves(); }
  mix() { return this.scramble(); }
  moves() { return [...CLOCK_ORDER.flatMap((key) => STEPS.map((step) => this.moveText(key, step))), 'y2']; }

  // A WCA scramble: each of the fourteen moves by a random number of hours (0 too), the clock
  // turned over between them.
  scramble() {
    for (let tries = 0; ; tries++) {
      const hours = () => Math.floor(Math.random() * 12) - 5;
      const out = [...CLOCK_ORDER.map((key) => this.moveText(key, hours())), 'y2', ...BACK_ORDER.map((key) => this.moveText(key, hours()))]
        .map((text) => text.replace(/^(\w+)0-$/, '$10+'));
      if (tries >= 20 || !new Clock().setState(this.state).apply(out.join(' ')).isSolved()) return out;
    }
  }

  describe(text, say = fill) {
    let move;
    try { move = this.parse(text); } catch { return String(text); }
    if (move.flip) return say('Saati ters çevir: arka yüz öne gelir');
    const k = Math.abs(move.step);
    return say(move.step < 0 ? '{pins}: bir çarkı saat yönünün tersine {k} saat çevir ({d}°)' : '{pins}: bir çarkı saat yönünde {k} saat çevir ({d}°)',
      { pins: say(PIN_WORDS[move.turn]), k, d: k * 30 });
  }

  // No turn is pulled by a drag: the dials are turned with the buttons.
  grips() { return []; }

  // The fewest moves of the WCA's fourteen (the clock turned over between nine and five) that set
  // every dial to twelve; the order is tried from either side in front, and the shorter kept.
  solve() {
    if (this.isSolved()) return { ok: true, moves: [], stages: [] };
    const ways = [0, 1].map((first) => planFrom(this, first)).filter(Boolean);
    if (!ways.length) return { ok: false, error: 'unreachable' };
    ways.sort((a, b) => a.length - b.length);
    return { ok: true, moves: ways[0], stages: [] };
  }
}

// The moves of the WCA order from the side first in front, solved as equations in hours mod 12: the
// nine dials of that side and the five middle dials of the other (its corners are the same gears).
function planFrom(clock, first) {
  const now = clock.flip, other = 1 - first;
  const coords = [...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => [first, i]), ...[1, 3, 4, 5, 7].map((i) => [other, i])];
  const at = (side, i) => coords.findIndex(([s, j]) => s === side && j === i);
  const columns = [...CLOCK_ORDER.map((key) => [first, key]), ...BACK_ORDER.map((key) => [other, key])].map(([side, key]) => {
    const col = new Array(14).fill(0), { front, back } = effect(PIN_SETS[key]);
    for (const i of front) { const k = at(side, i); if (k >= 0) col[k] += 1; }
    for (const i of back) { const k = at(1 - side, i); if (k >= 0) col[k] -= 1; }
    return col;
  });
  // The corners behind must agree with the corners in front (they are one gear each).
  for (const i of [0, 2, 6, 8]) if (mod12(clock.dial(first, i).r + clock.dial(other, TWIN[i]).r) !== 0) return null;
  const want = coords.map(([side, i]) => mod12(-clock.dial(side, i).r));
  const x = solveMod12(columns, want);
  if (!x) return null;
  const hours = x.map((v) => (v > 6 ? v - 12 : v));
  const moves = [];
  if (now !== first) moves.push('y2');
  CLOCK_ORDER.forEach((key, j) => { if (hours[j]) moves.push(clock.moveText(key, hours[j])); });
  const later = BACK_ORDER.map((key, j) => [key, hours[9 + j]]).filter(([, h]) => h);
  if (later.length) moves.push('y2', ...later.map(([key, h]) => clock.moveText(key, h)));
  return moves;
}

// A x = b mod 12 (A given by columns), solved mod 4 and mod 3 and put together; null if it has no
// single answer.
function solveMod12(columns, b) {
  const a4 = solveModP(columns, b, 4), a3 = solveModP(columns, b, 3);
  if (!a4 || !a3) return null;
  return a4.map((v, i) => (9 * v + 4 * a3[i]) % 12);
}
function solveModP(columns, b, p) {
  const n = b.length, md = (v) => ((v % p) + p) % p;
  const unit = (v) => (p === 4 ? v % 2 === 1 : v !== 0);
  const inv = (v) => v; // 1 and 3 mod 4, 1 and 2 mod 3 are their own inverses
  const rows = b.map((v, r) => [...columns.map((col) => md(col[r])), md(v)]);
  for (let c = 0; c < n; c++) {
    const r = rows.findIndex((row, i) => i >= c && unit(row[c]));
    if (r < 0) return null;
    [rows[c], rows[r]] = [rows[r], rows[c]];
    const k = inv(rows[c][c]);
    rows[c] = rows[c].map((v) => md(v * k));
    for (let i = 0; i < n; i++) {
      if (i === c || !rows[i][c]) continue;
      const f = rows[i][c];
      rows[i] = rows[i].map((v, j) => md(v - f * rows[c][j]));
    }
  }
  return rows.map((row) => row[n]);
}
