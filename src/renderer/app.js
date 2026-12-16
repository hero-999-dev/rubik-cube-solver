import { Cube, FACES, DEFAULT_COLORS, parseMove, parseMoves, invertMove, scramble, faceCell } from '../core/cube.js';
import { readMirror, withMiddles } from '../core/mirror.js';
import { findFace, findStickers } from '../core/stickers.js';
import { faceColors, nameColors, sideOf, colourKinds } from '../core/colors.js';
import { rotateFace, isValid, colorCounts } from '../core/validate.js';
import { PATTERNS } from '../core/patterns.js';
import { SHAPES } from '../core/shapes.js';
import { TWISTY, Twisty, levelOf } from '../core/twisty.js';
import { photoModel, canRead } from '../core/layout.js';
import { undoMoves } from '../core/rewind.js';
import { shortPayload } from '../core/short.js';
import { readShot, fromReads, readPhotos, photoKinds } from '../core/shots.js';
import { readPictureCube, picturesFrom, demoPictures, stickersNow, findPictureFace, faceGrid, faceFits, facePicture } from '../core/picture.js';
import { Vector3 } from 'three';
import { CubeView, COLOR_HEX } from './view3d.js';
import { NetView, hasNet, stickerAt, slotOf, slotFacelets } from './net.js';
import { repaint, paintable, colorsOf, netStickerOf } from '../core/unfold.js';
import { reachable } from '../core/reach.js';
import { LANGS, getLang, setLang, t, maybe, translatePage, missingIn } from './i18n.js';
import { createTimer } from './timer.js';
import { createLearn } from './learn.js';

const rcs = window.rcs;
const $ = (id) => document.getElementById(id);
// The language is the one chosen in the settings; until one is chosen the app speaks Turkish.
setLang(localStorage.getItem('lang'));
// Dark or light, as last chosen in Settings; dark when nothing was chosen.
// Dark, warm light, and white (the first light theme).
const THEMES = ['dark', 'light', 'white'];
const setTheme = (theme) => { document.documentElement.dataset.theme = THEMES.includes(theme) ? theme : 'dark'; };
setTheme(localStorage.getItem('theme'));
translatePage(document);
// The puzzles in the order of the list at the top left, those that are alike under one heading.
const PUZZLE_GROUPS = [
  ['NxN küpler', ['2x2', '3x3', '4x4', '5x5', '6x6', '7x7', '8x8', '9x9', '10x10', '11x11', '12x12', '13x13', '14x14', '15x15', '16x16', '17x17', '18x18', '19x19', '20x20', '21x21']],
  ['3x3 türleri', ['void', 'super', 'picture']],
  ['Ayna küpler', ['mirror2', 'mirror', 'mirror4', 'mirror5']],
  ['Şekil modları', ['fisher', 'fisher4', 'axis', 'morphix', 'pyramorphix', 'octa', 'barrel', 'dodeca2']],
  ['Küboidler', ['floppy', 'tower', 'domino', 'cuboid334', 'cuboid344']],
  ['Pyraminx ailesi', ['minipyraminx', 'pyraminx', 'masterpyraminx', 'professorpyraminx']],
  ['Skewb ailesi', ['skewb', 'diamond', 'ultimate']],
  ['Köşeden dönenler', ['dino', 'dino4', 'redi', 'fadi', 'fto']],
  ['Megaminx ailesi', ['kilominx', 'megaminx', 'gigaminx', 'teraminx', 'crystal']],
  ['Square-1 ailesi', ['square0', 'square1', 'square2']],
];
// A puzzle no heading names yet goes under the last one, so that none is ever missing from the list.
{
  const named = new Set(PUZZLE_GROUPS.flatMap(([, list]) => list));
  PUZZLE_GROUPS[PUZZLE_GROUPS.length - 1][1].push(...[...Object.keys(SHAPES), ...Object.keys(TWISTY)].filter((k) => !named.has(k)));
}
const PUZZLES = PUZZLE_GROUPS.flatMap(([, list]) => list);
const PUZZLE_LABEL = { mirror: 'Mirror', void: 'Void', super: 'Süper 3x3', picture: 'Resimli küp' };
for (const [name, shape] of Object.entries({ ...SHAPES, ...TWISTY })) PUZZLE_LABEL[name] = shape.label;
// Kinds of 3x3 other than the plain one; shapes bring their own size.
// A picture cube is a super cube that shows pictures (cube.pictures) in place of colours and arrows.
const KIND = { mirror: 'mirror', void: 'void', super: 'super', picture: 'super' };
// Puzzles whose centre pieces show which way they are turned.
// A bigger mirror cube is not one of them: its centres of one face look alike and may change places.
const twisted = () => (cube.n === 3 && cube.kind === 'super') || (!!SHAPES[cube.kind] && !(SHAPES[cube.kind].metal && cube.n > 3));
const COLOR_NAME = { W: 'Beyaz', Y: 'Sarı', R: 'Kırmızı', O: 'Turuncu', G: 'Yeşil', B: 'Mavi' };
// The palette also has the colours of puzzles with more than six (Megaminx, Diamond, Barrel…).
const PAINT_NAME = { ...COLOR_NAME, P: 'Mor', K: 'Pembe', C: 'Turkuaz', L: 'Açık yeşil', E: 'Gri', N: 'Krem' };
const FACE_NAME = { U: 'Üst', D: 'Alt', R: 'Sağ', L: 'Sol', F: 'Ön', B: 'Arka' };
const FACE_FROM = { U: 'Üstten', D: 'Alttan', R: 'Sağdan', L: 'Soldan', F: 'Önden', B: 'Arkadan' };
const FACE_ACC = { U: 'Üst yüzü', D: 'Alt yüzü', R: 'Sağ yüzü', L: 'Sol yüzü', F: 'Ön yüzü', B: 'Arka yüzü' };

const view = new CubeView($('view3d'));
const net = new NetView($('net-svg'));
let puzzle = '3x3';
let cube = null;
let solution = null; // { moves, stages, at } — at = how many moves are already on the cube
let playing = false;
let paint = null;
let queue = Promise.resolve();
let lastNote = '';
let testing = false; // the self-test is running: the user's own keys and clicks are left out
let shown = ['net', 'both'].includes(localStorage.getItem('view')) ? localStorage.getItem('view') : '3d'; // what the stage shows
let picked = null; // mirror cube laid flat: the facelet clicked first, whose piece is the chosen one
let timer = null; // the speedcubing timer (timer.js); while it is open the stage shows its scrambled puzzle
let learn = null; // the lessons (learn.js); while one is open the stage shows the lesson's puzzle

// ---------- the cube laid flat ----------

const NET_NOTE = {
  nxn: 'Aşağıdan bir renk seç, sonra kareye tıkla: 3D küp de aynı anda boyanır.',
  mirror: 'İki parçaya sırayla tıkla: yer değiştirirler. Aynı parçaya iki kez tıkla: yerinde döner. Açık renk = yüksek parça.',
  void: 'Küpün altı yüzü düz serilmiş hali; küpü çevirdikçe değişir.',
  super: 'Küpün altı yüzü düz serilmiş hali; küpü çevirdikçe değişir.',
  picture: 'Küpün altı yüzü düz serilmiş hali; her karede o an orada duran resim parçası görünür.',
  pasted: 'Fotoğraflardan kesilen yüzler, verildikleri sırayla: ön, üst, sağ, alt, sol, arka. Altı yüz okununca küp gerçek dizilimiyle kurulur.',
  twisty: 'Bulmacanın yüzleri düz serilmiş hali; bulmacayı çevirdikçe değişir.',
  shape: 'Çözülmüş şeklin yüzleri düz serilmiş hali. Bulmaca şekil değiştirdiğinde her yerde, oraya gelen parçanın o yöne bakan rengi gösterilir; gri = parçanın kapatmadığı yer.',
  metal: 'Bulmacanın yüzleri düz serilmiş hali; açık renk = yüksek parça.',
  square1: 'Üstte: üst katman yukarıdan, alt katman aşağıdan bakılarak. Altta: yanlar bir şerit hâlinde, arkadan başlayıp soldan, önden ve sağdan dolaşarak.',
};
const VIEW_TITLE = { net: 'Yalnızca küpün düz serilmiş hali', both: '3D küp ile açılımı yan yana' };

// The stage shows what was chosen; a puzzle that does not unfold into six squares is shown in 3D.
const noteOf = (c) => (c.pasted ? 'pasted' : c.pictures ? 'picture' : c.twisty ? (c.def.square1 || c.def.layers ? 'square1' : 'twisty') : SHAPES[c.kind] ? (SHAPES[c.kind].metal ? 'metal' : 'shape') : c.kind);
// A puzzle no turns can reach (read wrong from photos, or painted so) says so above its net, and on
// a plain cube which colours do not add up when that is the reason.
let reachMemo = { key: null, text: '' };
function reachNote() {
  const key = cube.kind + cube.n + ':' + (cube.twisty ? cube.state.join() : cube.kind === 'nxn' ? cube.facelets().join('') : cube.cubies.map((c) => c.m.join()).join('|'));
  if (reachMemo.key === key) return reachMemo.text;
  let text = '';
  if (reachable(cube) === false) {
    const want = cube.kind === 'nxn' ? cube.n * cube.n : 0;
    const off = want ? Object.entries(colorCounts(cube.facelets())).filter(([, k]) => k !== want) : [];
    text = off.length
      ? t('Renk sayıları tutmuyor: {list}. Her renkten {n} kare olmalı.', { list: off.map(([c, k]) => t(PAINT_NAME[c] || c) + ' ' + k).join(', '), n: want })
      : t('Bu dizilim hiçbir hamleyle çözülemez: bir parça ters dönmüş ya da iki parça yer değiştirmiş olabilir.');
  }
  reachMemo = { key, text };
  return text;
}

function drawNet() {
  const can = hasNet(cube), mode = can ? shown : '3d';
  $('stage').dataset.view = mode;
  for (const b of $('views').children) {
    b.setAttribute('aria-checked', String(b.dataset.view === mode));
    b.disabled = !can && b.dataset.view !== '3d';
    if (b.dataset.view !== '3d') b.title = t(can ? VIEW_TITLE[b.dataset.view] : 'Bu bulmacanın düz açılımı yok');
  }
  $('net').hidden = mode === '3d';
  if (mode === '3d') return;
  $('net-note').textContent = t(NET_NOTE[noteOf(cube)]) + (cube.kind !== 'nxn' && cube.kind !== 'mirror' && !cube.pictures && paintable(cube) ? ' ' + t('Aşağıdan bir renk seç, sonra açılımda ya da 3D görünümde bir kareye tıkla: o rengi taşıyan parça oraya gelir, bulmaca çözülebilir kalır.') : '');
  const warn = reachNote();
  if (warn) $('net-note').textContent += ' ⚠ ' + warn;
  net.draw(cube, picked === null ? [] : slotFacelets(slotOf(picked)));
}

function setView(mode) {
  shown = mode;
  localStorage.setItem('view', mode);
  picked = null;
  drawNet();
}

// Whatever redraws the 3D cube redraws the flat one too.
const sync3d = view.sync.bind(view);
view.sync = () => { sync3d(); drawNet(); };

const nudgePalette = () => {
  $('palette').classList.remove('nudge');
  requestAnimationFrame(() => $('palette').classList.add('nudge'));
};
let noteBack = null;
// Any puzzle but the plain and mirror cubes: the piece with the colour is put there, so that the
// puzzle stays one turns can solve where it can (see repaint in core/unfold.js).
const piecePaint = () => cube.twisty || (cube.kind !== 'nxn' && cube.kind !== 'mirror' && !cube.pictures && paintable(cube));
const paintSticker = (sticker) => {
  if (!paint) { nudgePalette(); return; }
  if (!sticker || sticker.color === paint) return;
  const target = cube;
  queue = queue.then(() => view.dragDone).then(() => {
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
    const after = keepOf(cube);
    putBack(before);
    remember();
    putBack(after);
    closeSolution();
  });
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
  if (a.length !== b.length) { picked = i; drawNet(); return; }
  const target = cube, inPlace = slotOf(picked) === slotOf(i);
  picked = null;
  queue = queue.then(() => view.dragDone).then(() => {
    if (cube !== target) return;
    remember();
    const before = cube.facelets('face'), letters = before.slice();
    if (inPlace) b.forEach((x, k) => { letters[x] = before[b[(k + b.length - 1) % b.length]]; });
    else a.forEach((x, k) => { letters[x] = before[b[k]]; letters[b[k]] = before[x]; });
    closeSolution();
    try { cube.setHomes(letters); } catch { cube.setHomes(before); }
    view.sync();
  });
};

// ---------- cube ----------

// The pictures a picture cube shows: those of the cube read last from photos, and until one is read
// six pictures drawn by the app.
let pictureSet = null;
// A puzzle of the kind named, solved.
const freshPuzzle = (name) => {
  const made = TWISTY[name] ? new Twisty(name) : SHAPES[name] ? new Cube(SHAPES[name].n, name) : KIND[name] ? new Cube(3, KIND[name]) : new Cube(parseInt(name, 10));
  if (name === 'picture') made.pictures = pictureSet ||= demoPictures();
  return made;
};

// made: a cube kept by undo, put back as it is (and not kept again).
function setPuzzle(name, made) {
  if (cube && !made) remember();
  puzzle = name;
  cube = made || freshPuzzle(name);
  queue = Promise.resolve();
  picked = null;
  view.setCube(cube);
  closeSolution();
  for (const b of $('puzzles').querySelectorAll('button')) b.setAttribute('aria-selected', String(b.dataset.puzzle === name));
  namePick();
  wideTurns = 0;
  buildTurnButtons();
  // The short search's tables are made now, so the first «Çöz» does not wait for them.
  if (window.rcs && rcs.short) rcs.short({ ...shortPayload(cube), warm: true });
  $('palette').style.visibility = !cube.pictures && (cube.kind === 'nxn' || paintable(cube)) ? 'visible' : 'hidden';
  showPalette();
  buildMethods();
  const half = Math.floor(cube.n / 2);
  $('layer-row').hidden = half < 2;
  $('layer').replaceChildren(...Array.from({ length: half }, (_, i) => new Option(String(i + 1), String(i + 1))));
  $('wide').checked = false;
  layerHelp();
  if (timer) timer.puzzleChanged();
  if (learn) learn.puzzleChanged();
  // Photos already waiting get the face lists of a cube, or lose them for a puzzle read whole.
  if (pending.length) renderTray();
}

// The line under Katman / geniş: what the turn keys do now, with R as the example.
function layerHelp() {
  const d = Number($('layer').value) || 1;
  $('layer-help').hidden = $('layer-row').hidden;
  $('layer-help').textContent = d === 1
    ? t('Katman 1: tuşlar dış yüzü çevirir. Büyük bir sayı seçersen içteki dilim döner; «geniş» ile dıştan o katmana kadar hepsi birlikte döner.')
    : $('wide').checked
      ? t('Tuşlar dıştaki {d} katmanı birlikte çevirir: R → sağdaki {d} katman ({d}Rw).', { d })
      : t('Tuşlar yalnızca dıştan {d}. katmanı çevirir, dış yüz yerinde kalır: R → sağdan {d}. dilim ({d}R).', { d });
}
$('layer').addEventListener('change', layerHelp);
$('wide').addEventListener('change', layerHelp);

// ---------- undo ----------
// Each change the user makes to the cube (a turn, a pull with the mouse, paint, scramble, reset,
// another puzzle, a cube built from photos, the start of a solution) keeps how the cube stood before
// it, so a slip can be taken back (Geri al) and put again (İleri al).
const UNDO_MOST = 200;
const undoLists = { back: [], ahead: [] };
const keepOf = (c) => ({
  puzzle, cube: c, key: c.cubies.map((p) => String(p.m) + '/' + p.r + p.stickers.map((st) => st.color).join('')).join('|'),
  pieces: c.cubies.map((p) => ({ m: Array.isArray(p.m) ? p.m.slice() : p.m, r: p.r, colors: p.stickers.map((st) => st.color) })),
});
function showUndo() {
  $('undo').disabled = !undoLists.back.length;
  $('redo').disabled = !undoLists.ahead.length;
}
// Keeps the cube as it stands now; nothing is kept twice in a row, and a new change ends what could be put again.
function remember() {
  const k = keepOf(cube), top = undoLists.back.at(-1);
  if (!top || top.cube !== k.cube || top.key !== k.key) {
    undoLists.back.push(k);
    if (undoLists.back.length > UNDO_MOST) undoLists.back.shift();
  }
  undoLists.ahead.length = 0;
  showUndo();
}
// The same, once the turns already waiting are done: the change about to be queued starts from there.
const rememberLater = () => { queue = queue.then(() => view.dragDone).then(remember); };
function putBack(k) {
  if (cube !== k.cube) setPuzzle(k.puzzle, k.cube);
  if (cube.twisty) cube.setState(k.pieces.map((p) => p.r));
  else cube.cubies.forEach((p, i) => {
    p.m = k.pieces[i].m.slice();
    p.stickers.forEach((st, j) => { st.color = k.pieces[i].colors[j]; });
  });
  picked = null;
  view.sync();
}
// way 'back' undoes the last change, 'ahead' puts back the last one undone.
function undo(way) {
  queue = queue.then(() => view.dragDone).then(() => {
    const from = undoLists[way], to = undoLists[way === 'back' ? 'ahead' : 'back'];
    const k = from.pop();
    if (!k) return;
    to.push(keepOf(cube));
    closeSolution();
    putBack(k);
    showUndo();
  }).catch((err) => console.error(err));
  return queue;
}

// How long one step of the answer takes, in ms: the slider is the speed, so further right is shorter.
const pace = () => 1020 - Number($('speed').value);

// Every turn goes through one queue, so animations never overlap.
function turn(text, ms = pace() * 0.6) {
  const target = cube;
  queue = queue.then(() => {
    if (cube !== target) return undefined;
    const move = target.twisty ? target.parse(text) : parseMove(text, target.n);
    // The timer's puzzle is on the stage: the turn is made on the cube alone, seen when the timer closes.
    if (view.cube !== target) { if (!target.allowed || target.allowed(move)) target.applyParsed(move); return undefined; }
    return view.animate(move, ms);
  }).catch((err) => console.error(err));
  return queue;
}

function userTurn(face, suffix) {
  const depth = $('layer-row').hidden ? 1 : Number($('layer').value);
  const text = 'MES'.includes(face) ? face : depth === 1 ? face : depth + face + ($('wide').checked ? 'w' : '');
  closeSolution();
  rememberLater();
  turn(text + suffix);
}

// A random run of moves for the puzzle on screen.
const randomMoves = (length) => (cube.twisty ? cube.scramble(length) : scramble(cube.n, length));

function doScramble() {
  closeSolution();
  rememberLater();
  for (const m of randomMoves()) turn(m, 70);
  return queue;
}

function doReset() {
  closeSolution();
  rememberLater();
  queue = queue.then(() => view.dragDone).then(() => { cube.reset(); view.sync(); view.resetCamera(); });
  return queue;
}

// One column per turn: as written, its opposite, its half. A puzzle's column holds the turns it has,
// and the columns share the width and the height of the row between them.
const deepest = () => (cube.twisty ? Math.max(...Object.values(cube.def.turns).map(levelOf)) : 0);
let wideTurns = 0; // how deep the keys of a puzzle with wide turns go: 0 the outside alone
function buildTurnButtons() {
  $('turns').classList.remove('many', 'long');
  $('turns').style.gridTemplateColumns = '';
  const column = (buttons) => { const box = document.createElement('div'); box.append(...buttons); return box; };
  const button = (text, act) => {
    const b = document.createElement('button');
    b.textContent = text;
    b.title = describe(text);
    b.addEventListener('click', act);
    return b;
  };
  if (cube.twisty && cube.def.square1) {
    // Square-1: the top, the bottom (30° and 90° either way) and «/».
    $('turns').replaceChildren(...[['(1,0)', '(-1,0)', '(3,0)', '(-3,0)'], ['(0,1)', '(0,-1)', '(0,3)', '(0,-3)'], ['/']]
      .map((texts) => column(texts.map((text) => button(text, () => { closeSolution(); turn(text); })))));
    return;
  }
  if (cube.twisty) {
    // A puzzle with wide turns (Gigaminx) shows one depth at a time; the «w» key at the end goes
    // one deeper each time (Teraminx: U, Uw, 3Uw) and back to the outside after the deepest.
    const most = deepest(), many = most > 0, wide = many ? Math.min(wideTurns, most) : 0;
    const shown = Object.entries(cube.def.turns).filter(([, def]) => levelOf(def) === wide);
    $('turns').classList.toggle('many', many);
    $('turns').classList.toggle('long', wide > 0 && shown.length > 8);
    $('turns').replaceChildren(...shown.map(([key, def]) => column(
      [[1, ''], [-1, "'"], [2, '2'], [-2, "2'"]].filter(([step]) => def.steps.includes(step))
        .map(([, suffix]) => button(key + suffix, () => { closeSolution(); turn(key + suffix); })))));
    if (many) {
      const key = button((wide > 1 ? /^\d*/.exec(shown[0][0])[0] : '') + 'w', () => { wideTurns = wide < most ? wide + 1 : 0; buildTurnButtons(); });
      key.title = t('Dış yüzden seçilen katmana kadar hepsi birlikte döner');
      key.setAttribute('aria-pressed', String(wide > 0));
      key.classList.toggle('on', wide > 0);
      $('turns').append(column([key]));
      $('turns').style.gridTemplateColumns = `repeat(${$('turns').children.length - 1}, minmax(var(--turn-min, 0px), 1fr)) 34px`;
    }
    return;
  }
  const faces = [...FACES];
  if (cube.n % 2 === 1) faces.push('M', 'E', 'S');
  $('turns').replaceChildren(...faces.map((f) => column(['', "'", '2'].map((s) => button(f + s, () => userTurn(f, s))))));
}

// ---------- solving ----------

const MIDDLE = {
  M: 'Sağ ile sol arasındaki orta katmanı, sol yüze bakarak {how}',
  E: 'Üst ile alt arasındaki orta katmanı, alt yüze bakarak {how}',
  S: 'Ön ile arka arasındaki orta katmanı, ön yüze bakarak {how}',
};
function describe(move) {
  if (cube.twisty) return cube.describe(move, t);
  const m = /^(\d*)([URFDLBMES])(2|')?$/.exec(move);
  if (!m) return move;
  const how = m[3] === '2' ? t('yarım tur çevir (180°)')
    : t(m[3] ? 'saat yönünün tersine çevir ({d}°)' : 'saat yönünde çevir ({d}°)', { d: 90 });
  if (MIDDLE[m[2]]) return t(MIDDLE[m[2]], { how });
  if (m[1] && m[1] !== '1') return t('{from} {n}. katmanı, o yüze bakarak {how}', { from: t(FACE_FROM[m[2]]), n: m[1], how });
  return t('{what} {how}', { what: t(FACE_ACC[m[2]]), how });
}

// The ways of solving that fit the cube on screen. keep: the way chosen stays the chosen one.
function buildMethods(keep) {
  // On a 3x3 the way a person learns comes first, so it is the one chosen: the shortest way is a
  // computer's answer that nobody can do again by heart.
  const short = ['short', cube.n > 3 ? 'Parça parça çöz' : 'En kısa yol'];
  const options = cube.n === 3
    ? [['layers', 'Katman katman (başlangıç yöntemi)'], short, ['cross', 'Yalnızca alt artı'],
      ['first', 'Yalnızca alt katman'], ['f2l', 'Yalnızca ilk iki katman']]
    : [short];
  const patterns = Object.entries(PATTERNS)
    .filter(([key, p]) => p.sizes(cube.n) && (cube.kind === 'nxn' || (cube.kind === 'void' && key === 'checker')));
  const chosen = $('method').value;
  $('method').replaceChildren(...options.map(([value, text]) => new Option(t(text), value)),
    ...patterns.map(([key, p]) => new Option(t('Desen: {name}', { name: t(p.label) }), 'pattern:' + key)));
  if (keep) $('method').value = chosen;
}

function holdText() {
  if (cube.kind !== 'nxn' || cube.n % 2 === 0) return t('Küpü ekrandaki gibi tut');
  const f = cube.facelets();
  const a = cube.n * cube.n, mid = (a - 1) / 2;
  return t('Küpü böyle tut — üstte {up}, önde {front} merkez', { up: t(COLOR_NAME[f[mid]]), front: t(COLOR_NAME[f[2 * a + mid]]) });
}

// Where every piece stands and what colours it carries, as one text.
const stateKey = () => cube.cubies.map((c) => c.m.join() + c.stickers.map((st) => st.color).join('')).join('|');

// ---------- the way back ----------
// The moves made on the puzzle on screen since it was last solved (keys, pulls, scramble, steps of
// an answer). Anything else that changes it (paint, photos, undo, reset) breaks the line, seen by its
// state no longer being the one the last move left. A few turns from solved are then solved by
// undoing them, where a solver would give a big cube hundreds of moves.
let trail = null; // { cube, moves, key }
for (const Kind of [Cube, Twisty]) {
  const own = Kind.prototype.applyParsed;
  Kind.prototype.applyParsed = function applyParsed(move) {
    if (this !== cube) return own.call(this, move);
    const key = stateKey();
    if (!trail || trail.cube !== this || trail.key !== key) trail = this.isSolved() ? { cube: this, moves: [], key } : null;
    const out = own.call(this, move);
    if (trail) {
      trail.moves.push(move);
      trail.key = stateKey();
      if (trail.moves.length > 3000) trail = null;
    }
    return out;
  };
}
const wayBack = () => {
  if (!trail || trail.cube !== cube || trail.key !== stateKey()) return null;
  try { return undoMoves(cube, trail.moves); } catch { return null; }
};

// choice: a value of the #method list ('short', 'layers', 'cross', 'first', 'f2l', 'pattern:<name>');
// without one the list's own choice is taken.
async function solve(choice) {
  await queue;
  closeSolution();
  const picked = typeof choice === 'string' ? choice : $('method').value;
  if (![...$('method').options].some((o) => o.value === picked)) {
    note(t('Bu çözüm yolu {name} küpünde yok. Çöz düğmesinin yanındaki listede olanlar geçerli.', { name: maybe(PUZZLE_LABEL[puzzle] || puzzle) }));
    return false;
  }
  $('method').value = picked;
  const pattern = picked.startsWith('pattern:') ? picked.slice(8) : '';
  const method = pattern ? 'short' : picked;
  // A cube that only shows faces cut from photos is not one that was read: there is nothing to solve yet.
  if (cube.pasted) { note(t('Küpte şimdilik fotoğraflardan kesilen yüzler duruyor ({n}/6); çözüm bulunamaz. Altı yüz de eklenip okununca küp gerçek dizilimiyle kurulur ve çözülebilir.', { n: cube.pasted })); return false; }
  if (cube.isSolved() && !pattern) { note(t('Küp zaten çözülmüş.')); return false; }
  // A puzzle no turns can reach is told so at once, not after a long search (core/reach.js).
  if (!pattern && reachable(cube) === false) { note(t('Bu dizilim gerçek bir küpte oluşamaz: en az bir kare yanlış. Alttaki renklerden birini seçip yanlış karelere tıklayarak düzelt ya da daha net fotoğraf gönder.')); return false; }
  // A big cube is solved by following its pieces. One that was painted or built from photos has
  // only its colours to go by: the solver tells the pieces from them.
  const painted = cube.kind === 'nxn' && cube.n > 3 && cube.cubies.some((c) => c.stickers.some((st) => st.color !== DEFAULT_COLORS[st.face]));
  const asked = cube, before = stateKey();
  // The shortest answer asked for, and the moves made since solved are known: undoing them is the
  // answer on a big cube, and on a small one or a twisty puzzle when it is shorter than the solver's.
  const back = method === 'short' && !pattern ? wayBack() : null;
  const ask = () => rcs.solve(cube.twisty ? { twisty: cube.kind, state: cube.state } : {
    n: cube.n,
    colors: cube.n <= 3 ? cube.facelets(cube.kind === 'nxn' ? 'color' : 'face') : painted ? cube.facelets() : undefined,
    cubies: (cube.n > 3 && !painted) || twisted() ? cube.cubies.map((c) => c.m) : undefined,
    method, pattern, twists: twisted(),
  });
  const asking = back && back.length && !cube.twisty && cube.n > 3 ? null : ask();
  // Moves not known (photos, paint) or many: a short search of about a second, in a process of its
  // own while the solver works. A light mix then comes back in as few turns, where the big solvers
  // give hundreds.
  const looking = method === 'short' && !pattern && (!back || back.length > 3) && rcs.short
    ? rcs.short({ ...shortPayload(cube), options: { ms: 1000 } }) : null;
  let r = asking ? await asking : null;
  const found = looking ? await looking : null;
  const near = found && found.moves;
  const rewound = !!(back && back.length && (!r || !r.ok || back.length < r.moves.length) && !(near && near.length < back.length));
  if (rewound) r = { ok: true, moves: back, stages: [] };
  const searched = !rewound && !!(near && near.length && (!r || !r.ok || near.length < r.moves.length));
  if (searched) r = { ok: true, moves: near, stages: [] };
  // The answer is for the cube as it stood when asked; a turn made while waiting makes it wrong.
  await queue;
  await view.dragDone;
  if (cube !== asked || stateKey() !== before) {
    note(t('Çözüm hesaplanırken küp değişti. Yeniden «Çöz»e bas.'));
    return false;
  }
  if (!r.ok) {
    note(r.error === 'unreachable'
      ? t('Bu dizilim gerçek bir küpte oluşamaz: en az bir kare yanlış. Alttaki renklerden birini seçip yanlış karelere tıklayarak düzelt ya da daha net fotoğraf gönder.')
      : t('Çözücü hata verdi: {error}', { error: r.error }));
    return false;
  }
  if (!r.moves.length) { note(t('Bu hedef zaten tamam; yapılacak hamle yok.')); return false; }
  remember();
  solution = { moves: r.moves, stages: r.stages || [], at: 0 };
  view.resetCamera();
  $('hold').textContent = holdText();
  $('hold').hidden = false;
  $('solution').hidden = false;
  renderSolution();
  const stages = solution.stages.length > 1
    ? '\n' + t('Aşamalar: {list}', { list: solution.stages.map((st) => stageName(st.label) + ' ' + st.count).join(' · ') }) : '';
  // An answer alone teaches nothing: the lesson of this puzzle is one press away from it.
  const teachable = !pattern && learn.has();
  const said = note(t('Hazır: {n} hamle.', { n: r.moves.length }) + stages
    + (rewound ? '\n' + t('Bunlar çözülmüş hâlinden beri yapılan hamlelerin tersi: en kısa yol onları geri almak.') : '')
    + (searched ? '\n' + t(found.shortest ? 'Kısa bir aramayla bulundu: bundan az hamleli yol yok.' : 'Kısa bir aramayla bulundu.') : '') + (r.moves.length <= 80 ? '\n' + r.moves.join(' ') : '') + '\n\n'
    + t('{hold}, sonra soldaki ▶ ile adım adım ilerle. Her hamlede yüze karşıdan baktığını düşün: saat yönü ona göre.', { hold: holdText() })
    + (teachable ? '\n\n' + t('Çözmeyi öğrenmek ister misin? Eğitim bu bulmacayı adım adım anlatır.') : ''));
  if (teachable) {
    const teach = document.createElement('button');
    teach.type = 'button';
    teach.className = 'teach';
    teach.textContent = t('Eğitimi aç');
    // Where the lesson can solve a cube step by step, it takes the solver's own cube as it is.
    teach.addEventListener('click', async () => {
      if (learn.on) return;
      playing = false; await queue; await view.dragDone;
      timer.close();
      learn.open('mine');
    });
    said.appendChild(teach);
    $('messages').scrollTop = $('messages').scrollHeight; // the button came after the message was scrolled to
  }
  return true;
}

// Name of the stage a step belongs to (steps count from 1).
function stageOf(step) {
  let end = 0;
  for (const st of (solution && solution.stages) || []) { end += st.count; if (step <= end) return stageName(st.label); }
  return '';
}
// The solver names its stages in Turkish; a pattern's stage carries the pattern's name.
const stageName = (label) => (label.startsWith('Desen: ') ? t('Desen: {name}', { name: t(label.slice(7)) }) : t(label));

function closeSolution() {
  playing = false;
  solution = null;
  $('solution').hidden = true;
  $('hold').hidden = true;
  $('chips').replaceChildren();
}

function renderSolution() {
  if (!solution) return;
  const { moves, at } = solution;
  const chips = $('chips');
  if (chips.children.length !== moves.length) {
    chips.replaceChildren(...moves.map((m, i) => {
      const b = document.createElement('button');
      b.textContent = m;
      b.title = (i + 1) + '. ' + describe(m) + (stageOf(i + 1) ? ' — ' + stageOf(i + 1) : '');
      b.addEventListener('click', () => jumpTo(i + 1));
      return b;
    }));
  }
  [...chips.children].forEach((b, i) => {
    b.classList.toggle('done', i < at - 1);
    b.classList.toggle('now', i === at - 1);
  });
  const done = at === moves.length;
  const stage = solution.stages.length > 1 ? stageOf(Math.max(1, at)) : '';
  $('step-count').textContent = at + ' / ' + moves.length + (stage ? ' · ' + stage : '');
  $('step-move').textContent = at === 0 ? '' : moves[at - 1];
  $('step-text').textContent = at === 0
    ? t('Başlamak için ▶ (sonraki adım) ya da Oynat')
    : done ? t('{step} — tamam ✔', { step: describe(moves[at - 1]) }) : describe(moves[at - 1]);
  $('play').textContent = t(playing ? '⏸ Duraklat' : '▶ Oynat');
  $('prev').disabled = $('first').disabled = at === 0;
  $('next').disabled = $('last').disabled = done;
  const now = chips.children[Math.max(0, at - 1)];
  if (now) now.scrollIntoView({ block: 'nearest' });
}

function stepForward(ms) {
  if (!solution || solution.at >= solution.moves.length) return queue;
  const m = solution.moves[solution.at++];
  renderSolution();
  return turn(m, ms);
}
function stepBack(ms) {
  if (!solution || solution.at === 0) return queue;
  const m = solution.moves[--solution.at];
  renderSolution();
  return turn(invertMove(m), ms);
}
function jumpTo(at) {
  playing = false;
  if (!solution) return queue;
  while (solution.at < at) stepForward(90);
  while (solution.at > at) stepBack(90);
  renderSolution();
  return queue;
}
async function togglePlay() {
  if (!solution) return;
  if (playing) { playing = false; renderSolution(); return; }
  if (solution.at === solution.moves.length) await jumpTo(0);
  const mine = solution;
  playing = true;
  renderSolution();
  while (playing && solution === mine && mine.at < mine.moves.length) {
    await stepForward(pace());
    await new Promise((r) => setTimeout(r, pace() * 0.45));
  }
  if (solution === mine) { playing = false; renderSolution(); }
}

// ---------- chat ----------

const pending = []; // photos waiting to be sent: { blob, url, face: the face the user marked it as, or '' }
const FACE_TR = { U: 'Üst', F: 'Ön', R: 'Sağ', B: 'Arka', L: 'Sol', D: 'Alt' };
let lastPhotos = []; // the photos of the last message that had any
let busy = false;

function addMessage(kind, text, urls) {
  const el = document.createElement('div');
  el.className = 'msg ' + kind;
  if (urls && urls.length) {
    const thumbs = document.createElement('div');
    thumbs.className = 'thumbs';
    urls.forEach((u, i) => {
      const img = document.createElement('img');
      img.src = u;
      img.alt = t('Gönderilen fotoğraf');
      img.addEventListener('click', () => showPreview(urls.map((url) => ({ url })), i, false));
      thumbs.appendChild(img);
    });
    el.appendChild(thumbs);
  }
  if (text) el.appendChild(document.createTextNode(text));
  $('messages').appendChild(el);
  $('messages').scrollTop = $('messages').scrollHeight;
  return el;
}
// A line from the app itself (not the AI). Remembered so the AI hears about it next turn.
function note(text) {
  lastNote = text.split('\n')[0];
  return addMessage('app', text);
}

// Phone photos are far bigger than the model needs; 1568 px on the long side is plenty.
async function shrink(file) {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 1568 / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  canvas.getContext('2d').drawImage(bmp, 0, 0, canvas.width, canvas.height);
  bmp.close();
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('encode'))), 'image/jpeg', 0.9));
}

// A photo waiting in the tray turned by quarters: always from the photo as it came, so turning it
// round and back loses nothing. Turns are made one after the other; send waits for them.
function turnPhoto(p, quarters) {
  p.source = p.source || p.blob;
  p.turned = (((p.turned || 0) + quarters) % 4 + 4) % 4;
  // Corners set by hand turn with the photo: a quarter to the right takes the bottom left one to the top left.
  for (let n = ((quarters % 4) + 4) % 4; p.corners && n > 0; n--) p.corners = [p.corners[3], p.corners[0], p.corners[1], p.corners[2]].map(([u, v]) => [1 - v, u]);
  p.grid = null;
  p.sought = false;
  const want = p.turned;
  p.ready = (p.ready || Promise.resolve()).then(async () => {
    if (p.turned !== want) return; // a later turn will draw it
    const bmp = await createImageBitmap(p.source);
    const side = want % 2 === 1, canvas = document.createElement('canvas');
    canvas.width = side ? bmp.height : bmp.width;
    canvas.height = side ? bmp.width : bmp.height;
    const ctx = canvas.getContext('2d');
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((want * Math.PI) / 2);
    ctx.drawImage(bmp, -bmp.width / 2, -bmp.height / 2);
    bmp.close();
    const blob = want ? await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.92)) : p.source;
    if (!blob || p.turned !== want) return;
    const old = p.url;
    p.blob = blob;
    p.url = URL.createObjectURL(blob);
    if (pending.includes(p)) renderTray();
    if (preview && preview.list[preview.at] === p) drawPreview();
    if (p.shown) p.shown = false; // the picture that stands in a message stays
    else URL.revokeObjectURL(old);
  }).catch(() => {});
  return p.ready;
}

// The big view of a photo: the tray's (they can be turned) or a sent message's (only looked at).
let preview = null; // { list, at, turnable }
function drawPreview() {
  const { list, at, turnable } = preview, p = list[at];
  $('preview-img').src = p.url;
  $('preview-img').alt = t('Fotoğraf {i}/{n}', { i: at + 1, n: list.length });
  $('preview-title').textContent = t('Fotoğraf {i}/{n}', { i: at + 1, n: list.length })
    + (p.face ? ' · ' + t(FACE_TR[p.face]) : '');
  $('preview-prev').hidden = $('preview-next').hidden = list.length < 2;
  $('preview-left').hidden = $('preview-right').hidden = !turnable;
}
function showPreview(list, at, turnable) {
  if (!list.length) return;
  preview = { list, at: Math.max(0, Math.min(at, list.length - 1)), turnable };
  drawPreview();
  if (!$('preview').open) $('preview').showModal();
}
const stepPreview = (by) => {
  if (!preview || preview.list.length < 2) return;
  preview.at = (preview.at + by + preview.list.length) % preview.list.length;
  drawPreview();
};
$('preview-prev').addEventListener('click', () => stepPreview(-1));
$('preview-next').addEventListener('click', () => stepPreview(1));
$('preview-left').addEventListener('click', () => preview && turnPhoto(preview.list[preview.at], -1));
$('preview-right').addEventListener('click', () => preview && turnPhoto(preview.list[preview.at], 1));
$('preview').addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); stepPreview(e.key === 'ArrowLeft' ? -1 : 1); }
});
$('preview').addEventListener('close', () => { preview = null; $('preview-img').removeAttribute('src'); });

// ---------- a face's corners set by hand (picture cube) ----------
// Where the face is not found in a photo (a cube held in the hand, seen from a corner), its four
// corners are set by hand: the photo large, four knobs to drag, the grid drawn between them. A
// photo keeps its corners as shares of its width and height (top left, top right, bottom right,
// bottom left), so they stay with it when it is turned.
let marking = null; // { list, at, done, w, h, corners (in the photo's points), k (photo points for one of the screen), under, over, knobs, drag }
let lostFaces = []; // the photos of the last reading in which no face was found
const SVG_NS = 'http://www.w3.org/2000/svg';
const KNOBS = ['Sol üst köşe', 'Sağ üst köşe', 'Sağ alt köşe', 'Sol alt köşe'];
// Room round the photo in the corner window, as a share of its longer side: a corner the frame cut off is set there.
const MARK_PAD = 0.15;

// The photos of the list shown one after the other; done(all) when the window closes: all is true
// when the last photo was gone through, false when the user gave up.
function openMark(list, done) {
  marking = { list: list.slice(), at: 0, done: done || null, knobs: null, drag: -1 };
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
  if (m.at + 1 < m.list.length) { m.at++; pasteFaces().catch(() => {}); showMark(); } else closeMark(true);
}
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
async function pasteFaces() {
  if (puzzle !== 'picture') { pastedKey = ''; return; }
  const run = ++pasteRun;
  const mixedOnes = pending.filter((p) => !p.solved).slice(0, 6);
  await Promise.all(mixedOnes.map((p) => p.ready));
  // While the photos are read the cube stays as it is: they come back to the tray, or a cube is built.
  const late = () => run !== pasteRun || busy || puzzle !== 'picture';
  if (late()) return;
  const keyOf = (p) => (!p.corners && !p.grid ? '' : p.url + ':' + (p.corners ? p.corners.flat().map((v) => v.toFixed(4)) : p.grid.corners.flat().map(Math.round)).join());
  const key = mixedOnes.map((p, n) => (keyOf(p) ? n + '=' + keyOf(p) : '')).filter(Boolean).join('|');
  if (key === pastedKey) return;
  if (!key) {
    pastedKey = '';
    if (cube.pasted) setPuzzle('picture', freshPuzzle('picture'));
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
  setPuzzle('picture', made);
}

// With the corners of the sixth face of the mixed cube set by hand, the photos are read as if sent.
function readWhenAll() {
  if (busy || puzzle !== 'picture') return;
  const mixedOnes = pending.filter((p) => !p.solved);
  if (mixedOnes.length === 6 && pending.length <= 12 && mixedOnes.every((p) => p.corners)) send();
}

// A picture cube's photos read. When they are not, they wait in the tray again, and the photos in
// which no face was found are shown one by one for setting its corners by hand; with the last one
// set, and the tray as it was, the photos are read once more.
async function readPictures(sent) {
  if (await pictureFromPhotos(sent)) return;
  for (const p of sent) p.shown = true; // its picture stands in a message
  pending.unshift(...sent.filter((p) => !pending.includes(p)));
  renderTray();
  const lost = lostFaces;
  if (!lost.length) return;
  openMark(lost, (all) => {
    if (!all || busy || lost.some((p) => !p.corners)) return;
    if (pending.length !== sent.length || sent.some((p) => !pending.includes(p))) return;
    pending.splice(0, pending.length);
    renderTray();
    readPictures(sent);
  });
}

async function addFiles(files) {
  for (const file of files) {
    if (!file.type.startsWith('image/') && !/\.(jpe?g|png|webp|gif|bmp|heic)$/i.test(file.name)) continue;
    try {
      const blob = await shrink(file);
      // A picture cube: the first six photos are the mixed cube's faces, any after them its solved pictures.
      pending.push({ blob, url: URL.createObjectURL(blob), face: '', solved: puzzle === 'picture' && pending.filter((p) => !p.solved).length >= 6 });
    } catch {
      note(t('“{name}” açılamadı. JPG ya da PNG olarak gönder (HEIC desteklenmiyor).', { name: file.name }));
    }
  }
  renderTray();
}

function renderTray() {
  const tray = $('tray');
  tray.hidden = pending.length === 0;
  $('off-build').disabled = pending.length === 0;
  const other = readsOwn(), pictured = puzzle === 'picture';
  $('off-note').textContent = !pending.length ? ''
    : pictured ? t('{a}/6 karışık yüz · {b} çözülmüş resim (isteğe bağlı)', { a: pending.filter((p) => !p.solved).length, b: pending.filter((p) => p.solved).length })
    : other ? t('{n}/{need} fotoğraf · her yüzden bir tane, bulmacanın üstü yukarıda', { n: pending.length, need: other })
      : t('{n}/6 fotoğraf, {m} yüz işaretli', { n: pending.length, m: pending.filter((p) => p.face).length });
  tray.replaceChildren(...pending.map((p, i) => {
    const item = document.createElement('div');
    item.className = 'item';
    const img = document.createElement('img');
    img.src = p.url;
    img.alt = t('Eklenecek fotoğraf {n}', { n: i + 1 });
    img.addEventListener('click', () => showPreview(pending, i, true));
    const x = document.createElement('button');
    x.type = 'button';
    x.textContent = '×';
    x.title = t('Çıkar');
    x.setAttribute('aria-label', t('Fotoğraf {n}: çıkar', { n: i + 1 }));
    x.addEventListener('click', () => {
      pending.splice(i, 1);
      if (preview && preview.list === pending) $('preview').close();
      renderTray();
    });
    const look = document.createElement('button');
    look.type = 'button';
    look.className = 'look';
    look.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>';
    look.title = t('Büyüt');
    look.setAttribute('aria-label', t('Fotoğraf {n}: büyüt', { n: i + 1 }));
    look.addEventListener('click', () => showPreview(pending, i, true));
    const turnIt = document.createElement('button');
    turnIt.type = 'button';
    turnIt.className = 'turn';
    turnIt.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/></svg>';
    turnIt.title = t('Sağa döndür');
    turnIt.setAttribute('aria-label', t('Fotoğraf {n}: sağa döndür', { n: i + 1 }));
    turnIt.addEventListener('click', () => turnPhoto(p, 1));
    // Which face the photo shows, as the user holds the cube. A face goes to one photo only: the
    // photo that had it gets the one this photo gives up.
    const face = document.createElement('select');
    face.title = t('Bu fotoğraf hangi yüz?');
    face.setAttribute('aria-label', t('Fotoğraf {n} hangi yüz', { n: i + 1 }));
    face.append(new Option(t('Yüz?'), ''), ...Object.entries(FACE_TR).map(([f, name]) => new Option(t(name), f)));
    face.value = p.face;
    face.addEventListener('change', () => {
      const other = pending.find((o) => o !== p && o.face && o.face === face.value);
      if (other) other.face = p.face;
      p.face = face.value;
      renderTray();
    });
    // A picture cube: whether the photo shows a face of the mixed cube or a picture as it looks solved.
    const what = document.createElement('select');
    what.title = t('Bu fotoğraf neyi gösteriyor?');
    what.setAttribute('aria-label', t('Fotoğraf {n} neyi gösteriyor', { n: i + 1 }));
    what.append(new Option(t('Karışık küp'), ''), new Option(t('Çözülmüş resim'), '1'));
    what.value = p.solved ? '1' : '';
    what.addEventListener('change', () => { p.solved = what.value === '1'; renderTray(); });
    // A picture cube: the corners of the face set by hand, where the photo does not show it face on.
    const markIt = document.createElement('button');
    markIt.type = 'button';
    markIt.className = p.corners ? 'mark on' : 'mark';
    markIt.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M6 5l13 2-2 12-12-3z"/><circle cx="6" cy="5" r="2" fill="currentColor"/><circle cx="19" cy="7" r="2" fill="currentColor"/><circle cx="17" cy="19" r="2" fill="currentColor"/><circle cx="5" cy="16" r="2" fill="currentColor"/></svg>';
    markIt.title = t(p.corners ? 'Köşeler işaretli: değiştir' : 'Yüzün köşelerini işaretle');
    markIt.setAttribute('aria-label', t('Fotoğraf {n}: yüzün köşelerini işaretle', { n: i + 1 }));
    markIt.addEventListener('click', () => {
      const had = !!p.corners;
      openMark([p], (all) => { if (all && !had && p.corners) readWhenAll(); });
    });
    item.append(img, x, look, turnIt, ...(pictured ? [markIt, what] : other ? [] : [face]));
    return item;
  }));
  pasteFaces().catch(() => {});
}

function appState() {
  const state = { puzzle, solved: cube.isSolved() && !cube.pasted, faces: null, note: lastNote, language: LANGS[getLang()] };
  state.ways = [...$('method').options].map((o) => o.value);
  if (cube.twisty) state.turns = cube.moves();
  if (cube.kind === 'nxn' && cube.n <= 5) {
    const f = cube.facelets(), n = cube.n;
    state.faces = {};
    FACES.forEach((face, i) => {
      state.faces[face] = Array.from({ length: n }, (_, r) => f.slice(i * n * n + r * n, i * n * n + r * n + n).join(''));
    });
  }
  return state;
}

// ---------- mirror cube from photos ----------

let mirrorSet = null; // the six photos last measured, when each has its face: one taken again can take its place
const SPOT = [['sol üst', 'üst orta', 'sağ üst'], ['sol orta', 'orta', 'sağ orta'], ['sol alt', 'alt orta', 'sağ alt']];

async function pixels(blob) {
  const bmp = await createImageBitmap(blob);
  const canvas = document.createElement('canvas');
  canvas.width = bmp.width;
  canvas.height = bmp.height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(bmp, 0, 0);
  bmp.close();
  return ctx.getImageData(0, 0, canvas.width, canvas.height);
}

// The last line of a note on a built cube: with the text box hidden (offline) it points at the Çöz button.
const goOn = (when) => ($('composer').hidden
  ? { ready: t('Hazırsan küpün altındaki «Çöz» düğmesine bas.'), same: t('3D küp elindekiyle aynı görünüyorsa küpün altındaki «Çöz» düğmesine bas.'), right: t('Doğruysa küpün altındaki «Çöz» düğmesine bas.') }
  : { ready: t('Hazırsan «çöz» yaz.'), same: t('3D küp elindekiyle aynı görünüyorsa «çöz» yaz.'), right: t('Doğruysa «çöz» yaz.') })[when];

// What the notes about six photos say again and again. marked: each of the six has its own face.
function photoWords(photos, marked) {
  return {
    how: ' ' + t('Yüzü tam karşıdan, küpten farklı renkte düz bir zeminde çek; etiketlerin üstüne gölge ve parlama düşmesin.'),
    again: (count) => ' ' + t(!count ? 'Altı fotoğrafı yeniden çekip birlikte gönder.'
      : !marked ? 'Altı fotoğrafı birlikte yeniden gönder; her birinin yüzünü işaretlersen sonra tek fotoğrafı değiştirebilirsin.'
        : count > 1 ? 'Yalnızca o fotoğrafları yeniden çekip aynı yüz işaretiyle göndermen yeter; ötekiler bende duruyor.'
          : 'Yalnızca o fotoğrafı yeniden çekip aynı yüz işaretiyle göndermen yeter; ötekiler bende duruyor.'),
    name: (i) => t('{n}. fotoğraf', { n: i + 1 }) + (photos[i].face ? ' (' + t(FACE_TR[photos[i].face]) + ')' : ''),
  };
}
// A sentence that begins with a photo's name begins with a capital in every language.
const cap = (text) => text.charAt(0).toUpperCase() + text.slice(1);

// The mirror cube is measured by the app itself: sizes are nothing to ask a language model for.
// photos: six { blob, face }. True when the cube was built.
async function mirrorFromPhotos(photos) {
  busy = true;
  $('send').disabled = true;
  const wait = addMessage('ai wait', '');
  const label = document.createElement('span');
  label.className = 'dots';
  wait.append(label);
  const drawn = () => new Promise((resolve) => setTimeout(resolve, 30)); // lets the line show
  try {
    for (let i = 0; i < photos.length; i++) {
      // A photo measured before (the others of a set, when one was taken again) keeps its measures.
      if (photos[i].found) continue;
      label.textContent = t('Etiketler ölçülüyor {i}/{n}', { i: i + 1, n: photos.length });
      await drawn();
      photos[i].found = findStickers(await pixels(photos[i].blob));
    }
    label.textContent = t('Parçalar yerleştiriliyor');
    await drawn();
    return mirrorFromSizes(photos);
  } catch (err) {
    note(t('Fotoğraflar ölçülemedi: {error}', { error: err.message || err }));
    return false;
  } finally {
    wait.remove();
    busy = false;
    $('send').disabled = false;
  }
}

// Whether six photos sent while the mirror cube is chosen show a plain cube instead: five or more
// read as a plain cube's faces, in four kinds of colour or more. What was read is kept on the photos
// only when they are, for cubeFromPhotos to go on with.
async function plainPhotos(photos) {
  if (photos.some((p) => p.found)) return false; // measured as a mirror cube's before
  busy = true;
  const wait = addMessage('ai wait', '');
  const label = document.createElement('span');
  label.className = 'dots';
  label.textContent = t('Fotoğraflara bakıyor');
  wait.append(label);
  try {
    const read = [];
    for (const p of photos) {
      await new Promise((resolve) => setTimeout(resolve, 30));
      const image = await pixels(p.blob);
      const grid = findFace(image);
      read.push({ grid, colors: faceColors(image, grid, grid.ok ? Math.max(grid.rows, grid.cols) : 0) });
    }
    if (read.filter((r) => r.colors.ok).length < 5 || colourKinds(read.map((r) => r.colors)) < 4) return false;
    read.forEach((r, i) => { photos[i].grid = r.grid; photos[i].colors = r.colors; });
    return true;
  } catch {
    return false;
  } finally {
    wait.remove();
    busy = false;
  }
}

// photos: six { face: the face it was marked as, or '', found: what findStickers gave for it }.
function mirrorFromSizes(photos) {
  const found = photos.map((p) => p.found), marks = photos.map((p) => p.face || null);
  const marked = marks.every(Boolean) && new Set(marks).size === 6;
  mirrorSet = marked ? photos : null;
  const { how, again, name } = photoWords(photos, marked);
  const lost = found.map((f, i) => (f.ok ? -1 : i)).filter((i) => i >= 0);
  if (lost.length) {
    note(cap(t('{photos}: küpün yüzü bulunamadı. Yüzü tam karşıdan, düz bir zeminde yeniden çek.', { photos: lost.map(name).join(', ') })) + how + again(lost.length));
    return false;
  }
  const r = readMirror(found, marks);
  // Per photo, the sides that do not suit the cube found.
  const off = r.ok ? r.left.map((sides) => sides.filter((e) => Math.abs(e) > 0.12).length) : [];
  if (!r.ok || r.rms > 0.14 || r.capped > r.count * 0.2) {
    const worst = off.map((n, i) => [n, i]).filter(([n]) => n >= 3).sort((x, y) => y[0] - x[0]).slice(0, 2).map(([, i]) => i).sort();
    note(t('Etiketler ölçüldü ama ölçüler tek bir küpte birleşmedi.')
      + (worst.length ? ' ' + t('En çok uymayan: {photos}.', { photos: worst.map(name).join(', ') }) : '') + how + again(worst.length));
    return false;
  }
  setPuzzle('mirror');
  cube.layers = r.layers;
  cube.setHomes(r.letters);
  view.setCube(cube);
  view.resetCamera();
  // From here on every photo has a face, the one it has on the cube built.
  r.faces.forEach(({ photo }, f) => { photos[photo].face = FACES[f]; });
  mirrorSet = photos;
  const nth = (f) => t('{n}. fotoğraf', { n: r.faces[FACES.indexOf(f)].photo + 1 });
  const lines = [
    t(r.margin >= 2 ? 'Ayna küp fotoğraflardan kuruldu ✔' : 'Ayna küp kuruldu, ama sonuç kesin değil ⚠')
      + ' ' + t('({count} kenar ölçüsünden {fit} tanesi tuttu).', { count: r.count, fit: r.count - off.reduce((x, y) => x + y, 0) }),
    t('Küpünü 3D modeldeki gibi tut: {u} üstte, {f} sana bakacak (sağda {r}, arkada {b}, solda {l}, altta {d}).',
      { u: nth('U'), f: nth('F'), r: nth('R'), b: nth('B'), l: nth('L'), d: nth('D') }),
  ];
  if (marked && !r.marksFit) lines.push(t('Seçtiğin yüzler ölçülere uymadı; yüzlerin yeri ölçülere göre belirlendi.'));
  else if (r.free) lines.push(t(marks.some(Boolean)
    ? 'Altı yüzün hepsi seçilmediği için seçimler kullanılmadı; yüzlerin yeri ölçülere göre belirlendi.'
    : 'Yüzler seçilmediği için yerleri ölçülere göre belirlendi.'));
  if (r.margin < 6) {
    // The stickers whose sizes would settle it, photo by photo.
    const by = new Map();
    for (const w of r.weak) by.set(w.photo, [...(by.get(w.photo) || []), t(SPOT[w.row][w.col])]);
    const where = [...by].sort((x, y) => x[0] - y[0]).map(([photo, spots]) => name(photo) + ': ' + spots.join(', ')).join('; ');
    lines.push(t(r.margin < 2
      ? 'Ölçüler iki ayrı dizilime neredeyse eşit uyuyor; kurulan küp birkaç parçada yanlış olabilir.'
      : 'Köşe ve kenarlar kesin değil: başka bir dizilim de ölçülere yakın.')
      + (where ? ' ' + t('Sonucu belirleyen etiketler: {where}. Bunlar gölgede kalıyor ya da yarım görünüyorsa o fotoğrafı yeniden çek, parantezdeki yüzü seçip tek başına gönder; küp yeniden ölçülür.', { where }) : ''));
  }
  lines.push(t(r.middleMargin >= 6
    ? 'Orta parçaların kalınlığı karşıdan görünmediği için kameraya uzaklıklarından tahmin edildi; ölçüler bu tahmini açıkça destekliyor.'
    : 'Orta parçaların kalınlığı karşıdan görünmediği için kameraya uzaklıklarından tahmin edildi; bu tahmin kesin değil.')
    + ' ' + t('3D küp seninkine benzemiyorsa düğmeyle öbür {n} duruşu dene.', { n: r.middles.length - 1 }));
  lines.push(goOn(r.margin >= 2 ? 'ready' : 'same'));
  const el = note(lines.join('\n'));
  const read = { cube, letters: r.letters, middles: r.middles, at: 0 };
  const next = document.createElement('button');
  next.type = 'button';
  const show = () => { next.textContent = t('Ortaları değiştir ({i}/{n})', { i: read.at + 1, n: read.middles.length }); };
  next.addEventListener('click', () => {
    closeSolution();
    queue = queue.then(() => view.dragDone).then(() => {
      if (cube !== read.cube) { next.disabled = true; return; }
      remember();
      read.at = (read.at + 1) % read.middles.length;
      cube.setHomes(withMiddles(read.letters, read.middles[read.at].letters));
      view.sync();
      show();
    });
  });
  show();
  el.append(next);
  return true;
}

// ---------- a plain cube from photos ----------

let colorSet = null; // the six photos last read, when each has its face: one taken again can take its place
const PAINT = Object.keys(COLOR_NAME);

// A plain cube of any size is read by the app itself as well, with no AI: the stickers of each
// face are found, how many stand along a side says the size, their colours are sorted into six
// kinds of equally many, and the faces turned until the pieces are those of a real cube.
// photos: six { blob, face }. quiet: there is an AI to pass the photos on to, so a reading that
// failed is not gone into. True when the cube was built.
async function cubeFromPhotos(photos, quiet) {
  busy = true;
  $('send').disabled = true;
  const wait = addMessage('ai wait', '');
  const label = document.createElement('span');
  label.className = 'dots';
  wait.append(label);
  const drawn = () => new Promise((resolve) => setTimeout(resolve, 30)); // lets the line show
  try {
    if (cube.kind !== 'nxn') setPuzzle('3x3');
    for (let i = 0; i < photos.length; i++) {
      // A photo read before (the others of a set, when one was taken again) keeps its colours.
      if (photos[i].colors) continue;
      label.textContent = t('Renkler okunuyor {i}/{n}', { i: i + 1, n: photos.length });
      await drawn();
      const image = await pixels(photos[i].blob);
      const grid = findFace(image);
      photos[i].grid = grid;
      photos[i].colors = faceColors(image, grid, grid.ok ? Math.max(grid.rows, grid.cols) : 0);
    }
    // The cube has the size most photos show. A photo that showed another (a row lost, something
    // beside the cube taken for one) is read once more as a face of that size.
    const n = sideOf(photos.map((p) => (p.colors.ok ? { ok: true, rows: p.colors.n, cols: p.colors.n } : p.grid)), cube.n) || cube.n;
    for (let i = 0; i < photos.length; i++) {
      const p = photos[i];
      if ((p.colors.ok && p.colors.n === n) || !p.grid || !p.grid.ok) continue;
      label.textContent = t('Renkler okunuyor {i}/{n}', { i: i + 1, n: photos.length });
      await drawn();
      p.colors = faceColors(await pixels(p.blob), p.grid, n);
    }
    // Three faces read or more, all in one colour or two: a mirror cube, taken while a plain cube
    // was chosen (three faces of a plain cube show three colours even when it is solved).
    if (photos.filter((p) => p.colors.ok).length >= 3 && colourKinds(photos.map((p) => p.colors)) <= 2) return 'mirror';
    label.textContent = t('Parçalar yerleştiriliyor');
    await drawn();
    return await cubeFromColors(photos, null, quiet, n);
  } catch (err) {
    note(t('Fotoğraflar ölçülemedi: {error}', { error: err.message || err }));
    return false;
  } finally {
    wait.remove();
    busy = false;
    $('send').disabled = false;
  }
}

// photos: six { face: the face it was marked as, or '', colors: what faceColors gave for it }.
// given: six lists of colour letters the user set right by hand, in place of the reading.
// n: the size of the cube the photos show.
async function cubeFromColors(photos, given, quiet, n = Math.round(Math.sqrt(given[0].length))) {
  const marks = photos.map((p) => p.face || null);
  const marked = marks.every(Boolean) && new Set(marks).size === 6;
  const { how, again, name } = photoWords(photos, marked);
  colorSet = marked && !quiet ? photos : null;
  const fail = (text) => note(quiet ? t('Fotoğraflar ölçülerek okunamadı; yapay zekâya soruluyor.') : text);
  const lost = photos.map((p, i) => (p.colors.ok && p.colors.n === n ? -1 : i)).filter((i) => i >= 0);
  if (lost.length) {
    fail(cap(t('{photos}: küpün yüzü bulunamadı. Yüzü tam karşıdan, düz bir zeminde yeniden çek.', { photos: lost.map(name).join(', ') })) + how + again(lost.length));
    return false;
  }
  const read = given ? { ok: true, faces: given, doubts: [] } : nameColors(photos.map((p) => p.colors.cells), photos.map((p) => p.colors.burnt));
  if (!read.ok) {
    fail(cap(t('{a} ile {b}: orta kareler aynı renkte görünüyor. Aynı yüz iki kez çekilmiş olabilir.', { a: name(read.photos[0]), b: name(read.photos[1]) })) + again(1));
    return false;
  }
  // In U R F D L B order when the user said which photo is which face; else as they came.
  const at = marked ? FACES.map((f) => marks.indexOf(f)) : [0, 1, 2, 3, 4, 5];
  const spot = ([photo, cell]) => [at.indexOf(photo), cell];
  const r = await rcs.fit({ n, faces: at.map((i) => read.faces[i]), placed: marked, doubts: read.doubts.map((d) => [spot(d.a), spot(d.b)]) });
  if (!r.ok) {
    const off = Object.entries(r.counts || {}).filter(([, v]) => v !== n * n).map(([c, v]) => (COLOR_NAME[c] ? t(COLOR_NAME[c]) : c) + ' ' + v).join(', ');
    // On a big cube the corners may fit while other pieces do not: their squares are shown.
    const doubt = r.near ? r.near.bad.map(([list, cell]) => at[list] + ',' + cell) : [];
    const el = fail((r.problem === 'counts' ? t('Her renkten {want} kare olmalı; şimdi: {off}.', { want: n * n, off })
      : t('Renkler okundu ama parçalar gerçek bir küpe uymuyor; birkaç kare yanlış okunmuş olabilir.'))
      + ' ' + t('Aşağıda her fotoğraftan okunan renkler var. Fotoğrafıyla tutmayan kareye tıkla (renk sırayla değişir), sonra «Yeniden kur»a bas; ya da o fotoğrafı yeniden çek.')
      + (doubt.length ? ' ' + t('Çerçeveli kareler birbirine uymayan parçalarda: önce onlara bak.') : ''));
    if (!quiet) el.append(...readGrid(photos, read.faces, n, doubt));
    return false;
  }
  const shown = puzzle;
  // The cubes the photos fit, the one built first. way: one of them, put on screen.
  const fitting = [r, ...(r.others || [])];
  const put = (way) => {
    setPuzzle(n + 'x' + n);
    cube.setFacelets(way.colors);
    view.sync();
    view.resetCamera();
    // From here on every photo has a face, the one it has on the cube built.
    way.order.forEach((k, f) => { photos[at[k]].face = FACES[f]; });
    colorSet = photos;
  };
  put(r);
  const nth = (f) => t('{n}. fotoğraf', { n: photos.findIndex((p) => p.face === f) + 1 });
  const hold = () => t('Küpünü 3D modeldeki gibi tut: {u} üstte, {f} sana bakacak (sağda {r}, arkada {b}, solda {l}, altta {d}).',
    { u: nth('U'), f: nth('F'), r: nth('R'), b: nth('B'), l: nth('L'), d: nth('D') });
  const lines = [
    t(r.ways === 1 ? 'Küp fotoğraflardan ölçülerek kuruldu ✔'
      : !r.moved && fitting.filter((way) => !way.moved).length === 1
        ? 'Küp fotoğraflardan ölçülerek kuruldu ✔ İşaretlediğin yüzlere uyan tek küp bu; bir yüz yanlış işaretlendiyse «Öbür küp» başka bir küp gösterir.'
      : r.usual === 1 ?'Küp fotoğraflardan ölçülerek kuruldu ✔ Fotoğraflar {n} küpe uyuyor; renkleri alışılmış dizilişte olan tek küp bu.'
        : 'Küp kuruldu, ama sonuç kesin değil ⚠: fotoğraflar birden fazla küpe uyuyor.', { n: r.ways }),
    hold(),
  ];
  if (shown !== puzzle) lines.push(t('Fotoğraflarda {name} küp var; o küpe geçildi.', { name: puzzle }));
  if (r.swap !== null) {
    const where = ([photo, cell]) => name(photo) + ', ' + (n === 3 ? t(SPOT[Math.floor(cell / 3)][cell % 3])
      : t('{r}. satır, {c}. sütun', { r: Math.floor(cell / n) + 1, c: cell % n + 1 }));
    lines.push(t('Birbirine çok yakın iki renk yer değiştirildi ({a} ↔ {b}); ancak böyle gerçek bir küp çıkıyor.',
      { a: where(read.doubts[r.swap].a), b: where(read.doubts[r.swap].b) }));
  }
  if (marked && r.free) lines.push(t('Seçtiğin yüzler parçalara uymadı; yüzlerin yeri parçalara göre belirlendi.'));
  else if (!marked) lines.push(t(marks.some(Boolean)
    ? 'Altı yüzün hepsi seçilmediği için seçimler kullanılmadı; yüzlerin yeri parçalara göre belirlendi.'
    : 'Yüzler seçilmediği için yerleri parçalara göre belirlendi.'));
  lines.push(t('3D modeli kendi küpünle karşılaştır; yanlış kare görürsen alttan rengi seçip karenin üstüne tıkla.') + ' ' + goOn('ready'));
  if (fitting.length > 1) lines.push(t('3D model küpüne benzemiyorsa «Öbür küp»e bas.'));
  // The other cubes the photos fit come one after another, each with a note of its own.
  let now = 0;
  const other = (el) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = t('Öbür küp ({i}/{n})', { i: now + 1, n: fitting.length });
    button.addEventListener('click', () => {
      if (busy || colorSet !== photos) return;
      now = (now + 1) % fitting.length;
      put(fitting[now]);
      other(note(t('Fotoğraflara uyan {n} küpten {i}. küp duruyor.', { i: now + 1, n: fitting.length }) + '\n'
        + (fitting[now].moved ? t('Bu küpte bazı fotoğraflar işaretlediğin yüzde değil: bir yüz yanlış işaretlendiyse doğru küp bu olabilir.') + '\n' : '') + hold()));
    });
    el.append(button);
  };
  const said = note(lines.join('\n'));
  if (fitting.length > 1) other(said);
  return true;
}

// The colours read, photo by photo and as the photos show them. A square clicked takes the next
// colour; the button builds the cube again from what stands there. n: squares along a side;
// doubt: the squares to frame, as 'photo,cell'.
function readGrid(photos, faces, n, doubt = []) {
  const now = faces.map((face) => face.slice());
  const box = document.createElement('div');
  box.className = 'reads';
  now.forEach((face, p) => {
    const figure = document.createElement('figure'), title = document.createElement('figcaption'), grid = document.createElement('div');
    title.textContent = t('{n}. fotoğraf', { n: p + 1 });
    grid.className = 'face';
    grid.style.setProperty('--n', n);
    grid.style.setProperty('--cell', Math.max(11, Math.min(18, Math.floor(150 / n))) + 'px');
    face.forEach((_letter, i) => {
      const cell = document.createElement('button');
      cell.type = 'button';
      const show = () => {
        cell.style.background = '#' + COLOR_HEX[face[i]].toString(16).padStart(6, '0');
        cell.title = t(COLOR_NAME[face[i]]);
        cell.setAttribute('aria-label', cell.title);
      };
      if (doubt.includes(p + ',' + i)) cell.classList.add('doubt');
      cell.addEventListener('click', () => {
        face[i] = PAINT[(PAINT.indexOf(face[i]) + 1) % PAINT.length];
        cell.classList.remove('doubt');
        show();
      });
      show();
      grid.append(cell);
    });
    figure.append(title, grid);
    box.append(figure);
  });
  const again = document.createElement('button');
  again.type = 'button';
  again.textContent = t('Yeniden kur');
  again.addEventListener('click', async () => {
    if (busy) return;
    busy = true;
    try { await cubeFromColors(photos, now.map((face) => face.slice())); } finally { busy = false; }
  });
  return [box, again];
}

// ---------- other puzzles from photos ----------

// How many photos the puzzle on screen is read from when it is not a plain or mirror cube (one per
// face), or 0.
function readsOwn() {
  return canRead(puzzle) ? photoModel(puzzle).planes.length : 0;
}

// The puzzle photos sent show, when it is clearly not the one on screen, or null. The puzzles weighed
// are those the app reads with as many faces as there are photos (and the plain cubes, for six);
// stickers of one colour or two all over are a mirror cube's. A plain cube's photos fit a Super 3x3
// and a Void cube much as well: among cubes the reading itself tells them apart, so a cube on screen
// is kept when the photos show a cube.
async function guessPuzzle(photos) {
  const n = photos.length;
  const cubes = n === 6 ? ['2x2', '3x3', '4x4', '5x5', 'void', 'super'] : [];
  if (n === 6 && cube.kind === 'nxn' && cube.n > 5) cubes.push(cube.n + 'x' + cube.n);
  const kinds = [...Object.keys(TWISTY).filter((k) => canRead(k) && photoModel(k).planes.length === n), ...cubes];
  const isCube = (k) => !TWISTY[k];
  if (!kinds.length || (kinds.length === 1 && kinds[0] === puzzle)) return null;
  busy = true;
  $('send').disabled = true;
  const wait = addMessage('ai wait', '');
  const label = document.createElement('span');
  label.className = 'dots';
  label.textContent = t('Fotoğraflara bakıyor');
  wait.append(label);
  try {
    const images = [];
    for (const p of photos) {
      await new Promise((resolve) => setTimeout(resolve, 30)); // lets the line show
      images.push(await pixels(p.blob));
    }
    // A big cube on screen that the photos fit well stays: weighing every other puzzle against the
    // hundreds of stickers such photos show would take long, and a cube found among them would be kept anyway.
    if (n === 6 && cube.kind === 'nxn' && cube.n > 5 && photoKinds(images, [puzzle]).kinds[0].fit >= 0.6) return null;
    const r = photoKinds(images, kinds);
    if (r.mirror) return isCube(puzzle) ? null : 'mirror';
    const best = r.kinds[0];
    if (best.fit < 0.45) return null; // nothing fits well enough to go by
    const fitOf = (k) => (r.kinds.find((x) => x.kind === k) || { fit: -Infinity }).fit;
    if (isCube(best.kind)) {
      if (isCube(puzzle)) return null;
      // A plain cube first among cubes that fit about as well.
      const plain = r.kinds.find((x) => isCube(x.kind) && /x/.test(x.kind) && x.fit >= best.fit - 0.06);
      return (plain || best).kind;
    }
    const here = isCube(puzzle) ? Math.max(...cubes.map(fitOf)) : fitOf(puzzle);
    return best.kind !== puzzle && best.fit > here + 0.05 ? best.kind : null;
  } catch {
    return null;
  } finally {
    wait.remove();
    busy = false;
    $('send').disabled = false;
  }
}

// A picture cube (a 3x3 with a picture on each face) read from six photos of it mixed, and from
// photos of its pictures as they look solved when there are any (core/picture.js). The tiles are
// matched with the solved pictures and with each other along their edges, both together. True when
// the cube was built.
async function pictureFromPhotos(photos) {
  busy = true;
  lostFaces = [];
  $('send').disabled = true;
  const wait = addMessage('ai wait', '');
  const label = document.createElement('span');
  label.className = 'dots';
  wait.append(label);
  // Time for the label to be drawn. A window that is not seen draws nothing, and its timers are held
  // back for up to a minute each: there the reading goes straight on.
  const drawn = () => (document.hidden ? Promise.resolve() : new Promise((resolve) => setTimeout(resolve, 30)));
  try {
    const mixedOnes = photos.filter((p) => !p.solved), shown = photos.filter((p) => p.solved);
    const images = [];
    for (const [i, p] of [...mixedOnes, ...shown].entries()) {
      label.textContent = t('Fotoğraflar okunuyor {i}/{n}', { i: i + 1, n: photos.length });
      await drawn();
      images.push(await pixels(p.blob));
    }
    label.textContent = t('Resim parçaları eşleştiriliyor');
    await drawn();
    const shots = images.slice(0, 6), refs = images.slice(6);
    const marks = (list, from) => list.map((p, n) => (p.corners ? p.corners.map(([u, v]) => [u * images[from + n].width, v * images[from + n].height]) : p.grid || null));
    const r = readPictureCube(shots, refs, { shots: marks(mixedOnes, 0), refs: marks(shown, 6) });
    // A face that was found stays with its photo: it is not looked for again when the photos are read once more.
    for (const [list, faces] of [[mixedOnes, r.found], [shown, r.refFound]])
      (faces || []).forEach((face, n) => { list[n].sought = true; if (face && !face.marked) list[n].grid = face; });
    if (!r.ok) {
      if (r.error === 'face' || r.error === 'ref') {
        lostFaces = [...r.photos.map((n) => mixedOnes[n]), ...r.refs.map((n) => shown[n])];
        note(t('Şu fotoğraflarda yüz bulunamadı: {list}. Açılan pencerede her birinde yüzün dört köşesini işaretle ya da fotoğrafı tam karşıdan yeniden çek.', { list: lostFaces.map((p) => photos.indexOf(p) + 1).sort((x, y) => x - y).join(', ') }));
      } else note(t('Resim parçaları gerçek bir küpe uymuyor; birkaç kare yanlış eşleşmiş olabilir.') + ' ' + t(refs.length < 6 ? 'Çözülmüş resimlerin hepsini eklemek okumayı kesinleştirir.' : 'Fotoğrafları tam karşıdan, parlama olmadan yeniden çek.'));
      return false;
    }
    pictureSet = picturesFrom(shots, refs, r);
    setPuzzle('picture');
    cube.cubies.forEach((c, i) => { c.m = r.ms[i].slice(); });
    view.sync();
    view.resetCamera();
    const lines = [t('Resimli küp fotoğraflardan kuruldu ✔')];
    const byHand = photos.filter((p) => p.corners).length;
    if (byHand) lines.push(t('{n} fotoğrafta yüzün köşeleri elle işaretlendi.', { n: byHand }));
    const given = r.given.filter((g) => g >= 0).length;
    if (!given) lines.push(t('Çözülmüş resimler olmadan, parçaların kenarları eşleştirilerek okundu; sonuç kesin değil ⚠.') + ' ' + t('Çözülmüş resimlerin hepsini eklemek okumayı kesinleştirir.'));
    else if (given < 6) lines.push(t('{n} yüz çözülmüş resimle, kalanı parçaların kenarları eşleştirilerek okundu.', { n: given }));
    if (r.changed) lines.push(t('{n} parça, gerçek bir küp oluşsun diye en iyi eşleşmeden farklı yerleştirildi ⚠.', { n: r.changed }));
    if (r.same.some((s) => s > 1)) lines.push(t('Ortası döndürülünce aynı görünen yüzlerde ortanın yönü serbest bırakıldı.'));
    lines.push(t('İlk fotoğraf ön yüz olarak alındı.') + ' ' + t('3D modeli kendi küpünle karşılaştır.') + ' ' + goOn('ready'));
    note(lines.join('\n'));
    return true;
  } catch (err) {
    note(t('Fotoğraflar ölçülemedi: {error}', { error: err.message || err }));
    return false;
  } finally {
    wait.remove();
    busy = false;
    $('send').disabled = false;
  }
}

// A puzzle that is not a plain cube, read by the app from one photo of each face (core/shots.js).
// quiet: an AI will be asked when this fails. True when the puzzle was built.
async function puzzleFromPhotos(photos, quiet) {
  const kind = puzzle;
  busy = true;
  $('send').disabled = true;
  const wait = addMessage('ai wait', '');
  const label = document.createElement('span');
  label.className = 'dots';
  wait.append(label);
  const drawn = () => new Promise((resolve) => setTimeout(resolve, 30));
  const fail = (text) => { note(quiet ? t('Fotoğraflar ölçülerek okunamadı; yapay zekâya soruluyor.') : text); return false; };
  const name = (i) => t('{n}. fotoğraf', { n: i + 1 });
  const how = ' ' + t('Her yüzü tam karşıdan ve ayrı fotoğrafta çek; yan yüzlerde bulmacanın üstü yukarıda dursun. Zemin bulmacadan farklı renkte olsun, etiketlere gölge ve parlama düşmesin.');
  try {
    const model = photoModel(kind);
    const lostNote = (lost) => cap(t('{photos}: bulmacanın yüzü bulunamadı. Yüzü tam karşıdan, düz bir zeminde yeniden çek.', { photos: lost.map(name).join(', ') })) + how;
    let r;
    if (kind === 'square1') {
      // A Square-1 in any shape: its shape is found from the photos together.
      const images = [];
      for (let i = 0; i < photos.length; i++) {
        label.textContent = t('Renkler okunuyor {i}/{n}', { i: i + 1, n: photos.length });
        await drawn();
        images.push(await pixels(photos[i].blob));
      }
      label.textContent = t('Şekli aranıyor');
      await drawn();
      r = readPhotos(kind, images, { upright: true });
      if (!r.ok || r.cost > 2) {
        await drawn();
        const free = readPhotos(kind, images);
        if (free.ok ? !r.ok || free.cost < r.cost : !r.ok && r.error !== 'faces') r = free;
      }
      if (!r.ok && r.error === 'faces') return fail(lostNote(r.photos));
    } else {
      const reads = [];
      for (let i = 0; i < photos.length; i++) {
        label.textContent = t('Renkler okunuyor {i}/{n}', { i: i + 1, n: photos.length });
        await drawn();
        reads.push(readShot(await pixels(photos[i].blob), model));
      }
      const lost = reads.map((x, i) => (x.ok ? -1 : i)).filter((i) => i >= 0);
      if (lost.length) return fail(lostNote(lost));
      label.textContent = t('Parçalar yerleştiriliyor');
      await drawn();
      // Upright photos settle faces that look alike turned; photos taken any way are tried after.
      r = fromReads(model, reads, { upright: true });
      if (!r.ok || r.cost > 2) {
        await drawn();
        const free = fromReads(model, reads);
        if (free.ok && (!r.ok || free.cost < r.cost)) r = free;
      }
    }
    if (!r.ok) {
      return fail(r.error === 'kinds'
        ? t('Fotoğraflardaki yüzler bu bulmacanın yüzlerine uymuyor: her yüzden bir fotoğraf olmalı.') + how
        : t('Renkler okundu ama parçalar gerçek bir bulmacaya uymuyor; birkaç kare yanlış okunmuş olabilir.') + how);
    }
    // A reading with many stickers that fit no piece is no reading.
    if (r.wrong.length > Math.max(3, model.planes.reduce((n, pl) => n + pl.slots.length, 0) / 8)) {
      return fail(t('Renkler okundu ama parçalar gerçek bir bulmacaya uymuyor; birkaç kare yanlış okunmuş olabilir.') + how);
    }
    const fitting = [r.state, ...r.others];
    const put = (state) => {
      setPuzzle(kind);
      model.load(cube, state);
      view.sync();
      view.resetCamera();
    };
    put(r.state);
    const lines = [t(fitting.length > 1 ? 'Bulmaca kuruldu, ama sonuç kesin değil ⚠: fotoğraflar birden fazla bulmacaya uyuyor.' : 'Bulmaca fotoğraflardan ölçülerek kuruldu ✔')];
    if (r.wrong.length) {
      const by = [...new Set(r.wrong.map((w) => w.photo))].sort((a, b) => a - b);
      lines.push(t('{n} karenin rengi parçalara uymadı ({photos}); bu kareler parçalara göre düzeltildi.', { n: r.wrong.length, photos: by.map(name).join(', ') }));
    }
    if (kind === 'void') lines.push(t('Boşluk küpün ortaları görünmediği için köşelere ve kenarlara uyacak şekilde yerleştirildi.'));
    lines.push(t('3D modeli kendi bulmacanla karşılaştır.') + ' ' + goOn('ready'));
    if (fitting.length > 1) lines.push(t('3D model bulmacana benzemiyorsa «Öbür okuma»ya bas.'));
    let now = 0;
    const other = (el) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = t('Öbür okuma ({i}/{n})', { i: now + 1, n: fitting.length });
      button.addEventListener('click', () => {
        if (busy || puzzle !== kind) return;
        now = (now + 1) % fitting.length;
        put(fitting[now]);
        other(note(t('Fotoğraflara uyan {n} okumadan {i}. okuma duruyor.', { i: now + 1, n: fitting.length })));
      });
      el.append(button);
    };
    const said = note(lines.join('\n'));
    if (fitting.length > 1) other(said);
    return true;
  } catch (err) {
    return fail(t('Fotoğraflar ölçülemedi: {error}', { error: err.message || err }));
  } finally {
    wait.remove();
    busy = false;
    $('send').disabled = false;
  }
}

// The few commands that need no AI are answered at once, written in any of the app's languages.
const SOLVE_WORDS = [
  /^((bunu|şunu|küpü|onu)\s+)?((?<layers>katman katman|katmanlı|başlangıç yöntemiyle)\s+|(?<short>kısa yoldan|en kısa yoldan)\s+)?(çöz|coz)$/,
  /^solve(\s+(it|this|the cube))?(\s+(?<layers>layer by layer)|\s+(?<short>the shortest way|the short way))?$/,
  /^(rozwiąż|rozwiaz|ułóż|uloz)(\s+(to|ją|kostkę))?(\s+(?<layers>warstwa po warstwie)|\s+(?<short>najkrócej|najkrótszą drogą))?$/,
  /^(résous|resous|résoudre|resoudre)(\s+(le|ça|ca|le cube))?(\s+(?<layers>couche par couche)|\s+(?<short>au plus court|le plus court))?$/,
  /^(resuelve|resuélvelo|resuelvelo|resolver)(\s+(esto|el cubo))?(\s+(?<layers>capa por capa)|\s+(?<short>lo más corto|lo mas corto|por el camino más corto))?$/,
  /^(resolve|resolva|resolver)(\s+(isto|isso|o cubo))?(\s+(?<layers>camada por camada)|\s+(?<short>o mais curto|pelo caminho mais curto))?$/,
  /^(risolvi|risolvilo|risolvere)(\s+(questo|il cubo))?(\s+(?<layers>strato per strato)|\s+(?<short>più breve|piu breve|nel modo più breve))?$/,
  /^(löse|lös|lösen|loese|loesen)(\s+(ihn|es|den würfel))?(\s+(?<layers>schicht für schicht)|\s+(?<short>am kürzesten|auf dem kürzesten weg))?$/,
  /^((ihn|es|den würfel)\s+)?((?<layers>schicht für schicht)\s+|(?<short>am kürzesten|auf dem kürzesten weg)\s+)?(lösen|loesen)$/,
];
const PATTERN_WORDS = {
  checker: 'dama|dama tahtası|checkerboard|szachownica|szachownicę|damier|tablero de ajedrez|ajedrez|tabuleiro de xadrez|xadrez|scacchiera|schachbrett|schachbrettmuster',
  spots: 'altı nokta|six spots|sześć kropek|six points|seis puntos|seis pontos|sei punti|sechs punkte',
  incube: 'küp içinde küp|cube in a cube|kostka w kostce|kostkę w kostce|cube dans un cube|cubo en un cubo|cubo dentro de un cubo|cubo dentro do cubo|cubo nel cubo|würfel im würfel',
  superflip: 'süper çevirme|superflip',
};
const IT = '(\\s+(it|the cube|to|kostkę|le cube|el cubo|o cubo|il cubo|den würfel))?$';
const SCRAMBLE_WORDS = new RegExp('^((bunu|küpü)\\s+)?(karıştır|karistir|scramble|shuffle|pomieszaj|wymieszaj|mélange|melange|mélanger|mezcla|mezclar|embaralha|embaralhar|mescola|mescolare|mische|mischen)' + IT);
const RESET_WORDS = new RegExp('^((bunu|küpü)\\s+)?(sıfırla|sifirla|reset|resetuj|zresetuj|réinitialise|réinitialiser|reinicia|reiniciar|redefine|redefinir|ripristina|azzera|zurücksetzen)' + IT);
function commandOf(said) {
  for (const words of SOLVE_WORDS) {
    const way = words.exec(said);
    if (way) return () => solve(way.groups.layers ? 'layers' : way.groups.short ? 'short' : undefined);
  }
  for (const [key, words] of Object.entries(PATTERN_WORDS))
    if (new RegExp('^((make|do|zrób|zrob|fais|faire|haz|hacer|faz|fazer|fai|fare|mach|mache)\\s+)?((a|the|wzór|wzor|le|un|uno|una|el|o|um|uma|il|lo|das|ein|motif|en|patrón|patron|padrão|padrao|schema|motivo|muster)\\s+)*(' + words + ')(\\s+(desen|deseni|desenini|pattern|muster))?(\\s+(yap|machen))?$').test(said))
      return () => solve('pattern:' + key);
  if (SCRAMBLE_WORDS.test(said)) return doScramble;
  if (RESET_WORDS.test(said)) return doReset;
  return null;
}
// Small letters are made the Turkish way and the plain way: I is ı in the one and i in the other.
function localCommand(text) {
  const bare = text.replace(/[.!?]+$/, '').trim();
  return commandOf(bare.toLocaleLowerCase('tr')) || commandOf(bare.toLowerCase());
}

async function send() {
  if (busy) return;
  await Promise.all(pending.map((p) => p.ready)); // a photo being turned is sent as it ends up
  if (busy) return;
  const text = $('composer').hidden ? '' : $('input').value.trim(); // no AI, no text box: photos alone are sent
  if (!text && !pending.length) return;
  const sent = pending.slice();
  let photos = sent;
  // A picture cube is read from six photos of the mixed cube, with or without its solved pictures.
  if (puzzle === 'picture' && sent.length) {
    const mixedOnes = sent.filter((p) => !p.solved).length, shown = sent.length - mixedOnes;
    if (mixedOnes !== 6 || shown > 6) {
      note((mixedOnes !== 6
        ? t('Resimli küpü kurmak için karışık küpün altı yüzünün altı fotoğrafı gerekiyor (her yüz tam karşıdan, ayrı bir fotoğrafta). Şu an {n} fotoğraf «Karışık küp» olarak işaretli.', { n: mixedOnes })
        : t('En çok altı çözülmüş resim eklenebilir. Şu an {n} tane var.', { n: shown }))
        + '\n' + t(mixedOnes > 6 || shown > 6 ? 'Fotoğraflar aşağıda bekliyor: fazla olanları × ile çıkar.' : 'Fotoğraflar aşağıda bekliyor: eksik yüzleri ekle.'));
      return;
    }
    pending.splice(0, sent.length);
    renderTray();
    $('input').value = '';
    growInput();
    addMessage('user', text, sent.map((p) => p.url));
    await readPictures(sent);
    return;
  }
  // Photos taken again take the place of the ones marked as the same faces: the mirror cube's
  // among the six last measured, a plain cube's among the six last read.
  const set = cube.kind === 'mirror' ? mirrorSet : cube.kind === 'nxn' ? colorSet : null;
  if (set && photos.length > 0 && photos.length < 6
    && photos.every((p) => p.face) && new Set(photos.map((p) => p.face)).size === photos.length) {
    const fresh = photos;
    photos = set.map((old) => fresh.find((p) => p.face === old.face) || old);
  }
  // Photos of another puzzle than the one on screen: the puzzle they show is read instead.
  const other = photos === sent && photos.length > 1 && !photos.some((p) => p.found || p.colors) ? await guessPuzzle(photos) : null;
  const was = puzzle;
  if (other) setPuzzle(other);
  // A puzzle other than a cube is read from as many photos as it has faces.
  const own = readsOwn();
  if (own && photos.length && photos.length !== own && !(await hasAi())) {
    note(t('Bu bulmacayı kurmak için her yüzden bir fotoğraf, toplam {need} fotoğraf gerekiyor. Şu an {n} fotoğraf var.', { need: own, n: photos.length })
      + '\n' + t(photos.length > own ? 'Fotoğraflar aşağıda bekliyor: fazla olanları × ile çıkar.' : 'Fotoğraflar aşağıda bekliyor: eksik yüzleri ekle.'));
    return;
  }
  // With no AI only six photos together can be read: others stay in the tray to be made six.
  if (!own && photos.length && photos.length !== 6 && !(await hasAi())) {
    note(t('Küpü kurmak için altı yüzün altı fotoğrafı birlikte gerekiyor (her yüz tam karşıdan, ayrı bir fotoğrafta). Şu an {n} fotoğraf var.', { n: photos.length })
      + '\n' + t(photos.length > 6 ? 'Fotoğraflar aşağıda bekliyor: fazla olanları × ile çıkar.' : 'Fotoğraflar aşağıda bekliyor: eksik yüzleri ekle.'));
    return;
  }
  pending.splice(0, sent.length);
  renderTray();
  $('input').value = '';
  growInput();
  addMessage('user', text, sent.map((p) => p.url));
  if (photos.length) lastPhotos = photos;
  if (other) note(t('Bu fotoğraflarda {was} değil {now} var; {now} seçildi.', { was: maybe(PUZZLE_LABEL[was] || was), now: maybe(PUZZLE_LABEL[other] || other) }));

  if (own && photos.length === own) {
    const ai = await hasAi();
    if (await puzzleFromPhotos(photos, ai)) {
      if (!text) return;
      photos = [];
    } else if (!ai) return;
  }
  const plain = photos.length === 6 && cube.kind === 'mirror' && await plainPhotos(photos);
  if (plain) note(t('Fotoğraflardaki küp renkli, ayna küp değil; normal küp olarak kuruluyor.'));
  if (photos.length === 6 && cube.kind === 'mirror' && !plain) {
    if (!(await mirrorFromPhotos(photos)) || !text) return;
    photos = [];
  } else if (!own && photos.length === 6 && (cube.kind === 'nxn' || plain || !(await hasAi()))) {
    // Six photos of a plain cube are read by the app first. What it cannot read goes to the AI, if there is one.
    const ai = await hasAi();
    const got = await cubeFromPhotos(photos, ai);
    if (got === 'mirror') {
      setPuzzle('mirror');
      note(t('Fotoğraflardaki küp tek renkli; ayna küp olarak kuruluyor.'));
      if (!(await mirrorFromPhotos(photos)) || !text) return;
      photos = [];
    } else if (got) {
      if (!text) return;
      photos = [];
    } else if (!ai) return;
  }
  const local = photos.length ? null : localCommand(text);
  if (local) { await local(); return; }
  if (!(await hasAi())) {
    note(t('Küpü kurmak için altı yüzün altı fotoğrafı birlikte gerekiyor (her yüz tam karşıdan, ayrı bir fotoğrafta). Şu an {n} fotoğraf var.', { n: photos.length }));
    return;
  }

  busy = true;
  $('send').disabled = true;
  const wait = addMessage('ai wait', '');
  const label = document.createElement('span');
  label.className = 'dots';
  label.textContent = t(photos.length ? 'Fotoğraflara bakıyor' : 'Düşünüyor');
  const stop = document.createElement('button');
  stop.textContent = t('Durdur');
  stop.addEventListener('click', () => rcs.cancelChat());
  wait.append(label, stop);

  let reply;
  try {
    const images = await Promise.all(photos.map(async (p) => ({ data: new Uint8Array(await p.blob.arrayBuffer()) })));
    reply = await rcs.chat({ text, images, state: appState(), marks: photos.map((p) => p.face || null) });
  } catch (err) {
    reply = { error: String(err.message || err) };
  }
  wait.remove();
  busy = false;
  $('send').disabled = false;
  lastNote = '';

  if (reply.error) {
    const tool = reply.tool || t('Araç');
    const known = {
      'not-found': t('Bu bilgisayarda çağrılabilecek bir yapay zekâ aracı bulunamadı. Birini kurduysan Ayarlar’da «Yeniden ara»ya bas.'),
      'no-vision': t('Seçili model fotoğraf göremiyor. Ayarlar’dan başka bir model ya da başka bir araç seç.'),
      stopped: t('Durduruldu.'),
      timeout: t('{tool} zamanında yanıt vermedi. Tekrar dene.', { tool }),
      busy: t('Önceki mesaj hâlâ işleniyor.'),
    };
    addMessage('app', known[reply.error] || t('{tool} hata verdi: {error}', { tool, error: reply.error }));
    if (reply.error === 'not-found') rcs.getSettings().then(showChoice);
    return;
  }
  if (reply.say) addMessage('ai', reply.say);
  for (const action of reply.actions) {
    try { await runAction(action); } catch (err) { note(t('İşlem yapılamadı ({type}): {error}', { type: action.type, error: err.message })); }
  }
}

async function runAction(a) {
  switch (a.type) {
    case 'select':
      if (!PUZZLES.includes(a.puzzle)) throw new Error(t('bilinmeyen küp {name}', { name: a.puzzle }));
      setPuzzle(a.puzzle);
      break;
    case 'set_cube': await loadFromFaces(a.puzzle, a.faces); break;
    case 'read_mirror':
      if (lastPhotos.length !== 6) throw new Error(t('ayna küp için altı yüzün altı fotoğrafı tek mesajda gerekli'));
      await mirrorFromPhotos(lastPhotos);
      break;
    // Without a method the AI's solve is the shortest way, as its guide says, whatever the list shows.
    case 'solve': await solve(a.pattern ? 'pattern:' + a.pattern : a.method || 'short'); break;
    case 'scramble': await doScramble(); break;
    case 'reset': await doReset(); break;
    case 'moves': {
      const moves = parseMoves(String(a.moves || ''));
      for (const m of moves) cube.twisty ? cube.parse(m) : parseMove(m, cube.n); // refuse the whole list if one move is bad
      closeSolution();
      rememberLater();
      for (const m of moves) turn(m);
      await queue;
      break;
    }
    default: throw new Error(t('bilinmeyen işlem'));
  }
}

async function loadFromFaces(name, faces) {
  const n = parseInt(name, 10);
  if (!(n >= 2 && n <= 7) || !faces) throw new Error(t('küp tanımı eksik'));
  const lists = FACES.map((f) => {
    const rows = faces[f];
    if (!Array.isArray(rows) || rows.length !== n) throw new Error(t('{face} yüzü {n} satır değil', { face: f, n }));
    return rows.flatMap((row) => {
      const cells = [...String(row).toUpperCase().replace(/[^A-Z]/g, '')];
      if (cells.length !== n || cells.some((c) => !COLOR_NAME[c])) throw new Error(t('{face} yüzünde hatalı satır: {row}', { face: f, row }));
      return cells;
    });
  });
  const r = await rcs.repair({ n, faces: lists });
  setPuzzle(n + 'x' + n);
  cube.setFacelets(r.colors);
  view.sync();
  const check = ' ' + t('3D modeli kendi küpünle karşılaştır; yanlış kare görürsen alttan rengi seçip karenin üstüne tıkla.');
  if (r.ok && r.change === 'none') {
    note(t('Küp fotoğraflardan kuruldu ve geçerli ✔') + check + ' ' + goOn('ready'));
  } else if (r.ok) {
    note(t(r.change === 'moved'
      ? 'Küp kuruldu. Okunan hâli gerçek bir küp değildi; bazı yüzlerin yeri ve yönü düzeltildi.'
      : 'Küp kuruldu. Okunan hâli gerçek bir küp değildi; bazı yüzlerin yönü düzeltildi.')
      + (r.alternatives ? ' ' + t('Birden çok olası düzeltme vardı, bu yüzden karşılaştırman önemli.') : '')
      + check + ' ' + goOn('right'));
  } else if (r.problem === 'counts') {
    const want = n * n;
    const off = Object.entries(r.counts).filter(([, v]) => v !== want)
      .map(([c, v]) => (COLOR_NAME[c] ? t(COLOR_NAME[c]) : c) + ' ' + v).join(', ');
    note(t('Renk sayıları tutmuyor (her renkten {want} olmalı): {off}. Küp yine de yüklendi; yanlış kareleri boyayarak düzelt ya da daha net fotoğraf gönder.', { want, off }));
  } else {
    note(t('Renk sayıları doğru ama bu dizilim gerçek bir küpte oluşamaz; bir iki kare yanlış okunmuş.') + check);
  }
}

function growInput() {
  const el = $('input');
  el.style.height = 'auto';
  // Out of sight (the composer hidden while the tools are searched for) it has no height to take.
  if (el.scrollHeight) el.style.height = Math.min(120, el.scrollHeight + 2) + 'px';
}

// ---------- wiring ----------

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
    b.addEventListener('click', () => setPuzzle(name));
    row.appendChild(b);
  }
}

// The puzzles are one box at the top left with the name of the one chosen (style.css), on the desktop
// and on a phone alike: pressed, it opens the same buttons as a grid, and a puzzle picked there, a
// press beside it, Escape or Tab out of it closes it again. The arrow keys move through the grid.
function namePick() {
  $('puzzle-name').textContent = maybe(PUZZLE_LABEL[puzzle] || puzzle);
}
function puzzleMenu(open) {
  $('bar').classList.toggle('open', open);
  $('puzzle-pick').setAttribute('aria-expanded', String(open));
  if (!open) return;
  const chosen = $('puzzles').querySelector('[aria-selected="true"]');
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

{
  const label = document.createElement('span');
  label.className = 'label';
  $('palette').appendChild(label);
  for (const c of Object.keys(PAINT_NAME)) {
    const b = document.createElement('button');
    b.dataset.color = c;
    b.style.background = '#' + COLOR_HEX[c].toString(16).padStart(6, '0');
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => {
      paint = paint === c ? null : c;
      for (const o of $('palette').querySelectorAll('button')) o.setAttribute('aria-pressed', String(o === b && paint === c));
    });
    $('palette').appendChild(b);
  }
}
// Only the colours the puzzle has; a colour chosen that it does not have is let go.
function showPalette() {
  const have = cube.kind === 'nxn' ? Object.keys(COLOR_NAME) : colorsOf(cube);
  for (const b of $('palette').querySelectorAll('button')) b.hidden = !have.includes(b.dataset.color);
  if (paint && !have.includes(paint)) {
    paint = null;
    for (const b of $('palette').querySelectorAll('button')) b.setAttribute('aria-pressed', 'false');
  }
}
function namePalette() {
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
// A layer pulled round with the mouse is a turn like any other: the shown solution no longer fits.
view.canTurn = () => !playing && view.cube === cube;
view.beforeDragTurn = () => remember();
view.onDragTurn = () => closeSolution();
for (const type of ['pointerdown', 'mousedown', 'click', 'keydown', 'wheel'])
  window.addEventListener(type, (e) => { if (testing && e.isTrusted) { e.stopImmediatePropagation(); e.preventDefault(); } }, { capture: true, passive: false });

$('scramble').addEventListener('click', doScramble);
$('reset').addEventListener('click', doReset);
$('undo').addEventListener('click', () => undo('back'));
$('redo').addEventListener('click', () => undo('ahead'));
$('solve').addEventListener('click', solve);
$('next').addEventListener('click', () => { playing = false; stepForward(pace()); });
$('prev').addEventListener('click', () => { playing = false; stepBack(pace()); });
$('first').addEventListener('click', () => jumpTo(0));
$('last').addEventListener('click', () => solution && jumpTo(solution.moves.length));
$('play').addEventListener('click', togglePlay);
$('close-solution').addEventListener('click', closeSolution);

$('composer').addEventListener('submit', (e) => { e.preventDefault(); send(); });
$('input').addEventListener('input', growInput);
$('input').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
});
$('attach').addEventListener('click', () => $('files').click());
// With no AI the chat is worked by its menu: add photos, say their faces in the tray, build. Solving,
// scrambling, resetting and undo are under the cube, as with an AI.
$('off-add').addEventListener('click', () => $('files').click());
$('off-build').addEventListener('click', send);
$('files').addEventListener('change', () => { addFiles([...$('files').files]); $('files').value = ''; });
// On a phone: the back camera opens at once, one photo a press.
for (const id of ['camera', 'off-camera']) $(id).addEventListener('click', () => $('shot').click());
$('off-gallery').addEventListener('click', () => $('files').click());

// A phone shows one panel under the cube: the turn keys or the photos and chat (style.css). A tab
// pressed again folds its panel; a message that comes while the chat is folded marks its tab.
function showTab(tab) {
  document.documentElement.dataset.tab = tab;
  for (const b of document.querySelectorAll('#tabs button')) {
    b.setAttribute('aria-selected', String(b.dataset.tab === tab));
    if (b.dataset.tab === tab) b.classList.remove('news');
  }
}
showTab('chat');
for (const b of document.querySelectorAll('#tabs button'))
  b.addEventListener('click', () => showTab(document.documentElement.dataset.tab === b.dataset.tab ? 'none' : b.dataset.tab));
new MutationObserver(() => {
  if (document.documentElement.dataset.tab !== 'chat') document.querySelector('#tabs [data-tab=chat]').classList.add('news');
}).observe($('messages'), { childList: true });
$('shot').addEventListener('change', () => { addFiles([...$('shot').files]); $('shot').value = ''; });
window.addEventListener('paste', (e) => {
  const files = [...(e.clipboardData?.files || [])];
  if (files.length) { e.preventDefault(); addFiles(files); }
});
let dragDepth = 0;
window.addEventListener('dragenter', (e) => { e.preventDefault(); dragDepth++; $('drop').hidden = false; });
window.addEventListener('dragleave', () => { if (--dragDepth <= 0) { dragDepth = 0; $('drop').hidden = true; } });
window.addEventListener('dragover', (e) => e.preventDefault());
window.addEventListener('drop', (e) => {
  e.preventDefault();
  dragDepth = 0;
  $('drop').hidden = true;
  addFiles([...(e.dataTransfer?.files || [])]);
});
for (const b of $('views').children) b.addEventListener('click', () => setView(b.dataset.view));
// ---------- update notice (desktop only; main asks GitHub, the web build has no onUpdate) ----------
let updateNow = null; // the state main sent last: null, or { phase, version, how, got, total, code, detail }
function showUpdate() {
  const u = updateNow;
  $('update').hidden = !u;
  if (!u) return;
  const why = {
    network: t('indirme yarıda kaldı'),
    verify: t('indirilen dosya doğrulanamadı'),
    write: t('program klasörüne yazılamadı'),
    start: t('yeni sürüm başlatılamadı'),
  };
  $('update').classList.toggle('error', u.phase === 'error');
  $('update-text').textContent = u.phase === 'download' ? t('Güncelleme indiriliyor: {v} · %{p}', { v: u.version, p: Math.floor((100 * u.got) / (u.total || 1)) })
    : u.phase === 'restart' ? t('Yeni sürüm başlatılıyor…')
      : u.phase === 'error' ? t('Güncellenemedi ({why}). Bu sürüm olduğu gibi çalışmaya devam ediyor.', { why: why[u.code] || u.detail || u.code })
        : t('Güncelleme var: {v}', { v: u.version });
  $('update-text').title = u.phase === 'error' && u.detail ? u.detail : '';
  $('update-bar').hidden = u.phase !== 'download';
  if (u.phase === 'download') $('update-bar').value = u.total ? u.got / u.total : 0;
  $('update-go').closest('.update-row').hidden = u.phase === 'download' || u.phase === 'restart';
  $('update-go').textContent = t(u.phase === 'error' ? 'Tekrar dene' : 'Güncelle');
  $('update-go').title = u.how === 'page' ? t('İndirme sayfası tarayıcıda açılır') : t('Yeni sürüm indirilir, bu dosyanın yerine geçer ve yeniden başlar');
}
if (window.rcs && rcs.onUpdate) rcs.onUpdate((state) => { updateNow = state; showUpdate(); });
$('update-go').addEventListener('click', () => rcs.updateGo());
$('update-later').addEventListener('click', () => rcs.updateLater());

$('new-chat').addEventListener('click', async () => {
  if (busy) return;
  await rcs.newChat();
  $('messages').replaceChildren();
  welcome();
});

window.addEventListener('keydown', (e) => {
  if (timer.on || learn.on || e.target.closest?.('input, textarea, select, dialog')) return;
  // Ctrl+Z undoes, Ctrl+Y and Ctrl+Shift+Z put back.
  if ((e.ctrlKey || e.metaKey) && !e.altKey && ['z', 'y'].includes(e.key.toLowerCase())) {
    e.preventDefault();
    undo(e.key.toLowerCase() === 'y' || e.shiftKey ? 'ahead' : 'back');
    return;
  }
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  const face = e.key.toUpperCase();
  if (cube.twisty) {
    // Only the turns this puzzle has; a half-turn-only one takes the letter as that half turn.
    const move = [face + (e.shiftKey ? "'" : ''), face + '2'].find((m) => cube.moves().includes(m));
    if (e.key.length === 1 && move) { closeSolution(); rememberLater(); turn(move); return; }
  } else if (e.key.length === 1 && FACES.includes(face)) { userTurn(face, e.shiftKey ? "'" : ''); return; }
  if (!solution) return;
  if (e.key === 'ArrowRight') { playing = false; stepForward(pace()); }
  else if (e.key === 'ArrowLeft') { playing = false; stepBack(pace()); }
  else if (e.key === ' ') { e.preventDefault(); togglePlay(); }
});

// The tool, the model and the thinking chosen stand beside the chat's name.
const EFFORT_NAME = { off: 'Kapalı', none: 'Yok', minimal: 'En az', low: 'Az (hızlı yanıt)', medium: 'Orta', high: 'Çok', xhigh: 'Daha çok', max: 'En çok (yavaş)', ultra: 'Ultra (en yavaş)' };
const bare = (label) => label.split(' (')[0];
// A model's name as the tool's list gives it; the remarks the app adds to it are in its language.
const modelName = (label) => maybe(label).replace('(fotoğraf göremez)', t('(fotoğraf göremez)'));
const effortName = (e) => (EFFORT_NAME[e] ? t(EFFORT_NAME[e]) : e);
let settings = null; // as main last gave them: { cli, model, effort, choices, clis }
const toolOf = (id) => settings.clis.find((c) => c.id === id);
const effortsOf = (tool, modelId) => (tool.models.find((m) => m.id === modelId) || {}).efforts || tool.efforts || [];
// Whether there is an AI tool to ask. Without one the chat still does what the app can do itself.
const hasAi = async () => { await ready; return !!toolOf(settings.cli); };
// The tool, its model and its thinking, each in its own span so a narrow chat breaks the line between
// them; the text reads the same as one line joined with " · ".
function showCliName(parts) {
  const box = $('cli-name');
  box.replaceChildren();
  parts.filter(Boolean).forEach((part, i) => {
    if (i) box.append(' · ');
    const span = document.createElement('span');
    span.textContent = part;
    box.append(span);
  });
  box.title = box.textContent;
}

function showChoice(s) {
  settings = s;
  const tool = toolOf(s.cli);
  $('offline').hidden = !!tool;
  $('composer').hidden = !tool;
  growInput();
  if (greeting && greeting.isConnected) greeting.textContent = welcomeText();
  if (!tool) {
    showCliName([t(s.web ? 'tarayıcı sürümü' : s.clis.length ? 'yapay zekâ kapalı' : 'yapay zekâ aracı bulunamadı'), t('çevrimdışı')]);
    return;
  }
  const model = tool.models.find((m) => m.id === s.model);
  showCliName([tool.name, model && bare(modelName(model.label)),
    s.effort && t('düşünme: {level}', { level: bare(effortName(s.effort)).toLocaleLowerCase(getLang()) })]);
}

const options = (select, list, value) => {
  select.replaceChildren(...list.map(([id, label]) => new Option(label, id)));
  if (list.some(([id]) => id === value)) select.value = value;
};
// The dialog's lists follow the tool chosen in it: its models, then what the model chosen can think.
function fillEfforts(want) {
  const list = effortsOf(toolOf($('set-cli').value), $('set-model').value);
  options($('set-effort'), list.map((e) => [e, effortName(e)]), list.includes(want) ? want : list.includes('medium') ? 'medium' : list[0]);
  $('effort-label').hidden = !list.length;
}
function fillModels() {
  const off = $('set-offline').checked;
  const tool = off ? null : toolOf($('set-cli').value), want = (tool && settings.choices[tool.id]) || {};
  for (const id of ['set-model', 'set-effort']) $(id).disabled = !tool;
  $('cli-label').hidden = off && settings.clis.length > 0; // with no tool found its row stays, for «Yeniden ara»
  $('model-label').hidden = !tool;
  if (!tool) {
    $('effort-label').hidden = true;
    $('set-model').replaceChildren();
    $('set-effort').replaceChildren();
    $('set-where').textContent = (settings.clis.length ? '' : t('Bu bilgisayarda bir yapay zekâ aracı bulunamadı. Claude Code, Codex, GitHub Copilot, Grok Build, Mistral Vibe, Antigravity ya da Cursor Agent kur, sonra «Yeniden ara»ya bas.') + ' ')
      + t('Çevrimdışı modda yapay zekâ çağrılmaz, her işi uygulamanın kodu yapar: düz küpleri (2x2–21x21) ve ayna küpü altı fotoğraftan ölçer. Sohbete yalnızca fotoğraf eklenir; yazı kutusunun yerinde fotoğraf ekleme ve küpü kurma düğmeleri durur. Çözme yolları, desenler, karıştır, sıfırla, geri al ve ileri al küpün altındadır.');
    return;
  }
  options($('set-model'), tool.models.length ? tool.models.map((m) => [m.id, modelName(m.label)]) : [['', t('Aracın kendi modeli (liste alınamadı)')]], want.model);
  $('set-where').textContent = tool.file + (tool.version ? ' · ' + t('sürüm {v}', { v: tool.version }) : '');
  fillEfforts(want.effort);
}
// Offline mode is ticked when no AI is asked; it stays ticked when no tool was found.
function fillSettings() {
  $('set-offline').checked = !toolOf(settings.cli);
  $('set-offline').disabled = !settings.clis.length;
  options($('set-cli'), settings.clis.map((c) => [c.id, c.name]), settings.cli);
  $('set-cli').disabled = !settings.clis.length;
  fillModels();
}
const fillLang = () => {
  options($('set-lang'), Object.entries(LANGS), getLang());
  $('set-theme').value = document.documentElement.dataset.theme;
};
$('set-cli').addEventListener('change', fillModels);
$('set-offline').addEventListener('change', fillModels);
$('set-model').addEventListener('change', () => fillEfforts($('set-effort').value));
$('find-clis').addEventListener('click', async () => {
  $('find-clis').disabled = true;
  $('find-clis').textContent = t('Aranıyor…');
  try { showChoice(await rcs.findClis()); } finally {
    $('find-clis').disabled = false;
    $('find-clis').textContent = t('Yeniden ara');
  }
  fillSettings();
});
$('show-guide').addEventListener('click', async () => {
  $('guide-text').textContent = await rcs.getGuide();
  $('guide').showModal();
});

$('open-settings').addEventListener('click', async () => {
  showChoice(await rcs.getSettings());
  fillLang();
  fillSettings();
  $('settings').returnValue = ''; // Esc leaves it as it is: a save made before must not be made again
  $('settings').showModal();
});
$('settings').addEventListener('close', async () => {
  if ($('settings').returnValue !== 'save') return;
  if ($('set-lang').value !== getLang()) {
    localStorage.setItem('lang', setLang($('set-lang').value));
    relabel();
  }
  setTheme($('set-theme').value);
  localStorage.setItem('theme', document.documentElement.dataset.theme);
  if (!settings.clis.length) return;
  const off = $('set-offline').checked, before = settings.cli + ' ' + settings.model;
  showChoice(await rcs.setSettings(off ? { cli: 'none', model: '', effort: '' }
    : { cli: $('set-cli').value, model: $('set-model').value, effort: $('set-effort').value }));
  if (off && before.trim() && $('messages').children.length > 1)
    addMessage('app', t('Çevrimdışı mod açık: sohbete yalnızca fotoğraf eklenir ve küp buradan kurulur; çözmek için küpün altındaki «Çöz» düğmesine bas.'));
  if (toolOf(settings.cli) && settings.cli + ' ' + settings.model !== before && $('messages').children.length > 1)
    addMessage('app', t('Araç ya da model değişti: yeni seçim önceki konuşmayı bilmiyor, ekrandaki küpü ise her mesajda görür.'));
});

let greeting = null; // the chat's first message: written again when the language changes
const welcomeText = () => (settings && !toolOf(settings.cli) ? [
  'Bulmacanı fotoğraflarından kur ve çöz. 60 bulmaca desteklenir: 2x2–21x21 küpler, ayna küp, Pyraminx, Skewb, Megaminx, Square-1 ve daha fazlası; bulmacayı sol üstteki listeden seç.',
  ['1 · «Fotoğraf ekle» ile her yüzden bir fotoğraf ekle: küpte altı, diğer bulmacalarda yüz sayısı kadar. Her yüzü tam karşıdan, bulmacadan farklı renkte düz bir zeminde çek. Sürükleyip bırakmak ve Ctrl+V de çalışır. Fotoğraflar başka bir bulmacayı gösteriyorsa o bulmaca kendiliğinden seçilir.',
    'İstersen her fotoğrafın altındaki listeden hangi yüz olduğunu seç; küp o duruşta kurulur. Seçmezsen yüzlerin yeri otomatik bulunur.',
    '2 · «Küpü kur»a bas.',
    '3 · Bulmaca ekranda görününce altındaki «Çöz»e bas. Yanındaki listeden çözüm yolunu seçebilirsin; hamleler solda tek tek gösterilir.'],
  ['Karıştır, Sıfırla, Geri al ve İleri al düğmeleri bulmacanın altında. Bir katmanı çevirmek için bulmacanın üstünde sürükle.',
    'Bir renk yanlış okunduysa «Açılım»a geç, «Boya»dan doğru rengi seç ve kareye tıkla; parçalar ona göre yer değiştirir, bulmaca çözülebilir kalır.',
    'Hız denemesi için «Süre ölçer», bulmacayı adım adım öğrenmek için «Eğitim» en üstte.'],
] : [
  'Bulmacanın fotoğraflarını buraya sürükle, yapıştır (Ctrl+V) ya da 📎 ile ekle. 60 bulmaca desteklenir: 2x2–21x21 küpler, ayna küp, Pyraminx, Skewb, Megaminx, Square-1 ve daha fazlası; bulmacayı sol üstteki listeden seç.',
  'Her yüz görünmeli: küpte her yüz için bir fotoğraf ya da karşılıklı iki köşeden 2 fotoğraf (her birinde 3 yüz), diğer bulmacalarda her yüzden bir fotoğraf. Fotoğraflar başka bir bulmacayı gösteriyorsa o bulmaca kendiliğinden seçilir. Bulmaca ekranda kurulunca «çöz» yaz; adımlar solda tek tek oynar.',
  'Katmanları fareyle de çevirebilirsin: bulmacanın üstünde sürükle. Çöz düğmesinin yanındaki listeden çözüm yolunu seç (en kısa, katman katman, yalnızca bir bölüm ya da bir desen); «katman katman çöz», «dama deseni yap» da yazabilirsin.',
  ['Bir renk yanlış okunduysa «Açılım»a geç, «Boya»dan doğru rengi seç ve kareye tıkla; parçalar ona göre yer değiştirir, bulmaca çözülebilir kalır.',
    'Hız denemesi için «Süre ölçer», bulmacayı adım adım öğrenmek için «Eğitim» en üstte.'],
]).map((part) => [part].flat().map((line) => t(line)).join('\n')).join('\n\n');
// The browser version cannot reach an AI tool: the chat's header points at the desktop app.
$('get-app').hidden = !document.documentElement.classList.contains('web');
// In the browser the theme and the language are changed straight from the chat header, not in Settings.
$('web-theme').addEventListener('click', () => {
  setTheme(THEMES[(THEMES.indexOf(document.documentElement.dataset.theme) + 1) % THEMES.length]);
  localStorage.setItem('theme', document.documentElement.dataset.theme);
});
const langMenu = (open) => {
  $('lang-menu').hidden = !open;
  $('web-lang').setAttribute('aria-expanded', String(open));
  if (!open) return;
  $('lang-menu').replaceChildren(...Object.entries(LANGS).map(([code, name]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('role', 'menuitemradio');
    b.setAttribute('aria-checked', String(code === getLang()));
    b.lang = code;
    b.textContent = name;
    b.addEventListener('click', () => {
      langMenu(false);
      if (code === getLang()) return;
      localStorage.setItem('lang', setLang(code));
      relabel();
    });
    return b;
  }));
  $('lang-menu').querySelector('[aria-checked="true"]').focus();
};
$('web-lang').addEventListener('click', () => langMenu($('lang-menu').hidden));
// On a phone the theme and the language sit in the top row, right of the puzzle box, so they are in
// reach whichever panel is open; on a wider screen they stay in the chat header, before Settings.
{
  const phone = matchMedia('(max-width: 760px)'), wrap = document.querySelector('.lang-wrap');
  const place = () => {
    langMenu(false);
    if (phone.matches) $('bar').append($('web-theme'), wrap);
    else $('open-settings').before($('web-theme'), wrap);
  };
  phone.addEventListener('change', place);
  place();
}
document.addEventListener('pointerdown', (e) => { if (!e.target.closest('.lang-wrap')) langMenu(false); });
$('lang-menu').addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { langMenu(false); $('web-lang').focus(); }
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    const items = [...$('lang-menu').children], i = items.indexOf(document.activeElement);
    items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
  }
});
function welcome() {
  greeting = addMessage('app', welcomeText());
}

// The language was changed: all that is written on the page is written again. What was said in the
// chat stays as it was said, but for the greeting.
function relabel() {
  translatePage(document);
  layerHelp();
  for (const b of $('puzzles').querySelectorAll('button')) b.textContent = maybe(PUZZLE_LABEL[b.dataset.puzzle] || b.dataset.puzzle);
  for (const h of $('puzzles').querySelectorAll('.group')) h.textContent = t(h.dataset.group);
  namePick();
  namePalette();
  buildTurnButtons();
  buildMethods(true);
  drawNet();
  if (solution) {
    $('hold').textContent = holdText();
    $('chips').replaceChildren();
    renderSolution();
  }
  renderTray();
  showUpdate();
  timer.relabel();
  learn.relabel();
  if (greeting && greeting.isConnected) greeting.textContent = welcomeText();
  if (settings) showChoice(settings);
  else $('cli-name').textContent = t('yapay zekâ araçları aranıyor…');
}

// ---------- the speedcubing timer ----------
// Its button stands beside the puzzle box. While it is open the stage shows the timer's scrambled
// puzzle, not the solver's, which is put back as it was (with the camera where it stood) on closing.
let solverCamera = null;
// Another puzzle on the stage (the timer's or a lesson's), or the solver's own again (null).
function showOnStage(shown) {
  if (shown) {
    // A lesson on a picture cube is the super cube's lesson, with the pictures on it.
    if (cube.pictures && shown.kind === 'super' && shown.n === 3) shown.pictures ||= cube.pictures;
    if (!solverCamera || solverCamera.cube !== cube) solverCamera = { cube, at: view.camera.position.clone(), up: view.camera.up.clone(), target: view.controls.target.clone() };
    view.setCube(shown);
    return;
  }
  view.setCube(cube);
  if (solverCamera && solverCamera.cube === cube) {
    view.camera.position.copy(solverCamera.at);
    view.camera.up.copy(solverCamera.up);
    view.controls.target.copy(solverCamera.target);
    view.controls.update();
  }
  solverCamera = null;
}
const stageChanged = (on) => {
  if (on) { playing = false; puzzleMenu(false); if (solution) renderSolution(); }
};
timer = createTimer({
  puzzle: () => puzzle,
  puzzleName: () => maybe(PUZZLE_LABEL[puzzle] || puzzle),
  scramble: () => {
    const mixed = freshPuzzle(puzzle);
    const moves = mixed.twisty ? mixed.scramble() : scramble(mixed.n);
    for (const m of moves) mixed.applyParsed(mixed.twisty ? mixed.parse(m) : parseMove(m, mixed.n));
    return { moves, cube: mixed };
  },
  show: showOnStage,
  changed: stageChanged,
});
// The lessons: the same stage, the lesson's puzzle on it; the timer and a lesson are never open together.
learn = createLearn({
  puzzle: () => (puzzle === 'picture' ? 'super' : puzzle), // a picture cube is taught as the super cube it is
  cube: () => cube,
  puzzleName: () => maybe(PUZZLE_LABEL[puzzle] || puzzle),
  view,
  show: showOnStage,
  changed: stageChanged,
});
// Turns still running finish on the solver's cube before the stage changes over.
$('timer-pick').addEventListener('click', async () => {
  if (!timer.on) { playing = false; await queue; await view.dragDone; }
  learn.close();
  timer.toggle();
});
$('learn-pick').addEventListener('click', async () => {
  if (!learn.on) { playing = false; await queue; await view.dragDone; }
  timer.close();
  learn.toggle();
});

$('cli-name').textContent = t('yapay zekâ araçları aranıyor…');
const ready = rcs.getSettings().then(showChoice);
setPuzzle('3x3');
welcome();
growInput();

// ---------- built-in check (main runs it with --selftest) ----------

window.selftest = async (options = {}) => {
  testing = true;
  const chosen = shown;
  setView('3d');
  const report = { sizes: {}, solved: {} };
  if (options.chat) {
    $('input').value = '5x5 küpü aç';
    await send();
    report.chat = { puzzle, said: $('messages').lastElementChild.textContent };
  }
  for (const p of PUZZLES) {
    setPuzzle(p);
    for (const m of randomMoves(20)) turn(m, 0);
    await queue;
    report.sizes[p] = { cubies: cube.cubies.length, groups: view.groups.length, scrambled: !cube.isSolved() };
  }
  for (const p of ['2x2', '3x3', 'mirror', 'void', 'super', 'picture', ...Object.keys(SHAPES), ...Object.keys(TWISTY), '4x4', '5x5', '6x6', '7x7', '8x8', '9x9', '10x10', '11x11', '12x12', '13x13', '14x14', '15x15', '16x16', '17x17', '18x18', '19x19', '20x20', '21x21']) {
    setPuzzle(p);
    const mixed = randomMoves(25);
    if (cube.n === 3) mixed.push('M', "E'", 'R', 'S2', 'U');
    for (const m of mixed) turn(m, 0);
    await queue;
    const found = await solve();
    const count = solution ? solution.moves.length : -1;
    const answer = solution ? solution.moves.join(' ') : '';
    if (found) { while (solution.at < solution.moves.length) stepForward(0); await queue; }
    report.solved[p] = { found, moves: count, solved: cube.isSolved() };
    // Enough to do it again by hand, and what the app said about it.
    if (!cube.isSolved()) Object.assign(report.solved[p], { mixed: mixed.join(' '), answer, note: lastNote });
  }
  // A picture cube mixed, each face drawn as a photo taken straight on would show it, and read back
  // from those six photos and its six pictures as they are: the same tiles in the same places.
  {
    setPuzzle('picture');
    for (const m of ['R', 'U', "F'", 'L2', 'D', "B'", 'R2', "U'", 'F', 'L']) turn(m, 0);
    await queue;
    const before = stickersNow(cube), pics = cube.pictures;
    const whole = pics.map((pic) => {
      const c = document.createElement('canvas');
      c.width = pic.width;
      c.height = pic.height;
      c.getContext('2d').putImageData(new ImageData(pic.data, pic.width, pic.height), 0, 0);
      return c;
    });
    const photos = [];
    for (const f of ['F', 'U', 'R', 'D', 'L', 'B']) {
      const c = document.createElement('canvas');
      c.width = c.height = 380;
      const g = c.getContext('2d');
      g.fillStyle = '#8a8f96';
      g.fillRect(0, 0, 380, 380);
      g.fillStyle = '#111';
      g.fillRect(34, 34, 312, 312);
      for (let j = 0; j < 9; j++) {
        const s = before[FACES.indexOf(f) * 9 + j], w = pics[0].width / 3;
        g.save();
        g.translate(40 + (j % 3) * 102 + 48, 40 + Math.floor(j / 3) * 102 + 48);
        g.rotate(s.turn * Math.PI / 2);
        g.drawImage(whole[FACES.indexOf(s.face)], (s.cell % 3) * w, Math.floor(s.cell / 3) * w, w, w, -48, -48, 96, 96);
        g.restore();
      }
      photos.push({ blob: await new Promise((resolve) => c.toBlob(resolve, 'image/png')), solved: false });
    }
    for (const c of whole) photos.push({ blob: await new Promise((resolve) => c.toBlob(resolve, 'image/png')), solved: true });
    const built = await pictureFromPhotos(photos);
    const after = built ? stickersNow(cube) : [];
    const off = built ? before.filter((s, i) => s.cell !== 4 && (s.face !== after[i].face || s.cell !== after[i].cell || s.turn !== after[i].turn)).length : -1;
    report.picture = { built, off, middles: built ? before.filter((s, i) => s.cell === 4 && s.face === after[i].face && s.turn === after[i].turn).length : 0, ownPictures: cube.pictures !== pics, note: lastNote };
    if (built) {
      await openMark([photos[0]]);
      const open = $('mark').open, knobs = $('mark-svg').querySelectorAll('.knob').length;
      $('mark-ok').click();
      const set = photos[0].corners ? photos[0].corners.flat().map((v) => Math.round(v * 380)) : null;
      const again = await pictureFromPhotos(photos);
      const now = again ? stickersNow(cube) : [];
      report.picture.marked = { open, knobs, set, closed: !$('mark').open, built: again, note: lastNote,
        off: again ? before.filter((s, n) => s.face !== now[n].face || s.cell !== now[n].cell || s.turn !== now[n].turn).length : -1 };
    }
  }
  report.ways = {};
  for (const way of ['layers', 'cross', 'first', 'f2l', 'pattern:checker', 'pattern:spots', 'pattern:incube', 'pattern:superflip']) {
    setPuzzle('3x3');
    for (const m of scramble(3, 25)) turn(m, 0);
    await queue;
    const found = await solve(way);
    const stages = solution ? solution.stages.map((st) => st.label) : [];
    if (found) { while (solution.at < solution.moves.length) stepForward(0); await queue; }
    const f = cube.facelets();
    const side = (from) => [1, 2, 4, 5].every((x) => f.slice(x * 9 + from, x * 9 + 9).every((v) => v === f[x * 9 + 4]));
    const bottom = f.slice(27, 36).every((v) => v === f[31]);
    const good = way === 'layers' ? cube.isSolved()
      : way === 'cross' ? [28, 30, 32, 34].every((i) => f[i] === f[31]) && [1, 2, 4, 5].every((x) => f[x * 9 + 7] === f[x * 9 + 4])
      : way === 'first' ? bottom && side(6)
      : way === 'f2l' ? bottom && side(3)
      : way === 'pattern:checker' ? f.join('') === new Cube(3).apply('M2 E2 S2').facelets().join('')
      : way === 'pattern:superflip' ? [1, 3, 5, 7].every((i) => f[i] !== f[4]) && [0, 2, 6, 8].every((i) => f[i] === f[4])
      : !cube.isSolved() && solution.stages.some((st) => st.label.startsWith('Desen'));
    report.ways[way] = { found, good, stages: stages.length };
  }
  setPuzzle('5x5');
  for (const m of scramble(5, 30)) turn(m, 0);
  await queue;
  const drawn = await solve('pattern:checker');
  if (drawn) { while (solution.at < solution.moves.length) stepForward(0); await queue; }
  report.ways['5x5 checker'] = { found: drawn, good: cube.facelets().join('') === new Cube(5).apply('2R2 2L2 2U2 2D2 2F2 2B2').facelets().join('') };
  setPuzzle('fisher');
  for (const m of [...scramble(3, 25), 'M', 'S', ...scramble(3, 5)]) turn(m, 0);
  await queue;
  const shaped = await solve('layers');
  if (shaped) { while (solution.at < solution.moves.length) stepForward(0); await queue; }
  report.ways['fisher layers'] = { found: shaped, good: cube.isSolved() };
  setPuzzle('4x4');
  report.ways['4x4 no layers'] = { found: true, good: (await solve('layers')) === false };

  setPuzzle('3x3');
  await turn('R', 150);
  await turn("U'", 150);
  report.animated = cube.facelets().join('') === new Cube(3).apply("R U'").facelets().join('');

  // Mouse: on the front face, right along the top row is U', up along the right column is R,
  // and on a 4x4 the pull takes the inner layer under the pointer alone.
  const pull = async (size, from, by, expected) => {
    setPuzzle(size);
    await new Promise((r) => setTimeout(r, 120));
    const el = $('stage').querySelector('canvas');
    const a = view.toClient(new Vector3(...from));
    const b = view.toClient(new Vector3(...from).add(new Vector3(...by)));
    const fire = (type, k) => el.dispatchEvent(new PointerEvent(type, {
      clientX: a.x + (b.x - a.x) * k, clientY: a.y + (b.y - a.y) * k,
      button: 0, buttons: type === 'pointerup' ? 0 : 1, pointerId: 7, pointerType: 'mouse', isPrimary: true, bubbles: true,
    }));
    fire('pointerdown', 0);
    for (let i = 1; i <= 10; i++) fire('pointermove', i / 10);
    fire('pointerup', 1);
    await view.dragDone;
    const fresh = cube.twisty ? new Twisty(cube.kind) : new Cube(cube.n);
    return cube.facelets().join(' ') === fresh.apply(expected).facelets().join(' ');
  };
  // The right button pulled down the view twice takes the camera over the top of the cube: it
  // ends upside down, which a camera held to a level horizon never does.
  const overTheTop = async () => {
    setPuzzle('mirror');
    await new Promise((r) => setTimeout(r, 120));
    const el = $('stage').querySelector('canvas'), box = el.getBoundingClientRect();
    const fire = (type, y, buttons) => el.dispatchEvent(new PointerEvent(type, {
      clientX: box.left + 24, clientY: box.top + y, button: 2, buttons, pointerId: 7, pointerType: 'mouse', isPrimary: true, bubbles: true,
    }));
    // How far a pull turns the view depends on the screen, so it pulls until upside down or six times.
    let up = 1;
    for (let n = 0; n < 6 && up >= -0.5; n++) {
      fire('pointerdown', 20, 2);
      for (let i = 1; i <= 10; i++) {
        fire('pointermove', 20 + i * 25, 2);
        await new Promise(requestAnimationFrame); // the controls take one move a frame
      }
      fire('pointerup', 270, 0);
      await new Promise((r) => setTimeout(r, 300));
      up = view.camera.up.y;
    }
    view.resetCamera();
    return up < -0.5;
  };
  report.overTheTop = await overTheTop();
  report.net = await netSelfTest();
  report.dragged = {
    topRowRight: await pull('3x3', [0, 1, 1.5], [1.2, 0, 0], "U'"),
    rightColumnUp: await pull('3x3', [1, 0, 1.5], [0, 1.2, 0], 'R'),
    innerLayer: await pull('4x4', [0.5, 0.5, 2], [0, 1.6, 0], '2R'),
    // The biggest cube: its pieces drawn as copies of one mesh, the fourth layer from the right still taken alone
    // (a sticker's middle on an odd size lies on a whole number; the pull is longer, the face being far out).
    biggest: await pull('15x15', [4, 0, 7.5], [0, 6, 0], '4R'),
    shortPullStays: await pull('3x3', [1, 0, 1.5], [0, 0.2, 0], ''),
    // Fisher: the top face is flat; its front strip pulled to the right is F, as on a cube.
    shapeTop: await pull('fisher', [0, 1.5, 1.1], [1, 0, 0], 'F'),
    // Octahedron: on the slanted face up-front-right, near the top, a pull to the right turns the top layer.
    shapeSlant: await pull('octa', [0.25, 1.8, 0.25], [0.55, 0, -0.55], "U'"),
    // Pyraminx, front face: the piece under the top tip pulled to the right turns the top two layers.
    pyraminxTop: await pull('pyraminx', [0, 1.2, 0.5834], [0.6, 0, 0], "U'"),
    // Skewb, top face near the front right corner, pulled towards the front left: the half round the
    // corner below carries it there.
    skewbHalf: await pull('skewb', [1, 1.5, 1], [-0.9, 0, 0.9], "DFR'"),
    // 2x2x3, front face, right column pulled up: only a half turn can be made there.
    towerHalf: await pull('tower', [0.5, 0, 1], [0, 1.6, 0], 'R2'),
  };

  const photo = new Cube(3).apply(scramble(3, 25).join(' '));
  const read = FACES.map((_, i) => photo.facelets().slice(i * 9, i * 9 + 9));
  const turned = [read[0], read[1], read[2], read[3], read[4].slice().reverse(), read[5]];
  const fixed = await rcs.repair({ n: 3, faces: turned });
  report.repair = fixed.ok && fixed.colors.join('') === photo.facelets().join('');

  // The settings dialog lists every tool found, and each tool its own models and levels of thinking.
  await ready;
  report.header = $('cli-name').textContent;
  fillSettings();
  report.tools = settings.clis.map((c) => {
    $('set-cli').value = c.id;
    fillModels();
    return { id: c.id, version: c.version, models: $('set-model').options.length, model: $('set-model').value, efforts: $('effort-label').hidden ? 0 : $('set-effort').options.length, effort: $('set-effort').value };
  });
  fillSettings();
  const speed = $('speed').value;
  report.pace = [120, 900].map((v) => { $('speed').value = v; return pace(); });
  $('speed').value = speed;
  report.mirrorPhotos = await mirrorSelfTest();
  report.colorPhotos = await colorSelfTest();
  if (options.photos) report.dropped = await droppedTest(options.photos);
  report.timer = await timerSelfTest();
  report.learn = await learnSelfTest();

  report.ok = Object.values(report.sizes).every((s) => s.cubies === s.groups && s.scrambled)
    && Object.values(report.solved).every((s) => s.found && s.solved)
    && Object.values(report.ways).every((w) => w.found && w.good)
    && report.picture.built && report.picture.off === 0
    && report.animated && report.overTheTop && Object.values(report.net).every(Boolean) && Object.values(report.dragged).every(Boolean) && report.repair && report.mirrorPhotos.same && report.mirrorPhotos.solved && Object.values(report.colorPhotos).every(Boolean) && Object.values(report.timer).every(Boolean) && Object.values(report.learn).every(Boolean) && (!report.chat || report.chat.puzzle === '5x5');
  // Every puzzle's buttons and lists once in each of the other languages; main asks afterwards for
  // the texts that were found without their words.
  for (const lang of Object.keys(LANGS).filter((code) => code !== 'tr')) {
    setLang(lang);
    relabel();
    for (const p of PUZZLES) setPuzzle(p);
    learn.checkWords();
  }
  setLang('tr');
  relabel();
  const moves = scramble(3, 25).join(' ');
  report.photoCube = new Cube(3).apply(moves).facelets().join('');
  setView(chosen);
  report.shots = [
    { name: 'app-settings', puzzle: '3x3', moves, dialog: 'settings' },
    { name: 'app-guide', puzzle: '3x3', moves, dialog: 'guide' },
    { name: 'app-net', puzzle: '3x3', moves, view: 'both' },
    { name: 'app-net-mirror', puzzle: 'mirror', moves: "R U F' L2 D B'", view: 'both' },
    { name: 'app-net-only', puzzle: '5x5', moves: "R U 2F' D2 2R B'", view: 'net' },
    { name: 'app-net-pyraminx', puzzle: 'pyraminx', moves: "U R' l B u", view: 'both' },
    { name: 'app-net-megaminx', puzzle: 'megaminx', moves: "R U F'", view: 'both' },
    { name: 'app-net-gigaminx', puzzle: 'gigaminx', moves: "R Uw F' DRw", view: 'both' },
    { name: 'app-gigaminx-wide', puzzle: 'gigaminx', moves: "R Uw F' DRw", wide: true },
    { name: 'app-net-square1', puzzle: 'square1', moves: '', view: 'both' },
    { name: 'app-net-square2', puzzle: 'square2', moves: '/ (1,0) / (0,2) / (-3,1)', view: 'both' },
    { name: 'app-net-barrel', puzzle: 'barrel', moves: "R U F'", view: 'net' },
    { name: 'app-net-axis-light', puzzle: 'axis', moves: "R U F'", view: 'both', theme: 'light' },
    ...(report.dropped ? [{ name: 'app-dropped', keep: true }] : []),
    { name: 'photo-front', puzzle: '3x3', moves, canvasOnly: true },
    { name: 'photo-back', puzzle: '3x3', moves, canvasOnly: true, back: true },
    { name: 'app-solution', puzzle: '3x3', moves, solve: 'layers', steps: 30 },
    { name: 'app-void', puzzle: 'void', moves: "R U F' L2 D B'" },
    { name: 'app-pyraminx', puzzle: 'pyraminx', moves: '' },
    { name: 'app-skewb', puzzle: 'skewb', moves: '' },
    { name: 'app-diamond', puzzle: 'diamond', moves: '' },
    { name: 'app-dino', puzzle: 'dino', moves: '' },
    { name: 'app-tower', puzzle: 'tower', moves: '' },
    { name: 'app-floppy', puzzle: 'floppy', moves: '' },
    { name: 'app-pyraminx-mixed', puzzle: 'pyraminx', moves: "U R' l B u", solve: 'short', steps: 2 },
    { name: 'app-skewb-mixed', puzzle: 'skewb', moves: "UFR DFR' UFL" },
    { name: 'app-dino-mixed', puzzle: 'dino', moves: "UFR DBL'" },
    { name: 'app-tower-mixed', puzzle: 'tower', moves: 'U R2 D F2' },
    { name: 'app-super', puzzle: 'super', moves: "M E M' U M E' M' U'" },
    { name: 'app-picture', puzzle: 'picture', moves: '' },
    { name: 'app-picture-mixed', puzzle: 'picture', moves: "R U F' L2 D", view: 'both' },
    { name: 'app-fisher', puzzle: 'fisher', moves: '' },
    { name: 'app-axis', puzzle: 'axis', moves: '' },
    { name: 'app-morphix', puzzle: 'morphix', moves: '' },
    { name: 'app-octa', puzzle: 'octa', moves: '' },
    { name: 'app-barrel', puzzle: 'barrel', moves: '' },
    { name: 'app-pyramorphix', puzzle: 'pyramorphix', moves: '' },
    { name: 'app-mirror2', puzzle: 'mirror2', moves: '' },
    // The puzzles of the last round, each with its net beside it.
    { name: 'app-minipyraminx', puzzle: 'minipyraminx', moves: "u l'", view: 'both' },
    { name: 'app-masterpyraminx', puzzle: 'masterpyraminx', moves: "U Lw' u", view: 'both' },
    { name: 'app-professorpyraminx', puzzle: 'professorpyraminx', moves: "U Lw' 4Rw", view: 'both' },
    { name: 'app-ultimate', puzzle: 'ultimate', moves: "UFR DFR'", view: 'both' },
    { name: 'app-dino4', puzzle: 'dino4', moves: "UFR DBL'", view: 'both' },
    { name: 'app-redi', puzzle: 'redi', moves: "UFR UBR'", view: 'both' },
    { name: 'app-fadi', puzzle: 'fadi', moves: '', view: 'both' },
    { name: 'app-fadi-mixed', puzzle: 'fadi', moves: "UFR UBRw' DFLw", view: 'both' },
    { name: 'app-domino', puzzle: 'domino', moves: 'U R2 D F2', view: 'both' },
    { name: 'app-cuboid334', puzzle: 'cuboid334', moves: 'Uw R2 D F2', view: 'both' },
    { name: 'app-cuboid344', puzzle: 'cuboid344', moves: "R U2 L' Uw2", view: 'both' },
    { name: 'app-crystal', puzzle: 'crystal', moves: "R U F'", view: 'both' },
    { name: 'app-teraminx', puzzle: 'teraminx', moves: "R Uw F' 3DRw", view: 'both' },
    { name: 'app-square0', puzzle: 'square0', moves: "/ U' /", view: 'both' },
    { name: 'g3-learn-fadi-wings', puzzle: 'fadi', moves: '', learn: { step: 4, case: 0, made: 3 } },
    { name: 'g3-learn-teraminx-centres-en', puzzle: 'teraminx', moves: '', learn: { step: 2, case: 1, made: 1 }, lang: 'en' },
    { name: 'app-mirror4', puzzle: 'mirror4', moves: '' },
    { name: 'app-mirror4-mixed', puzzle: 'mirror4', moves: "R 2U F' L2 2R D B'" },
    { name: 'app-mirror5', puzzle: 'mirror5', moves: '' },
    { name: 'app-mirror5-mixed', puzzle: 'mirror5', moves: "R 2U F' L2 2R D B'" },
    { name: 'app-dodeca2', puzzle: 'dodeca2', moves: '' },
    { name: 'app-dodeca2-mixed', puzzle: 'dodeca2', moves: "R U F' R2 U'" },
    { name: 'app-fisher-mixed', puzzle: 'fisher', moves: "R U F' L2 D B' M", solve: 'short', steps: 4 },
    { name: 'app-fisher4', puzzle: 'fisher4', moves: '' },
    { name: 'app-fisher4-mixed', puzzle: 'fisher4', moves: "R 2U F' L2 2R D B'" },
    { name: 'app-axis-mixed', puzzle: 'axis', moves: "R U F'" },
    { name: 'app-morphix-mixed', puzzle: 'morphix', moves: "R U F'" },
    { name: 'app-octa-mixed', puzzle: 'octa', moves: "R U' F" },
    { name: 'app-4x4', puzzle: '4x4', moves: "R U 2F' D2 2R B'", solve: 'short', steps: 40 },
    { name: 'app-10x10', puzzle: '10x10', moves: "R U 3F' 5D2 2R B'" },
    { name: 'app-15x15', puzzle: '15x15', moves: "R U 3F' 7D2 2R B' 6Lw" },
    { name: 'app-21x21', puzzle: '21x21', moves: "R U 3F' 10D2 2R B' 9Lw", view: 'both' },
    { name: 'app-mirror', puzzle: 'mirror', moves: "R U F' L2 D B'" },
    { name: 'app-7x7', puzzle: '7x7', moves: "R U 2F' 3Lw D2 B'" },
    { name: 'app-floppy-mixed', puzzle: 'floppy', moves: 'R2 F2' },
    { name: 'app-offline', puzzle: '3x3', moves, offline: true },
    { name: 'app-settings-offline', puzzle: '3x3', moves, dialog: 'settings', offline: true },
    { name: 'app-offline-pl', puzzle: '3x3', moves, offline: true, lang: 'pl' },
    { name: 'app-light', puzzle: '3x3', moves, theme: 'light' },
    { name: 'app-settings-light', puzzle: '3x3', moves, dialog: 'settings', theme: 'light' },
    { name: 'app-white', puzzle: '3x3', moves, theme: 'white' },
    { name: 'app-puzzles', puzzle: '3x3', moves, puzzles: true },
    { name: 'app-puzzles-light', puzzle: '3x3', moves, puzzles: true, theme: 'light' },
    { name: 'app-puzzles-white', puzzle: '3x3', moves, puzzles: true, theme: 'white' },
    { name: 'app-4x4-light', puzzle: '4x4', moves: "R U 2F' D2 2R B'", theme: 'light' },
    { name: 'app-4x4-white', puzzle: '4x4', moves: "R U 2F' D2 2R B'", theme: 'white' },
    { name: 'app-update', puzzle: '3x3', moves, update: '0.11.0' },
    { name: 'app-update-light', puzzle: '3x3', moves, update: '0.11.0', theme: 'light' },
    { name: 'app-en', puzzle: '3x3', moves, solve: 'layers', steps: 3, view: 'both', lang: 'en' },
    { name: 'app-pl', puzzle: '3x3', moves, solve: 'layers', steps: 3, view: 'both', lang: 'pl' },
    { name: 'app-settings-en', puzzle: '3x3', moves, dialog: 'settings', lang: 'en' },
    { name: 'app-settings-pl', puzzle: '3x3', moves, dialog: 'settings', lang: 'pl' },
    { name: 'app-pl-skewb', puzzle: 'skewb', moves: "UFR DFR' UFL", solve: 'short', steps: 2, lang: 'pl' },
    { name: 'app-en-5x5', puzzle: '5x5', moves: "R U 2F' D2 2R B'", solve: 'short', steps: 5, lang: 'en' },
    // The five later languages: the page and Settings in each (main takes each again in the smallest window).
    ...['fr', 'es', 'pt', 'it', 'de'].flatMap((lang) => [
      { name: 'app-' + lang, puzzle: '3x3', moves, solve: 'layers', steps: 3, view: 'both', lang },
      { name: 'app-settings-' + lang, puzzle: '3x3', moves, dialog: 'settings', lang },
    ]),
    { name: 'app-offline-de', puzzle: '3x3', moves, offline: true, lang: 'de' },
    { name: 'app-puzzles-de', puzzle: '4x4', moves: "R U 2F' D2 2R B'", puzzles: true, lang: 'de' },
    { name: 'app-fr-megaminx', puzzle: 'megaminx', moves: "R U F'", lang: 'fr' },
    // The timer: empty, timing, asking whether the puzzle was solved, and with a list of times.
    ...['dark', 'light'].flatMap((theme) => ['idle', 'run', 'ask', 'list'].map((state) => (
      { name: 'app-timer-' + state + (theme === 'dark' ? '' : '-light'), puzzle: '3x3', moves: '', timer: state, theme }))),
    { name: 'app-timer-list-white', puzzle: '3x3', moves: '', timer: 'list', theme: 'white' },
    { name: 'app-timer-list-de', puzzle: '3x3', moves: '', timer: 'list', lang: 'de' },
    { name: 'app-timer-ask-de', puzzle: '3x3', moves: '', timer: 'ask', lang: 'de' },
    { name: 'app-timer-pl-pyraminx', puzzle: 'pyraminx', moves: '', timer: 'list', lang: 'pl' },
    // The lessons: a step with its case half played, in each theme, another language, other puzzles.
    { name: 'app-learn-cross', puzzle: '3x3', moves: '', learn: { step: 2, case: 3, made: 2 } },
    { name: 'app-learn-cross-light', puzzle: '3x3', moves: '', learn: { step: 2, case: 3, made: 2 }, theme: 'light' },
    { name: 'app-learn-middle-white', puzzle: '3x3', moves: '', learn: { step: 4, case: 0, made: 5 }, theme: 'white' },
    { name: 'app-learn-notation', puzzle: '3x3', moves: '', learn: { step: 1, case: 1, made: 0 } },
    { name: 'app-learn-ycross-de', puzzle: '3x3', moves: '', learn: { step: 5, case: 1, made: 4 }, lang: 'de' },
    { name: 'app-learn-turned-fr', puzzle: '3x3', moves: '', learn: { step: 8, case: 0, made: 99 }, lang: 'fr', theme: 'light' },
    { name: 'app-learn-2x2', puzzle: '2x2', moves: '', learn: { step: 2, case: 1, made: 3 } },
    { name: 'app-learn-super-en', puzzle: 'super', moves: '', learn: { step: 9, case: 1, made: 8 }, lang: 'en' },
    { name: 'app-learn-fisher', puzzle: 'fisher', moves: '', learn: { step: 0, case: 0, made: 0 } },
    { name: 'app-learn-morphix', puzzle: 'morphix', moves: '', learn: { step: 3, case: 0, made: 1 }, theme: 'light' },
    { name: 'app-learn-void-pl', puzzle: 'void', moves: '', learn: { step: 9, case: 0, made: 6 }, lang: 'pl' },
    // The guided solve: the scramble to copy, a step part way, a big cube's step.
    { name: 'app-learn-guided-start', puzzle: '3x3', moves: '', learn: { guided: 0, made: 6 } },
    { name: 'app-learn-guided-cross-en', puzzle: '3x3', moves: '', learn: { guided: 1, made: 3 }, lang: 'en', theme: 'light' },
    { name: 'app-learn-guided-4x4-white', puzzle: '4x4', moves: '', learn: { guided: 2, made: 5 }, theme: 'white' },
    // Big cubes: the reduction method, each size its own lesson.
    { name: 'app-learn-4x4-centre', puzzle: '4x4', moves: '', learn: { step: 2, case: 0, made: 1 } },
    { name: 'app-learn-4x4-oll-light', puzzle: '4x4', moves: '', learn: { step: 9, case: 0, made: 6 }, theme: 'light' },
    { name: 'app-learn-5x5-edges-en', puzzle: '5x5', moves: '', learn: { step: 6, case: 0, made: 1 }, lang: 'en', theme: 'white' },
    { name: 'app-learn-7x7-flip-fr', puzzle: '7x7', moves: '', learn: { step: 7, case: 2, made: 4 }, lang: 'fr', theme: 'light' },
    { name: 'app-learn-14x14-pll-de', puzzle: '14x14', moves: '', learn: { step: 10, case: 0, made: 4 }, lang: 'de' },
    { name: 'app-learn-15x15-notation', puzzle: '15x15', moves: '', learn: { step: 1, case: 6, made: 0 } },
    // Part 3: the twisty puzzles' lessons (g3-), desktop, dark and light, other languages.
    { name: 'g3-learn-megaminx-layers', puzzle: 'megaminx', moves: '', learn: { step: 4, case: 2, made: 4 } },
    { name: 'g3-learn-megaminx-co-light', puzzle: 'megaminx', moves: '', learn: { step: 8, case: 0, made: 9 }, theme: 'light' },
    { name: 'g3-learn-pyraminx-last', puzzle: 'pyraminx', moves: '', learn: { step: 5, case: 0, made: 3 } },
    { name: 'g3-learn-pyraminx-notation-en', puzzle: 'pyraminx', moves: '', learn: { step: 1, case: 2, made: 0 }, lang: 'en' },
    { name: 'g3-learn-skewb-centres-light', puzzle: 'skewb', moves: '', learn: { step: 3, case: 0, made: 4 }, theme: 'light' },
    { name: 'g3-learn-diamond-placed-de', puzzle: 'diamond', moves: '', learn: { step: 3, case: 0, made: 3 }, lang: 'de' },
    { name: 'g3-learn-dino-top-white', puzzle: 'dino', moves: '', learn: { step: 4, case: 0, made: 2 }, theme: 'white' },
    { name: 'g3-learn-tower-middle-fr', puzzle: 'tower', moves: '', learn: { step: 3, case: 1, made: 3 }, lang: 'fr', theme: 'light' },
    { name: 'g3-learn-floppy-edges', puzzle: 'floppy', moves: '', learn: { step: 3, case: 0, made: 2 } },
    { name: 'g3-learn-fto-centres-es', puzzle: 'fto', moves: '', learn: { step: 4, case: 0, made: 5 }, lang: 'es' },
    { name: 'g3-learn-kilominx-intro-pt', puzzle: 'kilominx', moves: '', learn: { step: 0, case: 2, made: 0 }, lang: 'pt' },
    { name: 'g3-learn-square1-shape', puzzle: 'square1', moves: '', learn: { step: 2, case: 1, made: 1 } },
    { name: 'g3-learn-gigaminx-centres', puzzle: 'gigaminx', moves: '', learn: { step: 2, case: 0, made: 1 } },
    { name: 'g3-learn-square2-bottom', puzzle: 'square2', moves: '', learn: { step: 3, case: 0, made: 2 } },
    { name: 'g3-learn-fisher4-centres', puzzle: 'fisher4', moves: '', learn: { step: 11, case: 0, made: 3 } },
    { name: 'g3-learn-square1-parity-it-light', puzzle: 'square1', moves: '', learn: { step: 6, case: 0, made: 10 }, lang: 'it', theme: 'light' },
    { name: 'g3-learn-skewb-layer-pl', puzzle: 'skewb', moves: '', learn: { step: 2, case: 2, made: 1 }, lang: 'pl' },
  ];
  return report;
};

// The cube laid flat: it shows what the 3D cube shows, a square painted on it is painted on the
// cube, two pieces of the mirror cube change places on it, and a puzzle without one stays in 3D.
async function netSelfTest() {
  const out = {};
  const square = (i) => $('net-svg').querySelector('rect[data-i="' + i + '"]');
  const click = (i) => square(i).dispatchEvent(new MouseEvent('click', { bubbles: true }));
  const fill = (c) => '#' + COLOR_HEX[c].toString(16).padStart(6, '0');
  setPuzzle('3x3');
  setView('both');
  for (const m of ['R', 'U', "F'", 'L2', 'D', "B'"]) turn(m, 0);
  await queue;
  const colors = cube.facelets();
  out.squares = $('net-svg').querySelectorAll('rect[data-i]').length === 54 && colors.every((c, i) => square(i).getAttribute('fill') === fill(c));
  // Every square is the sticker the 3D cube has there.
  const where = stickerAt(cube);
  out.stickers = where.every((at, i) => at && cube.cubies[at.ci].stickers[at.si].color === colors[i]);
  const was = paint;
  paint = colors[20] === 'R' ? 'O' : 'R';
  click(20);
  const after = cube.facelets();
  out.painted = after[20] === paint && after.filter((c, i) => c !== colors[i]).length === 1 && square(20).getAttribute('fill') === fill(paint);
  paint = was;
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const half = $('view3d').getBoundingClientRect(), all = $('stage').getBoundingClientRect();
  out.split = Math.abs(half.width - all.width / 2) < 2 && Math.abs($('stage').querySelector('canvas').getBoundingClientRect().width - half.width) < 2;

  setPuzzle('mirror');
  const home = cube.facelets('face'), same = () => cube.facelets('face').join('') === home.join('');
  const changed = () => cube.facelets('face').filter((l, i) => l !== home[i]).length;
  click(7);
  out.ringed = $('net-svg').querySelectorAll('.ring').length === 2;
  click(5);
  await queue;
  // The top sides were clicked, so top stays top and the two front sides change places.
  out.edges = changed() === 2 && cube.facelets('face')[19] === home[10] && cube.facelets('face')[10] === home[19];
  click(5); click(7);
  await queue;
  out.edgesBack = same();
  click(7); click(7);
  await queue;
  out.flipped = changed() === 2;
  click(7); click(7);
  await queue;
  click(0); click(0);
  await queue;
  out.cornerTurned = changed() === 3;
  for (let k = 0; k < 2; k++) { click(0); click(0); await queue; }
  out.cornerRound = same();
  // Corners of both hands: across a face, along an edge, and through the cube.
  for (const [a, b] of [[0, 8], [0, 2], [0, 29]]) {
    const from = slotFacelets(slotOf(a), a), to = slotFacelets(slotOf(b), b);
    click(a); click(b);
    await queue;
    const now = cube.facelets('face');
    out['corners' + a + '-' + b] = !same() && from.every((x, k) => now[to[k]] === home[x] && now[x] === home[to[k]])
      && now.every((l, i) => l === home[i] || from.includes(i) || to.includes(i));
    click(b); click(a);
    await queue;
    out['back' + a + '-' + b] = same();
  }
  click(0); click(1);
  out.edgeAfterCorner = $('net-svg').querySelectorAll('.ring').length === 2 && same();

  setView('net');
  out.alone = getComputedStyle($('view3d')).visibility === 'hidden' && $('net').getBoundingClientRect().width > all.width - 2;
  // Every puzzle unfolds: a Pyraminx into its four faces of nine stickers.
  setPuzzle('pyraminx');
  out.pyraminx = !$('net').hidden && $('net-svg').querySelectorAll('polygon.cell').length === 36 && !$('views').children[1].disabled;
  // A sticker painted on it brings the piece with that colour there; undo takes it back.
  {
    // Not every colour can go to every place and leave the puzzle solvable: the first that can is used.
    const was = paint, start = cube.state.join(), from = net.flat.stickers[4].color;
    for (const c of colorsOf(cube).filter((c) => c !== from)) {
      paint = c;
      $('net-svg').querySelector('polygon.cell[data-i="4"]').dispatchEvent(new MouseEvent('click', { bubbles: true }));
      await queue;
      if (cube.state.join() !== start) break;
    }
    out.paintTwisty = net.flat.stickers[4].color === paint && cube.state.join() !== start && reachable(cube) === true
      && $('palette').querySelector('[data-color="W"]').hidden; // a Pyraminx has no white
    undo('back');
    await queue;
    out.paintUndo = cube.state.join() === start;
    // The same from the 3D view: a side of a piece clicked there.
    const ci = cube.cubies.findIndex((c) => c.faces.filter((x) => x.color).length === 2);
    const side = cube.cubies[ci].faces.find((x) => x.color);
    const place = netStickerOf(cube, ci, side.normal);
    const same = (a, b) => a.every((v, j) => Math.abs(v - b[j]) < 1e-4);
    for (const c of colorsOf(cube).filter((c) => c !== side.color)) {
      paint = c;
      view.onPieceClick(ci, side.normal);
      await queue;
      if (cube.state.join() !== start) break;
    }
    const spot = net.flat.stickers.find((x) => x.slot && same(x.slot, place.slot) && same(x.dir, place.dir));
    out.paint3d = cube.state.join() !== start && reachable(cube) === true && !!spot && spot.color === paint;
    undo('back');
    await queue;
    paint = was;
  }
  setPuzzle('void');
  out.void = !$('net').hidden && $('net-svg').querySelectorAll('rect[data-i]').length === 48;
  setView('3d');
  out.closed = $('net').hidden && getComputedStyle($('view3d')).visibility === 'visible';
  return out;
}

// Six drawn pictures of a scrambled mirror cube go the way dropped photos go; the cube built from
// them must be the scrambled one (but for the middle pieces, which a flat drawing says nothing of).
async function mirrorSelfTest() {
  const truth = new Cube(3, 'mirror').apply(scramble(3, 25).join(' '));
  const thick = (cubie, axis) => {
    const h = [0, 1, 2].find((b) => cubie.m[axis * 3 + b] !== 0);
    return truth.layers[h][cubie.home[h] / 2 + 1];
  };
  const photos = [];
  for (const face of FACES) {
    const axis = (a, b) => [0, 1, 2].find((x) => a[x] !== b[x]);
    const col = axis(faceCell(face, 1, 0, 3), faceCell(face, 1, 2, 3)), row = axis(faceCell(face, 0, 1, 3), faceCell(face, 2, 1, 3));
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 800;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'rgb(228, 206, 176)';
    ctx.fillRect(0, 0, 800, 800);
    const px = 7, inset = 1.2;
    for (let r = 0; r < 3; r++)
      for (let c = 0; c < 3; c++) {
        const pos = faceCell(face, r, c, 3).join(',');
        const cubie = truth.cubies.find((x) => truth.position(x).join(',') === pos);
        const w = thick(cubie, col), h = thick(cubie, row);
        const x = c === 0 ? -9.5 - w : c === 1 ? -9.5 : 9.5, y = r === 0 ? -9.5 - h : r === 1 ? -9.5 : 9.5;
        ctx.fillStyle = 'rgb(34, 30, 28)';
        ctx.fillRect(400 + x * px, 400 + y * px, w * px, h * px);
        ctx.fillStyle = 'rgb(150, 62, 36)';
        ctx.fillRect(400 + (x + inset) * px, 400 + (y + inset) * px, (w - 2 * inset) * px, (h - 2 * inset) * px);
      }
    photos.push({ blob: await new Promise((resolve) => canvas.toBlob(resolve, 'image/png')), face });
  }
  setPuzzle('mirror');
  const built = await mirrorFromPhotos(photos);
  const mine = cube.facelets('face');
  const same = built && truth.facelets('face').every((l, i) => i % 9 === 4 || l === mine[i]);
  const found = built && await solve();
  if (found) { while (solution.at < solution.moves.length) stepForward(0); await queue; }
  return { built, same, solved: !!found && cube.isSolved() };
}

// Six drawn pictures of a scrambled 3x3, each turned as it happened to be held and lit a little
// differently, go the way dropped photos go, with no AI at hand. The cube built must be the
// scrambled one; unmarked and in another order it must still be a cube that solves; writing gets
// the list of what can be written; and a reading with two squares wrong must be set right by
// clicking them. Then a 4x4 and a 2x2 the same way: the size is seen in the pictures, and the 4x4,
// known by its colours alone, is solved.
let shotBefore = null, shotPhotos = [];
async function colorSelfTest() {
  const truth = new Cube(3).apply(scramble(3, 25).join(' ')).facelets();
  const shown = (f, turns, colors = truth) => rotateFace(colors.slice(f * colors.length / 6, (f + 1) * colors.length / 6), Math.sqrt(colors.length / 6), turns);
  const add = async (f, turns, light, face, colors = truth) => {
    const n = Math.sqrt(colors.length / 6), pitch = 420 / n, side = Math.round(pitch * 128 / 140);
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 600;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'rgb(228, 206, 176)';
    ctx.fillRect(0, 0, 600, 600);
    ctx.fillStyle = 'rgb(34, 30, 28)';
    ctx.fillRect(84, 84, 432, 432);
    shown(f, turns, colors).forEach((letter, i) => {
      const hex = COLOR_HEX[letter];
      ctx.fillStyle = 'rgb(' + [hex >> 16, (hex >> 8) & 255, hex & 255].map((v) => Math.round(v * light)).join(', ') + ')';
      ctx.fillRect(96 + Math.round(pitch * (i % n)), 96 + Math.round(pitch * Math.floor(i / n)), side, side);
    });
    // Light as a room gives it, different in every photo: the edge of a shadow running across
    // the face, and a pale glare lying on it.
    ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
    ctx.beginPath();
    ctx.moveTo(0, 150 + 60 * f);
    ctx.lineTo(600, 40 + 60 * f);
    ctx.lineTo(600, 600);
    ctx.lineTo(0, 600);
    ctx.fill();
    const glare = ctx.createRadialGradient(180 + 50 * f, 420 - 40 * f, 0, 180 + 50 * f, 420 - 40 * f, 170);
    glare.addColorStop(0, 'rgba(255, 255, 255, 0.4)');
    glare.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = glare;
    ctx.fillRect(0, 0, 600, 600);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    pending.push({ blob, url: URL.createObjectURL(blob), face });
  };
  const real = settings;
  showChoice({ ...settings, cli: '' });
  const out = { bar: !$('offline').hidden && $('off-build').disabled };
  setPuzzle('2x2');
  for (let f = 0; f < 6; f++) await add(f, (f * 3 + 1) % 4, 0.78 + 0.04 * f, FACES[f]);
  renderTray();
  out.counted = !$('off-build').disabled && $('off-note').textContent.includes('6/6');
  shotPhotos = pending.map((p) => p.blob);
  await send();
  out.marked = puzzle === '3x3' && cube.facelets().join('') === truth.join('');
  const photos = colorSet;

  for (const f of [3, 5, 0, 4, 2, 1]) await add(f, (f + 2) % 4, 0.98 - 0.03 * f, '');
  await send();
  out.unmarked = !cube.isSolved() && isValid(cube.facelets(), 3);
  const found = await solve();
  if (found) { while (solution.at < solution.moves.length) stepForward(0); await queue; }
  out.solved = !!found && cube.isSolved();

  // With no AI there is no text box: what stands in it is not sent, and the menu does the work.
  let said = $('messages').children.length;
  $('input').value = 'merhaba';
  await send();
  $('input').value = '';
  out.noWriting = $('composer').hidden && $('messages').children.length === said;
  out.menu = !$('off-ways') && !$('off-scramble') && !$('off-reset');
  $('reset').click();
  await queue;
  const reset = cube.isSolved();
  $('scramble').click();
  await queue;
  const mixed = stateKey();
  await undo('back');
  const back = cube.isSolved();
  await undo('ahead');
  const ahead = stateKey() === mixed;
  const was = cube;
  setPuzzle('4x4');
  await undo('back');
  out.undo = reset && back && ahead && cube === was && stateKey() === mixed && !$('redo').disabled;

  const wrong = FACES.map((_face, f) => shown(f, (f * 3 + 1) % 4));
  const from = wrong[0][0];
  const p = wrong.findIndex((face, f) => f > 0 && face.some((l, i) => i !== 4 && l !== from));
  const i = wrong[p].findIndex((l, k) => k !== 4 && l !== from), to = wrong[p][i];
  wrong[0][0] = to;
  wrong[p][i] = from;
  const built = !!photos && await cubeFromColors(photos, wrong);
  const grids = $('messages').lastElementChild.querySelectorAll('.reads .face');
  const click = (cell, want) => { for (let k = 0; k < 6 && cell.title !== t(COLOR_NAME[want]); k++) cell.click(); };
  if (grids.length === 6) {
    click(grids[0].children[0], from);
    click(grids[p].children[i], to);
    said = $('messages').children.length;
    $('messages').lastElementChild.querySelector(':scope > button').click();
    for (let k = 0; k < 100 && $('messages').children.length === said; k++) await new Promise((resolve) => setTimeout(resolve, 50));
  }
  out.fixed = built === false && grids.length === 6 && cube.facelets().join('') === truth.join('');

  const big = new Cube(4).apply(scramble(4).join(' ')).facelets();
  for (let f = 0; f < 6; f++) await add(f, (f * 3 + 1) % 4, 0.78 + 0.04 * f, FACES[f], big);
  await send();
  out.four = puzzle === '4x4' && cube.facelets().join('') === big.join('');
  const way = out.four && await solve();
  if (way) { while (solution.at < solution.moves.length) stepForward(0); await queue; }
  out.fourSolved = !!way && cube.isSolved();
  // The biggest cube there is: its six photos, 25 pixels a sticker, read whole.
  const huge = new Cube(15).apply(scramble(15).join(' ')).facelets();
  setPuzzle('15x15');
  for (let f = 0; f < 6; f++) await add(f, (f * 3 + 1) % 4, 0.78 + 0.04 * f, FACES[f], huge);
  await send();
  out.fifteen = puzzle === '15x15' && cube.facelets().join('') === huge.join('');
  const small = new Cube(2).apply(scramble(2).join(' ')).facelets();
  for (const f of [0, 4, 2, 5, 1, 3]) await add(f, (f + 1) % 4, 0.98 - 0.03 * f, '', small);
  await send();
  out.two = puzzle === '2x2' && !cube.isSolved() && isValid(cube.facelets(), 2);
  // A 2x2 whose six faces fit two cubes: the one that was not built first is a press away.
  const twin = new Cube(2).apply("R' B2 F2 D' U2 L' B F R' F' D2").facelets();
  for (const f of [0, 4, 2, 5, 1, 3]) await add(f, f ? (f + 1) % 4 : 0, 0.98 - 0.03 * f, '', twin);
  await send();
  const first = cube.facelets().join(''), other = $('messages').lastElementChild.querySelector(':scope > button');
  if (other) other.click();
  out.twoOther = !!other && first !== twin.join('') && isValid(first.split(''), 2) && cube.facelets().join('') === twin.join('');
  // The choice made in Settings: saved as no tool and read back so, the tools found still listed,
  // then the tool chosen before is saved again.
  if (real.cli) {
    fillSettings();
    const offered = $('set-offline').checked && $('set-cli').options.length === real.clis.length && $('set-model').disabled
      && $('model-label').hidden && $('cli-label').hidden;
    const off = await rcs.setSettings({ cli: 'none', model: '', effort: '' });
    const kept = await rcs.getSettings();
    const back = await rcs.setSettings({ cli: real.cli, model: real.model, effort: real.effort });
    out.switched = offered && off.cli === '' && kept.cli === '' && kept.clis.length === real.clis.length
      && back.cli === real.cli && back.model === real.model && back.effort === real.effort;
  }
  showChoice(real);
  return out;
}

// Pictures handed to the check from a folder are dropped into the chat and sent as a user would,
// the mirror cube open. They are then put into the tray once more, marked, for the screenshot.
async function droppedTest(list) {
  setPuzzle('mirror');
  const files = list.map((p) => new File([Uint8Array.from(atob(p.data), (ch) => ch.charCodeAt(0))], p.name, { type: p.type }));
  await addFiles(files);
  const waiting = pending.length;
  await send();
  const out = { waiting, said: $('messages').lastElementChild.textContent, kind: cube.kind, layers: cube.layers, letters: cube.facelets('face').join('') };
  out.built = !cube.isSolved();
  // One photo taken again and marked goes in the place of the one that has its face: the same
  // picture once more must give the same cube.
  if (mirrorSet) {
    const face = mirrorSet[2].face, said = $('messages').children.length;
    await addFiles([files[2]]);
    pending[0].face = face;
    await send();
    out.again = $('messages').children.length === said + 2 && mirrorSet[2].face === face && !!mirrorSet[2].found
      && lastPhotos.length === 6 && cube.facelets('face').join('') === out.letters;
  }
  out.moves = out.built && await solve() ? solution.moves.length : 0;
  await addFiles(files);
  pending.forEach((p, i) => { p.face = FACES[i % 6]; });
  renderTray();
  return out;
}

// The timer, worked as a user would: opened beside the puzzle box, Space held until green and let go,
// stopped with a key, «Çözüldü mü?» answered +2; a finger on a phone, kept at once; Escape keeping
// nothing; inspection giving +2; a result changed in the list, one time deleted, then the puzzle's
// times, asked first; another puzzle with times of its own; closed, the solver's cube is back. The
// clock is the test's own, so the times are exact.
async function timerSelfTest() {
  const out = {};
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const until = async (ok) => { for (let i = 0; i < 100 && !ok(); i++) await wait(20); return ok(); };
  const key = (type, k = ' ', code = 'Space') => document.body.dispatchEvent(new KeyboardEvent(type, { key: k, code, bubbles: true, cancelable: true }));
  setPuzzle('3x3');
  for (const m of ['R', 'U']) turn(m, 0);
  await queue;
  const before = stateKey(), solverCube = cube;
  let clock = 1000;
  timer.now = () => clock;
  timer.phone = false;
  $('t-inspect').checked = false;
  $('timer-pick').click();
  out.opened = await until(() => timer.on) && !$('timer').hidden && view.cube === timer.shownCube() && view.cube !== cube
    && timer.scramble().length > 10 && $('timer-pick').getAttribute('aria-pressed') === 'true';
  timer.seed('3x3', []);
  const firstScramble = timer.scramble();
  // A letter does not turn the solver's cube, nor the timer's.
  key('keydown', 'r', 'KeyR');
  key('keyup', 'r', 'KeyR');
  await queue;
  out.noLeak = stateKey() === before;
  key('keydown');
  out.held = timer.state === 'hold';
  await wait(380);
  out.ready = timer.state === 'ready';
  key('keyup');
  out.running = timer.state === 'run';
  clock += 12345;
  out.shown = await until(() => $('t-time').textContent === '00:12.34');
  key('keydown');
  const early = $('t-ask').open;
  key('keyup');
  out.asked = !early && $('t-ask').open && timer.state === 'ask';
  $('t-ask').querySelector('button[value="+2"]').click();
  await until(() => !$('t-ask').open && timer.state === 'idle');
  const first = timer.solves();
  out.saved = first.length === 1 && first[0].t === 12345 && first[0].p === '+2' && $('t-list').children.length === 1 && $('t-list').textContent.includes('14.34+');
  out.newScramble = timer.scramble() !== firstScramble;
  // Escape drops a solve under way.
  key('keydown');
  await wait(380);
  key('keyup');
  clock += 5000;
  key('keydown', 'Escape', 'Escape');
  key('keyup', 'Escape', 'Escape');
  out.escape = timer.state === 'idle' && timer.solves().length === 1 && !$('t-ask').open;
  // A phone: a finger held on the time and lifted starts it, a tap anywhere stops it, kept as solved.
  timer.phone = true;
  const box = $('t-pad').getBoundingClientRect();
  const finger = (el, type) => el.dispatchEvent(new PointerEvent(type, {
    pointerId: 9, pointerType: 'touch', isPrimary: true, button: 0, buttons: type === 'pointerup' ? 0 : 1,
    clientX: box.left + box.width / 2, clientY: box.top + box.height / 2, bubbles: true, cancelable: true,
  }));
  finger($('t-pad'), 'pointerdown');
  await wait(380);
  finger($('t-pad'), 'pointerup');
  out.touchRun = timer.state === 'run';
  clock += 9870;
  finger(document.body, 'pointerdown');
  finger(document.body, 'pointerup');
  const phoneTime = timer.solves()[1];
  out.phoneKept = !$('t-ask').open && timer.state === 'idle' && !!phoneTime && phoneTime.t === 9870 && phoneTime.p === '';
  timer.phone = false;
  // Inspection: a press and release starts it; started after 16 s, the solve has +2.
  $('t-inspect').checked = true;
  key('keydown');
  key('keyup');
  out.inspecting = timer.state === 'inspect';
  clock += 16000;
  key('keydown');
  await wait(380);
  key('keyup');
  out.inspectRun = timer.state === 'run';
  clock += 10000;
  key('keydown');
  key('keyup');
  $('t-ask-yes').click();
  await until(() => !$('t-ask').open);
  out.inspectPlus2 = timer.solves().length === 3 && timer.solves()[2].p === '+2' && timer.solves()[2].t === 10000;
  $('t-inspect').checked = false;
  const st = timer.statsNow();
  out.stats = st.count === 3 && st.best === 9870 && st.worst === 14345 && $('t-stats').textContent.includes('9.87');
  // The list, newest on top: a result changed, then a time deleted.
  const pick = $('t-list').querySelector('li[data-at="1"] select');
  pick.value = 'DNF';
  pick.dispatchEvent(new Event('change'));
  out.penalty = timer.solves()[1].p === 'DNF' && JSON.parse(localStorage.getItem('timer-times')).puzzles['3x3'][1].p === 'DNF';
  $('t-list').querySelector('li[data-at="0"] .del').click();
  out.deleted = timer.solves().length === 2 && $('t-list').children.length === 2;
  // All the puzzle's times: asked first, and Vazgeç keeps them.
  $('t-clear').click();
  out.confirm = $('t-confirm').open;
  $('t-confirm-no').click();
  await until(() => !$('t-confirm').open);
  out.kept = timer.solves().length === 2;
  $('t-clear').click();
  $('t-confirm').querySelector('button[value="yes"]').click();
  await until(() => !$('t-confirm').open);
  out.cleared = timer.solves().length === 0 && !$('t-list').children.length && !$('t-empty').hidden;
  // The solver's cube was left as it stood, behind the timer's.
  out.solverKept = cube === solverCube && stateKey() === before;
  // Each puzzle has its own times; the puzzle box works with the timer open.
  timer.seed('2x2', [{ t: 3000, p: '', s: 'R', d: 1 }]);
  setPuzzle('2x2');
  out.perPuzzle = timer.on && timer.solves().length === 1 && view.cube === timer.shownCube() && view.cube.n === 2 && $('t-puzzle').textContent === '2x2';
  $('t-clear-all').click();
  $('t-confirm').querySelector('button[value="yes"]').click();
  await until(() => !$('t-confirm').open);
  out.clearedAll = !Object.keys(JSON.parse(localStorage.getItem('timer-times')).puzzles).length;
  setPuzzle('3x3');
  $('timer-pick').click();
  out.closed = await until(() => !timer.on) && view.cube === cube && $('timer').hidden && !document.documentElement.dataset.mode;
  timer.now = () => performance.now();
  timer.phone = null;
  return out;
}

window.selftestTimer = timerSelfTest;

// The lessons, worked as a user would: opened beside the timer, İleri and the arrow key, a case played to
// its end on the stage with its goal reached, a case chosen and one move made, the step kept when the
// lesson is closed and opened again, the puzzle box switching lessons; then every case of every lesson
// played on the stage, each reaching its step's goal; closed, the solver's cube is back.
async function learnSelfTest() {
  const out = {};
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const until = async (ok, tries = 100) => { for (let i = 0; i < tries && !ok(); i++) await wait(20); return ok(); };
  setPuzzle('3x3');
  for (const m of ['R', 'U']) turn(m, 0);
  await queue;
  const before = stateKey(), solverCube = cube;
  localStorage.removeItem('lesson-steps');
  learn.noAutoplay = true;
  learn.setMode('cases', false); // the cases first; the guided solve below
  $('learn-pick').click();
  out.opened = await until(() => learn.on) && !$('learn').hidden && view.cube !== solverCube && learn.state().step === 0
    && $('learn-pick').getAttribute('aria-pressed') === 'true' && document.documentElement.dataset.mode === 'learn';
  out.timerClosed = !timer.on;
  $('l-next').click();
  out.next = learn.state().step === 1 && $('l-count').textContent.includes('2') && $('l-cases').children.length === 8;
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
  out.arrow = learn.state().step === 2 && $('l-title').textContent.length > 3 && $('l-text').children.length > 1;
  // A letter does not turn the solver's cube while a lesson is open.
  window.dispatchEvent(new KeyboardEvent('keydown', { key: 'r', bubbles: true, cancelable: true }));
  await queue;
  out.keysLeft = stateKey() === before;
  // The case played: the move being made lit, then the step's goal reached.
  const speed = $('l-speed').value;
  $('l-speed').value = 900;
  $('l-cases').children[3].click();
  const playing = learn.play();
  out.lit = await until(() => !!$('l-alg').querySelector('.mv.now'));
  await playing;
  out.played = learn.state().done === learn.state().moves && learn.state().goal && $('l-state').classList.contains('ok');
  $('l-speed').value = speed;
  // Another case, and a single move.
  $('l-cases').children[1].click();
  // The case starts from the solved puzzle: its setup moves first, none made yet.
  out.caseChosen = learn.state().case === 1 && learn.state().prep > 0 && learn.state().prepDone === 0 && learn.state().done === 0 && $('l-back').disabled;
  const shownKey = () => JSON.stringify(learn.state().shown.cubies.map((p) => p.m ?? p.r));
  const atStart = shownKey();
  $('l-one').click();
  out.oneMove = await until(() => learn.state().prepDone === 1) && !learn.state().playing && !$('l-back').disabled;
  // One move back: the puzzle is as it was.
  $('l-back').click();
  out.moveBack = await until(() => learn.state().prepDone === 0) && $('l-back').disabled && shownKey() === atStart;
  // Pieces that do not matter in the cross step are grey.
  out.dimmed = !!view.focus && view.cube.cubies.some((p) => !view.focus(p)) && view.cube.cubies.some((p) => view.focus(p));
  // The step is kept: closed and opened again, the lesson goes on where it was.
  await learn.pose(4);
  $('learn-pick').click();
  out.closed = !learn.on && $('learn').hidden && view.cube === solverCube && stateKey() === before && !view.focus && !document.documentElement.dataset.mode;
  $('learn-pick').click();
  out.remembered = await until(() => learn.on) && learn.state().step === 4;
  // The puzzle box switches lessons; each puzzle keeps its own step.
  setPuzzle('2x2');
  out.perPuzzle = learn.on && learn.state().puzzle === '2x2' && learn.state().step === 0 && view.cube.n === 2 && $('l-puzzle').textContent === '2x2';
  // Every case of every lesson, played on the stage at once, reaches its step's goal.
  const failed = [];
  for (const name of ['2x2', '3x3', 'mirror', 'void', 'super', ...Object.keys(SHAPES), '4x4', '5x5', '6x6', '7x7', '13x13', ...Object.keys(TWISTY)]) {
    setPuzzle(name);
    for (let i = 0; i < learn.state().steps; i++) {
      await learn.pose(i);
      for (let c = 0; c < learn.state().cases; c++) {
        await learn.pose(i, c, 999);
        const s = learn.state();
        if (s.done !== s.moves || (s.goalName && !['turnsLayer', 'turnsPart'].includes(s.goalName) && !s.goal)) failed.push(name + ' ' + i + '/' + c);
      }
    }
  }
  out.allCases = !failed.length;
  if (failed.length) console.error('lesson cases not reaching their goal: ' + failed.join(', '));
  // Every puzzle of the box has its lesson now: the twisty ones too (a Megaminx: nine steps, its own notation).
  setPuzzle('megaminx');
  out.twisty = learn.on && $('l-none').hidden && !$('learn').classList.contains('none') && learn.state().puzzle === 'megaminx'
    && learn.state().steps === 9 && /Megaminx/.test($('l-puzzle').textContent);
  await learn.pose(1, 2, 0);
  out.twistyNotation = $('l-cases').children[2].textContent === 'U2' && $('l-case-text').textContent.length > 10;
  // A twisty case played on the stage reaches its goal (Square-1: cube shape from a mixed shape).
  setPuzzle('square1');
  await learn.pose(2, 0, 999);
  out.square1 = learn.state().done === learn.state().moves && learn.state().goal;
  // The guided solve: a scramble to copy from the solved cube, then the lesson's steps from that very
  // state, each played to its end; the last leaves the cube solved.
  learn.setMode('guide', false);
  setPuzzle('3x3');
  out.guidedOpen = await until(() => learn.state().guided && learn.state().pages > 3 && !learn.state().wait, 500)
    && learn.state().page === 0 && learn.state().moves > 0 && !$('l-guide').hidden && $('l-cases').hidden && !$('l-mode').hidden;
  let pagesOk = true;
  for (let i = 0; i < learn.state().pages; i++) {
    if (learn.state().page !== i) { pagesOk = false; console.error('guided page ' + i + ' is ' + learn.state().page); }
    await learn.finishPage();
    if (learn.state().done !== learn.state().moves) { pagesOk = false; console.error('guided page ' + i + ' not finished'); }
    if (i > 0 && $('l-case-text').hidden) { pagesOk = false; console.error('guided page ' + i + ' has no part text'); }
    if (i < learn.state().pages - 1) $('l-next').click();
  }
  out.guidedSolved = pagesOk && learn.state().shown.isSolved() && $('l-state').classList.contains('ok');
  if (!out.guidedSolved) console.error('guided end: solved ' + learn.state().shown.isSolved() + ', state «' + $('l-state').textContent + '»');
  // The solver's own cube, mixed (the model only: the stage shows the lesson), solved from where it is.
  cube.apply('R U F');
  $('l-mine').click();
  out.guidedMine = await until(() => learn.state().from === 'mine' && learn.state().pages > 1 && !learn.state().wait, 500)
    && learn.state().moves === 0 && !learn.state().shown.isSolved();
  cube.apply("F' U' R'");
  // A big cube (in the worker, or in the page where none starts).
  setPuzzle('4x4');
  out.guidedBig = await until(() => learn.state().guided && learn.state().puzzle === '4x4' && !learn.state().wait && learn.state().pages > 5, 1500) && !learn.state().failed;
  learn.setMode('cases', false);
  // The timer opened closes the lesson.
  setPuzzle('3x3');
  $('timer-pick').click();
  out.timerTakesOver = await until(() => timer.on) && !learn.on && $('learn').hidden;
  $('timer-pick').click();
  await until(() => !timer.on);
  learn.noAutoplay = false;
  localStorage.removeItem('lesson-steps');
  return out;
}

// Times for the pictures of the timer's list: a dozen and more, a +2 and a DNF among them.
const SHOT_TIMES = [13.52, 11.87, 15.03, 12.41, 10.96, 14.2, 12.05, 11.33, 16.78, 12.9, 11.02, 13.37, 10.44, 12.66]
  .map((s, i) => ({ t: Math.round(s * 1000), p: i === 4 ? '+2' : i === 8 ? 'DNF' : '', s: "R U R' U' F2 D L2 B' U2 R", d: Date.UTC(2026, 11, 12, 10, i) }));

window.selftestShot = async (step) => {
  if (step.keep) { await new Promise((r) => setTimeout(r, 400)); return true; }
  for (const open of document.querySelectorAll('dialog[open]')) open.close();
  // A shot of the chat as it is with no AI tool, photos waiting in the tray; the next one undoes it.
  if (shotBefore) { showChoice(shotBefore); shotBefore = null; pending.length = 0; renderTray(); }
  if (step.offline) {
    shotBefore = settings;
    showChoice({ ...settings, cli: '' });
    pending.push(...shotPhotos.map((blob, i) => ({ blob, url: URL.createObjectURL(blob), face: i < 4 ? FACES[i] : '' })));
    renderTray();
  }
  if ((step.lang || 'tr') !== getLang()) { setLang(step.lang); relabel(); }
  setTheme(step.theme); // a shot is dark unless it asks for light; nothing is saved
  setPuzzle(step.puzzle);
  for (const m of parseMoves(step.moves || '')) turn(m, 0);
  await queue;
  if (step.wide) { wideTurns = Number(step.wide); buildTurnButtons(); }
  if (step.solve) {
    await solve(step.solve);
    for (let i = 0; i < (step.steps || 0); i++) stepForward(0);
    await queue;
  }
  setView(step.view || '3d');
  view.resetCamera(!!step.back);
  $('tip').hidden = !!step.canvasOnly;
  $('views').hidden = !!step.canvasOnly;
  // The list of puzzles open, as a press on the puzzle box leaves it.
  puzzleMenu(!!step.puzzles);
  if (step.dialog === 'settings') { fillLang(); fillSettings(); $('settings').showModal(); }
  if (step.dialog === 'guide') { $('guide-text').textContent = await rcs.getGuide(); $('guide').showModal(); }
  // The update notice as main shows it when a newer release is out; the next shot takes it away.
  if (step.update || shotUpdate) { updateNow = step.update ? { phase: 'offer', version: step.update, how: 'replace' } : null; showUpdate(); }
  shotUpdate = !!step.update;
  // The timer open, in one of its states, its clock standing still at 7.42 s.
  if (step.timer) {
    timer.open();
    timer.seed(step.puzzle, step.timer === 'idle' ? [] : SHOT_TIMES);
    timer.pose(step.timer === 'list' ? 'idle' : step.timer, 7420);
  } else timer.close();
  // A lesson open at a step, its case played up to a move, standing still there.
  if (step.learn) {
    learn.noAutoplay = true;
    if (!learn.on) learn.open(); else learn.puzzleChanged();
    if ('guided' in step.learn) await learn.poseGuided(step.learn.guided, step.learn.made);
    else await learn.pose(step.learn.step, step.learn.case, step.learn.made);
  } else learn.close();
  await new Promise((r) => setTimeout(r, 400));
  return true;
};
let shotUpdate = false;
// The update test (main --selftest-update) shoots the notice in both themes; nothing is saved.
window.selftestTheme = (theme) => setTheme(theme);
window.selftestMissing = () => Object.fromEntries(Object.keys(LANGS).filter((code) => code !== 'tr').map((code) => [code, [...(missingIn[code] || [])]]));

// What the eye checks on another system's fonts: text cut off or spilling out, controls off the
// window, controls too narrow for their words, buttons whose words wrap, controls on top of each other.
window.selftestLayout = () => {
  const found = [];
  const name = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') +
    (el.classList.length ? '.' + [...el.classList].join('.') : '') +
    (el.textContent.trim() ? ' "' + el.textContent.trim().replace(/\s+/g, ' ').slice(0, 40) + '"' : '');
  // The part of an element left in sight once every box that clips it has had its say.
  const shown = (el) => {
    const b = el.getBoundingClientRect();
    if (!b.width || !b.height || !el.getClientRects().length) return null;
    const r = { left: b.left, top: b.top, right: b.right, bottom: b.bottom, width: b.width, height: b.height };
    for (let p = el; p; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (s.visibility === 'hidden' || s.display === 'none' || +s.opacity === 0) return null;
      if (p !== el && s.overflow !== 'visible') {
        const c = p.getBoundingClientRect();
        r.left = Math.max(r.left, c.left); r.top = Math.max(r.top, c.top);
        r.right = Math.min(r.right, c.right); r.bottom = Math.min(r.bottom, c.bottom);
        if (r.right - r.left < 1 || r.bottom - r.top < 1) return null;
      }
    }
    return r;
  };
  // The lines of its words only: an icon beside them (the puzzle box's arrow) is not a line.
  const lines = (el) => {
    const tops = new Set(), walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      if (!n.textContent.trim() || n.parentElement.closest('svg')) continue;
      const range = document.createRange();
      range.selectNodeContents(n);
      for (const q of range.getClientRects()) if (q.width > 1) tops.add(Math.round(q.top));
    }
    return tops.size;
  };
  // Inside a box that scrolls, lying past the window is the box's business.
  const scrolls = (el) => {
    for (let p = el.parentElement; p; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (/auto|scroll/.test(s.overflowX + s.overflowY)) return true;
    }
    return false;
  };
  const top = document.querySelector('dialog[open]') || document.body;
  const controls = [];
  for (const el of top.querySelectorAll('*')) {
    if (el.closest('svg') || el.tagName === 'CANVAS' || el.tagName === 'OPTION') continue;
    const r = shown(el);
    if (!r) continue;
    const s = getComputedStyle(el);
    const text = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    const control = /^(BUTTON|SELECT|INPUT|TEXTAREA|LABEL)$/.test(el.tagName);
    if ((text || control) && el.scrollWidth > el.clientWidth + 1 && el.clientWidth && !/auto|scroll/.test(s.overflowX)) {
      found.push({ kind: s.textOverflow === 'ellipsis' ? 'ellipsis' : 'spills', el: name(el), need: el.scrollWidth, has: el.clientWidth });
    }
    if ((text || control) && !scrolls(el) && (r.right > innerWidth + 1 || r.bottom > innerHeight + 1 || r.left < -1 || r.top < -1)) {
      found.push({ kind: 'off-window', el: name(el), rect: [r.left, r.top, r.right, r.bottom].map(Math.round) });
    }
    if (control) {
      // A badge laid over another control on purpose (a photo's × ) is not two controls colliding.
      // So is the list of puzzles, opened over the cube on purpose.
      if (s.position !== 'absolute' && !el.closest('#puzzles')) controls.push({ el, r });
      // A phone's tab shows its icon over its name on purpose.
      if (el.tagName === 'BUTTON' && !el.closest('#tabs') && el.textContent.trim().length > 2 && lines(el) > 1) {
        found.push({ kind: 'wraps', el: name(el), width: Math.round(r.width), height: Math.round(r.height) });
      }
      if (/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName) && el.type !== 'checkbox' && el.type !== 'range' && el.clientHeight < parseFloat(s.fontSize)) {
        found.push({ kind: 'squashed', el: name(el), height: el.clientHeight });
      }
      if (el.tagName !== 'INPUT' && el.textContent.trim().length > 1 && r.width < 22) {
        found.push({ kind: 'narrow', el: name(el), width: Math.round(r.width) });
      }
    }
  }
  // The cube itself must keep room to be seen and turned.
  const stage = shown($('stage'));
  if (top === document.body && stage && stage.height < (timer.on ? 100 : 170)) found.push({ kind: 'cramped', el: 'div#stage', height: Math.round(stage.height) });
  for (let i = 0; i < controls.length; i++) {
    for (let j = i + 1; j < controls.length; j++) {
      const a = controls[i], b = controls[j];
      if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
      const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
      const h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
      if (w > 2 && h > 2) found.push({ kind: 'overlap', el: name(a.el), with: name(b.el), by: [Math.round(w), Math.round(h)] });
    }
  }
  return found;
};
