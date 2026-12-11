// Puzzles that are not layers of a cube: a solid, some flat cuts through it, and turns that carry
// everything on one side of a cut round the cut's own axis (Pyraminx, Skewb, Dino, small cuboids).
// Pieces are whatever the cuts leave of the solid. A piece's state is the rotation it has had, kept
// as an index into the finite group of rotations the turns can make.
// The proportions are drawn here by eye, not measured from the toys.

import { cell } from './shapes.js';

const S3 = 1 / Math.sqrt(3);
const box = (hx, hy, hz) => [
  { n: [1, 0, 0], d: hx, color: 'R' }, { n: [-1, 0, 0], d: hx, color: 'O' },
  { n: [0, 1, 0], d: hy, color: 'W' }, { n: [0, -1, 0], d: hy, color: 'Y' },
  { n: [0, 0, 1], d: hz, color: 'G' }, { n: [0, 0, -1], d: hz, color: 'B' },
];
const CORNERS = [[1, 1, 1], [1, 1, -1], [1, -1, 1], [-1, 1, 1], [-1, -1, -1], [-1, -1, 1], [-1, 1, -1], [1, -1, -1]];
const cornerName = ([x, y, z]) => (y > 0 ? 'U' : 'D') + (z > 0 ? 'F' : 'B') + (x > 0 ? 'R' : 'L');
const cornerText = ([x, y, z]) => (y > 0 ? 'üst' : 'alt') + '-' + (z > 0 ? 'ön' : 'arka') + '-' + (x > 0 ? 'sağ' : 'sol');

// Pyraminx: a point up, one face to the front. Its four points, as directions from the middle.
const A = Math.sqrt(2 / 3), B = Math.SQRT2 / 3;
const TIP = { U: [0, 1, 0], L: [-A, -1 / 3, B], R: [A, -1 / 3, B], B: [0, -1 / 3, -2 * B] };
const TIP_TEXT = {
  U: ['Üst köşeyi iki katmanıyla', 'Üst köşenin yalnızca ucunu'], L: ['Sol köşeyi iki katmanıyla', 'Sol köşenin yalnızca ucunu'],
  R: ['Sağ köşeyi iki katmanıyla', 'Sağ köşenin yalnızca ucunu'], B: ['Arka köşeyi iki katmanıyla', 'Arka köşenin yalnızca ucunu'],
};
const PR = 0.95; // from the middle to a face; a point is three times as far

// Skewb: four cuts through the middle, each halfway between two opposite corners.
const skewbTurns = (what) => Object.fromEntries(CORNERS.map((c, i) => [cornerName(c), {
  cut: i % 4, side: i < 4 ? 1 : -1, order: 3, steps: [1, -1], text: [what, cornerText(c)],
}]));
const skewbCuts = CORNERS.slice(0, 4).map((c) => ({ n: c.map((v) => v * S3), d: 0 }));
const fill = (text, vars = {}) => text.replace(/\{(\w+)\}/g, (all, name) => (name in vars ? vars[name] : all));
const quarter = (cut, side, text) => ({ cut, side, order: 4, steps: [1, -1, 2], text });
const half = (cut, side, text) => ({ cut, side, order: 4, steps: [2], text });

// Faces all round: [name, direction (az: degrees from the front towards the right, up: height of
// the unit normal), colour, text]. Megaminx and Kilominx: a dodecahedron with a face up.
const UP5 = 1 / Math.sqrt(5), UP3 = 1 / 3;
const DODECA = [
  ['U', 0, 1, 'W', 'Üst yüzü'], ['F', 0, UP5, 'G', 'Ön yüzü'], ['R', 72, UP5, 'R', 'Sağ yüzü'],
  ['BR', 144, UP5, 'B', 'Arka-sağ yüzü'], ['BL', 216, UP5, 'Y', 'Arka-sol yüzü'], ['L', 288, UP5, 'P', 'Sol yüzü'],
  ['DR', 36, -UP5, 'O', 'Alt-sağ yüzü'], ['DBR', 108, -UP5, 'N', 'Alt-arka-sağ yüzü'], ['B', 180, -UP5, 'L', 'Arka yüzü'],
  ['DBL', 252, -UP5, 'K', 'Alt-arka-sol yüzü'], ['DL', 324, -UP5, 'C', 'Alt-sol yüzü'], ['D', 0, -1, 'E', 'Alt yüzü'],
];
// FTO: an octahedron with a face up; U, F, BR, BL meet the top face, R, B, L the bottom one.
const OCTA = [
  ['U', 0, 1, 'W', 'Üst yüzü'], ['F', 0, UP3, 'R', 'Ön yüzü'], ['BR', 120, UP3, 'E', 'Arka-sağ yüzü'],
  ['BL', 240, UP3, 'B', 'Arka-sol yüzü'], ['R', 60, -UP3, 'G', 'Sağ yüzü'], ['B', 180, -UP3, 'O', 'Arka yüzü'],
  ['L', 300, -UP3, 'P', 'Sol yüzü'], ['D', 0, -1, 'Y', 'Alt yüzü'],
];
const normal = ([, az, up]) => {
  const a = (az * Math.PI) / 180, s = Math.sqrt(Math.max(0, 1 - up * up));
  return [s * Math.sin(a), up, s * Math.cos(a)];
};
const facesOf = (list, d) => list.map((f) => ({ n: normal(f), d, color: f[3] }));
const faceTurns = (list, order, steps) => Object.fromEntries(list.map((f, i) => [f[0], { cut: i, side: 1, order, steps, text: f[4] }]));
// Every name but those of the faces round one corner (the corner then never moves).
const allBut = (list, held) => list.map((f) => f[0]).filter((name) => !held.includes(name));

const MEGA_R = 1.25, KILO_R = 1.1, FTO_R = 1;
// A Megaminx cut shows on each neighbouring face as a line 0.3 of the way from its middle to the
// edge; cos θ = 1/√5 between neighbouring faces, sin θ = 2/√5.
const MEGA_CUT = MEGA_R * (0.3 * 2 * UP5 + UP5);

// Kilominx: corners only, each the part of the solid nearer its own point than any other, so each
// face shows five kites. A cut only says which corners a turn carries.
function kiloPieces() {
  const solid = facesOf(DODECA, KILO_R);
  const points = [];
  for (const f of cell(solid)) for (const p of f.points) if (!points.some((q) => near(p, q))) points.push(p);
  return points.map((v) => points.filter((w) => w !== v).map((w) => {
    const n = w.map((x, i) => x - v[i]), len = Math.hypot(...n);
    return { n: n.map((x) => x / len), d: 0, color: null };
  }));
}

// label, size (for the camera), planes (the solid: n·p ≤ d, with a colour), cuts ({ n, d }),
// turns: name → { cut, side (+1: what lies beyond the cut, −1: what lies before it), order (turns
//   to a full circle), steps (which of 1, −1, 2 can be made), text },
// look: what the turn is seen from, solve: the turns the solver uses, loose: turns of pieces that
// are put right one by one at the end.
export const TWISTY = {
  pyraminx: {
    label: 'Pyraminx', size: 3.5, look: 'o köşeye bakarak',
    planes: [['B', 'G'], ['U', 'Y'], ['L', 'B'], ['R', 'R']].map(([v, color]) => ({ n: TIP[v].map((x) => -x), d: PR, color })),
    cuts: [...'ULRB'].flatMap((v) => [{ n: TIP[v], d: PR / 3 }, { n: TIP[v], d: PR * 5 / 3 }]),
    turns: Object.fromEntries([...'ULRB'].flatMap((v, i) => [
      [v, { cut: i * 2, side: 1, order: 3, steps: [1, -1], text: TIP_TEXT[v][0] }],
      [v.toLowerCase(), { cut: i * 2 + 1, side: 1, order: 3, steps: [1, -1], text: TIP_TEXT[v][1] }],
    ])),
    solve: ['U', 'L', 'R', 'B'], loose: ['u', 'l', 'r', 'b'],
  },
  skewb: {
    label: 'Skewb', size: 3, look: 'o köşeye bakarak',
    planes: box(1.5, 1.5, 1.5), cuts: skewbCuts, turns: skewbTurns('{c} köşenin çevresindeki yarıyı'),
    solve: CORNERS.slice(0, 4).map(cornerName), loose: [],
  },
  diamond: {
    label: 'Skewb Diamond', size: 3.2, look: 'o yüze bakarak',
    planes: CORNERS.map((c, i) => ({ n: c.map((v) => v * S3), d: 2.3 * S3, color: 'WRGOYBPK'[i] })),
    cuts: skewbCuts, turns: skewbTurns('{c} yüzün çevresindeki yarıyı'),
    solve: CORNERS.slice(0, 4).map(cornerName), loose: [],
  },
  dino: {
    label: 'Dino', size: 3, look: 'o köşeye bakarak',
    planes: box(1.5, 1.5, 1.5),
    cuts: CORNERS.map((c) => ({ n: c.map((v) => v * S3), d: 1.5 * S3 })),
    turns: Object.fromEntries(CORNERS.map((c, i) => [cornerName(c), {
      cut: i, side: 1, order: 3, steps: [1, -1], text: ['{c} köşeyi üç parçasıyla', cornerText(c)],
    }])),
    // The edge between the two corners left out stays where it is.
    solve: CORNERS.filter((c) => !(c[1] < 0 && c[2] < 0)).map(cornerName), loose: [],
  },
  tower: {
    label: '2x2x3', size: 3, look: 'o yüze bakarak',
    planes: box(1, 1.5, 1),
    cuts: [{ n: [0, 1, 0], d: 0.5 }, { n: [0, 1, 0], d: -0.5 }, { n: [1, 0, 0], d: 0 }, { n: [0, 0, 1], d: 0 }],
    turns: {
      U: quarter(0, 1, 'Üst katmanı'), D: quarter(1, -1, 'Alt katmanı'),
      R: half(2, 1, 'Sağ yarıyı'), L: half(2, -1, 'Sol yarıyı'), F: half(3, 1, 'Ön yarıyı'), B: half(3, -1, 'Arka yarıyı'),
    },
    solve: ['U', 'D', 'R', 'F'], loose: [],
  },
  floppy: {
    label: '1x3x3 (Floppy)', size: 3, look: 'o yüze bakarak',
    planes: box(1.5, 0.5, 1.5),
    cuts: [{ n: [1, 0, 0], d: 0.5 }, { n: [1, 0, 0], d: -0.5 }, { n: [0, 0, 1], d: 0.5 }, { n: [0, 0, 1], d: -0.5 }],
    turns: { R: half(0, 1, 'Sağ sırayı'), L: half(1, -1, 'Sol sırayı'), F: half(2, 1, 'Ön sırayı'), B: half(3, -1, 'Arka sırayı') },
    solve: ['R', 'L', 'F', 'B'], loose: [],
  },
  // The three below are far too big for the shortest-way search: big: true puts their pieces right
  // three at a time (solver/twisty.js).
  fto: {
    label: 'FTO', size: 3.6, look: 'o yüze bakarak', big: true,
    planes: facesOf(OCTA, FTO_R), cuts: facesOf(OCTA, FTO_R / 3).map(({ n, d }) => ({ n, d })),
    turns: faceTurns(OCTA, 3, [1, -1]), solve: OCTA.map((f) => f[0]), loose: [],
  },
  megaminx: {
    label: 'Megaminx', size: 3.5, look: 'o yüze bakarak', big: true,
    planes: facesOf(DODECA, MEGA_R), cuts: facesOf(DODECA, MEGA_CUT).map(({ n, d }) => ({ n, d })),
    turns: faceTurns(DODECA, 5, [1, -1, 2, -2]), solve: DODECA.map((f) => f[0]), loose: [],
  },
  kilominx: {
    label: 'Kilominx', size: 3.1, look: 'o yüze bakarak', big: true,
    planes: facesOf(DODECA, KILO_R), pieces: kiloPieces, cuts: facesOf(DODECA, 0.4 * KILO_R).map(({ n, d }) => ({ n, d })),
    turns: faceTurns(DODECA, 5, [1, -1, 2, -2]),
    // The corner of D, DBL and DL is held still, so the puzzle cannot end up solved but turned.
    solve: allBut(DODECA, ['D', 'DBL', 'DL']), loose: [],
  },
};

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const near = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 1e-6);
// Matrices are nine numbers, row by row.
const times = (a, b) => {
  const out = new Array(9);
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) out[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j];
  return out;
};
const carry = (m, v) => [dot(m.slice(0, 3), v), dot(m.slice(3, 6), v), dot(m.slice(6, 9), v)];
function rotation([x, y, z], angle) {
  const c = Math.cos(angle), s = Math.sin(angle), t = 1 - c;
  return [t * x * x + c, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, t * y * y + c, t * y * z - s * x,
    t * x * z - s * y, t * y * z + s * x, t * z * z + c];
}
const SUFFIX = { 1: '', '-1': "'", 2: '2', '-2': "2'" };
// A turn of k units (of order) as the step it is written with: 1, −1, 2 or −2.
export const stepOf = (k, order) => {
  const s = ((k % order) + order) % order;
  return s === 0 ? 0 : s * 2 <= order ? s : s - order;
};

// Everything about a puzzle that does not change while it is played, worked out once:
//   group: the rotations, mul[a][b]: index of group[a]·group[b]
//   pieces: [{ home, faces, colored, loose, canon }] — canon[r]: one index for all rotations that
//     leave the piece looking the same as r does
//   turns: name → { ...definition, dir (axis, pointing away from the middle of what turns),
//     g: step → rotation index, hit[piece][r]: does the turn carry the piece standing at r }
const built = new Map();
function build(name) {
  if (built.has(name)) return built.get(name);
  const def = TWISTY[name];
  const pieces = [];
  // The cells the cuts leave, one cut at a time so an empty part is not cut again; in the order of
  // which side of each cut they lie (bit i: beyond cut i or not).
  let parts = [{ sides: [], bits: 0 }];
  if (!def.pieces)
    def.cuts.forEach((cut, i) => {
      parts = parts.flatMap((part) => [0, 1].map((flip) => ({
        sides: [...part.sides, flip ? { n: cut.n.map((v) => -v), d: -cut.d, color: null } : { n: cut.n, d: cut.d, color: null }],
        bits: part.bits | (flip << i),
      })).filter((p) => cell([...def.planes, ...p.sides]).length));
    });
  const sideLists = def.pieces ? def.pieces() : parts.sort((a, b) => a.bits - b.bits).map((p) => p.sides);
  for (const sides of sideLists) {
    const faces = cell([...def.planes, ...sides]);
    if (!faces.length) continue;
    const points = faces.flatMap((f) => f.points);
    const home = points.reduce((sum, p) => sum.map((v, i) => v + p[i] / points.length), [0, 0, 0]);
    pieces.push({ home, faces, colored: faces.some((f) => f.color) });
  }
  const turns = {};
  for (const [key, t] of Object.entries(def.turns)) {
    const cut = def.cuts[t.cut];
    turns[key] = { ...t, dir: cut.n.map((v) => v * t.side), unit: (2 * Math.PI) / t.order };
  }
  const group = [[1, 0, 0, 0, 1, 0, 0, 0, 1]];
  const index = (m) => group.findIndex((g) => near(g, m));
  for (let i = 0; i < group.length; i++)
    for (const t of Object.values(turns)) {
      const m = times(rotation(t.dir, t.steps.includes(1) ? t.unit : 2 * t.unit), group[i]);
      if (index(m) < 0) group.push(m);
    }
  const mul = group.map((a) => group.map((b) => index(times(a, b))));
  for (const t of Object.values(turns)) {
    // A turn as it is written is clockwise for someone looking at it from outside.
    t.g = Object.fromEntries(t.steps.map((step) => [step, index(rotation(t.dir, -step * t.unit))]));
    const cut = def.cuts[t.cut];
    t.hit = pieces.map((p) => group.map((g) => t.side * (dot(cut.n, carry(g, p.home)) - cut.d) > 1e-6));
  }
  for (const [i, p] of pieces.entries()) {
    const colored = p.faces.filter((f) => f.color);
    const stays = group.map((g) => near(carry(g, p.home), p.home)
      && colored.every((f) => colored.some((o) => o.color === f.color && near(carry(g, f.normal), o.normal))));
    p.canon = group.map((_, r) => Math.min(...group.map((__, s) => (stays[s] ? mul[r][s] : Infinity))));
    p.loose = def.loose.some((key) => turns[key].hit[i][0]);
  }
  const all = { def, group, mul, pieces, turns };
  built.set(name, all);
  return all;
}

export class Twisty {
  constructor(name) {
    if (!TWISTY[name]) throw new Error('Unknown puzzle: ' + name);
    this.kind = name;
    this.twisty = true;
    this.n = 0; // not a cube of some size
    this.built = build(name);
    this.def = this.built.def;
    this.cubies = this.built.pieces.map((p) => ({ home: p.home, faces: p.faces, stickers: [], r: 0, m: this.built.group[0] }));
  }

  reset() { return this.setState(this.cubies.map(() => 0)); }

  // One rotation index per piece, in the order of cubies.
  get state() { return this.cubies.map((c) => c.r); }
  setState(list) {
    const { group } = this.built;
    if (!Array.isArray(list) || list.length !== this.cubies.length || list.some((r) => !group[r])) throw new Error('Bad state');
    this.cubies.forEach((c, i) => { c.r = list[i]; c.m = group[c.r]; });
    return this;
  }
  facelets() { return this.state; }

  position(cubie) { return carry(cubie.m, cubie.home); }

  // "U", "U'", "U2", "U2'" → { turn, step, g, dir, angle, text }; throws on a turn the puzzle does not have.
  parse(text) {
    const m = /^(.+?)(2'|2|')?$/.exec(String(text).trim());
    const t = m && this.built.turns[m[1]];
    const step = m && ({ 2: 2, "2'": -2, "'": -1 }[m[2]] || 1);
    if (!t || !t.steps.includes(step)) throw new Error('Bad move: ' + text);
    return { turn: m[1], step, g: t.g[step], dir: t.dir, angle: -step * t.unit, text: m[1] + SUFFIX[step] };
  }

  affected(move) {
    const hit = this.built.turns[move.turn].hit;
    return this.cubies.filter((c, i) => hit[i][c.r]);
  }

  applyParsed(move) {
    const { turns, mul, group } = this.built;
    const hit = turns[move.turn].hit;
    this.cubies.forEach((c, i) => {
      if (!hit[i][c.r]) return;
      c.r = mul[move.g][c.r];
      c.m = group[c.r];
    });
    return this;
  }

  apply(text) {
    for (const m of String(text).trim().split(/\s+/).filter(Boolean)) this.applyParsed(this.parse(m));
    return this;
  }

  // Every face one colour. The puzzle may have been turned over as a whole on the way.
  isSolved() {
    const { group, pieces } = this.built;
    return group.some((_, g) => this.cubies.every((c, i) => !pieces[i].colored || pieces[i].canon[c.r] === pieces[i].canon[g]));
  }

  // Every move there is, as text.
  moves() {
    return Object.entries(this.built.turns).flatMap(([key, t]) => t.steps.map((step) => key + SUFFIX[step]));
  }

  scramble(length = 25) {
    const keys = Object.keys(this.built.turns);
    const out = [];
    let last = '';
    while (out.length < length) {
      const key = keys[Math.floor(Math.random() * keys.length)];
      if (key === last) continue;
      last = key;
      const steps = this.built.turns[key].steps;
      out.push(key + SUFFIX[steps[Math.floor(Math.random() * steps.length)]]);
    }
    return out;
  }

  // What a turn does, in words. The words are Turkish and each is a whole text with {parts}; say
  // gives a text in another language (the app's i18n), and without one the Turkish is filled in.
  // A turn's text is what is turned, or [what is turned with {c} in it, the corner's three words].
  describe(text, say = fill) {
    let move;
    try { move = this.parse(text); } catch { return String(text); }
    const t = this.built.turns[move.turn];
    const degrees = Math.round(Math.abs(move.step) * 360 / t.order);
    const how = degrees === 180 ? say('yarım tur çevir (180°)')
      : say(move.step < 0 ? 'saat yönünün tersine çevir ({d}°)' : 'saat yönünde çevir ({d}°)', { d: degrees });
    const [what, at] = [].concat(t.text);
    const out = say('{what}, {look} {how}', { what: say(what, { c: at ? at.split('-').map((w) => say(w)).join('-') : '' }), look: say(this.def.look), how });
    return out.charAt(0).toUpperCase() + out.slice(1);
  }

  // The turns that would carry this piece as it stands now, the ones moving fewest pieces first:
  // [{ turn, dir, unit }] — unit is the smallest angle that turn can be made by.
  grips(cubie) {
    const i = this.cubies.indexOf(cubie);
    return Object.entries(this.built.turns)
      .filter(([, t]) => t.hit[i][cubie.r])
      .map(([key, t]) => ({
        turn: key, dir: t.dir, unit: t.steps.includes(1) ? t.unit : 2 * t.unit,
        count: this.cubies.filter((c, j) => t.hit[j][c.r]).length,
      }))
      .sort((a, b) => a.count - b.count);
  }

  // The move that turning a grip by k of its units (anticlockwise seen from outside) comes to;
  // null when that is no move at all.
  gripMove(grip, k) {
    const t = this.built.turns[grip.turn];
    const step = stepOf(-k * Math.round(grip.unit / t.unit), t.order);
    if (!step) return null;
    const name = grip.turn + SUFFIX[step];
    try { return this.parse(name); } catch { return null; }
  }
}
