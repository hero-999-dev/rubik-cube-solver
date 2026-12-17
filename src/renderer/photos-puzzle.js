// The other puzzles built from photos: which puzzle the photos show, the picture cube, the Sudoku
// cube, and the puzzles read one photo a face.
import { TWISTY } from '../core/twisty.js';
import { photoModel, canRead } from '../core/layout.js';
import { readShot, fromReads, readPhotos, photoKinds } from '../core/shots.js';
import { readPictureCube, picturesFrom } from '../core/picture.js';
import { CUT, glyphOfTile, sudokuReading } from '../core/sudoku.js';
import { t } from './i18n.js';
import { $, view, puzzle, cube } from './state.js';
import { setPictureSet, setSudokuSet, setPuzzle } from './stage.js';
import { setBusy, busy, addMessage, note } from './chat.js';
import { setLostFaces, lostFaces } from './mark.js';
import { pixels, goOn, cap } from './photos-mirror.js';

// ---------- other puzzles from photos ----------

// How many photos the puzzle on screen is read from when it is not a plain or mirror cube (one per
// face), or 0.
export function readsOwn() {
  return canRead(puzzle) ? photoModel(puzzle).planes.length : 0;
}

// The puzzle photos sent show, when it is clearly not the one on screen, or null. The puzzles weighed
// are those the app reads with as many faces as there are photos (and the plain cubes, for six);
// stickers of one colour or two all over are a mirror cube's. A plain cube's photos fit a Super 3x3
// and a Void cube much as well: among cubes the reading itself tells them apart, so a cube on screen
// is kept when the photos show a cube.
export async function guessPuzzle(photos) {
  const n = photos.length;
  const cubes = n === 6 ? ['2x2', '3x3', '4x4', '5x5', 'void', 'super'] : [];
  if (n === 6 && cube.kind === 'nxn' && cube.n > 5) cubes.push(cube.n + 'x' + cube.n);
  const kinds = [...Object.keys(TWISTY).filter((k) => canRead(k) && photoModel(k).planes.length === n), ...cubes];
  const isCube = (k) => !TWISTY[k];
  if (!kinds.length || (kinds.length === 1 && kinds[0] === puzzle)) return null;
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
    setBusy(false);
    $('send').disabled = false;
  }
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
  try {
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
        note(t('Şu fotoğraflarda yüz bulunamadı: {list}. Açılan pencerede her birinde yüzün dört köşesini işaretle ya da fotoğrafı tam karşıdan yeniden çek.', { list: r.photos.map((n) => n + 1).join(', ') }));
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
    const byHand = photos.filter((p) => p.corners).length;
    if (byHand) lines.push(t('{n} fotoğrafta yüzün köşeleri elle işaretlendi.', { n: byHand }));
    if (r.alike) lines.push(t('6 ile 9 aynı şekilde basılmış: ikisi birbirinin yerine geçebilir sayıldı.'));
    if (r.same) lines.push(t('Baş aşağı çevrilince aynı görünen rakamlarda iki yön de doğru sayıldı.'));
    lines.push(t('İlk fotoğraf ön yüz olarak alındı.') + ' ' + t('3D modeli kendi küpünle karşılaştır.') + ' ' + goOn('ready'));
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
    setBusy(false);
    $('send').disabled = false;
  }
}
