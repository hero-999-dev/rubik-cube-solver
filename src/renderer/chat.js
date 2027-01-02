// The chat: its messages, what is written or sent in it (commands the app answers itself, photos it
// reads itself, the rest for the AI tool), and what the AI's answer asks the app to do.
import { FACES, parseMove, parseMoves } from '../core/cube.js';
import { LANGS, getLang, t, maybe } from './i18n.js';
import { cssOf } from './view3d.js';
import { rcs, $, PUZZLES, PUZZLE_LABEL, COLOR_NAME, view, puzzle, cube, queue, set, lastNote, photoFaced } from './state.js';
import { setPuzzle } from './stage.js';
import { rememberLater, turn, blockedText, doScramble, doReset } from './moves.js';
import { firstBlocked } from '../core/twisty.js';
import { BOXES } from '../core/layout.js';
import { aiReads, retaken } from '../core/sending.js';
import { solve, closeSolution } from './solve.js';
import { showPreview, renderTray } from './tray.js';
import { readPictures } from './mark.js';
import { TOGETHER } from '../core/shots.js';
import { MEASURED, mirrorSet, mirrorOf, forgetMirror, goOn, mirrorFromPhotos, plainPhotos, plainLook } from './photos-mirror.js';
import { colorSet, colorSide, forgetColors, cubeFromPhotos, sixOfMany, otherCube, why } from './photos-cube.js';
import { fewFromPhotos, forgetFew } from './photos-few.js';
import { boxFromPhotos } from './photos-box.js';
import { pairFromPhotos, readsPair } from './photos-pair.js';
import { countMarks } from '../core/marks.js';
import { suggestPuzzle } from './photos-which.js';
import { readsOwn, puzzleFromPhotos, facesOfMany } from './photos-puzzle.js';
import { hasAi, aiName, showChoice } from './settings.js';
import { fromPhotos } from './picker.js';
import { clockFromPhotos, CLOCK_SHOTS } from './photos-clock.js';
import { solidFromPhotos, SOLID, SOLID_SHOTS } from './photos-solid.js';
import { shapeFromPhotos } from './photos-shape.js';
import { readsShape } from '../core/shape-photo.js';
import { readsWhole, shotsFor } from '../core/shape-any.js';

// ---------- chat ----------

export const pending = []; // photos waiting to be sent: { blob, url, face: the face the user marked it as, or '' }
export const FACE_TR = { U: 'Üst', F: 'Ön', R: 'Sağ', B: 'Arka', L: 'Sol', D: 'Alt' };
export let lastPhotos = []; // the photos of the last message that had any
export let busy = false;
export const setBusy = (v) => { busy = v; $('photo-kind').disabled = v; };

export function addMessage(kind, text, urls) {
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
// A message of several lines: the first says what happened, each of the others is a point of its own.
export const bullets = ([first, ...rest]) => [first, ...rest.filter(Boolean).map((line) => '• ' + line)].join('\n');
export function note(text) {
  set.lastNote(text.split('\n')[0]);
  return addMessage('app', text);
}

export function appState() {
  const state = { puzzle, solved: cube.isSolved() && !cube.pasted, faces: null, note: lastNote, language: LANGS[getLang()] };
  state.ways = [...$('method').options].map((o) => o.value);
  if (cube.twisty) state.turns = cube.handMoves();
  // Squares no photo showed, and squares read with doubt, while any are left on the cube.
  const marks = countMarks(cube);
  if (marks.guess || marks.doubt) state.guessed = marks;
  // Letters that name no colours, with what stands on screen for each (core/marks.js).
  if (cube.labels) state.labels = Object.fromEntries(Object.keys(COLOR_NAME).map((c) => [c, cssOf(c)]));
  if (cube.kind === 'nxn' && cube.n <= 5) {
    const f = cube.facelets(), n = cube.n;
    state.faces = {};
    FACES.forEach((face, i) => {
      state.faces[face] = Array.from({ length: n }, (_, r) => f.slice(i * n * n + r * n, i * n * n + r * n + n).join(''));
    });
  }
  return state;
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

// ---------- photos read as another puzzle ----------

export const nameOf = (kind) => maybe(PUZZLE_LABEL[kind] || kind);
let lastSent = null; // the photos last read, the faces they were marked as and whether as solved: { photos, faces, solved }
let offered = null; // the message that offers to read them again

// A new chat: nothing of the photos of the one before is kept, their pictures freed too. Called while the
// messages still stand; a picture the tray shows stays.
export function forgetSent() {
  const kept = new Set(pending.map((p) => p.url)), gone = [...lastPhotos, ...(lastSent ? lastSent.photos : [])].filter((p) => !pending.includes(p));
  const urls = [...$('messages').querySelectorAll('img')].map((img) => img.src).concat(gone.map((p) => p.url));
  for (const url of new Set(urls)) if (url && url.startsWith('blob:') && !kept.has(url)) URL.revokeObjectURL(url);
  for (const p of gone) p.url = '';
  lastSent = null;
  offered = null;
  lastPhotos = [];
  for (const p of pending) p.sent = p.shown = false; // no message shows them any more
  forgetColors();
  forgetMirror();
  forgetFew();
}

// What was read of a photo as one puzzle's face is of no use to another. Corners set by hand and
// the marks stay.
export const unread = (p) => Object.assign(p, {
  few: null, grid: null, colors: null, side: 0, mended: false, found: null, shot: null, shotOf: null, box: null, boxOf: null,
  sought: false, none: null, sure: false, greys: false,
});

// A button under a message that reads photos as the puzzle kind. waiting: they are still in the
// tray, and what the tray holds when the button is pressed is read. sure: they are
// read as that puzzle though they look like another, which is not offered again.
function readAsButton(el, label, kind, { given = null, text = '', waiting = false, sure = false }) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.addEventListener('click', async () => {
    if (busy || (waiting && !pending.length)) return;
    // Photos added since then wait until these are read.
    const later = waiting ? [] : pending.splice(0, pending.length).filter((p) => !given.photos.includes(p));
    if (!waiting) {
      pending.push(...given.photos);
      given.photos.forEach((p, i) => { p.face = given.faces[i]; p.shown = true; }); // its picture stands in a message
    }
    if (puzzle !== kind) setPuzzle(kind); // first: it takes the marks below off again
    for (const p of pending) Object.assign(unread(p), { solved: false, auto: false, sure });
    if (kind === 'picture' && given && given.solved) given.photos.forEach((p, i) => { p.solved = given.solved[i]; });
    renderTray();
    if (text && !$('input').value) $('input').value = text;
    await send();
    if (later.length) {
      pending.push(...later);
      renderTray();
    }
  });
  el.append(button);
}

// A button that hands photos to the AI tool chosen: they go there only when it is pressed. waiting: they
// are in the tray, and the ones taken out of it since are not sent.
function askButton(el, photos, { text = '', waiting = false } = {}) {
  const faces = photos.map((p) => p.face), button = document.createElement('button');
  let tool = '';
  const label = () => {
    tool = aiName();
    button.textContent = t('{tool} aracına gönder ({n} fotoğraf)', { tool, n: photos.length });
  };
  label();
  button.type = 'button';
  button.addEventListener('click', async () => {
    if (busy) return;
    if (!aiName()) { button.remove(); return; }
    if (aiName() !== tool) { label(); return; } // another tool was chosen since: its name is shown before anything goes to it
    const list = waiting ? photos.filter((p) => pending.includes(p)) : photos;
    if (!list.length) return;
    if (!waiting) photos.forEach((p, i) => { p.face = faces[i]; });
    giveBack(text);
    await send({ toAi: list });
  });
  el.append(button);
}

// What was written along with photos that made no puzzle stands in the box again.
function giveBack(text) {
  if (!text || $('input').value) return;
  $('input').value = text;
  growInput();
}

// What was written along with photos, once their puzzle is on screen, or with none: a command the app
// knows, else a message for the AI tool, which is told how the puzzle stands.
async function answer(text) {
  const local = localCommand(text);
  if (local) await local();
  else if (text && await hasAi()) await askAi(text, []);
}

// Another puzzle picked in the chat's box after photos were read: they need not be sent again.
export function offerLast() {
  if (offered) offered.remove();
  offered = null;
  if (busy || pending.length || !lastSent || !fromPhotos(puzzle)) return;
  offered = addMessage('app', t('Son gönderilen {n} fotoğraf bu bulmaca olarak yeniden okunabilir.', { n: lastSent.photos.length }));
  readAsButton(offered, t('{name} olarak oku', { name: nameOf(puzzle) }), puzzle, { given: lastSent });
}

// The cubes whose stickers all have one colour and are told apart by their sizes.
const MIRRORS = ['mirror', 'mirror2', 'mirror4', 'mirror5', 'mirror6', 'mirror7', 'mirrorskewb'];

// The photos being read leave the tray; what was added or taken out meanwhile stays as it is.
function leaveTray(sent) {
  for (const p of sent) {
    p.sent = true; // its picture is kept: messages use it
    p.url ||= URL.createObjectURL(p.blob); // taken out while they were looked at, so its picture is gone
    const at = pending.indexOf(p);
    if (at >= 0) pending.splice(at, 1);
  }
}

// toAi: photos the user hands to the AI tool as they are, with the button for it.
export async function send({ toAi = null } = {}) {
  if (busy) return;
  const ai = await hasAi();
  await Promise.all(pending.map((p) => p.ready)); // a photo being turned is sent as it ends up
  if (busy) return;
  const text = $('composer').hidden ? '' : $('input').value.trim(); // no AI, no text box: photos alone are sent
  if (!text && !pending.length && !toAi) return;
  const sent = toAi || pending.slice();
  let photos = sent;
  if (toAi) {
    if (!ai) return;
    leaveTray(sent);
    renderTray();
    $('input').value = '';
    growInput();
    addMessage('user', text, sent.map((p) => p.url));
    lastPhotos = sent;
    lastSent = { photos: sent, faces: sent.map((p) => p.face) };
    await askAi(text, sent);
    return;
  }
  // The photos are read as the puzzle chosen, at the left or in the box above the buttons, and as no
  // other. Another puzzle they look like is offered with a button, never taken by itself.
  const was = puzzle;
  const offer = (like, options) => {
    // Cubes of one colour cut to unequal sizes: which of them it is cannot be told from the photos.
    const any = like === 'mirrors';
    const el = note(any ? t('Etiketlerin hepsi aynı renkte görünüyor; bu bir ayna küp olabilir. Hangisi?') : t('Seçili bulmaca {was}, ama fotoğraflar {now} gibi görünüyor.', { was: nameOf(was), now: nameOf(like) }));
    for (const kind of any ? (sent.length === 4 ? ['mirrorpyra'] : []).concat(MIRRORS) : [like]) readAsButton(el, t('{name} olarak oku', { name: nameOf(kind) }), kind, options);
    if (!options.built && (ai || any || options.first || MEASURED.includes(was))) readAsButton(el, t('Yine de {name} olarak oku', { name: nameOf(was) }), was, { ...options, sure: true });
  };
  // Looks for another puzzle the photos sent may show, and offers it. True when there is one.
  const others = async (options) => {
    const like = sent.some((p) => p.sure) ? null : await suggestPuzzle(sent);
    if (like) offer(like, options);
    return like;
  };
  // A cube of three by three whose photos made no plain cube: one with no middles, or with pictures.
  const perhaps = (kind, options) => readAsButton(note(t('Fotoğraflardaki {name} ise aşağıdaki düğme onları öyle okur.', { name: nameOf(kind) })), t('{name} olarak oku', { name: nameOf(kind) }), kind, options);
  // A picture cube is read from photos of the six faces of the mixed cube, with or without its solved
  // pictures; a Sudoku cube from photos of its six faces mixed, and nothing else. More photos than six
  // may come: the six faces are picked among them when they are read.
  if (photoFaced() && sent.length) {
    const digits = puzzle === 'sudoku';
    const mixedOnes = digits ? sent.length : sent.filter((p) => !p.solved).length, shown = sent.length - mixedOnes;
    if (mixedOnes < 6) {
      note((digits ? t('Sudoku küpünü kurmak için altı yüzünün altı fotoğrafı gerekiyor (her yüz tam karşıdan, ayrı bir fotoğrafta). Şu an {n} fotoğraf var.', { n: mixedOnes }) : t('Resimli küpü kurmak için karışık küpün altı yüzünün altı fotoğrafı gerekiyor (her yüz tam karşıdan, ayrı bir fotoğrafta). Şu an {n} fotoğraf «Karışık küp» olarak işaretli.', { n: mixedOnes }))
        + '\n' + t('Fotoğraflar aşağıda bekliyor: eksik yüzleri ekle.'));
      if (!shown) await others({ waiting: true });
      return;
    }
    leaveTray(sent);
    renderTray();
    $('input').value = '';
    growInput();
    addMessage('user', text, sent.map((p) => p.url));
    lastSent = { photos: sent, faces: sent.map((p) => p.face), solved: sent.map((p) => !!p.solved) };
    const made = await readPictures(sent);
    if (made === true && !shown && !digits && sent.length === 6 && puzzle === was && !sent.some((p) => p.sure)) {
      const like = await plainPhotos(sent, false); // a plain cube's colours put together as pictures
      if (like) offer(like, { given: lastSent, built: true });
    }
    if (made === true) { await answer(text); return; }
    giveBack(text);
    if (made !== false || shown) return; // corners are being set by hand, or there is nothing else to offer
    // Six flat faces in the colours of a plain cube, or another puzzle's stickers.
    const like = puzzle === was && sent.length === 6 && !sent[0].sure ? await plainPhotos(sent, !digits) : null;
    if (like) offer(like, { waiting: true });
    else await others({ waiting: true });
    return;
  }
  // The clock is read by the app from two photos, one of each side, the Gear, the Mixup and the shape cubes from six (the Mirror Pyraminx from four);
  // they come back to the tray when they could not be.
  if ((puzzle === 'clock' || SOLID[puzzle] || readsWhole(puzzle)) && sent.length) {
    const clock = puzzle === 'clock', whole = readsWhole(puzzle), need = clock ? CLOCK_SHOTS : whole ? shotsFor(puzzle) : SOLID_SHOTS;
    if (sent.length !== need) {
      note((clock ? t('Saati kurmak için iki yüzünün birer fotoğrafı gerekiyor (tam karşıdan, 12 üstte). Şu an {n} fotoğraf var.', { n: sent.length })
        : readsShape(puzzle) ? t('Bu bulmacayı kurmak için dönen altı dış katmanın her birine tam karşıdan bakan 6 fotoğraf gerekiyor. Şu an {n} fotoğraf var.', { n: sent.length })
        : t('Bu bulmacayı kurmak için her yüzden bir fotoğraf, toplam {need} fotoğraf gerekiyor. Şu an {n} fotoğraf var.', { n: sent.length, need }))
        + '\n' + t(sent.length > need ? 'Fotoğraflar aşağıda bekliyor: fazla olanları × ile çıkar.' : 'Fotoğraflar aşağıda bekliyor: eksik yüzleri ekle.'));
      await others({ waiting: true });
      return;
    }
    // A shape cube's reading takes up to a minute: a plain cube is told from it first.
    if (whole && need === 6 && !sent.some((p) => p.sure)) {
      const like = await suggestPuzzle(sent, 0.9);
      if (like) { offer(like, { waiting: true, first: true }); return; }
    }
    leaveTray(sent);
    renderTray();
    $('input').value = '';
    growInput();
    addMessage('user', text, sent.map((p) => p.url));
    lastSent = { photos: sent, faces: sent.map((p) => p.face) };
    if (!await (clock ? clockFromPhotos(sent) : whole ? shapeFromPhotos(sent, puzzle) : solidFromPhotos(sent))) {
      sent.forEach((p) => { p.shown = true; }); // its picture stands in a message
      pending.unshift(...sent);
      renderTray();
      giveBack(text);
      note(t('Okunamayan fotoğraflar aşağıda bekliyor; yenilerini eklemeden önce × ile çıkar.'));
      await others({ waiting: true });
      return;
    }
    // The pieces of a plain cube can pass for a Mixup Cube's.
    if (was === 'mixup' && !sent.some((p) => p.sure)) {
      const like = await suggestPuzzle(sent, 0.6);
      if (like) offer(like, { given: lastSent, built: true });
    }
    await answer(text); // "solve it" sent along with the photos, or a question
    return;
  }
  // Photos taken again take the place of the ones marked as the same faces: the mirror cube's
  // among the six last measured, a plain cube's among the six last read.
  const kept = MEASURED.includes(cube.kind) ? { photos: mirrorSet, kind: mirrorOf } : cube.kind === 'nxn' ? { photos: colorSet, kind: colorSide + 'x' + colorSide } : null;
  photos = retaken(photos, kept, puzzle) || photos;
  const own = readsOwn(), mirror = MEASURED.includes(cube.kind), plain = cube.kind === 'nxn';
  const need = own || 6, all = photos === sent;
  // An AI tool reads plain cubes, and no photo goes to it unasked: six the app could not read go on to
  // it when a message was written to it along with them, the others when the button for it is pressed.
  const askable = ai && aiReads(puzzle), goesOn = askable && all && !!text && !localCommand(text);
  const askToo = (list, options) => {
    if (askable) askButton(note(t('Bu fotoğraflar yapay zekâya da sorulabilir; düğmeye basılmadan gönderilmez.')), list, options);
  };
  // A plain 2x2 or 3x3 is built from fewer photos too, what they do not show as a guess.
  // So is a box puzzle, whose photos may show a corner: also when there are more of them than faces.
  const box = BOXES.includes(puzzle);
  // A 4x4, a 5x5 and a Skewb from two photos, of opposite corners.
  const pair = readsPair(), two = pair && all && photos.length === 2;
  let fewer = two || ((box || (plain && cube.n <= 3)) && all && photos.length > 0 && photos.length < need);
  if (photos.length && !fromPhotos(puzzle)) {
    note(t('{name} fotoğraftan kurulamıyor. Fotoğraftaki bulmacayı «Fotoğraftaki bulmaca» kutusundan seç; fotoğraflar aşağıda bekliyor.', { name: nameOf(puzzle) }));
    await others({ waiting: true });
    return;
  }
  // More photos than the puzzle has faces: every photo is read, and one photo is kept for each face.
  // A mirror cube's faces are all of one colour, and those of a Square-1 and a few others are read
  // together: not those.
  let chosen = null;
  if (all && photos.length > need && (own || plain) && !TOGETHER.includes(puzzle)) {
    chosen = await (own ? facesOfMany(photos, box) : sixOfMany(photos));
    if (chosen) photos = chosen.photos;
    else if (box) fewer = true;
    else { askToo(photos, { waiting: true }); await others({ waiting: true }); return; }
  }
  const few = () => note((own ? t('Bu bulmacayı kurmak için her yüzden bir fotoğraf, toplam {need} fotoğraf gerekiyor. Şu an {n} fotoğraf var.', { need, n: photos.length })
    : t('Küpü kurmak için altı yüzün altı fotoğrafı birlikte gerekiyor (her yüz tam karşıdan, ayrı bir fotoğrafta). Şu an {n} fotoğraf var.', { n: photos.length }))
    + '\n' + t(photos.length > need ? 'Fotoğraflar aşağıda bekliyor: fazla olanları × ile çıkar.' : 'Fotoğraflar aşağıda bekliyor: eksik yüzleri ekle.')
    + (pair && photos.length < need ? '\n' + t('Karşılıklı iki köşenin birer fotoğrafı da yeter (her birinde üç yüz); o zaman yalnızca o iki fotoğraf kalsın.') : '')
    + '\n' + t('Seçili bulmaca: {name}. Fotoğraflarda başka bir bulmaca varsa «Fotoğraftaki bulmaca» kutusundan onu seç.', { name: nameOf(puzzle) }));
  // Only a photo of each face together can be read: others stay in the tray to be made that many.
  if (photos.length && photos.length !== need && !fewer) {
    const el = few();
    if (askable) askButton(el, photos, { waiting: true });
    await others({ waiting: true });
    return;
  }
  leaveTray(sent);
  renderTray();
  $('input').value = '';
  growInput();
  addMessage('user', text, (chosen ? photos : sent).map((p) => p.url));
  if (photos.length) lastPhotos = photos;
  if (sent.length) lastSent = { photos, faces: photos.map((p) => p.face) };
  if (chosen) note(chosen.said);

  if (fewer) {
    const built = await (two ? pairFromPhotos : box ? boxFromPhotos : fewFromPhotos)(photos);
    if (built === 'built' || built === 'part') {
      // Photos that could not be read next to some that were: they may show another puzzle altogether.
      if (built === 'part') await others({ given: lastSent, built: true });
      if (!text) return;
      photos = [];
    } else {
      const like = await others({ given: lastSent, text });
      // A box of another size, as its photos were counted.
      const size = like || !box || photos.some((p) => p.sure) ? null : photos.map((p) => p.box && p.box.other).find(Boolean);
      if (size) offer(size, { given: lastSent, text });
      if (built === 'unread') {
        // They can be read again as another puzzle, or be taken out for new ones.
        photos.forEach((p) => { p.shown = true; }); // its picture stands in a message
        pending.unshift(...photos);
        renderTray();
        note(t('Okunamayan fotoğraflar aşağıda bekliyor; yenilerini eklemeden önce × ile çıkar.'));
      }
      giveBack(text);
      if (!like || aiReads(like)) askToo(photos, { text, waiting: built === 'unread' });
      return;
    }
  }
  if (photos.length === need && (own || plain || mirror)) {
    const given = lastSent, again = { given, text };
    const look = mirror ? await plainLook(photos) : null;
    if (look && !look.grey) {
      offer(look.size, again);
      giveBack(text);
      return;
    }
    // Greys seen once stay so when one of the photos is taken again.
    if (look) photos.forEach((p) => { p.greys = true; });
    const strict = !!look || (!all && photos.some((p) => p.greys && !p.sure)), n = cube.n;
    const built = own ? await puzzleFromPhotos(photos) : mirror ? await mirrorFromPhotos(photos, puzzle, strict) : await cubeFromPhotos(photos, goesOn);
    if (built === 'other') { // the puzzle on screen stays until the user says which it is
      offer(otherCube(photos, n), { ...again, first: true });
      giveBack(text);
      return;
    }
    if (built) {
      // Built as chosen, though most photos showed a cube of another size.
      const like = plain && all ? otherCube(photos, n) : null;
      if (like && like !== 'mirror') offer(like, { given, built: true });
      else if (built === 'plain') offer('3x3', { given, built: true }); // a super cube without its marks
      else if (all && (built !== true || was === 'pyraminx')) await others({ given, built: true }); // not certain, or as good as another
      if (!text) return;
      photos = [];
    } else {
      let like = all ? await others(again) : null;
      if (!like && look) { offer(look.size, again); like = look.size; }
      // Faces that were all read in plain colours ('pieces') are no pictures.
      if (!like && !goesOn && plain && n === 3 && (why === 'centres' || why === 'lost')) perhaps(why === 'centres' ? 'void' : 'picture', again);
      if (!goesOn || (like && !aiReads(like))) {
        giveBack(text);
        if (!like || aiReads(like)) askToo(photos, { text });
        return;
      }
      note(t('Fotoğraflar ölçülerek okunamadı; yapay zekâya soruluyor.'));
    }
  }
  if (photos.length) await askAi(text, photos);
  else await answer(text);
}

// One message to the AI tool, with the photos given, and what its answer asks the app to do.
async function askAi(text, photos) {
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
  set.lastNote('');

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
      await queue;
      const blocked = cube.twisty ? firstBlocked(cube, moves) : null;
      if (blocked) throw new Error(blockedText(blocked));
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
  const r = await rcs.repair({ n, faces: lists }), before = puzzle;
  setPuzzle(n + 'x' + n);
  if (before !== puzzle) note(t('Fotoğraflarda {name} küp var; o küpe geçildi.', { name: puzzle }));
  cube.setFacelets(r.colors);
  view.sync();
  const check = ' ' + t('Küpünle karşılaştır; yanlış kare varsa alttan rengi seç, kareye tıkla.');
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

export function growInput() {
  const el = $('input');
  el.style.height = 'auto';
  // Out of sight (the composer hidden while the tools are searched for) it has no height to take.
  if (el.scrollHeight) el.style.height = Math.min(120, el.scrollHeight + 2) + 'px';
}
