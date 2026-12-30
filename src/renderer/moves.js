// Turns: the queue every turn goes through, the turn keys, scramble and reset, undo and redo.
import { FACES, parseMove, scramble } from '../core/cube.js';
import { levelOf, firstBlocked } from '../core/twisty.js';
import { CLOCK_ORDER } from '../core/clock.js';
import { clearMarks } from '../core/marks.js';
import { t } from './i18n.js';
import { $, view, puzzle, cube, set, queue } from './state.js';
import { setPuzzle } from './stage.js';
import { describe, closeSolution, applyRun } from './solve.js';
import { dropLeft } from './photos-few.js';
import { showColors, shownColors } from './view3d.js';
import { showPalette } from './paint.js';

// ---------- undo ----------
// Each change the user makes to the cube (a turn, a pull with the mouse, paint, scramble, reset,
// another puzzle, a cube built from photos, the start of a solution) keeps how the cube stood before
// it, so a slip can be taken back (Geri al) and put again (İleri al).
const UNDO_MOST = 200;
const undoLists = { back: [], ahead: [] };
export const keepOf = (c) => ({
  puzzle, cube: c, key: c.cubies.map((p) => String(p.m) + '/' + p.r + p.stickers.map((st) => st.color + (st.mark || '')).join('') + (p.marks ? JSON.stringify(p.marks) : '')).join('|'),
  way: c.way, // how it went out of shape (core/twisty.js)
  pieces: c.cubies.map((p) => ({ m: Array.isArray(p.m) ? p.m.slice() : p.m, r: p.r, colors: p.stickers.map((st) => st.color), marks: p.stickers.map((st) => st.mark), signs: p.marks })),
  few: c.few, // the photos a guess was made from (photos-few.js): they are those of the cube as it stood
  labels: !!c.labels, // its letters name no colours (core/marks.js)
  look: shownColors(), // the colours its photos showed
});
function showUndo() {
  $('undo').disabled = !undoLists.back.length;
  $('redo').disabled = !undoLists.ahead.length;
}
// Keeps the cube as it stands now; nothing is kept twice in a row, and a new change ends what could be put again.
export function remember() {
  const k = keepOf(cube), top = undoLists.back.at(-1);
  if (!top || top.cube !== k.cube || top.key !== k.key) {
    undoLists.back.push(k);
    if (undoLists.back.length > UNDO_MOST) undoLists.back.shift();
  }
  undoLists.ahead.length = 0;
  showUndo();
}
// The same, once the turns already waiting are done: the change about to be queued starts from there.
export const rememberLater = () => { set.queue(queue.then(() => view.dragDone).then(remember)); };
export function putBack(k) {
  const recolour = JSON.stringify(shownColors()) !== JSON.stringify(k.look);
  if (recolour) showColors(k.look);
  if (cube !== k.cube) setPuzzle(k.puzzle, k.cube);
  if (cube.twisty) {
    cube.setState(k.pieces.map((p) => p.r));
    cube.way = k.way;
    cube.cubies.forEach((p, i) => { p.marks = k.pieces[i].signs; });
  }
  else cube.cubies.forEach((p, i) => {
    p.m = k.pieces[i].m.slice();
    p.stickers.forEach((st, j) => {
      st.color = k.pieces[i].colors[j];
      if (k.pieces[i].marks[j]) st.mark = k.pieces[i].marks[j]; else delete st.mark;
    });
  });
  cube.few = k.few;
  const renamed = !!cube.labels !== k.labels;
  cube.labels = k.labels;
  set.picked(null);
  if (recolour) view.recolor();
  if (recolour || renamed) showPalette();
  view.sync();
}
// way 'back' undoes the last change, 'ahead' puts back the last one undone.
export function undo(way) {
  if ($('photo-kind').disabled) return queue; // photos are being read as the puzzle on screen
  set.queue(queue.then(() => view.dragDone).then(() => {
    const from = undoLists[way], to = undoLists[way === 'back' ? 'ahead' : 'back'];
    const k = from.pop();
    if (!k) return;
    to.push(keepOf(cube));
    closeSolution();
    putBack(k);
    showUndo();
  }).catch((err) => console.error(err)));
  return queue;
}

// How long one step of the answer takes, in ms: the slider is the speed, so further right is shorter.
export const pace = () => 1020 - Number($('speed').value);

// A reset drops the turns still waiting: each is made only in the round it was asked for.
let round = 0;

// Every turn goes through one queue, so animations never overlap.
export function turn(text, ms = pace() * 0.6) {
  const target = cube, asked = round;
  set.queue(queue.then(() => {
    if (cube !== target || asked !== round) return undefined;
    const move = target.twisty ? target.parse(text) : parseMove(text, target.n);
    // The timer's puzzle is on the stage: the turn is made on the cube alone, seen when the timer closes.
    if (view.cube !== target) { if (!target.allowed || target.allowed(move)) target.applyParsed(move); return undefined; }
    return view.animate(move, ms);
  }).catch((err) => console.error(err)));
  return queue;
}

// The start of a long run of turns, made at once; only the last SEEN of the run are shown one by one.
export const SEEN = 24;
export function hurry(texts) {
  if (!texts.length) return queue;
  const target = cube, asked = round;
  set.queue(queue.then(() => view.dragDone).then(() => {
    if (cube !== target || asked !== round) return;
    applyRun(texts.map((text) => (target.twisty ? target.parse(text) : parseMove(text, target.n))));
    if (view.cube === target) view.sync();
  }).catch((err) => console.error(err)));
  return queue;
}

// A turn the user asked for on a twisty puzzle, by its key or by its letter. One the puzzle cannot make
// where it stands (a Bicube's locked layer, a Square-1's «/» across a piece) changes nothing, the open
// solution and the undo list included, and a short note says why.
let blockedBack = null;
export const blockedText = (move) => t('{move} şu an yapılamaz: bir parça bu katmanı kilitliyor.', { move });
export function pressTurn(text, ms = pace() * 0.6) {
  const target = cube, asked = round;
  if (!firstBlocked(target, [text])) closeSolution(); // at once, so no later step of it is queued
  set.queue(queue.then(() => view.dragDone).then(() => {
    if (cube !== target || asked !== round) return undefined;
    const blocked = firstBlocked(target, [text]);
    clearTimeout(blockedBack);
    $('blocked').hidden = !blocked;
    if (blocked) {
      $('blocked').textContent = blockedText(blocked);
      blockedBack = setTimeout(() => { $('blocked').hidden = true; }, 2500);
      return undefined;
    }
    closeSolution();
    remember();
    return view.animate(target.parse(text), ms);
  }).catch((err) => console.error(err)));
  return queue;
}

export function userTurn(face, suffix) {
  const depth = $('layer-row').hidden ? 1 : Number($('layer').value);
  const text = 'MES'.includes(face) ? face : depth === 1 ? face : depth + face + ($('wide').checked ? 'w' : '');
  closeSolution();
  rememberLater();
  turn(text + suffix);
}

// A random run of moves for the puzzle on screen.
export const randomMoves = (length) => (cube.twisty ? cube.mix(length) : scramble(cube.n, length));

export function doScramble() {
  closeSolution();
  rememberLater();
  dropLeft();
  // A cube mixed at random or put back is no longer the one the photos were guessed as.
  // One put up while this waited is another cube, and its turns below are not made on it either.
  const target = cube;
  set.queue(queue.then(() => { if (cube !== target) return; clearMarks(cube); cube.few = null; view.sync(); }));
  const moves = randomMoves();
  hurry(moves.slice(0, -SEEN));
  for (const m of moves.slice(-SEEN)) turn(m, 70);
  return queue;
}

export function doReset() {
  closeSolution();
  round++;
  rememberLater();
  dropLeft();
  const target = cube; // as in doScramble
  set.queue(queue.then(() => view.dragDone).then(() => { if (cube !== target) return; cube.reset(); clearMarks(cube); cube.few = null; view.sync(); view.resetCamera(); }));
  return queue;
}

// One column per turn: as written, its opposite, its half. A puzzle's column holds the turns it has,
// and the columns share the width and the height of the row between them.
const deepest = () => (cube.twisty && !cube.alone ? Math.max(...Object.values(cube.def.turns).map(levelOf)) : 0);
export let wideTurns = 0; // how deep the keys of a puzzle with wide turns go: 0 the outside alone
export const setWideTurns = (v) => { wideTurns = v; };
export function buildTurnButtons() {
  $('turns').classList.remove('many', 'long', 'rows', 'tight');
  $('turns').style.gridTemplateColumns = '';
  const column = (buttons) => { const box = document.createElement('div'); box.append(...buttons); return box; };
  // The keys of a row share one size, small enough for the longest name (style.css).
  const fill = (columns) => {
    const names = columns.flatMap((c) => [...c.children].map((b) => b.textContent.length));
    $('turns').style.setProperty('--chars', Math.max(1, ...names));
    $('turns').replaceChildren(...columns);
  };
  const button = (text, act) => {
    const b = document.createElement('button');
    b.textContent = text;
    b.title = describe(text);
    b.addEventListener('click', act);
    return b;
  };
  if (cube.clock) {
    // Rubik's Clock: a column for each set of pins up (an hour and three, either way), then y2.
    fill([...CLOCK_ORDER.map((key) => column([1, -1, 3, -3].map((step) => cube.moveText(key, step))
      .map((text) => button(text, () => pressTurn(text))))), column([button('y2', () => pressTurn('y2'))])]);
    $('turns').classList.add('long');
    return;
  }
  if (cube.twisty && cube.def.square1) {
    // Square-1: each layer that turns (30° and 90° either way) and «/»; two layers, or four (Super Square-1).
    const layers = (cube.def.rounds || ['U', 'D']).length;
    const steps = (i) => [1, -1, 3, -3].map((n) => `(${Array.from({ length: layers }, (_, j) => (j === i ? n : 0)).join(',')})`);
    fill([...Array.from({ length: layers }, (_, i) => steps(i)), ['/']]
      .map((texts) => column(texts.map((text) => button(text, () => pressTurn(text))))));
    return;
  }
  if (cube.twisty) {
    // A puzzle with wide turns (Gigaminx) shows one depth at a time; the «w» key at the end goes
    // one deeper each time (Teraminx: U, Uw, 3Uw) and back to the outside after the deepest.
    const most = deepest(), many = most > 0, wide = many ? Math.min(wideTurns, most) : 0;
    const shown = Object.entries(cube.def.turns).filter(([, def]) => levelOf(def) === wide);
    // The twenty corners of a Redi Dodecahedron stand in two rows.
    $('turns').classList.toggle('rows', shown.length > 12);
    $('turns').classList.toggle('tight', shown.length > 8 && shown.some(([key]) => key.length > 2));
    $('turns').classList.toggle('many', many);
    $('turns').classList.toggle('long', wide > 0 && shown.length > 8);
    fill(shown.map(([key]) => column(
      [[1, ''], [-1, "'"], [2, '2'], [-2, "2'"]].filter(([step]) => cube.hand[key].steps.includes(step))
        .map(([, suffix]) => button(key + suffix, () => pressTurn(key + suffix))))));
    if (many) {
      const key = button((wide > 1 ? /^\d*/.exec(shown[0][0])[0] : '') + 'w', () => { wideTurns = wide < most ? wide + 1 : 0; buildTurnButtons(); });
      key.title = t('Dış yüzden seçilen katmana kadar hepsi birlikte döner');
      key.setAttribute('aria-pressed', String(wide > 0));
      key.classList.toggle('on', wide > 0);
      const last = column([key]);
      last.style.setProperty('--chars', key.textContent.length); // a narrow column with a short name
      $('turns').append(last);
      $('turns').style.gridTemplateColumns = `repeat(${$('turns').children.length - 1}, minmax(var(--turn-min, 0px), 1fr)) 34px`;
    }
    return;
  }
  const faces = [...FACES];
  if (cube.n % 2 === 1) faces.push('M', 'E', 'S');
  fill(faces.map((f) => column(['', "'", '2'].map((s) => button(f + s, () => userTurn(f, s))))));
}
