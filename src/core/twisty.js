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
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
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
// Gigaminx: two cuts under each face, 0.46 and 0.3 of the way (an edge then reads corner, wing,
// middle, wing, corner in near equal parts). A face turns alone ("U") or with the layer under it
// ("Uw"), as the toy is written.
const GIGA_R = 1.4;
const gigaCut = (t) => GIGA_R * (t * 2 * UP5 + UP5);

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

// Master Kilominx: each corner of a Kilominx cut once more under each of its three faces, into a
// corner, three wings and three inner pieces (and a part inside that is never seen).
const MKILO_CUT = 0.72;
function masterKiloPieces() {
  const cuts = facesOf(DODECA, MKILO_CUT * KILO_R);
  return kiloPieces().flatMap((sides) => {
    const at = sides.reduce((sum, s) => sum.map((v, i) => v - s.n[i]), [0, 0, 0]);
    const own = cuts.map((c) => [dot(c.n, at), c]).sort((a, b) => b[0] - a[0]).slice(0, 3).map(([, c]) => c);
    return [7, 6, 5, 3, 4, 2, 1].map((bits) => [...sides, ...own.map(({ n, d }, i) => (bits & (1 << i)
      ? { n: n.map((v) => -v), d: -d, color: null } : { n, d, color: null }))]);
  });
}

// Square-1: a cube cut into a thin middle layer and two thick ones; each thick layer is cut from the
// axis into kites (corners, 60°) and wedges (edges, 30°). Angles are in degrees from the front
// towards the right. The top and the bottom turn in steps of 30°; «/» turns the right half over,
// and only when no piece lies across its cut (blocked).
const SQ_H = 0.22; // half the height of the middle layer
const SQ_SLASH = 15; // where the cut of «/» runs
const across = (deg) => { const a = (deg * Math.PI) / 180; return [Math.cos(a), 0, -Math.sin(a)]; }; // towards larger angles
function square1Pieces() {
  const wedge = (from, to) => [{ n: across(from).map((v) => -v), d: 0, color: null }, { n: across(to), d: 0, color: null }];
  const out = [];
  for (const up of [1, -1])
    for (let k = 0; k < 4; k++) {
      const layer = { n: [0, -up, 0], d: -SQ_H, color: null };
      out.push([layer, ...wedge(90 * k - 15, 90 * k + 15)], [layer, ...wedge(90 * k + 15, 90 * k + 75)]);
    }
  const middle = [{ n: [0, 1, 0], d: SQ_H, color: null }, { n: [0, -1, 0], d: SQ_H, color: null }];
  for (const side of [1, -1]) out.push([...middle, { n: across(SQ_SLASH).map((v) => -side * v), d: 0, color: null }]);
  return out;
}
const SQ_STEPS = [1, 2, 3, 4, 5, 6, -1, -2, -3, -4, -5];
// Super Square-1: four layers of the same height, each cut as a thick layer of the Square-1; there is no
// middle layer. «/» turns the right half of all four over, so the outer two layers trade pieces with
// each other and the inner two with each other: the two pairs never mix.
function superSquare1Pieces() {
  const out = [];
  for (const y of [0.5, 0, -0.5, -1])
    for (let k = 0; k < 4; k++)
      for (const [from, to] of [[90 * k - 15, 90 * k + 15], [90 * k + 15, 90 * k + 75]])
        out.push([{ n: [0, 1, 0], d: y + 0.5, color: null }, { n: [0, -1, 0], d: -y, color: null },
          { n: across(from).map((v) => -v), d: 0, color: null }, { n: across(to), d: 0, color: null }]
          .filter((p) => Math.abs(p.d) < 0.9)); // the top and the bottom of the box are its own planes
  return out;
}
// Square-2: a Square-1 with every corner cut in two along its diagonal, so each thick layer is twelve
// pieces of 30° (an edge, and to its right and left the halves of two corners) and no piece ever
// lies across the cut of «/».
function square2Pieces() {
  const out = [];
  for (const up of [1, -1])
    for (let k = 0; k < 12; k++)
      out.push([{ n: [0, -up, 0], d: -SQ_H, color: null },
        { n: across(30 * k - 15).map((v) => -v), d: 0, color: null }, { n: across(30 * k + 15), d: 0, color: null }]);
  const middle = [{ n: [0, 1, 0], d: SQ_H, color: null }, { n: [0, -1, 0], d: SQ_H, color: null }];
  for (const side of [1, -1]) out.push([...middle, { n: across(SQ_SLASH).map((v) => -side * v), d: 0, color: null }]);
  return out;
}

// A pyramid of n layers (the Pyraminx has three): from a point (3r from the middle) to the face
// opposite (r on the other side) is 4r, so the cut under layer k lies 3r − 4r·k/n from the middle.
// Written as the Pyraminx is: u the tip alone, U the tip with the layer under it, then Uw (three
// layers) and 4Uw (four). level: which set of keys shows the turn (app: the «w» key).
const tetra = (r) => [['B', 'G'], ['U', 'Y'], ['L', 'B'], ['R', 'R']].map(([v, color]) => ({ n: TIP[v].map((x) => -x), d: r, color }));
const DEEP_TEXT = {
  U: ['Üst köşeyi üç katmanıyla', 'Üst köşeyi dört katmanıyla', 'Üst köşeyi beş katmanıyla'], L: ['Sol köşeyi üç katmanıyla', 'Sol köşeyi dört katmanıyla', 'Sol köşeyi beş katmanıyla'],
  R: ['Sağ köşeyi üç katmanıyla', 'Sağ köşeyi dört katmanıyla', 'Sağ köşeyi beş katmanıyla'], B: ['Arka köşeyi üç katmanıyla', 'Arka köşeyi dört katmanıyla', 'Arka köşeyi beş katmanıyla'],
};
function pyramid(n, r) {
  const cuts = [], turns = {};
  for (const v of 'ULRB')
    for (let k = 1; k < n; k++) {
      const name = k === 1 ? v.toLowerCase() : k === 2 ? v : (k === 3 ? '' : k) + v + 'w';
      const text = k === 1 ? TIP_TEXT[v][1] : k === 2 ? TIP_TEXT[v][0] : DEEP_TEXT[v][k - 3];
      turns[name] = { cut: cuts.length, side: 1, order: 3, steps: [1, -1], text, ...(k > 2 ? { level: k - 2 } : {}) };
      cuts.push({ n: TIP[v], d: 3 * r - (4 * r * k) / n });
    }
  return { cuts, turns };
}
const MASTER = pyramid(4, 1.1), PROFESSOR = pyramid(5, 1.2), ROYAL = pyramid(6, 1.3);

// The corners of a dodecahedron, each named by the three faces that meet there ("U-F-R").
const DODECA_CORNERS = DODECA.flatMap((a, i) => DODECA.slice(i + 1).flatMap((b, j) => DODECA.slice(i + j + 2).map((c) => [a, b, c])))
  .filter((three) => three.every((f) => three.every((o) => dot(normal(f), normal(o)) > 0.4)))
  .map((three) => {
    const sum = [0, 1, 2].map((k) => three.reduce((all, f) => all + normal(f)[k], 0));
    return { n: sum.map((v) => v / Math.hypot(...sum)), key: three.map((f) => f[0]).join('-') };
  });
// Redi Dodecahedron: a cut lies on each of its corner's faces half as far from the middle as the corner is.
function rediDodecaCuts() {
  const c = Math.max(...DODECA.map((f) => dot(normal(f), DODECA_CORNERS[0].n))), s = Math.sqrt(1 - c * c);
  const d = MEGA_R * c + 0.5 * ((MEGA_R * s) / c) * s;
  return DODECA_CORNERS.map(({ n }) => ({ n, d }));
}

// Starminx: the cuts join the corners of a face that are not neighbours, a five-pointed star.
const STAR_CUT = MEGA_R * (Math.sqrt(5) - 2);
function starCornerCuts() {
  const c = Math.max(...DODECA.map((f) => dot(normal(f), DODECA_CORNERS[0].n))), r = MEGA_R / c;
  return DODECA_CORNERS.map(({ n }) => ({ n, d: r * Math.sqrt(5) / 3 }));
}

// The twelve edges of a cube: [name, direction, text]. The Helicopter Cube turns round them.
const EDGES = [
  ['UF', [0, 1, 1]], ['UR', [1, 1, 0]], ['UB', [0, 1, -1]], ['UL', [-1, 1, 0]],
  ['DF', [0, -1, 1]], ['DR', [1, -1, 0]], ['DB', [0, -1, -1]], ['DL', [-1, -1, 0]],
  ['FR', [1, 0, 1]], ['FL', [-1, 0, 1]], ['BR', [1, 0, -1]], ['BL', [-1, 0, -1]],
].map(([key, v]) => [key, v.map((x) => x * Math.SQRT1_2),
  [v[1] && (v[1] > 0 ? 'üst' : 'alt'), v[2] && (v[2] > 0 ? 'ön' : 'arka'), v[0] && (v[0] > 0 ? 'sağ' : 'sol')].filter(Boolean).join('-')]);

// A 3x3 of glued pieces, turned by these of its six faces.
const LAYERS = [['R', 'Sağ katmanı'], ['L', 'Sol katmanı'], ['U', 'Üst katmanı'], ['D', 'Alt katmanı'], ['F', 'Ön katmanı'], ['B', 'Arka katmanı']];
const boxOf = (label, faces) => ({
  label, size: 3, look: 'o yüze bakarak', noPhotos: true, planes: box(1.5, 1.5, 1.5),
  cuts: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].map((n) => ({ n, d: 0.5 })),
  turns: Object.fromEntries([...faces].map((key) => {
    const i = LAYERS.findIndex((l) => l[0] === key);
    return [key, { cut: i, side: 1, order: 4, steps: [1, -1, 2], text: LAYERS[i][1] }];
  })),
  solve: [...faces], loose: [],
});

// A mirror puzzle: the turns of another one, its sides at different heights and all of one metal.
const uneven = (planes, by) => planes.map((p, i) => ({ ...p, d: p.d * by[i] }));

// A dodecahedron with eight of its points on the corners of a cube (the Skewb Ultimate): its faces
// look along (0, ±φ, ±1), (±1, 0, ±φ) and (±φ, ±1, 0).
const PHI = (1 + Math.sqrt(5)) / 2;
const CUBE12 = [[0, PHI, 1], [0, PHI, -1], [0, -PHI, 1], [0, -PHI, -1], [1, 0, PHI], [-1, 0, PHI], [1, 0, -PHI], [-1, 0, -PHI],
  [PHI, 1, 0], [PHI, -1, 0], [-PHI, 1, 0], [-PHI, -1, 0]];
export const cube12 = (d, colors) => CUBE12.map((v, i) => ({ n: v.map((x) => x / Math.hypot(...v)), d, color: colors[i] }));

// Teraminx: three cuts under each face, 0.56, 0.42 and 0.28 of the way. A face turns alone ("U"),
// with the layer under it ("Uw") or with the two under it ("3Uw").
const TERA_R = 1.6;
const teraCut = (t) => TERA_R * (t * 2 * UP5 + UP5);
// Petaminx: four cuts, the deepest turn called "4Uw".
const PETA_R = 1.75;
const petaCut = (t) => PETA_R * (t * 2 * UP5 + UP5);
const under = (list, from, lead, wide) => Object.fromEntries(list.map((f, i) => [lead + f[0] + 'w', {
  cut: from + i, side: 1, order: 5, steps: [1, -1, 2, -2], text: f[4], wide,
}]));

// Redi: a corner is a small cube at the corner, an edge the part between two corners, up to the
// diagonals of the two faces it shows on. A turn carries a corner and the three edges round it;
// a cut only says which pieces those are.
const REDI_R = 1.5, REDI_IN = 0.5;
function rediPieces() {
  const out = [];
  for (const c of CORNERS) out.push(c.map((v, k) => ({ n: [0, 1, 2].map((x) => (x === k ? -v : 0)), d: -REDI_IN, color: null })));
  for (let k = 0; k < 3; k++) {
    const [i, j] = [0, 1, 2].filter((x) => x !== k);
    for (const si of [1, -1])
      for (const sj of [1, -1]) {
        const sides = [];
        for (const sk of [1, -1]) {
          const e = [0, 0, 0];
          e[k] = sk;
          sides.push({ n: e, d: REDI_IN, color: null });
          for (const [x, sx] of [[i, si], [j, sj]]) {
            const n = [0, 0, 0];
            n[k] = sk * Math.SQRT1_2;
            n[x] = -sx * Math.SQRT1_2;
            sides.push({ n, d: 0, color: null });
          }
        }
        out.push(sides);
      }
  }
  return out;
}

// Fadi (Mosaic) cube: a 4x4 to look at that turns round its corners, at two depths. A corner is a
// small cube. A wing lies beside a corner on an edge; a middle lies on an edge between its two wings
// and shows on each of the edge's two faces a square standing on its point, from the edge to the
// middle of the face. A corner turns with its three wings ("UFR"), or with everything up to the
// middles round it as well ("UFRw": its three middles and the three wings beyond them). A cut only
// says which pieces those are.
const FADI_U = 0.8; // a quarter of an edge
function fadiPieces() {
  const u = FADI_U, corners = [], middles = [], wings = [];
  for (const c of CORNERS) corners.push(c.map((v, k) => ({ n: [0, 1, 2].map((x) => (x === k ? -v : 0)), d: -u, color: null })));
  for (let k = 0; k < 3; k++) {
    const [i, j] = [0, 1, 2].filter((x) => x !== k);
    for (const si of [1, -1])
      for (const sj of [1, -1]) {
        // towards: the unit normal looking out along the edge's two faces (out: ±1) and along the edge (sk)
        const towards = (out, sk) => { const n = [0, 0, 0]; n[i] = out * si * S3; n[j] = out * sj * S3; n[k] = sk * S3; return n; };
        const middle = [];
        for (const sk of [1, -1]) {
          middle.push({ n: towards(1, sk), d: 4 * u * S3, color: null }, { n: towards(-1, sk), d: -2 * u * S3, color: null });
          const end = [0, 0, 0];
          end[k] = sk;
          wings.push([{ n: towards(1, sk).map((v) => -v), d: -4 * u * S3, color: null }, { n: end, d: u, color: null }]);
        }
        middles.push(middle);
      }
  }
  return [...corners, ...middles, ...wings];
}

// Dino with four colours: every edge has the one colour of the corner it belongs to, three edges
// round each of four corners that do not touch.
const DINO4 = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]];
function dino4Paint(piece) {
  const s = piece.home.map((v) => (Math.abs(v) < 0.1 ? 0 : Math.sign(v)));
  const corner = s.map((v) => v || s.filter(Boolean).reduce((a, b) => a * b, 1));
  const color = 'RGBY'[DINO4.findIndex((c) => c.every((v, k) => v === corner[k]))];
  for (const f of piece.faces) if (f.color) f.color = color;
}

// Square-0: a Square-1 with each edge joined to the corner beside it, so each thick layer is four
// quarters, cut along «/» and square to it, and turns by quarters. «/» can always be made.
function square0Pieces() {
  const out = [];
  for (const up of [1, -1])
    for (let k = 0; k < 4; k++)
      out.push([{ n: [0, -up, 0], d: -SQ_H, color: null },
        { n: across(90 * k + SQ_SLASH).map((v) => -v), d: 0, color: null }, { n: across(90 * k + 90 + SQ_SLASH), d: 0, color: null }]);
  const middle = [{ n: [0, 1, 0], d: SQ_H, color: null }, { n: [0, -1, 0], d: SQ_H, color: null }];
  for (const side of [1, -1]) out.push([...middle, { n: across(SQ_SLASH).map((v) => -side * v), d: 0, color: null }]);
  return out;
}

// Ivy: only four corners turn (those of DINO4), the other four stay. A face shows a leaf between its
// two still corners and, on either side of the leaf, a part of a turning corner; the line between them
// is a quarter circle of one side's radius round the turning corner across the face, here IVY_K chords.
// A turn carries a corner and the three leaves of its faces. Every piece reaches from its part of the
// outside to the middle of the cube, so what parts two pieces is not round about the turning axis: a
// turning corner rises off the rest (lift), as on the Redi, and early in the turn (quick): at a
// twentieth of a turn it needs a quarter of the whole rise. A corner is not convex, so the pieces
// come as their faces (solids), not as planes, and the sticker of a corner comes with its face
// (sticker): its sides meet in a point at each end, where moving them inward gives nothing.
const IVY_A = 1.5, IVY_K = 8, IVY_GAP = 0.055;
function ivySolids() {
  const R = 2 * IVY_A, O = [0, 0, 0];
  const mix = (p, u1, x, u2, y) => p.map((v, i) => v + u1[i] * x + u2[i] * y);
  const crossOf = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  // The wall from the middle of the cube to the chord a–b, of the piece that holds `inside`.
  const wall = (a, b, inside) => {
    const n = crossOf(a, b), size = Math.hypot(...n);
    return dot(n, inside) > 0 ? { normal: n.map((v) => -v / size), color: null, points: [O, b, a] }
      : { normal: n.map((v) => v / size), color: null, points: [O, a, b] };
  };
  // Part of the circle round `centre` from the side of u1 to the side of u2: all of the quarter, or
  // what is left of it `from` away from either end.
  const arc = (centre, u1, u2, radius = R, from = 0) => Array.from({ length: IVY_K + 1 }, (_, i) => {
    const t = from + (i / IVY_K) * (Math.PI / 2 - 2 * from);
    return mix(centre, u1, radius * Math.cos(t), u2, radius * Math.sin(t));
  });
  const less = (v) => v.map((x) => -x);
  const corners = new Map(DINO4.map((c) => [c.join(), []])), leaves = [];
  for (const side of box(IVY_A, IVY_A, IVY_A)) {
    const on = CORNERS.filter((c) => dot(c, side.n) > 0);
    const turning = on.filter((c) => c[0] * c[1] * c[2] > 0), still = on.filter((c) => c[0] * c[1] * c[2] < 0);
    for (const c of turning) {
      // u1, u2: along the two edges of the face that leave the corner, in the order the face is drawn.
      let [u1, u2] = still.map((s) => s.map((v, i) => (v - c[i]) / 2));
      if (dot(crossOf(u1, u2), side.n) < 0) [u1, u2] = [u2, u1];
      const P = c.map((v) => v * IVY_A), far = mix(P, u1, R, u2, R);
      const cut = arc(far, less(u2), less(u1));
      const gap = IVY_GAP, sticker = [mix(P, u1, gap, u2, gap), ...arc(far, less(u2), less(u1), R + gap, Math.acos((R - gap) / (R + gap)))];
      corners.get(c.join()).push({ normal: side.n, color: side.color, points: [P, ...cut], sticker },
        ...cut.slice(1).map((q, i) => wall(cut[i], q, P)));
      if (c !== turning[0]) continue;
      const lens = [...arc(P, u1, u2), ...cut.slice(1, -1).reverse()];
      leaves.push([{ normal: side.n, color: side.color, points: lens },
        ...lens.map((q, i) => wall(q, lens[(i + 1) % lens.length], side.n))]);
    }
  }
  return [...corners.values(), ...leaves];
}

// Pyraminx Duo: four corners (each up to the middles of its three edges) and the four triangles in the
// middles of the faces. A corner turns with the three triangles beside it; the fourth triangle and the
// other corners stay. A triangle is the part of what the corners leave nearest its own face. A cut
// only says which pieces a turn carries, so a turning corner rises off the rest (lift).
const DUO_TEXT = { U: 'Üst köşeyi üç merkeziyle', L: 'Sol köşeyi üç merkeziyle', R: 'Sağ köşeyi üç merkeziyle', B: 'Arka köşeyi üç merkeziyle' };
function duoPieces() {
  const tips = [...'ULRB'];
  return [
    ...tips.map((v) => [{ n: TIP[v].map((x) => -x), d: -PR, color: null }]),
    ...tips.map((w) => [...tips.map((u) => ({ n: TIP[u], d: PR, color: null })),
      ...tips.filter((u) => u !== w).map((u) => ({ n: TIP[w].map((x, k) => x - TIP[u][k]), d: 0, color: null }))]),
  ];
}

// Curvy Copter: each edge turns a ball round a point of its own axis (CURVY_T along both of its faces),
// just big enough to pass through the middles of those two faces. On a face the four edges beside it
// draw circles through its middle, the four edges behind it a circle round each corner. Inside a corner
// circle lies the corner; inside two side circles, short of the corner, a petal; inside one alone, half
// an edge, which narrows to a point at the middle of the face. Walls and lift as on the Rex.
const CURVY_T = 2.5, CURVY_RAYS = 24, CURVY_GAP = 0.045;
const CURVY_CUT = 0.9; // along its axis: between the pieces a turn carries and the rest
function curvySolids() {
  const a = 1.5, t = CURVY_T, O = [0, 0, 0], round = Math.sqrt(2 * t * t - 2 * a * t), N = CURVY_RAYS;
  const cross = (x, y) => [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]];
  // From K, the rays from angle `from` to `to`, each as far as ok holds.
  const outline = (K, from, to, ok) => [K, ...Array.from({ length: N + 1 }, (_, i) => {
    const x = Math.cos(from + (i / N) * (to - from)), y = Math.sin(from + (i / N) * (to - from));
    let lo = 0, hi = 4 * a;
    // (step by step first: beyond the corner circle a ray would come out again)
    for (let d = 0; d < hi; d += 0.02) if (!ok(K[0] + x * (d + 1e-6), K[1] + y * (d + 1e-6))) { hi = d; lo = Math.max(0, d - 0.02); break; }
    for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (ok(K[0] + x * m, K[1] + y * m)) lo = m; else hi = m; }
    return [K[0] + x * lo, K[1] + y * lo];
  })].filter((p, i, all) => !i || Math.hypot(p[0] - all[i - 1][0], p[1] - all[i - 1][1]) > 1e-6);
  // The shapes in the quarter u, v > 0 of a face, the parts moved inward by the gap g.
  const corner = (g) => outline([a - g, a - g], Math.PI, 1.5 * Math.PI, (u, v) => Math.hypot(u - t, v - t) <= round - g);
  const petal = (g) => {
    const d = (t - Math.sqrt(t * t - 4 * t * g + 2 * g * g)) / 2;
    return outline([d, d], 0, Math.PI / 2, (u, v) => Math.hypot(u - t, v) <= t - g + 1e-9 && Math.hypot(u, v - t) <= t - g + 1e-9 && Math.hypot(u - t, v - t) >= round + g);
  };
  // Half an edge, on the side u = a.
  const half = (g) => {
    const tip = Math.sqrt((t + g) ** 2 - t * t), arc = Array.from({ length: N + 1 }, (_, i) => {
      const u = a - g - (i / N) * (a - g - tip);
      return [u, Math.max(0, t - Math.sqrt((t + g) ** 2 - u * u))];
    });
    return [[a - g, 0], ...arc, ...arc.slice(0, -1).reverse().map(([u, v]) => [u, -v])];
  };
  const shapes = [corner, petal, half].map((make) => [make(0), make(CURVY_GAP)]);
  const petals = [], joined = new Map(); // corners and edges: their parts on two or three faces
  for (const side of box(a, a, a)) {
    const k = side.n.findIndex((v) => v), s = side.n[k];
    const e1 = [0, 0, 0], e2 = [0, 0, 0];
    e1[(k + 1) % 3] = 1; e2[(k + 2) % 3] = s; // e1 × e2 looks out of the face
    for (let q = 0; q < 4; q++) {
      const [c, d] = [[1, 0], [0, 1], [-1, 0], [0, -1]][q];
      const at = ([u, v]) => side.n.map((x, i) => x * a + e1[i] * (u * c - v * d) + e2[i] * (u * d + v * c));
      const face = ([outside, sticker]) => {
        const P = outside.map(at), walls = [];
        outside.forEach((p, i) => {
          const r = outside[(i + 1) % outside.length];
          if ([0, 1].some((j) => Math.abs(p[j] - a) < 1e-7 && Math.abs(p[j] - r[j]) < 1e-7)) return; // the other part goes on there
          const A = P[i], B = P[(i + 1) % P.length], n = cross(B, A), size = Math.hypot(...n);
          if (size > 1e-9) walls.push({ normal: n.map((v) => v / size), color: null, points: [O, B, A] });
        });
        return [{ normal: side.n, color: side.color, points: P, sticker: sticker.map(at) }, ...walls];
      };
      petals.push(face(shapes[1]));
      for (const [shape, point] of [[shapes[0], [a, a]], [shapes[2], [a, 0]]]) {
        const key = at(point).map((v) => Math.round(v * 1e6) + 0).join();
        joined.set(key, [...(joined.get(key) || []), ...face(shape)]);
      }
    }
  }
  return [...petals, ...joined.values()];
}

// Rex: on each face, four circles of the side's length (2a) round its four corners. The middle lies
// inside all four; a petal at a corner lies inside the circles of the two corners beside it and
// outside that of the far one; half an edge, along a side, lies outside the circles of the two far
// corners. An edge is its two halves on the faces that meet there. A corner turns everything inside
// the ball of radius 2a round it: three middles, nine petals and three edges. Every piece reaches
// from its part of the outside to the middle of the cube (walls), and a turning corner rises off the
// rest early in the turn, as on the Ivy. A part of a face is read along rays from a point it is seen
// whole from (the fan the views draw it as starts there); its sticker is the same part with the
// circles and the sides moved inward by the gap.
const REX_A = 1.5, REX_RAYS = 40, REX_GAP = 0.055;
const REX_CUT = 0.33; // between the pieces a turn carries (0.65 along its axis at least) and the rest (0.01 at most)
function rexSolids() {
  const a = REX_A, R = 2 * a, O = [0, 0, 0], PI = Math.PI;
  const cross = (x, y) => [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]];
  const C = [[a, a], [-a, a], [-a, -a], [a, -a]];
  // inside: [u, v, +1 inside / −1 outside] for circles round corners of the face.
  const within = (inside, gap) => (u, v) => Math.abs(u) <= a - gap + 1e-9 && Math.abs(v) <= a - gap + 1e-9
    && inside.every(([cu, cv, s]) => s * (Math.hypot(u - cu, v - cv) - (R - s * gap)) <= 1e-9);
  const reach = (ok, K, t) => {
    const du = Math.cos(t), dv = Math.sin(t);
    let lo = 0, hi = 4 * a;
    for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2; if (ok(K[0] + du * m, K[1] + dv * m)) lo = m; else hi = m; }
    return [K[0] + du * lo, K[1] + dv * lo];
  };
  // From a point K of the outline, the rays from angle `from` to `to`.
  const outline = (K, from, to, inside, gap) => {
    const ok = within(inside, gap), out = [K];
    for (let i = 0; i <= REX_RAYS; i++) {
      const p = reach(ok, K, from + (i / REX_RAYS) * (to - from)), last = out[out.length - 1];
      if (Math.hypot(p[0] - last[0], p[1] - last[1]) > 1e-7) out.push(p);
    }
    return out;
  };
  // The middle is convex: read all round from its own middle.
  const ring = (gap) => {
    const ok = within(C.map(([u, v]) => [u, v, 1]), gap);
    return Array.from({ length: 4 * REX_RAYS }, (_, i) => reach(ok, [0, 0], (i / (4 * REX_RAYS)) * 2 * PI));
  };
  const pieces = [], edges = new Map();
  for (const side of box(a, a, a)) {
    const k = side.n.findIndex((v) => v), s = side.n[k];
    const e1 = [0, 0, 0], e2 = [0, 0, 0];
    e1[(k + 1) % 3] = 1; e2[(k + 2) % 3] = s; // e1 × e2 looks out of the face
    const at = ([u, v]) => side.n.map((x, i) => x * a + e1[i] * u + e2[i] * v);
    // A face of a piece and the walls from the middle of the cube to its outline, but along an edge
    // of the cube (there the other half of the edge goes on).
    const face = (outlinePts, stickerPts) => {
      const P = outlinePts.map(at), walls = [];
      outlinePts.forEach((p, i) => {
        const q = outlinePts[(i + 1) % outlinePts.length];
        if ([0, 1].some((c) => Math.abs(Math.abs(p[c]) - a) < 1e-7 && Math.abs(p[c] - q[c]) < 1e-9)) return;
        const A = P[i], B = P[(i + 1) % P.length], n = cross(B, A), size = Math.hypot(...n);
        if (size > 1e-9) walls.push({ normal: n.map((v) => v / size), color: null, points: [O, B, A] });
      });
      return [{ normal: side.n, color: side.color, points: P, sticker: stickerPts.map(at) }, ...walls];
    };
    pieces.push(face(ring(0), ring(REX_GAP)));
    for (let c = 0; c < 4; c++) {
      const [pu, pv] = C[c], next = C[(c + 1) % 4];
      const toMiddle = Math.atan2(-pv, -pu);
      const petal = [[...next, 1], [...C[(c + 3) % 4], 1], [...C[(c + 2) % 4], -1]];
      // The sticker's point: where the two circles it lies inside, made smaller, meet.
      const t = Math.sqrt((R - REX_GAP) ** 2 / 2 - a * a);
      pieces.push(face(outline([pu, pv], toMiddle - PI / 4, toMiddle + PI / 4, petal, 0),
        outline([Math.sign(pu) * t, Math.sign(pv) * t], toMiddle - PI / 4, toMiddle + PI / 4, petal, REX_GAP)));
      // Half an edge, on the side from this corner to the next.
      const mu = (pu + next[0]) / 2, mv = (pv + next[1]) / 2, inward = Math.atan2(-mv, -mu);
      const far = [[...C[(c + 2) % 4], -1], [...C[(c + 3) % 4], -1]];
      const half = face(outline([mu, mv], inward - PI / 2, inward + PI / 2, far, 0),
        outline([mu * (a - REX_GAP) / a, mv * (a - REX_GAP) / a], inward - PI / 2, inward + PI / 2, far, REX_GAP));
      const key = at([mu, mv]).map((v) => Math.round(v * 1e6)).join();
      if (!edges.has(key)) edges.set(key, []);
      edges.get(key).push(...half);
    }
  }
  return [...pieces, ...edges.values()];
}

// How deep a turn goes under its face, for the keys of the app: 0 the turns of the outside, then
// one row of keys for each depth (level, or wide: true = 1, wide: 2).
export const levelOf = (turn) => turn.level || Number(turn.wide) || 0;

// label, size (for the camera), planes (the solid: n·p ≤ d, with a colour), cuts ({ n, d }),
// turns: name → { cut, side (+1: what lies beyond the cut, −1: what lies before it), order (turns
//   to a full circle), steps (which of 1, −1, 2 can be made), text },
// look: what the turn is seen from, solve: the turns the solver uses, loose: turns of pieces that
// are put right one by one at the end.
// pieces: the pieces as the planes that bound each (beside those of the solid), or solids: the pieces
// as their faces ({ normal, color, points, sticker? }), where the cuts do not make them.
// lift: how far a turning layer rises along its axis between two steps; quick: it rises early.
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
  // A Pyraminx whose faces stand at different heights, all of one metal: a piece is told by its shape.
  mirrorpyra: {
    label: 'Mirror Pyraminx', size: 3.3, look: 'o köşeye bakarak', metal: true, noPhotos: true,
    planes: uneven(tetra(PR), [1, 0.93, 0.86, 0.79]), cuts: [...'ULRB'].flatMap((v) => [{ n: TIP[v], d: PR / 3 }, { n: TIP[v], d: PR * 5 / 3 }]),
    turns: Object.fromEntries([...'ULRB'].flatMap((v, i) => [
      [v, { cut: i * 2, side: 1, order: 3, steps: [1, -1], text: TIP_TEXT[v][0] }],
      [v.toLowerCase(), { cut: i * 2 + 1, side: 1, order: 3, steps: [1, -1], text: TIP_TEXT[v][1] }],
    ])),
    solve: ['U', 'L', 'R', 'B'], loose: ['u', 'l', 'r', 'b'],
  },
  // Four cuts close to the middle, one facing each point: a turn carries everything round its point.
  jing: {
    label: 'Jing Pyraminx', size: 3.5, look: 'o köşeye bakarak', photos: 'chosen',
    planes: tetra(PR), cuts: [...'ULRB'].map((v) => ({ n: TIP[v], d: PR * 0.12 })),
    turns: Object.fromEntries([['U', 'Üst köşeyi çevresindeki parçalarla'], ['L', 'Sol köşeyi çevresindeki parçalarla'],
      ['R', 'Sağ köşeyi çevresindeki parçalarla'], ['B', 'Arka köşeyi çevresindeki parçalarla']].map(([v, text], i) => [v, {
      cut: i, side: 1, order: 3, steps: [1, -1], text,
    }])),
    solve: ['U', 'L', 'R', 'B'], loose: [],
  },
  // A Pyraminx without its tips.
  tetraminx: {
    label: 'Tetraminx', size: 3.1, look: 'o köşeye bakarak', photos: 'chosen',
    planes: [...tetra(PR), ...[...'ULRB'].map((v) => ({ n: TIP[v], d: PR * 5 / 3, color: null }))],
    cuts: [...'ULRB'].map((v) => ({ n: TIP[v], d: PR / 3 })),
    turns: Object.fromEntries([...'ULRB'].map((v, i) => [v, { cut: i, side: 1, order: 3, steps: [1, -1], text: TIP_TEXT[v][0] }])),
    solve: ['U', 'L', 'R', 'B'], loose: [],
  },
  // Only the four tips turn (not the Pyramorphix, which is a 2x2 inside).
  minipyraminx: {
    label: 'Mini Pyraminx', size: 3.5, look: 'o köşeye bakarak', photos: 'chosen',
    planes: tetra(PR), cuts: [...'ULRB'].map((v) => ({ n: TIP[v], d: PR })),
    turns: Object.fromEntries([...'ULRB'].map((v, i) => [v.toLowerCase(), { cut: i, side: 1, order: 3, steps: [1, -1], text: TIP_TEXT[v][1] }])),
    solve: [], loose: ['u', 'l', 'r', 'b'],
  },
  pyraminxduo: {
    label: 'Pyraminx Duo', size: 3.5, look: 'o köşeye bakarak', lift: 1.9, photos: 'chosen',
    planes: tetra(PR), pieces: duoPieces, cuts: [...'ULRB'].map((v) => ({ n: TIP[v], d: 0 })),
    turns: Object.fromEntries([...'ULRB'].map((v, i) => [v, { cut: i, side: 1, order: 3, steps: [1, -1], text: DUO_TEXT[v] }])),
    solve: [...'ULRB'], loose: [],
  },
  // Four and five layers: too big for the shortest-way search, put right three at a time with the
  // deeper turn of the first corner as well (deep), the tips one by one at the end.
  masterpyraminx: {
    label: 'Master Pyraminx', size: 4, look: 'o köşeye bakarak', big: true, deep: ['U', 'Uw'], photos: 'chosen',
    planes: tetra(1.1), cuts: MASTER.cuts, turns: MASTER.turns,
    solve: ['U', 'L', 'R', 'B', 'Uw', 'Lw', 'Rw', 'Bw'], loose: ['u', 'l', 'r', 'b'],
  },
  professorpyraminx: {
    label: 'Professor Pyraminx', size: 4.4, look: 'o köşeye bakarak', big: true, deep: ['U', 'Uw'], photos: 'chosen',
    planes: tetra(1.2), cuts: PROFESSOR.cuts, turns: PROFESSOR.turns,
    solve: ['U', 'L', 'R', 'B', 'Uw', 'Lw', 'Rw', 'Bw', '4Uw', '4Lw', '4Rw', '4Bw'], loose: ['u', 'l', 'r', 'b'],
  },
  pyraminx6: {
    label: 'Pyraminx 6x6', size: 4.8, look: 'o köşeye bakarak', big: true, deep: ['U', 'Uw', '4Uw'], photos: 'chosen',
    planes: tetra(1.3), cuts: ROYAL.cuts, turns: ROYAL.turns,
    solve: ['', 'w', '4', '5'].flatMap((k) => [...'ULRB'].map((v) => (k > '' && k < 'a' ? k + v + 'w' : v + k))), loose: ['u', 'l', 'r', 'b'],
  },
  skewb: {
    label: 'Skewb', size: 3, look: 'o köşeye bakarak',
    planes: box(1.5, 1.5, 1.5), cuts: skewbCuts, turns: skewbTurns('{c} köşenin çevresindeki yarıyı'),
    solve: CORNERS.slice(0, 4).map(cornerName), loose: [],
  },
  // A Skewb whose faces stand at different heights, all of one metal. Its centres are not square, so
  // each has one right way round.
  mirrorskewb: {
    label: 'Mirror Skewb', size: 3.1, look: 'o köşeye bakarak', metal: true, noPhotos: true,
    planes: uneven(box(1.5, 1.5, 1.5), [1.12, 0.86, 1.06, 0.94, 1, 0.8]), cuts: skewbCuts, turns: skewbTurns('{c} köşenin çevresindeki yarıyı'),
    solve: CORNERS.slice(0, 4).map(cornerName), loose: [],
  },
  diamond: {
    label: 'Skewb Diamond', size: 3.2, look: 'o yüze bakarak',
    planes: CORNERS.map((c, i) => ({ n: c.map((v) => v * S3), d: 2.3 * S3, color: 'WRGOYBPK'[i] })),
    cuts: skewbCuts, turns: skewbTurns('{c} yüzün çevresindeki yarıyı'),
    solve: CORNERS.slice(0, 4).map(cornerName), loose: [],
  },
  // A Skewb cut off the middle: each corner turns what lies beyond a cut 0.65 in from it along its
  // axis, so each face shows a corner, its own middle, four edges and four pieces between them.
  masterskewb: {
    label: 'Master Skewb', size: 3, look: 'o köşeye bakarak', big: true, photos: 'chosen',
    planes: box(1.5, 1.5, 1.5), cuts: CORNERS.map((c) => ({ n: c.map((v) => v * S3), d: 0.65 * S3 })),
    turns: Object.fromEntries(CORNERS.map((c, i) => [cornerName(c), {
      cut: i, side: 1, order: 3, steps: [1, -1], text: ['{c} köşenin çevresindeki parçaları', cornerText(c)],
    }])),
    solve: CORNERS.map(cornerName), loose: [],
  },
  // A Skewb in the shape of a dodecahedron: the same turns; its six big pieces show which way
  // round they stand.
  ultimate: {
    label: 'Skewb Ultimate', size: 3, look: 'o köşeye bakarak', photos: 'chosen',
    planes: cube12(1.5, 'WEGBROYPNLKC'), cuts: skewbCuts, turns: skewbTurns('{c} köşenin çevresindeki yarıyı'),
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
  dino4: {
    label: 'Dino (4 renk)', size: 3, look: 'o köşeye bakarak', photos: 'chosen',
    planes: box(1.5, 1.5, 1.5), paint: dino4Paint,
    cuts: CORNERS.map((c) => ({ n: c.map((v) => v * S3), d: 1.5 * S3 })),
    turns: Object.fromEntries(CORNERS.map((c, i) => [cornerName(c), {
      cut: i, side: 1, order: 3, steps: [1, -1], text: ['{c} köşeyi üç parçasıyla', cornerText(c)],
    }])),
    solve: CORNERS.filter((c) => !(c[1] < 0 && c[2] < 0)).map(cornerName), loose: [],
  },
  // A turn can be made only when no glued block lies across its cut; the search takes the turns
  // that can be made at each state (solver/twisty.js).
  bicube: {
    ...boxOf('Bicube', 'RLUDFB'), noPhotos: false, photos: 'chosen', solids: bicubeSolids, blocked: ['R', 'L', 'U', 'D', 'F', 'B'], glued: true,
  },
  // Eight pieces glued into one 2x2x2 block at the back, the bottom and the left; those faces cannot
  // turn at all, and the other three are never locked.
  fused: {
    ...boxOf('Fused Cube', 'URF'), noPhotos: false, photos: 'chosen', solids: () => blockSolids(gluedCells([FUSED])), big: true, glued: true,
  },
  // A 2x2x3 block: only the two faces off it turn, and never lock.
  bigblock: {
    ...boxOf('Big Block', 'UR'), noPhotos: false, photos: 'chosen', solids: () => blockSolids(gluedCells([[...FUSED, 'DFL', 'DF', 'FL', 'F']])), blocked: ['U', 'R'], glued: true,
  },
  // The 2x2x2 block and six small ones: 551 thousand states, none further than 33 moves.
  alcatraz: {
    ...boxOf('Alcatraz', 'URF'), noPhotos: false, photos: 'chosen', solids: () => blockSolids(gluedCells(ALCATRAZ)), blocked: ['U', 'R', 'F'], glued: true,
  },
  // A turn takes half an edge's length on both its faces: two corners, two triangles of each face
  // beside the edge and one of each of the faces at its ends change places.
  helicopter: {
    label: 'Helicopter Cube', size: 3, look: 'o kenara bakarak', big: true, sets: ['UF', 'UR', 'UB', 'UL'], photos: 'chosen',
    planes: box(1.5, 1.5, 1.5), cuts: EDGES.map(([, n]) => ({ n, d: 1.5 * Math.SQRT1_2 })),
    turns: Object.fromEntries(EDGES.map(([key, , words], i) => [key, { cut: i, side: 1, order: 2, steps: [1], text: ['{c} kenarın çevresini', words] }])),
    solve: EDGES.map(([key]) => key), loose: [],
  },
  curvycopter: {
    label: 'Curvy Copter', size: 3, look: 'o kenara bakarak', big: true, sets: ['UF', 'UR', 'UB', 'UL'], lift: 0.5, quick: true, photos: 'chosen',
    planes: box(1.5, 1.5, 1.5), solids: curvySolids, cuts: EDGES.map(([, n]) => ({ n, d: CURVY_CUT })),
    turns: Object.fromEntries(EDGES.map(([key, , words], i) => [key, { cut: i, side: 1, order: 2, steps: [1], text: ['{c} kenarın çevresini', words] }])),
    solve: EDGES.map(([key]) => key), loose: [],
  },
  // Its edges do not part along the cuts, so a turning corner rises off the rest while it turns
  // (lift), as on the Kilominx.
  redi: {
    label: 'Redi', size: 3, look: 'o köşeye bakarak', big: true, lift: 0.5, photos: 'chosen',
    planes: box(REDI_R, REDI_R, REDI_R), pieces: rediPieces,
    cuts: CORNERS.map((c) => ({ n: c.map((v) => v * S3), d: 0.85 })),
    turns: Object.fromEntries(CORNERS.map((c, i) => [cornerName(c), {
      cut: i, side: 1, order: 3, steps: [1, -1], text: ['{c} köşeyi üç kenarıyla', cornerText(c)],
    }])),
    solve: CORNERS.map(cornerName), loose: [],
  },
  ivy: {
    label: 'Ivy', size: 3, look: 'o köşeye bakarak', lift: 0.5, quick: true, photos: 'chosen',
    planes: box(IVY_A, IVY_A, IVY_A), solids: ivySolids,
    cuts: DINO4.map((c) => ({ n: c.map((v) => v * S3), d: 0.3 })),
    turns: Object.fromEntries(DINO4.map((c, i) => [cornerName(c), {
      cut: i, side: 1, order: 3, steps: [1, -1], text: ['{c} köşeyi üç yaprağıyla', cornerText(c)],
    }])),
    solve: DINO4.map(cornerName), loose: [],
  },
  rex: {
    label: 'Rex', size: 3, look: 'o köşeye bakarak', big: true, lift: 0.5, quick: true, photos: 'chosen',
    planes: box(REX_A, REX_A, REX_A), solids: rexSolids,
    cuts: CORNERS.map((c) => ({ n: c.map((v) => v * S3), d: REX_CUT })),
    turns: Object.fromEntries(CORNERS.map((c, i) => [cornerName(c), {
      cut: i, side: 1, order: 3, steps: [1, -1], text: ['{c} köşenin çevresindeki parçaları', cornerText(c)],
    }])),
    solve: CORNERS.map(cornerName), loose: [],
  },
  // The middles first, three at a time (the wings may go where they will meanwhile), then the wings.
  fadi: {
    label: 'Fadi (Mosaic)', size: 3.3, look: 'o köşeye bakarak', big: true, lift: 0.5, photos: 'chosen',
    planes: box(2 * FADI_U, 2 * FADI_U, 2 * FADI_U), pieces: fadiPieces,
    cuts: [...CORNERS.map((c) => ({ n: c.map((v) => v * S3), d: 2.05 * FADI_U })), ...CORNERS.map((c) => ({ n: c.map((v) => v * S3), d: 1.2 * FADI_U }))],
    turns: Object.fromEntries(CORNERS.flatMap((c, i) => [
      [cornerName(c), { cut: i, side: 1, order: 3, steps: [1, -1], text: ['{c} köşeyi üç kanadıyla', cornerText(c)] }],
      [cornerName(c) + 'w', { cut: 8 + i, side: 1, order: 3, steps: [1, -1], level: 1, text: ['{c} köşeyi iki katmanıyla', cornerText(c)] }],
    ])),
    solve: [...CORNERS.map((c) => cornerName(c) + 'w'), ...CORNERS.map(cornerName)], deep: ['UFRw', 'UFR'], loose: [],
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
  cuboid123: {
    label: '1x2x3', size: 2.6, look: 'o yüze bakarak', photos: 'chosen',
    planes: box(1.5, 0.5, 1),
    cuts: [{ n: [1, 0, 0], d: 0.5 }, { n: [1, 0, 0], d: -0.5 }, { n: [0, 0, 1], d: 0 }],
    turns: { R: half(0, 1, 'Sağ sırayı'), L: half(1, -1, 'Sol sırayı'), F: half(2, 1, 'Ön sırayı'), B: half(2, -1, 'Arka sırayı') },
    solve: ['R', 'L', 'F', 'B'], loose: [],
  },
  cuboid224: {
    label: '2x2x4', size: 3.4, look: 'o yüze bakarak', photos: 'chosen', big: true, deep: ['U', 'Uw'],
    planes: box(1, 2, 1),
    cuts: [{ n: [0, 1, 0], d: 1 }, { n: [0, 1, 0], d: 0 }, { n: [0, 1, 0], d: -1 }, { n: [1, 0, 0], d: 0 }, { n: [0, 0, 1], d: 0 }],
    turns: {
      U: quarter(0, 1, 'Üst katmanı'), Uw: { ...quarter(1, 1, 'Üst iki katmanı'), level: 1 },
      D: quarter(2, -1, 'Alt katmanı'), Dw: { ...quarter(1, -1, 'Alt iki katmanı'), level: 1 },
      R: half(3, 1, 'Sağ yarıyı'), L: half(3, -1, 'Sol yarıyı'), F: half(4, 1, 'Ön yarıyı'), B: half(4, -1, 'Arka yarıyı'),
    },
    solve: ['U', 'Uw', 'D', 'Dw', 'R', 'L', 'F', 'B'], loose: [],
  },
  // No face is square: every turn is a half.
  cuboid234: {
    label: '2x3x4', size: 3.4, look: 'o yüze bakarak', photos: 'chosen',
    planes: box(1.5, 2, 1),
    cuts: [{ n: [0, 1, 0], d: 1 }, { n: [0, 1, 0], d: 0 }, { n: [0, 1, 0], d: -1 },
      { n: [1, 0, 0], d: 0.5 }, { n: [1, 0, 0], d: -0.5 }, { n: [0, 0, 1], d: 0 }],
    turns: {
      U: half(0, 1, 'Üst katmanı'), Uw: { ...half(1, 1, 'Üst iki katmanı'), level: 1 },
      D: half(2, -1, 'Alt katmanı'), Dw: { ...half(1, -1, 'Alt iki katmanı'), level: 1 },
      R: half(3, 1, 'Sağ katmanı'), L: half(4, -1, 'Sol katmanı'), F: half(5, 1, 'Ön yarıyı'), B: half(5, -1, 'Arka yarıyı'),
    },
    solve: ['U', 'Uw', 'D', 'Dw', 'R', 'L', 'F', 'B'], loose: [],
  },
  cuboid445: {
    label: '4x4x5', size: 4.4, look: 'o yüze bakarak', photos: 'chosen', big: true, deep: ['U', 'R2', 'Rw2'],
    planes: box(2, 2.5, 2),
    cuts: [{ n: [0, 1, 0], d: 1.5 }, { n: [0, 1, 0], d: 0.5 }, { n: [0, 1, 0], d: -0.5 }, { n: [0, 1, 0], d: -1.5 },
      { n: [1, 0, 0], d: 1 }, { n: [1, 0, 0], d: 0 }, { n: [1, 0, 0], d: -1 },
      { n: [0, 0, 1], d: 1 }, { n: [0, 0, 1], d: 0 }, { n: [0, 0, 1], d: -1 }],
    turns: {
      U: quarter(0, 1, 'Üst katmanı'), Uw: { ...quarter(1, 1, 'Üst iki katmanı'), level: 1 },
      D: quarter(3, -1, 'Alt katmanı'), Dw: { ...quarter(2, -1, 'Alt iki katmanı'), level: 1 },
      R: half(4, 1, 'Sağ katmanı'), Rw: { ...half(5, 1, 'Sağ iki katmanı'), level: 1 },
      L: half(6, -1, 'Sol katmanı'), Lw: { ...half(5, -1, 'Sol iki katmanı'), level: 1 },
      F: half(7, 1, 'Ön katmanı'), Fw: { ...half(8, 1, 'Ön iki katmanı'), level: 1 },
      B: half(9, -1, 'Arka katmanı'), Bw: { ...half(8, -1, 'Arka iki katmanı'), level: 1 },
    },
    solve: ['U', 'Uw', 'D', 'Dw', 'R', 'Rw', 'L', 'Lw', 'F', 'Fw', 'B', 'Bw'], loose: [],
  },
  // Cuboids: a side that is not square turns by halves only. All three are put right three at a
  // time (big); the two with four layers also by the turn with the layer under it (deep).
  domino: {
    label: '2x3x3 (Domino)', size: 3, look: 'o yüze bakarak', big: true,
    planes: box(1.5, 1, 1.5),
    cuts: [{ n: [0, 1, 0], d: 0 }, { n: [1, 0, 0], d: 0.5 }, { n: [1, 0, 0], d: -0.5 }, { n: [0, 0, 1], d: 0.5 }, { n: [0, 0, 1], d: -0.5 }],
    turns: {
      U: quarter(0, 1, 'Üst katmanı'), D: quarter(0, -1, 'Alt katmanı'),
      R: half(1, 1, 'Sağ katmanı'), L: half(2, -1, 'Sol katmanı'), F: half(3, 1, 'Ön katmanı'), B: half(4, -1, 'Arka katmanı'),
    },
    solve: ['U', 'D', 'R', 'L', 'F', 'B'], loose: [],
  },
  cuboid334: {
    label: '3x3x4', size: 3.6, look: 'o yüze bakarak', big: true, deep: ['U', 'Uw'],
    planes: box(1.5, 2, 1.5),
    cuts: [{ n: [0, 1, 0], d: 1 }, { n: [0, 1, 0], d: 0 }, { n: [0, 1, 0], d: -1 },
      { n: [1, 0, 0], d: 0.5 }, { n: [1, 0, 0], d: -0.5 }, { n: [0, 0, 1], d: 0.5 }, { n: [0, 0, 1], d: -0.5 }],
    turns: {
      U: quarter(0, 1, 'Üst katmanı'), Uw: { ...quarter(1, 1, 'Üst iki katmanı'), level: 1 },
      D: quarter(2, -1, 'Alt katmanı'), Dw: { ...quarter(1, -1, 'Alt iki katmanı'), level: 1 },
      R: half(3, 1, 'Sağ katmanı'), L: half(4, -1, 'Sol katmanı'), F: half(5, 1, 'Ön katmanı'), B: half(6, -1, 'Arka katmanı'),
    },
    solve: ['U', 'Uw', 'D', 'Dw', 'R', 'L', 'F', 'B'], loose: [],
  },
  cuboid344: {
    label: '3x4x4', size: 3.8, look: 'o yüze bakarak', big: true, deep: ['R', 'U2', 'Uw2'],
    planes: box(1.5, 2, 2),
    cuts: [{ n: [1, 0, 0], d: 0.5 }, { n: [1, 0, 0], d: -0.5 }, { n: [0, 1, 0], d: 1 }, { n: [0, 1, 0], d: 0 }, { n: [0, 1, 0], d: -1 },
      { n: [0, 0, 1], d: 1 }, { n: [0, 0, 1], d: 0 }, { n: [0, 0, 1], d: -1 }],
    turns: {
      R: quarter(0, 1, 'Sağ katmanı'), L: quarter(1, -1, 'Sol katmanı'),
      U: half(2, 1, 'Üst katmanı'), Uw: { ...half(3, 1, 'Üst iki katmanı'), level: 1 },
      D: half(4, -1, 'Alt katmanı'), Dw: { ...half(3, -1, 'Alt iki katmanı'), level: 1 },
      F: half(5, 1, 'Ön katmanı'), Fw: { ...half(6, 1, 'Ön iki katmanı'), level: 1 },
      B: half(7, -1, 'Arka katmanı'), Bw: { ...half(6, -1, 'Arka iki katmanı'), level: 1 },
    },
    solve: ['R', 'L', 'U', 'Uw', 'D', 'Dw', 'F', 'Fw', 'B', 'Bw'], loose: [],
  },
  // The middle of each face never leaves its place: only the outer layers and the ones under them turn.
  cuboid355: {
    label: '3x5x5', size: 4.4, look: 'o yüze bakarak', big: true, deep: ['R', 'U2', 'Uw2'],
    planes: box(1.5, 2.5, 2.5),
    cuts: [{ n: [1, 0, 0], d: 0.5 }, { n: [1, 0, 0], d: -0.5 },
      { n: [0, 1, 0], d: 1.5 }, { n: [0, 1, 0], d: 0.5 }, { n: [0, 1, 0], d: -0.5 }, { n: [0, 1, 0], d: -1.5 },
      { n: [0, 0, 1], d: 1.5 }, { n: [0, 0, 1], d: 0.5 }, { n: [0, 0, 1], d: -0.5 }, { n: [0, 0, 1], d: -1.5 }],
    turns: {
      R: quarter(0, 1, 'Sağ katmanı'), L: quarter(1, -1, 'Sol katmanı'),
      U: half(2, 1, 'Üst katmanı'), Uw: { ...half(3, 1, 'Üst iki katmanı'), level: 1 },
      D: half(5, -1, 'Alt katmanı'), Dw: { ...half(4, -1, 'Alt iki katmanı'), level: 1 },
      F: half(6, 1, 'Ön katmanı'), Fw: { ...half(7, 1, 'Ön iki katmanı'), level: 1 },
      B: half(9, -1, 'Arka katmanı'), Bw: { ...half(8, -1, 'Arka iki katmanı'), level: 1 },
    },
    solve: ['R', 'L', 'U', 'Uw', 'D', 'Dw', 'F', 'Fw', 'B', 'Bw'], loose: [],
    // Turns that take it out of shape: the narrow faces by a quarter, made by hand too, and the very middle
    // layers, which lie between two cuts and which only an answer turns (core/edge-flip.js).
    extra: {
      U: { steps: [1, -1] }, D: { steps: [1, -1] }, F: { steps: [1, -1] }, B: { steps: [1, -1] },
      E: { ...quarter(4, -1, 'Üst ile alt arasındaki orta katmanı, alt yüze bakarak {how}'), cut: 3, until: 4 },
      S: { ...quarter(7, 1, 'Ön ile arka arasındaki orta katmanı, ön yüze bakarak {how}'), cut: 8, until: 7 },
      Uw: { steps: [1, -1] }, Dw: { steps: [1, -1] }, Fw: { steps: [1, -1] }, Bw: { steps: [1, -1] },
    }, // (links hold the places of these in the list of moves: new ones go at the end)
  },
  // The three below are far too big for the shortest-way search: big: true puts their pieces right
  // three at a time (solver/twisty.js).
  fto: {
    label: 'FTO', size: 1.9, look: 'o yüze bakarak', big: true,
    planes: facesOf(OCTA, FTO_R), cuts: facesOf(OCTA, FTO_R / 3).map(({ n, d }) => ({ n, d })),
    turns: faceTurns(OCTA, 3, [1, -1]), solve: OCTA.map((f) => f[0]), loose: [],
  },
  megaminx: {
    label: 'Megaminx', size: 1.95, look: 'o yüze bakarak', big: true,
    planes: facesOf(DODECA, MEGA_R), cuts: facesOf(DODECA, MEGA_CUT).map(({ n, d }) => ({ n, d })),
    turns: faceTurns(DODECA, 5, [1, -1, 2, -2]), solve: DODECA.map((f) => f[0]), loose: [],
  },
  // A Megaminx cut deeper: the cuts of two neighbouring faces cross at the edge between them, so
  // it has no middle pieces, only thirty edges and twenty corners.
  crystal: {
    label: 'Pyraminx Crystal', size: 1.95, look: 'o yüze bakarak', big: true, photos: 'chosen',
    planes: facesOf(DODECA, MEGA_R), cuts: facesOf(DODECA, MEGA_R * UP5).map(({ n, d }) => ({ n, d })),
    turns: faceTurns(DODECA, 5, [1, -1, 2, -2]), solve: allBut(DODECA, ['D', 'DBL', 'DL']), loose: [],
  },
  // deep: its inner pieces are put right first, by cycles that may disturb the pieces done after
  // them, found with the wide turn of the first face as well (solver/twisty.js).
  masterkilominx: {
    label: 'Master Kilominx', size: 1.9, photos: 'chosen', look: 'o yüze bakarak', big: true, deep: ['U', 'Uw'], lift: 0.16,
    planes: facesOf(DODECA, KILO_R), pieces: masterKiloPieces,
    cuts: [...facesOf(DODECA, MKILO_CUT * KILO_R), ...facesOf(DODECA, 0.5 * KILO_R)].map(({ n, d }) => ({ n, d })),
    turns: { ...faceTurns(DODECA, 5, [1, -1, 2, -2]), ...under(DODECA, 12, '', true) },
    solve: [...DODECA.map((f) => f[0]), ...DODECA.map((f) => f[0] + 'w')], loose: [],
  },
  pentultimate: {
    label: 'Pentultimate', size: 1.65, photos: 'chosen', look: 'o yüze bakarak', big: true,
    planes: facesOf(DODECA, KILO_R), cuts: facesOf(DODECA, 0).slice(0, 6).map(({ n, d }) => ({ n, d })),
    turns: faceTurns(DODECA.slice(0, 6), 5, [1, -1, 2, -2]),
    solve: ['U', 'F', 'R', 'BR', 'BL', 'L'], loose: [],
  },
  starminx2: {
    label: 'Starminx II', size: 1.75, photos: 'chosen', look: 'o yüze bakarak', big: true, fewFirst: true,
    planes: facesOf(DODECA, MEGA_R), cuts: facesOf(DODECA, STAR_CUT).map(({ n, d }) => ({ n, d })),
    turns: faceTurns(DODECA, 5, [1, -1, 2, -2]), solve: DODECA.map((f) => f[0]), loose: [],
  },
  starminx1: {
    label: 'Starminx I', size: 1.75, photos: 'chosen', look: 'o köşeye bakarak', big: true,
    planes: facesOf(DODECA, MEGA_R), cuts: starCornerCuts(),
    turns: Object.fromEntries(DODECA_CORNERS.map(({ key }, i) => [key, { cut: i, side: 1, order: 3, steps: [1, -1], text: ['{c} yüzlerinin birleştiği köşeyi', key] }])),
    solve: DODECA_CORNERS.map(({ key }) => key), loose: [],
  },
  gigaminx: {
    label: 'Gigaminx', size: 2.2, look: 'o yüze bakarak', big: true, deep: ['U', 'Uw'],
    planes: facesOf(DODECA, GIGA_R),
    cuts: [...facesOf(DODECA, gigaCut(0.46)), ...facesOf(DODECA, gigaCut(0.3))].map(({ n, d }) => ({ n, d })),
    turns: {
      ...faceTurns(DODECA, 5, [1, -1, 2, -2]),
      ...Object.fromEntries(DODECA.map((f, i) => [f[0] + 'w', { cut: 12 + i, side: 1, order: 5, steps: [1, -1, 2, -2], text: f[4], wide: true }])),
    },
    solve: [...DODECA.map((f) => f[0]), ...DODECA.map((f) => f[0] + 'w')], loose: [],
  },
  teraminx: {
    label: 'Teraminx', size: 2.5, look: 'o yüze bakarak', big: true, deep: ['U', 'Uw', '3Uw'], photos: 'chosen',
    planes: facesOf(DODECA, TERA_R),
    cuts: [0.56, 0.42, 0.28].flatMap((t) => facesOf(DODECA, teraCut(t))).map(({ n, d }) => ({ n, d })),
    turns: { ...faceTurns(DODECA, 5, [1, -1, 2, -2]), ...under(DODECA, 12, '', true), ...under(DODECA, 24, '3', 2) },
    solve: [...DODECA.map((f) => f[0]), ...DODECA.map((f) => f[0] + 'w'), ...DODECA.map((f) => '3' + f[0] + 'w')], loose: [],
  },
  petaminx: {
    label: 'Petaminx', size: 2.7, look: 'o yüze bakarak', big: true, deep: ['U', 'Uw', '3Uw', '4Uw'], photos: 'chosen',
    planes: facesOf(DODECA, PETA_R),
    cuts: [0.55, 0.45, 0.35, 0.25].flatMap((t) => facesOf(DODECA, petaCut(t))).map(({ n, d }) => ({ n, d })),
    turns: { ...faceTurns(DODECA, 5, [1, -1, 2, -2]), ...under(DODECA, 12, '', true), ...under(DODECA, 24, '3', 2), ...under(DODECA, 36, '4', 3) },
    solve: ['', 'w', '3', '4'].flatMap((k) => DODECA.map((f) => (k > '' && k < 'a' ? k + f[0] + 'w' : f[0] + k))), loose: [],
  },
  // A Redi Cube with twelve faces: it turns round its twenty corners.
  redidodeca: {
    label: 'Redi Dodecahedron', size: 2.2, look: 'o köşeye bakarak', big: true, photos: 'chosen',
    planes: facesOf(DODECA, MEGA_R), cuts: rediDodecaCuts(),
    turns: Object.fromEntries(DODECA_CORNERS.map(({ key }, i) => [key, { cut: i, side: 1, order: 3, steps: [1, -1], text: ['{c} yüzlerinin birleştiği köşeyi', key] }])),
    solve: DODECA_CORNERS.map(({ key }) => key), loose: [],
  },
  kilominx: {
    label: 'Kilominx', size: 1.65, look: 'o yüze bakarak', big: true,
    // Its kites do not part along the cuts, so a turning face rises off the rest while it turns, as
    // on the toy, by this much at the middle of each step (a scan of the pieces found 0.12 enough).
    lift: 0.16,
    planes: facesOf(DODECA, KILO_R), pieces: kiloPieces, cuts: facesOf(DODECA, 0.4 * KILO_R).map(({ n, d }) => ({ n, d })),
    turns: faceTurns(DODECA, 5, [1, -1, 2, -2]),
    // The corner of D, DBL and DL is held still, so the puzzle cannot end up solved but turned.
    solve: allBut(DODECA, ['D', 'DBL', 'DL']), loose: [],
  },
  // Written as on the toy: (x,y) turns the top x and the bottom y steps of 30°, each clockwise seen
  // from its own face; «/» turns the right half over. Solved in two steps (solver/square1.js).
  square1: {
    label: 'Square-1', size: 2.1, look: '', square1: true,
    planes: box(1, 1, 1), pieces: square1Pieces,
    cuts: [{ n: [0, 1, 0], d: SQ_H }, { n: [0, 1, 0], d: -SQ_H }, { n: across(SQ_SLASH), d: 0 }],
    turns: {
      U: { cut: 0, side: 1, order: 12, steps: SQ_STEPS, text: 'Üst katmanı' },
      D: { cut: 1, side: -1, order: 12, steps: SQ_STEPS, text: 'Alt katmanı' },
      '/': { cut: 2, side: 1, order: 2, steps: [1], text: 'Sağ yarıyı' },
    },
    blocked: ['/'], solve: [], loose: [],
  },
  // Written and turned as a Square-1; «/» can always be made. Every order of its 24 pieces can be
  // reached, and it is solved three pieces at a time (solver/square2.js). Its photos are read when it is the puzzle chosen.
  square2: {
    label: 'Square-2', size: 2.1, look: '', square1: true, square2: true, photos: 'chosen',
    planes: box(1, 1, 1), pieces: square2Pieces,
    cuts: [{ n: [0, 1, 0], d: SQ_H }, { n: [0, 1, 0], d: -SQ_H }, { n: across(SQ_SLASH), d: 0 }],
    turns: {
      U: { cut: 0, side: 1, order: 12, steps: SQ_STEPS, text: 'Üst katmanı' },
      D: { cut: 1, side: -1, order: 12, steps: SQ_STEPS, text: 'Alt katmanı' },
      '/': { cut: 2, side: 1, order: 2, steps: [1], text: 'Sağ yarıyı' },
    },
    solve: [], loose: [],
  },
  // Written (a,b,c,d), its four layers from the top down: the upper two clockwise seen from above, the
  // lower two seen from below, in steps of 30°. Solved as two Square-1s at once (solver/square4.js).
  supersquare1: {
    label: 'Super Square-1', size: 2.1, look: '', square1: true, rounds: ['U', 'u', 'd', 'D'], noPhotos: true,
    planes: box(1, 1, 1), pieces: superSquare1Pieces,
    cuts: [{ n: [0, 1, 0], d: 0.5 }, { n: [0, 1, 0], d: 0 }, { n: [0, 1, 0], d: -0.5 }, { n: across(SQ_SLASH), d: 0 }],
    turns: {
      U: { cut: 0, side: 1, order: 12, steps: SQ_STEPS, text: 'Üst katmanı' },
      u: { cut: 1, until: 0, side: 1, order: 12, steps: SQ_STEPS, text: 'Üstten ikinci katmanı' },
      d: { cut: 1, until: 2, side: -1, order: 12, steps: SQ_STEPS, text: 'Alttan ikinci katmanı' },
      D: { cut: 2, side: -1, order: 12, steps: SQ_STEPS, text: 'Alt katmanı' },
      '/': { cut: 3, side: 1, order: 2, steps: [1], text: 'Sağ yarıyı' },
    },
    blocked: ['/'], solve: [], loose: [],
  },
  // Written with plain letters: U and D turn the top and the bottom a quarter, «/» turns the right
  // half over. layers: drawn unfolded as the Square-1 is (the top, the bottom, the sides in a strip).
  square0: {
    label: 'Square-0', size: 2.1, look: 'o yüze bakarak', layers: true, photos: 'chosen',
    planes: box(1, 1, 1), pieces: square0Pieces,
    cuts: [{ n: [0, 1, 0], d: SQ_H }, { n: [0, 1, 0], d: -SQ_H }, { n: across(SQ_SLASH), d: 0 }],
    turns: {
      U: quarter(0, 1, 'Üst katmanı'), D: quarter(1, -1, 'Alt katmanı'),
      '/': { cut: 2, side: 1, order: 2, steps: [1], text: 'Sağ yarıyı' },
    },
    solve: ['U', 'D', '/'], loose: [],
  },
};

// Whether a turn carries what stands at q: beyond its cut, or, of a layer between two cuts (until), above
// the lower one and below the upper one.
function insideOf(def, t) {
  const beyond = (cut, side, q) => side * (dot(cut.n, q) - cut.d) > 1e-6;
  if (t.until === undefined) return (q) => beyond(def.cuts[t.cut], t.side, q);
  const [low, high] = [t.cut, t.until].map((c) => def.cuts[c]).sort((a, b) => a.d - b.d);
  return (q) => beyond(low, 1, q) && beyond(high, -1, q);
}
// The layers a puzzle of the Square-1 family turns in one move, in the order they are written.
export const roundsOf = (def) => def.rounds || ['U', 'D'];

const near = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 1e-6);
// Matrices are nine numbers, row by row.
const times = (a, b) => {
  const out = new Array(9);
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) out[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j];
  return out;
};
const carry = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2],
  m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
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

// Bicube: a 3x3 with its pieces glued into blocks, as Meffert's toy (laid out as on Jaap's puzzle page):
// seven corners each with an edge, four edges each with a middle, one edge with two middles; the UFR
// corner is free. A face turns only when no block lies across its cut (blocked).
const BICUBE = [
  ['UFL', 'UF'], ['UBL', 'UB'], ['UBR', 'UR'], ['DBR', 'DR'], ['DFR', 'FR'], ['DFL', 'FL'], ['DBL', 'BL'],
  ['U', 'UL'], ['R', 'BR'], ['F', 'DF'], ['L', 'DL'], ['D', 'B', 'DB'], ['UFR'],
];
// A piece of a 3x3 by its name ('UFR', 'DB', 'U') as the middle of its cell: x right, y up, z front.
const placeOf = (name) => [...name].reduce((p, ch) => {
  const k = 'RLUDFB'.indexOf(ch);
  p[k >> 1] += k & 1 ? -1 : 1;
  return p;
}, [0, 0, 0]);
// The other glued cubes: which cells are one block; every other cell is a piece of its own ('' is the middle).
const FUSED = ['DBL', 'DL', 'DB', 'BL', 'D', 'L', 'B', ''];
const ALCATRAZ = [FUSED, ['FL', 'DFL'], ['FR', 'DFR'], ['BR', 'DBR'], ['F', 'DF'], ['R', 'DR'], ['U', 'UL', 'UB', 'UBL']];
function gluedCells(blocks) {
  const glued = blocks.map((names) => names.map(placeOf)), used = new Set(glued.flat().map(String));
  const rest = [-1, 0, 1].flatMap((x) => [-1, 0, 1].flatMap((y) => [-1, 0, 1].map((z) => [x, y, z]))).filter((c) => !used.has(String(c)));
  return [...glued, ...rest.map((c) => [c])];
}
function bicubeSolids() { return blockSolids(BICUBE.map((names) => names.map(placeOf))); }

function blockSolids(blocks) {
  const outer = box(1.5, 1.5, 1.5);
  return blocks.map((spots) => {
    const inside = (q) => spots.some((s) => s.every((v, k) => Math.abs(q[k] - v) < 0.5));
    // Each cell of the block; the walls between two cells of one block are left out.
    return spots.flatMap((s) => {
      const sides = [0, 1, 2].flatMap((k) => [1, -1].filter((sign) => sign * s[k] < 1).map((sign) => {
        const n = [0, 0, 0];
        n[k] = sign;
        return { n, d: sign * s[k] + 0.5, color: null };
      }));
      return cell([...outer, ...sides]).filter((f) => {
        if (f.color) return true;
        const mid = f.points.reduce((sum, q) => sum.map((v, k) => v + q[k] / f.points.length), [0, 0, 0]);
        return !inside(mid.map((v, k) => v + f.normal[k] * 0.25));
      });
    });
  });
}

// Everything about a puzzle that does not change while it is played, worked out once:
//   group: the rotations, mul[a][b]: index of group[a]·group[b]
//   pieces: [{ home, faces, colored, loose, canon, look }] — canon[r]: one index for all rotations that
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
  // A cut that leaves the whole of a part on one side does not cut it (told from the part's corners).
  const given = def.solids ? def.solids() : def.pieces ? def.pieces().map((sides) => cell([...def.planes, ...sides])) : null;
  // Only the planes that touch a part can bound what is cut from it: the others are not tried again.
  let parts = [{ planes: def.planes, bits: 0, faces: given ? [] : cell(def.planes) }];
  if (!given)
    def.cuts.forEach((cut, i) => {
      parts = parts.flatMap((part) => {
        const off = part.faces.flatMap((f) => f.points.map((q) => q[0] * cut.n[0] + q[1] * cut.n[1] + q[2] * cut.n[2] - cut.d));
        if (Math.max(...off) <= 1e-7) return [part];
        if (Math.min(...off) >= -1e-7) return [{ ...part, bits: part.bits | (1 << i) }];
        const corners = part.faces.flatMap((f) => f.points);
        const touching = part.planes.filter((pl) => corners.some((q) => Math.abs(dot(pl.n, q) - pl.d) < 1e-5));
        return [0, 1].map((flip) => {
          const planes = [...touching, flip ? { n: cut.n.map((v) => -v), d: -cut.d, color: null } : { n: cut.n, d: cut.d, color: null }];
          return { planes, bits: part.bits | (flip << i), faces: cell(planes) };
        }).filter((p) => p.faces.length);
      });
    });
  const cells = given || parts.sort((a, b) => a.bits - b.bits).map((p) => p.faces);
  for (const faces of cells) {
    if (!faces.length) continue;
    const points = faces.flatMap((f) => f.points);
    const home = points.reduce((sum, p) => sum.map((v, i) => v + p[i] / points.length), [0, 0, 0]);
    const piece = { home, faces, colored: faces.some((f) => f.color) };
    if (def.paint) def.paint(piece); // colours that do not go by the face (the 4-colour Dino)
    pieces.push(piece);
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
    const inside = insideOf(def, t);
    t.hit = pieces.map((p) => group.map((g) => inside(carry(g, p.home))));
  }
  // A blocked turn cannot be made while a piece lies across its cut: split[piece][r].
  for (const key of def.blocked || []) {
    const t = turns[key], cut = def.cuts[t.cut];
    t.split = pieces.map((p) => group.map((g) => {
      const far = p.faces.flatMap((f) => f.points).map((q) => dot(cut.n, carry(g, q)) - cut.d);
      return far.some((v) => v > 1e-6) && far.some((v) => v < -1e-6);
    }));
  }
  for (const [i, p] of pieces.entries()) {
    const colored = p.faces.filter((f) => f.color);
    const stays = group.map((g) => near(carry(g, p.home), p.home)
      && colored.every((f) => colored.some((o) => o.color === f.color && near(carry(g, f.normal), o.normal)
        && (!def.metal || f.points.every((q) => o.points.some((w) => near(carry(g, q), w)))))));
    p.canon = group.map((_, r) => Math.min(...group.map((__, s) => (stays[s] ? mul[r][s] : Infinity))));
    p.loose = def.loose.some((key) => turns[key].hit[i][0]);
  }
  // look[r]: what is seen where the piece stands at rotation r — one number for any two pieces
  // that look alike there (nothing tells the five inner pieces of a Gigaminx face apart). solved[g]:
  // the looks of the solved puzzle turned by g.
  const spots = [], looks = new Map();
  // The spots by how far right they are, in strips: only those in the strip of q or next to it can be q.
  const strips = new Map();
  const spot = (q) => {
    const at = Math.floor(q[0] * 1000);
    for (const s of [at - 1, at, at + 1])
      for (const k of strips.get(s) || []) if (near(spots[k], q)) return k;
    if (!strips.has(at)) strips.set(at, []);
    strips.get(at).push(spots.length);
    return spots.push(q) - 1;
  };
  for (const p of pieces) {
    const colored = p.faces.filter((f) => f.color)
      .map((f) => [f.color, def.metal ? f.points // one metal: the outline is what is seen
        : [f.points.reduce((sum, q) => sum.map((v, k) => v + q[k] / f.points.length), [0, 0, 0])]]);
    p.look = group.map((g) => {
      const key = colored.map(([color, seen]) => color + seen.map((q) => spot(carry(g, q))).sort().join('.')).sort().join(' ');
      if (!looks.has(key)) looks.set(key, looks.size);
      return looks.get(key);
    });
  }
  const solved = group.map((_, g) => new Set(pieces.map((p) => p.look[g])));
  const all = { def, group, mul, pieces, turns, solved };
  if (def.extra) all.full = withExtra(all);
  built.set(name, all);
  return all;
}

// The same puzzle with its extra turns: { group, mul, turns, low }. The rotations of the puzzle without
// them keep their numbers and the new ones follow, so a state in shape is written as before. low[piece][r]:
// the rotation of the puzzle without them that looks the same as r, or r itself when there is none.
// hand: the turns made by hand, those of the layers the puzzle turns without the extra ones too.
function withExtra({ def, group: base, pieces, turns: own }) {
  const turns = {};
  for (const [key, t] of Object.entries(own)) turns[key] = { ...t };
  for (const [key, t] of Object.entries(def.extra))
    turns[key] = own[key] ? { ...own[key], steps: [...own[key].steps, ...t.steps] }
      : { ...t, dir: def.cuts[t.cut].n.map((v) => v * t.side), unit: (2 * Math.PI) / t.order };
  const group = base.slice();
  const index = (m) => group.findIndex((g) => near(g, m));
  for (let i = 0; i < group.length; i++)
    for (const t of Object.values(turns)) {
      const m = times(rotation(t.dir, t.steps.includes(1) ? t.unit : 2 * t.unit), group[i]);
      if (index(m) < 0) group.push(m);
    }
  const mul = group.map((a) => group.map((b) => index(times(a, b))));
  for (const t of Object.values(turns)) {
    t.g = Object.fromEntries(t.steps.map((step) => [step, index(rotation(t.dir, -step * t.unit))]));
    const inside = insideOf(def, t);
    t.hit = pieces.map((p) => group.map((g) => inside(carry(g, p.home))));
  }
  const low = pieces.map((p) => {
    const colored = p.faces.filter((f) => f.color);
    const stays = group.map((g) => near(carry(g, p.home), p.home)
      && colored.every((f) => colored.some((o) => o.color === f.color && near(carry(g, f.normal), o.normal))));
    return group.map((_, r) => {
      if (r < base.length) return r;
      const least = Math.min(...group.map((__, s) => (stays[s] ? mul[r][s] : Infinity)));
      return least < base.length ? least : r;
    });
  });
  return { group, mul, turns, low, hand: Object.fromEntries(Object.keys(own).map((key) => [key, turns[key]])) };
}

// Whether the search for the fewest turns (solver/twisty.js) tries every turn of a small puzzle, so that what
// it finds is the shortest there is. One left out (two corners of a Dino) could make a shorter way, unless it
// is a tried one with the whole puzzle turned (a Skewb's far corners).
export function triesAll(name) {
  const { def, turns, pieces } = build(name);
  return !def.big && !def.square1 && !def.square2 && !def.rounds && Object.keys(turns).every((k) => def.loose.includes(k)
    || def.solve.some((o) => o === k || pieces.every((p, i) => !p.colored || p.loose || turns[k].hit[i].every((x, r) => !x !== !turns[o].hit[i][r]))));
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
    const { group } = this.built.full || this.built;
    if (!Array.isArray(list) || list.length !== this.cubies.length || list.some((r) => !group[r])) throw new Error('Bad state');
    this.cubies.forEach((c, i) => { c.r = list[i]; c.m = group[c.r]; });
    return this;
  }
  facelets() { return this.state; }

  position(cubie) { return carry(cubie.m, cubie.home); }

  // A turn by its name, the extra ones included.
  turnOf(key) { return (this.built.full || this.built).turns[key]; }

  // The turns made by hand: { key: turn }.
  get hand() { return this.built.full ? this.built.full.hand : this.built.turns; }

  // Whether extra turns have the puzzle out of shape: no solver takes it so, nor is it judged; the way
  // back into shape is known (cameFrom).
  get bent() { return !!this.built.full && this.cubies.some((c) => c.r >= this.built.group.length); }
  // Where it stood in shape and the moves (as text) made since, once an extra turn was made: the latest such
  // place first, then the one before the first extra turn, as turns may be unable to solve the latest.
  // [] when no extra turn was made since it was solved, or it was changed by anything but moves.
  cameFrom() {
    const w = this.way;
    if (!w || w.key !== this.state.join()) return [];
    return [{ state: w.last.state, moves: w.moves.slice(w.last.at) }, ...(w.last.at ? [{ state: w.state, moves: w.moves }] : [])];
  }
  // The same told from outside: these moves lead from that state to how it stands.
  comeFrom(state, moves) { this.way = { state, moves, last: { state, at: 0 }, key: this.state.join() }; }

  // A turn by some steps as it is written: "U2'" — on a Square-1 "(2,0)", "(0,-1)" or "/", on a
  // Super Square-1 "(0,2,0,0)".
  moveText(turn, step) {
    if (!this.def.square1) return turn + SUFFIX[step];
    return turn === '/' ? '/' : `(${roundsOf(this.def).map((key) => (key === turn ? step : 0)).join(',')})`;
  }

  // "U", "U'", "U2", "U2'" → { turn, step, g, dir, angle, text }; throws on a turn the puzzle does not have.
  // A Square-1's "(x,y)" with both turning is { parts: [top, bottom], text }: one move, two layers (up to four on a Super Square-1).
  parse(text) {
    const s = String(text).trim();
    const part = (key, step) => {
      const t = this.turnOf(key);
      if (!t || !t.steps.includes(step)) throw new Error('Bad move: ' + text);
      return { turn: key, step, g: t.g[step], dir: t.dir, angle: -step * t.unit, text: this.moveText(key, step) };
    };
    if (this.def.square1) {
      if (s === '/') return part('/', 1);
      const rounds = roundsOf(this.def), numbers = /^\(-?\d+(,\s*-?\d+)*\)$/.test(s) ? s.slice(1, -1).split(',') : [];
      const steps = numbers.map((v) => stepOf(Number(v), 12)), written = `(${steps.join(',')})`;
      if (steps.length !== rounds.length || !steps.some((v) => v)) throw new Error('Bad move: ' + text);
      const parts = rounds.map((key, i) => steps[i] && part(key, steps[i])).filter(Boolean);
      return parts.length === 1 ? { ...parts[0], text: written } : { parts, text: written };
    }
    const m = /^(.+?)(2'|2|')?$/.exec(s);
    return part(m ? m[1] : s, m ? ({ 2: 2, "2'": -2, "'": -1 }[m[2]] || 1) : 1);
  }

  // Whether the move can be made as the puzzle stands: no piece lies across the cut of a blocked turn.
  allowed(move) {
    return (move.parts || [move]).every(({ turn }) => {
      const split = this.turnOf(turn).split;
      return !split || this.cubies.every((c, i) => !split[i][c.r]);
    });
  }

  affected(move) {
    if (move.parts) return move.parts.flatMap((p) => this.affected(p));
    const hit = this.turnOf(move.turn).hit;
    return this.cubies.filter((c, i) => hit[i][c.r]);
  }

  applyParsed(move) {
    if (!this.allowed(move)) throw new Error('Blocked move: ' + move.text);
    const { turns, mul, group, low } = this.built.full || this.built;
    const stood = low ? this.state : null;
    for (const part of move.parts || [move]) {
      const hit = turns[part.turn].hit;
      const moving = this.cubies.filter((c, i) => hit[i][c.r]);
      for (const c of moving) {
        c.r = mul[part.g][c.r];
        if (low) c.r = low[this.cubies.indexOf(c)][c.r];
        c.m = group[c.r];
      }
    }
    if (stood) this.keepWay(move, stood);
    return this;
  }

  // After a move of a puzzle with extra turns; stood: the state before it.
  keepWay(move, stood) {
    let w = this.way && this.way.key === stood.join() ? this.way : null;
    const extra = this.def.extra[move.turn], shape = this.built.group.length;
    if (!w && extra && extra.steps.includes(move.step) && stood.every((r) => r < shape)) w = { state: stood, moves: [], last: { state: stood, at: 0 } };
    const bent = this.bent;
    if (!w || (!bent && this.isSolved())) { this.way = null; return; }
    const moves = [...w.moves, move.text], state = this.state;
    this.way = { state: w.state, moves, last: bent ? w.last : { state, at: moves.length }, key: state.join() };
  }

  apply(text) {
    for (const m of String(text).trim().split(/\s+/).filter(Boolean)) this.applyParsed(this.parse(m));
    return this;
  }

  // Every face one colour. The puzzle may have been turned over as a whole on the way.
  isSolved() {
    const { pieces, solved } = this.built;
    return solved.some((looks) => this.cubies.every((c, i) => !pieces[i].colored || looks.has(pieces[i].look[c.r])));
  }

  // The moves that take it out of shape, as text.
  extraMoves() {
    return Object.entries(this.def.extra || {}).flatMap(([key, t]) => t.steps.map((step) => this.moveText(key, step)));
  }

  // Every move there is to make by hand, as text; moves() leaves out those that take it out of shape.
  handMoves() {
    return Object.entries(this.hand).flatMap(([key, t]) => t.steps.map((step) => this.moveText(key, step)));
  }
  moves() {
    return Object.entries(this.built.turns).flatMap(([key, t]) => t.steps.map((step) => this.moveText(key, step)));
  }

  // A Square-1 is scrambled as the toy is: a turn of both layers to where «/» can be made, then «/»,
  // length times over — from the shape it has now. A puzzle with extra turns stays in shape; mix() takes
  // it out of shape with them, as a hand does.
  mix(length) { return this.scramble(length, this.hand); }
  // One random walk of a glued puzzle from where it stands: { copy: where it ended, out: its moves }.
  walk(length, keys) {
    const copy = new Twisty(this.kind).setState(this.state), out = [], before = [];
    const shut = [new Set()]; // after each number of turns, the turns found to lead nowhere from there
    let last = '';
    for (let tries = 0; out.length < length && tries < 40 * length; tries++) {
      // The same face twice is one turn: where nothing else can turn, the last turn is taken back
      // and another drawn, or the walk would only go to and fro there.
      const ways = keys.flatMap((key) => (key === last || !copy.allowed({ turn: key }) ? []
        : this.built.turns[key].steps.map((step) => key + SUFFIX[step]).filter((text) => !shut[out.length].has(text))));
      if (!ways.length) {
        if (!out.length) break;
        shut.pop();
        shut[out.length - 1].add(out.pop());
        copy.setState(before.pop());
        last = out.length ? copy.parse(out[out.length - 1]).turn : '';
        continue;
      }
      const text = ways[Math.floor(Math.random() * ways.length)];
      before.push(copy.state);
      copy.apply(text);
      out.push(text);
      shut.push(new Set());
      last = copy.parse(text).turn;
    }
    return { copy, out };
  }
  scramble(length = this.def.square2 ? 16 : this.def.square1 ? 12 : this.def.deep ? 60 : 25, turns = this.built.turns) {
    if (this.def.square1) {
      const copy = new Twisty(this.kind).setState(this.state);
      const slash = copy.parse('/'), out = [];
      const { turns: own, mul } = copy.built, split = own['/'].split;
      for (let i = 0; i < length; i++) {
        // The turns of each layer that leave none of its pieces across the cut of «/»: half a turn or none
        // always does when the last «/» could be made, so there are at least two for each.
        const ways = roundsOf(this.def).map((key) => {
          const { hit, g } = own[key], layer = copy.cubies.flatMap((c, k) => (hit[k][c.r] ? [[k, c.r]] : []));
          return [0, ...SQ_STEPS].filter((step) => !split || layer.every(([k, r]) => !split[k][step ? mul[g[step]][r] : r]));
        });
        let steps;
        do steps = ways.map((list) => list[Math.floor(Math.random() * list.length)]);
        while (i && steps.every((v) => !v)); // «/» twice is nothing
        if (steps.some((v) => v)) { const turn = copy.parse(`(${steps.join(',')})`); copy.applyParsed(turn); out.push(turn.text); }
        copy.applyParsed(slash);
        out.push('/');
      }
      return out;
    }
    const keys = Object.keys(turns);
    // A glued puzzle (Bicube) is scrambled by a walk over the turns that can be made where it stands.
    // Such walks keep coming back to where they began: of ten, the one that moved most pieces is taken.
    if (this.def.glued) {
      let best = { away: -1, out: [] };
      for (let i = 0; i < 10; i++) {
        const { copy, out } = this.walk(length, keys);
        const away = copy.cubies.filter((c, k) => this.built.pieces[k].look[c.r] !== this.built.pieces[k].look[0]).length;
        if (away > best.away) best = { away, out };
      }
      return best.away ? best.out : this.scramble(length);
    }
    // A small puzzle (a Floppy has 192 states) can come out solved by chance: such a run is drawn again.
    for (let tries = 0; ; tries++) {
      const out = [];
      let last = '';
      while (out.length < length) {
        const key = keys[Math.floor(Math.random() * keys.length)];
        if (key === last) continue;
        last = key;
        const steps = turns[key].steps;
        out.push(key + SUFFIX[steps[Math.floor(Math.random() * steps.length)]]);
      }
      if (!out.length || tries >= 20 || !new Twisty(this.kind).setState(this.state).apply(out.join(' ')).isSolved()) return out;
    }
  }

  // What a turn does, in words. The words are Turkish and each is a whole text with {parts}; say
  // gives a text in another language (the app's i18n), and without one the Turkish is filled in.
  // A turn's text is what is turned, or [what is turned with {c} in it, the corner's three
  // words, or its faces' letters, which are the same in every language].
  describe(text, say = fill) {
    let move;
    try { move = this.parse(text); } catch { return String(text); }
    if (this.def.square1) {
      const out = (move.parts || [move]).map((p) => {
        if (p.turn === '/') return say('Sağ yarıyı ters çevir (180°)');
        const degrees = Math.abs(p.step) * 30;
        const how = degrees === 180 ? say('yarım tur çevir (180°)')
          : say(p.step < 0 ? 'saat yönünün tersine çevir ({d}°)' : 'saat yönünde çevir ({d}°)', { d: degrees });
        return say('{what}, {look} {how}', { what: say(this.built.turns[p.turn].text), look: say(p.turn === 'U' || p.turn === 'u' ? 'üstten bakarak' : 'alttan bakarak'), how });
      }).join('; ');
      return out.charAt(0).toUpperCase() + out.slice(1);
    }
    const t = this.turnOf(move.turn);
    const degrees = Math.round(Math.abs(move.step) * 360 / t.order);
    const how = degrees === 180 ? say('yarım tur çevir (180°)')
      : say(move.step < 0 ? 'saat yönünün tersine çevir ({d}°)' : 'saat yönünde çevir ({d}°)', { d: degrees });
    if (t.until !== undefined) return say(t.text, { how });
    const [what, at] = [].concat(t.text);
    let turned = say(what, { c: at ? at.split('-').map((w) => (/^[A-Z]+$/.test(w) ? w : say(w))).join('-') : '' });
    if (t.wide) turned = say(t.wide === 3 ? '{face} ve altındaki üç katmanı' : t.wide === 2 ? '{face} ve altındaki iki katmanı' : '{face} ve altındaki katmanı', { face: turned });
    const out = say('{what}, {look} {how}', { what: turned, look: say(this.def.look), how });
    return out.charAt(0).toUpperCase() + out.slice(1);
  }

  // The turns that would carry this piece as it stands now, the ones moving fewest pieces first:
  // [{ turn, dir, unit }] — unit is the smallest angle that turn can be made by.
  grips(cubie) {
    const i = this.cubies.indexOf(cubie);
    return Object.entries(this.hand)
      .filter(([key, t]) => t.hit[i][cubie.r] && (!t.split || this.allowed({ turn: key })))
      .map(([key, t]) => ({
        turn: key, dir: t.dir, unit: t.steps.includes(1) ? t.unit : 2 * t.unit,
        count: this.cubies.filter((c, j) => t.hit[j][c.r]).length,
      }))
      .sort((a, b) => a.count - b.count);
  }

  // The move that turning a grip by k of its units (anticlockwise seen from outside) comes to;
  // null when that is no move at all.
  gripMove(grip, k) {
    const t = this.hand[grip.turn];
    const step = stepOf(-k * Math.round(grip.unit / t.unit), t.order);
    if (!step) return null;
    try {
      const move = this.parse(this.moveText(grip.turn, step));
      return this.allowed(move) ? move : null;
    } catch { return null; }
  }
}

// The first of these turns the puzzle could not make one after the other from where it stands (a Bicube's
// locked layer, a Square-1's «/» across a piece), or null. The puzzle itself is left as it is.
export function firstBlocked(puzzle, texts) {
  if (!puzzle.twisty || puzzle.alone) return null;
  const copy = new Twisty(puzzle.kind).setState(puzzle.state);
  for (const text of texts) {
    const move = copy.parse(text);
    if (!copy.allowed(move)) return text;
    copy.applyParsed(move);
  }
  return null;
}

// The two halves of the middle layer of a Square-1 or a Square-2, as numbers of pieces: the left one never
// moves, the right one stands as at home (0) or as «/» turns it over (over, a rotation index).
const halves = new Map();
export function halvesOf(kind) {
  if (!halves.has(kind)) {
    const p = new Twisty(kind), middle = p.cubies.map((_c, i) => i).filter((i) => Math.abs(p.cubies[i].home[1]) < 0.2);
    const right = middle.find((i) => p.cubies[i].home[0] > 0), left = middle.find((i) => i !== right);
    halves.set(kind, { left, right, over: p.apply('/').cubies[right].r });
  }
  return halves.get(kind);
}
