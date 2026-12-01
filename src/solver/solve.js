// Solvers. 3x3 and the mirror cube: Kociemba's two-phase method (cubejs).
// 2x2: search from both ends with U, R, F turns only, so the D-B-L corner never moves.

import { createRequire } from 'node:module';
import { Cube } from '../core/cube.js';
import { toFaceLetters, reachable } from '../core/validate.js';

const require = createRequire(import.meta.url);
let kociemba = null;

// Builds the two-phase tables (a few seconds, once).
export function init() {
  if (!kociemba) {
    kociemba = require('../vendor/cubejs/cube.cjs');
    require('../vendor/cubejs/solve.cjs');
    kociemba.initSolver();
  }
}

const SOLVED2 = 'UUUURRRRFFFFDDDDLLLLBBBB';
const SOLVED3 = [...'URFDLB'].map((f) => f.repeat(9)).join('');
let two = null;
function initTwo() {
  if (two) return two;
  const names = [];
  const perms = [];
  for (const face of ['U', 'R', 'F'])
    for (const suffix of ['', '2', "'"]) {
      const cube = new Cube(2);
      cube.setFacelets(Array.from({ length: 24 }, (_, i) => i));
      cube.apply(face + suffix);
      names.push(face + suffix);
      perms.push(cube.facelets());
    }
  const turn = (s, m) => { let r = ''; for (const i of perms[m]) r += s[i]; return r; };
  // Every state within six turns of solved, with the turn that reached it.
  const near = new Map([[SOLVED2, -1]]);
  let layer = [SOLVED2];
  for (let d = 0; d < 6; d++) {
    const next = [];
    for (const s of layer)
      for (let m = 0; m < 9; m++) {
        const t = turn(s, m);
        if (!near.has(t)) { near.set(t, m); next.push(t); }
      }
    layer = next;
  }
  two = { names, turn, near };
  return two;
}
const inverse = (m) => m - (m % 3) + (2 - (m % 3));

// 24 face letters of a 2x2 whose D-B-L corner is home. Returns the moves, or null.
export function solveTwo(start) {
  if (start === SOLVED2) return [];
  const { names, turn, near } = initTwo();
  const path = [];
  const finish = (s) => {
    const out = path.map((m) => names[m]);
    while (near.get(s) !== -1) {
      const back = inverse(near.get(s));
      out.push(names[back]);
      s = turn(s, back);
    }
    return out;
  };
  const dive = (s, left, lastFace) => {
    if (left === 0) return near.has(s) ? finish(s) : null;
    for (let m = 0; m < 9; m++) {
      if (Math.floor(m / 3) === lastFace) continue;
      path.push(m);
      const r = dive(turn(s, m), left - 1, Math.floor(m / 3));
      if (r) return r;
      path.pop();
    }
    return null;
  };
  for (let depth = 0; depth <= 5; depth++) {
    const r = dive(start, depth, -1);
    if (r) return r;
  }
  return null;
}

// 54 face letters of a 3x3 that can be reached by turning. Returns the moves.
export function solveThree(text) {
  // cubejs answers a solved cube with a long sequence that does nothing.
  if (text === SOLVED3) return [];
  init();
  const answer = kociemba.fromString(text).solve();
  return answer ? answer.trim().split(/\s+/).filter(Boolean) : [];
}

// colors: 6·n² facelets (any six distinct values). Returns { ok, moves } or { ok: false, error }.
export function solve(colors, n) {
  if (n !== 2 && n !== 3) return { ok: false, error: 'size' };
  const letters = toFaceLetters(colors, n);
  if (!letters || !reachable(letters, n)) return { ok: false, error: 'unreachable' };
  const text = letters.join('');
  if (n === 2) {
    const moves = solveTwo(text);
    return moves ? { ok: true, moves } : { ok: false, error: 'unreachable' };
  }
  return { ok: true, moves: solveThree(text) };
}
