// Box puzzles (2x2x3 … 3x5x5) read from drawn photos of their corners and faces (core/box-corner.js,
// core/box-few.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { photoModel, BOXES } from '../src/core/layout.js';
import { boxOf, readBox, joinBox } from '../src/core/box-few.js';
import { fewFrom } from '../src/core/few-ask.js';
import { countMarks, clearMarks, markPieces } from '../src/core/marks.js';
import { solveAny } from '../src/solver/index.js';
import { edgeFlips, PAIR, ONE } from '../src/core/edge-flip.js';
import { Twisty, firstBlocked } from '../src/core/twisty.js';
import { undoMoves } from '../src/core/rewind.js';
import { netOf } from '../src/core/unfold.js';
import { inverse } from '../src/core/lessons/index.js';
import { encodeShare, decodeShare } from '../src/core/share.js';
import { seeded, shoot } from './shots-kit.js';

const carry = (m, v) => [0, 3, 6].map((r) => m[r] * v[0] + m[r + 1] * v[1] + m[r + 2] * v[2]);
const CORNER = [1, 1.05, 1.1];

// A puzzle of this kind mixed by 40 turns, always the same ones for a seed.
function mixed(kind, seed) {
  const puzzle = photoModel(kind).make(), random = seeded(seed * 7919), { turns } = puzzle.built, keys = Object.keys(turns);
  for (let i = 0; i < 40; i++) {
    const key = keys[Math.floor(random() * keys.length)], { steps } = turns[key];
    puzzle.apply(puzzle.moveText(key, steps[Math.floor(random() * steps.length)]));
  }
  return puzzle.state;
}
// What a state shows, square by square, in the toy's own colours (paints).
function look(kind, state, paints) {
  const { model, at } = boxOf(kind), out = [];
  model.parts.forEach((p, j) => p.faces.forEach((f) => { out[at(carry(model.group[state[j]], f.mid))] = paints ? paints[f.color] : f.color; }));
  return out;
}
// The same up to how the puzzle is held.
const held = (kind, colors) => boxOf(kind).turned.map((to) => { const out = []; colors.forEach((c, i) => { out[to[i]] = c; }); return out.join(''); });
const photo = (kind, state, face, seed, more = {}) => shoot(photoModel(kind), state, face, { size: 760, fill: 0.8, away: 5, random: seeded(seed), ...more });
const corner = (kind, state, signs, seed, more) => photo(kind, state, CORNER.map((v, i) => v * signs[i]), seed, more);
const solves = (kind, state) => {
  const r = solveAny({ twisty: kind, state, check: true });
  assert.ok(r.ok, JSON.stringify(r).slice(0, 200));
  const puzzle = photoModel(kind).make();
  puzzle.setState(state);
  for (const m of r.moves) puzzle.apply(m);
  assert.ok(puzzle.isSolved());
};

for (const kind of BOXES) {
  test(kind + ': two opposite corners give the very puzzle, nothing guessed', () => {
    for (const seed of [1, 2, 3]) {
      const truth = mixed(kind, seed);
      const photos = [[1, 1, 1], [-1, -1, -1]].map((s, i) => readBox(kind, corner(kind, truth, s, seed + i, { turn: 0.3 * seed + 2 * i })));
      assert.deepEqual(photos.map((p) => p.ok && p.corner), [true, true]);
      const r = joinBox(kind, photos);
      assert.ok(r.ok, JSON.stringify(r));
      assert.deepEqual([r.seen, r.guessed, r.wrong, r.fits], [r.total, 0, 0, true]);
      assert.ok(held(kind, look(kind, r.state, r.paints)).includes(look(kind, truth).join('')), 'seed ' + seed);
      if (seed === 1) solves(kind, r.state);
    }
  });

  test(kind + ': one corner gives a puzzle that shows it, the rest marked as a guess', () => {
    const truth = mixed(kind, 5), p = readBox(kind, corner(kind, truth, [1, 1, 1], 4));
    assert.ok(p.ok && p.corner);
    const r = joinBox(kind, [p]);
    assert.ok(r.ok && r.fits && !r.sure, JSON.stringify(r));
    assert.ok(r.guessed > 0 && r.seen < r.total && r.wrong === 0);
    assert.equal(r.marks.filter((m) => m.mark === 'guess').length, r.guessed);
    // The three faces seen are on it as they were, the puzzle held one way or another.
    const { slots } = boxOf(kind), real = look(kind, truth);
    const facing = slots.map((s) => Math.max(...s.mid.map((v, k) => (Math.abs(Math.abs(v) - boxOf(kind).half[k]) < 1e-6 ? v : -1))) > 0);
    assert.equal(facing.filter(Boolean).length, r.seen);
    assert.ok(held(kind, look(kind, r.state, r.paints)).some((s) => real.every((c, i) => !facing[i] || s[i] === c)));
    solves(kind, r.state);
  });
}

// Straight at a face: which faces there are follows from the model's planes.
const flat = (kind, state, pi, seed) => photo(kind, state, photoModel(kind).planes[pi].n, seed, { turn: 0.2 + seed, away: 0 });
// Whether what the photos show is on the puzzle the join gave.
const shown = (kind, truth, r, axes) => {
  const { slots, half } = boxOf(kind), real = look(kind, truth);
  const facing = slots.map((s) => axes(s.mid.map((v, k) => (Math.abs(Math.abs(v) - half[k]) < 1e-6 ? Math.sign(v) : 0))));
  return held(kind, look(kind, r.state, r.paints)).some((s) => real.every((c, i) => !facing[i] || s[i] === c));
};

test('photos straight at the faces: all six give the very puzzle, fewer a guess, a corner joins them', () => {
  const kind = 'cuboid355', truth = mixed(kind, 11);
  const read = (image) => fewFrom({ step: 'boxRead', kind, image }), join = (photos) => fewFrom({ step: 'boxJoin', kind, photos });
  const faces = [0, 1, 2, 3, 4, 5].map((pi) => read(flat(kind, truth, pi, pi + 1)));
  assert.deepEqual(faces.map((p) => p.ok && !p.corner), new Array(6).fill(true));
  const all = join(faces);
  assert.deepEqual([all.ok, all.guessed, all.wrong, all.fits], [true, 0, 0, true]);
  assert.ok(held(kind, look(kind, all.state, all.paints)).includes(look(kind, truth).join('')));
  const one = join(faces.slice(0, 1));
  assert.ok(one.ok && one.guessed > 0 && !one.sure && one.wrong === 0);
  solves(kind, one.state);
  // A corner and the three faces it does not show.
  const near = read(corner(kind, truth, [1, 1, 1], 3)), { planes } = photoModel(kind);
  const mixedShots = join([...planes.map((pl, i) => i).filter((i) => planes[i].n.some((v) => v < -0.5)).map((i) => faces[i]), near]);
  assert.deepEqual([mixedShots.ok, mixedShots.guessed, mixedShots.wrong], [true, 0, 0]);
  assert.ok(held(kind, look(kind, mixedShots.state, mixedShots.paints)).includes(look(kind, truth).join('')));
});

test('two corners side by side agree on the faces they share', () => {
  const kind = 'cuboid355', truth = mixed(kind, 12);
  const r = joinBox(kind, [[1, 1, 1], [1, 1, -1]].map((s, i) => readBox(kind, corner(kind, truth, s, 8 + i, { turn: i }))));
  assert.ok(r.ok && r.wrong === 0 && r.seen < r.total, JSON.stringify(r));
  if (!r.loose) assert.ok(shown(kind, truth, r, (n) => n[0] > 0 || n[1] > 0 || n[2] !== 0));
});

// Two of the middle edges the wrong way round, as on a toy taken apart. near: the corner at the first of them.
function flipped(kind) {
  const { model } = boxOf(kind), rs = model.make().state.slice(), at = [];
  for (const place of model.places) {
    const { piece } = place, other = place.fits.find((f) => f.piece === piece && f.r !== rs[piece] && f.colors.length === 2);
    if (other && at.length < 2) { rs[piece] = other.r; at.push(model.parts[piece].home); }
  }
  assert.equal(at.length, 2);
  return { rs, near: at[0].map((v) => (v < 0 ? -1 : 1)) };
}

test('a piece that no turn brings there stands as it is seen, doubted, not repainted', () => {
  const kind = 'cuboid355', { rs } = flipped(kind);
  const r = joinBox(kind, [[1, 1, 1], [-1, -1, -1]].map((s, i) => readBox(kind, corner(kind, rs, s, 20 + i))));
  assert.deepEqual([r.ok, r.fits, r.sure, r.wrong, r.guessed], [true, false, false, 0, 0], JSON.stringify(r));
  assert.equal(r.doubted, 4);
  assert.ok(held(kind, look(kind, r.state, r.paints)).includes(look(kind, rs).join('')));
});

// The moves on a toy that turns every way: a 5x5x5 of small cubes without the layers at x = -2 and 2.
test('flipped middle edges are named, with moves that flip them and nothing else', () => {
  const turn = (ax, [x, y, z], q) => { for (; q > 0; q--) [x, y, z] = ax === 1 ? [z, y, -x] : [-y, x, z]; return [x, y, z]; };
  const LAYER = { F: [2, 2, 3], U: [1, 2, 3], E: [1, 0, 1] }, toy = [];
  for (let x = -1; x <= 1; x++) for (let y = -2; y <= 2; y++) for (let z = -2; z <= 2; z++) toy.push([x, y, z]);
  // Where each square ends that is seen on another place than its own colour's.
  const after = (moves) => {
    const off = [];
    for (const home of toy) [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((_e, a) => {
      if (Math.abs(home[a]) !== (a ? 2 : 1)) return;
      let at = home, way = [0, 0, 0];
      way[a] = Math.sign(home[a]);
      const color = way.join();
      for (const m of moves.split(' ')) {
        const [ax, layer, q] = LAYER[m[0]], n = (q * (m[1] === '2' ? 2 : m[1] === "'" ? 3 : 1)) % 4;
        if (at[ax] === layer) { at = turn(ax, at, n); way = turn(ax, way, n); }
      }
      assert.ok(Math.abs(at[0]) <= 1, 'the shape is back');
      if (way.map((v) => v + 0).join() !== color) off.push([at.map((v) => v + 0).join(), way.map((v) => v + 0).join()].join(' '));
    });
    return off.sort();
  };
  assert.deepEqual(after(ONE), ['0,2,2 0,0,1', '0,2,2 0,1,0']);
  assert.deepEqual(after(PAIR), ['0,2,-2 0,0,-1', '0,2,-2 0,1,0', '0,2,2 0,0,1', '0,2,2 0,1,0']);

  const kind = 'cuboid355', { rs } = flipped(kind), { model } = boxOf(kind);
  const way = edgeFlips(kind, rs);
  assert.equal(way.count, 2);
  const solved = model.make();
  model.load(solved, way.state);
  assert.equal(solved.isSolved(), true);
  // Mixed by the turns of the app as well: solvable once the edges are flipped.
  const mixedUp = model.make();
  model.load(mixedUp, rs);
  mixedUp.apply("R U2 Fw2 L' D2 R' Uw2 B2");
  const back = edgeFlips(kind, mixedUp.state);
  assert.ok(back && back.passes.length && back.passes.every((p) => p.up !== p.front));
  solves(kind, back.state);
  assert.equal(edgeFlips('cuboid344', photoModel('cuboid344').make().state), null);
});

test('a face of one colour in the shade keeps the other colour on it', () => {
  // Each narrow side in turn is dark and throws a little warm light back.
  const kind = 'cuboid355', { rs, near } = flipped(kind), p = readBox(kind, corner(kind, rs, near, 2));
  assert.ok(p.ok && p.corner);
  p.faces.forEach((face, side) => {
    if (face.length !== 15) return;
    const faces = p.faces.map((f, i) => (i === side ? f.map((c) => c && c.map((v, k) => v * 0.5 + [14, 9, 5][k])) : f));
    const r = joinBox(kind, [{ ...p, faces }]);
    assert.deepEqual([r.ok, r.wrong, r.fits], [true, 0, false], JSON.stringify(r));
    const real = look(kind, rs), { slots, half } = boxOf(kind), seen = slots.map((s) => s.mid.some((v, k) => near[k] * v > half[k] - 1e-6));
    assert.ok(held(kind, look(kind, r.state, r.paints)).some((s) => real.every((c, i) => !seen[i] || s[i] === c)));
  });
});

test('another box puzzle than the one chosen is told, not read', () => {
  const p = readBox('cuboid344', corner('cuboid355', mixed('cuboid355', 3), [1, 1, 1], 3));
  assert.equal(p.ok, false);
  assert.equal(p.reason, 'size');
});

test('the marks of a box puzzle lie on the squares of its pieces and leave them with the paint', () => {
  const kind = 'domino', cube = photoModel(kind).make(), { model } = boxOf(kind);
  markPieces(cube, [{ piece: 0, face: 0, mark: 'guess' }, { piece: 1, face: 0, mark: 'doubt' }]);
  assert.deepEqual(countMarks(cube), { guess: 1, doubt: 1 });
  assert.ok(model.parts[0].faces.length > 0);
  clearMarks(cube);
  assert.deepEqual(countMarks(cube), { guess: 0, doubt: 0 });
});

test('the 3x5x5 makes the flipping moves itself: out of shape on the way, back at the end, and in a link', async () => {
  const kind = 'cuboid355', { rs } = flipped(kind), seen = (c) => look(kind, c.state).join(''), names = new Set();
  const edges = boxOf(kind).model.parts.flatMap((p, i) => (p.faces.length === 2 && p.faces.every((f) => !f.normal[0] && !f.mid[0]) ? [i] : []));
  const alone = edges.map((e) => boxOf(kind).model.group.map((_g, r) => new Twisty(kind).state.map((x, i) => (i === e ? r : x)))
    .find((state) => (edgeFlips(kind, state) || {}).count === 1));
  // Two at once, next to each other over every face and across.
  const pairs = edges.flatMap((_e, a) => edges.slice(a + 1).map((b) => alone[a].map((x, i) => (i === b ? alone[edges.indexOf(b)][i] : x))));
  assert.equal(pairs.length, 6);
  const starts = [...alone, ...pairs, Array.from(rs), ...["R U2 Fw2 L' D2 R' Uw2 B2", "R Fw2 L U2 R' B2 L2 Dw2 R F2"].map((mix) => new Twisty(kind).setState(Array.from(rs)).apply(mix).state)];
  for (const start of starts) {
    const cube = new Twisty(kind).setState(start), flips = edgeFlips(kind, start), goal = new Twisty(kind).setState(flips.state);
    const from = seen(cube);
    let bent = 0;
    for (const m of flips.turns) { cube.apply(m); names.add(m[0]); bent += cube.bent; }
    assert.ok(bent > 0 && !cube.bent);
    assert.equal(seen(cube), seen(goal));
    // Taken back move by move it stands as before, and so it does when the way is left in the middle.
    cube.apply(inverse(flips.turns.join(' '), kind).join(' '));
    assert.equal(seen(cube), from);
    cube.apply(flips.turns.slice(0, 5).join(' '));
    assert.ok(cube.bent && !cube.isSolved());
    // Left there, it is known how to bring it back.
    assert.equal(firstBlocked(cube, ['R', "U'", 'Fw']), null);
    const [home] = cube.cameFrom();
    assert.equal(seen(cube.apply(undoMoves(cube, home.moves.map((m) => cube.parse(m))).join(' '))), from);
    const rest = goal.isSolved() ? { moves: [] } : solveAny({ twisty: kind, state: flips.state }), moves = [...flips.turns, ...rest.moves];
    assert.equal(new Twisty(kind).setState(start).apply(moves.join(' ')).isSolved(), true);
    const back = await decodeShare(await encodeShare({ puzzle: kind, state: start, moves, stages: [{ label: 'Eşlik', count: moves.length }] }));
    assert.deepEqual([back.moves, back.solves, back.fits], [moves, true, null]);
  }
  assert.deepEqual([...names].sort().join(''), 'BDEFSU');
  // The turns that keep it in shape stay, and so do the places of all in links already sent.
  const plain = new Twisty(kind);
  assert.equal(plain.built.group.length, 8);
  assert.deepEqual(plain.moves().filter((m) => plain.extraMoves().includes(m)), []);
  assert.ok(plain.scramble(200).every((m) => plain.moves().includes(m)));
  assert.equal(plain.extraMoves().slice(0, 14).join(' '), "U U' D D' F F' B B' E E' E2 S S' S2");
  assert.match(plain.describe("E'"), /orta katmanı/);
});

// Two outlines drawn flat that share more than an edge: no side of either keeps them apart.
const over = (a, b) => ![a, b].some((poly) => poly.some((p, i) => {
  const q = poly[(i + 1) % poly.length], n = [q[1] - p[1], p[0] - q[0]], size = Math.hypot(...n);
  const [s, r] = [a, b].map((list) => list.map((v) => (v[0] * n[0] + v[1] * n[1]) / size));
  return Math.max(...s) <= Math.min(...r) + 0.01 || Math.max(...r) <= Math.min(...s) + 0.01;
}));

test('a 3x5x5 turned out of shape by hand: nothing lies across a cut, the way back is known, the net shows it', () => seeded(355, () => {
  const model = new Twisty('cuboid355'), { def, pieces } = model.built, all = model.handMoves();
  for (const move of ["U'", 'Uw', "Fw'", 'B', 'R', 'Uw2']) assert.ok(all.includes(move), move);
  for (const move of ['E', 'S', 'E2']) assert.ok(!all.includes(move), move);
  assert.ok(!new Twisty('cuboid355').apply(model.scramble().join(' ')).bent);
  // One layer a quarter round: every sticker shows, each on a spot of its own.
  const spots = netOf(new Twisty('cuboid355').apply('U')).stickers.map((s) => [0, 1].map((k) => Math.round(s.points.reduce((sum, p) => sum + p[k], 0))).join());
  assert.equal(new Set(spots).size, 110);
  let bent = 0;
  for (let round = 0; round < 12; round++) {
    const cube = new Twisty('cuboid355'), mix = cube.mix(25);
    for (const text of mix) {
      cube.apply(text);
      // Every piece as it stands is on one side of every cut that a turn goes along.
      for (const [i, c] of cube.cubies.entries()) {
        const points = pieces[i].faces.flatMap((f) => f.points).map((p) => c.m.map((row) => row.reduce((sum, v, k) => sum + v * p[k], 0)));
        for (const cut of def.cuts) {
          const far = points.map((p) => p.reduce((sum, v, k) => sum + v * cut.n[k], 0) - cut.d);
          assert.ok(Math.min(...far) > -1e-6 || Math.max(...far) < 1e-6, text);
        }
      }
    }
    if (!cube.bent) continue;
    bent++;
    const flat = netOf(cube);
    assert.equal(flat.stickers.length, 110);
    for (const [i, a] of flat.stickers.entries())
      for (const b of flat.stickers.slice(i + 1)) if (over(a.points, b.points)) {
        // Only one right behind the other, hidden by it on the puzzle too.
        const [m, n] = [a, b].map((s) => [0, 1].map((k) => s.points.reduce((sum, p) => sum + p[k] / s.points.length, 0)));
        assert.ok(Math.hypot(m[0] - n[0], m[1] - n[1]) < 0.01, mix.join(' '));
      }
    const [home] = cube.cameFrom();
    const back = new Twisty('cuboid355').setState(cube.state).apply(undoMoves(cube, home.moves.map((m) => cube.parse(m))).join(' '));
    assert.ok(!back.bent);
    assert.deepEqual(back.state, home.state);
  }
  assert.ok(bent > 6);
}));

test('a link holds a 3x5x5 out of shape with its answer, and the way back', async () => {
  const cube = new Twisty('cuboid355').apply("U R Fw' B2 L Uw");
  assert.ok(cube.bent);
  const [home] = cube.cameFrom();
  const moves = undoMoves(cube, ['U', 'R', "Fw'", 'B2', 'L', 'Uw'].map((m) => cube.parse(m)));
  const text = await encodeShare({ puzzle: 'cuboid355', state: cube.state, moves, stages: [{ label: 'Şekil', count: moves.length }] });
  const got = await decodeShare(text);
  assert.deepEqual(got.cube.state, cube.state);
  assert.deepEqual(got.moves, moves);
  assert.ok(got.cube.cameFrom().length && home);
  assert.ok(got.cube.apply(got.moves.join(' ')).isSolved());
});
