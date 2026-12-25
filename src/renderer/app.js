// The window's entry: loads the modules and wires what belongs to none of them alone (the buttons
// under the cube, keys, dropped files, the timer and the lessons on the stage), then starts.
import { FACES, parseMove, scramble } from '../core/cube.js';
import { maybe } from './i18n.js';
import { createTimer } from './timer.js';
import { createLearn } from './learn.js';
import { guessWarning } from './guess.js';
import { rcs, $, PUZZLE_LABEL, view, puzzle, cube, solution, playing, set, queue, testing, timer, learn, photoFaced } from './state.js';
import { setView, freshPuzzle, setPuzzle } from './stage.js';
import { remember, undo, pace, pressTurn, userTurn, doScramble, doReset } from './moves.js';
import { solve, closeSolution, renderSolution, stepForward, stepBack, jumpTo, togglePlay, stopPlay } from './solve.js';
import { busy, send, growInput, forgetSent } from './chat.js';
import { addFiles } from './tray.js';
import { puzzleMenu } from './picker.js';
import { welcome } from './settings.js';
import { linkInAddress, openShared, openCards, shareLink, sharePicture } from './share.js';
import './selftest.js';

// A layer pulled round with the mouse is a turn like any other: the shown solution no longer fits.
view.canTurn = () => !playing && view.cube === cube;
view.beforeDragTurn = () => remember();
view.onDragTurn = () => closeSolution();
for (const type of ['pointerdown', 'mousedown', 'click', 'keydown', 'wheel'])
  window.addEventListener(type, (e) => { if (testing && e.isTrusted) { e.stopImmediatePropagation(); e.preventDefault(); } }, { capture: true, passive: false });

$('scramble').addEventListener('click', doScramble);
$('reset').addEventListener('click', doReset);
$('undo').addEventListener('click', () => undo('back'));
$('redo').addEventListener('click', () => undo('ahead'));
$('solve').addEventListener('click', solve);
$('next').addEventListener('click', () => { stopPlay(); stepForward(pace()); });
$('prev').addEventListener('click', () => { stopPlay(); stepBack(pace()); });
$('first').addEventListener('click', () => jumpTo(0));
$('last').addEventListener('click', () => solution && jumpTo(solution.moves.length));
$('play').addEventListener('click', togglePlay);
$('close-solution').addEventListener('click', closeSolution);
$('share').addEventListener('click', () => solution && openCards(solution));
$('cards-link').addEventListener('click', shareLink);
$('cards-picture').addEventListener('click', sharePicture);
$('cards-watch').addEventListener('click', () => { if (!playing) togglePlay(); });

$('composer').addEventListener('submit', (e) => { e.preventDefault(); send(); });
$('input').addEventListener('input', growInput);
$('input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
});
$('attach').addEventListener('click', () => $('files').click());
// With no AI the chat is worked by its menu: add photos, say their faces in the tray, build. Solving,
// scrambling, resetting and undo are under the cube, as with an AI.
$('off-add').addEventListener('click', () => $('files').click());
$('off-build').addEventListener('click', send);
$('files').addEventListener('change', () => { addFiles([...$('files').files]); $('files').value = ''; });
// On a phone: the back camera opens at once, one photo a press.
for (const id of ['camera', 'off-camera']) $(id).addEventListener('click', () => $('shot').click());
$('off-gallery').addEventListener('click', () => $('files').click());

// A phone shows one panel under the cube: the turn keys or the photos and chat (style.css). A tab
// pressed again folds its panel; a message that comes while the chat is folded marks its tab.
function showTab(tab) {
  document.documentElement.dataset.tab = tab;
  for (const b of document.querySelectorAll('#tabs button')) {
    b.setAttribute('aria-selected', String(b.dataset.tab === tab));
    if (b.dataset.tab === tab) b.classList.remove('news');
  }
}
showTab('chat');
for (const b of document.querySelectorAll('#tabs button'))
  b.addEventListener('click', () => showTab(document.documentElement.dataset.tab === b.dataset.tab ? 'none' : b.dataset.tab));
new MutationObserver(() => {
  if (document.documentElement.dataset.tab !== 'chat') document.querySelector('#tabs [data-tab=chat]').classList.add('news');
}).observe($('messages'), { childList: true });
$('shot').addEventListener('change', () => { addFiles([...$('shot').files]); $('shot').value = ''; });
window.addEventListener('paste', (e) => {
  const files = [...(e.clipboardData?.files || [])];
  if (files.length) { e.preventDefault(); addFiles(files); }
});
let dragDepth = 0;
window.addEventListener('dragenter', (e) => { e.preventDefault(); dragDepth++; $('drop').hidden = false; });
window.addEventListener('dragleave', () => { if (--dragDepth <= 0) { dragDepth = 0; $('drop').hidden = true; } });
window.addEventListener('dragover', (e) => e.preventDefault());
window.addEventListener('drop', (e) => {
  e.preventDefault();
  dragDepth = 0;
  $('drop').hidden = true;
  addFiles([...(e.dataTransfer?.files || [])]);
});
for (const b of $('views').children) b.addEventListener('click', () => setView(b.dataset.view));

$('new-chat').addEventListener('click', async () => {
  if (busy) return;
  await rcs.newChat();
  forgetSent();
  $('messages').replaceChildren();
  welcome();
});

window.addEventListener('keydown', (e) => {
  if (timer.on || learn.on || e.target.closest?.('input, textarea, select, dialog')) return;
  // Ctrl+Z undoes, Ctrl+Y and Ctrl+Shift+Z put back.
  if ((e.ctrlKey || e.metaKey) && !e.altKey && ['z', 'y'].includes(e.key.toLowerCase())) {
    e.preventDefault();
    undo(e.key.toLowerCase() === 'y' || e.shiftKey ? 'ahead' : 'back');
    return;
  }
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  const face = e.key.toUpperCase();
  if (cube.twisty) {
    // Only the turns this puzzle has; a half-turn-only one takes the letter as that half turn.
    const move = [face + (e.shiftKey ? "'" : ''), face + '2'].find((m) => cube.handMoves().includes(m));
    if (e.key.length === 1 && move) { pressTurn(move); return; }
  } else if (e.key.length === 1 && FACES.includes(face)) { userTurn(face, e.shiftKey ? "'" : ''); return; }
  if (!solution) return;
  if (e.key === 'ArrowRight') { stopPlay(); stepForward(pace()); }
  else if (e.key === 'ArrowLeft') { stopPlay(); stepBack(pace()); }
  else if (e.key === ' ') { e.preventDefault(); togglePlay(); }
});

// ---------- the speedcubing timer ----------
// Its button stands beside the puzzle box. While it is open the stage shows the timer's scrambled
// puzzle, not the solver's, which is put back as it was (with the camera where it stood) on closing.
let solverCamera = null;
// Another puzzle on the stage (the timer's or a lesson's), or the solver's own again (null).
function showOnStage(shown) {
  if (shown) {
    // A lesson on a picture cube or a Sudoku cube is the super cube's lesson, with the pictures on it.
    if (cube.pictures && shown.kind === 'super' && shown.n === 3) shown.pictures ||= cube.pictures;
    if (!solverCamera || solverCamera.cube !== cube) solverCamera = { cube, at: view.camera.position.clone(), up: view.camera.up.clone(), target: view.controls.target.clone() };
    view.setCube(shown);
    return;
  }
  view.setCube(cube);
  if (solverCamera && solverCamera.cube === cube) {
    view.camera.position.copy(solverCamera.at);
    view.camera.up.copy(solverCamera.up);
    view.controls.target.copy(solverCamera.target);
    view.controls.update();
  }
  solverCamera = null;
}
const stageChanged = (on) => {
  if (on) { stopPlay(); puzzleMenu(false); if (solution) renderSolution(); }
};
set.timer(createTimer({
  puzzle: () => puzzle,
  puzzleName: () => maybe(PUZZLE_LABEL[puzzle] || puzzle),
  scramble: () => {
    const mixed = freshPuzzle(puzzle);
    const moves = mixed.twisty ? mixed.mix() : scramble(mixed.n);
    for (const m of moves) mixed.applyParsed(mixed.twisty ? mixed.parse(m) : parseMove(m, mixed.n));
    return { moves, cube: mixed };
  },
  show: showOnStage,
  changed: stageChanged,
}));
// The lessons: the same stage, the lesson's puzzle on it; the timer and a lesson are never open together.
set.learn(createLearn({
  puzzle: () => (photoFaced() ? 'super' : puzzle), // a picture cube and a Sudoku cube are taught as the super cube they are
  cube: () => cube,
  warning: guessWarning,
  puzzleName: () => maybe(PUZZLE_LABEL[puzzle] || puzzle),
  view,
  show: showOnStage,
  changed: stageChanged,
}));
// Turns still running finish on the solver's cube before the stage changes over.
$('timer-pick').addEventListener('click', async () => {
  if (!timer.on) { stopPlay(); await queue; await view.dragDone; }
  learn.close();
  timer.toggle();
});
$('learn-pick').addEventListener('click', async () => {
  if (!learn.on) { stopPlay(); await queue; await view.dragDone; }
  timer.close();
  learn.toggle();
});

setPuzzle('3x3');
welcome();
growInput();
// A link to a solution: the one the page was opened with, or one opened while it is open.
{
  const code = linkInAddress();
  if (code !== null) openShared(code, true);
}
window.addEventListener('hashchange', () => { if (location.hash.startsWith('#s=')) openShared(linkInAddress()); });
