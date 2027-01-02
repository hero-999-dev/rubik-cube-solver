// The stage: the puzzle on screen, in 3D and laid flat, and the change to another puzzle.
import { Cube } from '../core/cube.js';
import { SHAPES } from '../core/shapes.js';
import { TWISTY, Twisty } from '../core/twisty.js';
import { Clock } from '../core/clock.js';
import { Gear } from '../core/gear.js';
import { Mixup } from '../core/mixup.js';
import { shortPayload } from '../core/short.js';
import { demoPictures } from '../core/picture.js';
import { sudokuPictures } from '../core/sudoku.js';
import { hasNet, slotOf, slotFacelets } from './net.js';
import { paintable } from '../core/unfold.js';
import { t } from './i18n.js';
import { rcs, $, puzzle, KIND, view, net, set, cube, shown, picked, timer, learn, showTones } from './state.js';
import { showPalette } from './paint.js';
import { showColors } from './view3d.js';
import { remember, setWideTurns, buildTurnButtons } from './moves.js';
import { buildMethods, closeSolution, fits } from './solve.js';
import { pending, unread } from './chat.js';
import { renderTray } from './tray.js';
import { namePick } from './picker.js';
import { showLegend } from './guess.js';
import { countsNote } from './names.js';

// ---------- the cube laid flat ----------

const NET_NOTE = {
  nxn: 'Aşağıdan bir renk seç, sonra kareye tıkla: 3D küp de aynı anda boyanır.',
  mirror: 'İki parçaya sırayla tıkla: yer değiştirirler. Aynı parçaya iki kez tıkla: yerinde döner. Açık renk = yüksek parça.',
  void: 'Küpün altı yüzü düz serilmiş hali; küpü çevirdikçe değişir.',
  super: 'Küpün altı yüzü düz serilmiş hali; küpü çevirdikçe değişir.',
  picture: 'Küpün altı yüzü düz serilmiş hali; her karede o an orada duran resim parçası görünür.',
  sudoku: 'Küpün altı yüzü düz serilmiş hali; her karede o an orada duran rakam görünür.',
  pasted: 'Fotoğraflardan kesilen yüzler, verildikleri sırayla: ön, üst, sağ, alt, sol, arka. Altı yüz okununca küp gerçek dizilimiyle kurulur.',
  twisty: 'Bulmacanın yüzleri düz serilmiş hali; bulmacayı çevirdikçe değişir.',
  shape: 'Çözülmüş şeklin yüzleri düz serilmiş hali. Bulmaca şekil değiştirdiğinde her yerde, oraya gelen parçanın o yöne bakan rengi gösterilir; gri = parçanın kapatmadığı yer.',
  tilting: 'Küpün altı yüzü, her birine tam karşıdan bakıldığı gibi; küpü çevirdikçe değişir. Eğik duran parça daralmış görünür, bazen iki yüzde birden.',
  clock: 'Saatin iki yüzü yan yana: solda öndeki, sağda arkadaki, her biri kendi tarafından bakıldığı gibi. Kırmızı çizgi = saat on iki.',
  metal: 'Bulmacanın yüzleri düz serilmiş hali; açık renk = yüksek parça.',
  square1: 'Üstte: üst katman yukarıdan, alt katman aşağıdan bakılarak. Altta: yanlar bir şerit hâlinde, arkadan başlayıp soldan, önden ve sağdan dolaşarak.',
};
const VIEW_TITLE = { net: 'Yalnızca küpün düz serilmiş hali', both: '3D küp ile açılımı yan yana' };

// The stage shows what was chosen; a puzzle that does not unfold into six squares is shown in 3D.
const noteOf = (c) => (c.pasted ? 'pasted' : c.pictures ? (c.digits ? 'sudoku' : 'picture') : c.twisty ? (c.clock ? 'clock' : c.gear || c.mixup ? 'tilting' : c.def.square1 || c.def.layers ? 'square1' : c.def.metal ? 'metal' : 'twisty') : SHAPES[c.kind] ? (SHAPES[c.kind].metal ? 'metal' : 'shape') : c.kind);
// A puzzle no turns can reach (read wrong from photos, or painted so) says so above its net, and on
// a plain cube which colours do not add up when that is the reason.
let reachMemo = { key: null, text: '' };
function reachNote() {
  const key = cube.kind + cube.n + (cube.labels ? '*' : '') + ':' + (cube.twisty ? cube.state.join() : cube.kind === 'nxn' ? cube.facelets().join('') : cube.cubies.map((c) => c.m.join()).join('|'));
  if (reachMemo.key === key) return reachMemo.text;
  let text = '';
  const can = fits();
  if (can === false) {
    text = (cube.kind === 'nxn' && countsNote(cube))
      || t('Bu dizilim hiçbir hamleyle çözülemez: bir parça ters dönmüş ya da iki parça yer değiştirmiş olabilir.');
  }
  if (can !== null) reachMemo = { key, text }; // not known: asked again at the next drawing
  return text;
}

export function drawNet() {
  showLegend();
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
  net.draw(cube, picked === null ? [] : typeof picked === 'string' ? [picked] : slotFacelets(slotOf(picked)));
}

export function setView(mode) {
  set.shown(mode);
  localStorage.setItem('view', mode);
  const side = typeof picked === 'string'; // shown as chosen on the 3D cube too
  set.picked(null);
  if (side) view.sync(); else drawNet();
}

// Whatever redraws the 3D cube redraws the flat one too.
const sync3d = view.sync.bind(view);
view.sync = () => { view.chosen = picked; sync3d(); drawNet(); };

// ---------- cube ----------

// The pictures a picture cube shows: those of the cube read last from photos, and until one is read
// six pictures drawn by the app. Those from photos are marked so: a link cannot carry them (share.js).
export let pictureSet = null;
export const setPictureSet = (v) => { v.photo = true; pictureSet = v; };
// The same for a Sudoku cube: the faces of the cube read last, and until one is read a cube drawn
// by the app.
export let sudokuSet = null;
export const setSudokuSet = (v) => { v.photo = true; sudokuSet = v; };
// A puzzle of the kind named, solved.
export const freshPuzzle = (name) => {
  const made = name === 'clock' ? new Clock() : name === 'gear' ? new Gear() : name === 'mixup' ? new Mixup() : TWISTY[name] ? new Twisty(name) : SHAPES[name] ? new Cube(SHAPES[name].n, name) : KIND[name] ? new Cube(3, KIND[name]) : new Cube(parseInt(name, 10));
  if (name === 'picture') made.pictures = pictureSet ||= demoPictures();
  if (name === 'sudoku') { made.pictures = sudokuSet ||= sudokuPictures(); made.digits = true; }
  return made;
};

// made: a cube kept by undo, put back as it is (and not kept again).
export function setPuzzle(name, made) {
  if (cube && !made) remember();
  if (name !== puzzle) pending.forEach(unread);
  set.puzzle(name);
  showTones(name);
  set.cube(made || freshPuzzle(name));
  set.queue(Promise.resolve());
  set.picked(null);
  // Another puzzle, or one built again, is drawn in the usual colours until photos show its own.
  if (!made) showColors(null);
  view.setCube(cube);
  closeSolution();
  for (const b of $('puzzles').querySelectorAll('button')) b.setAttribute('aria-selected', String(b.dataset.puzzle === name));
  namePick();
  setWideTurns(0);
  buildTurnButtons();
  // The short search's tables are made now, so the first «Çöz» does not wait for them.
  if (window.rcs && rcs.short && !cube.alone) rcs.short({ ...shortPayload(cube), warm: true });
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
export function layerHelp() {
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
