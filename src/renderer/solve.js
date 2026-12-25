// Solving: the ways that fit the puzzle on screen, the answer, and the player that steps through it.
import { Cube, DEFAULT_COLORS } from '../core/cube.js';
import { PATTERNS } from '../core/patterns.js';
import { Twisty } from '../core/twisty.js';
import { undoMoves } from '../core/rewind.js';
import { shortPayload } from '../core/short.js';
import { reachable } from '../core/reach.js';
import { middles } from '../core/marks.js';
import { inverse } from '../core/lessons/index.js';
import { t, maybe } from './i18n.js';
import { rcs, $, PUZZLE_LABEL, twisted, COLOR_NAME, FACE_FROM, FACE_ACC, view, puzzle, cube, set, solution, playing, queue, timer, learn } from './state.js';
import { remember, pace, turn, hurry, SEEN } from './moves.js';
import { note } from './chat.js';
import { guessWarning } from './guess.js';
import { edgeFlips } from '../core/edge-flip.js';
import { drawNet } from './stage.js';
import { startNow, linkOf, shareSolution, forgetShared } from './share.js';

// ---------- solving ----------

const MIDDLE = {
  M: 'Sağ ile sol arasındaki orta katmanı, sol yüze bakarak {how}',
  E: 'Üst ile alt arasındaki orta katmanı, alt yüze bakarak {how}',
  S: 'Ön ile arka arasındaki orta katmanı, ön yüze bakarak {how}',
};
const WHOLE_FROM = { x: 'R', y: 'U', z: 'F' }; // the whole cube in hand turns as this face does
export function describe(move) {
  if (cube.twisty) return cube.describe(move, t);
  const m = /^(\d*)([URFDLBMESxyz])(w?)(2'|'2|2|')?$/.exec(move);
  if (!m) return move;
  const how = m[4] && m[4].includes('2') ? t('yarım tur çevir (180°)')
    : t(m[4] ? 'saat yönünün tersine çevir ({d}°)' : 'saat yönünde çevir ({d}°)', { d: 90 });
  if (WHOLE_FROM[m[2]]) return t('{from} bakarak küpün tamamını {how}', { from: t(FACE_FROM[WHOLE_FROM[m[2]]]), how });
  if (m[3]) return t('{from} ilk {n} katmanı birlikte, o yüze bakarak {how}', { from: t(FACE_FROM[m[2]]), n: m[1] || 2, how });
  if (MIDDLE[m[2]]) return t(MIDDLE[m[2]], { how });
  if (m[1] && m[1] !== '1') return t('{from} {n}. katmanı, o yüze bakarak {how}', { from: t(FACE_FROM[m[2]]), n: m[1], how });
  return t('{what} {how}', { what: t(FACE_ACC[m[2]]), how });
}

// The ways of solving that fit the cube on screen. keep: the way chosen stays the chosen one.
export function buildMethods(keep) {
  // On a 3x3 the way a person learns comes first, so it is the one chosen: the shortest way is a
  // computer's answer that nobody can do again by heart.
  const short = ['short', cube.n > 3 || (cube.twisty && cube.def.big) ? 'Parça parça çöz' : 'En kısa yol'];
  const options = cube.n === 3
    ? [['layers', 'Katman katman (başlangıç yöntemi)'], short, ['cross', 'Yalnızca alt artı'],
      ['first', 'Yalnızca alt katman'], ['f2l', 'Yalnızca ilk iki katman']]
    : [short];
  const patterns = Object.entries(PATTERNS)
    .filter(([key, p]) => p.sizes(cube.n) && (cube.kind === 'nxn' || (cube.kind === 'void' && key === 'checker')));
  const chosen = $('method').value;
  $('method').replaceChildren(...options.map(([value, text]) => new Option(t(text), value)),
    ...patterns.map(([key, p]) => new Option(t('Desen: {name}', { name: t(p.label) }), 'pattern:' + key)));
  if (keep) $('method').value = chosen;
}

export function holdText() {
  const by = middles(cube);
  return by ? t('Küpü böyle tut — üstte {up}, önde {front} merkez', { up: t(COLOR_NAME[by.up]), front: t(COLOR_NAME[by.front]) }) : t('Küpü ekrandaki gibi tut');
}

// Where every piece stands and what colours it carries, as one text.
export const stateKey = (c = cube) => c.cubies.map((c) => c.m.join() + c.stickers.map((st) => st.color).join('')).join('|');

// ---------- the way back ----------
// The moves made on the puzzle on screen since it was last solved (keys, pulls, scramble, steps of
// an answer). Anything else that changes it (paint, photos, undo, reset) breaks the line, seen by its
// state no longer being the one the last move left. A few turns from solved are then solved by
// undoing them, where a solver would give a big cube hundreds of moves.
let trail = null; // { cube, moves, key, extra: whether one of them was an extra turn }
// What is known of a puzzle that came from a link, as it stands: { cube, key, fits: true, false, or null
// while nobody has looked }. Turns change nothing about it; it is lost with the line, as above.
let given = null;
export const cameWith = (c, fits) => { given = { cube: c, key: stateKey(c), fits }; };
// An extra turn (a quarter turn of a narrow face on a 3x5x5) leads where the others do not: what is known of a
// puzzle from a link is no longer true, and a trail with one does not tell that the others can solve it.
const extra = (move) => !!(cube.def && cube.def.extra) && cube.extraMoves().includes(move.text);
let hurried = false; // in a run of moves made at once the state is read at its two ends only
for (const Kind of [Cube, Twisty]) {
  const own = Kind.prototype.applyParsed;
  Kind.prototype.applyParsed = function applyParsed(move) {
    if (this !== cube) return own.call(this, move);
    const bends = extra(move);
    if (bends) given = null;
    if (hurried) { if (trail) { trail.moves.push(move); trail.extra ||= bends; } return own.call(this, move); }
    const key = stateKey();
    if (!trail || trail.cube !== this || trail.key !== key) trail = this.isSolved() ? { cube: this, moves: [], key, extra: false } : null;
    if (given && (given.cube !== this || given.key !== key)) given = null;
    const out = own.call(this, move);
    if (trail) {
      trail.moves.push(move);
      trail.extra ||= bends;
      trail.key = stateKey();
      if (trail.moves.length > 3000) trail = null;
    }
    if (given) given.key = stateKey();
    return out;
  };
}
// Makes a run of moves on the puzzle on screen at once, nothing drawn. A move it cannot make is left out.
export function applyRun(moves) {
  try {
    for (const move of moves) {
      if (cube.allowed && !cube.allowed(move)) continue;
      cube.applyParsed(move);
      hurried = true;
    }
  } finally {
    hurried = false;
    if (trail && trail.cube === cube) { if (trail.moves.length > 3000) trail = null; else trail.key = stateKey(); }
    if (given && given.cube === cube) given.key = stateKey();
  }
}
// The puzzle on screen got here from solved by the moves of the trail.
const cameByTurns = () => !!trail && trail.cube === cube && trail.key === stateKey();
const asGiven = () => (given && given.cube === cube && given.key === stateKey() ? given : null);
// Whether turns can solve the puzzle on screen: true, false, or null when that is not known.
export function fits() {
  if (cameByTurns() && !trail.extra) return true; // no need to work it out
  const from = asGiven();
  return from ? from.fits : reachable(cube);
}
const wayBack = () => {
  if (!cameByTurns()) return null;
  try { return undoMoves(cube, trail.moves); } catch { return null; }
};

// choice: a value of the #method list ('short', 'layers', 'cross', 'first', 'f2l', 'pattern:<name>');
// without one the list's own choice is taken.
// One press at a time, but only for the puzzle as it stands: any change to it (closeSolution) lets the
// button go. A way asked for by name (from the chat) is taken at any time. Only the answer asked for
// last is shown; the solver is told to let go of the others (solver/lane.js).
let busy = null, asks = 0;
export function nameSolve() {
  $('solve').disabled = !!busy;
  $('solve').textContent = t(busy ? 'Çözülüyor…' : 'Çöz');
}
function freeSolve() { busy = null; nameSolve(); }
const letGo = () => { if (busy.begun && rcs.stopSolve) rcs.stopSolve(); };
// sent: the puzzle came from a link without its moves (share.js): { code: the link's text, count: how many
// moves the sender had, same(moves): whether these are the sender's, still(): whether the puzzle on
// screen is as it came }.
export async function solve(choice, sent) {
  if (busy && typeof choice !== 'string') return false;
  if (busy) letGo();
  const mine = busy = { run: ++asks, begun: false };
  nameSolve();
  try {
    // The button is drawn so before the work starts (a hidden window draws nothing: the timer ends the wait).
    await new Promise((r) => { requestAnimationFrame(() => setTimeout(r)); setTimeout(r, 60); });
    return await findAnswer(choice, mine, sent);
  } finally {
    if (busy === mine) freeSolve();
  }
}
// The middle edges that stand flipped on the puzzle on screen, with the moves for them, or null when that is
// not what keeps turns from solving it.
export const flipsNow = () => (cube.twisty ? edgeFlips(puzzle, cube.state) : null);
// The moves that bring the puzzle on screen, taken out of shape by hand, back to where the usual turns solve it:
// { state: as it stands after them, turns, home: how many undo what was made, flipped, count: how many more turn
// so many middle edges over }, or null when it is not known how it got here.
function leadHome() {
  for (const { state, moves } of (cube.def && cube.def.extra ? cube.cameFrom() : [])) {
    const turns = undoMoves(cube, moves.map((m) => cube.parse(m)));
    const fine = reachable(new Twisty(puzzle).setState(state)) !== false, flips = fine ? null : edgeFlips(puzzle, state);
    if (fine) return { state, turns, home: turns.length, flipped: 0, count: 0 };
    if (flips) return { state: flips.state, turns: [...turns, ...flips.turns], home: turns.length, flipped: flips.turns.length, count: flips.count };
  }
  return null;
}
const leadNow = () => {
  const flips = flipsNow();
  return flips ? { state: flips.state, turns: flips.turns, home: 0, flipped: flips.turns.length, count: flips.count } : leadHome();
};
function cannotBe() {
  note(t('Bu dizilim gerçek bir küpte oluşamaz: en az bir kare yanlış. Alttaki renklerden birini seçip yanlış karelere tıklayarak düzelt ya da daha net fotoğraf gönder.'));
}
// lead: what leadNow() gave, once the turns that keep a puzzle in shape are known not to solve it: the answer
// starts with those moves.
async function findAnswer(choice, mine, sent, lead = null) {
  // The turns still running are made first, and those asked for meanwhile.
  for (let last = null; last !== queue;) { last = queue; await last; await view.dragDone; }
  if (mine.run !== asks) return false;
  if (sent && !sent.still()) { note(t('Çözüm hesaplanırken küp değişti. Yeniden «Çöz»e bas.')); return false; }
  closeSolution();
  mine.begun = true; // a change from here on makes another puzzle of it
  const picked = typeof choice === 'string' ? choice : $('method').value;
  if (![...$('method').options].some((o) => o.value === picked)) {
    note(t('Bu çözüm yolu {name} küpünde yok. Çöz düğmesinin yanındaki listede olanlar geçerli.', { name: maybe(PUZZLE_LABEL[puzzle] || puzzle) }));
    return false;
  }
  $('method').value = picked;
  const pattern = picked.startsWith('pattern:') ? picked.slice(8) : '';
  const method = pattern ? 'short' : picked;
  // A cube that only shows faces cut from photos is not one that was read: there is nothing to solve yet.
  if (cube.pasted) { note(t('Küpte şimdilik fotoğraflardan kesilen yüzler duruyor ({n}/6); çözüm bulunamaz. Altı yüz de eklenip okununca küp gerçek dizilimiyle kurulur ve çözülebilir.', { n: cube.pasted })); return false; }
  if (cube.isSolved() && !pattern) { note([t('Küp zaten çözülmüş.'), guessWarning()].filter(Boolean).join(' ')); return false; }
  // A puzzle no turns can reach is told so at once, not after a long search (core/reach.js).
  if (!lead && !pattern && (cube.bent || fits() === false)) {
    lead = leadNow();
    if (!lead && cube.bent) { note(t('Bulmacanın biçimi bozuk ve buraya hangi hamlelerle geldiği bilinmiyor: önce biçimine getir ya da «Sıfırla»ya bas.')); return false; }
    if (!lead) { cannotBe(); return false; }
  }
  // What the solver is asked: the puzzle on screen, or as it stands after those moves.
  const goal = lead ? new Twisty(puzzle).setState(lead.state) : cube, bare = !!lead && goal.isSolved(), first = lead ? lead.turns.length : 0;
  // A big cube is solved by following its pieces. One that was painted or built from photos has
  // only its colours to go by: the solver tells the pieces from them.
  const painted = cube.kind === 'nxn' && cube.n > 3 && cube.cubies.some((c) => c.stickers.some((st) => st.color !== DEFAULT_COLORS[st.face]));
  const asked = cube, before = stateKey();
  // One from a link that nobody has looked at yet: the solver looks before it solves.
  const from = asGiven(), check = !lead && !!cube.twisty && !!from && from.fits === null;
  // The shortest answer asked for, and the moves made since solved are known: undoing them is the
  // answer on a big cube, and on a small one or a twisty puzzle when it is shorter than the solver's.
  const back = method === 'short' && !pattern ? wayBack() : null;
  // A clock is solved here, at once: its answer is a few equations in hours (core/clock.js).
  const ask = () => cube.clock ? Promise.resolve(cube.solve()) : bare ? Promise.resolve({ ok: true, moves: [] }) : rcs.solve(cube.twisty ? { twisty: cube.kind, state: goal.state, check } : {
    n: cube.n,
    colors: cube.n <= 3 ? cube.facelets(cube.kind === 'nxn' ? 'color' : 'face') : painted ? cube.facelets() : undefined,
    cubies: (cube.n > 3 && !painted) || twisted() ? cube.cubies.map((c) => c.m) : undefined,
    method, pattern, twists: twisted(),
  });
  // The same for a big twisty puzzle a short mix away: its solver can take a minute to give more moves.
  const known = back && back.length && (cube.twisty ? cube.def.big && back.length <= 60 : cube.n > 3);
  const asking = known ? null : ask();
  // Moves not known (photos, paint) or many: a short search of about a second, in a process of its
  // own while the solver works. A light mix then comes back in as few turns, where the big solvers
  // give hundreds.
  const looking = method === 'short' && !pattern && (!back || back.length > 3) && rcs.short && !cube.clock && !bare
    ? rcs.short({ ...shortPayload(goal), options: { ms: 1000 } }) : null;
  let r = asking ? await asking : null;
  const stopped = !!r && r.error === 'stopped'; // the puzzle was touched meanwhile, though it may stand as before
  const found = looking ? await looking : null;
  const near = found && found.moves;
  const rewound = !!(back && back.length && (!r || !r.ok || back.length < first + r.moves.length) && !(near && first + near.length < back.length));
  if (rewound) lead = null;
  if (rewound) r = { ok: true, moves: back, stages: [] };
  const searched = !rewound && !!(near && near.length && (!r || !r.ok || near.length < r.moves.length));
  if (searched) r = { ok: true, moves: near, stages: [] };
  // The answer is for the cube as it stood when asked; a turn made while waiting makes it wrong.
  await queue;
  await view.dragDone;
  if (mine.run !== asks) return false; // asked again since: that answer is the one to show
  if (stopped || cube !== asked || stateKey() !== before) {
    note(t('Çözüm hesaplanırken küp değişti. Yeniden «Çöz»e bas.'));
    return false;
  }
  if (check && (r.ok || r.error === 'unreachable')) { from.fits = r.ok; drawNet(); }
  if (!r.ok) {
    const turned = r.error === 'unreachable' && !lead && !pattern ? leadNow() : null;
    if (turned) { mine.begun = false; return findAnswer(choice, mine, sent, turned); }
    if (r.error === 'unreachable') cannotBe();
    else note(t('Çözücü hata verdi: {error}', { error: r.error }));
    return false;
  }
  if (lead) {
    const rest = r.stages && r.stages.length ? r.stages : r.moves.length ? [{ label: 'Kısa yol', count: r.moves.length }] : [];
    r = { ok: true, moves: [...lead.turns, ...r.moves], stages: [{ label: 'Şekil', count: lead.home }, { label: 'Eşlik', count: lead.flipped }, ...rest].filter((st) => st.count) };
  }
  if (!r.moves.length) { note(t('Bu hedef zaten tamam; yapılacak hamle yok.')); return false; }
  // Opening a link has kept the puzzle worked on before it: that one stays one press of «Geri al» away.
  if (!sent) remember();
  const made = showSolution({ moves: r.moves, stages: r.stages || [], shared: sent && sent.code });
  const stages = solution.stages.length > 1
    ? '\n' + t('Aşamalar: {list}', { list: solution.stages.map((st) => stageName(st.label) + ' ' + st.count).join(' · ') }) : '';
  // An answer alone teaches nothing: the lesson of this puzzle is one press away from it.
  const teachable = !pattern && learn.has();
  const said = note([t('Hazır: {n} hamle.', { n: r.moves.length }), guessWarning()].filter(Boolean).join(' ') + stages
    + (sent ? '\n' + (sent.same(r.moves) ? t('Hamleler, bağlantıyı gönderenin çözümüyle aynı.')
      : t('Hamleler, bağlantıyı gönderenin çözümünden farklı (onunki {n} hamle): bu çözüm burada yeniden hesaplandı.', { n: sent.count })) : '')
    + (rewound ? '\n' + t('Bunlar çözülmüş hâlinden beri yapılan hamlelerin tersi: en kısa yol onları geri almak.') : '')
    + (lead && lead.home ? '\n' + t('Bulmacanın biçimi bozuk: ilk {n} hamle, onu bozan hamleleri geri alarak biçimine getirir.', { n: lead.home }) : '')
    + (lead && lead.home && lead.count ? '\n' + t('Sonraki {m} hamle, ters duran {n} orta kenarı düzeltir; biçim bu sırada yeniden bozulup geri gelir.', { m: lead.flipped, n: lead.count }) : '')
    + (lead && !lead.home ? '\n' + t('Ters duran orta kenar: {n}. İlk {m} hamle, dar yüzleri çeyrek (90°) döndürerek onları düzeltir; bulmacanın biçimi bu sırada bozulur, sonunda geri gelir. Kenarlar elindekinde ters değilse bir kare yanlış okunmuştur.', { n: lead.count, m: lead.flipped }) : '')
    + (searched ? '\n' + t(found.shortest && !lead ? 'Kısa bir aramayla bulundu: bundan az hamleli yol yok.' : 'Kısa bir aramayla bulundu.') : '') + (r.moves.length <= 80 ? '\n' + r.moves.join(' ') : '') + '\n\n'
    + t('{hold}, sonra soldaki ▶ ile adım adım ilerle. Her hamlede yüze karşıdan baktığını düşün: saat yönü ona göre.', { hold: holdText() })
    + (teachable ? '\n\n' + t('Çözmeyi öğrenmek ister misin? Eğitim bu bulmacayı adım adım anlatır.') : ''));
  if (teachable) {
    const teach = document.createElement('button');
    teach.type = 'button';
    teach.className = 'teach';
    teach.textContent = t('Eğitimi aç');
    // Where the lesson can solve a cube step by step, it takes the solver's own cube as it is.
    teach.addEventListener('click', async () => {
      if (learn.on) return;
      stopPlay(); await queue; await view.dragDone;
      timer.close();
      learn.open('mine');
    });
    said.appendChild(teach);
  }
  // Its own solution's link, also once another one is on the page.
  const share = document.createElement('button');
  share.type = 'button';
  share.className = 'share';
  share.textContent = t('Çözümü paylaş');
  share.addEventListener('click', () => shareSolution(made, share));
  said.appendChild(share);
  $('messages').scrollTop = $('messages').scrollHeight; // the buttons came after the message was scrolled to
  return true;
}
// Puts a way on the page for the puzzle on screen, before its first move. shared: the text of the link
// it came with (share.js).
export function showSolution({ moves, stages, shared }) {
  for (const old of document.querySelectorAll('#solution .share-out')) old.remove();
  const made = { moves, stages, at: 0, shared, start: startNow() };
  set.solution(made);
  linkOf(made);
  view.resetCamera();
  $('hold').textContent = holdText();
  $('hold').hidden = false;
  $('solution').hidden = false;
  renderSolution();
  return made;
}

// Name of the stage a step belongs to (steps count from 1).
function stageOf(step) {
  let end = 0;
  for (const st of (solution && solution.stages) || []) { end += st.count; if (step <= end) return stageName(st.label); }
  return '';
}
// The solver names its stages in Turkish; a pattern's stage carries the pattern's name.
const stageName = (label) => (label.startsWith('Desen: ') ? t('Desen: {name}', { name: t(label.slice(7)) }) : t(label));

export function closeSolution() {
  if (busy && busy.begun) { letGo(); freeSolve(); }
  set.playing(false);
  forgetShared(solution);
  set.solution(null);
  for (const old of document.querySelectorAll('#solution .share-out')) old.remove();
  $('solution').hidden = true;
  $('hold').hidden = true;
  $('chips').replaceChildren();
}

export function renderSolution() {
  if (!solution) return;
  const { moves, at } = solution;
  const chips = $('chips');
  if (chips.children.length !== moves.length) {
    chips.replaceChildren(...moves.map((m, i) => {
      const b = document.createElement('button');
      b.textContent = m;
      b.title = (i + 1) + '. ' + describe(m) + (stageOf(i + 1) ? ' — ' + stageOf(i + 1) : '');
      b.addEventListener('click', () => jumpTo(i + 1));
      return b;
    }));
  }
  [...chips.children].forEach((b, i) => {
    b.classList.toggle('done', i < at - 1);
    b.classList.toggle('now', i === at - 1);
  });
  const done = at === moves.length;
  const stage = solution.stages.length > 1 ? stageOf(Math.max(1, at)) : '';
  $('step-count').textContent = at + ' / ' + moves.length + (stage ? ' · ' + stage : '');
  $('step-move').textContent = at === 0 ? '' : moves[at - 1];
  $('step-text').textContent = at === 0
    ? t('Başlamak için ▶ (sonraki adım) ya da Oynat')
    : done ? t('{step} — tamam ✔', { step: describe(moves[at - 1]) }) : describe(moves[at - 1]);
  $('play').textContent = t(playing ? '⏸ Duraklat' : '▶ Oynat');
  $('prev').disabled = $('first').disabled = at === 0;
  $('next').disabled = $('last').disabled = done;
  const now = chips.children[Math.max(0, at - 1)];
  if (now) now.scrollIntoView({ block: 'nearest' });
}

export function stepForward(ms) {
  if (!solution || solution.at >= solution.moves.length) return queue;
  const m = solution.moves[solution.at++];
  renderSolution();
  return turn(m, ms);
}
export function stepBack(ms) {
  if (!solution || solution.at === 0) return queue;
  const m = solution.moves[--solution.at];
  renderSolution();
  // As this puzzle writes it: a Megaminx's U2 is undone by U2', a Square-1's «/» by itself.
  return turn(inverse(m, cube.kind)[0], ms);
}
export function jumpTo(at) {
  stopPlay();
  if (!solution) return queue;
  const { moves, at: from } = solution;
  const way = at >= from ? moves.slice(from, at) : moves.slice(at, from).reverse().map((m) => inverse(m, cube.kind)[0]);
  solution.at = at;
  renderSolution();
  // Of a long way only the end is watched: a thousand steps would take minutes.
  hurry(way.slice(0, -SEEN));
  for (const m of way.slice(-SEEN)) turn(m, 90);
  return queue;
}
let playRun = 0; // a run ends when something else starts or stops one
// Ends a run, also one still on its way back to the start.
export function stopPlay() {
  const was = playing;
  playRun++;
  set.playing(false);
  if (was) renderSolution();
}
export async function togglePlay() {
  if (!solution) return;
  if (playing) { stopPlay(); return; }
  const mine = solution, back = mine.at === mine.moves.length ? jumpTo(0) : null;
  const run = ++playRun;
  if (back) await back;
  if (run !== playRun || solution !== mine) return;
  set.playing(true);
  renderSolution();
  while (playing && run === playRun && solution === mine && mine.at < mine.moves.length) {
    await stepForward(pace());
    await new Promise((r) => setTimeout(r, pace() * 0.45));
  }
  if (run === playRun && solution === mine) { set.playing(false); renderSolution(); }
}
