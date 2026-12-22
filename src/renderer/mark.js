// A picture cube's photos, and a Sudoku cube's: a face's corners set by hand, faces put on the cube
// before it is read, and the reading itself.
import { Cube, FACES } from '../core/cube.js';
import { findPictureFace, faceGrid, faceFits, facePicture } from '../core/picture.js';
import { t } from './i18n.js';
import { $, puzzle, cube, photoFaced } from './state.js';
import { freshPuzzle, setPuzzle } from './stage.js';
import { remember } from './moves.js';
import { pending, busy, send } from './chat.js';
import { renderTray } from './tray.js';
import { pixels } from './photos-mirror.js';
import { pictureFromPhotos, sudokuFromPhotos } from './photos-puzzle.js';

// ---------- a face's corners set by hand (picture cube) ----------
// Where the face is not found in a photo (a cube held in the hand, seen from a corner), its four
// corners are set by hand: the photo large, four knobs to drag, the grid drawn between them. A
// photo keeps its corners as shares of its width and height (top left, top right, bottom right,
// bottom left), so they stay with it when it is turned.
let marking = null; // { list, at, done, w, h, corners (in the photo's points), k (photo points for one of the screen), under, over, knobs, drag }
export let lostFaces = []; // the photos of the last reading in which no face was found
// Whether the face a photo shows is known: its corners set by hand, or found when it was read.
export const hasFace = (p) => !!(p.corners || p.grid);
// The six faces of the mixed cube are all there, among however many photos.
const sixFaces = () => photoFaced() && pending.filter((p) => !p.solved && hasFace(p)).length >= 6;
export const setLostFaces = (v) => { lostFaces = v; };
const SVG_NS = 'http://www.w3.org/2000/svg';
const KNOBS = ['Sol üst köşe', 'Sağ üst köşe', 'Sağ alt köşe', 'Sol alt köşe'];
// Room round the photo in the corner window, as a share of its longer side: a corner the frame cut off is set there.
const MARK_PAD = 0.15;

// The photos of the list shown one after the other; done(all) when the window closes: all is true
// when the last photo was gone through, false when the user gave up.
// untilSix: the photos are more than the six faces looked for (many photos of a mixed cube): one
// that shows no face can be passed by, and the window closes with the sixth face.
export function openMark(list, done, untilSix = false) {
  marking = { list: list.slice(), at: 0, done: done || null, knobs: null, drag: -1, untilSix };
  if (!$('mark').open) $('mark').showModal();
  return showMark();
}

function closeMark(all) {
  const m = marking;
  marking = null;
  if ($('mark').open) $('mark').close();
  $('mark-svg').replaceChildren();
  renderTray();
  if (m && m.done) m.done(all);
}

async function showMark() {
  const m = marking, p = m.list[m.at];
  m.knobs = null;
  $('mark-ok').disabled = $('mark-more').disabled = true;
  await p.ready;
  const image = await pixels(p.blob);
  if (marking !== m || m.list[m.at] !== p) return;
  const w = image.width, h = image.height;
  let corners = p.corners && p.corners.map(([u, v]) => [u * w, v * h]);
  if (!corners) {
    // A photo not read yet is looked at once: a grid that is found is where the knobs start.
    if (!p.grid && !p.sought) {
      p.sought = true;
      const face = findPictureFace(image);
      if (face && !face.whole) p.grid = face;
    }
    const s = Math.min(w, h) * 0.6, x = (w - s) / 2, y = (h - s) / 2;
    corners = p.grid && !p.grid.whole ? p.grid.corners.map(([cx, cy]) => [cx, cy]) : [[x, y], [x + s, y], [x + s, y + s], [x, y + s]];
  }
  const pad = Math.round(Math.max(w, h) * MARK_PAD);
  Object.assign(m, { w, h, pad, corners });
  $('mark-title').textContent = t('Fotoğraf {n}: yüzün dört köşesi', { n: pending.indexOf(p) + 1 || m.at + 1 }) + (m.list.length > 1 ? ` (${m.at + 1}/${m.list.length})` : '');
  $('mark-clear').hidden = !p.corners;
  $('mark-skip').hidden = !m.untilSix;
  const svg = $('mark-svg');
  const el = (name, attrs) => {
    const e = document.createElementNS(SVG_NS, name);
    for (const [key, value] of Object.entries(attrs)) e.setAttribute(key, value);
    return e;
  };
  const inside = ([x, y]) => [Math.max(-pad, Math.min(w + pad, x)), Math.max(-pad, Math.min(h + pad, y))];
  svg.setAttribute('viewBox', `${-pad} ${-pad} ${w + 2 * pad} ${h + 2 * pad}`);
  const rim = el('rect', { class: 'rim', x: -pad, y: -pad, width: w + 2 * pad, height: h + 2 * pad });
  const picture = el('image', { width: w, height: h, preserveAspectRatio: 'none' });
  if (p.url) picture.setAttribute('href', p.url);
  const under = el('path', { class: 'under' }), over = el('path', { class: 'over' });
  const knobs = KNOBS.map((name, i) => {
    const knob = el('circle', { class: 'knob', tabindex: 0, role: 'button', 'aria-label': t(name) });
    knob.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      knob.focus();
      knob.setPointerCapture(e.pointerId);
      m.drag = i;
    });
    knob.addEventListener('pointermove', (e) => {
      if (m.drag !== i) return;
      const box = svg.getBoundingClientRect();
      m.corners[i] = inside([(e.clientX - box.left) * (w + 2 * pad) / box.width - pad, (e.clientY - box.top) * (h + 2 * pad) / box.height - pad]);
      drawMark();
    });
    const drop = () => { if (m.drag === i) m.drag = -1; };
    knob.addEventListener('pointerup', drop);
    knob.addEventListener('pointercancel', drop);
    knob.addEventListener('keydown', (e) => {
      const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (!step) return;
      e.preventDefault();
      const by = (e.shiftKey ? 10 : 1) * m.k;
      m.corners[i] = inside([m.corners[i][0] + step[0] * by, m.corners[i][1] + step[1] * by]);
      drawMark();
    });
    return knob;
  });
  svg.replaceChildren(rim, picture, under, over, ...knobs);
  Object.assign(m, { under, over, knobs });
  fitMark();
}

// The photo as large as the window has room for; the knobs and the lines keep their size on the screen.
function fitMark() {
  const m = marking;
  if (!m || !m.knobs) return;
  const wide = m.w + 2 * m.pad, high = m.h + 2 * m.pad;
  const stage = $('mark-stage'), k = Math.min(stage.clientWidth / wide, stage.clientHeight / high) || 1;
  const svg = $('mark-svg');
  svg.style.width = Math.floor(wide * k) + 'px';
  svg.style.height = Math.floor(high * k) + 'px';
  m.k = 1 / k;
  drawMark();
}
window.addEventListener('resize', fitMark);

function drawMark() {
  const m = marking;
  if (!m || !m.knobs) return;
  const fits = faceFits(m.corners, Math.min(m.w, m.h) * 0.04);
  const at = ([x, y]) => x.toFixed(1) + ' ' + y.toFixed(1);
  const d = 'M' + m.corners.map(at).join('L') + 'Z' + (fits ? faceGrid(m.corners).map(([a, b]) => 'M' + at(a) + 'L' + at(b)).join('') : '');
  m.under.setAttribute('d', d);
  m.over.setAttribute('d', d);
  m.knobs.forEach((knob, i) => {
    knob.setAttribute('cx', m.corners[i][0].toFixed(1));
    knob.setAttribute('cy', m.corners[i][1].toFixed(1));
    knob.setAttribute('r', (11 * m.k).toFixed(1));
  });
  $('mark-warn').hidden = fits;
  $('mark-ok').disabled = $('mark-more').disabled = !fits;
}

// The corners as they stand go to the photo.
function keepMark() {
  const m = marking, p = m.list[m.at];
  p.corners = m.corners.map(([x, y]) => [x / m.w, y / m.h]);
}
function nextMark() {
  const m = marking;
  // With the sixth face set there is nothing left to ask: the other photos are not gone through.
  if (m.at + 1 < m.list.length && !(m.untilSix && sixFaces())) { m.at++; pasteFaces().catch(() => {}); showMark(); } else closeMark(true);
}
// A photo that shows no face (or the same face as another) is passed by as it is.
$('mark-skip').addEventListener('click', () => {
  if (!marking || !marking.knobs) return;
  nextMark();
});
$('mark-ok').addEventListener('click', () => {
  if (!marking || !marking.knobs) return;
  keepMark();
  nextMark();
});
$('mark-clear').addEventListener('click', () => {
  if (!marking || !marking.knobs) return;
  marking.list[marking.at].corners = null;
  nextMark();
});
$('mark-cancel').addEventListener('click', () => closeMark(false));
// A photo that shows more than one face: it goes into the tray once more, for the corners of the next face.
$('mark-more').addEventListener('click', () => {
  const m = marking;
  if (!m || !m.knobs) return;
  const p = m.list[m.at];
  keepMark();
  const copy = { blob: p.blob, url: URL.createObjectURL(p.blob), face: '', solved: p.solved, source: p.source, turned: p.turned, sought: true };
  const at = pending.indexOf(p);
  pending.splice(at < 0 ? pending.length : at + 1, 0, copy);
  m.list.splice(m.at + 1, 0, copy);
  renderTray();
  nextMark();
});
// Closed with Esc. The event comes with the next frame: by then the window may be open again for
// another photo, and that one is left alone.
$('mark').addEventListener('close', () => { if (marking && !$('mark').open) closeMark(false); });

// ---------- faces on the cube before it is read (picture cube) ----------
// A face of the mixed cube whose place in its photo is known (its corners set by hand, or found in a
// reading) is cut out and shown on the cube at once, like a sticker put on: the photos' faces in the
// order front, top, right, bottom, left, back, a face not there yet grey. Such a cube only shows what
// the photos show (cube.pasted: how many faces); how the cube really stands is known when all six
// are read.
const PASTE_ORDER = ['F', 'U', 'R', 'D', 'L', 'B'];
let pastedKey = ''; // the faces the cube was last given, so the same ones are not put on twice
let pasteRun = 0;
export async function pasteFaces() {
  if (!photoFaced()) { pastedKey = ''; return; }
  const run = ++pasteRun, kind = puzzle;
  // Among more photos than six, the faces shown are those of the photos whose face is known.
  const mixed = pending.filter((p) => !p.solved);
  const mixedOnes = (mixed.length > 6 ? mixed.filter(hasFace) : mixed).slice(0, 6);
  await Promise.all(mixedOnes.map((p) => p.ready));
  // While the photos are read the cube stays as it is: they come back to the tray, or a cube is built.
  const late = () => run !== pasteRun || busy || puzzle !== kind;
  if (late()) return;
  const keyOf = (p) => (!p.corners && !p.grid ? '' : p.url + ':' + (p.corners ? p.corners.flat().map((v) => v.toFixed(4)) : p.grid.corners.flat().map(Math.round)).join());
  const key = mixedOnes.map((p, n) => (keyOf(p) ? n + '=' + keyOf(p) : '')).filter(Boolean).join('|');
  if (key === pastedKey) return;
  if (!key) {
    pastedKey = '';
    if (cube.pasted) setPuzzle(kind, freshPuzzle(kind));
    return;
  }
  const pictures = new Array(6).fill(null);
  let count = 0;
  for (const [n, p] of mixedOnes.entries()) {
    const own = keyOf(p);
    if (!own) continue;
    if (!p.pasted || p.pasted.key !== own) {
      const image = await pixels(p.blob);
      if (late()) return;
      p.pasted = { key: own, picture: facePicture(image, p.corners ? p.corners.map(([u, v]) => [u * image.width, v * image.height]) : p.grid) };
    }
    pictures[FACES.indexOf(PASTE_ORDER[n])] = p.pasted.picture;
    count++;
  }
  const made = new Cube(3, 'super');
  made.pictures = pictures.map((picture) => picture || facePicture());
  made.pasted = count;
  if (!cube.pasted) remember(); // the cube that stood there comes back with undo
  pastedKey = key;
  setPuzzle(kind, made);
}

// With the corners of the sixth face of the mixed cube set by hand, the photos are read as if sent.
export function readWhenAll() {
  if (busy || !photoFaced()) return;
  if (pending.filter((p) => !p.solved && hasFace(p)).length === 6) send();
}

// A picture cube's photos read, or a Sudoku cube's. When they are not, they wait in the tray again, and the photos in
// which no face was found are shown one by one for setting its corners by hand; with the last one
// set, and the tray as it was, the photos are read once more. False when nothing more can be done
// with them as the puzzle chosen.
export async function readPictures(sent) {
  if (await (puzzle === 'sudoku' ? sudokuFromPhotos : pictureFromPhotos)(sent)) return true;
  for (const p of sent) p.shown = true; // its picture stands in a message
  pending.unshift(...sent.filter((p) => !pending.includes(p)));
  renderTray();
  const lost = lostFaces;
  if (!lost.length) return false;
  // More mixed photos than six: the faces are picked among them, and not every photo has to show one.
  const many = sent.filter((p) => !p.solved).length > 6;
  openMark(lost, (all) => {
    if (!all || busy || (many ? !sixFaces() : lost.some((p) => !p.corners))) return;
    // The photos as they stand in the tray now: one that shows two faces is there twice.
    const again = pending.splice(0, pending.length);
    renderTray();
    readPictures(again);
  }, many);
}
