// The lessons: the «Eğitim» button at the top left (beside the puzzle box and the timer) turns the main
// area into a step-by-step beginner lesson for the puzzle chosen in the puzzle box (core/lessons). Each
// step has its words and, on the stage above, a typical case of the step: the puzzle solved, the setup
// moves that build the case, then its algorithm, played turn by turn (play, pause, one move, one move
// back, again, speed; the move being made lit in the written moves), so a learner can follow on a real
// puzzle. İleri / Geri (and the arrow keys) go from step to step; the step
// reached is kept per puzzle on this device (localStorage), so a lesson left goes on where it was.
import { LESSONS, GOALS, FOCUS, SHOWS_ONLY, expand, demoOf, inverse, parseOn, textKeys } from '../core/lessons/index.js';
import { lessonText } from '../core/lessons/words.js';
import { t, getLang, missingIn } from './i18n.js';

const $ = (id) => document.getElementById(id);
const STORE_KEY = 'lesson-steps';
const typing = (el) => !!el?.closest?.('textarea, select, input:not([type=checkbox]):not([type=radio]):not([type=range]), dialog');

// host: { puzzle(): the puzzle chosen, puzzleName(): its name as shown, view: the 3D view,
// show(puzzle): the lesson's puzzle on the stage (null: the solver's own again), changed(on) }.
export function createLearn(host) {
  const learn = { on: false };
  let lesson = null, name = '', at = 0, caseAt = 0;
  let shown = null; // the puzzle on the stage
  let moves = [], done = 0, prep = 0; // the setup moves then the case's algorithm, how many are made, how many set up
  // Turns are made one after another: one asked for while another turns waits for it, so the count of
  // moves made always matches the puzzle (a setup again waits for the turn under way too).
  let busy = 0, chain = Promise.resolve();
  const serial = (fn) => {
    const runIt = async () => { busy++; try { await fn(); } catch (err) { console.error(err); } finally { busy--; } };
    chain = busy ? chain.then(runIt) : runIt();
    return chain;
  };
  let playing = false, run = 0; // run: bumped whenever what plays is dropped
  let autoplay = 0;

  // A lesson text in the language chosen, with the lesson's own {parts} filled in (a big cube's size);
  // one that is missing is reported as the app's words are.
  const say = (key, vars = lesson && lesson.vars) => {
    const lang = getLang();
    let text = lessonText(key, lang);
    if (text === null) {
      if (lang !== 'tr') (missingIn[lang] ||= new Set()).add('lesson:' + key);
      text = lessonText(key, 'tr') ?? key;
    }
    return vars ? text.replace(/\{(\w+)\}/g, (all, k) => (k in vars ? vars[k] : all)) : text;
  };
  const steps = () => (lesson ? lesson.steps : []);
  const step = () => steps()[at];
  const theCase = () => step().cases[caseAt];
  const pace = () => 1020 - Number($('l-speed').value);

  function load() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; }
  }
  function saveAt() {
    const all = load();
    all[name] = at;
    try { localStorage.setItem(STORE_KEY, JSON.stringify(all)); } catch (err) { console.error(err); }
  }

  // ---------- words: paragraphs, lists (lines starting «- »), moves in `backticks` ----------
  function inline(parent, text) {
    text.split(/(`[^`]+`)/).forEach((part) => {
      if (!part) return;
      if (part.startsWith('`')) {
        const code = document.createElement('code');
        // A long algorithm (a Square-1's parity) may break between its moves, never inside one.
        code.className = part.length > 34 ? 'mv long' : 'mv';
        code.textContent = part.slice(1, -1);
        parent.append(code);
      } else parent.append(part);
    });
  }
  function rich(text) {
    const out = [];
    for (const block of text.split(/\n\s*\n/)) {
      const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
      if (!lines.length) continue;
      if (lines.every((l) => l.startsWith('- '))) {
        const ul = document.createElement('ul');
        for (const l of lines) { const li = document.createElement('li'); inline(li, l.slice(2)); ul.append(li); }
        out.push(ul);
      } else {
        const p = document.createElement('p');
        inline(p, lines.join(' '));
        out.push(p);
      }
    }
    return out;
  }

  // ---------- the puzzle on the stage ----------
  // The solved puzzle, put on the one shown (a new one only when the puzzle changes, so the camera stays),
  // and the moves to play: the setup that builds the case, then its algorithm.
  function setUp() {
    stop();
    return serial(build);
  }
  function build() {
    const s = step(), c = theCase();
    const { start, setup } = demoOf(name, s, c);
    if (!shown || shown.constructor !== start.constructor || shown.kind !== start.kind || shown.n !== start.n || shown.name !== start.name) {
      shown = start;
      host.show(shown);
    } else if (shown.twisty) shown.setState(start.cubies.map((p) => p.r));
    else shown.cubies.forEach((p, i) => { p.m = start.cubies[i].m.slice(); });
    const focus = FOCUS[c.focus || s.focus || 'all'];
    host.view.focus = (cubie) => focus(cubie, shown.n);
    host.view.sync();
    moves = [...setup.map((move) => ({ move, group: 'prep', prep: true })), ...expand(c.alg)];
    prep = setup.length;
    done = 0;
    renderAlg();
    status();
  }
  function stop() {
    playing = false;
    run++;
    clearTimeout(autoplay);
    $('l-play').textContent = t('▶ Oynat');
  }
  // One move made, shown turning (a setup move a little faster).
  const speedOf = (i) => pace() * (i < prep ? 0.55 : 0.75);
  function one(ms = speedOf(done)) {
    return serial(async () => {
      if (done >= moves.length || !learn.on) return;
      markNow(done);
      await host.view.dragDone;
      if (!learn.on) return;
      await host.view.animate(parseOn(shown, moves[done].move), ms);
      done++;
      renderAlg();
      status();
    });
  }
  // The last move made taken back, shown turning the other way.
  function back(ms = speedOf(done - 1)) {
    return serial(async () => {
      if (done <= 0 || !learn.on) return;
      markNow(done - 1);
      await host.view.dragDone;
      if (!learn.on) return;
      await host.view.animate(parseOn(shown, inverse(moves[done - 1].move, name)[0]), ms);
      done--;
      renderAlg();
      status();
      markNow(-1);
    });
  }
  async function play() {
    if (done >= moves.length) await setUp();
    playing = true;
    $('l-play').textContent = t('⏸ Duraklat');
    const token = run;
    while (playing && token === run && done < moves.length && learn.on) {
      await one();
      if (token !== run) return;
      // A longer rest once the case is built, before its algorithm.
      const gap = prep && done === prep ? Math.max(900, pace() * 2) : Math.max(60, pace() * (done < prep ? 0.2 : 0.35));
      await new Promise((r) => setTimeout(r, gap));
    }
    if (token === run) stop();
  }
  learn.togglePlay = () => (playing ? stop() : play());

  // ---------- what is shown ----------
  function renderAlg() {
    const box = $('l-alg');
    const groups = new Map();
    moves.forEach((m, i) => {
      if (!groups.has(m.group)) groups.set(m.group, { rep: m.rep, of: m.of, items: [] });
      groups.get(m.group).items.push(i);
    });
    const parts = [];
    for (const [key, g] of groups) {
      const span = document.createElement('span');
      span.className = 'grp';
      if (key === 'prep') {
        span.classList.add('prep');
        const n = document.createElement('small');
        n.textContent = t('Hazırlık') + ':';
        n.title = t('Çözülmüş bulmacadan bu durumu kuran hamleler');
        span.append(n);
      } else if (g.of > 1) {
        const n = document.createElement('small');
        n.textContent = g.rep + '/' + g.of;
        n.title = t('{n}. tekrar ({of} kez)', { n: g.rep, of: g.of });
        span.append(n);
      }
      for (const i of g.items) {
        const b = document.createElement('span');
        b.className = 'mv' + (i < done ? ' done' : '');
        b.dataset.i = i;
        b.textContent = moves[i].move;
        span.append(b);
      }
      parts.push(span);
    }
    box.replaceChildren(...parts);
    $('l-one').disabled = done >= moves.length;
    $('l-back').disabled = done <= 0;
  }
  function markNow(i) {
    for (const el of $('l-alg').querySelectorAll('.mv')) el.classList.toggle('now', Number(el.dataset.i) === i);
    // The move being made kept in sight inside the algorithm's own box only (scrollIntoView would also
    // scroll the lesson's words on a phone, where the algorithm sits in a bar stuck under them).
    const box = $('l-alg'), now = box.querySelector('.now');
    if (!now) return;
    const b = box.getBoundingClientRect(), r = now.getBoundingClientRect();
    if (r.left < b.left) box.scrollLeft -= b.left - r.left + 8;
    else if (r.right > b.right) box.scrollLeft += r.right - b.right + 8;
    if (r.top < b.top) box.scrollTop -= b.top - r.top + 4;
    else if (r.bottom > b.bottom) box.scrollTop += r.bottom - b.bottom + 4;
  }
  function status() {
    const s = step();
    let text;
    if (!moves.length) text = '';
    else if (done === 0 && prep) text = t('Bulmaca çözülmüş: önce hazırlık hamleleri durumu kurar, sonra algoritma gelir. ▶ Oynat ya da «Bir hamle» ile izle.');
    else if (done === 0) text = t('Başlangıç: ▶ Oynat ya da «Bir hamle» ile izle.');
    else if (done < prep) text = t('Hazırlık {n} / {total}: {move}', { n: done, total: prep, move: moves[done - 1].move });
    else if (done === prep) text = t('Durum kuruldu. Şimdi algoritma: ▶ Oynat ya da «Bir hamle».');
    else if (done < moves.length) text = t('{n} / {total}. hamle: {move}', { n: done - prep, total: moves.length - prep, move: moves[done - 1].move });
    else if (s.goal && GOALS[s.goal] && s.goal !== 'centresStay') text = GOALS[s.goal](shown) ? t('Bitti: bu adımın hedefine ulaşıldı ✓') : t('Bitti.');
    else text = t('Bitti.');
    $('l-state').textContent = text;
    $('l-state').classList.toggle('ok', done === moves.length && /✓/.test(text));
  }
  function renderCases() {
    const s = step();
    const list = s.cases.map((c, j) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', String(j === caseAt));
      b.textContent = s.notation ? c.alg : say(c.id);
      if (s.notation) b.classList.add('mv');
      b.addEventListener('click', () => { caseAt = j; renderCases(); setUp(); autoPlay(); });
      return b;
    });
    $('l-cases').replaceChildren(...list);
    $('l-cases').hidden = list.length < 2;
    const c = theCase();
    const text = s.notation ? say(c.id) : s.goal && !SHOWS_ONLY.includes(s.goal) ? say(c.id + '.text') : '';
    $('l-case-text').replaceChildren(...(text ? rich(text) : []));
    $('l-case-text').hidden = !text;
  }
  function render() {
    const s = step();
    $('l-puzzle').textContent = host.puzzleName();
    $('l-method').textContent = say(lesson.method);
    $('l-count').textContent = t('Adım {n} / {total}', { n: at + 1, total: steps().length });
    $('l-title').textContent = say(s.id + '.title');
    $('l-text').replaceChildren(...rich(say(s.id + '.text')));
    $('l-text').scrollTop = 0;
    $('l-body').scrollTop = 0; // narrow windows scroll the words and the cases in one box
    $('l-prev').disabled = at === 0;
    $('l-next').disabled = at === steps().length - 1;
    $('l-dots').replaceChildren(...steps().map((x, i) => {
      const d = document.createElement('button');
      d.type = 'button';
      d.className = 'dot' + (i === at ? ' now' : i < at ? ' done' : '');
      d.title = (i + 1) + '. ' + say(x.id + '.title');
      d.setAttribute('aria-label', d.title);
      if (i === at) d.setAttribute('aria-current', 'step');
      d.addEventListener('click', () => go(i));
      return d;
    }));
    renderCases();
  }
  function autoPlay() {
    clearTimeout(autoplay);
    if (learn.noAutoplay) return;
    autoplay = setTimeout(() => { if (learn.on && !playing && done === 0) play(); }, 900);
  }
  function go(i) {
    if (!lesson) return;
    at = Math.max(0, Math.min(steps().length - 1, i));
    caseAt = 0;
    saveAt();
    render();
    setUp();
    autoPlay();
    $('l-said').textContent = t('Adım {n} / {total}', { n: at + 1, total: steps().length }) + ': ' + say(step().id + '.title');
  }
  learn.next = () => go(at + 1);
  learn.prev = () => go(at - 1);

  // The puzzle chosen has a lesson, or a note that it has none yet.
  function begin() {
    name = host.puzzle();
    lesson = LESSONS[name] || null;
    $('learn').classList.toggle('none', !lesson);
    $('l-none').hidden = !!lesson;
    if (!lesson) {
      stop();
      $('l-puzzle').textContent = host.puzzleName();
      $('l-none').textContent = t('{puzzle} için eğitim henüz hazır değil. 2x2–15x15 küplerin ve 3x3 biçimli bulmacaların eğitimi hazır.', { puzzle: host.puzzleName() });
      host.view.focus = null;
      shown = null;
      host.show(null);
      return;
    }
    shown = null;
    at = Math.max(0, Math.min(steps().length - 1, Number(load()[name]) || 0));
    caseAt = 0;
    render();
    setUp();
    autoPlay();
  }

  // ---------- buttons and keys ----------
  $('l-prev').addEventListener('click', () => learn.prev());
  $('l-next').addEventListener('click', () => learn.next());
  $('l-play').addEventListener('click', () => learn.togglePlay());
  $('l-one').addEventListener('click', () => { stop(); one(); });
  $('l-back').addEventListener('click', () => { stop(); back(); });
  $('l-again').addEventListener('click', () => { setUp().then(play); });
  $('l-close').addEventListener('click', () => learn.close());
  window.addEventListener('keydown', (e) => {
    if (!learn.on || !lesson || typing(e.target) || e.ctrlKey || e.altKey || e.metaKey) return;
    if (document.querySelector('dialog[open]')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); learn.next(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); learn.prev(); }
    else if (e.key === ' ' && !e.target.closest?.('button')) { e.preventDefault(); learn.togglePlay(); }
    else return;
    e.stopImmediatePropagation();
  }, true);

  // ---------- open and close ----------
  learn.open = () => {
    if (learn.on) return;
    learn.on = true;
    document.documentElement.dataset.mode = 'learn';
    $('learn').hidden = false;
    $('learn-pick').setAttribute('aria-pressed', 'true');
    host.changed(true);
    begin();
  };
  learn.close = () => {
    if (!learn.on) return;
    stop();
    learn.on = false;
    delete document.documentElement.dataset.mode;
    $('learn').hidden = true;
    $('learn-pick').setAttribute('aria-pressed', 'false');
    host.view.focus = null;
    shown = null;
    host.show(null);
    host.changed(false);
  };
  learn.toggle = () => (learn.on ? learn.close() : learn.open());
  learn.puzzleChanged = () => { if (learn.on) begin(); };
  learn.relabel = () => { if (learn.on && lesson) { render(); renderAlg(); status(); } else if (learn.on) begin(); };
  // For the self-test and its pictures: done and moves count the algorithm's moves, prepDone and prep the setup's.
  learn.state = () => ({
    puzzle: name, step: at, steps: steps().length, case: caseAt, cases: lesson ? step().cases.length : 0,
    done: Math.max(0, done - prep), moves: moves.length - prep, prepDone: Math.min(done, prep), prep, playing, shown,
    goalName: lesson ? step().goal : null, goal: !!(lesson && shown && step().goal && GOALS[step().goal] && GOALS[step().goal](shown)),
  });
  // Every text of every lesson asked for once in the language chosen (the self-test's untranslated check).
  learn.checkWords = () => { for (const l of Object.values(LESSONS)) for (const key of textKeys(l)) say(key); };
  // A case with its setup made and then made moves of its algorithm.
  learn.pose = async (i, c = 0, made = 0) => {
    if (!lesson) return;
    go(i);
    clearTimeout(autoplay);
    caseAt = c;
    renderCases();
    await setUp();
    while (done < prep) await one(0);
    for (let k = 0; k < made && done < moves.length; k++) await one(0);
    if (done < moves.length) markNow(done);
  };
  learn.play = play;
  learn.back = back;
  return learn;
}
