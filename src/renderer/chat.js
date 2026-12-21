// The chat: its messages, what is written or sent in it (commands the app answers itself, photos it
// reads itself, the rest for the AI tool), and what the AI's answer asks the app to do.
import { FACES, parseMove, parseMoves } from '../core/cube.js';
import { LANGS, getLang, t, maybe } from './i18n.js';
import { rcs, $, PUZZLES, PUZZLE_LABEL, COLOR_NAME, view, puzzle, cube, queue, set, lastNote, photoFaced } from './state.js';
import { setPuzzle } from './stage.js';
import { rememberLater, turn, blockedText, doScramble, doReset } from './moves.js';
import { firstBlocked } from '../core/twisty.js';
import { solve, closeSolution } from './solve.js';
import { showPreview, renderTray } from './tray.js';
import { readPictures } from './mark.js';
import { mirrorSet, goOn, mirrorFromPhotos, plainPhotos } from './photos-mirror.js';
import { colorSet, cubeFromPhotos, sixOfMany } from './photos-cube.js';
import { readsOwn, guessPuzzle, puzzleFromPhotos, facesOfMany } from './photos-puzzle.js';
import { hasAi, showChoice } from './settings.js';

// ---------- chat ----------

export const pending = []; // photos waiting to be sent: { blob, url, face: the face the user marked it as, or '' }
export const FACE_TR = { U: 'Üst', F: 'Ön', R: 'Sağ', B: 'Arka', L: 'Sol', D: 'Alt' };
export let lastPhotos = []; // the photos of the last message that had any
export let busy = false;
export const setBusy = (v) => { busy = v; };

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
export function note(text) {
  set.lastNote(text.split('\n')[0]);
  return addMessage('app', text);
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

export async function send() {
  if (busy) return;
  await Promise.all(pending.map((p) => p.ready)); // a photo being turned is sent as it ends up
  if (busy) return;
  const text = $('composer').hidden ? '' : $('input').value.trim(); // no AI, no text box: photos alone are sent
  if (!text && !pending.length) return;
  const sent = pending.slice();
  let photos = sent;
  // A picture cube is read from photos of the six faces of the mixed cube, with or without its solved
  // pictures; a Sudoku cube from photos of its six faces mixed, and nothing else. More photos than six
  // may come: the six faces are picked among them when they are read.
  if (photoFaced() && sent.length) {
    const digits = puzzle === 'sudoku';
    const mixedOnes = digits ? sent.length : sent.filter((p) => !p.solved).length, shown = sent.length - mixedOnes;
    if (mixedOnes < 6 || shown > 6) {
      note((mixedOnes < 6
        ? digits ? t('Sudoku küpünü kurmak için altı yüzünün altı fotoğrafı gerekiyor (her yüz tam karşıdan, ayrı bir fotoğrafta). Şu an {n} fotoğraf var.', { n: mixedOnes }) : t('Resimli küpü kurmak için karışık küpün altı yüzünün altı fotoğrafı gerekiyor (her yüz tam karşıdan, ayrı bir fotoğrafta). Şu an {n} fotoğraf «Karışık küp» olarak işaretli.', { n: mixedOnes })
        : t('En çok altı çözülmüş resim eklenebilir. Şu an {n} tane var.', { n: shown }))
        + '\n' + t(shown > 6 ? 'Fotoğraflar aşağıda bekliyor: fazla olanları × ile çıkar.' : 'Fotoğraflar aşağıda bekliyor: eksik yüzleri ekle.'));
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
  const kept = cube.kind === 'mirror' ? mirrorSet : cube.kind === 'nxn' ? colorSet : null;
  if (kept && photos.length > 0 && photos.length < 6
    && photos.every((p) => p.face) && new Set(photos.map((p) => p.face)).size === photos.length) {
    const fresh = photos;
    photos = kept.map((old) => fresh.find((p) => p.face === old.face) || old);
  }
  // More photos than the puzzle has faces: every photo is read, and one photo is kept for each face.
  // A mirror cube's faces are all of one colour and a Square-1's are read together: not those.
  const fresh = photos === sent && photos.length > 1 && !photos.some((p) => p.found || p.colors);
  const many = () => photos === sent && photos.length > (readsOwn() || 6) && cube.kind !== 'mirror' && puzzle !== 'square1';
  const pick = (quiet) => (readsOwn() ? facesOfMany(photos, quiet) : sixOfMany(photos, quiet));
  // The puzzle on screen comes first: when a photo of each of its faces is among them, the photos
  // show that puzzle (how many they are then says nothing: eight photos of a Pyraminx are not the
  // eight faces of an FTO).
  let chosen = many() ? await pick(true) : null;
  // Photos of another puzzle than the one on screen: the puzzle they show is read instead.
  const other = fresh && !chosen ? await guessPuzzle(photos) : null;
  const was = puzzle;
  if (other) setPuzzle(other);
  // A puzzle other than a cube is read from as many photos as it has faces.
  const own = readsOwn();
  if (!chosen && many()) {
    const ai = await hasAi();
    chosen = await pick(ai);
    if (!chosen && !ai) return;
  }
  if (chosen) photos = chosen.photos;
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
  addMessage('user', text, (chosen ? photos : sent).map((p) => p.url));
  if (photos.length) lastPhotos = photos;
  if (other) note(t('Bu fotoğraflarda {was} değil {now} var; {now} seçildi.', { was: maybe(PUZZLE_LABEL[was] || was), now: maybe(PUZZLE_LABEL[other] || other) }));
  if (chosen) note(chosen.said);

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

export function growInput() {
  const el = $('input');
  el.style.height = 'auto';
  // Out of sight (the composer hidden while the tools are searched for) it has no height to take.
  if (el.scrollHeight) el.style.height = Math.min(120, el.scrollHeight + 2) + 'px';
}
