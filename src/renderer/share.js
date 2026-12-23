// A link for each solution: made, handed on, and opened. All of it is in the address after the #
// (core/share.js), which a browser never sends anywhere, so the link needs no server.
import { snapshot, encodeShare, decodeShare } from '../core/share.js';
import { demoPictures } from '../core/picture.js';
import { sudokuPictures } from '../core/sudoku.js';
import { t } from './i18n.js';
import { $, view, puzzle, cube, solution, queue, timer, learn } from './state.js';
import { setPuzzle, drawNet } from './stage.js';
import { showPalette } from './paint.js';
import { remember } from './moves.js';
import { showSolution, stopPlay } from './solve.js';
import { note } from './chat.js';
import { guessWarning } from './guess.js';
import { showColors, shownColors } from './view3d.js';

// Where a link leads: this page itself in a browser, the app's web page from the desktop app.
const base = () => (document.documentElement.classList.contains('web') ? location.origin + location.pathname : 'https://hero-999-dev.github.io/rubik-cube-solver/renderer/');
const MARK = '#s=';
const LONG = 2000; // letters in a link some messaging apps no longer send whole

// ---------- a link made ----------

// The puzzle on screen as a solution starts from it: how it stands, what it is drawn with.
export const startNow = () => ({
  puzzle, ...snapshot(cube), look: !cube.twisty && cube.kind === 'nxn' ? shownColors() : null, photo: !!cube.pictures?.photo,
});

// The link of a solution, made once. It is ready before the button is pressed: a browser lets a page
// write to the clipboard only right after a press.
export function linkOf(solution) {
  if (!solution.link) {
    solution.link = encodeShare({ ...solution.start, moves: solution.moves, stages: solution.stages }).then((text) => base() + MARK + text);
    solution.link.catch(() => {}); // told when the button is pressed
  }
  return solution.link;
}

// What came of the press, under the solution or in the message whose button it was; link: shown to be
// copied by hand.
function tell(button, text, link) {
  for (const old of document.querySelectorAll('.share-out')) old.remove();
  const box = document.createElement('div');
  box.className = 'share-out';
  box.setAttribute('role', 'status');
  const message = button.closest('.msg');
  (message || $('solution')).appendChild(box);
  box.appendChild(document.createElement('span')).textContent = text;
  if (link) {
    const field = document.createElement('input');
    field.readOnly = true;
    field.value = link;
    field.setAttribute('aria-label', t('Çözümün bağlantısı'));
    field.addEventListener('focus', () => field.select());
    box.appendChild(field);
    field.focus();
    field.select();
  } else setTimeout(() => box.remove(), 9000);
  if (message) box.scrollIntoView({ block: 'nearest' });
}

// On a phone its own list of apps to share with, elsewhere the clipboard; where neither works the link
// is shown, selected.
export async function shareSolution(solution, button) {
  let link;
  try { link = await linkOf(solution); } catch { tell(button, t('Bu çözüm bağlantıya sığmıyor.')); return; }
  const long = link.length > LONG ? ' ' + t('Bağlantı uzun ({n} karakter): bazı mesajlaşma uygulamaları kesebilir.', { n: link.length }) : '';
  if (navigator.share && matchMedia('(pointer: coarse)').matches) {
    try {
      await navigator.share({ title: 'Rubik Cube Solver', url: link });
      if (long) tell(button, long.trim());
      return;
    } catch (err) { if (err.name === 'AbortError') return; } // closed without choosing: nothing to say
  }
  try {
    await navigator.clipboard.writeText(link);
    tell(button, t('Bağlantı kopyalandı: açan, bu bulmacayı ve çözümünü görür.') + long);
  } catch { tell(button, t('Bağlantı kopyalanamadı; aşağıda seçili, elle kopyala.') + long, link); }
}

// ---------- a link opened ----------

// While a shared solution is on the page its text is kept with the page's place in the browser's
// history, not in the address: loading the page again opens it again, and a link copied from the
// address bar later is the app's own.
function keep(code) { try { history.replaceState(code ? { shared: code } : null, ''); } catch { /* then a page loaded again starts as usual */ } }
// The solution on screen is closed: a page loaded again starts as usual.
export function forgetShared(solution) {
  if (solution && solution.shared && history.state?.shared === solution.shared) keep(null);
}
// The text of the link the page was opened with, or null; taken out of the address at once.
export function linkInAddress() {
  if (!location.hash.startsWith(MARK)) return history.state?.shared ?? null;
  const code = location.hash.slice(MARK.length);
  try { history.replaceState({ shared: code }, '', location.pathname + location.search); } catch { /* it stays in the address */ }
  return code;
}

let opened = 0; // only the link opened last is shown
// first: the page has just been opened with it.
export async function openShared(code, first) {
  const mine = ++opened;
  // It is not opened: a shared solution still on screen is the one a page loaded again opens.
  const leave = () => keep(solution?.shared ?? null);
  let made;
  try { made = await decodeShare(code); } catch {
    if (mine !== opened) return false;
    if (history.state?.shared === code) leave();
    note(t('Bağlantı açılamadı: eksik, bozuk ya da daha yeni bir sürümden.'));
    return false;
  }
  const waits = () => {
    if (!$('photo-kind').disabled) return false;
    leave();
    note(t('Bağlantı şimdi açılamadı: süren iş bitince yeniden aç.'));
    return true;
  };
  if (mine !== opened || waits()) return false;
  stopPlay();
  for (let last = null; last !== queue;) { last = queue; await last; await view.dragDone; }
  if (mine !== opened || waits()) return false;
  timer.close();
  learn.close();
  // The puzzle worked on until now stays one press of «Geri al» away.
  if (!first || !cube.isSolved()) remember();
  if (made.puzzle === 'picture') made.cube.pictures = demoPictures();
  if (made.puzzle === 'sudoku') { made.cube.pictures = sudokuPictures(); made.cube.digits = true; }
  if (made.photo) made.cube.pictures.photo = true; // shared on, it says so again
  showColors(made.look);
  setPuzzle(made.puzzle, made.cube);
  view.recolor();
  showPalette();
  drawNet();
  showSolution({ moves: made.moves, stages: made.stages, shared: code });
  keep(code);
  note([t(made.solves ? 'Paylaşılan bir çözüm: {n} hamle. ▶ ile adım adım izle.'
    : made.solves === false ? 'Paylaşılan {n} hamle. ▶ ile adım adım izle. Sonunda küp tümüyle çözülmüş olmaz.'
      : 'Paylaşılan {n} hamle. ▶ ile adım adım izle. Küpü çözüp çözmedikleri denenmedi.', { n: made.moves.length }), guessWarning(),
    made.cube.labels && t(made.look ? 'Bu küpün renkleri alışılmış renklerden farklı: benzer renkler bir araya getirildi ve küp fotoğraflardaki renklerle gösteriliyor. Eldeki küple karşılaştır.'
      : 'Bu küpün renkleri alışılmış renklerden farklı: benzer renkler bir araya getirildi. Ekrandaki renkler fotoğraftakiler değil, yalnızca onların yerini tutuyor.'),
    made.photo && t('Fotoğraflar bağlantıyla gitmez: yüzlerde örnek resimler var, hamleler aynı.')].filter(Boolean).join(' '));
  return true;
}
