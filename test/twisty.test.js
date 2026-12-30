import test from 'node:test';
import assert from 'node:assert/strict';
import { Twisty, TWISTY, stepOf, firstBlocked } from '../src/core/twisty.js';
import { solveAny } from '../src/solver/index.js';
import { STORED } from '../src/solver/cycles.js';
import { t, setLang, missing } from '../src/renderer/i18n.js';

const PIECES = { pyraminx: 14, skewb: 14, diamond: 14, dino: 12, tower: 12, floppy: 9, fto: 42, megaminx: 62, gigaminx: 242, kilominx: 20, square1: 18, square2: 26,
  minipyraminx: 5, masterpyraminx: 30, professorpyraminx: 54, ultimate: 14, dino4: 12, redi: 20, ivy: 10, fadi: 44, domino: 18, cuboid334: 34, cuboid344: 44, cuboid355: 66,
  crystal: 50, teraminx: 542, square0: 10, pyraminxduo: 8, masterskewb: 50, rex: 42, bicube: 13,
  tetraminx: 10, cuboid123: 6, cuboid224: 16, cuboid234: 24, cuboid445: 68,
  pyraminx6: 86, petaminx: 962, mirrorpyra: 15, jing: 14, mirrorskewb: 14, fused: 20, bigblock: 16, alcatraz: 12, helicopter: 32, redidodeca: 51, masterkilominx: 140, pentultimate: 32, starminx1: 51, starminx2: 102, curvycopter: 44, supersquare1: 32 };
const GROUP = { pyraminx: 12, skewb: 12, diamond: 12, dino: 12, tower: 8, floppy: 4, fto: 12, megaminx: 60, gigaminx: 60, kilominx: 60, square1: 24, square2: 24,
  minipyraminx: 12, masterpyraminx: 12, professorpyraminx: 12, ultimate: 12, dino4: 12, redi: 12, ivy: 12, fadi: 12, domino: 8, cuboid334: 8, cuboid344: 8, cuboid355: 8,
  crystal: 60, teraminx: 60, square0: 8, pyraminxduo: 12, masterskewb: 12, rex: 12, bicube: 24,
  tetraminx: 12, cuboid123: 4, cuboid224: 8, cuboid234: 4, cuboid445: 8,
  pyraminx6: 12, petaminx: 60, mirrorpyra: 12, jing: 12, mirrorskewb: 12, fused: 24, bigblock: 24, alcatraz: 24, helicopter: 24, redidodeca: 60, masterkilominx: 60, pentultimate: 60, starminx1: 60, starminx2: 60, curvycopter: 24, supersquare1: 24 };
// The faces a glued puzzle cannot turn when it is solved.
const BLOCKED_AT_START = { bicube: ['L', 'D', 'B'] };
// Turns that leave the solved puzzle looking solved: a corner of the 4-colour Dino whose three edges
// have one colour.
// The biggest take seconds a solve and many more moves: fewer solves, a higher bound.
const SLOW = { teraminx: 2, petaminx: 2, professorpyraminx: 3 }, LONG = { teraminx: 2300, petaminx: 5500, crystal: 100, starminx2: 200 };
const UNSEEN = { dino4: ['UFR', 'UBL', 'DFL', 'DBR'] };
// Pieces one face turn carries (Megaminx: centre, five edges, five corners).
const TURNED = { fto: 15, megaminx: 11, kilominx: 5 };

for (const name of Object.keys(TWISTY)) {
  test(name + ': pieces, turns and their undoing', () => {
    const p = new Twisty(name);
    assert.equal(p.cubies.filter((c) => c.faces.some((f) => f.color)).length, PIECES[name]);
    assert.equal(p.built.group.length, GROUP[name]);
    assert.equal(p.isSolved(), true);
    // A glued puzzle (Bicube) turns only some faces from solved; the others must be refused.
    const shut = (m) => TWISTY[name].glued && !p.allowed(p.parse(m));
    if (BLOCKED_AT_START[name]) assert.deepEqual([...new Set(p.moves().filter(shut).map((m) => p.parse(m).turn))], BLOCKED_AT_START[name]);
    for (const m of p.moves()) {
      if (shut(m)) { assert.throws(() => p.apply(m)); continue; }
      const move = p.parse(m);
      assert.ok(p.affected(move).length > 0, m);
      p.applyParsed(move);
      assert.equal(p.isSolved(), (UNSEEN[name] || []).includes(move.turn), m);
      const back = p.moveText(move.turn, stepOf(-move.step, p.built.turns[move.turn].order));
      assert.equal(p.apply(back).isSolved(), true, m);
      assert.notEqual(p.describe(m), m);
    }
    assert.throws(() => p.parse('Q'));
    assert.throws(() => p.parse('(1,2'));
    if (TURNED[name]) for (const m of p.moves()) assert.equal(p.affected(p.parse(m)).filter((c) => c.faces.some((f) => f.color)).length, TURNED[name], m);
    // A full circle of any turn changes nothing.
    for (const [key, t] of Object.entries(p.built.turns)) {
      if (TWISTY[name].glued && !p.allowed({ turn: key })) continue;
      const one = p.moveText(key, t.steps.includes(1) ? 1 : 2);
      const before = p.state.join();
      for (let i = 0; i < (t.steps.includes(1) ? t.order : 2); i++) p.apply(one);
      assert.equal(p.state.join(), before, key);
    }
  });

  test(name + ': scrambles are solved', () => {
    let longest = 0;
    for (let i = 0; i < (SLOW[name] || (TWISTY[name].big ? 6 : 15)); i++) {
      const p = new Twisty(name);
      p.apply(p.scramble(30).join(' '));
      const r = solveAny({ twisty: name, state: p.state });
      assert.equal(r.ok, true, r.error);
      assert.equal(r.stages.reduce((sum, st) => sum + st.count, 0), r.moves.length);
      assert.equal(p.apply(r.moves.join(' ')).isSolved(), true);
      longest = Math.max(longest, r.moves.length);
    }
    assert.ok(longest > 0 && longest < (LONG[name] || 0) + (TWISTY[name].deep ? 1700 : TWISTY[name].big ? 700 : TWISTY[name].square2 ? 260 : TWISTY[name].square1 ? 90 : 40), String(longest));
  });
}

test('a solved puzzle needs no move; a bad state is refused', () => {
  const p = new Twisty('skewb');
  assert.deepEqual(solveAny({ twisty: 'skewb', state: p.state }).moves, []);
  assert.equal(solveAny({ twisty: 'skewb', state: [1, 2] }).ok, false);
  assert.equal(solveAny({ twisty: 'nothing', state: [] }).ok, false);
});

// No coloured piece of a 3x4x4 stays where it is, so nothing says how a mixed one stands: photos may
// show it turned over as a whole.
test('a mixed 3x4x4 is solved however the whole of it stands', () => {
  const { group, mul } = new Twisty('cuboid344').built;
  assert.equal(group.length, 8);
  for (let i = 0; i < 2; i++) {
    const p = new Twisty('cuboid344');
    p.apply(p.scramble().join(' '));
    group.forEach((_, h) => {
      const state = p.state.map((r) => mul[h][r]), s = solveAny({ twisty: 'cuboid344', state });
      assert.equal(s.ok, true, `whole turn ${h}: ${s.error}`);
      assert.equal(new Twisty('cuboid344').setState(state).apply(s.moves.join(' ')).isSolved(), true);
    });
  }
});

test('a grip turned by hand comes to the written move', () => {
  const p = new Twisty('pyraminx');
  const tip = p.cubies.find((c) => p.grips(c).some((g) => g.turn === 'u'));
  const grips = p.grips(tip);
  assert.deepEqual(grips.map((g) => g.turn), ['u', 'U']);
  assert.equal(p.gripMove(grips[0], 1).text, "u'");
  assert.equal(p.gripMove(grips[0], -1).text, 'u');
  assert.equal(p.gripMove(grips[0], 3), null);
  const t = new Twisty('tower');
  const side = t.grips(t.cubies[0]).find((g) => 'RLFB'.includes(g.turn));
  assert.equal(side.unit, Math.PI);
  assert.equal(t.gripMove(side, 1).text, side.turn + '2');
  assert.equal(t.gripMove(side, 2), null);
});

test("Megaminx turns by fifths: U2' undoes U2, a grip turned three units is U2'", () => {
  const p = new Twisty('megaminx');
  p.apply("U2 R2' F");
  assert.equal(p.apply("F' R2 U2'").isSolved(), true);
  assert.equal(p.describe("U2'").includes('144'), true);
  const grip = p.grips(p.cubies.find((c) => p.affected(p.parse('U')).includes(c)))[0];
  assert.equal(p.gripMove(grip, 3).text, grip.turn + '2');
  assert.equal(p.gripMove(grip, -3).text, grip.turn + "2'");
  assert.equal(p.gripMove(grip, 5), null);
});

test('Kilominx keeps one corner still while it solves', () => {
  const p = new Twisty('kilominx');
  p.apply(p.scramble(40).join(' '));
  const r = solveAny({ twisty: 'kilominx', state: p.state });
  assert.equal(r.ok, true);
  assert.equal(r.moves.some((m) => /^(D|DBL|DL)(2|'|2')?$/.test(m)), false);
});

test('Square-1: «/» only where no piece is cut; (x,y) turns both layers as one move', () => {
  const p = new Twisty('square1');
  assert.equal(p.allowed(p.parse('/')), true);
  p.apply('(1,0)');
  assert.equal(p.allowed(p.parse('/')), false);
  assert.throws(() => p.apply('/'), /Blocked/);
  p.reset().apply('(-1,0) /');
  assert.equal(p.isSolved(), false);
  assert.equal(p.apply('/ (1,0)').isSolved(), true);
  assert.equal(p.parse('(3,2)').parts.length, 2);
  assert.equal(p.apply('(3,2) (-3,-2)').isSolved(), true);
  assert.equal(p.describe('/').includes('180'), true);
  for (const m of p.scramble()) assert.ok(m === '/' || /^\(-?\d+,-?\d+\)$/.test(m), m);
});

test('Square-1: a scramble that ends in the wrong parity is still solved', () => {
  // reached cube shape the odd way: the cube-shape moves alone could not finish it
  const scramble = '(0,4) / (6,-1) / (6,6) / (-3,6) / (6,6) / (3,1) / (-3,3) / (2,0) / (3,-3) / (6,6) / (6,6) / (-3,3) /';
  for (let i = 0; i < 25; i++) {
    const p = new Twisty('square1');
    p.apply(i ? p.scramble().join(' ') : scramble);
    const r = solveAny({ twisty: 'square1', state: p.state });
    assert.equal(r.ok, true, r.error);
    assert.equal(p.apply(r.moves.join(' ')).isSolved(), true);
  }
});

test('a scramble never leaves a small puzzle solved', () => {
  for (const kind of ['floppy', 'tower', 'minipyraminx']) {
    for (let i = 0; i < 2000; i++) {
      const p = new Twisty(kind);
      assert.equal(p.apply(p.scramble(20).join(' ')).isSolved(), false, kind);
    }
  }
});

test('the first blocked turn of a run is named and the puzzle left as it was', () => {
  const p = new Twisty('bicube'), before = p.state.join();
  assert.equal(firstBlocked(p, ['L']), 'L');
  assert.equal(firstBlocked(p, ['U', 'F', "R'"]), null);
  assert.equal(firstBlocked(p, ['R', 'D']) === null, new Twisty('bicube').apply('R').allowed(p.parse('D')));
  assert.equal(p.state.join(), before);
  assert.equal(firstBlocked(new Twisty('megaminx'), ['U', 'R2']), null);
  assert.equal(firstBlocked(new Twisty('square1'), ['(1,0)', '/']), '/');
});

// The stored turns (tools/cycles.js) must go with the puzzle as it is cut now. Each cycles three pieces of its
// own kind; other kinds, which are put right after it, may move too.
for (const [name, kinds] of Object.entries(STORED)) {
  test(name + ': every stored cycle carries just three pieces of one kind', () => {
    const p = new Twisty(name);
    const kindOf = (c) => c.faces.filter((f) => f.color).length + '@' + Math.hypot(...c.home).toFixed(3);
    // A piece of one colour that only turned where it stands (the centres of the Starminx II) looks untouched.
    const seen = (c) => c.r && (c.faces.filter((f) => f.color).length > 1
      || [0, 1, 2].some((i) => Math.abs(c.m[3 * i] * c.home[0] + c.m[3 * i + 1] * c.home[1] + c.m[3 * i + 2] * c.home[2] - c.home[i]) > 1e-6));
    for (const alg of kinds.flat()) {
      p.reset().apply(alg);
      const moved = {};
      for (const c of p.cubies) if (seen(c) && c.faces.some((f) => f.color)) moved[kindOf(c)] = (moved[kindOf(c)] || 0) + 1;
      assert.ok(Object.values(moved).includes(3), alg);
    }
  });
}

test('a glued puzzle is not scrambled by turning one face to and fro', () => {
  for (const name of Object.keys(TWISTY).filter((k) => TWISTY[k].glued)) for (let i = 0; i < 5; i++) {
    const p = new Twisty(name), faces = p.scramble().map((m) => p.parse(m).turn);
    assert.equal(faces.length, 25, name);
    assert.ok(faces.every((f, k) => f !== faces[k - 1]), name);
  }
});

test('no word of a move is asked for in another language that has none: the letters of a face are not words', () => {
  setLang('en');
  try {
    missing.clear();
    for (const kind of Object.keys(TWISTY)) {
      const p = new Twisty(kind);
      for (const [key, d] of Object.entries(p.def.turns)) for (const step of d.steps) p.describe(p.moveText(key, step), t);
    }
    assert.deepEqual([...missing], []);
  } finally {
    setLang('tr');
  }
});
