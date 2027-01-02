// Painting: the palette under the cube, and a colour put on a square of the net or of the 3D puzzle.
import { cssOf } from './view3d.js';
import { stickerAt, slotOf, slotFacelets } from './net.js';
import { repaint, showing, paintable, colorsOf, netStickerOf } from '../core/unfold.js';
import { reachable, reachWith, settle } from '../core/reach.js';
import { countMarks, markPainted, sideKey } from '../core/marks.js';
import { isDoubted, settleDoubt, swapDoubts } from '../core/doubts.js';
import { SHAPES } from '../core/shapes.js';
import { t } from './i18n.js';
import { $, COLOR_NAME, PAINT_NAME, view, net, cube, paint, set, queue, picked } from './state.js';
import { nameOn } from './names.js';
import { drawNet } from './stage.js';
import { keepOf, remember, putBack } from './moves.js';
import { closeSolution } from './solve.js';
import { offerRest } from './photos-few.js';

const nudgePalette = () => {
  $('palette').classList.remove('nudge');
  requestAnimationFrame(() => $('palette').classList.add('nudge'));
};
let noteBack = null;
// The places painted one after another on the puzzle as it stands (or clicked with the colour they
// have): the next colour keeps them if a way to is found in time; one that had to give way is let go.
// Any other change (a turn, undo, another puzzle) begins the list anew.
let pinned = { cube: null, at: '', list: [] };
const standing = (c) => JSON.stringify(c.cubies.map((q) => (c.twisty ? q.r : q.m)));
// Any puzzle but the plain and mirror cubes: the piece with the colour is put there, so that the
// puzzle stays one turns can solve where it can (see repaint in core/unfold.js).
const piecePaint = () => (cube.twisty && !cube.alone && !cube.def.glued && !cube.def.metal) || (cube.kind !== 'nxn' && cube.kind !== 'mirror' && !cube.pictures && paintable(cube));
const paintSticker = (sticker) => {
  if (!paint) { nudgePalette(); return; }
  if (cube.bent) {
    $('net-note').textContent = t('Biçimi bozukken boyanamaz: önce dar yüzleri geri döndürüp biçimine getir.');
    clearTimeout(noteBack);
    noteBack = setTimeout(drawNet, 2500);
    return;
  }
  if (!sticker) return;
  const target = cube, color = paint; // as they were when clicked: turns may still be running
  set.queue(queue.then(() => view.dragDone).then(() => {
    if (cube !== target || cube.bent) return;
    if (pinned.cube !== cube || pinned.at !== standing(cube)) pinned = { cube, at: '', list: [] };
    const pins = pinned.list, one = { slot: sticker.slot, dir: sticker.dir, color, side: sticker.side };
    const apart = (p) => [...p.slot, ...p.dir].some((x, k) => Math.abs(x - [...one.slot, ...one.dir][k]) > 1e-4);
    const keep = () => { pinned = { cube, at: standing(cube), list: [...pins.filter((p) => apart(p) && showing(cube, p)), one] }; };
    // The side that shows the colour is known from now on: its mark goes, and those of the pieces that
    // made way for it change (core/marks.js).
    const sign = (state) => {
      const near = (a, b) => a.every((v, k) => Math.abs(v - b[k]) < 1e-3), turned = (m, v) => [0, 3, 6].map((r) => m[r] * v[0] + m[r + 1] * v[1] + m[r + 2] * v[2]);
      const i = cube.cubies.findIndex((c) => near(turned(c.m, c.home), one.slot));
      const side = i >= 0 && cube.cubies[i].faces.find((f) => f.color && near(turned(cube.cubies[i].m, f.normal), one.dir));
      if (side) markPainted(cube, state, i, side.normal);
    };
    const signed = cube.twisty && countMarks(cube).guess + countMarks(cube).doubt > 0;
    if (showing(cube, one)) {
      if (signed) { remember(); sign(cube.state); view.sync(); drawNet(); }
      keep();
      return;
    }
    const before = keepOf(cube);
    const find = (list, ms) => reachWith(cube, list, ms);
    const done = repaint(cube, { ...sticker, color: '' }, color, (c) => reachable(c) !== false, { pins, find });
    if (done !== true) {
      $('net-note').textContent = done === 'unsolvable'
        ? t('Bu renk orada olursa bulmaca hiçbir hamleyle çözülemez; o yerde bu renk olamaz.')
        : done === 'unsure' ? t('Bu renge uyan bir dizilim bulunamadı. Önce başka kareleri boya, sonra yeniden dene.')
          : t('Bu bulmacanın hiçbir parçası orada bu rengi gösteremez.');
      clearTimeout(noteBack);
      noteBack = setTimeout(drawNet, 2500);
      return;
    }
    settle(cube); // a piece turned unseen would leave the cube inside out of the solver's reach
    if (signed) sign(before.pieces.map((p) => p.r));
    const after = keepOf(cube);
    keep();
    putBack(before);
    remember();
    putBack(after);
    closeSolution();
  }));
};
// One square of a plain cube takes the colour chosen. A square marked as a guess or as doubted loses
// its mark; clicked with the colour it has, that colour is confirmed (and a solution stays right).
const paintSquare = (sticker) => {
  const same = sticker.color === paint;
  if (same && !sticker.mark) return;
  if (!same) closeSolution();
  remember();
  sticker.color = paint;
  delete sticker.mark;
  view.sync();
  offerRest();
};
// A mirror cube of four layers and more read with doubt: of two marked sides clicked one after the other
// the pieces change places; the same side clicked again is the right one, and its mark goes.
const pickDoubted = (key) => {
  if (!isDoubted(cube, key)) return;
  const target = cube;
  set.queue(queue.then(() => view.dragDone).then(() => {
    if (cube !== target || !isDoubted(cube, key)) return;
    const first = typeof picked === 'string' && isDoubted(cube, picked) ? picked : null, before = keepOf(cube);
    set.picked(null);
    if (first === key) { remember(); settleDoubt(cube, key); }
    else if (first && swapDoubts(cube, first, key)) {
      const after = keepOf(cube);
      putBack(before);
      remember();
      putBack(after);
      closeSolution();
    } else set.picked(key); // the first one, or one of another kind, which becomes the chosen one
    view.sync();
  }));
};
net.onPick = (i) => {
  const key = net.flat && net.flat.stickers[i] && net.flat.stickers[i].key;
  if (key && SHAPES[cube.kind]) { pickDoubted(key); return; }
  if (piecePaint()) { paintSticker(net.flat && net.flat.stickers[i]); return; }
  if (cube.kind === 'nxn') {
    if (!paint) { nudgePalette(); return; }
    const at = stickerAt(cube)[i];
    if (at) paintSquare(cube.cubies[at.ci].stickers[at.si]);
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
  namePalette(); // the names go with the cube too
  if (paint && !have.includes(paint)) {
    set.paint(null);
    for (const b of $('palette').querySelectorAll('button')) b.setAttribute('aria-pressed', 'false');
  }
}
export function namePalette() {
  $('palette').querySelector('.label').textContent = t('Boya');
  for (const b of $('palette').querySelectorAll('button')) {
    const colour = nameOn(cube, b.dataset.color);
    b.title = t('{colour} — seç, sonra bir kareye tıkla', { colour });
    b.setAttribute('aria-label', colour);
  }
}
namePalette();
// A side of such a puzzle clicked in 3D is painted as the place of the net it stands for.
view.onPieceClick = (ci, normal) => {
  if (view.cube === cube && SHAPES[cube.kind] && SHAPES[cube.kind].metal) { pickDoubted(sideKey(ci, normal)); return; }
  if (!paint || view.cube !== cube || !piecePaint()) return;
  paintSticker(netStickerOf(cube, ci, normal));
};
view.onStickerClick = (ci, si) => {
  if (!paint || cube.kind !== 'nxn' || view.cube !== cube) return;
  paintSquare(cube.cubies[ci].stickers[si]);
};
