import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Cube } from '../src/core/cube.js';
import { SHAPES } from '../src/core/shapes.js';
import { TWISTY, Twisty } from '../src/core/twisty.js';
import { shortWay, shortName } from '../src/core/short.js';
import { Mixup } from '../src/core/mixup.js';
import { Gear } from '../src/core/gear.js';
import { Clock } from '../src/core/clock.js';

const make = (name) => (TWISTY[name] ? new Twisty(name) : SHAPES[name] ? new Cube(SHAPES[name].n, name)
  : ['mirror', 'void', 'super'].includes(name) ? new Cube(3, name) : new Cube(Number(name.split('x')[0])));

// The answer must solve the puzzle and be no longer than the mix.
const check = (name, mix) => {
  const c = make(name).apply(mix);
  const way = shortWay(c, { maxDepth: mix.split(' ').length, ms: 5000 });
  assert.ok(way, name + ': nothing found for ' + mix);
  assert.ok(way.length <= mix.split(' ').length, name + ': ' + way.join(' '));
  c.apply(way.join(' '));
  assert.ok(c.isSolved(), name + ': ' + mix + ' / ' + way.join(' '));
};

test('a light mix of each cube comes back in as few turns', () => {
  for (const name of ['2x2', '3x3', 'mirror', 'void', 'super', ...Object.keys(SHAPES)]) check(name, "R2 D2 U'");
  check('3x3', "L' B2 F' D' B'");
  check('4x4', "L' 2U F2");
  check('5x5', "R 3F B'");
  check('12x12', "2D2 U2 3R'");
  check('12x12', "6R L' 11U2");
});

test('a light mix of each twisty puzzle comes back in as few turns', () => {
  for (const name of Object.keys(TWISTY)) {
    if (TWISTY[name].square1) continue;
    // On a glued puzzle only some faces can turn: three turns that can be made one after the other.
    if (TWISTY[name].glued) {
      const p = new Twisty(name), mix = [];
      for (let last = ''; mix.length < 3;) {
        const move = p.moves().find((m) => p.parse(m).turn !== last && p.allowed(p.parse(m)));
        p.apply(move);
        mix.push(move);
        last = p.parse(move).turn;
      }
      check(name, mix.join(' '));
      continue;
    }
    const p = new Twisty(name), all = p.moves();
    check(name, [all[3], all[all.length - 2], all[Math.floor(all.length / 2)]].join(' '));
  }
});

test('a solved puzzle needs nothing, a scrambled one is left to the solvers', () => {
  assert.deepEqual(shortWay(new Cube(7)), []);
  const c = new Cube(3).apply("R U F L' D2 B R2 U' F2 L D' B2");
  assert.equal(shortWay(c, { maxDepth: 4, ms: 3000 }), null);
  assert.deepEqual(shortWay(new Twisty('square1').apply('(1,0)')), ['(-1,0)']);
});

test('a painted cube is read by its colours, whichever way it is held', () => {
  const c = new Cube(4).apply("y 2R U'");
  assert.deepEqual(shortWay(c, { maxDepth: 3 }), ['U', "2R'"]);
});

test('a wide turn counts as one, and a cube with no centres is solved whichever way it ends', () => {
  check('5x5', "3Rw U 2Lw'");
  check('4x4', "Rw2 3Uw' F");
  check('void', "M E S' R");
  check('super', "M U2 R' E");
  check('7x7', "3Fw' 2D 4R2");
});

test('deeper mixes: the full search on small puzzles, the beam search on big ones', () => {
  const way = shortWay(make('3x3').apply("R U2 F' L D B2 R'"), { ms: 5000 });
  assert.equal(way.length, 7);
  assert.equal(way.shortest, true);
  for (const [name, mix] of [['megaminx', "R U2' F BL' D2 L"], ['pyraminx', "U L' R B u' l"], ['12x12', "2D2 4L2 6Uw B' U2 5R"]]) {
    const c = make(name).apply(mix), w = shortWay(c, { ms: 5000 });
    assert.ok(w && w.length <= mix.split(' ').length, name + ': ' + (w && w.join(' ')));
    c.apply(w.join(' '));
    assert.ok(c.isSolved(), name);
  }
});

test('the Square-1 is searched too, its slash included', () => {
  check('square1', '/ (3,0) / (-1,2)');
  check('square1', '/ (3,3) / (0,3)');
});

test('a Square-1 mixed with four slashes comes back in its second', () => {
  // The table is made first (once per puzzle, as the app does when the puzzle is chosen): the second
  // is the search's own.
  shortWay(new Twisty('square1').apply('(1,0)'));
  const mix = '(3,-2) / (-1,-3) / (3,0) / (3,6) /';
  const c = new Twisty('square1').apply(mix);
  const way = shortWay(c, { ms: 1000 });
  assert.ok(way, 'nothing found for ' + mix);
  assert.ok(way.length <= mix.split(' ').length, way.join(' '));
  c.apply(way.join(' '));
  assert.ok(c.isSolved(), mix + ' / ' + way.join(' '));
});

test('the search runs on a copy sent to another process', async () => {
  const { shortPayload, shortFrom } = await import('../src/core/short.js');
  const painted = new Cube(3).apply("R U'");
  const sent = JSON.parse(JSON.stringify(shortPayload(painted)));
  assert.deepEqual(shortFrom(sent), { moves: ['U', "R'"], shortest: true });
  const t = new Twisty('megaminx').apply('R U');
  assert.equal(shortFrom(JSON.parse(JSON.stringify(shortPayload(t)))).moves.length, 2);
  assert.deepEqual(shortFrom({ ...shortPayload(new Cube(5)), warm: true }), { ok: true });
});

test('the corners bound the full search: ten turns on a 3x3, a super cube and a shape come back shortest', () => {
  // A 3x3 mixed ten turns was beyond the full search before the corners' count cut it short.
  for (const name of ['3x3', 'super', 'fisher']) {
    const mix = "F2 L' B' F2 D2 U' L2 U2 F2 R";
    const c = make(name).apply(mix), way = shortWay(c, { ms: 5000 });
    assert.ok(way && way.shortest, name + ': ' + (way && way.join(' ')));
    assert.ok(way.length <= 10, name + ': ' + way.join(' '));
    c.apply(way.join(' '));
    assert.ok(c.isSolved(), name);
  }
  // A cube painted with a twisted corner has no way back: the corners say so at once.
  const twisted = new Cube(3);
  const corner = twisted.cubies.find((q) => q.stickers.length === 3);
  const colours = corner.stickers.map((s) => s.color);
  corner.stickers.forEach((s, j) => { s.color = colours[(j + 1) % 3]; });
  assert.equal(shortWay(twisted, { maxDepth: 12, ms: 3000 }), null);
});

test('faces that share no piece are turned in one order only, and still found either way', () => {
  // U and D of a Megaminx share no piece: their turns are tried in one order only.
  for (const mix of ["U D2'", "D2' U", "U D R2 F'", "BR' U D2 L"]) check('megaminx', mix);
});

test('a way the beam finds is made shorter while time is left, and still solves', () => {
  const mix = "F2 L' B' F2 D2 U' L2 U2 F2 U2 R2 B D'";
  const c = make('3x3').apply(mix), way = shortWay(c, { ms: 2000 });
  assert.ok(way, 'nothing found for ' + mix);
  assert.ok(way.length <= 13, way.join(' '));
  c.apply(way.join(' '));
  assert.ok(c.isSolved(), way.join(' '));
});

test('a way is called the shortest on a Dino cube, never on one whose pieces look alike', () => {
  const run = (name) => shortWay(new Twisty(name).apply(new Twisty(name).moves().filter((m) => !m.endsWith("'")).slice(0, 4).join(' ')), { ms: 3000 });
  assert.equal(run('dino').shortest, true);
  assert.ok(!run('dino4').shortest);
});

test('a way on a mirror cube whose centres look alike is not called the shortest', () => {
  assert.ok(!shortWay(make('mirror4').apply("2F2 U 2R2 U' 2L2 U")).shortest);
  assert.equal(shortWay(make('ghost').apply('U R')).shortest, true);
});

test('of several ways the puzzle can stand solved, the nearest gives the way', () => {
  const domino = shortWay(new Twisty('domino').apply('U2 D2 B2 R2 L2 B2'));
  assert.equal(domino.length, 4);
  const tower = new Twisty('tower');
  tower.setState([0, 5, 0, 0, 5, 0, 0, 5, 0, 0, 5, 0]);
  assert.equal(shortWay(tower).length, 2);
});

test('a way is called the shortest only where the solver always finds the fewest turns', () => {
  const name = (p) => shortName(p), twisty = (kind) => name(new Twisty(kind));
  for (const p of [new Cube(2), new Gear()]) assert.equal(name(p), 'En kısa yol');
  for (const kind of ['pyraminx', 'skewb']) assert.equal(twisty(kind), 'En kısa yol', kind);
  for (const p of [new Cube(3), new Cube(3, 'ghost'), new Clock()]) assert.equal(name(p), 'Kısa yol');
  for (const kind of ['dino', 'square1']) assert.equal(twisty(kind), 'Kısa yol', kind);
  for (const p of [new Cube(4), new Mixup(), new Twisty('megaminx')]) assert.equal(name(p), 'Parça parça çöz');
});

test('a centre whose turn does not show takes no turns in a short way', () => {
  const c = new Cube(3, 'ghost').apply("R L U2 R' L' U R L U2 R' L' U F R");
  const way = shortWay(c);
  assert.equal(way.length, 2);
  assert.ok(c.apply(way.join(' ')).isSolved());
});
