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
import { solve, closeSolution } from './solve.js';
import { showPreview, renderTray } from './tray.js';
import { readPictures } from './mark.js';
import { TOGETHER } from '../core/shots.js';
import { MEASURED, mirrorSet, forgetMirror, goOn, mirrorFromPhotos, plainPhotos } from './photos-mirror.js';
import { colorSet, colorSide, forgetColors, cubeFromPhotos, sixOfMany, otherCube } from './photos-cube.js';
import { fewFromPhotos, forgetFew } from './photos-few.js';
import { boxFromPhotos } from './photos-box.js';
import { pairFromPhotos, readsPair } from './photos-pair.js';
import { countMarks } from '../core/marks.js';
import { readsOwn, suggestPuzzle, puzzleFromPhotos, facesOfMany } from './photos-puzzle.js';
import { hasAi, showChoice } from './settings.js';
import { fromPhotos } from './picker.js';
import { clockFromPhotos, CLOCK_SHOTS } from './photos-clock.js';
import { solidFromPhotos, SOLID, SOLID_SHOTS } from './photos-solid.js';
import { shapeFromPhotos } from './photos-shape.js';
import { readsShape } from '../core/shape-photo.js';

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

// A new chat: nothing of the photos of the one before is kept.
export function forgetSent() {
  lastSent = null;
  offered = null;
  lastPhotos = [];
  forgetColors();
  forgetMirror();
  forgetFew();
}

// What was read of a photo as one puzzle's face is of no use to another. Corners set by hand and
// the marks stay.
export const unread = (p) => Object.assign(p, { few: null, grid: null, colors: null, side: 0, found: null, shot: null, sought: false, none: null, sure: false });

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

// Another puzzle picked in the chat's box after photos were read: they need not be sent again.
export function offerLast() {
  if (offered) offered.remove();
  offered = null;
  if (busy || pending.length || !lastSent || !fromPhotos(puzzle)) return;
  offered = addMessage('app', t('Son gönderilen {n} fotoğraf bu bulmaca olarak yeniden okunabilir.', { n: lastSent.photos.length }));
  readAsButton(offered, t('{name} olarak oku', { name: nameOf(puzzle) }), puzzle, { given: lastSent });
}

export async function send() {
  if (busy) return;
  const ai = await hasAi();
  await Promise.all(pending.map((p) => p.ready)); // a photo being turned is sent as it ends up
  if (busy) return;
  const text = $('composer').hidden ? '' : $('input').value.trim(); // no AI, no text box: photos alone are sent
  if (!text && !pending.length) return;
  const sent = pending.slice();
  let photos = sent;
  // The photos are read as the puzzle chosen, at the left or in the box above the buttons, and as no
  // other. Another puzzle they look like is offered with a button, never taken by itself.
  const was = puzzle;
  const offer = (like, options) => {
    const el = note(t('Seçili bulmaca {was}, ama fotoğraflar {now} gibi görünüyor.', { was: nameOf(was), now: nameOf(like) }));
    readAsButton(el, t('{name} olarak oku', { name: nameOf(like) }), like, options);
    if (!options.built && (ai || like === 'mirror' || MEASURED.includes(was))) readAsButton(el, t('Yine de {name} olarak oku', { name: nameOf(was) }), was, { ...options, sure: true });
  };
  // Looks for another puzzle the photos sent may show, and offers it. True when there is one.
  const others = async (options) => {
    const like = sent.some((p) => p.sure) ? null : await suggestPuzzle(sent);
    if (like) offer(like, options);
    return like;
  };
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
    pending.splice(0, sent.length);
    renderTray();
    $('input').value = '';
    growInput();
    addMessage('user', text, sent.map((p) => p.url));
    lastSent = { photos: sent, faces: sent.map((p) => p.face), solved: sent.map((p) => !!p.solved) };
    if (await readPictures(sent) !== false || shown) return; // built, or corners are being set by hand
    // Six flat faces in the colours of a plain cube, or another puzzle's stickers.
    const like = puzzle === was && sent.length === 6 && !sent[0].sure ? await plainPhotos(sent, !digits) : null;
    if (like) offer(like, { waiting: true });
    else await others({ waiting: true });
    return;
  }
  // The clock is read by the app from two photos, one of each side, the Gear, the Mixup and the shape cubes from six;
  // they come back to the tray when they could not be.
  if ((puzzle === 'clock' || SOLID[puzzle] || readsShape(puzzle)) && sent.length) {
    const clock = puzzle === 'clock', shaped = readsShape(puzzle), need = clock ? CLOCK_SHOTS : SOLID_SHOTS;
    if (sent.length !== need) {
      note((clock ? t('Saati kurmak için iki yüzünün birer fotoğrafı gerekiyor (tam karşıdan, 12 üstte). Şu an {n} fotoğraf var.', { n: sent.length })
        : shaped ? t('Bu bulmacayı kurmak için dönen altı dış katmanın her birine tam karşıdan bakan 6 fotoğraf gerekiyor. Şu an {n} fotoğraf var.', { n: sent.length })
        : t('Bu bulmacayı kurmak için her yüzden bir fotoğraf, toplam {need} fotoğraf gerekiyor. Şu an {n} fotoğraf var.', { n: sent.length, need }))
        + '\n' + t(sent.length > need ? 'Fotoğraflar aşağıda bekliyor: fazla olanları × ile çıkar.' : 'Fotoğraflar aşağıda bekliyor: eksik yüzleri ekle.'));
      return;
    }
    pending.splice(0, sent.length);
    renderTray();
    $('input').value = '';
    growInput();
    addMessage('user', text, sent.map((p) => p.url));
    lastSent = { photos: sent, faces: sent.map((p) => p.face) };
    if (!await (clock ? clockFromPhotos(sent) : shaped ? shapeFromPhotos(sent, puzzle) : solidFromPhotos(sent))) {
      sent.forEach((p) => { p.shown = true; }); // its picture stands in a message
      pending.unshift(...sent);
      renderTray();
      note(t('Okunamayan fotoğraflar aşağıda bekliyor; yenilerini eklemeden önce × ile çıkar.'));
      return;
    }
    const then = localCommand(text); // "solve it" sent along with the photos
    if (then) await then();
    return;
  }
  // Photos taken again take the place of the ones marked as the same faces: the mirror cube's
  // among the six last measured, a plain cube's among the six last read.
  const kept = MEASURED.includes(cube.kind) ? mirrorSet : cube.kind === 'nxn' && colorSide === cube.n ? colorSet : null;
  if (kept && photos.length > 0 && photos.length < 6
    && photos.every((p) => p.face && kept.some((old) => old.face === p.face)) && new Set(photos.map((p) => p.face)).size === photos.length) {
    const fresh = photos;
    photos = kept.map((old) => fresh.find((p) => p.face === old.face) || old);
  }
  // An AI tool reads plain cubes: photos that look like one go on to it when the app could not read
  // them. Those of another puzzle wait for the button, as no AI reads them.
  const own = readsOwn(), mirror = MEASURED.includes(cube.kind), plain = cube.kind === 'nxn';
  const need = own || 6, all = photos === sent, aiReads = (like) => ai && /^\d+x/.test(like);
  // A plain 2x2 or 3x3 is built from fewer photos too, what they do not show as a guess.
  // So is a box puzzle, whose photos may show a corner: also when there are more of them than faces.
  const box = BOXES.includes(puzzle);
  // A 4x4, a 5x5 and a Skewb from two photos, of opposite corners.
  const pair = readsPair(), two = pair && all && photos.length === 2;
  let fewer = two || ((box || (plain && cube.n <= 3)) && all && photos.length > 0 && photos.length < need);
  if (photos.length && !fromPhotos(puzzle) && !ai) {
    note(t('{name} fotoğraftan kurulamıyor. Fotoğraftaki bulmacayı «Fotoğraftaki bulmaca» kutusundan seç; fotoğraflar aşağıda bekliyor.', { name: nameOf(puzzle) }));
    await others({ waiting: true });
    return;
  }
  // More photos than the puzzle has faces: every photo is read, and one photo is kept for each face.
  // A mirror cube's faces are all of one colour, and those of a Square-1 and a few others are read
  // together: not those.
  let chosen = null, hint = null;
  if (all && photos.length > need && (own || plain) && !TOGETHER.includes(puzzle)) {
    chosen = await (own ? facesOfMany(photos, ai || box) : sixOfMany(photos, ai));
    if (chosen) photos = chosen.photos;
    else if (box) fewer = true;
    else if (!ai) { await others({ waiting: true }); return; }
  }
  const few = () => note((own ? t('Bu bulmacayı kurmak için her yüzden bir fotoğraf, toplam {need} fotoğraf gerekiyor. Şu an {n} fotoğraf var.', { need, n: photos.length })
    : t('Küpü kurmak için altı yüzün altı fotoğrafı birlikte gerekiyor (her yüz tam karşıdan, ayrı bir fotoğrafta). Şu an {n} fotoğraf var.', { n: photos.length }))
    + '\n' + t(photos.length > need ? 'Fotoğraflar aşağıda bekliyor: fazla olanları × ile çıkar.' : 'Fotoğraflar aşağıda bekliyor: eksik yüzleri ekle.')
    + (pair && photos.length < need ? '\n' + t('Karşılıklı iki köşenin birer fotoğrafı da yeter (her birinde üç yüz); o zaman yalnızca o iki fotoğraf kalsın.') : '')
    + '\n' + t('Seçili bulmaca: {name}. Fotoğraflarda başka bir bulmaca varsa «Fotoğraftaki bulmaca» kutusundan onu seç.', { name: nameOf(puzzle) }));
  if (ai && all && !fewer && photos.length > 1 && (photos.length !== need || !fromPhotos(puzzle)) && !sent.some((p) => p.sure)) {
    hint = await suggestPuzzle(sent);
    if (hint && !aiReads(hint)) {
      if (own && photos.length < need) few();
      offer(hint, { waiting: true });
      return;
    }
  }
  // With no AI only a photo of each face together can be read: others stay in the tray to be made that many.
  if (photos.length && photos.length !== need && !ai && !fewer) {
    few();
    await others({ waiting: true });
    return;
  }
  pending.splice(0, sent.length);
  renderTray();
  $('input').value = '';
  growInput();
  addMessage('user', text, (chosen ? photos : sent).map((p) => p.url));
  if (photos.length) lastPhotos = photos;
  if (sent.length) lastSent = { photos, faces: photos.map((p) => p.face) };
  if (chosen) note(chosen.said);
  if (hint) offer(hint, { given: lastSent });

  if (fewer) {
    const built = await (two ? pairFromPhotos : box ? boxFromPhotos : fewFromPhotos)(photos, ai);
    if (built === 'built' || built === 'part') {
      // Photos that could not be read next to some that were: they may show another puzzle altogether.
      if (built === 'part') await others({ given: lastSent, built: true });
      if (!text) return;
      photos = [];
    } else {
      const like = photos.length > 1 || !ai ? await others({ given: lastSent, text }) : null;
      if (!ai && built === 'unread') {
        // They can be read again as another puzzle, or be taken out for new ones.
        photos.forEach((p) => { p.shown = true; }); // its picture stands in a message
        pending.unshift(...photos);
        renderTray();
        note(t('Okunamayan fotoğraflar aşağıda bekliyor; yenilerini eklemeden önce × ile çıkar.'));
      }
      if (!ai || (like && !aiReads(like))) return;
      note(t('Fotoğraflar ölçülerek okunamadı; yapay zekâya soruluyor.'));
    }
  }
  if (photos.length === need && (own || plain || mirror)) {
    const given = lastSent, again = { given, text };
    const coloured = mirror ? await plainPhotos(photos) : null;
    if (coloured) {
      offer(coloured, again);
      return;
    }
    const n = cube.n;
    const built = own ? await puzzleFromPhotos(photos, ai) : mirror ? await mirrorFromPhotos(photos) : await cubeFromPhotos(photos, ai);
    if (built) {
      // Built as chosen, though most photos showed a cube of another size.
      const like = plain && all ? otherCube(photos, n) : null;
      if (like) offer(like, { given, built: true });
      if (!text) return;
      photos = [];
    } else {
      const like = all ? await others(again) : null;
      if (mirror || !ai || (like && !aiReads(like))) return;
      note(t('Fotoğraflar ölçülerek okunamadı; yapay zekâya soruluyor.'));
    }
  }
  const local = photos.length ? null : localCommand(text);
  if (local) { await local(); return; }
  if (!ai) {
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
