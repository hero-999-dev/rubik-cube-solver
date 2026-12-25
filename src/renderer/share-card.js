// The cards of a solution: the puzzle as it stands before the first move, the moves, and the details.
// They are shown when a solution is shared and when a link is opened, and can be saved or sent as one
// picture, drawn on this device.
import { t } from './i18n.js';
import { $, PUZZLE_LABEL, view, cube } from './state.js';

const SIDE = 480; // the pixels of one look at the puzzle
const MANY = 400; // so many moves are written on the card; the rest are counted

// The puzzle on screen from the front and from behind, so that no side of it is left out. Drawn with
// the stage's own renderer: a drawing is lost once the browser has shown it, so each look is copied at once.
export function looksNow() {
  if (view.cube !== cube) return [];
  const { renderer, camera } = view, ratio = renderer.getPixelRatio(), fov = camera.fov, aspect = camera.aspect;
  const looks = [];
  try {
    renderer.setPixelRatio(1);
    renderer.setSize(SIDE, SIDE, false);
    camera.fov = view.baseFov;
    camera.aspect = 1;
    camera.updateProjectionMatrix();
    for (const back of [false, true]) {
      view.resetCamera(back);
      if (view.instanced) view.placeInstances();
      renderer.render(view.scene, camera);
      const copy = document.createElement('canvas');
      copy.width = copy.height = SIDE;
      copy.getContext('2d').drawImage(renderer.domElement, 0, 0, SIDE, SIDE);
      looks.push(copy);
    }
  } finally {
    camera.fov = fov;
    camera.aspect = aspect;
    renderer.setPixelRatio(ratio);
    view.resetCamera();
    view.resize();
  }
  return looks;
}

const add = (to, tag, className, text) => {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  to.appendChild(el);
  return el;
};

// What the cards say, the same on the page and in the picture. notes: lines for the details, empty ones left out.
export function cardWords({ start, moves, stages, stageName, hold, guess, notes = [] }) {
  return {
    puzzle: t(PUZZLE_LABEL[start.puzzle] || start.puzzle),
    hold,
    count: t('{n} hamle', { n: moves.length }),
    moves: moves.slice(0, MANY).join('  '),
    rest: moves.length > MANY ? t('… ve {n} hamle daha', { n: moves.length - MANY }) : '',
    stages: stages.filter((st) => st.count).map((st) => [stageName(st.label), st.count]),
    notes: [guess, ...notes].filter(Boolean),
  };
}

// The three cards on the page.
export function showCards(box, words, looks) {
  const card = (name) => {
    const el = document.createElement('section');
    el.className = 'card';
    add(el, 'h3', '', name);
    return el;
  };
  const first = card(words.puzzle);
  const pictures = add(first, 'div', 'looks');
  pictures.setAttribute('role', 'img');
  pictures.setAttribute('aria-label', t('Bulmaca önden ve arkadan'));
  pictures.append(...looks);
  add(first, 'p', 'muted', words.hold);

  const second = card(t('Çözüm'));
  add(second, 'p', 'count', words.count);
  const list = add(second, 'p', 'moves', words.moves);
  list.tabIndex = 0; // a long list is scrolled with the keys too
  if (words.rest) add(second, 'p', 'muted', words.rest);

  const third = card(t('Detaylar'));
  const table = add(third, 'dl');
  for (const [name, n] of words.stages) { add(table, 'dt', '', name); add(table, 'dd', '', String(n)); }
  for (const text of words.notes) add(third, 'p', 'muted', text);
  if (!words.stages.length && !words.notes.length) third.hidden = true;
  box.replaceChildren(first, second, third);
}

// ---------- the picture ----------

const WIDE = 1080, EDGE = 48, PAD = 40, GAP = 28, INNER = WIDE - 2 * (EDGE + PAD);

// The cards under one another in one picture, in the colours of the page. foot: where the app is found.
export function cardPicture(words, looks, foot) {
  const css = getComputedStyle(document.documentElement), tone = (name) => css.getPropertyValue(name).trim();
  const sans = tone('--sans'), mono = tone('--mono');
  const canvas = document.createElement('canvas'), ctx = canvas.getContext('2d');
  // Text broken into lines that fit; a word too long for a line stays whole.
  const lines = (text, font, by = ' ') => {
    ctx.font = font;
    const out = [];
    let line = '';
    for (const word of text.split(by)) {
      const longer = line ? line + by + word : word;
      if (line && ctx.measureText(longer).width > INNER) { out.push(line); line = word; } else line = longer;
    }
    return line ? [...out, line] : out;
  };
  const H = `600 34px ${sans}`, BIG = `700 60px ${sans}`, BODY = `400 28px ${sans}`;
  // Many moves are written smaller.
  const size = words.moves.length > 1400 ? 20 : words.moves.length > 500 ? 26 : 36, MOVES = `600 ${size}px ${mono}`;
  // Each card as its rows: how high, and how drawn at a height y.
  const text = (list, font, color, step) => list.map((line) => [step, (x, y) => { ctx.font = font; ctx.fillStyle = tone(color); ctx.fillText(line, x, y + step * 0.75); }]);
  const look = (INNER - 24) / 2;
  const cards = [
    [...text([words.puzzle], H, '--text', 52),
      ...(looks.length ? [[look + 12, (x, y) => looks.forEach((c, i) => ctx.drawImage(c, x + i * (look + 24), y, look, look))]] : []),
      ...text(lines(words.hold, BODY), BODY, '--muted', 40)],
    [...text([t('Çözüm')], H, '--text', 52), ...text([words.count], BIG, '--ok', 84),
      ...text(lines(words.moves, MOVES, '  '), MOVES, '--text', size * 1.45), ...text(words.rest ? [words.rest] : [], BODY, '--muted', 40)],
    [...text([t('Detaylar')], H, '--text', 56),
      ...words.stages.map(([name, n]) => [44, (x, y) => {
        ctx.font = BODY;
        ctx.fillStyle = tone('--soft');
        ctx.fillText(name, x, y + 32, INNER - 120);
        ctx.fillStyle = tone('--text');
        ctx.textAlign = 'right';
        ctx.fillText(String(n), x + INNER, y + 32);
        ctx.textAlign = 'left';
      }]),
      ...words.notes.flatMap((note) => text(lines(note, BODY), BODY, '--muted', 40))],
  ].filter((rows, i) => i < 2 || rows.length > 1);
  const high = (rows) => rows.reduce((sum, [h]) => sum + h, 2 * PAD - 8);
  canvas.width = WIDE;
  canvas.height = Math.ceil(EDGE + cards.reduce((sum, rows) => sum + high(rows) + GAP, 0) + 64);
  ctx.fillStyle = tone('--bg');
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  let top = EDGE;
  for (const rows of cards) {
    ctx.beginPath();
    ctx.roundRect(EDGE, top, WIDE - 2 * EDGE, high(rows), 28);
    ctx.fillStyle = tone('--panel');
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = tone('--line');
    ctx.stroke();
    let y = top + PAD;
    for (const [h, draw] of rows) { draw(EDGE + PAD, y); y += h; }
    top += high(rows) + GAP;
  }
  ctx.font = `400 26px ${sans}`;
  ctx.fillStyle = tone('--muted');
  ctx.textAlign = 'center';
  ctx.fillText('Rubik Cube Solver · ' + foot, WIDE / 2, top + 28, WIDE - 2 * EDGE);
  return new Promise((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('no picture'))), 'image/png'));
}

// The picture as a file of the device.
export function savePicture(blob, name) {
  const a = document.createElement('a'), url = URL.createObjectURL(blob);
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

export const closeCards = () => { if ($('cards').open) $('cards').close(); };
