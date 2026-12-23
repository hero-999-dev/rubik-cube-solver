import test from 'node:test';
import assert from 'node:assert/strict';
import { Cube, FACES, DEFAULT_COLORS } from '../src/core/cube.js';
import { isValid, tables, CORNERS, EDGES } from '../src/core/validate.js';
import { fewPhotos, faceView, cornerView, cubeView, countOne, nth, rehold, turns2 } from '../src/core/few.js';

const COLORS = FACES.map((f) => DEFAULT_COLORS[f]);
let seed = 7;
const rnd = (n) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return (seed >> 8) % n; };
const pick = (list) => list[rnd(list.length)];

// ---- cubes and what a photo shows of them, made without anything from few.js ----
const HOLDS = ['', 'x', 'x2', "x'", 'z', "z'"].flatMap((a) => ['', 'y', 'y2', "y'"].map((b) => (a + ' ' + b).trim()));
const sizeOf = (list) => Math.sqrt(list.length / 6);
const hold = (list, how) => new Cube(sizeOf(list)).setFacelets(list).apply(how).facelets();
const turned = (n, moves) => new Cube(n).apply(moves).facelets();
const face = (list, f) => { const s = list.length / 6, at = FACES.indexOf(f) * s; return list.slice(at, at + s); };
const anyHold = (list) => hold(list, pick(HOLDS));
// Pieces put in at random, those of the places named left at home, until the cube can be reached by turning.
function deal(n, home = []) {
  const t = tables(n), sets = [[CORNERS, t.corners], [EDGES, t.edges]].slice(0, n - 1);
  for (;;) {
    const out = Array.from({ length: 6 * n * n }, (_, i) => (n === 3 && i % 9 === 4 ? COLORS[Math.floor(i / 9)] : null));
    for (const [names, cells] of sets) {
      const free = names.map((_, i) => i).filter((i) => !home.includes(names[i])), left = free.slice();
      cells.forEach((idx, i) => {
        const open = free.includes(i), piece = names[open ? left.splice(rnd(left.length), 1)[0] : i], o = open ? rnd(idx.length) : 0;
        idx.forEach((at, j) => { out[at] = DEFAULT_COLORS[piece[(j + o) % idx.length]]; });
      });
    }
    if (isValid(out, n)) return out;
  }
}
const corner = (list) => cornerView(face(list, 'U'), face(list, 'R'), face(list, 'F'));
const TO_TOP = { U: '', R: "z'", F: 'x', D: 'x2', L: 'z', B: "x'" };
const faceOn = (list, f) => faceView(face(hold(list, (TO_TOP[f] + ' ' + pick(['', 'y', 'y2', "y'"])).trim()), 'U'));
// One name for a cube however it is held.
const nameOf = (list) => HOLDS.map((h) => hold(list, h).join('')).sort()[0];
const same = (a, b) => nameOf(a) === nameOf(b);
const contains = (r, list) => list.every((c, i) => r.odds[i][c] > 0);
const sound = (r, n) => {
  assert.ok(r.ok, r.problem);
  assert.equal(r.unseen.length, r.list.length);
  for (const c of [r.likely.colors, ...r.list]) assert.ok(isValid(c, n));
  assert.deepEqual(r.list[0], r.likely.colors);
  assert.equal(new Set(r.list.map((c) => c.join(''))).size, r.list.length);
};
const misread = (view, f, cell) => {
  const from = view.cells[f][cell], to = pick(COLORS.filter((c) => c !== from)), list = view.cells[f].slice();
  list[cell] = to;
  return { view: { ...view, cells: { ...view.cells, [f]: list } }, from, to };
};

test('the cubes that fit are counted, and listed, each once', () => {
  assert.equal(countOne(new Array(54).fill(null), 3, COLORS).total, 43252003274489856000n);
  assert.equal(countOne(new Array(24).fill(null), 2, COLORS).total, 88179840n);
  for (let i = 0; i < 6; i++) {
    const n = i % 2 ? 2 : 3, cube = deal(n), open = cube.map((c, at) => (at % 9 === 4 || at < 3 * n * n ? c : null));
    const way = countOne(open, n, COLORS), all = new Set();
    for (let k = 0n; k < way.total && k < 3000n; k++) {
      const c = nth(way, k);
      assert.ok(isValid(c, n) && open.every((x, at) => x == null || x === c[at]));
      all.add(c.join(''));
    }
    if (way.total <= 3000n) assert.ok(BigInt(all.size) === way.total && all.has(cube.join('')));
  }
  // Few squares hidden: against every way to colour them.
  for (let i = 0; i < 4; i++) {
    const cube = deal(3), open = cube.slice(), hidden = [46, 48, 52, 43, 14, 41];
    for (const at of hidden) open[at] = null;
    let count = 0n;
    const fill = (k) => { if (k === hidden.length) { if (isValid(open, 3)) count++; return; } for (const c of COLORS) { open[hidden[k]] = c; fill(k + 1); } open[hidden[k]] = null; };
    fill(0);
    assert.equal(countOne(open, 3, COLORS).total, count);
  }
});

test('one corner photo: many cubes fit, the real one among them, and nothing is claimed', () => {
  for (const n of [3, 3, 3, 2, 2]) {
    const cube = anyHold(deal(n)), r = fewPhotos([corner(cube)], n);
    sound(r, n);
    assert.ok(contains(r, cube) && r.exact);
    for (const [at, c] of r.certain) assert.ok(at >= 3 * n * n && cube[at] === c);
    assert.equal(r.likely.unseen.length, 3 * n * n);
    if (n === 3) { assert.ok(r.total > 50n); assert.equal(r.likely.rule, 'squares'); assert.equal(r.likely.ties, Number(r.total)); }
  }
});

test('two opposite corners show the whole cube, however the second is held', () => {
  // Holds that bring D, B and L to the corner that is seen.
  const across = HOLDS.filter((h) => { const at = hold(Array.from({ length: 54 }, (_, i) => Math.floor(i / 9)), h); return [at[0], at[9], at[18]].sort().join('') === '345'; });
  assert.equal(across.length, 3);
  for (const n of [3, 2]) for (let i = 0; i < 12; i++) {
    const cube = anyHold(deal(n)), other = hold(cube, across[i % 3]), r = fewPhotos([corner(cube), corner(other)], n);
    sound(r, n);
    assert.equal(r.total, 1n);
    assert.equal(r.likely.rule, 'only');
    assert.deepEqual(r.likely.unseen, []);
    assert.deepEqual(r.likely.colors, cube);
    // The hold given lays the second photo on that cube.
    const laid = rehold([...face(other, 'U'), ...face(other, 'R'), ...face(other, 'F'), ...new Array(3 * n * n).fill(null)], n, r.holds[1]);
    assert.ok(laid.every((c, at) => c == null || c === cube[at]));
  }
});

test('corner photos that share faces, face-on photos and both together are laid on one cube', () => {
  for (let i = 0; i < 4; i++) {
    const cube = anyHold(deal(3)), one = fewPhotos([corner(cube)], 3, { search: false });
    // Turned a quarter about the top, the second photo shows the top again and one new face.
    const two = fewPhotos([corner(cube), corner(hold(cube, 'y'))], 3, { search: false });
    sound(two, 3);
    assert.ok(two.total < one.total && contains(two, cube));
    assert.equal(two.likely.unseen.length, 18);
    const again = fewPhotos([corner(cube), corner(cube)], 3, { search: false });
    assert.equal(again.total, one.total);
    const mixed = fewPhotos([corner(cube), faceOn(cube, 'R'), faceOn(cube, 'D')], 3, { search: false });
    sound(mixed, 3);
    assert.ok(mixed.total < one.total && contains(mixed, cube));
    assert.equal(mixed.likely.unseen.length, 18);
    const edge = fewPhotos([cornerView(null, face(cube, 'R'), face(cube, 'F'))], 3, { search: false });
    assert.ok(contains(edge, hold(cube, '')) && edge.likely.unseen.length === 36);
  }
  for (const n of [3, 2]) for (let i = 0; i < 3; i++) {
    const cube = deal(n), five = fewPhotos(['F', 'U', 'L', 'D', 'R'].map((f) => faceOn(cube, f)), n);
    sound(five, n);
    assert.ok(five.total < 50n);
    assert.ok(fewPhotos(['F', 'U', 'L', 'D', 'R'].map((f) => faceOn(cube, f)), n, { most: 60, search: false }).list.some((c) => same(c, cube)));
  }
  // Said faces: each goes to its own place.
  const cube = deal(3), said = fewPhotos(['F', 'R', 'D'].map((f) => faceView(face(cube, f), f, 0)), 3, { search: false });
  assert.ok(said.ways === 1 && contains(said, cube));
});

test('a cube a few turns from solved: the turns, and how many cubes are as near', () => {
  // Every cube up to two turns away, found here by turning.
  const near = new Map([[turned(3, '').join(''), 0]]), moves = FACES.flatMap((f) => [f, f + '2', f + "'"]);
  for (const a of moves) near.set(turned(3, a).join(''), 1);
  for (const a of moves) for (const b of moves) { const s = turned(3, a + ' ' + b).join(''); if (!near.has(s)) near.set(s, 2); }
  assert.equal(near.size, 1 + 18 + 243);
  const quarter = (l) => [6, 3, 0, 7, 4, 1, 8, 5, 2].map((i) => l[i]);
  for (const text of ['', 'U', 'U R', "F D'", 'R2 L', "B' L2"]) {
    const cube = turned(3, text), shown = cube.slice(0, 27).join('');
    const fits = [...near].filter(([s]) => s.startsWith(shown)), fewest = Math.min(...fits.map(([, d]) => d));
    const r = fewPhotos([corner(cube)], 3);
    assert.equal(r.likely.rule, 'short');
    assert.equal(r.likely.moves, fewest, text);
    assert.equal(r.likely.scramble.length, fewest, text);
    assert.equal(r.likely.ties, fits.filter(([, d]) => d === fewest).length, text);
    assert.deepEqual(turned(3, r.likely.scramble.join(' ')), r.likely.colors);
    // The front alone, turned any way.
    let front = face(cube, 'F'); const ways = [];
    for (let i = 0; i < 4; i++) { ways.push(front.join('')); front = quarter(front); }
    const some = [...near].filter(([s]) => ways.includes(s.slice(18, 27))), low = Math.min(...some.map(([, d]) => d));
    const one = fewPhotos([faceOn(cube, 'F')], 3);
    if (one.likely.rule === 'short') { assert.equal(one.likely.moves, low, text); assert.equal(one.likely.ties, some.filter(([, d]) => d === low).length, text); }
  }
  for (let i = 0; i < 40; i++) {
    const text = Array.from({ length: i % 5 }, () => pick(moves)).join(' '), cube = anyHold(turned(2, text));
    assert.ok(turns2(cube) <= i % 5);
  }
  const small = fewPhotos([corner(turned(2, 'R U'))], 2);
  assert.ok(small.likely.rule === 'only' || small.likely.moves <= 2);
});

test('a cube done but for its last layer is named, one with only its first layer done is not', () => {
  const low = CORNERS.filter((c) => c.includes('D')), cross = EDGES.filter((e) => e.includes('D')), middle = EDGES.filter((e) => !/[UD]/.test(e));
  let alone = 0;
  for (let i = 0; i < 6; i++) {
    const cube = hold(deal(3, [...low, ...cross, ...middle]), ['', 'y', 'y2', "y'"][i % 4]), r = fewPhotos([corner(cube)], 3);
    sound(r, 3);
    assert.ok(['solved', 'short'].includes(r.likely.rule));
    if (r.likely.rule === 'solved' && r.likely.ties === 1) { alone++; assert.deepEqual(r.likely.colors, cube); }
  }
  assert.ok(alone > 0);
  for (let i = 0; i < 6; i++) {
    const cube = hold(deal(3, [...low, ...cross]), pick(HOLDS)), r = fewPhotos([corner(cube)], 3, { depth: 5 });
    sound(r, 3);
    // Only when the photo itself looks like two finished layers could it be named.
    const others = [1, 2, 3, 4, 5, 0].some((f) => { const all = Array.from({ length: 54 }, (_, at) => cube[Math.floor(at / 9) * 9 + 4]); const t = tables(3); return [...t.corners, ...t.edges].filter((p) => !p.some((at) => Math.floor(at / 9) === f)).flat().every((at) => at >= 27 || cube[at] === all[at]); });
    if (!others) assert.notEqual(r.likely.rule, 'solved');
  }
});

test('a pattern given is found in any hold', () => {
  const pattern = new Cube(3).apply('U2 D2 F2 B2 L2 R2').facelets().map((c) => FACES[COLORS.indexOf(c)]).join('');
  const cube = anyHold(turned(3, 'U2 D2 F2 B2 L2 R2')), r = fewPhotos([corner(cube)], 3, { patterns: [pattern], depth: 3 });
  assert.equal(r.likely.rule, 'pattern');
  assert.equal(r.likely.ties, 1);
  assert.deepEqual(r.likely.colors, cube);
});

test('a cube painted another way is tried before it is refused', () => {
  const paint = (list) => list.map((c) => ({ Y: 'B', B: 'Y' }[c] || c)); // white opposite blue
  for (const n of [3, 2]) for (let i = 0; i < 2; i++) {
    const cube = paint(deal(n)), r = fewPhotos(FACES.map((f) => faceOn(cube, f)), n, { ms: 20000 });
    assert.ok(r.ok, r.problem);
    assert.equal(r.scheme, 'other');
    assert.ok(r.list.some((c) => same(c, cube)));
  }
  const mirrored = anyHold(deal(3)).map((c) => ({ R: 'O', O: 'R' }[c] || c)), r = fewPhotos([corner(mirrored)], 3, { search: false });
  assert.equal(r.scheme, 'other');
  assert.ok(contains(r, mirrored));
});

test('a square read wrong: no cube fits, and the change that puts it right is offered', () => {
  for (const n of [3, 2]) for (let i = 0; i < 4; i++) {
    const cube = anyHold(deal(n)), f = pick(['U', 'R', 'F']), cell = n === 3 ? pick([0, 1, 2, 3, 5, 6, 7, 8]) : rnd(4);
    const bad = misread(corner(hold(cube, "x2 y'")), f, cell), r = fewPhotos([corner(cube), bad.view], n);
    assert.equal(r.ok, false);
    assert.equal(r.problem, 'none');
    assert.ok(r.repairs.some((x) => x.view === 1 && x.face === f && x.cell === cell && x.from === bad.to && x.to === bad.from));
    assert.ok(Math.abs(r.repairs.reduce((s, x) => s + x.share, 0) - 1) < 1e-9);
  }
});

test('one time limit holds for the whole call', () => {
  const torn = (n, faces) => { const cube = deal(n); return faces.map((f) => faceView(face(cube, f).map((c, i) => (n === 3 && i === 4 ? c : i % 2 ? null : c)))); };
  let began = performance.now();
  const small = fewPhotos(torn(2, FACES), 2, { ms: 60 });
  assert.equal(small.ok, false);
  assert.equal(small.problem, 'time');
  assert.ok(performance.now() - began < 1500);
  // Repairs that run out of time say so.
  const cube = deal(3), views = FACES.map((f) => faceOn(cube, f));
  views[2] = misread(views[2], 'U', 0).view;
  began = performance.now();
  const cut = fewPhotos(views, 3, { ms: 100 });
  assert.ok(!cut.ok && ['none', 'time'].includes(cut.problem) && (cut.problem === 'time' || cut.cut));
  assert.ok(performance.now() - began < 1500);
});

test('without an exact count no shares are given', () => {
  const cube = deal(3), open = (f) => faceView(face(cube, f).map((c, i) => (i === 4 || i === 0 ? c : null)));
  const r = fewPhotos([open('U'), open('F')], 3, { search: false, ms: 20000 });
  sound(r, 3);
  assert.equal(r.exact, false);
  assert.equal(r.odds, null);
});

test('nothing read, wrong lists and a face photographed twice', () => {
  assert.deepEqual(fewPhotos([], 3), { ok: false, problem: 'empty', repairs: [] });
  assert.equal(fewPhotos([faceView(new Array(4).fill(null))], 2).problem, 'empty');
  assert.equal(fewPhotos([cornerView(null, null, null)], 3).problem, 'empty');
  assert.equal(fewPhotos([faceView(['W'])], 3).problem, 'colours');
  assert.equal(fewPhotos([faceView(new Array(9).fill('white'))], 3).problem, 'colours');
  const cube = turned(3, "R U F2 D' L B"), top = faceOn(cube, 'U');
  const once = fewPhotos([top, faceOn(cube, 'F')], 3, { search: false }), twice = fewPhotos([top, faceOn(cube, 'F'), faceOn(cube, 'U')], 3, { search: false });
  assert.equal(twice.total, once.total);
  assert.deepEqual(twice.repeats, [[0, 2]]);
  const other = fewPhotos([top, faceView(['R', 'R', 'R', 'R', 'W', 'R', 'R', 'R', 'R'])], 3);
  assert.equal(other.problem, 'sameface');
  assert.deepEqual(other.views, [0, 1]);
  // A 2x2 has no middles: the second photo is left out, unless the user says it is another face.
  const small = turned(2, "R U F2 R' U"), first = faceOn(small, 'U'), front = faceOn(small, 'F');
  const r = fewPhotos([first, faceOn(small, 'U'), front], 2, { search: false }), without = fewPhotos([first, front], 2, { search: false });
  assert.deepEqual(r.repeats, [[0, 1]]);
  assert.equal(r.holds[1], null);
  assert.equal(r.total, without.total);
  const apart = fewPhotos([first, faceOn(small, 'U'), front], 2, { search: false, apart: true });
  if (apart.ok) assert.ok(apart.total < r.total && apart.likely.unseen.length === 12);
  else assert.equal(apart.problem, 'none');
});

test('squares put right by the user are kept when the rest is guessed again', () => {
  const cube = anyHold(deal(3)), first = fewPhotos([corner(cube)], 3, { search: false });
  const at = first.likely.unseen.find((i) => first.likely.colors[i] !== cube[i]);
  const known = cube.map((c, i) => (i < 27 || i === at ? c : null)), r = fewPhotos([cubeView(known)], 3, { search: false });
  sound(r, 3);
  assert.ok(r.total < first.total && contains(r, cube));
  assert.equal(r.likely.colors[at], cube[at]);
  assert.equal(r.likely.unseen.length, 26);
  // A further photo is laid on what is known.
  const more = fewPhotos([cubeView(known), corner(hold(cube, "x2 y'"))], 3);
  assert.deepEqual(more.likely.colors, cube);
  assert.equal(more.total, 1n);
  assert.doesNotThrow(() => structuredClone(r));
});

test('colours called at random: a wrong 2x2 is never given as the only one', () => {
  for (let i = 0; i < 12; i++) {
    const left = COLORS.slice(), dealt = COLORS.map(() => left.splice(rnd(left.length), 1)[0]), named = deal(2).map((c) => dealt[COLORS.indexOf(c)]);
    const r = fewPhotos(FACES.slice(0, 4).map((f) => faceOn(named, f)), 2, { repair: false, anyScheme: 'all' });
    assert.ok(r.ok, r.problem);
    if (r.total === 1n) assert.ok(same(named, r.likely.colors));
  }
});
