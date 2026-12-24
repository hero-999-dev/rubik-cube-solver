// A picture cube's photos, and a Sudoku cube's: a face's corners set by hand, faces put on the cube
// before it is read, and the reading itself.
import { Cube, FACES } from '../core/cube.js';
import { shotFaces, faceGrid, faceFits, facePicture, turnFace } from '../core/picture.js';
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
// The faces a photo stands for: its own, unless another photo shows it better (twin), and those of
// its other faces (more) that no other photo shows. Known once many photos were gone through.
const facesOf = (p) => (hasFace(p) && !p.twin ? [p.corners || p.grid] : []).concat(p.more || []);
const faceCount = () => pending.reduce((n, p) => n + (p.solved ? 0 : facesOf(p).length), 0);
// The six faces of the mixed cube are all there, among however many photos.
const sixFaces = () => photoFaced() && faceCount() >= 6;
// A photo's face turned by quarters, the photo left as it is: which of its corners goes top left.
// Kept with the photo, so it holds when the photos are read again. more: which of its other faces.
export function turnFaceOf(p, quarters, more = -1) {
  if (more >= 0) {
    const old = p.more[more], made = turnFace(old, quarters);
    for (const list of [p.more, p.others || []]) if (list.includes(old)) list[list.indexOf(old)] = made;
  } else if (p.corners) p.corners = turnFace(p.corners, quarters);
  else if (p.grid) p.grid = turnFace(p.grid, quarters);
}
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
      const { faces, guess } = shotFaces(image);
      if (faces.length && !faces[0].whole) { p.grid = faces[0]; p.others = faces.slice(1); }
      p.guess = guess;
    }
    const s = Math.min(w, h) * 0.6, x = (w - s) / 2, y = (h - s) / 2;
    // Not sure of any face: the knobs start where one most looks to be.
    const from = p.grid && !p.grid.whole ? p.grid : p.guess;
    corners = from ? from.corners.map(([cx, cy]) => [cx, cy]) : [[x, y], [x + s, y], [x + s, y + s], [x, y + s]];
  }
  const pad = Math.round(Math.max(w, h) * MARK_PAD);
  Object.assign(m, { image, w, h, pad, corners });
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
  const under = el('path', { class: 'under' }), over = el('path', { class: 'over' }), top = el('path', { class: 'top' });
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
  svg.replaceChildren(rim, picture, under, over, top, ...knobs);
  Object.assign(m, { under, over, top, knobs });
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
  m.top.setAttribute('d', 'M' + at(m.corners[0]) + 'L' + at(m.corners[1]));
  m.knobs.forEach((knob, i) => {
    knob.setAttribute('cx', m.corners[i][0].toFixed(1));
    knob.setAttribute('cy', m.corners[i][1].toFixed(1));
    knob.setAttribute('r', (11 * m.k).toFixed(1));
  });
  $('mark-warn').hidden = fits;
  $('mark-ok').disabled = $('mark-more').disabled = $('mark-left').disabled = $('mark-right').disabled = !fits;
  // Cutting the face out takes longer than a frame: once for all the moves of a moment.
  if (!m.soon) m.soon = setTimeout(() => { m.soon = 0; if (marking === m) drawFace(); }, 60);
}

// One of the faces of a photo that shows more than one, straightened and small: which one it is.
export async function drawSmall(canvas, p, more) {
  const image = await pixels(p.blob), face = more >= 0 ? p.more[more] : p.corners ? p.corners.map(([u, v]) => [u * image.width, v * image.height]) : p.grid;
  if (!face || !canvas.isConnected) return;
  const { data, width, height } = facePicture(image, face, canvas.width / 3);
  canvas.getContext('2d').putImageData(new ImageData(data, width, height), 0, 0);
}

// The face straightened, as it would go on the cube.
function drawFace() {
  const m = marking, canvas = $('mark-face'), ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (!m.knobs || !faceFits(m.corners, Math.min(m.w, m.h) * 0.04)) return;
  const { data, width, height } = facePicture(m.image, m.corners, canvas.width / 3);
  ctx.putImageData(new ImageData(data, width, height), 0, 0);
}
const turnMark = (quarters) => {
  const m = marking;
  if (!m || !m.knobs) return;
  m.corners = turnFace(m.corners, quarters);
  drawMark();
};
$('mark-left').addEventListener('click', () => turnMark(-1));
$('mark-right').addEventListener('click', () => turnMark(1));

// The corners as they stand go to the photo.
function keepMark() {
  const m = marking, p = m.list[m.at];
  p.corners = m.corners.map(([x, y]) => [x / m.w, y / m.h]);
  p.twin = false; // whether another photo shows it as well is seen when the photos are read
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
  const copy = { blob: p.blob, url: URL.createObjectURL(p.blob), face: '', solved: p.solved, source: p.source, turned: p.turned, sought: true, guess: (p.others || [])[0] || null };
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
  // Among more photos than six, or photos of more than one face, the faces shown are those known.
  const mixed = pending.filter((p) => !p.solved);
  await Promise.all(mixed.map((p) => p.ready));
  const all = mixed.length > 6 || mixed.some((p) => (p.more || []).length)
    ? mixed.flatMap((p) => facesOf(p).map((face) => ({ p, face }))) : mixed.map((p) => ({ p, face: p.corners || p.grid || null }));
  const shown = all.slice(0, 6);
  // While the photos are read the cube stays as it is: they come back to the tray, or a cube is built.
  const late = () => run !== pasteRun || busy || puzzle !== kind;
  if (late()) return;
  const keyOf = ({ p, face }) => (!face ? '' : p.url + ':' + (Array.isArray(face) ? face.flat().map((v) => v.toFixed(4)) : face.corners.flat().map(Math.round)).join());
  const key = shown.map((x, n) => (keyOf(x) ? n + '=' + keyOf(x) : '')).filter(Boolean).join('|');
  if (key === pastedKey) return;
  if (!key) {
    pastedKey = '';
    if (cube.pasted) setPuzzle(kind, freshPuzzle(kind));
    return;
  }
  const pictures = new Array(6).fill(null);
  let count = 0;
  for (const [n, { p, face }] of shown.entries()) {
    const own = keyOf({ p, face });
    if (!own) continue;
    const cut = p.pasted = p.pasted || {};
    if (!cut[own]) {
      const image = await pixels(p.blob);
      if (late()) return;
      // Kept for the faces the photo stands for now; those it had before it was turned are let go.
      for (const old of Object.keys(cut)) if (!facesOf(p).some((f) => keyOf({ p, face: f }) === old)) delete cut[old];
      cut[own] = facePicture(image, Array.isArray(face) ? face.map(([u, v]) => [u * image.width, v * image.height]) : face);
    }
    pictures[FACES.indexOf(PASTE_ORDER[n])] = cut[own];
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
  if (faceCount() === 6) send();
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
