import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { Cube, scramble } from '../src/core/cube.js';
import { SHAPES } from '../src/core/shapes.js';
import { TWISTY, Twisty } from '../src/core/twisty.js';
import { Clock } from '../src/core/clock.js';
import { Gear } from '../src/core/gear.js';
import { Mixup } from '../src/core/mixup.js';
import { countMarks, marksNow, putMarks, middles } from '../src/core/marks.js';
import { inverse } from '../src/core/lessons/index.js';
import { PATTERNS } from '../src/core/patterns.js';
import { reachable } from '../src/core/reach.js';
import { STAGES, MOST_TEXT, MOST_MOVES, snapshot, encodeShare, decodeShare, endsSolved, holdsMoves, hasLook } from '../src/core/share.js';
import { BOXES } from '../src/core/layout.js';
import { solveAny } from '../src/solver/index.js';
import { WORDS } from '../src/renderer/i18n.js';

const KIND = { mirror: 'mirror', void: 'void', super: 'super', picture: 'super', sudoku: 'super' };
const NAMES = [...Array.from({ length: 20 }, (_, i) => (i + 2) + 'x' + (i + 2)), ...Object.keys(KIND), ...Object.keys(SHAPES), ...Object.keys(TWISTY), 'clock', 'gear', 'mixup'];
const fresh = (name) => (name === 'clock' ? new Clock() : name === 'gear' ? new Gear() : name === 'mixup' ? new Mixup() : TWISTY[name] ? new Twisty(name) : SHAPES[name] ? new Cube(SHAPES[name].n, name)
  : KIND[name] ? new Cube(3, KIND[name]) : new Cube(parseInt(name, 10)));
const plain = (c) => !c.twisty && c.kind === 'nxn';
const how = (c) => (c.twisty ? c.state.join() : plain(c) ? c.facelets().join('') + '|' + marksNow(c).join() : c.cubies.map((x) => x.m.map((v) => v || 0).join()).join('|'));
const LOOK = { W: 0xeeeeee, Y: 0xddcc11, R: 0xaa1122, O: 0xff7711, G: 0x119944, B: 0x0133aa };
const back = (moves, name) => moves.slice().reverse().map((m) => inverse(m, name)[0]);

// The bytes of a link made by hand, with the check sum that makes them pass for whole.
const sum = (b) => { let h = 0x811c9dc5; for (const v of b) h = Math.imul(h ^ v, 0x01000193) >>> 0; return (h ^ (h >>> 16)) & 0xffff; };
const text64 = (b) => Buffer.from(b).toString('base64url');
const craft = (b, version = '1') => version + 'r' + text64([...b, sum(b) >> 8, sum(b) & 255]);
const name = (s) => [s.length, ...Buffer.from(s, 'latin1')];
const packed = async (bytes) => text64(new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer()));

test('the app has ninety-seven puzzles, and a link knows each', () => { assert.equal(NAMES.length, 97); });
test('the package says how many puzzles there are', () => {
  const { description } = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  assert.equal(/(\d+) puzzles/.exec(description)[1], String(NAMES.length));
});

for (const puzzle of NAMES)
  test('a solution of ' + puzzle + ' goes in a link and back', async () => {
    const c = fresh(puzzle), mix = c.twisty ? c.scramble() : scramble(c.n);
    if (c.clock) mix.push('UR0+', 'ALL6-');
    if (!c.twisty && c.n === 3) mix.push('M', "E'", 'S2', 'x', "y'", 'z2');
    c.apply(mix.join(' '));
    const moves = back(mix, puzzle), stages = [{ label: 'Merkezler', count: 1 }, { label: 'Kenarlar', count: moves.length - 1 }];
    if (plain(c)) putMarks(c, Array.from({ length: 6 * c.n * c.n }, (_, i) => [null, 'guess', 'doubt', 'place'][i % 4]));
    const look = hasLook(puzzle) ? LOOK : null, photo = puzzle === 'picture' || puzzle === 'sudoku';
    const text = await encodeShare({ puzzle, ...snapshot(c), look, photo, moves, stages });
    assert.match(text, /^1[rz][\w-]+$/);
    assert.ok(text.length < MOST_TEXT);
    assert.equal(endsSolved({ puzzle, ...snapshot(c) }, moves), true);
    const r = await decodeShare(text);
    assert.equal(r.puzzle, puzzle);
    assert.equal(how(r.cube), how(c));
    assert.deepEqual(r.look, look);
    assert.equal(r.photo, photo);
    assert.deepEqual(r.stages, stages);
    assert.equal(r.moves.length, moves.length);
    // The moves are the same ones: both puzzles end the same way, solved.
    c.apply(moves.join(' '));
    r.cube.apply(r.moves.join(' '));
    assert.equal(how(r.cube), how(c));
    assert.equal(r.cube.isSolved(), true);
  });

test('every way a cube is solved, with its stages', async () => {
  const big = (c) => ({ cubies: c.cubies.map((x) => x.m) });
  const ways = [...['short', 'layers', 'cross', 'first', 'f2l'].map((method) => ['3x3', { method }]),
    ...Object.keys(PATTERNS).map((pattern) => ['3x3', { pattern }]), ['void', { method: 'layers' }], ['mirror', { method: 'cross' }],
    ['fisher', { method: 'f2l', twists: true }], ['super', { pattern: 'checker', twists: true }], ['4x4', {}], ['5x5', { pattern: 'checker' }], ['7x7', {}]];
  for (const [puzzle, more] of ways) {
    const c = fresh(puzzle).apply(scramble(parseInt(puzzle, 10) || 3).join(' '));
    const r = solveAny({ n: c.n, colors: c.n <= 3 ? c.facelets(plain(c) ? 'color' : 'face') : undefined, ...(c.n > 3 || more.twists ? big(c) : {}), ...more });
    assert.equal(r.ok, true, puzzle + ' ' + r.error);
    const back = await decodeShare(await encodeShare({ puzzle, ...snapshot(c), moves: r.moves, stages: r.stages }));
    assert.deepEqual(back.stages, r.stages, puzzle);
    // The sender is told the same as the receiver: a part of the way and a pattern do not solve the cube.
    assert.equal(back.solves, !more.pattern && !['cross', 'first', 'f2l'].includes(more.method), puzzle + ' ' + JSON.stringify(more));
    assert.equal(endsSolved({ puzzle, ...snapshot(c) }, r.moves), back.solves);
    assert.equal(how(back.cube), how(c));
    assert.equal(how(back.cube.apply(back.moves.join(' '))), how(c.apply(r.moves.join(' '))));
  }
});

test('the answers of the other solvers', async () => {
  for (const puzzle of ['pyraminx', 'skewb', 'bicube', 'square1', 'tower', 'kilominx', 'clock', 'gear', 'mixup']) {
    const c = fresh(puzzle);
    c.apply(c.scramble().join(' '));
    const r = c.solve ? c.solve() : solveAny({ twisty: puzzle, state: c.state });
    assert.equal(r.ok, true, puzzle);
    const back = await decodeShare(await encodeShare({ puzzle, ...snapshot(c), moves: r.moves, stages: r.stages }));
    assert.deepEqual(back.stages, r.stages, puzzle);
    assert.deepEqual(back.moves.length, r.moves.length);
    assert.equal(endsSolved({ puzzle, ...snapshot(c) }, r.moves), true, puzzle);
    assert.equal(back.cube.apply(back.moves.join(' ')).isSolved(), true, puzzle);
  }
});

test('a link of the biggest cube holds thousands of moves', async () => {
  const c = fresh('21x21').apply(scramble(21).join(' ')), moves = scramble(21, 8000);
  const text = await encodeShare({ puzzle: '21x21', ...snapshot(c), moves });
  const r = await decodeShare(text);
  assert.deepEqual(r.moves, moves.map((m) => m.replace(/^2(?=.w)/, '')));
  assert.equal(r.solves, null); // too many to play when the link is opened
  assert.equal(endsSolved({ puzzle: '21x21', ...snapshot(c) }, moves), null);
  await assert.rejects(encodeShare({ puzzle: '21x21', ...snapshot(c), moves: scramble(21, MOST_MOVES + 1) }));
});

// ---------- links without their moves ----------

const ROOM = 2000 - 'https://hero-999-dev.github.io/rubik-cube-solver/renderer/#s='.length;

test('a link too long leaves the moves out, and the same moves are found again', async () => {
  for (const [puzzle, n] of [['11x11', 11], ['21x21', 21]]) {
    const c = fresh(puzzle).apply('x y ' + scramble(n).join(' '));
    const r = solveAny({ n, cubies: c.cubies.map((x) => x.m) }); // as the app asks for a cube it turned itself
    const sent = { puzzle, ...snapshot(c), look: LOOK, moves: r.moves, stages: r.stages };
    assert.ok((await encodeShare(sent)).length > ROOM, puzzle);
    const text = await encodeShare({ ...sent, most: ROOM });
    assert.match(text, /^2[rz][\w-]+$/);
    assert.equal(holdsMoves(text), false);
    assert.ok(text.length <= ROOM, puzzle + ' ' + text.length);
    const back = await decodeShare(text);
    assert.equal(how(back.cube), how(c));
    assert.deepEqual([back.puzzle, back.look, back.photo, back.moves, back.stages, back.pattern, back.count, back.solves], [puzzle, LOOK, false, null, [], '', r.moves.length, null]);
    const again = solveAny({ n, colors: back.cube.facelets() }); // as it asks for a cube that came as its colours
    assert.equal(again.ok, true);
    assert.equal(back.same(again.moves), true, puzzle);
    assert.equal(back.same(again.moves.with(5, again.moves[5] === 'U' ? 'D' : 'U')), false);
    assert.equal(back.same(again.moves.slice(1)), false);
  }
});

test('marks, labels and a pattern go in a link without moves', async () => {
  const c = fresh('12x12').apply(scramble(12).join(' ')), moves = scramble(12, 2500);
  putMarks(c, Array.from({ length: 864 }, (_, i) => [null, 'guess', 'doubt', 'place'][(i * i) % 7 % 4]));
  c.labels = true;
  const text = await encodeShare({ puzzle: '12x12', ...snapshot(c), look: LOOK, moves, stages: [{ label: 'Merkezler', count: 2000 }, { label: 'Desen: ' + PATTERNS.checker.label, count: 500 }], most: ROOM });
  assert.equal(text[0], '2');
  assert.ok(text.length <= ROOM);
  const r = await decodeShare(text);
  assert.equal(how(r.cube), how(c));
  assert.deepEqual([r.cube.labels, r.pattern, r.look], [true, 'checker', LOOK]);
  assert.equal(r.same(moves), true);
});

test('the biggest twisty puzzle fits, and what fits whole keeps its moves', async () => {
  const c = new Twisty('teraminx');
  c.apply(c.scramble().join(' '));
  const sent = { puzzle: 'teraminx', ...snapshot(c), moves: c.scramble(3000), most: ROOM };
  const text = await encodeShare(sent);
  assert.equal(text[0], '2');
  assert.ok(text.length <= ROOM);
  const r = await decodeShare(text);
  assert.equal(how(r.cube), how(c));
  assert.equal(r.same(sent.moves), true);
  assert.equal((await encodeShare({ ...sent, moves: c.scramble(20) }))[0], '1');
  // Puzzles with several ways of being solved, or whose states cannot be judged, always keep them.
  for (const puzzle of ['3x3', 'mirror4', 'skewb', 'bicube', 'fused', 'clock']) {
    const p = fresh(puzzle), way = p.twisty ? p.scramble(400) : scramble(p.n, 400);
    assert.equal((await encodeShare({ puzzle, ...snapshot(p), moves: way, most: 0 }))[0], '1', puzzle);
  }
});

test('every puzzle whose moves may be left out can be judged', () => {
  for (const [kind, def] of Object.entries(TWISTY)) if (def.big && !def.glued) assert.equal(reachable(new Twisty(kind)), true, kind);
});

test('moves that do not solve a plain cube are no solution', async () => {
  const sent = (n, mix, moves, stages) => encodeShare({ puzzle: n + 'x' + n, ...snapshot(new Cube(n).apply(mix)), moves, stages }).then(decodeShare);
  for (const n of [2, 4, 5, 11]) {
    await assert.rejects(sent(n, 'R', ['U', 'F', 'D2']), /state/, n + 'x' + n);
    assert.equal((await sent(n, 'R', ["R'"])).solves, true);
  }
  // A part of the way on a 3x3, and a pattern on any size, end so.
  assert.equal((await sent(3, 'R U', ["U'"])).solves, false);
  assert.equal((await sent(3, 'R', ["R'"])).solves, true);
  assert.equal((await sent(5, 'R', ["R'", 'U2'], [{ label: 'Desen: ' + PATTERNS.checker.label, count: 2 }])).solves, false);
});

test('a move is written as the app writes it, however it came', async () => {
  const c = new Cube(4).apply("2B' 3Fw2 D' U' Rw"); // what the moves solve
  const { moves } = await decodeShare(await encodeShare({ puzzle: '4x4', ...snapshot(c), moves: ["2Rw'", "R2'", "R'2", '1U', '1Dw', '3Fw2', '2B'] }));
  assert.deepEqual(moves, ["Rw'", 'R2', 'R2', 'U', 'D', '3Fw2', '2B']);
  await assert.rejects(encodeShare({ puzzle: '4x4', ...snapshot(c), moves: ['5R'] }));
  await assert.rejects(encodeShare({ puzzle: '4x4', ...snapshot(c), moves: ['<b>'] }));
});

test('marks go with the cube, and no marks are none', async () => {
  const c = new Cube(3).apply("R U F'");
  assert.equal(snapshot(c).marks, null);
  putMarks(c, Array.from({ length: 54 }, (_, i) => (i < 27 ? 'guess' : i < 30 ? 'doubt' : null)));
  const r = await decodeShare(await encodeShare({ puzzle: '3x3', ...snapshot(c), moves: ['F', "U'", "R'"] }));
  assert.deepEqual(countMarks(r.cube), { guess: 27, doubt: 3 });
  assert.equal(r.look, null);
});

test('letters that name no colours stay labels in a link, and when it is shared on', async () => {
  const c = new Cube(3).apply("R U F'"), look = { W: 0x74c230, Y: 0x923aa5, R: 0xba1420, O: 0xf0cc19, G: 0xe9e9e9, B: 0x28bedc }, moves = ['F', "U'", "R'"];
  const sent = async (cube, more) => decodeShare(await encodeShare({ puzzle: '3x3', ...snapshot(cube), ...more, moves }));
  assert.equal(!!(await sent(c, { look })).cube.labels, false);
  assert.deepEqual(middles((await sent(c, { look })).cube), { up: c.facelets()[4], front: c.facelets()[22] });
  c.labels = true;
  for (const more of [{ look }, {}]) {
    const once = await sent(c, more), twice = await sent(once.cube, { look: once.look });
    for (const r of [once, twice]) {
      assert.equal(r.cube.labels, true);
      assert.equal(middles(r.cube), null);
      assert.deepEqual(r.look, more.look || null);
    }
  }
});

test('a stage without a number leaves the stages out, never the moves', async () => {
  const c = new Cube(3).apply('R');
  const r = await decodeShare(await encodeShare({ puzzle: '3x3', ...snapshot(c), moves: ["R'"], stages: [{ label: 'x', count: 1 }] }));
  assert.deepEqual([r.moves, r.stages], [["R'"], []]);
});

test('every stage the solvers name has its number', () => {
  const dir = path.resolve(import.meta.dirname, '..', 'src', 'solver'), named = new Set();
  for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.js')))
    for (const [, text] of fs.readFileSync(path.join(dir, f), 'utf8').matchAll(/'([^'\n]+)'/g)) if (Object.hasOwn(WORDS, text)) named.add(text);
  assert.ok(named.size >= 18, String(named.size));
  assert.deepEqual([...named].filter((text) => !STAGES.includes(text)), []);
  for (const p of Object.values(PATTERNS)) assert.ok(STAGES.includes('Desen: ' + p.label), p.label);
});

// Links made when the format was new. They must open the same for good: should one of these fail, the
// order of the pieces, rotations, moves or stages was changed, and links people have sent are broken.
const FROZEN = {
  '3x3': ["R U2 F' L D B2", "B2 D' L' F U2 R'", '1zBcFHAYAwEATArReKnJjDB2r5MeP9bLgtQKkGZcchkwRASxpoLFmuJLJgQmIw93kds0RC_N4f'],
  '5x5': ["R 2U' 2Fw2 D L2 M", "M' L2 D' Fw2 2U R'", '1zPc7LCQIBDATQ-a4oHm1le7Mtm_MsiejlMTAwic_nCUII0R8UWZa0JdnJN7WSmCQKkv6RadeUMDUYYCkNtEuLxDO0tNg0jSXKmJuLPS8QBw7cro_7haLA1_sD'],
  mirror: ["R U F' L2 D B'", "B D' L2 F U' R'", '1rBm1pcnJvcgAEBAEEBAYVFQoCAgMTAxERChQUCAILCAIWCgEBAAYABgsJCggGBwABAgABAec8'],
  fisher: ["R U F' L2 D B'", "B D' L2 F U' R'", '1rBmZpc2hlcgAEBAEEBAYVFQoCAgMTAxERChQUCAILCAIWCgEBAAYABgsJCggGBwABAgABAQVE'],
  mirror4: ["R 2U F' L2 2R D", "D' 2R' L2 F 2U' R'", '1zNcOxDYAwDATAd2KFBz-FA2zCUhQIKSuwOBUn3XRfYzzjhLs3d2fWlKReSqlgCkBnRCVTjOi7sDEy_mZoaPO6UJNZgdnxfg'],
  megaminx: ["R U2' F' DR", "DR' F U2 R'", '1zTccxCoAwDEDRn9CApqS7IL1Bl97IQcShzh5fdPJtbxr7sY3zuiE03Esh3Gm09zTTXKhUy_wJYgIY9t0QIZGWpHNfHw'],
  skewb: ["UFR DFR' UFL", "UFL' DFR UFR'", '1rBXNrZXdiAAAACAMKCwgIBQgEAwoEAQEAAwADBwQBGOw'],
  square1: ['/ (3,0) / (0,3) / (1,-2)', '(-1,2) / (0,-3) / (-3,0) /', '1rB3NxdWFyZTEADgkJCQkQEA4RDAwREQEBEQMAAQEABgAGOAA_AB4AdQU'],
  clock: ['UR3+ DL2- y2 ALL1- U4+', 'U4- ALL1+ y2 DL2+ UR3-', '1zY03OyU_OZuBkZuBiZObmYmRgBgFubkZGRkYGVgZW04hkcY6tBwA'],
  gear: ["U R' F3 D2 L' B", "B' L D2' F3' R U'", '1rBGdlYXIAGEA8XYQPAAQqQHIEEhJAcgQABCpLimkYQDwBAQAGAAY4LCQbCwG6tA'],
  mixup: ["M U R' E3 F2 S L B", "B' L' S' F2 E3' R U' M'", '1rBW1peHVwAAYKCiNCKxU-Fy8gQwAOHANBBiEGBR0hDyAPAQEACAAIEA0hCB4DARNtOw'],
};
for (const [puzzle, [mix, moves, text]] of Object.entries(FROZEN))
  test('a link of ' + puzzle + ' made earlier still opens', async () => {
    const r = await decodeShare(text);
    assert.equal(r.puzzle, puzzle);
    assert.equal(how(r.cube), how(fresh(puzzle).apply(mix)));
    assert.equal(r.moves.join(' '), moves);
    assert.deepEqual(r.stages, [{ label: 'Kısa yol', count: r.moves.length }]);
  });

// The same for links without moves: the puzzle, the pattern and the check sum of the sender's moves.
const FROZEN_2 = {
  '4x4': ["R 2U' 3Fw2 D L2 2B", 'checker', '2rAzR4NAAAMJEi22yyYdhjNSTzImPcKFp-4pouoZTiKB4RpJTmNxUA9ufEoIpJNQ'],
  megaminx: ["R U2' F' DR", '', '2rCG1lZ2FtaW54AAAQRzVCk01LJG_3ojNf33jbLjbt9k1ybl5b1V63RDAQkgPvvjw2XQF3YXZpdsEsAAD02t476VJG'],
};
const longWay = (mix, puzzle) => { const way = back(mix.split(' '), puzzle); return [...way, ...Array.from({ length: 240 }, (_, i) => way[i * i % 11 % way.length])]; };
for (const [puzzle, [mix, pattern, text]] of Object.entries(FROZEN_2))
  test('a link of ' + puzzle + ' without moves made earlier still opens', async () => {
    const r = await decodeShare(text), moves = longWay(mix, puzzle);
    assert.deepEqual([r.puzzle, r.pattern, r.count, r.moves], [puzzle, pattern, moves.length, null]);
    assert.equal(how(r.cube), how(fresh(puzzle).apply(mix)));
    assert.equal(r.same(moves), true);
  });

test('a box read in colours of its own keeps them in both kinds of link', async () => {
  for (const puzzle of BOXES) {
    const c = new Twisty(puzzle);
    c.apply('R2 U2');
    c.labels = true;
    const sent = { puzzle, ...snapshot(c), look: LOOK, moves: ['U2', 'R2'] };
    for (const text of [await encodeShare(sent), await encodeShare({ ...sent, most: 0 })]) {
      const r = await decodeShare(text);
      assert.deepEqual(r.look, LOOK, puzzle);
      assert.equal(r.cube.labels, true, puzzle);
      assert.equal(how(r.cube), how(c));
    }
    assert.equal((await decodeShare(await encodeShare({ ...sent, look: null, labels: false }))).look, null);
  }
  // Other puzzles have none, and one with a colour missing is not sent black.
  const skewb = { puzzle: 'skewb', ...snapshot(new Twisty('skewb').apply('UFR')), moves: ["UFR'"] };
  assert.ok(await decodeShare(await encodeShare(skewb)));
  await assert.rejects(encodeShare({ ...skewb, look: LOOK }), /look/);
  await assert.rejects(encodeShare({ puzzle: '3x3', ...snapshot(new Cube(3).apply('R')), moves: ["R'"], look: { W: 1 } }), /look/);
  for (const flag of [1, 2, 8]) await assert.rejects(decodeShare(craft([...name('skewb'), flag, ...Array(40).fill(0)])), /flags/);
});

const bad = (text, why) => assert.rejects(decodeShare(text), (e) => e instanceof Error, why);
const solved3 = [...'WRGYOB'].flatMap((c) => Array(9).fill('WYROGB'.indexOf(c)));
const oneMove = [0, 0, 1, 6, 0]; // no stages, one move: R

test('what is no link at all is refused', async () => {
  const good = FROZEN['3x3'][2];
  for (const text of [undefined, null, 5, {}, '', '1', '1z', '1r', '1zz', '1z%%%', '2' + good.slice(1), '1x' + good.slice(2), 'z' + good, good + ' ', '1r' + 'A'.repeat(MOST_TEXT)]) await bad(text, String(text).slice(0, 20));
  await bad('1r' + good.slice(2));
});

test('a link that swells when unpacked is stopped', async () => {
  const bomb = '1z' + await packed(new Uint8Array(20e6));
  assert.ok(bomb.length < MOST_TEXT);
  const began = performance.now();
  await bad(bomb);
  assert.ok(performance.now() - began < 2000);
});

test('a link cut short anywhere, or with a letter changed, is never read as another', async () => {
  for (const puzzle of ['3x3', 'skewb', 'square1', 'clock', 'megaminx']) {
    const text = FROZEN[puzzle][2], right = await decodeShare(text);
    for (let i = 0; i < text.length; i++) {
      await bad(text.slice(0, i), puzzle + ' cut at ' + i);
      // The last letter can hold bits that mean nothing.
      const r = await decodeShare(text.slice(0, i) + (text[i] === 'A' ? 'B' : 'A') + text.slice(i + 1)).catch(() => null);
      if (r) assert.equal(how(r.cube) + r.moves.join(), how(right.cube) + right.moves.join(), puzzle + ' changed at ' + i);
    }
  }
});

test('a name that is no puzzle is refused', async () => {
  for (const n of ['__proto__', 'constructor', 'toString', '99x99', '22x22', '1x1', '3x4', '03x3', '', 'x'.repeat(24), '3x3\n']) await bad(craft([...name(n), 0, ...solved3, ...oneMove]), n);
  await bad(craft([200, 51, 120, 51]));
});

test('a state out of range, out of place or out of reach is refused', async () => {
  const none = (n) => Array(n).fill(0);
  assert.ok(await decodeShare(craft([...name('3x3'), 0, ...solved3, ...oneMove]))); // the same by hand is right
  assert.ok(await decodeShare(craft([...name('mirror'), 0, ...none(26), 0, 0, 2, 6, 6, 0, 1])));
  const twoSwapped = solved3.slice();
  [twoSwapped[7], twoSwapped[19]] = [twoSwapped[19], twoSwapped[7]]; // one edge turned over
  for (const [why, bytes] of Object.entries({
    'colour 6': [...name('3x3'), 0, 6, ...solved3.slice(1), ...oneMove],
    'all white': [...name('3x3'), 0, ...none(54), ...oneMove],
    'one edge over': [...name('3x3'), 0, ...twoSwapped, ...oneMove],
    'rotation 24': [...name('mirror'), 0, 24, ...none(25), 0, 0, 2, 6, 6, 0, 1],
    'rotation 200': [...name('skewb'), 0, 200, ...none(13), 0, 0, 2, 0, 1],
    'two in one place': [...name('mirror'), 0, 1, ...none(25), 0, 0, 2, 6, 6, 0, 1],
    'two in one place, skewb': [...name('skewb'), 0, 1, ...none(13), 0, 0, 2, 0, 1],
    'torn clock': [...name('clock'), 0, 5, ...none(18), 0, 0, 1, 0],
    'hour 12': [...name('clock'), 0, 12, ...none(18), 0, 0, 1, 0],
    'side 2': [...name('clock'), 0, ...none(18), 2, 0, 0, 1, 0],
    'unknown flag': [...name('3x3'), 16, ...solved3, ...oneMove],
    'labels on a mirror cube': [...name('mirror'), 8, ...none(26), 0, 0, 2, 6, 6, 0, 1],
    'marks on a mirror cube': [...name('mirror'), 1, ...none(54), 0, 0, 2, 6, 6, 0, 1],
    'pictures on a plain cube': [...name('3x3'), 4, ...solved3, ...oneMove],
    'mark 4': [...name('3x3'), 1, ...solved3, ...Array(54).fill(4), ...oneMove],
  })) await bad(craft(bytes), why);
  // A corner turned where it stands, on a cube known by its pieces, with a way that solves nothing.
  const c = new Cube(3, 'void');
  const corner = snapshot(c).state.slice(), k = c.cubies.findIndex((p) => p.home.every((v) => v === 2));
  for (let w = 1; w < 24; w++) {
    corner[k] = w;
    await bad(craft([...name('void'), 0, ...corner, 0, 0, 2, 6, 6, 0, 1]), 'corner ' + w);
  }
});

test('moves that are none, too many, blocked or unknown are refused', async () => {
  const head = [...name('3x3'), 0, ...solved3];
  for (const [why, bytes] of Object.entries({
    none: [...head, 0, 0, 0],
    'no such turn': [...head, 0, 0, 1, 200, 0],
    'no such way': [...head, 0, 0, 1, 6, 3],
    'more than there are': [...head, 0, 0, 9, 6, 0],
    'sixty thousand': [...head, 0, 0xea, 0x60, ...Array(2000).fill(6)],
    'bytes left over': [...head, ...oneMove, 0],
    'middle turn of an even cube': [...name('2x2'), 0, ...[...'WRGYOB'].flatMap((x) => Array(4).fill('WYROGB'.indexOf(x))), 0, 0, 1, 0, 0],
    'stages that do not add up': [...head, 1, 0, 0, 2, 0, 1, 6, 0],
    'unknown stage': [...head, 1, 250, 0, 1, 0, 1, 6, 0],
    'too many stages': [...head, 255, ...Array(300).fill(0)],
    'does not solve': [...name('pyraminx'), 0, ...Array(new Twisty('pyraminx').cubies.length).fill(0), 0, 0, 1, 0],
  })) await bad(craft(bytes), why);
  // A turn that a piece locks where it is made.
  const c = new Twisty('bicube'), all = c.moves(), locked = all.findIndex((m) => !c.allowed(c.parse(m)));
  assert.ok(locked >= 0);
  await bad(craft([...name('bicube'), 0, ...c.state, 0, 0, 2, locked, locked]));
});

test('a link without moves is checked as strictly', async () => {
  const turned = new Cube(4).apply('R 2U'), mega = new Twisty('megaminx').apply('R');
  const digits = (values, base) => { // as pack() writes them
    const size = ((BigInt(base) ** BigInt(values.length) - 1n).toString(16).length + 1) >> 1;
    return [...Buffer.from(values.reduce((all, v) => all * BigInt(base) + BigInt(v), 0n).toString(16).padStart(size * 2, '0'), 'hex')];
  };
  const four = digits(snapshot(turned).state, 6), tail = [0, 0, 9, 1, 2, 3, 4], group = mega.built.group.length;
  assert.ok(await decodeShare(craft([...name('4x4'), 0, ...four, ...tail], '2'))); // the same by hand is right
  assert.ok(await decodeShare(craft([...name('megaminx'), 0, ...digits(mega.state, group), ...tail], '2')));
  const swapped = snapshot(turned).state, i = swapped.findIndex((v) => v !== swapped[0]);
  [swapped[0], swapped[i]] = [swapped[i], swapped[0]];
  const torn = mega.state.slice(), moved = mega.state.findIndex((v, k) => v && mega.position(mega.cubies[k]).some((x, a) => Math.abs(x - mega.cubies[k].home[a]) > 0.1));
  torn[moved] = 0; // one piece of the turned side put back alone
  const twisted = new Twisty('megaminx'), corner = twisted.built.pieces.findIndex((p) => p.faces.filter((f) => f.color).length === 3);
  const inPlace = twisted.built.group.map((_, g) => g).filter((g) => { twisted.setState(mega.state.map((_, k) => (k === corner ? g : 0))); return twisted.position(twisted.cubies[corner]).every((x, a) => Math.abs(x - twisted.cubies[corner].home[a]) < 1e-6); });
  assert.equal(inPlace.length, 3);
  for (const [why, bytes] of Object.entries({
    'a puzzle that keeps its moves': [...name('3x3'), 0, ...digits(solved3, 6), ...tail],
    'a mirror cube': [...name('mirror4'), 0, ...digits(Array(56).fill(0), 24), ...tail],
    'a clock': [...name('clock'), 0, ...digits(Array(19).fill(0), 12), ...tail],
    'a number too big': [...name('4x4'), 0, ...four.map(() => 255), ...tail],
    'a corner no cube has': [...name('4x4'), 0, ...digits(swapped, 6), ...tail],
    'all white': [...name('4x4'), 0, ...four.map(() => 0), ...tail],
    'solved already': [...name('4x4'), 0, ...digits(snapshot(new Cube(4)).state, 6), ...tail],
    'solved already, megaminx': [...name('megaminx'), 0, ...digits(new Twisty('megaminx').state, group), ...tail],
    'two in one place, megaminx': [...name('megaminx'), 0, ...digits(torn, group), ...tail],
    'a stage that is no pattern': [...name('4x4'), 0, ...four, 3, ...tail.slice(1)],
    'a pattern of the 3x3': [...name('4x4'), 0, ...four, STAGES.indexOf('Desen: ' + PATTERNS.superflip.label), ...tail.slice(1)],
    'a pattern on a megaminx': [...name('megaminx'), 0, ...digits(mega.state, group), STAGES.indexOf('Desen: ' + PATTERNS.checker.label), ...tail.slice(1)],
    'no such stage': [...name('4x4'), 0, ...four, 250, ...tail.slice(1)],
    'no moves': [...name('4x4'), 0, ...four, 0, 0, 0, 1, 2, 3, 4],
    'too many moves': [...name('4x4'), 0, ...four, 0, 255, 255, 1, 2, 3, 4],
    'cut short': [...name('4x4'), 0, ...four, ...tail.slice(0, -1)],
    'bytes left over': [...name('4x4'), 0, ...four, ...tail, 0],
    'pictures': [...name('4x4'), 4, ...four, ...tail],
    'marks on a megaminx': [...name('megaminx'), 1, ...digits(mega.state, group), ...tail],
    'marks left out': [...name('4x4'), 1, ...four, ...tail],
  })) await bad(craft(bytes, '2'), why);
  // Whether turns solve a twisty one is left to the solver's process: looking takes seconds.
  const beyond = await decodeShare(craft([...name('megaminx'), 0, ...digits(new Twisty('megaminx').state.with(corner, inPlace[1]), group), ...tail], '2'));
  assert.equal(beyond.fits, null);
  assert.equal((await decodeShare(craft([...name('4x4'), 0, ...four, ...tail], '2'))).fits, true);
  assert.equal(solveAny({ twisty: 'megaminx', state: beyond.cube.state, check: true }).error, 'unreachable');
  assert.equal(solveAny({ twisty: 'megaminx', state: mega.state, check: true }).ok, true);
  const began = performance.now();
  for (let k = 0; k < 700; k++) await bad(craft([...name(NAMES[k % NAMES.length]), ...Array.from({ length: Math.floor(Math.random() * 1500) }, (_, j) => (j ? Math.floor(Math.random() * 256) : 0))], '2'));
  assert.ok(performance.now() - began < 20000);
});

test('random bytes with a right check sum are refused too', async () => {
  for (let k = 0; k < 1500; k++) {
    const puzzle = NAMES[k % NAMES.length], more = Array.from({ length: Math.floor(Math.random() * 300) }, () => Math.floor(Math.random() * 256));
    await bad(craft(k % 3 ? [...name(puzzle), ...more] : more), puzzle);
  }
});

test('the web build’s root page hands a link on', () => {
  const tool = fs.readFileSync(path.resolve(import.meta.dirname, '..', 'tools', 'web.js'), 'utf8');
  assert.ok(tool.includes("location.replace('renderer/' + location.search + location.hash)"));
  assert.match(tool, /<noscript><meta http-equiv="refresh"/);
});

test('a link to a shape solved but for a centre whose turn does not show still opens', async () => {
  const c = fresh('ghost').apply("R L U2 R' L' U R L U2 R' L' U");
  assert.equal(c.isSolved(), true);
  // The moves sent with it before, which turn that centre too.
  const moves = solveAny({ n: 3, colors: c.facelets('face'), cubies: c.cubies.map((x) => x.m), twists: true }).moves;
  assert.ok(moves.length);
  const r = await decodeShare(await encodeShare({ puzzle: 'ghost', ...snapshot(c), moves }));
  assert.equal(how(r.cube), how(c));
  assert.ok(r.cube.apply(r.moves.join(' ')).isSolved());
});
