// The speedcubing timer: the «Süre ölçer» button at the top left turns the main area into a timer for
// the puzzle chosen in the puzzle box. Space held until the time turns green and let go starts it,
// any key stops it, Escape drops it; on a touch screen a finger held on the time and lifted starts
// it and a tap anywhere stops it. With a desktop's width the app asks whether the puzzle was solved;
// on a phone the time is kept as solved, and every time can be changed or deleted in the list.
// Optional WCA inspection: 15 s to look first, +2 after 15 s, DNF after 17 s.
// The times stay on this device (localStorage), per puzzle; the sums are in core/timer.js.
import {
  format, label, stats, inspectionPenalty, solvesOf, addSolve, setPenalty, removeSolve, removeSolves, placeOf,
  clearPuzzle, timeBook, READY_MS, INSPECTION_MS, INSPECTION_DNF_MS, STORE_KEY,
} from '../core/timer.js';
import { t } from './i18n.js';

const $ = (id) => document.getElementById(id);
const phoneWide = matchMedia('(max-width: 760px)');
const touchFirst = matchMedia('(pointer: coarse)');
// Keys typed into these are words, not the timer's.
const typing = (el) => !!el?.closest?.('textarea, select, input:not([type=checkbox]):not([type=radio]):not([type=range])');

// host: { puzzle(): the puzzle chosen, puzzleName(): its name as shown, scramble(): { moves, cube } for
// it, show(cube): the scrambled puzzle on the stage (null: the solver's own again), changed(on) }.
export function createTimer(host) {
  const timer = {
    on: false,
    state: 'idle', // idle · hold · ready · inspect · inspect-hold · inspect-ready · run · ask
    now: () => performance.now(), // the self-test puts a clock of its own here
    phone: null, // the self-test may say phone or not; otherwise the window's width says it
  };
  const book = timeBook(() => localStorage.getItem(STORE_KEY), (text) => localStorage.setItem(STORE_KEY, text));
  let store = book.now(); // the times as last read; every change goes through change()
  let scrambleText = '';
  let shownCube = null;
  let startAt = 0, inspectAt = 0, penalty = '', last = null; // last: the result shown on the big display
  let readyTimer = 0, frame = 0, inspectTimer = 0;
  let pending = null; // a stopped time waiting for the answer to «Çözüldü mü?»
  let timed = ''; // the puzzle whose scramble is on the stage: a time is kept for it, whatever is chosen meanwhile
  let afterRelease = null; // what to do once the key or finger that stopped the timer is let go

  const isPhone = () => (timer.phone ?? phoneWide.matches);

  function change(make) {
    store = book.change(make);
    showUnsaved();
  }
  // Stays under the time while something could not be kept.
  function showUnsaved() {
    $('t-unsaved').hidden = !book.unsaved();
    $('t-unsaved').textContent = book.unsaved() ? t('Kaydedilemedi: depolama alanı dolu ya da kapalı olabilir. Son değişiklikler bu pencere açık kaldıkça durur ve sonraki kayıtta yeniden denenir.') : '';
  }
  const solves = () => solvesOf(store, host.puzzle());

  // ---------- what is shown ----------
  function setState(next) {
    timer.state = next;
    $('timer').dataset.state = next;
    document.documentElement.classList.toggle('timing', ['run', 'inspect', 'inspect-hold', 'inspect-ready'].includes(next));
    hint();
  }
  function hint() {
    const touch = touchFirst.matches, inspect = $('t-inspect').checked, s = timer.state;
    $('t-hint').textContent = s === 'run' ? t(touch ? 'Durdurmak için ekrana dokun' : 'Durdurmak için herhangi bir tuşa bas · Esc: iptal')
      : s.startsWith('inspect') ? t(touch ? 'İnceleme: parmağını basılı tut, yeşil olunca kaldır: süre başlar' : 'İnceleme: boşluğu basılı tut, yeşil olunca bırak: süre başlar · Esc: iptal')
        : inspect ? t(touch ? 'Dokun: 15 saniyelik inceleme başlar. Sonra parmağını basılı tut, yeşil olunca kaldır: süre başlar.' : 'Boşluğa bas: 15 saniyelik inceleme başlar. Sonra boşluğu basılı tut, yeşil olunca bırak: süre başlar.')
          : t(touch ? 'Parmağını burada basılı tut, yeşil olunca kaldır: süre başlar. Ekranın herhangi bir yerine dokun: durur.' : 'Boşluğu basılı tut, yeşil olunca bırak: süre başlar. Herhangi bir tuş durdurur; Esc iptal eder.');
  }
  const say = (text) => { $('t-said').textContent = ''; requestAnimationFrame(() => { $('t-said').textContent = text; }); };
  // What was kept or deleted; while it could not be written, that is said instead.
  const sayKept = (text) => say(book.unsaved() ? $('t-unsaved').textContent : text);
  function showTime(ms) { $('t-time').textContent = format(ms, true); }
  function showLast() {
    if (last) $('t-time').textContent = last.p === 'DNF' ? 'DNF' : format(last.t + (last.p === '+2' ? 2000 : 0), true) + (last.p === '+2' ? '+' : '');
    else showTime(0);
  }

  function renderList() {
    const list = solves(), s = stats(list);
    const cell = (name, v) => {
      const box = document.createElement('div');
      const dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = name;
      dd.textContent = v;
      box.append(dt, dd);
      return box;
    };
    $('t-stats').replaceChildren(
      cell(t('Sayı'), s.count === s.solved ? String(s.count) : s.solved + '/' + s.count),
      cell(t('En iyi'), format(s.best)), cell(t('En kötü'), format(s.worst)), cell(t('Ortalama'), format(s.mean)),
      cell('ao5', format(s.ao5)), cell('ao12', format(s.ao12)), cell('ao100', format(s.ao100)));
    const items = list.map((solve, at) => {
      const li = document.createElement('li'), n = at + 1;
      li.dataset.at = at;
      const num = document.createElement('span');
      num.className = 'n';
      num.textContent = n + '.';
      const time = document.createElement('span');
      time.className = 'v' + (solve.p === 'DNF' ? ' dnf' : '');
      time.textContent = label(solve);
      const when = solve.d ? new Date(solve.d).toLocaleString(document.documentElement.lang) : '';
      time.title = [solve.s, when].filter(Boolean).join('\n');
      const pick = document.createElement('select');
      pick.className = 'pen';
      pick.setAttribute('aria-label', t('{n}. sürenin sonucu', { n }));
      for (const [v, text] of [['', t('Çözüldü')], ['+2', '+2'], ['DNF', 'DNF']]) pick.add(new Option(text, v, false, v === solve.p));
      pick.addEventListener('change', () => {
        const puzzle = host.puzzle(), p = pick.value;
        change((kept) => setPenalty(kept, puzzle, solve, p));
        renderList();
        const now = placeOf(solves(), { ...solve, p });
        if (now < 0) { $('t-new').focus(); return; } // deleted in another window meanwhile
        sayKept(t('{n}. süre: {time}', { n: now + 1, time: label(solves()[now]) }));
        $('t-list').querySelector(`li[data-at="${now}"] select`)?.focus();
      });
      const del = document.createElement('button');
      del.type = 'button';
      del.className = 'icon del';
      del.textContent = '×';
      del.title = t('Bu süreyi sil');
      del.setAttribute('aria-label', t('{n}. süreyi sil', { n }));
      del.addEventListener('click', () => {
        const puzzle = host.puzzle();
        change((kept) => removeSolve(kept, puzzle, solve));
        renderList();
        sayKept(t('{n}. süre silindi', { n }));
        const next = $('t-list').querySelector(`li[data-at="${Math.min(at, solves().length - 1)}"] .del`);
        (next || $('t-new')).focus();
      });
      li.append(num, time, pick, del);
      return li;
    }).reverse(); // the newest on top
    $('t-list').replaceChildren(...items);
    $('t-empty').hidden = list.length > 0;
    $('t-clear').disabled = !list.length;
    $('t-clear-all').disabled = !Object.keys(store.puzzles).length;
    // The big display follows the list: a penalty changed, a time deleted here or in another window.
    last = list.at(-1) || null;
    if (['idle', 'hold', 'ready'].includes(timer.state)) showLast();
  }

  function newScramble() {
    const { moves, cube } = host.scramble();
    timed = host.puzzle();
    scrambleText = moves.join(' ');
    $('t-scramble').textContent = scrambleText;
    shownCube = cube;
    host.show(cube);
  }

  function renderHead() {
    $('t-puzzle').textContent = host.puzzleName();
  }

  // ---------- the clock ----------
  function tick() {
    if (timer.state === 'run') showTime(timer.now() - startAt);
    else if (timer.state.startsWith('inspect')) {
      const gone = timer.now() - inspectAt;
      if (gone > INSPECTION_DNF_MS) { inspectionOver(); return; }
      $('t-time').textContent = gone > INSPECTION_MS ? '+2' : String(Math.ceil((INSPECTION_MS - gone) / 1000));
      $('timer').classList.toggle('late', gone > INSPECTION_MS - 7000);
    } else return;
    frame = requestAnimationFrame(tick);
  }
  function stopClock() {
    cancelAnimationFrame(frame);
    clearTimeout(readyTimer);
    clearTimeout(inspectTimer);
    $('timer').classList.remove('late');
  }

  // A key or a finger went down: Space in the timer, or a finger on its time.
  function press() {
    if (timer.state === 'idle') {
      setState('hold');
      // With inspection the first press and release starts it, with no waiting for green.
      if (!$('t-inspect').checked) readyTimer = setTimeout(() => { if (timer.state === 'hold') { setState('ready'); say(t('Hazır')); } }, READY_MS);
    } else if (timer.state === 'inspect') {
      setState('inspect-hold');
      readyTimer = setTimeout(() => { if (timer.state === 'inspect-hold') { setState('inspect-ready'); say(t('Hazır')); } }, READY_MS);
    }
  }
  // …and came up again.
  function release() {
    clearTimeout(readyTimer);
    if (timer.state === 'hold' && $('t-inspect').checked) startInspection();
    else if (timer.state === 'ready' || timer.state === 'inspect-ready') start();
    else if (timer.state === 'hold') setState('idle');
    else if (timer.state === 'inspect-hold') setState('inspect');
  }
  function startInspection() {
    inspectAt = timer.now();
    setState('inspect');
    say(t('İnceleme başladı: 15 saniye'));
    stopClock();
    frame = requestAnimationFrame(tick);
    // A screen that draws no frames (hidden) still ends the inspection in time.
    inspectTimer = setTimeout(function check() {
      if (!timer.state.startsWith('inspect')) return;
      if (timer.now() - inspectAt > INSPECTION_DNF_MS) inspectionOver(); else inspectTimer = setTimeout(check, 250);
    }, 250);
  }
  function inspectionOver() {
    stopClock();
    keep({ t: 0, p: 'DNF', s: scrambleText, d: Date.now() });
    sayKept(t('İnceleme 17 saniyeyi geçti: DNF'));
  }
  function start() {
    penalty = timer.state === 'inspect-ready' ? inspectionPenalty(timer.now() - inspectAt) : '';
    stopClock();
    startAt = timer.now();
    setState('run');
    frame = requestAnimationFrame(tick);
  }
  function stop() {
    const ms = Math.max(0, timer.now() - startAt);
    stopClock();
    showTime(ms);
    const solve = { t: Math.floor(ms), p: penalty, s: scrambleText, d: Date.now() };
    if (penalty === 'DNF') { keep(solve); return; }
    if (isPhone()) { keep(solve); return; }
    pending = solve;
    setState('ask');
    const ask = () => {
      if (pending !== solve || $('t-ask').open) return;
      $('t-ask-time').textContent = label(solve);
      $('t-ask').returnValue = '';
      $('t-ask').showModal();
      $('t-ask-yes').focus();
    };
    // Asked once the key or the button is let go, so letting it go does not answer; and asked anyway
    // if that is never seen (the window lost the focus meanwhile).
    afterRelease = ask;
    setTimeout(() => { if (afterRelease === ask) { afterRelease = null; ask(); } }, 1500);
  }
  // Escape: the solve or the inspection is dropped, nothing is kept.
  function cancel() {
    if (timer.state === 'idle' || timer.state === 'ask') return;
    const was = timer.state;
    stopClock();
    setState('idle');
    showLast();
    if (was === 'run' || was.startsWith('inspect')) say(t('Süre iptal edildi, kaydedilmedi'));
  }
  function keep(solve) {
    const puzzle = timed;
    change((kept) => addSolve(kept, puzzle, solve));
    setState('idle');
    renderList();
    sayKept(t('Kaydedildi: {time}', { time: label(solve) }));
    newScramble();
  }

  // The two dialogs are answered by their buttons and by Escape themselves, not through their 'close'
  // event, which a window that draws nothing (hidden, or behind others) may never send.
  const answeredNow = new Set(); // dialogs closed by their answer, whose 'close' is not one more
  function answered(dialog, value, then) {
    if (dialog.open) { answeredNow.add(dialog); dialog.close(value); }
    then(value);
  }
  function wireDialog(dialog, then) {
    for (const b of dialog.querySelectorAll('button[value]')) {
      b.addEventListener('click', (e) => { e.preventDefault(); answered(dialog, b.value, then); });
    }
    dialog.addEventListener('cancel', (e) => { e.preventDefault(); answered(dialog, '', then); });
    dialog.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); answered(dialog, '', then); } });
    // Closed some other way (the self-test's pictures close every dialog): taken as no answer.
    dialog.addEventListener('close', () => { if (!answeredNow.delete(dialog)) then(''); });
  }
  wireDialog($('t-ask'), (answer) => {
    const solve = pending;
    pending = null;
    if (!solve) return;
    if (answer === 'ok' || answer === '+2' || answer === 'DNF') {
      // The answer adds to what inspection gave: a DNF stays a DNF.
      keep({ ...solve, p: answer === 'DNF' || solve.p === 'DNF' ? 'DNF' : answer === '+2' ? '+2' : solve.p });
    } else {
      setState('idle');
      showLast();
      if (timed !== host.puzzle()) newScramble(); // another puzzle was chosen while it was asked
      say(t('Süre iptal edildi, kaydedilmedi'));
    }
  });

  // ---------- keys and fingers ----------
  const held = new Set(); // keys down since the timer took them
  window.addEventListener('keydown', (e) => {
    if (!timer.on) return;
    if (timer.state === 'run') {
      // Any key stops (a modifier alone does not: it may be the start of a shortcut).
      if (['Shift', 'Control', 'Alt', 'Meta', 'CapsLock'].includes(e.key)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (e.repeat) return;
      held.add(e.code);
      if (e.key === 'Escape') cancel(); else stop();
      return;
    }
    if (e.target.closest?.('dialog') || document.querySelector('dialog[open]')) return;
    if (e.key === 'Escape' && timer.state !== 'idle') { e.preventDefault(); e.stopImmediatePropagation(); cancel(); return; }
    if (e.key !== ' ' || typing(e.target) || e.ctrlKey || e.altKey || e.metaKey) return;
    // Space is the timer's: it does not also press the button that has the focus.
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.repeat) return;
    held.add(e.code);
    if ($('bar').classList.contains('open')) { $('bar').classList.remove('open'); $('puzzle-pick').setAttribute('aria-expanded', 'false'); }
    press();
  }, true);
  window.addEventListener('keyup', (e) => {
    if (!timer.on || !held.has(e.code)) return;
    held.delete(e.code);
    e.preventDefault();
    e.stopImmediatePropagation();
    if (afterRelease) { const go = afterRelease; afterRelease = null; go(); return; }
    if (e.code === 'Space' || e.key === ' ') release();
  }, true);
  // A finger (or the mouse) held on the time.
  const pad = $('t-pad');
  pad.addEventListener('pointerdown', (e) => {
    if (!timer.on || e.button > 0 || timer.state === 'run') return;
    e.preventDefault();
    try { pad.setPointerCapture(e.pointerId); } catch { /* a pointer that is gone already */ }
    press();
  });
  pad.addEventListener('pointerup', (e) => { if (timer.on && timer.state !== 'run') { e.preventDefault(); release(); } });
  pad.addEventListener('pointercancel', () => {
    clearTimeout(readyTimer);
    if (timer.state === 'hold' || timer.state === 'ready') setState('idle');
    if (timer.state === 'inspect-hold' || timer.state === 'inspect-ready') setState('inspect');
  });
  pad.addEventListener('contextmenu', (e) => e.preventDefault());
  // Running: a tap or a click anywhere stops, and nothing under it is pressed.
  let eatClick = 0;
  document.addEventListener('pointerdown', (e) => {
    if (!timer.on || timer.state !== 'run') return;
    e.preventDefault();
    e.stopImmediatePropagation();
    stop();
    eatClick = Date.now() + 1000;
    const up = (u) => {
      u.preventDefault();
      u.stopImmediatePropagation();
      window.removeEventListener('pointerup', up, true);
      window.removeEventListener('pointercancel', up, true);
      if (afterRelease) { const go = afterRelease; afterRelease = null; go(); }
    };
    window.addEventListener('pointerup', up, true);
    window.addEventListener('pointercancel', up, true);
  }, true);
  document.addEventListener('click', (e) => {
    if (Date.now() < eatClick && !e.target.closest?.('dialog')) { e.preventDefault(); e.stopImmediatePropagation(); }
    eatClick = 0;
  }, true);

  // ---------- the rest of the panel ----------
  $('t-new').addEventListener('click', () => { if (timer.state === 'idle') { newScramble(); say(t('Yeni karıştırma hazır')); } });
  $('t-close').addEventListener('click', () => timer.close());
  $('t-inspect').checked = localStorage.getItem('timer-inspect') === '1';
  $('t-inspect').addEventListener('change', () => {
    localStorage.setItem('timer-inspect', $('t-inspect').checked ? '1' : '0');
    hint();
  });
  // Deleting many times is asked about first.
  let onYes = null;
  function confirmDelete(title, text, yes) {
    $('t-confirm-title').textContent = title;
    $('t-confirm-text').textContent = text;
    onYes = yes;
    $('t-confirm').returnValue = '';
    $('t-confirm').showModal();
    $('t-confirm-no').focus();
  }
  wireDialog($('t-confirm'), (answer) => {
    const go = onYes;
    onYes = null;
    if (go && answer === 'yes') go();
  });
  $('t-clear').addEventListener('click', () => {
    // Only the times there are now are asked about, and only they are deleted.
    const n = solves().length, puzzle = host.puzzleName(), asked = structuredClone({ [host.puzzle()]: solves() });
    confirmDelete(t('Süreler silinsin mi?'), t('{puzzle} için kayıtlı {n} süre silinecek. Bu geri alınamaz.', { puzzle, n }), () => {
      change((kept) => removeSolves(kept, asked));
      renderList();
      sayKept(t('{puzzle} süreleri silindi', { puzzle }));
    });
  });
  $('t-clear-all').addEventListener('click', () => {
    const asked = structuredClone(store.puzzles), n = Object.values(asked).reduce((sum, list) => sum + list.length, 0);
    confirmDelete(t('Bütün süreler silinsin mi?'), t('Bütün bulmacalarda kayıtlı {n} süre silinecek. Bu geri alınamaz.', { n }), () => {
      change((kept) => removeSolves(kept, asked));
      renderList();
      sayKept(t('Bütün süreler silindi'));
    });
  });
  touchFirst.addEventListener('change', hint);

  // Another window changed the times (key null: everything stored was cleared).
  window.addEventListener('storage', (e) => {
    if (e.key !== STORE_KEY && e.key !== null) return;
    const row = document.activeElement?.closest('#t-list li'), control = row && document.activeElement.tagName;
    const focused = row && solves()[row.dataset.at];
    store = book.now();
    if (!timer.on) return;
    renderList();
    // The list was made anew: the focus goes back to the time it stood on.
    if (row) ($('t-list').querySelector(`li[data-at="${placeOf(solves(), focused)}"] ${control}`) || $('t-new')).focus();
  });

  // ---------- open and close ----------
  timer.open = () => {
    if (timer.on) return;
    timer.on = true;
    store = book.now();
    document.documentElement.dataset.mode = 'timer';
    $('timer').hidden = false;
    $('timer-pick').setAttribute('aria-pressed', 'true');
    setState('idle');
    renderHead();
    renderList();
    newScramble();
    host.changed(true);
  };
  timer.close = () => {
    if (!timer.on) return;
    cancel();
    pending = null;
    if ($('t-ask').open) $('t-ask').close();
    stopClock();
    timer.on = false;
    afterRelease = null;
    held.clear();
    delete document.documentElement.dataset.mode;
    document.documentElement.classList.remove('timing');
    $('timer').hidden = true;
    $('timer-pick').setAttribute('aria-pressed', 'false');
    shownCube = null;
    host.show(null);
    host.changed(false);
  };
  timer.toggle = () => (timer.on ? timer.close() : timer.open());
  // Another puzzle was chosen in the puzzle box: its own times and a scramble for it.
  timer.puzzleChanged = () => {
    if (!timer.on) return;
    cancel();
    renderHead();
    renderList();
    // A time still asked about keeps its question and its puzzle; its answer brings the new scramble.
    if (timer.state !== 'ask') newScramble();
  };
  // The language changed.
  timer.relabel = () => {
    hint();
    showUnsaved();
    if (!timer.on) return;
    renderHead();
    renderList();
  };
  timer.shownCube = () => shownCube;
  timer.scramble = () => scrambleText;
  timer.solves = () => solves().map((x) => ({ ...x }));
  timer.statsNow = () => stats(solves());
  // For the self-test and its pictures: times put in as they are, and a state shown as it would be.
  timer.seed = (puzzle, list) => {
    change((kept) => {
      clearPuzzle(kept, puzzle);
      for (const x of list) addSolve(kept, puzzle, x);
    });
    if (timer.on) renderList();
  };
  timer.reload = () => { store = book.now(); if (timer.on) renderList(); };
  timer.pose = (state, ms) => {
    stopClock();
    pending = null;
    if ($('t-ask').open) $('t-ask').close();
    setState(state === 'ask' ? 'ask' : state);
    if (state === 'run') { penalty = ''; showTime(ms); }
    if (state === 'ask') {
      pending = { t: ms, p: '', s: scrambleText, d: Date.now() };
      showTime(ms);
      $('t-ask-time').textContent = label(pending);
      $('t-ask').returnValue = '';
      $('t-ask').showModal();
      $('t-ask-yes').focus();
    }
    if (state === 'idle') showLast();
  };
  hint();
  return timer;
}
