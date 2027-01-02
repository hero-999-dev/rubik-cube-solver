// The built-in check, the rest: the timer and the lessons worked as a user would, the pictures for
// the guide, and the look of the page on another system's fonts.
import { Cube, FACES, parseMoves } from '../core/cube.js';
import { SHAPES } from '../core/shapes.js';
import { TWISTY } from '../core/twisty.js';
import { LANGS, getLang, setLang, missingIn } from './i18n.js';
import { rcs, $, setTheme, view, cube, queue, timer, learn } from './state.js';
import { setView, setPuzzle } from './stage.js';
import { turn, setWideTurns, buildTurnButtons } from './moves.js';
import { stateKey, solve, stepForward } from './solve.js';
import { pending } from './chat.js';
import { renderTray } from './tray.js';
import { puzzleMenu } from './picker.js';
import { setUpdateNow, showUpdate } from './update.js';
import { settings, showChoice, fillSettings, fillLang, relabel } from './settings.js';
import { shotPhotos } from './selftest-photos.js';

// The timer, worked as a user would: opened beside the puzzle box, Space held until green and let go,
// stopped with a key, «Çözüldü mü?» answered +2; a finger on a phone, kept at once; Escape keeping
// nothing; inspection giving +2; a result changed in the list, one time deleted, then the puzzle's
// times, asked first; another puzzle with times of its own; closed, the solver's cube is back. The
// clock is the test's own, so the times are exact.
export async function timerSelfTest() {
  const out = {};
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const until = async (ok) => { for (let i = 0; i < 100 && !ok(); i++) await wait(20); return ok(); };
  const key = (type, k = ' ', code = 'Space') => document.body.dispatchEvent(new KeyboardEvent(type, { key: k, code, bubbles: true, cancelable: true }));
  setPuzzle('3x3');
  for (const m of ['R', 'U']) turn(m, 0);
  await queue;
  const before = stateKey(), solverCube = cube;
  let clock = 1000;
  timer.now = () => clock;
  timer.phone = false;
  $('t-inspect').checked = false;
  $('timer-pick').click();
  out.opened = await until(() => timer.on) && !$('timer').hidden && view.cube === timer.shownCube() && view.cube !== cube
    && timer.scramble().length > 10 && $('timer-pick').getAttribute('aria-pressed') === 'true';
  timer.seed('3x3', []);
  const firstScramble = timer.scramble();
  // A letter does not turn the solver's cube, nor the timer's.
  key('keydown', 'r', 'KeyR');
  key('keyup', 'r', 'KeyR');
  await queue;
  out.noLeak = stateKey() === before;
  key('keydown');
  out.held = timer.state === 'hold';
  await wait(380);
  out.ready = timer.state === 'ready';
  key('keyup');
  out.running = timer.state === 'run';
  clock += 12345;
  out.shown = await until(() => $('t-time').textContent === '00:12.34');
  key('keydown');
  const early = $('t-ask').open;
  key('keyup');
  out.asked = !early && $('t-ask').open && timer.state === 'ask';
  $('t-ask').querySelector('button[value="+2"]').click();
  await until(() => !$('t-ask').open && timer.state === 'idle');
  const first = timer.solves();
  out.saved = first.length === 1 && first[0].t === 12345 && first[0].p === '+2' && $('t-list').children.length === 1 && $('t-list').textContent.includes('14.34+');
  out.newScramble = timer.scramble() !== firstScramble;
  // Escape drops a solve under way.
  key('keydown');
  await wait(380);
  key('keyup');
  clock += 5000;
  key('keydown', 'Escape', 'Escape');
  key('keyup', 'Escape', 'Escape');
  out.escape = timer.state === 'idle' && timer.solves().length === 1 && !$('t-ask').open;
  // A phone: a finger held on the time and lifted starts it, a tap anywhere stops it, kept as solved.
  timer.phone = true;
  const box = $('t-pad').getBoundingClientRect();
  const finger = (el, type) => el.dispatchEvent(new PointerEvent(type, {
    pointerId: 9, pointerType: 'touch', isPrimary: true, button: 0, buttons: type === 'pointerup' ? 0 : 1,
    clientX: box.left + box.width / 2, clientY: box.top + box.height / 2, bubbles: true, cancelable: true,
  }));
  finger($('t-pad'), 'pointerdown');
  await wait(380);
  finger($('t-pad'), 'pointerup');
  out.touchRun = timer.state === 'run';
  clock += 9870;
  finger(document.body, 'pointerdown');
  finger(document.body, 'pointerup');
  const phoneTime = timer.solves()[1];
  out.phoneKept = !$('t-ask').open && timer.state === 'idle' && !!phoneTime && phoneTime.t === 9870 && phoneTime.p === '';
  timer.phone = false;
  // Inspection: a press and release starts it; started after 16 s, the solve has +2.
  $('t-inspect').checked = true;
  key('keydown');
  key('keyup');
  out.inspecting = timer.state === 'inspect';
  clock += 16000;
  key('keydown');
  await wait(380);
  key('keyup');
  out.inspectRun = timer.state === 'run';
  clock += 10000;
  key('keydown');
  key('keyup');
  $('t-ask-yes').click();
  await until(() => !$('t-ask').open);
  out.inspectPlus2 = timer.solves().length === 3 && timer.solves()[2].p === '+2' && timer.solves()[2].t === 10000;
  $('t-inspect').checked = false;
  const st = timer.statsNow();
  out.stats = st.count === 3 && st.best === 9870 && st.worst === 14340 && $('t-stats').textContent.includes('9.87');
  // The list, newest on top: a result changed, then a time deleted.
  const pick = $('t-list').querySelector('li[data-at="1"] select');
  pick.value = 'DNF';
  pick.dispatchEvent(new Event('change'));
  out.penalty = timer.solves()[1].p === 'DNF' && JSON.parse(localStorage.getItem('timer-times')).puzzles['3x3'][1].p === 'DNF';
  $('t-list').querySelector('li[data-at="0"] .del').click();
  out.deleted = timer.solves().length === 2 && $('t-list').children.length === 2;
  // All the puzzle's times: asked first, and Vazgeç keeps them.
  $('t-clear').click();
  out.confirm = $('t-confirm').open;
  $('t-confirm-no').click();
  await until(() => !$('t-confirm').open);
  out.kept = timer.solves().length === 2;
  $('t-clear').click();
  $('t-confirm').querySelector('button[value="yes"]').click();
  await until(() => !$('t-confirm').open);
  out.cleared = timer.solves().length === 0 && !$('t-list').children.length && !$('t-empty').hidden;
  // The solver's cube was left as it stood, behind the timer's.
  out.solverKept = cube === solverCube && stateKey() === before;
  // Each puzzle has its own times; the puzzle box works with the timer open.
  timer.seed('2x2', [{ t: 3000, p: '', s: 'R', d: 1 }]);
  setPuzzle('2x2');
  out.perPuzzle = timer.on && timer.solves().length === 1 && view.cube === timer.shownCube() && view.cube.n === 2 && $('t-puzzle').textContent === '2x2';
  $('t-clear-all').click();
  $('t-confirm').querySelector('button[value="yes"]').click();
  await until(() => !$('t-confirm').open);
  out.clearedAll = !Object.keys(JSON.parse(localStorage.getItem('timer-times')).puzzles).length;
  setPuzzle('3x3');
  $('timer-pick').click();
  out.closed = await until(() => !timer.on) && view.cube === cube && $('timer').hidden && !document.documentElement.dataset.mode;
  timer.now = () => performance.now();
  timer.phone = null;
  return out;
}

window.selftestTimer = timerSelfTest;

// The lessons, worked as a user would: opened beside the timer, İleri and the arrow key, a case played to
// its end on the stage with its goal reached, a case chosen and one move made, the step kept when the
// lesson is closed and opened again, the puzzle box switching lessons; then every case of every lesson
// played on the stage, each reaching its step's goal; closed, the solver's cube is back.
export async function learnSelfTest() {
  const out = {};
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const until = async (ok, tries = 100) => { for (let i = 0; i < tries && !ok(); i++) await wait(20); return ok(); };
  setPuzzle('3x3');
  for (const m of ['R', 'U']) turn(m, 0);
  await queue;
  const before = stateKey(), solverCube = cube;
  localStorage.removeItem('lesson-steps');
  learn.noAutoplay = true;
  learn.setMode('cases', false); // the cases first; the guided solve below
  $('learn-pick').click();
  out.opened = await until(() => learn.on) && !$('learn').hidden && view.cube !== solverCube && learn.state().step === 0
    && $('learn-pick').getAttribute('aria-pressed') === 'true' && document.documentElement.dataset.mode === 'learn';
  out.timerClosed = !timer.on;
  $('l-next').click();
  out.next = learn.state().step === 1 && $('l-count').textContent.includes('2') && $('l-cases').children.length === 8;
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
  out.arrow = learn.state().step === 2 && $('l-title').textContent.length > 3 && $('l-text').children.length > 1;
  // A letter does not turn the solver's cube while a lesson is open.
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'r', bubbles: true, cancelable: true }));
  await queue;
  out.keysLeft = stateKey() === before;
  // The case played: the move being made lit, then the step's goal reached.
  const speed = $('l-speed').value;
  $('l-speed').value = 900;
  $('l-cases').children[3].click();
  const playing = learn.play();
  out.lit = await until(() => !!$('l-alg').querySelector('.mv.now'));
  await playing;
  out.played = learn.state().done === learn.state().moves && learn.state().goal && $('l-state').classList.contains('ok');
  $('l-speed').value = speed;
  // Another case, and a single move.
  $('l-cases').children[1].click();
  // The case starts from the solved puzzle: its setup moves first, none made yet.
  out.caseChosen = learn.state().case === 1 && learn.state().prep > 0 && learn.state().prepDone === 0 && learn.state().done === 0 && $('l-back').disabled;
  const shownKey = () => JSON.stringify(learn.state().shown.cubies.map((p) => p.m ?? p.r));
  const atStart = shownKey();
  $('l-one').click();
  out.oneMove = await until(() => learn.state().prepDone === 1) && !learn.state().playing && !$('l-back').disabled;
  // One move back: the puzzle is as it was.
  $('l-back').click();
  out.moveBack = await until(() => learn.state().prepDone === 0) && $('l-back').disabled && shownKey() === atStart;
  // Pieces that do not matter in the cross step are grey.
  out.dimmed = !!view.focus && view.cube.cubies.some((p) => !view.focus(p)) && view.cube.cubies.some((p) => view.focus(p));
  // The step is kept: closed and opened again, the lesson goes on where it was.
  await learn.pose(4);
  $('learn-pick').click();
  out.closed = !learn.on && $('learn').hidden && view.cube === solverCube && stateKey() === before && !view.focus && !document.documentElement.dataset.mode;
  $('learn-pick').click();
  out.remembered = await until(() => learn.on) && learn.state().step === 4;
  // The puzzle box switches lessons; each puzzle keeps its own step.
  setPuzzle('2x2');
  out.perPuzzle = learn.on && learn.state().puzzle === '2x2' && learn.state().step === 0 && view.cube.n === 2 && $('l-puzzle').textContent === '2x2';
  // Every case of every lesson, played on the stage at once, reaches its step's goal.
  const failed = [];
  for (const name of ['2x2', '3x3', 'mirror', 'void', 'super', ...Object.keys(SHAPES), '4x4', '5x5', '6x6', '7x7', '13x13', ...Object.keys(TWISTY)]) {
    setPuzzle(name);
    for (let i = 0; i < learn.state().steps; i++) {
      await learn.pose(i);
      for (let c = 0; c < learn.state().cases; c++) {
        await learn.pose(i, c, 999);
        const s = learn.state();
        if (s.done !== s.moves || (s.goalName && !['turnsLayer', 'turnsPart'].includes(s.goalName) && !s.goal)) failed.push(name + ' ' + i + '/' + c);
      }
    }
  }
  out.allCases = !failed.length;
  if (failed.length) console.error('lesson cases not reaching their goal: ' + failed.join(', '));
  // Every puzzle of the box has its lesson now: the twisty ones too (a Megaminx: nine steps, its own notation).
  setPuzzle('megaminx');
  out.twisty = learn.on && $('l-none').hidden && !$('learn').classList.contains('none') && learn.state().puzzle === 'megaminx'
    && learn.state().steps === 9 && /Megaminx/.test($('l-puzzle').textContent);
  await learn.pose(1, 2, 0);
  out.twistyNotation = $('l-cases').children[2].textContent === 'U2' && $('l-case-text').textContent.length > 10;
  // A twisty case played on the stage reaches its goal (Square-1: cube shape from a mixed shape).
  setPuzzle('square1');
  await learn.pose(2, 0, 999);
  out.square1 = learn.state().done === learn.state().moves && learn.state().goal;
  // The guided solve: a scramble to copy from the solved cube, then the lesson's steps from that very
  // state, each played to its end; the last leaves the cube solved.
  learn.setMode('guide', false);
  setPuzzle('3x3');
  out.guidedOpen = await until(() => learn.state().guided && learn.state().pages > 3 && !learn.state().wait, 500)
    && learn.state().page === 0 && learn.state().moves > 0 && !$('l-guide').hidden && $('l-cases').hidden && !$('l-mode').hidden;
  let pagesOk = true;
  for (let i = 0; i < learn.state().pages; i++) {
    if (learn.state().page !== i) { pagesOk = false; console.error('guided page ' + i + ' is ' + learn.state().page); }
    await learn.finishPage();
    if (learn.state().done !== learn.state().moves) { pagesOk = false; console.error('guided page ' + i + ' not finished'); }
    if (i > 0 && $('l-case-text').hidden) { pagesOk = false; console.error('guided page ' + i + ' has no part text'); }
    if (i < learn.state().pages - 1) $('l-next').click();
  }
  out.guidedSolved = pagesOk && learn.state().shown.isSolved() && $('l-state').classList.contains('ok');
  if (!out.guidedSolved) console.error('guided end: solved ' + learn.state().shown.isSolved() + ', state «' + $('l-state').textContent + '»');
  // The solver's own cube, mixed (the model only: the stage shows the lesson), solved from where it is.
  cube.apply('R U F');
  $('l-mine').click();
  out.guidedMine = await until(() => learn.state().from === 'mine' && learn.state().pages > 1 && !learn.state().wait, 500)
    && learn.state().moves === 0 && !learn.state().shown.isSolved();
  // The same put together from its colours, as photos or a link do it: the lesson has its squares, and solves it.
  const looked = cube.facelets();
  cube.setFacelets(looked);
  $('l-mine').click();
  out.guidedPainted = await until(() => learn.state().from === 'mine' && learn.state().pages > 1 && !learn.state().wait, 500)
    && !learn.state().shown.isSolved() && learn.state().shown.facelets().join() === looked.join();
  await learn.poseGuided(learn.state().pages - 1);
  await learn.finishPage();
  out.guidedPainted &&= learn.state().shown.isSolved();
  cube.setFacelets(new Cube(3).facelets());
  // A big cube (in the worker, or in the page where none starts).
  setPuzzle('4x4');
  out.guidedBig = await until(() => learn.state().guided && learn.state().puzzle === '4x4' && !learn.state().wait && learn.state().pages > 5, 1500) && !learn.state().failed;
  learn.setMode('cases', false);
  // The timer opened closes the lesson.
  setPuzzle('3x3');
  $('timer-pick').click();
  out.timerTakesOver = await until(() => timer.on) && !learn.on && $('learn').hidden;
  $('timer-pick').click();
  await until(() => !timer.on);
  learn.noAutoplay = false;
  localStorage.removeItem('lesson-steps');
  return out;
}

// Times for the pictures of the timer's list: a dozen and more, a +2 and a DNF among them.
const SHOT_TIMES = [13.52, 11.87, 15.03, 12.41, 10.96, 14.2, 12.05, 11.33, 16.78, 12.9, 11.02, 13.37, 10.44, 12.66]
  .map((s, i) => ({ t: Math.round(s * 1000), p: i === 4 ? '+2' : i === 8 ? 'DNF' : '', s: "R U R' U' F2 D L2 B' U2 R", d: Date.UTC(2026, 11, 12, 10, i) }));

window.selftestShot = async (step) => {
  if (step.keep) { await new Promise((r) => setTimeout(r, 400)); return true; }
  for (const open of document.querySelectorAll('dialog[open]')) open.close();
  // A shot of the chat as it is with no AI tool, photos waiting in the tray; the next one undoes it.
  if (shotBefore) { showChoice(shotBefore); shotBefore = null; pending.length = 0; renderTray(); }
  if (step.offline) {
    shotBefore = settings;
    showChoice({ ...settings, cli: '' });
    pending.push(...shotPhotos.map((blob, i) => ({ blob, url: URL.createObjectURL(blob), face: i < 4 ? FACES[i] : '' })));
    renderTray();
  }
  if ((step.lang || 'tr') !== getLang()) { setLang(step.lang); relabel(); }
  setTheme(step.theme); // a shot is dark unless it asks for light; nothing is saved
  setPuzzle(step.puzzle);
  for (const m of parseMoves(step.moves || '')) turn(m, 0);
  await queue;
  if (step.wide) { setWideTurns(Number(step.wide)); buildTurnButtons(); }
  if (step.solve) {
    await solve(step.solve);
    for (let i = 0; i < (step.steps || 0); i++) stepForward(0);
    await queue;
  }
  setView(step.view || '3d');
  view.resetCamera(!!step.back);
  $('tip').hidden = !!step.canvasOnly;
  $('views').hidden = !!step.canvasOnly;
  // The list of puzzles open, as a press on the puzzle box leaves it.
  puzzleMenu(!!step.puzzles);
  if (step.dialog === 'settings') { fillLang(); fillSettings(); $('settings').showModal(); }
  if (step.dialog === 'guide') { $('guide-text').textContent = await rcs.getGuide(); $('guide').showModal(); }
  // The update notice as main shows it when a newer release is out; the next shot takes it away.
  if (step.update || shotUpdate) { setUpdateNow(step.update ? { phase: 'offer', version: step.update, how: 'replace' } : null); showUpdate(); }
  shotUpdate = !!step.update;
  // The timer open, in one of its states, its clock standing still at 7.42 s.
  if (step.timer) {
    timer.open();
    timer.seed(step.puzzle, step.timer === 'idle' ? [] : SHOT_TIMES);
    timer.pose(step.timer === 'list' ? 'idle' : step.timer, 7420);
  } else timer.close();
  // A lesson open at a step, its case played up to a move, standing still there.
  if (step.learn) {
    learn.noAutoplay = true;
    if (!learn.on) learn.open(); else learn.puzzleChanged();
    if ('guided' in step.learn) await learn.poseGuided(step.learn.guided, step.learn.made);
    else await learn.pose(step.learn.step, step.learn.case, step.learn.made);
  } else learn.close();
  await new Promise((r) => setTimeout(r, 400));
  return true;
};
let shotUpdate = false, shotBefore = null;
// The update test (main --selftest-update) shoots the notice in both themes; nothing is saved.
window.selftestTheme = (theme) => setTheme(theme);
window.selftestMissing = () => Object.fromEntries(Object.keys(LANGS).filter((code) => code !== 'tr').map((code) => [code, [...(missingIn[code] || [])]]));

// What the eye checks on another system's fonts: text cut off or spilling out, controls off the
// window, controls too narrow for their words, buttons whose words wrap, controls on top of each other.
window.selftestLayout = () => {
  const found = [];
  const name = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') +
    (el.classList.length ? '.' + [...el.classList].join('.') : '') +
    (el.textContent.trim() ? ' "' + el.textContent.trim().replace(/\s+/g, ' ').slice(0, 40) + '"' : '');
  // The part of an element left in sight once every box that clips it has had its say.
  const shown = (el) => {
    const b = el.getBoundingClientRect();
    if (!b.width || !b.height || !el.getClientRects().length) return null;
    const r = { left: b.left, top: b.top, right: b.right, bottom: b.bottom, width: b.width, height: b.height };
    for (let p = el; p; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (s.visibility === 'hidden' || s.display === 'none' || +s.opacity === 0) return null;
      if (p !== el && s.overflow !== 'visible') {
        const c = p.getBoundingClientRect();
        r.left = Math.max(r.left, c.left); r.top = Math.max(r.top, c.top);
        r.right = Math.min(r.right, c.right); r.bottom = Math.min(r.bottom, c.bottom);
        if (r.right - r.left < 1 || r.bottom - r.top < 1) return null;
      }
    }
    return r;
  };
  // The lines of its words only: an icon beside them (the puzzle box's arrow) is not a line, nor is a
  // smaller number beside a name (a family's count), whose middle lies within the name's line.
  const lines = (el) => {
    const rows = [], walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      if (!n.textContent.trim() || n.parentElement.closest('svg')) continue;
      const range = document.createRange();
      range.selectNodeContents(n);
      for (const q of range.getClientRects()) if (q.width > 1) {
        const middle = (q.top + q.bottom) / 2;
        if (!rows.some((row) => middle > row.top && middle < row.bottom)) rows.push(q);
      }
    }
    return rows.length;
  };
  // Inside a box that scrolls, lying past the window is the box's business.
  const scrolls = (el) => {
    for (let p = el.parentElement; p; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (/auto|scroll/.test(s.overflowX + s.overflowY)) return true;
    }
    return false;
  };
  const top = document.querySelector('dialog[open]') || document.body;
  const controls = [];
  for (const el of top.querySelectorAll('*')) {
    if (el.closest('svg') || el.tagName === 'CANVAS' || el.tagName === 'OPTION') continue;
    const r = shown(el);
    if (!r) continue;
    const s = getComputedStyle(el);
    const text = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    const control = /^(BUTTON|SELECT|INPUT|TEXTAREA|LABEL)$/.test(el.tagName);
    if ((text || control) && el.scrollWidth > el.clientWidth + 1 && el.clientWidth && !/auto|scroll/.test(s.overflowX)) {
      found.push({ kind: s.textOverflow === 'ellipsis' ? 'ellipsis' : 'spills', el: name(el), need: el.scrollWidth, has: el.clientWidth });
    }
    if ((text || control) && !scrolls(el) && (r.right > innerWidth + 1 || r.bottom > innerHeight + 1 || r.left < -1 || r.top < -1)) {
      found.push({ kind: 'off-window', el: name(el), rect: [r.left, r.top, r.right, r.bottom].map(Math.round) });
    }
    if (control) {
      // A badge laid over another control on purpose (a photo's × ) is not two controls colliding.
      // So is the list of puzzles, opened over the cube on purpose.
      if (s.position !== 'absolute' && !el.closest('#puzzles')) controls.push({ el, r });
      // A phone's tab shows its icon over its name on purpose, and a turn named by three faces (BR-DBR-B')
      // breaks after a dash. A photo box's name may take two lines beside its picture.
      if (el.tagName === 'BUTTON' && !el.closest('#tabs') && !el.matches('.shot') && !(el.closest('#turns.rows') && lines(el) === 2) && el.textContent.trim().length > 2 && lines(el) > 1) {
        found.push({ kind: 'wraps', el: name(el), width: Math.round(r.width), height: Math.round(r.height) });
      }
      if (/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName) && el.type !== 'checkbox' && el.type !== 'range' && el.clientHeight < parseFloat(s.fontSize)) {
        found.push({ kind: 'squashed', el: name(el), height: el.clientHeight });
      }
      if (el.tagName !== 'INPUT' && el.textContent.trim().length > 1 && r.width < 22) {
        found.push({ kind: 'narrow', el: name(el), width: Math.round(r.width) });
      }
    }
  }
  // The cube itself must keep room to be seen and turned.
  const stage = shown($('stage'));
  if (top === document.body && stage && stage.height < (timer.on ? 100 : 170)) found.push({ kind: 'cramped', el: 'div#stage', height: Math.round(stage.height) });
  for (let i = 0; i < controls.length; i++) {
    for (let j = i + 1; j < controls.length; j++) {
      const a = controls[i], b = controls[j];
      if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
      const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
      const h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
      if (w > 2 && h > 2) found.push({ kind: 'overlap', el: name(a.el), with: name(b.el), by: [Math.round(w), Math.round(h)] });
    }
  }
  return found;
};
