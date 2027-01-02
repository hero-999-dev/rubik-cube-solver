// The puzzle box at the top left: the puzzles with their pictures under their headings, a search and the
// families to choose among them.
import { readsWhole } from '../core/shape-any.js';
import { t, maybe } from './i18n.js';
import { $, CORNER_SHOTS, PICTURE, PUZZLES, PUZZLE_GROUPS, PUZZLE_LABEL, puzzle } from './state.js';
import { canRead } from '../core/layout.js';
import { setPuzzle } from './stage.js';
import { pending, offerLast } from './chat.js';

// ---------- the list ----------

// A puzzle's picture: its square of puzzles.webp, sized by the element it is put on (style.css).
// far: from the opposite corner, for the puzzles of CORNER_SHOTS.
export function picture(el, name, far) {
  const at = far ? PUZZLES.length + CORNER_SHOTS.indexOf(name) : PUZZLES.indexOf(name);
  const rows = Math.ceil((PUZZLES.length + CORNER_SHOTS.length) / PICTURE.across);
  el.style.backgroundSize = `${PICTURE.across * 100}% ${rows * 100}%`;
  el.style.backgroundPosition = `${(at % PICTURE.across) / (PICTURE.across - 1) * 100}% ${Math.floor(at / PICTURE.across) / (rows - 1) * 100}%`;
}
const labelOf = (name) => maybe(PUZZLE_LABEL[name] || name);

let picked = null; // the button last pressed: a puzzle may stand under two headings
let family = ''; // the heading whose puzzles alone are shown; '' for all
const list = $('puzzle-list');
for (const [title, names] of PUZZLE_GROUPS) {
  const h = document.createElement('div');
  h.className = 'group';
  h.dataset.group = title;
  h.setAttribute('role', 'presentation');
  // The heading stands beside its puzzles, which fill a row of their own and wrap in it.
  const row = document.createElement('div');
  row.className = 'row';
  row.setAttribute('role', 'presentation');
  list.append(h, row);
  for (const name of names) {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.puzzle = name;
    b.setAttribute('role', 'tab');
    const look = document.createElement('i');
    look.className = 'look';
    look.setAttribute('aria-hidden', 'true');
    picture(look, name);
    b.append(look, document.createElement('span'));
    b.addEventListener('click', () => {
      if ($('photo-kind').disabled) return; // photos are being read as the puzzle chosen
      picked = b;
      if (name === puzzle) return; // chosen already: the list closes, the puzzle stays as it stands
      setPuzzle(name);
      offerLast();
    });
    row.appendChild(b);
  }
}
// The families, each with how many puzzles it has: one pressed leaves only its own in the list.
for (const [title, names] of [['', PUZZLES], ...PUZZLE_GROUPS]) {
  const b = document.createElement('button');
  b.type = 'button';
  b.dataset.family = title;
  const count = document.createElement('small');
  count.textContent = names.length;
  b.append(document.createElement('span'), count);
  b.addEventListener('click', () => { family = title; $('puzzle-find').value = ''; sift(); });
  $('puzzle-families').append(b);
}

// What is typed and what it is looked for in, told apart by letters and digits alone: «3×3», «3 x 3»
// and «3X3» are one, and so are «Süper» and «super».
const plainText = (s) => s.toLowerCase().replaceAll('×', 'x').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replaceAll('ı', 'i').replaceAll('ł', 'l').replaceAll('ß', 'ss').replace(/[^\p{L}\p{N}]/gu, '');
// Shows the puzzles of the family pressed, or those found: a search looks in every family, at the
// names, and at the families' own names.
function sift() {
  const wanted = plainText($('puzzle-find').value), seen = new Set();
  let n = 0;
  for (const h of list.querySelectorAll('.group')) {
    const row = h.nextElementSibling, whole = wanted && plainText(h.textContent).includes(wanted);
    let any = false;
    for (const b of row.children) {
      const name = b.dataset.puzzle;
      const fits = wanted ? whole || plainText(b.textContent).includes(wanted) || plainText(name).includes(wanted) : !family || h.dataset.group === family;
      // Found once is enough: one that stands under two headings is not shown twice.
      b.hidden = !fits || (!!wanted && seen.has(name));
      if (b.hidden) continue;
      seen.add(name);
      any = true;
      n++;
    }
    h.hidden = row.hidden = !any;
  }
  $('puzzle-none').hidden = n > 0;
  for (const b of $('puzzle-families').children) b.setAttribute('aria-pressed', String(!wanted && b.dataset.family === family));
  list.scrollTop = 0;
}
$('puzzle-find').addEventListener('input', sift);

// Small pictures with the names beside them, all of them on one screen, or large pictures: as chosen last.
function setCards(on) {
  $('puzzles').classList.toggle('cards', on);
  for (const b of $('puzzle-size').children) b.setAttribute('aria-checked', String((b.dataset.size === 'cards') === on));
}
setCards(localStorage.getItem('puzzle-cards') === '1');
for (const b of $('puzzle-size').children) {
  b.addEventListener('click', () => {
    localStorage.setItem('puzzle-cards', b.dataset.size === 'cards' ? '1' : '0');
    setCards(b.dataset.size === 'cards');
    // The families are only beside the large pictures: a family chosen there must not go on filtering unseen.
    if (family && !$('puzzle-families').offsetParent) { family = ''; sift(); }
  });
}

// The names, written in the language chosen: at the start and when it changes.
export function namePuzzles() {
  for (const b of list.querySelectorAll('button')) b.title = b.lastChild.textContent = labelOf(b.dataset.puzzle);
  for (const h of list.querySelectorAll('.group')) h.textContent = t(h.dataset.group);
  for (const b of $('puzzle-families').children) b.firstChild.textContent = b.dataset.family ? t(b.dataset.family) : t('Tümü');
}
namePuzzles();
sift();
// Which one is on screen.
export function markPuzzle(name) {
  for (const b of list.querySelectorAll('button')) b.setAttribute('aria-selected', String(b.dataset.puzzle === name));
}

// The puzzles are one box at the top left with the name of the one chosen (style.css), on the desktop
// and on a phone alike: pressed, it opens the list, and a puzzle picked there, a press beside
// it, Escape or Tab out of it closes it again. The arrow keys move through the puzzles.
export function namePick() {
  $('puzzle-name').textContent = labelOf(puzzle);
  picture($('puzzle-look'), puzzle);
  fillPhotoKind();
}

// The box in the chat that says which puzzle the photos show. It names the puzzle on screen, and one
// picked there comes on screen: photos are read as that puzzle and no other. It lists the puzzles
// that can be built from photos, with the one on screen before them when that one cannot.
export const fromPhotos = (name) => /^(\d+)x\1$/.test(name) || ['mirror', 'mirror2', 'mirrorskewb', 'clock', 'gear', 'mixup', 'picture', 'sudoku'].includes(name) || canRead(name) || readsWhole(name);
function fillPhotoKind() {
  const box = $('photo-kind'), option = (name) => new Option(labelOf(name), name);
  box.replaceChildren(...PUZZLE_GROUPS.map(([title, list]) => {
    const group = document.createElement('optgroup');
    group.label = t(title);
    group.append(...list.filter(fromPhotos).map(option));
    return group;
  }).filter((group) => group.children.length));
  if (!fromPhotos(puzzle)) box.prepend(option(puzzle));
  box.value = puzzle;
  $('photo-kind-help').hidden = fromPhotos(puzzle);
}
$('photo-kind').addEventListener('change', () => {
  if ($('photo-kind').value === puzzle) return; // the same puzzle under its other heading
  setPuzzle($('photo-kind').value);
  offerLast();
});
// Seen whenever photos are what the chat is for: always with no AI, else while photos wait.
export function showPhotoKind() {
  $('photo-kind-row').hidden = $('offline').hidden && !pending.length;
}
export function puzzleMenu(open) {
  $('bar').classList.toggle('open', open);
  $('puzzle-pick').setAttribute('aria-expanded', String(open));
  if (!open) return;
  family = '';
  $('puzzle-find').value = '';
  sift();
  const chosen = picked?.dataset.puzzle === puzzle ? picked : list.querySelector('[aria-selected="true"]');
  // With a keyboard the search is ready to be typed in; on a phone it would bring the keys up over the list.
  if (chosen) chosen.scrollIntoView({ block: 'nearest' });
  (matchMedia('(pointer: coarse)').matches && chosen ? chosen : $('puzzle-find')).focus({ preventScroll: true });
}
const closeMenu = () => { puzzleMenu(false); $('puzzle-pick').focus(); };
$('puzzle-pick').addEventListener('click', () => puzzleMenu(!$('bar').classList.contains('open')));
list.addEventListener('click', (e) => { if (e.target.closest('button') && $('bar').classList.contains('open')) closeMenu(); });
$('puzzles').addEventListener('keydown', (e) => {
  if (!$('bar').classList.contains('open')) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    if (!$('puzzle-find').value) { closeMenu(); return; }
    $('puzzle-find').value = ''; // first the search is emptied, then the list closes
    sift();
    $('puzzle-find').focus();
    return;
  }
  const items = [...list.querySelectorAll('button:not([hidden])')], i = items.indexOf(document.activeElement);
  // From the search: Enter takes the first one found, the down arrow goes into the list.
  if (e.target === $('puzzle-find')) {
    if (e.key === 'Enter' && $('puzzle-find').value.trim() && items.length) { e.preventDefault(); items[0].click(); }
    if (e.key === 'ArrowDown' && items.length) { e.preventDefault(); (items.find((b) => b.getAttribute('aria-selected') === 'true') || items[0]).focus(); }
    return;
  }
  if (i < 0) return;
  // A letter typed in the list goes on to the search, and no key pressed here turns the cube.
  e.stopPropagation();
  if (e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) { $('puzzle-find').focus(); return; }
  let to = e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : null;
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') to = i + (e.key === 'ArrowRight' ? 1 : -1);
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    // The row below or above, and in it the button nearest to this one: the headings leave rows of uneven length.
    const down = e.key === 'ArrowDown', here = items[i].getBoundingClientRect();
    const rest = items.map((b, n) => ({ n, box: b.getBoundingClientRect() })).filter(({ box }) => (down ? box.top > here.top + 1 : box.top < here.top - 1));
    const row = rest.length ? (down ? Math.min : Math.max)(...rest.map((x) => x.box.top)) : 0;
    if (!rest.length && !down) { e.preventDefault(); $('puzzle-find').focus(); return; }
    to = rest.length ? rest.filter((x) => Math.abs(x.box.top - row) < 2).sort((a, b) => Math.abs(a.box.left - here.left) - Math.abs(b.box.left - here.left))[0].n : i;
  }
  if (to == null) return;
  e.preventDefault();
  to = Math.max(0, Math.min(items.length - 1, to));
  items[to].focus();
});
$('puzzles').addEventListener('focusout', (e) => {
  if (e.relatedTarget && !e.relatedTarget.closest('#puzzle-pick, #puzzles')) puzzleMenu(false);
});
$('puzzle-pick').addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown' && !$('bar').classList.contains('open')) { e.preventDefault(); puzzleMenu(true); }
  if (e.key === 'Escape' && $('bar').classList.contains('open')) puzzleMenu(false);
});
document.addEventListener('pointerdown', (e) => { if (!e.target.closest('#puzzle-pick, #puzzles')) puzzleMenu(false); });
