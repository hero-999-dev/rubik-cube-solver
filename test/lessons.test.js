// Every case of every lesson, played on the app's own puzzle models: the start looks as the lesson
// says, what earlier steps solved is solved and the step's goal is not reached; after the algorithm
// the goal is reached and nothing solved before was lost.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  LESSONS, GOALS, expand, flat, inverse, puzzleOf, play, startOf, demoOf, looks, turnsLayer, turnsPart, textKeys, frame, centreTurn,
} from '../src/core/lessons/index.js';
import { LESSON_WORDS, lessonText } from '../src/core/lessons/words.js';
import { LANGS } from '../src/renderer/i18n.js';

const goalOf = (name, step, c) => (['turnsLayer', 'turnsPart'].includes(step.goal) ? null : GOALS[step.goal]);

for (const [name, lesson] of Object.entries(LESSONS)) {
  test(`${name}: every case of every step is solved by its algorithm`, () => {
    for (const step of lesson.steps) {
      for (const c of step.cases) {
        const where = `${name} / ${step.id} / ${c.id}: ${c.alg}`;
        if (step.goal === 'turnsLayer') { assert.ok(turnsLayer(name, c.alg), where); continue; }
        if (step.goal === 'turnsPart') { assert.ok(turnsPart(name, c.alg), where); continue; }
        const p = startOf(name, step, c);
        const goal = goalOf(name, step, c);
        if (step.goal === 'centresStay' || !goal) {
          play(p, flat(c.alg));
          if (goal) assert.ok(goal(p), where + ' (claim)');
          continue;
        }
        assert.ok(looks(p, c.look), where + ' (look at the start)');
        for (const k of step.keep || []) assert.ok(GOALS[k](p), where + ' (before: ' + k + ')');
        assert.ok(!goal(p), where + ' (already reached)');
        play(p, flat(c.alg));
        assert.ok(goal(p), where + ' (goal)');
        for (const k of step.keep || []) assert.ok(GOALS[k](p), where + ' (after: ' + k + ')');
      }
    }
  });
}

test('the middle slice of the 3x4x4 and the 3x5x5 has a case for an odd order of its edges too', () => {
  for (const name of ['cuboid344', 'cuboid355']) {
    const step = LESSONS[name].steps.find((s) => /Slice$/.test(s.goal)), odd = [];
    for (const c of step.cases) {
      const p = startOf(name, step, c), at = (q, m) => [0, 3, 6].map((k) => Math.round(2 * (m[k] * q.home[0] + m[k + 1] * q.home[1] + m[k + 2] * q.home[2]))).join();
      // The edges between R and L: in the middle along x, at the rim along y and z.
      const rim = Math.max(...p.cubies.map((q) => Math.abs(q.home[1]))), slice = p.cubies.filter((q) => Math.abs(q.home[0]) < 0.1 && [1, 2].every((k) => Math.abs(Math.abs(q.home[k]) - rim) < 0.01));
      assert.equal(slice.length, 4, name);
      const homes = slice.map((q) => at(q, [1, 0, 0, 0, 1, 0, 0, 0, 1])), to = slice.map((q) => homes.indexOf(at(q, q.m)));
      odd.push(to.reduce((n, a, i) => n + to.slice(i + 1).filter((b) => b < a).length, 0) % 2);
    }
    assert.ok(odd.includes(1) && odd.includes(0), name + odd);
  }
});

// The player starts from the solved puzzle, builds the case with its setup moves, then plays the algorithm.
test('every case as the player shows it: solved, set up, then the algorithm reaches the goal (and solved again)', () => {
  const key = (p) => JSON.stringify(p.cubies.map((q) => q.m ?? q.r));
  let back = 0, all = 0;
  for (const [name, lesson] of Object.entries(LESSONS)) {
    for (const step of lesson.steps) {
      for (const c of step.cases) {
        const where = `${name} / ${step.id} / ${c.id}`;
        const { start, setup } = demoOf(name, step, c);
        const solved = key(start);
        assert.equal(solved, key(startOf(name, step, { pre: step.notation ? c.pre : '', alg: '' })), where + ' (starts solved)');
        if (step.notation) { assert.equal(setup.length, 0, where); continue; }
        play(start, setup);
        assert.equal(key(start), key(startOf(name, step, setup.length === inverse(c.alg, name).length ? { alg: c.alg } : c)), where + ' (the case)');
        const goal = goalOf(name, step, c);
        if (goal && step.goal !== 'centresStay') assert.ok(!goal(start), where + ' (goal not met before the algorithm)');
        play(start, flat(c.alg));
        if (goal) assert.ok(goal(start), where + ' (goal reached)');
        all++;
        if (setup.length === inverse(c.alg, name).length) { back++; assert.equal(key(start), solved, where + ' (solved again)'); }
      }
    }
  }
  assert.ok(back / all > 0.85, `solved again in ${back} of ${all} cases`);
});

test('the 3x3 steps follow one another: each goal holds once the next step starts', () => {
  const steps = LESSONS['3x3'].steps.filter((s) => s.keep);
  for (let i = 1; i < steps.length; i++) assert.ok(steps[i].keep.includes(steps[i - 1].goal), steps[i].id);
});

test('algorithms: groups repeat, inverse undoes', () => {
  assert.deepEqual(flat("(R' D' R D)x2 U"), ["R'", "D'", 'R', 'D', "R'", "D'", 'R', 'D', 'U']);
  assert.deepEqual(expand("(R U)x2 F").map((x) => x.group), [1, 1, 2, 2, 3]);
  assert.deepEqual(inverse("R U2 F'"), ['F', 'U2', "R'"]);
  for (const [name, lesson] of Object.entries(LESSONS)) {
    // Each lesson's own moves: those of its first step (on a twisty puzzle a cube's R may not exist).
    const alg = lesson.steps[0].cases[0].alg;
    const p = puzzleOf(name);
    play(p, flat(alg));
    play(p, inverse(alg, name));
    assert.ok(p.isSolved() && p.facelets().join() === puzzleOf(name).facelets().join(), name);
  }
  assert.deepEqual(inverse("U2 R' U2'", 'megaminx'), ['U2', 'R', "U2'"]);
  assert.deepEqual(inverse('/ (1,-2) /', 'square1'), ['/', '(-1,2)', '/']);
  assert.deepEqual(inverse('R2 U', 'tower'), ["U'", 'R2']);
});

test('the centres step turns only centres, and the void parity is one a cube with centres never has', () => {
  for (const name of ['super', 'fisher', 'windmill', 'ghost', 'axis', 'morphix', 'octa']) {
    const step = LESSONS[name].steps.at(-1);
    for (const c of step.cases) {
      const p = startOf(name, step, c);
      assert.ok(GOALS.pieces(p) && !p.isSolved(), name + ' ' + c.id);
    }
  }
  const step = LESSONS.void.steps.at(-1), c = step.cases[0];
  const p = startOf('void', step, c);
  assert.ok(!GOALS.evenParity(p));
  // The same moves on a plain cube leave its last layer of the same parity: there it is no case at all.
  const plain = startOf('3x3', step, c);
  assert.ok(!GOALS.middle(plain) || GOALS.evenParity(plain));
  assert.equal(centreTurn(puzzleOf('super'), 'U', frame(puzzleOf('super'))), 0);
});

test('every lesson text is written in all eight languages, with the same {parts}', () => {
  // The guided solve's own parts (GUIDE_PARTS) are shown too.
  const keys = new Set([...Object.values(LESSONS).flatMap(textKeys), ...GUIDE_PARTS.flatMap((id) => [id, id + '.text'])]);
  for (const lang of Object.keys(LANGS)) {
    assert.ok(LESSON_WORDS[lang], lang);
    const missing = [...keys].filter((k) => !(typeof LESSON_WORDS[lang][k] === 'string' && LESSON_WORDS[lang][k].trim()));
    assert.deepEqual(missing, [], lang);
    const extra = Object.keys(LESSON_WORDS[lang]).filter((k) => !keys.has(k));
    assert.deepEqual(extra, [], lang + ' has words nothing shows');
  }
  assert.equal(lessonText('cube3.cross.title', 'de'), LESSON_WORDS.de['cube3.cross.title']);
  // A text's {parts} are the same in every language, and each lesson that shows it fills them all in.
  const parts = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join();
  for (const key of keys) for (const lang of Object.keys(LANGS)) assert.equal(parts(LESSON_WORDS[lang][key]), parts(LESSON_WORDS.tr[key]), lang + ': ' + key);
  // Moves written in a text (`R U R'`) are moves the model knows, on the puzzle of each lesson showing it.
  for (const [name, lesson] of Object.entries(LESSONS)) {
    for (const key of textKeys(lesson)) {
      for (const lang of Object.keys(LANGS)) {
        const text = LESSON_WORDS[lang][key].replace(/\{(\w+)\}/g, (all, k) => (lesson.vars && k in lesson.vars ? lesson.vars[k] : all));
        assert.doesNotMatch(text, /\{\w+\}/, name + ' ' + lang + ': ' + key + ' has a part not filled in');
        for (const [, alg] of text.matchAll(/`([^`]+)`/g)) {
          // (A B)x2 groups; a Square-1's (x,y) is a move (a Square-2 is written the same way).
          const sq = !!(TWISTY[name] && TWISTY[name].square1);
          const moves = sq ? flat(alg) : flat(alg.replace(/\)x\d+/g, ')').replace(/[()]/g, ''));
          // A Square-1 move may be blocked on a solved puzzle (a case starts from its own shape): each must parse.
          const p = puzzleOf(name);
          assert.doesNotThrow(() => (sq ? moves.forEach((m) => p.parse(m)) : play(p, moves)), name + ' ' + lang + ': ' + alg);
        }
      }
    }
  }
});

test('the lesson data is plain: a comment at the top tells how parts 2 and 3 add their lessons', () => {
  const src = fs.readFileSync(path.resolve(import.meta.dirname, '..', 'src', 'core', 'lessons', 'index.js'), 'utf8');
  assert.match(src, /HOW A LESSON IS MADE/);
  assert.match(src, /SOURCES CONSULTED/);
});

// ---------- big cubes: the reduction method's algorithms, each proven on its own ----------
import { Cube } from '../src/core/cube.js';
import { bigLesson, centresWhole, unpairedOf, topEdgesUp, BIG_SIZES } from '../src/core/lessons/big.js';

const ALL = ['W', 'Y', 'G', 'R', 'B', 'O'];
const cubeOf = (n, alg) => play(new Cube(n), flat(alg));
// Which stickers differ from a solved cube: 'U' + index on that face, …
const changed = (p) => { const s = new Cube(p.n).facelets(), n2 = p.n * p.n; return p.facelets().flatMap((v, i) => (v === s[i] ? [] : ['URFDLB'[Math.floor(i / n2)] + (i % n2)])); };
const algOf = (n, step, c) => bigLesson(n).steps.find((s) => s.id === step).cases.find((x) => x.id === c).alg;
const SIZES = [4, 5, 6, 7, 12, 13, 14, 15, 16, 21];

test('big cubes: every size 4x4 … 15x15 has its lesson, even sizes with the two parity steps', () => {
  for (const n of BIG_SIZES) {
    const lesson = LESSONS[`${n}x${n}`];
    assert.ok(lesson, n);
    assert.equal(lesson.steps.length, n % 2 ? 9 : 11, n);
    assert.equal(lesson.vars.size, `${n}x${n}`);
    assert.equal(lesson.steps.some((s) => s.id === 'big.oll'), n % 2 === 0);
  }
});

test('big cubes: the notation (2R one inner layer, Rw two, 3Rw three) on 4x4, 5x5 and 15x15', () => {
  for (const name of ['4x4', '5x5', '15x15']) for (const m of ['R', "Rw'", '2R', '3R', '3Rw', '2U', 'Uw', '7Rw']) {
    if (Number(m[0]) > parseInt(name, 10) / 2) continue;
    assert.ok(turnsLayer(name, m), name + ' ' + m);
  }
});

test('big cubes: a bar goes in with the slice, U2 and the slice back; the other centres stay', () => {
  for (const n of SIZES) {
    const h = Math.floor(n / 2);
    for (const d of [2, h]) {
      // From solved: the slice and U2 and back changes only the top and front centres (and outer pieces).
      const p = cubeOf(n, `${d}R U2 ${d}R'`);
      assert.ok(centresWhole(p, ['Y', 'B', 'R', 'O']) && !centresWhole(p, ['W']), n + ' ' + d);
      // The side centres: only the front and the side the bar goes to change.
      const q = cubeOf(n, `${d}U L2 ${d}U'`), r = cubeOf(n, `${d}U' R2 ${d}U`);
      assert.ok(centresWhole(q, ['W', 'Y', 'B', 'R']) && !centresWhole(q, ['O']), n + ' ' + d);
      assert.ok(centresWhole(r, ['W', 'Y', 'B', 'O']) && !centresWhole(r, ['R']), n + ' ' + d);
    }
  }
});

test('big cubes: pairing (2U\' R U R\' 2U) and the last edges (2D R F\' U R\' F 2D\') keep the centres', () => {
  for (const n of SIZES) {
    const h = Math.floor(n / 2);
    for (const alg of [algOf(n, 'big.edges', 'big.edges.top'), algOf(n, 'big.edges', 'big.edges.bottom'), `${h}U' R U R' ${h}U`]) {
      const p = cubeOf(n, alg);
      assert.ok(centresWhole(p, ALL), n + ' ' + alg);
    }
    // The last edges: from paired edges it unpairs exactly the front left and front right, so played
    // on those it pairs them back.
    for (const d of [2, h]) assert.equal(unpairedOf(cubeOf(n, inverse(`${d}D R F' U R' F ${d}D'`).join(' '))), 'FR FL', n + ' ' + d);
  }
});

test('big cubes: OLL parity flips one edge and PLL parity swaps two, on 4x4, 6x6, 12x12 and 14x14', () => {
  for (const n of [4, 6, 12, 14]) {
    const flip = cubeOf(n, algOf(n, 'big.oll', 'big.oll.three'));
    // Centres and edges still whole, the first two layers solved, and the top shows three edges up:
    // the front one alone is flipped (the rest of the top layer is moved too).
    assert.ok(GOALS.reduced(flip) && GOALS.bigF2L(flip), n);
    assert.equal(topEdgesUp(flip), 3, n);
    assert.equal(topEdgesUp(flip, ['UF']), 0, n);
    assert.ok(changed(flip).every((c) => /^U/.test(c) || Number(c.slice(1)) < n), n + ' only the top layer');
    // PLL parity: only the stickers of the top front and top back edges change.
    const swap = cubeOf(n, algOf(n, 'big.pll', 'big.pll.swap'));
    const wings = [];
    for (let i = 1; i < n - 1; i++) wings.push('F' + i, 'B' + i);
    assert.deepEqual(changed(swap).sort(), wings.sort(), n);
  }
});

test('big cubes: an odd cube has no such parity, but the same flip fixes its last edge with swapped pieces', () => {
  for (const n of [5, 7, 13, 15, 21]) {
    const p = cubeOf(n, algOf(n, 'big.edges2odd', 'big.edges2.flip'));
    assert.equal(unpairedOf(p), 'UF', n);
    assert.ok(centresWhole(p, ALL) && GOALS.bigF2L(p), n);
    // The middle piece of the edge stays: its top sticker is still white.
    assert.equal(p.facelets()[(n - 1) * n + (n - 1) / 2], 'W', n);
  }
  // On a 7x7 Rw instead of 3Rw swaps only the two pieces next to the corners (the text says so).
  const W = (w, l) => `${w}2 B2 U2 ${l} U2 ${w}' U2 ${w} U2 F2 ${w} F2 ${l}' B2 ${w}2`;
  const row = (p) => p.facelets().slice(6 * 7, 7 * 7).join('');
  assert.equal(row(cubeOf(7, W('Rw', 'Lw'))).slice(1, 6), 'GWWWG');
  assert.equal(row(cubeOf(7, W('3Rw', '3Lw'))).slice(1, 6), 'GGWGG');
});

// ---------- twisty puzzles: each case keeps the finished part standing still, and the cases differ ----------
import { TWISTY } from '../src/core/twisty.js';
import { inPlace, cubeShape, together } from '../src/core/lessons/twisty.js';

test('twisty puzzles: every puzzle of core/twisty.js has its lesson, with a notation step', () => {
  for (const name of Object.keys(TWISTY)) {
    assert.ok(LESSONS[name], name);
    assert.ok(LESSONS[name].steps.some((s) => s.notation && s.goal === 'turnsPart'), name);
    assert.ok(LESSONS[name].steps.at(-1).goal === 'solved', name);
  }
});

test('twisty puzzles: what earlier steps finished stands at home, before and after each case; cases differ', () => {
  for (const name of Object.keys(TWISTY)) {
    for (const step of LESSONS[name].steps) {
      if (!step.keep) continue;
      const starts = new Set();
      for (const c of step.cases) {
        const where = name + ' / ' + step.id + ' / ' + c.id;
        const p = startOf(name, step, c);
        for (const k of step.keep) assert.ok(inPlace(p, k), where + ' (start: ' + k + ' at home)');
        starts.add(p.state.join());
        play(p, flat(c.alg));
        for (const k of [...step.keep, step.goal]) assert.ok(inPlace(p, k), where + ' (after: ' + k + ' at home)');
      }
      assert.equal(starts.size, step.cases.length, name + ' ' + step.id + ': two cases start alike');
    }
  }
});

test('twisty puzzles: the steps follow one another, and the goals are strict', () => {
  for (const name of Object.keys(TWISTY)) {
    const steps = LESSONS[name].steps.filter((s) => s.keep && s.keep.length);
    for (let i = 1; i < steps.length; i++) assert.ok(steps[i].keep.some((k) => k === steps[i - 1].goal || GOALS[k] && steps[i - 1].keep.includes(k)), name + ' ' + steps[i].id);
    // A solved puzzle reaches every goal of its lesson; one turn undoes at least one.
    const solved = puzzleOf(name);
    for (const s of LESSONS[name].steps) if (s.goal && GOALS[s.goal]) assert.ok(GOALS[s.goal](solved), name + ' ' + s.goal);
  }
  // Square-1: cube shape after a «/» from solved is lost; the middle turned over is no cube either.
  const sq = puzzleOf('square1');
  assert.ok(cubeShape(sq));
  play(sq, ['/']);
  assert.ok(!cubeShape(sq));
  const mid = play(puzzleOf('square1'), flat('/ (6,0) / (6,0) /'));
  assert.ok(!cubeShape(mid));
  // A Pyraminx tip turned alone leaves its centre; turned with its centre (U) the pair stays together.
  assert.ok(!GOALS.pyraTips(play(puzzleOf('pyraminx'), ['u'])));
  assert.ok(GOALS.pyraTips(play(puzzleOf('pyraminx'), ['U', "L'", 'R'])));
  // The yellow centres of a Pyraminx: one of them turned is not the step's goal.
  assert.ok(!GOALS.pyraCentres(play(puzzleOf('pyraminx'), ['L'])) && GOALS.pyraCentres(play(puzzleOf('pyraminx'), ['U'])));
  // Megaminx: one top edge flipped by F R U R' U' F' is not `white up`.
  assert.ok(!GOALS.megaEdgesUp(play(puzzleOf('megaminx'), flat("F R U R' U' F'"))) && GOALS.megaLower(play(puzzleOf('megaminx'), flat("F R U R' U' F'"))));
  assert.ok(together(puzzleOf('fto'), [0, 1, 2]));
});

// ---------- Square-1 shapes: each case starts in the shape its text names and ends where it says ----------
import { layerShapes } from '../src/core/lessons/twisty.js';

test('Square-1: the shape cases start in the shapes they are named by, and end in the star or the cube', () => {
  const want = {
    'square1.known.three': [{ up: '3corners', down: 'paired' }, { down: 'star' }],
    'square1.known.four': [{ up: 'shield', down: 'fist' }, { down: 'star' }],
    'square1.known.starUp': [{ up: 'star' }, { down: 'star' }],
    'square1.twins.kite': [{ up: 'kite', down: 'kite' }],
    'square1.twins.barrel': [{ up: 'barrel', down: 'barrel' }],
    'square1.twins.scallop': [{ up: 'scallop', down: 'scallop' }],
    'square1.twins.middle': [{ up: 'square', down: 'square' }],
  };
  for (let k = 0; k <= 4; k++) want['square1.star.e' + k] = [{ up: 'two' + k, down: 'star' }];
  const cube = { up: 'square', down: 'square' };
  const steps = LESSONS.square1.steps.filter((s) => ['square1.known', 'square1.star', 'square1.twins'].includes(s.id));
  assert.equal(steps.length, 3);
  for (const step of steps) for (const c of step.cases) {
    const [start, end = cube] = want[c.id];
    const p = startOf('square1', step, c);
    const has = (shape, w) => Object.entries(w).every(([k, v]) => shape[k] === v);
    assert.ok(has(layerShapes(p), start), c.id + ' starts as ' + JSON.stringify(layerShapes(p)));
    play(p, flat(c.alg));
    assert.ok(has(layerShapes(p), end), c.id + ' ends as ' + JSON.stringify(layerShapes(p)));
  }
  // The twin chain: each «/» of the scallop case takes both layers one shape on.
  const step = steps[2], p = startOf('square1', step, step.cases[2]), seen = [layerShapes(p).up];
  for (const m of flat(step.cases[2].alg)) { play(p, [m]); if (m === '/') seen.push(layerShapes(p).up); }
  assert.deepEqual(seen, ['scallop', 'barrel', 'kite', 'square']);
  // The names: a solved layer is a square, «/» from solved makes two kites; the star is no known shape on top.
  const s = puzzleOf('square1');
  assert.deepEqual(layerShapes(s), cube);
  assert.deepEqual(layerShapes(play(s, ['/'])), { up: 'kite', down: 'kite' });
  assert.ok(GOALS.sq1Known(s) && !GOALS.sq1Shape(s));
});

// ---------- the guided solve ----------
import { guided, canGuide, GUIDE_PARTS } from '../src/core/lessons/index.js';
import { scramble } from '../src/core/cube.js';
import { GUIDED } from '../src/core/lessons/guide.js';

test('guided solve: a scrambled puzzle, played part by part, ends solved; named parts have words in every language', () => {
  const names = [...GUIDED, '4x4', '5x5', '6x6', '7x7'];
  for (const name of names) {
    assert.ok(canGuide(name), name);
    for (let run = 0; run < 3; run++) {
      const p = puzzleOf(name);
      play(p, scramble(p.n));
      const r = guided(name, p);
      assert.ok(r.ok, name + ' guided');
      for (const st of r.steps) {
        assert.ok(lessonText(st.step + '.title', 'tr'), name + ' step ' + st.step);
        for (const part of st.parts) {
          assert.ok(part.moves.length > 0);
          play(p, part.moves);
        }
      }
      // A barrel's centres show no turn: solved is every other piece turned alike.
      const rest = p.cubies.filter((q) => q.home.filter((v) => v).length > 1);
      assert.ok(name === 'barrel' ? rest.every((q) => q.m.join() === rest[0].m.join()) : p.isSolved(), name + ' solved');
    }
  }
  assert.ok(!canGuide('megaminx') && !canGuide('22x22') && canGuide('21x21'));
  for (const id of GUIDE_PARTS) for (const lang of Object.keys(LANGS)) {
    assert.ok(LESSON_WORDS[lang][id] && LESSON_WORDS[lang][id + '.text'], id + ' ' + lang);
  }
});

test('guided solve: a centre whose turn does not show asks for no more turns', () => {
  const top = "R L U2 R' L' U R L U2 R' L' U";
  for (const name of ['ghost', 'fisher', 'windmill']) {
    const p = puzzleOf(name), parts = () => guided(name, p).steps.filter((st) => st.step === 'cube3.centres').flatMap((st) => st.parts).length;
    const before = parts();
    p.apply(top);
    assert.equal(parts(), before, name);
  }
});

import { loaded, puzzleIn, stateOf } from '../src/core/lessons/loaded.js';
import { DEFAULT_COLORS } from '../src/core/cube.js';

// The cube of the solver as photos, a link or painting leave it: every piece at home, its squares painted.
const painted = (n, moves, colorOn = DEFAULT_COLORS) => {
  const mixed = new Cube(n).apply(moves);
  return new Cube(n).setFacelets(mixed.facelets('face').map((f) => colorOn[f]));
};
const solveAll = (name, own) => {
  const r = guided(name, puzzleIn(name, stateOf(own.solve)));
  assert.ok(r.ok, name + ' guided');
  for (const st of r.steps) for (const part of st.parts) play(own.show, part.moves);
  return r;
};

test('guided solve: a cube known by its colours alone is shown as it is and solved from there', () => {
  // The usual colours; the same with two opposite ones changed about (no way of holding makes it usual).
  const odd = { ...DEFAULT_COLORS, R: DEFAULT_COLORS.L, L: DEFAULT_COLORS.R };
  for (const n of [2, 3, 4, 5, 7]) for (const colorOn of [DEFAULT_COLORS, odd]) for (const hold of ['', ' x', ' z2 y']) {
    const name = n + 'x' + n, cube = painted(n, scramble(n).join(' ') + hold, colorOn), what = [name, colorOn === odd, hold].join();
    const own = loaded(name, cube);
    assert.ok(own, what);
    assert.equal(own.odd, colorOn === odd, what);
    assert.deepEqual(own.show.facelets(), cube.facelets(), what);
    assert.ok(!own.show.isSolved(), what);
    assert.ok(solveAll(name, own).steps.length > 0, what);
    assert.ok(own.show.isSolved(), what + ' solved');
    for (let i = 0; i < 6; i++) assert.equal(new Set(own.show.facelets().slice(i * n * n, (i + 1) * n * n)).size, 1, what + ' face');
  }
});

test('guided solve: painted and then turned, solved, and colours that make no cube', () => {
  for (const n of [2, 3, 4]) {
    const name = n + 'x' + n, cube = painted(n, "R U F' L2");
    cube.apply('U R2 B');
    const own = loaded(name, cube);
    assert.deepEqual(own.show.facelets(), cube.facelets(), name);
    solveAll(name, own);
    assert.ok(own.show.isSolved(), name);
    assert.ok(loaded(name, painted(n, 'x y')).show.isSolved(), name + ' solved');
    const wrong = painted(n, "R U F' L2"), s = wrong.cubies[0].stickers;
    [s[0].color, s[1].color] = [s[1].color, s[0].color];
    assert.equal(loaded(name, wrong), null, name + ' wrong');
    const blank = painted(n, 'R U');
    blank.cubies[0].stickers[0].color = null;
    assert.equal(loaded(name, blank), null, name + ' blank');
  }
});
