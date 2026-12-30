import test from 'node:test';
import assert from 'node:assert/strict';
import { netOf, clockNet, unfold, unfolds, solidOf, repaint, showing, colorsOf, paintable, netStickerOf } from '../src/core/unfold.js';
import { reachable, reachWith } from '../src/core/reach.js';
import { TWISTY, Twisty } from '../src/core/twisty.js';
import { SHAPES } from '../src/core/shapes.js';
import { Cube } from '../src/core/cube.js';
import { Gear } from '../src/core/gear.js';
import { Mixup } from '../src/core/mixup.js';
import { Clock } from '../src/core/clock.js';

const make = (name) => (TWISTY[name] ? new Twisty(name) : new Cube(SHAPES[name].n, name));
const ALL = [...Object.keys(TWISTY), ...Object.keys(SHAPES)];
const counts = (net) => {
  const c = {};
  for (const s of net.stickers) if (!s.clip) c[s.color] = (c[s.color] || 0) + 1;
  return c;
};
// Twice the signed area of a polygon, and whether a point lies inside a convex one.
const area = (p) => p.reduce((sum, a, i) => { const b = p[(i + 1) % p.length]; return sum + a[0] * b[1] - b[0] * a[1]; }, 0);
const inside = (poly, [x, y]) => {
  const s = Math.sign(area(poly));
  return poly.every((a, i) => { const b = poly[(i + 1) % poly.length]; return s * ((b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0])) > 1e-6; });
};
const middle = (p) => p.reduce((m, v) => [m[0] + v[0] / p.length, m[1] + v[1] / p.length], [0, 0]);

test('every puzzle that is not a plain cube unfolds', () => {
  for (const name of ALL) assert.ok(unfolds(make(name)), name);
  assert.equal(unfolds(new Cube(3)), false);
  assert.equal(unfolds(new Cube(3, 'mirror')), false);
});

test('the faces of an unfolded solid do not lie on top of each other', () => {
  for (const name of ALL) {
    const puzzle = make(name);
    if (puzzle.def && puzzle.def.square1) continue;
    const net = unfold(solidOf(puzzle).planes);
    assert.ok(net, name);
    const flat = net.faces.map((f, k) => f.points.map(net.place[k]));
    for (let i = 0; i < flat.length; i++) {
      assert.ok(Math.abs(area(flat[i])) > 1e-3, name + ' face ' + i + ' is flat');
      for (let j = 0; j < flat.length; j++)
        if (i !== j) assert.ok(!inside(flat[j], middle(flat[i])), `${name}: face ${i} lies on face ${j}`);
    }
  }
});

test('a puzzle that keeps its shape shows every colour as often after turns as before', () => {
  for (const name of ALL) {
    const puzzle = make(name);
    const solved = netOf(puzzle);
    assert.ok(solved.stickers.length > 0, name);
    assert.ok(solved.stickers.every((s) => s.color !== 'X'), name + ' solved shows a gap');
    const moves = puzzle.scramble ? puzzle.scramble() : "R U R' F2 D L' B";
    puzzle.apply(Array.isArray(moves) ? moves.join(' ') : moves);
    const mixed = netOf(puzzle);
    assert.equal(mixed.stickers.filter((s) => !s.clip).length, solved.stickers.filter((s) => !s.clip).length, name);
    // On a mirror puzzle every place finds its piece, but a smaller one leaves the slivers beside it bare.
    if (TWISTY[name] && TWISTY[name].metal) { assert.ok(mixed.stickers.filter((s) => s.color === 'X').length < mixed.stickers.length / 3, name); continue; }
    if (SHAPES[name] && (!SHAPES[name].metal || SHAPES[name].exact)) continue; // changes shape: drawn on its solved shape
    assert.deepEqual(counts(mixed), counts(solved), name);
  }
});

test('a solved Skewb unfolds into six one-coloured faces', () => {
  const net = netOf(new Twisty('skewb'));
  assert.equal(net.faces.length, 6);
  for (const face of net.faces) {
    const on = net.stickers.filter((s) => inside(face, middle(s.points)));
    assert.equal(on.length, 5);
    assert.equal(new Set(on.map((s) => s.color)).size, 1);
  }
});

test('a sticker painted on the net shows the colour there, the pieces only changing places', () => {
  const near = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 1e-4);
  for (const name of ALL) {
    const puzzle = make(name);
    if (!paintable(puzzle)) { assert.ok((SHAPES[name] && SHAPES[name].metal) || (TWISTY[name] && (TWISTY[name].glued || TWISTY[name].metal)), name); continue; }
    const colours = colorsOf(puzzle), before = counts(netOf(puzzle));
    let painted = 0;
    // A Square-0 has few pieces that can stand in a place, so fewer of the tries take: it gets more.
    // Where a square can only show two colours (1x2x3, Floppy) it goes on until one takes.
    const tries = TWISTY[name] && TWISTY[name].layers ? 40 : 12;
    for (let k = 0; k < tries || (!painted && k < 200); k++) {
      const list = netOf(puzzle).stickers.filter((s) => s.color !== 'X');
      const sticker = list[(k * 7919) % list.length], colour = colours[(k * 31 + Math.floor(k / list.length)) % colours.length];
      if (colour === sticker.color || !repaint(puzzle, sticker, colour)) continue;
      painted++;
      // (A Square-1's middle turned over has its sides a little to the side of where they were.)
      const half = TWISTY[name] && TWISTY[name].square1 && Math.abs(sticker.slot[1]) < 0.2;
      assert.ok(half ? showing(puzzle, { ...sticker, color: colour }) : netOf(puzzle).stickers.some((s) => s.color === colour && near(s.slot, sticker.slot) && near(s.dir, sticker.dir)), name);
      if (!(SHAPES[name] && !SHAPES[name].metal)) assert.deepEqual(counts(netOf(puzzle)), before, name);
    }
    assert.ok(painted > 0, name + ' took no paint');
  }
});

test('a scramble is entered colour by colour, each keeping the ones before', () => {
  const near = (a, b) => a.every((x, i) => Math.abs(x - b[i]) < 1e-4);
  const sameAt = (a, b) => near(a.slot, b.slot) && near(a.dir, b.dir);
  for (const [name, mix] of [['skewb', "R L' U B R' U'"], ['pyraminxduo', "U R L' U'"], ['ultimate', null]]) {
    const goal = new Twisty(name), cube = new Twisty(name), pins = [];
    const turns = mix && goal.moves().filter((m) => !m.endsWith("'"));
    goal.apply(turns ? [0, 1, 2, 0, 3, 1, 2].map((i) => turns[i % turns.length]).join(' ') : goal.moves().slice(0, 9).join(' '));
    const want = netOf(goal).stickers;
    for (const w of want) {
      const s = netOf(cube).stickers.find((x) => sameAt(x, w));
      if (s.color === w.color) continue;
      const find = (list) => reachWith(cube, list);
      assert.equal(repaint(cube, s, w.color, (c) => reachable(c) !== false, { pins, find }), true, name);
      pins.push({ slot: s.slot, dir: s.dir, color: w.color });
      assert.equal(reachable(cube), true);
    }
    const got = netOf(cube).stickers;
    assert.ok(pins.every((p) => got.some((x) => sameAt(x, p) && x.color === p.color)), name + ': a colour painted before is gone');
  }
});

test('an Axis cube and a 3x4x4, whose pieces look alike, are entered in one go too', () => {
  const near = (a, b) => a.every((x, i) => Math.abs(x - b[i]) < 1e-4);
  const sameAt = (a, b) => near(a.slot, b.slot) && near(a.dir, b.dir);
  // Time enough for a busy computer: what is asked here is what the search finds, not how fast.
  const enter = (goal, cube) => {
    const pins = [];
    for (const w of netOf(goal).stickers) {
      if (w.color === 'X') continue; // a place its piece does not cover
      const s = netOf(cube).stickers.find((x) => sameAt(x, w)), pin = { slot: s.slot, dir: s.dir, color: w.color };
      if (s.color !== w.color) assert.equal(repaint(cube, s, w.color, (c) => reachable(c) !== false, { pins, find: (l) => reachWith(cube, l, 20000) }), true, cube.kind);
      pins.push(pin);
      assert.ok(pins.every((p) => showing(cube, p)), cube.kind + ': a colour painted before is gone');
    }
    assert.equal(reachable(cube), true);
  };
  enter(new Cube(3, 'axis').apply("R U F' L D2 B U' R2 F D L' B2 U R'"), new Cube(3, 'axis'));
  enter(new Twisty('cuboid344').apply("R U2 F2 R' D2 Uw2 F2 R U2 R2 B2 L D2 Uw2 R F2 U2 L'"), new Twisty('cuboid344'));
});

test('a wrong colour put on a corner gives way, and a place shown or not is told apart', () => {
  const cube = new Twisty('skewb'), list = netOf(cube).stickers, ok = (c) => reachable(c) !== false;
  const pin = (s, color) => ({ slot: s.slot, dir: s.dir, color });
  assert.equal(repaint(cube, list[0], 'Y', ok), true);
  assert.ok(showing(cube, pin(list[0], 'Y')));
  // Yellow and orange stand side by side on no such corner: the yellow gives way.
  assert.equal(repaint(cube, netOf(cube).stickers[1], 'O', ok, { pins: [pin(list[0], 'Y')], find: (l) => reachWith(cube, l) }), true);
  assert.ok(showing(cube, pin(list[1], 'O')));
  assert.ok(!showing(cube, pin(list[0], 'Y')));
});

test('when the search finds nothing, the change that loses the fewest painted places is taken', () => {
  const ok = (c) => reachable(c) !== false;
  for (const kind of ['skewb', 'pyraminx']) {
    const start = () => new Twisty(kind).apply(new Twisty(kind).scramble().join(' '));
    for (let round = 0; round < 5; round++) {
      const cube = start(), before = cube.state.slice();
      const list = netOf(cube).stickers.filter((s) => s.slot && s.color !== 'X');
      const s = list[round], color = colorsOf(cube).find((c) => c !== s.color);
      const pins = list.filter((x) => x !== s).map((x) => ({ slot: x.slot, dir: x.dir, color: x.color }));
      const lost = () => pins.filter((p) => !showing(cube, p)).length;
      // Nothing painted before: the first change that comes is made.
      const plain = repaint(cube, s, color, ok);
      const any = lost();
      cube.setState(before);
      const done = repaint(cube, s, color, ok, { pins, find: () => null });
      if (plain !== true) continue;
      assert.equal(done, true, kind);
      assert.ok(showing(cube, { slot: s.slot, dir: s.dir, color }), kind);
      assert.ok(ok(cube), kind);
      assert.ok(lost() <= any, `${kind}: ${lost()} lost, ${any} by the first change`);
    }
  }
});

test('a puzzle out of reach already still takes the plain change after an earlier paint', () => {
  const ok = (c) => reachable(c) !== false;
  let tried = 0;
  for (const kind of ['pyraminx', 'skewb']) {
    // One piece turned in place: no turns get there.
    const solved = new Twisty(kind), broken = solved.cubies.map((_, i) => i).flatMap((i) => solved.built.group.map((_, r) => {
      const c = new Twisty(kind), s = c.state;
      s[i] = r;
      return c.setState(s);
    })).find((c) => !ok(c));
    assert.ok(broken, kind);
    const list = netOf(broken).stickers.filter((s) => s.slot && s.color !== 'X'), state = broken.state.slice();
    // Every pair of neighbours in the list: enough to meet the changes that lose the one before.
    for (let k = 1; k < list.length; k++) {
      const first = list[k - 1], s = list[k];
      for (const color of colorsOf(broken)) {
        if (color === s.color) continue;
        broken.setState(state.slice());
        if (repaint(broken, s, color, ok) !== true) continue; // no piece shows it there
        broken.setState(state.slice());
        const pins = [{ slot: first.slot, dir: first.dir, color: first.color }];
        assert.equal(repaint(broken, s, color, ok, { pins, find: (l, ms) => reachWith(broken, l, ms) }), true, kind);
        tried++;
      }
    }
  }
  assert.ok(tried > 50);
});

test('a search cut short does not say there is no such state', () => {
  const cube = new Twisty('masterskewb'), s = netOf(cube).stickers[0];
  assert.equal(reachWith(cube, [{ slot: s.slot, dir: s.dir, color: s.color === 'W' ? 'Y' : 'W' }], 0), null);
  assert.equal(reachWith(new Twisty('square1'), [], 100), null);
});

test('every coloured side of a scrambled shape mod seen in 3D can be named', () => {
  for (const kind of ['pyramorphix', 'morphix', 'axis', 'fisher', 'barrel', 'windmill']) {
    const cube = new Cube(SHAPES[kind].n, kind).apply("R U F2 L D' B R2 U' F");
    cube.cubies.forEach((c, i) => solidOf(cube).faces(c).filter((f) => f.color).forEach((f) => {
      assert.equal(netStickerOf(cube, i, f.normal)?.color, f.color, kind);
    }));
  }
});

// A piece's sides are matched to the places by trying every order, unless they face just the same way:
// the core of a Redi Dodecahedron has twelve, whose orders could never all be tried.
test('a piece with many sides is laid out at once', () => {
  const puzzle = new Twisty('redidodeca'), start = Date.now();
  assert.equal(netOf(puzzle).stickers.length, 132);
  assert.ok(Date.now() - start < 5000);
});

// Which faces of the net (by the middle of each) every sticker lies nearest to, in order of the faces.
const byFace = (net) => net.stickers.reduce((list, s) => {
  const at = middle(s.points), far = net.faces.map((f) => Math.hypot(...middle(f).map((v, k) => v - at[k])));
  list[far.indexOf(Math.min(...far))].push(s.color);
  return list;
}, net.faces.map(() => []));

test('a Gear Cube and a Mixup Cube unfold as a cube does, whichever way their pieces lean', () => {
  for (const [cube, mix] of [[new Gear(), "U R2 F' L3 D B2 R'"], [new Mixup(), "M U R' E3 F2 S L B"]]) {
    assert.ok(unfolds(cube) && !paintable(cube), cube.kind);
    const solved = netOf(cube);
    assert.deepEqual(byFace(solved).map((f) => [f.length, new Set(f).size]), Array(6).fill([9, 1]), cube.kind + ': nine of one colour on each face');
    let leaning = 0;
    for (const move of mix.split(' ')) {
      cube.apply(move);
      const net = netOf(cube);
      assert.deepEqual([net.width, net.height], [solved.width, solved.height], cube.kind + ': the net does not jump');
      for (const f of byFace(net)) assert.equal(f.length >= 8, true, cube.kind + ' ' + move + ': ' + f.length + ' on a face');
      for (const s of net.stickers) assert.ok(!s.slot && s.points.flat().every(Number.isFinite));
      leaning += net.stickers.length !== 54 || net.stickers.some((s, i) => Math.abs(Math.abs(area(s.points)) - Math.abs(area(solved.stickers[i].points))) > 1);
    }
    assert.ok(leaning > 0, cube.kind + ': no piece ever leaned');
  }
  // A quarter turn of the top carries the front's top row to the left.
  const cube = new Mixup().apply('U'), faces = unfold(solidOf(cube).planes).faces, left = faces.findIndex((f) => f.normal[0] < -0.9);
  assert.equal(byFace(netOf(cube))[left].filter((c) => c === 'G').length, 3);
});

test('a Clock is laid flat with the side in front on the left, each hand at its hour', () => {
  const clock = new Clock().apply('UR3+ y2 ALL2-'), hours = (net) => net.sides.map((s) => [s.side, ...s.dials.map((d) => d.hour)]);
  const net = clockNet(clock);
  assert.deepEqual(hours(net), [1, 0].map((side) => [side, ...Array.from({ length: 9 }, (_, i) => clock.dial(side, i).r)]));
  assert.deepEqual(hours(clockNet(clock.apply('y2'))), hours(net).reverse(), 'turned over, the sides change places');
  assert.deepEqual(net.sides.flatMap((s) => s.dials.map((d) => d.index)).sort((a, b) => a - b), [...Array(18).keys()]);
  for (const s of net.sides) for (const d of s.dials) {
    assert.ok(Math.hypot(d.x - s.x, d.y - s.y) + net.dial < net.radius, 'a dial past the rim');
    assert.ok(s.x - net.radius >= 0 && s.x + net.radius <= net.width && s.y + net.radius <= net.height);
  }
  assert.equal(unfolds(clock), false, 'no sticker of it can be painted');
});
