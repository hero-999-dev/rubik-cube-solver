// The card of a solution: a poster of the puzzle as it stands before the first move, with how many moves
// solve it and a QR code of its link, in one of four styles. Shown when a solution is shared and when a
// link is opened; saved or sent as a picture. All of it is drawn on this device.
import { qrCode } from '../core/qr.js';
import { t } from './i18n.js';
import { $, PUZZLE_LABEL, view, cube, tonesOf } from './state.js';

const SIDE = 1000; // the pixels of the look at the puzzle

// The puzzle on screen from the front, or null. Drawn with the stage's own renderer: a drawing is lost
// once the browser has shown it, so it is copied at once.
// far: from the opposite corner.
export function lookNow(far) {
  if (view.cube !== cube) return null;
  const { renderer, camera } = view, ratio = renderer.getPixelRatio(), fov = camera.fov, aspect = camera.aspect;
  const copy = document.createElement('canvas');
  try {
    renderer.setPixelRatio(1);
    renderer.setSize(SIDE, SIDE, false);
    camera.fov = view.baseFov;
    camera.aspect = 1;
    camera.clearViewOffset(); // and the lens set anew
    view.resetCamera();
    if (far) { camera.position.negate(); camera.lookAt(0, 0, 0); camera.updateMatrixWorld(); }
    if (view.instanced) view.placeInstances();
    renderer.render(view.scene, camera);
    copy.width = copy.height = SIDE;
    copy.getContext('2d').drawImage(renderer.domElement, 0, 0, SIDE, SIDE);
  } finally {
    camera.fov = fov;
    camera.aspect = aspect;
    renderer.setPixelRatio(ratio);
    view.resetCamera();
    view.resize();
  }
  return copy;
}

// The part of a look the puzzle is in: [x, y, width, height].
export function bounds(look) {
  const { width, height } = look, { data } = look.getContext('2d').getImageData(0, 0, width, height);
  let left = width, top = height, right = -1, bottom = -1;
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    if (data[(y * width + x) * 4 + 3] < 16) continue;
    if (x < left) left = x;
    if (x > right) right = x;
    if (y < top) top = y;
    bottom = y;
  }
  return right < 0 ? null : [left, top, right - left + 1, bottom - top + 1];
}

// ---------- the poster ----------

export const WIDE = 1080, HIGH = 1440;
const EDGE = 72, CODE = 300;
const LIGHT = '#ffffff', DARK = '#17181c';

// What a poster says and shows. moves: how many; solves: they solve the puzzle; link: null when there is none.
export function posterOf({ start, moves, look, guess }, solves, link, home) {
  const own = link && qrCode(link), n = moves.length;
  return {
    name: t(PUZZLE_LABEL[start.puzzle] || start.puzzle), n: String(n),
    did: t(!solves ? 'hamle sayısı' : n === 1 ? 'hamle ile çözüldü' : 'hamlede çözüldü'),
    guess: guess ? t('tahmini') : '',
    free: t('ücretsiz · çevrimdışı'),
    // A link too long for a code: the code leads to the app.
    see: t(own ? 'Adım adım izlemek için okut' : 'Uygulamayı açmak için okut'),
    code: own || qrCode(home),
    look, box: look && bounds(look),
    tones: tonesOf(start.puzzle),
  };
}

// A canvas does not wait for a font: it is loaded before the first poster (both files: the second letter is in the other one).
// Without it the system's own letters are drawn.
export const fontReady = () => Promise.all([600, 800].map((weight) => document.fonts.load(`${weight} 20px Sora`, 'a\u015f'))).catch(() => {});
const font = (size, weight = 600) => `${weight} ${size}px Sora, ${getComputedStyle(document.documentElement).getPropertyValue('--sans')}`;

// One line of text, made smaller until it fits; its width comes back.
function line(ctx, text, x, y, { size, weight, color, room = 600, align = 'left' }) {
  let s = size;
  for (ctx.font = font(s, weight); s > 12 && ctx.measureText(text).width > room; s -= 2) ctx.font = font(s - 2, weight);
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.fillText(text, x, y);
  return ctx.measureText(text).width;
}

function tile(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

// The puzzle as large as fits in a square around a point. shade: the colour of its shadow.
function puzzle(ctx, card, x, y, side, shade) {
  if (!card.box) return;
  const [bx, by, bw, bh] = card.box, by1 = side / Math.max(bw, bh), w = bw * by1, h = bh * by1;
  ctx.save();
  if (shade) {
    const scale = ctx.getTransform().a; // a shadow does not follow the scale of the drawing
    ctx.shadowColor = shade;
    ctx.shadowBlur = 60 * scale;
    ctx.shadowOffsetY = 40 * scale;
  }
  ctx.drawImage(card.look, bx, by, bw, bh, x - w / 2, y - h / 2, w, h);
  ctx.restore();
}

// The code on white, its squares whole pixels wide and the free edge a camera needs around it.
function code(ctx, card, x, y) {
  const n = card.code.length, cell = Math.floor(CODE / (n + 8)), from = (CODE - n * cell) / 2;
  tile(ctx, x, y, CODE, CODE, 28, LIGHT);
  ctx.fillStyle = '#000000';
  card.code.forEach((row, r) => row.forEach((on, c) => { if (on) ctx.fillRect(x + Math.floor(from) + c * cell, y + Math.floor(from) + r * cell, cell, cell); }));
}

function head(ctx, card, ink) {
  line(ctx, 'Rubik Cube Solver', EDGE, 104, { size: 34, color: ink, room: 460 });
  ctx.globalAlpha = 0.8;
  line(ctx, card.free, WIDE - EDGE, 103, { size: 26, color: ink, room: 440, align: 'right' });
  ctx.globalAlpha = 1;
}

// The puzzle's name, and beside it that it is a guess.
function named(ctx, card, x, y, ink, paper, room = 580) {
  const w = line(ctx, card.name, x, y, { size: 46, color: ink, room: card.guess ? room - 190 : room });
  if (!card.guess) return;
  ctx.font = font(26);
  const wide = Math.min(170, ctx.measureText(card.guess).width) + 36;
  tile(ctx, x + w + 20, y - 38, wide, 46, 23, ink);
  line(ctx, card.guess, x + w + 20 + wide / 2, y - 6, { size: 26, color: paper, room: 170, align: 'center' });
}

// The lower part the styles share.
function foot(ctx, card, ink, paper, number = ink) {
  const y = HIGH - EDGE, room = WIDE - 2 * EDGE - CODE - 40;
  named(ctx, card, EDGE, y - 338, ink, paper, room);
  line(ctx, card.n, EDGE - 6, y - 150, { size: 200, weight: 800, color: number, room });
  line(ctx, card.did, EDGE, y - 74, { size: 46, color: ink, room });
  line(ctx, card.see + ' →', EDGE, y - 8, { size: 27, color: ink, room });
  code(ctx, card, WIDE - EDGE - CODE, y - CODE);
}

const fill = (ctx, color) => { ctx.fillStyle = color; ctx.fillRect(0, 0, WIDE, HIGH); };

// The styles in the order they are offered: [key kept on the device, name, how it is drawn].
export const STYLES = [
  ['color', 'Renkli', (ctx, card) => {
    fill(ctx, card.tones[0]);
    for (const [x, y] of [[780, -150], [-210, 560], [720, 760]]) tile(ctx, x, y, 420, 420, 78, 'rgba(255,255,255,0.09)');
    head(ctx, card, LIGHT);
    puzzle(ctx, card, WIDE / 2, 550, 760, 'rgba(0,0,0,0.42)');
    foot(ctx, card, LIGHT, card.tones[0]);
  }],
  ['night', 'Gece', (ctx, card) => {
    fill(ctx, '#0c0e14');
    const glow = ctx.createRadialGradient(WIDE / 2, 560, 0, WIDE / 2, 560, 480);
    glow.addColorStop(0, card.tones[1] + '90');
    glow.addColorStop(1, card.tones[1] + '00');
    fill(ctx, glow);
    head(ctx, card, '#f3f4f8');
    puzzle(ctx, card, WIDE / 2, 550, 760);
    foot(ctx, card, '#f3f4f8', '#0c0e14', card.tones[1]);
  }],
  ['paper', 'Kâğıt', (ctx, card) => {
    fill(ctx, '#f5f1e8');
    head(ctx, card, DARK);
    puzzle(ctx, card, WIDE / 2, 550, 760, 'rgba(60,40,0,0.32)');
    foot(ctx, card, DARK, '#f5f1e8');
  }],
  ['pastel', 'Pastel', (ctx, card) => {
    fill(ctx, card.tones[2]);
    head(ctx, card, DARK);
    puzzle(ctx, card, WIDE / 2, 550, 760, 'rgba(0,0,0,0.36)');
    foot(ctx, card, DARK, card.tones[2]);
  }],
];

// The poster in one style on a canvas, as wide as asked.
export function drawPoster(canvas, card, style, wide = WIDE) {
  canvas.width = wide;
  canvas.height = Math.round((wide * HIGH) / WIDE);
  const ctx = canvas.getContext('2d');
  ctx.scale(wide / WIDE, wide / WIDE);
  ctx.imageSmoothingQuality = 'high';
  (STYLES.find(([key]) => key === style) || STYLES[0])[2](ctx, card);
}

// ---------- the choice of a style ----------

const KEPT = 'cardStyle';
// The style chosen last on this device, else the first.
export function styleNow() {
  let kept = null;
  try { kept = localStorage.getItem(KEPT); } catch { /* nothing kept */ }
  return STYLES.some(([key]) => key === kept) ? kept : STYLES[0][0];
}

// The styles as small posters to choose from. chosen: told the key of the one pressed.
export function showStyles(box, card, chosen) {
  const now = styleNow();
  box.replaceChildren(...STYLES.map(([key, name]) => {
    const label = document.createElement('label'), input = document.createElement('input'), small = document.createElement('canvas');
    input.type = 'radio';
    input.name = 'card-style';
    input.value = key;
    input.checked = key === now;
    input.addEventListener('change', () => {
      try { localStorage.setItem(KEPT, key); } catch { /* chosen for this time only */ }
      chosen(key);
    });
    small.setAttribute('aria-hidden', 'true');
    drawPoster(small, card, key, 180);
    const text = document.createElement('span');
    text.textContent = t(name);
    label.append(input, small, text);
    return label;
  }));
}

export const pictureOf = (canvas) => new Promise((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('no picture'))), 'image/png'));

// The picture as a file of the device.
export function savePicture(blob, name) {
  const a = document.createElement('a'), url = URL.createObjectURL(blob);
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

export const closeCards = () => { if ($('cards').open) $('cards').close(); };
