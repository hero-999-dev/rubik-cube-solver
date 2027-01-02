// The puzzle box at the top left: the list of puzzles under their headings, opened as a grid.
import { readsWhole } from '../core/shape-any.js';
import { t, maybe } from './i18n.js';
import { $, PUZZLE_GROUPS, PUZZLE_LABEL, puzzle } from './state.js';
import { canRead } from '../core/layout.js';
import { setPuzzle } from './stage.js';
import { pending, offerLast } from './chat.js';

// ---------- wiring ----------

let picked = null; // the button last pressed: a puzzle may stand under two headings
for (const [title, list] of PUZZLE_GROUPS) {
  const h = document.createElement('div');
  h.className = 'group';
  h.dataset.group = title;
  h.setAttribute('role', 'presentation');
  h.textContent = t(title);
  // The heading stands beside its puzzles, which fill a row of their own and wrap in it.
  const row = document.createElement('div');
  row.className = 'row';
  row.setAttribute('role', 'presentation');
  $('puzzles').append(h, row);
  for (const name of list) {
    const b = document.createElement('button');
    b.textContent = maybe(PUZZLE_LABEL[name] || name);
    b.dataset.puzzle = name;
    b.setAttribute('role', 'tab');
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

// The puzzles are one box at the top left with the name of the one chosen (style.css), on the desktop
// and on a phone alike: pressed, it opens the same buttons as a grid, and a puzzle picked there, a
// press beside it, Escape or Tab out of it closes it again. The arrow keys move through the grid.
export function namePick() {
  $('puzzle-name').textContent = maybe(PUZZLE_LABEL[puzzle] || puzzle);
  fillPhotoKind();
}

// The box in the chat that says which puzzle the photos show. It names the puzzle on screen, and one
// picked there comes on screen: photos are read as that puzzle and no other. It lists the puzzles
// that can be built from photos, with the one on screen before them when that one cannot.
export const fromPhotos = (name) => /^(\d+)x\1$/.test(name) || ['mirror', 'mirror2', 'mirrorskewb', 'clock', 'gear', 'mixup', 'picture', 'sudoku'].includes(name) || canRead(name) || readsWhole(name);
function fillPhotoKind() {
  const box = $('photo-kind'), option = (name) => new Option(maybe(PUZZLE_LABEL[name] || name), name);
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
  const chosen = picked?.dataset.puzzle === puzzle ? picked : $('puzzles').querySelector('[aria-selected="true"]');
  if (chosen) { chosen.scrollIntoView({ block: 'nearest' }); chosen.focus({ preventScroll: true }); }
}
$('puzzle-pick').addEventListener('click', () => puzzleMenu(!$('bar').classList.contains('open')));
$('puzzles').addEventListener('click', (e) => {
  if (!e.target.closest('button') || !$('bar').classList.contains('open')) return;
  puzzleMenu(false);
  $('puzzle-pick').focus();
});
$('puzzles').addEventListener('keydown', (e) => {
  if (!$('bar').classList.contains('open')) return;
  if (e.key === 'Escape') { puzzleMenu(false); $('puzzle-pick').focus(); return; }
  const items = [...$('puzzles').querySelectorAll('button')], i = items.indexOf(document.activeElement);
  let to = e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : null;
  if (i >= 0 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) to = i + (e.key === 'ArrowRight' ? 1 : -1);
  if (i >= 0 && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
    // The row below or above, and in it the button nearest to this one: the headings leave rows of uneven length.
    const down = e.key === 'ArrowDown', here = items[i].getBoundingClientRect();
    const rest = items.map((b, n) => ({ n, box: b.getBoundingClientRect() })).filter(({ box }) => (down ? box.top > here.top + 1 : box.top < here.top - 1));
    const row = rest.length ? (down ? Math.min : Math.max)(...rest.map((x) => x.box.top)) : 0;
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
