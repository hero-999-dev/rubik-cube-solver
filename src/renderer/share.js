// A link for each solution: made, handed on, and opened. All of it is in the address after the #
// (core/share.js), which a browser never sends anywhere, so the link needs no server.
import { snapshot, encodeShare, decodeShare, holdsMoves, hasLook } from '../core/share.js';
import { demoPictures } from '../core/picture.js';
import { sudokuPictures } from '../core/sudoku.js';
import { t } from './i18n.js';
import { $, view, puzzle, cube, solution, queue, timer, learn } from './state.js';
import { setPuzzle, drawNet } from './stage.js';
import { showPalette } from './paint.js';
import { remember } from './moves.js';
import { solve, showSolution, stopPlay, stateKey, cameWith } from './solve.js';
import { note } from './chat.js';
import { guessWarning } from './guess.js';
import { showColors, shownColors } from './view3d.js';

// Where a link leads: this page itself in a browser, the app's web page from the desktop app.
const base = () => (document.documentElement.classList.contains('web') ? location.origin + location.pathname : 'https://hero-999-dev.github.io/rubik-cube-solver/renderer/');
const MARK = '#s=';
const LONG = 2000; // a link of more letters is not sent whole by some messaging apps

// ---------- a link made ----------

// The puzzle on screen as a solution starts from it: how it stands, what it is drawn with.
export const startNow = () => ({
  puzzle, ...snapshot(cube), look: hasLook(puzzle) ? shownColors() : null, photo: !!cube.pictures?.photo,
});

// The link of a solution, made once. It is ready before the button is pressed: a browser lets a page
// write to the clipboard only right after a press.
export function linkOf(solution) {
  if (!solution.link) {
    const front = base() + MARK;
    solution.link = encodeShare({ ...solution.start, moves: solution.moves, stages: solution.stages, most: LONG - front.length }).then((text) => front + text);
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
  const whole = holdsMoves(link.slice(link.indexOf(MARK) + MARK.length));
  const more = [!whole && t('Hamleler bağlantıya sığmadı, içinde yok: çözüm, bağlantının açıldığı yerde yeniden hesaplanır. Hamleler farklı çıkabilir; büyük bulmacalarda bu bir dakikadan uzun sürebilir.'),
    link.length > LONG && t('Bağlantı uzun ({n} karakter): bazı mesajlaşma uygulamaları kesebilir.', { n: link.length })].filter(Boolean).join(' ');
  if (navigator.share && matchMedia('(pointer: coarse)').matches) {
    try {
      await navigator.share({ title: 'Rubik Cube Solver', url: link });
      if (more) tell(button, more);
      return;
    } catch (err) { if (err.name === 'AbortError') return; } // closed without choosing: nothing to say
  }
  try {
    await navigator.clipboard.writeText(link);
    tell(button, [t(whole ? 'Bağlantı kopyalandı: açan, bu bulmacayı ve çözümünü görür.' : 'Bağlantı kopyalandı: açan, bu bulmacayı görür.'), more].filter(Boolean).join(' '));
  } catch { tell(button, [t('Bağlantı kopyalanamadı; aşağıda seçili, elle kopyala.'), more].filter(Boolean).join(' '), link); }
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
let solving = null; // { code }: the link whose puzzle is being solved here, its moves not in it
// first: the page has just been opened with it. True once its solution is on the page.
export async function openShared(code, first) {
  const mine = ++opened;
  // It is not opened: a shared solution still on screen, or the one being worked out, is what a page
  // loaded again opens.
  const leave = () => keep(solution?.shared ?? solving?.code ?? null);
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
  if (made.fits || made.cube.twisty) cameWith(made.cube, made.fits);
  setPuzzle(made.puzzle, made.cube);
  view.recolor();
  showPalette();
  drawNet();
  // A box's letters stand for usual colours on other faces: nothing to tell.
  const labels = made.cube.labels && !made.cube.twisty && t(made.look ? 'Bu küpün renkleri alışılmış renklerden farklı: benzer renkler bir araya getirildi ve küp fotoğraflardaki renklerle gösteriliyor. Eldeki küple karşılaştır.'
    : 'Bu küpün renkleri alışılmış renklerden farklı: benzer renkler bir araya getirildi. Ekrandaki renkler fotoğraftakiler değil, yalnızca onların yerini tutuyor.');
  if (!made.moves) {
    // Solved here as if «Çöz» were pressed, so any change to the puzzle ends it the same way.
    keep(code);
    note([t('Bağlantıdaki bulmaca açıldı. Hamleler bağlantıda yok: çözüm burada yeniden hesaplanıyor, büyük bulmacalarda bir dakikadan uzun sürebilir. Bulmacayı çevirmek ya da değiştirmek hesaplamayı durdurur.'),
      guessWarning(), labels].filter(Boolean).join(' '));
    const key = stateKey(), own = solving = { code };
    const done = await solve(made.pattern ? 'pattern:' + made.pattern : 'short',
      { code, count: made.count, same: made.same, still: () => cube === made.cube && stateKey() === key });
    if (solving === own) solving = null;
    if (!done && !solving && history.state?.shared === code) leave();
    return done;
  }
  showSolution({ moves: made.moves, stages: made.stages, shared: code });
  keep(code);
  note([t(made.solves ? 'Paylaşılan bir çözüm: {n} hamle. ▶ ile adım adım izle.'
    : made.solves === false ? 'Paylaşılan {n} hamle. ▶ ile adım adım izle. Sonunda küp tümüyle çözülmüş olmaz.'
      : 'Paylaşılan {n} hamle. ▶ ile adım adım izle. Küpü çözüp çözmedikleri denenmedi.', { n: made.moves.length }), guessWarning(), labels,
    made.photo && t('Fotoğraflar bağlantıyla gitmez: yüzlerde örnek resimler var, hamleler aynı.')].filter(Boolean).join(' '));
  return true;
}
