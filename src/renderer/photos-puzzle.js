// The other puzzles built from photos: which puzzle the photos show, the picture cube, the Sudoku
// cube, and the puzzles read one photo a face.
import { TWISTY } from '../core/twisty.js';
import { photoModel, canRead, BOXES } from '../core/layout.js';
import { readShot, fromReads, readBoth, readPhotos, photoKinds } from '../core/shots.js';
import { readPictureCube, picturesFrom, shotFace, markedFace, findPictureFace, cutTiles, turnTile } from '../core/picture.js';
import { slotTurns, sameFace, tilesTurned, samePicture, levelled, groupsOf } from '../core/pick.js';
import { CUT, glyphOfTile, sudokuReading } from '../core/sudoku.js';
import { t } from './i18n.js';
import { $, view, puzzle, cube, photoFaced } from './state.js';
import { setPictureSet, setSudokuSet, setPuzzle } from './stage.js';
import { setBusy, busy, addMessage, note } from './chat.js';
import { setLostFaces, lostFaces } from './mark.js';
import { pixels, goOn, cap } from './photos-mirror.js';
import { otherCube } from './photos-cube.js';
import { findFace } from '../core/stickers.js';
import { sideOf } from '../core/colors.js';

// ---------- other puzzles from photos ----------

// How many photos the puzzle on screen is read from when it is not a plain or mirror cube (one per
// face), or 0.
export function readsOwn() {
  return canRead(puzzle) ? photoModel(puzzle).planes.length : 0;
}

// The faces of the box on screen by their size, as a photo of each is wanted ('2 yüz 3×3, 4 yüz 3×4'),
// or '' for any other puzzle.
export function facesWanted() {
  if (!BOXES.includes(puzzle)) return '';
  const { classes, planes } = photoModel(puzzle);
  return classes.map((c) => {
    const [a, b] = [0, 1].map((i) => new Set(planes[c.ref].slots.map((s) => Math.round(s.xy[i] * 100))).size).sort((x, y) => x - y);
    return t('{n} yüz {size}', { n: c.planes.length, size: a + '×' + b });
  }).join(', ');
}

// The puzzle photos look like that could not be read as the one chosen, or null: only offered, the
// user picks it or not. Weighed are the puzzles the app reads with as many faces as there are photos
// (and the plain cubes, for six); stickers of one colour or two all over are a mirror cube's.
// More photos than six may be several photos of the faces of a puzzle with fewer faces than there
// are photos: those puzzles are weighed too (loosely, see photoKinds), the Square-1 left out, whose
// faces are read together.
export async function suggestPuzzle(photos) {
  const n = photos.length, chosen = puzzle, isCube = (k) => !TWISTY[k];
  const plain = cube.kind === 'nxn' ? otherCube(photos, cube.n) : null;
  if (plain === 'mirror') return plain;
  const faced = photoFaced(); // six flat faces of three by three are a picture cube's own: no reason to offer a 3x3
  const cubes = n >= 6 ? ['2x2', '3x3', '4x4', '5x5'] : [];
  if (n >= 6 && isCube(chosen) && canRead(chosen)) cubes.push(chosen); // void and super
  if (n >= 6 && cube.kind === 'nxn' && cube.n > 5) cubes.push(chosen);
  const faces = (k) => photoModel(k).planes.length;
  const kinds = [...Object.keys(TWISTY).filter((k) => canRead(k) && (faces(k) === n || (n > 6 && k !== 'square1' && faces(k) < n))), ...cubes];
  if (!kinds.some((k) => k !== chosen)) return plain;
  // Too few photos of the puzzle chosen are still photos of it: it is weighed by those there are.
  const part = readsOwn() > n ? chosen : '';
  if (part) kinds.push(part);
  setBusy(true);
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
    // A big cube chosen that the photos fit well: weighing every puzzle against the hundreds of
    // stickers such photos show would take long, and find nothing better.
    if (n === 6 && cube.kind === 'nxn' && cube.n > 5 && photoKinds(images, [chosen]).kinds[0].fit >= 0.6) return plain;
    const r = photoKinds(images, kinds, n > 6, part);
    if (r.mirror) return plain || (n === 6 && chosen !== 'mirror' && !faced ? 'mirror' : null);
    const best = r.kinds[0];
    if (best.fit < 0.45) return plain; // nothing fits well enough to go by
    if (isCube(best.kind)) {
      // A cube: its size is counted, else the size that fits best. The cube chosen was read already.
      if (cube.kind === 'nxn' || faced) return plain;
      const side = sideOf(images.map((image) => findFace(image)));
      // A void or a super cube looks like a plain cube of its own size: only another size is offered.
      if (isCube(chosen) && canRead(chosen) && (!side || side === cube.n)) return null;
      return side ? side + 'x' + side : (r.kinds.find((x) => /x/.test(x.kind) && isCube(x.kind)) || {}).kind || null;
    }
    const here = Math.max(-Infinity, ...r.kinds.filter((x) => (isCube(chosen) ? isCube(x.kind) : x.kind === chosen)).map((x) => x.fit));
    // The big faces of a 3x4x4 are a 4x4's own, so it leads that cube by less.
    return best.kind !== chosen && best.fit > here + (BOXES.includes(best.kind) ? 0.03 : 0.05) ? best.kind : plain;
  } catch {
    return plain;
  } finally {
    wait.remove();
    setBusy(false);
    $('send').disabled = false;
  }
}

// More than six photos of a mixed picture cube or Sudoku cube: the face each shows is taken as
// set by hand or looked for, photos of the same face are told by their tiles (the face turned every
// way), and one photo is kept for each face: one whose corners were set by hand before one found.
// strict: a photo with no grid and no lines between its tiles shows no face (picture cube).
// Returns the six photos, in the order they came. Null after saying what is missing: the photos in
// which no face was found are then in lostFaces, for their corners to be set by hand.
async function sixFaced(mixedOnes, label, drawn, strict) {
  const faced = [];
  for (const [i, p] of mixedOnes.entries()) {
    label.textContent = t('Fotoğraflar okunuyor {i}/{n}', { i: i + 1, n: mixedOnes.length });
    await drawn();
    if (!p.corners && !p.grid && p.none === p.blob) continue; // looked at before, as it is now
    const image = await pixels(p.blob);
    const mark = p.corners ? p.corners.map(([u, v]) => [u * image.width, v * image.height]) : p.grid || null;
    const face = strict ? shotFace(image, mark) : !mark ? findPictureFace(image) : Array.isArray(mark) ? markedFace(mark) : mark;
    p.sought = true;
    if (!face) { p.none = p.blob; continue; }
    if (!face.marked) p.grid = face;
    const tiles = cutTiles(image, face);
    faced.push({ p, tiles });
  }
  // What the tiles of all faces have in common (paper and ink, on a Sudoku cube) is taken off first.
  const turn = (tile) => turnTile(tile);
  levelled(faced.map((f) => f.tiles), turn).forEach((tiles, i) => { faced[i].tiles = tiles; faced[i].turns = tilesTurned(tiles, turn); });
  const groups = groupsOf(faced, (a, b) => samePicture(a.turns, b.tiles));
  const kept = groups.map((g) => faced[g.find((i) => faced[i].p.corners) ?? g[0]].p);
  const byHand = kept.filter((p) => p.corners);
  if (kept.length === 6) return kept;
  if (kept.length > 6 && byHand.length === 6) return byHand;
  if (kept.length > 6) {
    note(t('{k} ayrı yüz bulundu; bir küpün altı yüzü var. Küpe ait olmayan fotoğrafları × ile çıkar.', { k: kept.length }));
    return null;
  }
  const lost = mixedOnes.filter((p) => !faced.some((f) => f.p === p));
  setLostFaces(lost);
  note(t('{k}/6 ayrı yüz bulundu.', { k: kept.length }) + ' ' + t(lost.length
    ? 'Açılan pencerede eksik yüzlerin dört köşesini işaretle; yüzü göstermeyen fotoğrafı «Geç» ile atla. Bir fotoğrafta birden fazla yüz varsa «Bu fotoğraftan bir yüz daha»ya bas.'
    : 'Eksik yüzlerin fotoğrafını ekle.'));
  return null;
}

// A picture cube (a 3x3 with a picture on each face) read from six photos of it mixed, and from
// photos of its pictures as they look solved when there are any (core/picture.js). The tiles are
// matched with the solved pictures and with each other along their edges, both together. True when
// the cube was built.
export async function pictureFromPhotos(photos) {
  setBusy(true);
  setLostFaces([]);
  $('send').disabled = true;
  const wait = addMessage('ai wait', '');
  const label = document.createElement('span');
  label.className = 'dots';
  wait.append(label);
  // Time for the label to be drawn. A window that is not seen draws nothing, and its timers are held
  // back for up to a minute each: there the reading goes straight on.
  const drawn = () => (document.hidden ? Promise.resolve() : new Promise((resolve) => setTimeout(resolve, 30)));
  try {
    let mixedOnes = photos.filter((p) => !p.solved);
    const shown = photos.filter((p) => p.solved), all = mixedOnes.length;
    if (all > 6) {
      mixedOnes = await sixFaced(mixedOnes, label, drawn, true);
      if (!mixedOnes) return false;
    }
    const images = [];
    for (const [i, p] of [...mixedOnes, ...shown].entries()) {
      label.textContent = t('Fotoğraflar okunuyor {i}/{n}', { i: i + 1, n: mixedOnes.length + shown.length });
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
        setLostFaces([...r.photos.map((n) => mixedOnes[n]), ...r.refs.map((n) => shown[n])]);
        note(t('Şu fotoğraflarda yüz bulunamadı: {list}. Açılan pencerede her birinde yüzün dört köşesini işaretle ya da fotoğrafı tam karşıdan yeniden çek.', { list: lostFaces.map((p) => photos.indexOf(p) + 1).sort((x, y) => x - y).join(', ') }));
      } else note(t('Resim parçaları gerçek bir küpe uymuyor; birkaç kare yanlış eşleşmiş olabilir.') + ' ' + t(refs.length < 6 ? 'Çözülmüş resimlerin hepsini eklemek okumayı kesinleştirir.' : 'Fotoğrafları tam karşıdan, parlama olmadan yeniden çek.'));
      return false;
    }
    setPictureSet(picturesFrom(shots, refs, r));
    setPuzzle('picture');
    cube.cubies.forEach((c, i) => { c.m = r.ms[i].slice(); });
    view.sync();
    view.resetCamera();
    const lines = [t('Resimli küp fotoğraflardan kuruldu ✔')];
    const front = photos.indexOf(mixedOnes[0]) + 1;
    if (all > 6) lines.push(t('{n} fotoğraftan {need} ayrı yüz seçildi: {list}.', { n: all, need: 6, list: mixedOnes.map((p) => photos.indexOf(p) + 1).join(', ') })
      + ' ' + t('Aynı yüzü gösteren ya da yüzü okunamayan fotoğraflar kullanılmadı.'));
    const byHand = [...mixedOnes, ...shown].filter((p) => p.corners).length;
    if (byHand) lines.push(t('{n} fotoğrafta yüzün köşeleri elle işaretlendi.', { n: byHand }));
    const given = r.given.filter((g) => g >= 0).length;
    if (!given) lines.push(t('Çözülmüş resimler olmadan, parçaların kenarları eşleştirilerek okundu; sonuç kesin değil ⚠.') + ' ' + t('Çözülmüş resimlerin hepsini eklemek okumayı kesinleştirir.'));
    else if (given < 6) lines.push(t('{n} yüz çözülmüş resimle, kalanı parçaların kenarları eşleştirilerek okundu.', { n: given }));
    if (r.changed) lines.push(t('{n} parça, gerçek bir küp oluşsun diye en iyi eşleşmeden farklı yerleştirildi ⚠.', { n: r.changed }));
    if (r.same.some((s) => s > 1)) lines.push(t('Ortası döndürülünce aynı görünen yüzlerde ortanın yönü serbest bırakıldı.'));
    lines.push(t(all > 6 ? '{n}. fotoğraf ön yüz olarak alındı.' : 'İlk fotoğraf ön yüz olarak alındı.', { n: front }) + ' ' + t('3D modeli kendi küpünle karşılaştır.') + ' ' + goOn('ready'));
    note(lines.join('\n'));
    return true;
  } catch (err) {
    note(t('Fotoğraflar ölçülemedi: {error}', { error: err.message || err }));
    return false;
  } finally {
    wait.remove();
    setBusy(false);
    $('send').disabled = false;
  }
}

// Digits of the typefaces this computer has, drawn upright: more to tell by which way up the digits
// of a cube stand (core/sudoku.js draws digits of its own too). 6 and 9 are left out: either may be
// the other turned round.
let typed = null;
function digitFonts() {
  if (typed) return typed;
  typed = [];
  const c = document.createElement('canvas');
  c.width = c.height = CUT;
  const g = c.getContext('2d', { willReadFrequently: true });
  for (const font of ['Arial', '"Times New Roman"', '"Courier New"', 'Georgia', 'Verdana', 'sans-serif', 'serif'])
    for (const weight of [400, 700])
      for (const digit of [1, 2, 3, 4, 5, 7, 8]) {
        g.fillStyle = '#fff';
        g.fillRect(0, 0, CUT, CUT);
        g.fillStyle = '#000';
        g.font = weight + ' ' + Math.round(CUT * 0.7) + 'px ' + font;
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(String(digit), CUT / 2, CUT / 2);
        const { data } = g.getImageData(0, 0, CUT, CUT);
        const tile = new Float32Array(CUT * CUT * 3);
        for (let i = 0; i < CUT * CUT; i++) for (let ch = 0; ch < 3; ch++) tile[i * 3 + ch] = data[i * 4 + ch];
        const grid = glyphOfTile(tile);
        if (grid) typed.push({ digit, grid });
      }
  return typed;
}

// A Sudoku cube read from six photos of it mixed, one per face, in any order and turned any way
// (core/sudoku.js). Which digit is at home where, and which way the digits of a face stand, differ
// from cube to cube: both are worked out from the photos, so the cube built is the user's own, its
// faces put together from the photos themselves. True when the cube was built.
export async function sudokuFromPhotos(photos) {
  setBusy(true);
  setLostFaces([]);
  $('send').disabled = true;
  const wait = addMessage('ai wait', '');
  const label = document.createElement('span');
  label.className = 'dots';
  wait.append(label);
  const drawn = () => (document.hidden ? Promise.resolve() : new Promise((resolve) => setTimeout(resolve, 30)));
  const sent = photos;
  try {
    if (sent.length > 6) {
      photos = await sixFaced(sent, label, drawn, false);
      if (!photos) return false;
    }
    const images = [];
    for (const [i, p] of photos.entries()) {
      label.textContent = t('Fotoğraflar okunuyor {i}/{n}', { i: i + 1, n: photos.length });
      await drawn();
      images.push(await pixels(p.blob));
    }
    const marks = photos.map((p, n) => (p.corners ? p.corners.map(([u, v]) => [u * images[n].width, v * images[n].height]) : p.grid || null));
    // The reading is done in parts, the label saying which comes next.
    const run = sudokuReading(images, marks, { fonts: digitFonts(), budget: 60000 });
    label.textContent = t('Yüzler bulunuyor {i}/6', { i: 1 });
    await drawn();
    let step = run.next();
    for (; !step.done; step = run.next()) {
      const { step: what, part, tried } = step.value;
      const faces = Math.round(part * 6), p = Math.round(part * 100);
      label.textContent = what === 'faces' && faces < 6 ? t('Yüzler bulunuyor {i}/6', { i: faces + 1 })
        : what === 'faces' ? t('Küpün dizilimi aranıyor %{p}', { p: 0 })
          : tried > 1 ? t('Küpün dizilimi aranıyor ({k}. deneme) %{p}', { k: tried, p }) : t('Küpün dizilimi aranıyor %{p}', { p });
      await drawn();
    }
    const r = step.value;
    // A face that was found stays with its photo: it is not looked for again when the photos are read once more.
    (r.found || []).forEach((face, n) => { photos[n].sought = true; if (face && !face.marked) photos[n].grid = face; });
    if (!r.ok) {
      if (r.error === 'face') {
        setLostFaces(r.photos.map((n) => photos[n]));
        note(t('Şu fotoğraflarda yüz bulunamadı: {list}. Açılan pencerede her birinde yüzün dört köşesini işaretle ya da fotoğrafı tam karşıdan yeniden çek.', { list: r.photos.map((n) => sent.indexOf(photos[n]) + 1).join(', ') }));
      } else if (r.error === 'several') note(t('Fotoğraflar birden fazla dizilime uyuyor; küp çözülmüşe çok yakınken böyle olur. Küpü biraz daha karıştırıp altı yüzü yeniden çek.'));
      else if (r.error === 'time') note(t('Küpün dizilimi süresi içinde bulunamadı. Küpü başka türlü karıştırıp altı yüzü yeniden çekmek işe yarayabilir.'));
      else note((r.error === 'none'
        ? t('Rakamlar gerçek bir Sudoku küpüne uymuyor: her yüzünde dokuz ayrı rakamın aynı yöne baktığı bir çözülmüş hal bulunamadı.')
        : t('Karelerdeki rakamlar okunamadı: dokuz rakamın her birinden altı tane bulunamadı.') + (r.blank && r.blank.length ? ' ' + t('{n} karede rakam görülmedi.', { n: r.blank.length }) : ''))
        + ' ' + t('Fotoğrafları tam karşıdan, parlama olmadan yeniden çek.'));
      return false;
    }
    setSudokuSet(r.pictures);
    setPuzzle('sudoku');
    cube.cubies.forEach((c, i) => { c.m = r.ms[i].slice(); });
    view.sync();
    view.resetCamera();
    const lines = [t('Sudoku küpü fotoğraflardan kuruldu ✔') + ' ' + t('Hangi rakamın nerede durduğu ve rakamların her yüzde hangi yöne baktığı fotoğraflardan çıkarıldı.')];
    if (sent.length > 6) lines.push(t('{n} fotoğraftan {need} ayrı yüz seçildi: {list}.', { n: sent.length, need: 6, list: photos.map((p) => sent.indexOf(p) + 1).join(', ') })
      + ' ' + t('Aynı yüzü gösteren ya da yüzü okunamayan fotoğraflar kullanılmadı.'));
    const byHand = photos.filter((p) => p.corners).length;
    if (byHand) lines.push(t('{n} fotoğrafta yüzün köşeleri elle işaretlendi.', { n: byHand }));
    if (r.alike) lines.push(t('6 ile 9 aynı şekilde basılmış: ikisi birbirinin yerine geçebilir sayıldı.'));
    if (r.same) lines.push(t('Baş aşağı çevrilince aynı görünen rakamlarda iki yön de doğru sayıldı.'));
    lines.push(t(sent.length > 6 ? '{n}. fotoğraf ön yüz olarak alındı.' : 'İlk fotoğraf ön yüz olarak alındı.', { n: sent.indexOf(photos[0]) + 1 }) + ' ' + t('3D modeli kendi küpünle karşılaştır.') + ' ' + goOn('ready'));
    note(lines.join('\n'));
    return true;
  } catch (err) {
    note(t('Fotoğraflar ölçülemedi: {error}', { error: err.message || err }));
    return false;
  } finally {
    wait.remove();
    setBusy(false);
    $('send').disabled = false;
  }
}

// More photos than the puzzle on screen has faces: every photo is read, photos of the same face
// are told by their colours (the face turned every way it can lie), and the first photo of each
// face is kept. quiet: an AI will be asked when the faces are not all found, so nothing is said
// then. Returns { photos: those kept, said: what to tell about it } or null.
export async function facesOfMany(photos, quiet) {
  const kind = puzzle, model = photoModel(kind), need = model.planes.length;
  setBusy(true);
  $('send').disabled = true;
  const wait = addMessage('ai wait', '');
  const label = document.createElement('span');
  label.className = 'dots';
  wait.append(label);
  const drawn = () => new Promise((resolve) => setTimeout(resolve, 30));
  try {
    for (let i = 0; i < photos.length; i++) {
      const p = photos[i];
      if (p.shot && p.shotOf === kind) continue;
      label.textContent = t('Renkler okunuyor {i}/{n}', { i: i + 1, n: photos.length });
      await drawn();
      p.shot = readShot(await pixels(p.blob), model);
      p.shotOf = kind;
    }
    const read = photos.filter((p) => p.shot.ok);
    const ways = model.classes.map((c) => slotTurns(model.planes[c.ref].slots.map((s) => s.xy)));
    const groups = groupsOf(read, (a, b) => a.shot.cls === b.shot.cls && sameFace(a.shot.colors, b.shot.colors, ways[a.shot.cls]));
    // Each kind of face must have as many photos as the puzzle has faces of it.
    const fits = model.classes.every((c, ci) => groups.filter((g) => read[g[0]].shot.cls === ci).length === c.planes.length);
    if (fits) {
      const kept = groups.map((g) => read[g[0]]);
      return {
        photos: kept,
        said: t('{n} fotoğraftan {need} ayrı yüz seçildi: {list}.', { n: photos.length, need, list: kept.map((p) => photos.indexOf(p) + 1).join(', ') })
          + ' ' + t('Aynı yüzü gösteren ya da yüzü okunamayan fotoğraflar kullanılmadı.')
          + '\n' + t('Yukarıda yalnızca seçilen fotoğraflar duruyor; aşağıdaki numaralar onlara göre.'),
      };
    }
    if (!quiet) note(t('{n} fotoğrafın {m} tanesinde yüz okundu; bunlar {k} ayrı yüz gösteriyor. Kurmak için {need} ayrı yüz gerekiyor.', { n: photos.length, m: read.length, k: groups.length, need })
      + '\n' + t(groups.length > need ? 'Fotoğraflar aşağıda bekliyor: fazla olanları × ile çıkar.' : 'Fotoğraflar aşağıda bekliyor: eksik yüzleri ekle.'));
    return null;
  } catch (err) {
    if (!quiet) note(t('Fotoğraflar ölçülemedi: {error}', { error: err.message || err }));
    return null;
  } finally {
    wait.remove();
    setBusy(false);
    $('send').disabled = false;
  }
}

// A puzzle that is not a plain cube, read by the app from one photo of each face (core/shots.js).
// quiet: an AI will be asked when this fails. True when the puzzle was built.
export async function puzzleFromPhotos(photos, quiet) {
  const kind = puzzle;
  setBusy(true);
  $('send').disabled = true;
  const wait = addMessage('ai wait', '');
  const label = document.createElement('span');
  label.className = 'dots';
  wait.append(label);
  const drawn = () => new Promise((resolve) => setTimeout(resolve, 30));
  const fail = (text) => { if (!quiet) note(text); return false; }; // the AI is asked next: chat.js says so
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
        reads.push(photos[i].shot && photos[i].shotOf === kind ? photos[i].shot : readShot(await pixels(photos[i].blob), model));
      }
      const lost = reads.map((x, i) => (x.ok ? -1 : i)).filter((i) => i >= 0);
      if (lost.length) return fail(lostNote(lost));
      label.textContent = t('Parçalar yerleştiriliyor');
      await drawn();
      // Upright photos settle faces that look alike turned; photos taken any way are tried after (a
      // box's always: turned a quarter they can pass for upright ones of another box).
      r = BOXES.includes(kind) ? readBoth(model, reads) : fromReads(model, reads, { upright: true });
      if (!BOXES.includes(kind) && (!r.ok || r.cost > 2)) {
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
    const lines = [t(fitting.length > 1 ? 'Bulmaca kuruldu, ama sonuç kesin değil ⚠: fotoğraflar birden fazla bulmacaya uyuyor.'
      : BOXES.includes(kind) && r.cost > 2 ? 'Bulmaca kuruldu, ama sonuç kesin değil ⚠: bazı karelerin rengi parçalara uymadı.'
        : 'Bulmaca fotoğraflardan ölçülerek kuruldu ✔')];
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
    setBusy(false);
    $('send').disabled = false;
  }
}
