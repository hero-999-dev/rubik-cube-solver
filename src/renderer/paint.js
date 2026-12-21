// Painting: the palette under the cube, and a colour put on a square of the net or of the 3D puzzle.
import { cssOf } from './view3d.js';
import { stickerAt, slotOf, slotFacelets } from './net.js';
import { repaint, paintable, colorsOf, netStickerOf } from '../core/unfold.js';
import { reachable, settle } from '../core/reach.js';
import { t } from './i18n.js';
import { $, COLOR_NAME, PAINT_NAME, view, net, cube, paint, set, queue, picked } from './state.js';
import { drawNet } from './stage.js';
import { keepOf, remember, putBack } from './moves.js';
import { closeSolution } from './solve.js';

const nudgePalette = () => {
  $('palette').classList.remove('nudge');
  requestAnimationFrame(() => $('palette').classList.add('nudge'));
};
let noteBack = null;
// Any puzzle but the plain and mirror cubes: the piece with the colour is put there, so that the
// puzzle stays one turns can solve where it can (see repaint in core/unfold.js).
const piecePaint = () => (cube.twisty && !cube.clock && !cube.def.glued) || (cube.kind !== 'nxn' && cube.kind !== 'mirror' && !cube.pictures && paintable(cube));
const paintSticker = (sticker) => {
  if (!paint) { nudgePalette(); return; }
  if (!sticker || sticker.color === paint) return;
  const target = cube;
  set.queue(queue.then(() => view.dragDone).then(() => {
    if (cube !== target) return;
    const before = keepOf(cube);
    const done = repaint(cube, sticker, paint, (c) => reachable(c) !== false);
    if (done !== true) {
      $('net-note').textContent = done === 'unsolvable'
        ? t('Bu renk orada olursa bulmaca hiçbir hamleyle çözülemez; o yerde bu renk olamaz.')
        : t('Bu bulmacanın hiçbir parçası orada bu rengi gösteremez.');
      clearTimeout(noteBack);
      noteBack = setTimeout(drawNet, 2500);
      return;
    }
    settle(cube); // a piece turned unseen would leave the cube inside out of the solver's reach
    const after = keepOf(cube);
    putBack(before);
    remember();
    putBack(after);
    closeSolution();
  }));
};
net.onPick = (i) => {
  if (piecePaint()) { paintSticker(net.flat && net.flat.stickers[i]); return; }
  if (cube.kind === 'nxn') {
    if (!paint) { nudgePalette(); return; }
    const at = stickerAt(cube)[i];
    if (!at) return;
    closeSolution();
    if (cube.cubies[at.ci].stickers[at.si].color !== paint) remember();
    cube.cubies[at.ci].stickers[at.si].color = paint;
    view.sync();
    return;
  }
  if (cube.kind !== 'mirror' || i % 9 === 4) return;
  // The side clicked on the first piece lands on the side clicked on the second one.
  const a = picked === null ? [] : slotFacelets(slotOf(picked), picked), b = slotFacelets(slotOf(i), i);
  // A corner and an edge cannot change places: the second one becomes the chosen one.
  if (a.length !== b.length) { set.picked(i); drawNet(); return; }
  const target = cube, inPlace = slotOf(picked) === slotOf(i);
  set.picked(null);
  set.queue(queue.then(() => view.dragDone).then(() => {
    if (cube !== target) return;
    remember();
    const before = cube.facelets('face'), letters = before.slice();
    if (inPlace) b.forEach((x, k) => { letters[x] = before[b[(k + b.length - 1) % b.length]]; });
    else a.forEach((x, k) => { letters[x] = before[b[k]]; letters[b[k]] = before[x]; });
    closeSolution();
    try { cube.setHomes(letters); } catch { cube.setHomes(before); }
    view.sync();
  }));
};

{
  const label = document.createElement('span');
  label.className = 'label';
  $('palette').appendChild(label);
  for (const c of Object.keys(PAINT_NAME)) {
    const b = document.createElement('button');
    b.dataset.color = c;
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => {
      set.paint(paint === c ? null : c);
      for (const o of $('palette').querySelectorAll('button')) o.setAttribute('aria-pressed', String(o === b && paint === c));
    });
    $('palette').appendChild(b);
  }
}
// Only the colours the puzzle has; a colour chosen that it does not have is let go.
export function showPalette() {
  const have = cube.kind === 'nxn' ? Object.keys(COLOR_NAME) : colorsOf(cube);
  for (const b of $('palette').querySelectorAll('button')) {
    b.hidden = !have.includes(b.dataset.color);
    b.style.background = cssOf(b.dataset.color);
  }
  if (paint && !have.includes(paint)) {
    set.paint(null);
    for (const b of $('palette').querySelectorAll('button')) b.setAttribute('aria-pressed', 'false');
  }
}
export function namePalette() {
  $('palette').querySelector('.label').textContent = t('Boya');
  for (const b of $('palette').querySelectorAll('button')) {
    const colour = t(PAINT_NAME[b.dataset.color]);
    b.title = t('{colour} — seç, sonra bir kareye tıkla', { colour });
    b.setAttribute('aria-label', colour);
  }
}
namePalette();
// A side of such a puzzle clicked in 3D is painted as the place of the net it stands for.
view.onPieceClick = (ci, normal) => {
  if (!paint || view.cube !== cube || !piecePaint()) return;
  paintSticker(netStickerOf(cube, ci, normal));
};
view.onStickerClick = (ci, si) => {
  if (!paint || cube.kind !== 'nxn' || view.cube !== cube) return;
  closeSolution();
  if (cube.cubies[ci].stickers[si].color !== paint) remember();
  cube.cubies[ci].stickers[si].color = paint;
  view.sync();
};
