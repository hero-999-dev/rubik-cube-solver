// A mirror cube built from six photos: the app measures the pieces itself.
import { FACES } from '../core/cube.js';
import { readMirror, withMiddles } from '../core/mirror.js';
import { findFace, findStickers } from '../core/stickers.js';
import { faceColors, colourKinds, greyish, manyColours, sideOf } from '../core/colors.js';
import { t } from './i18n.js';
import { $, view, cube, set, queue } from './state.js';
import { setPuzzle } from './stage.js';
import { remember } from './moves.js';
import { closeSolution } from './solve.js';
import { FACE_TR, setBusy, addMessage, note } from './chat.js';

// ---------- mirror cube from photos ----------

export let mirrorSet = null; // the six photos last measured, when each has its face: one taken again can take its place
export const forgetMirror = () => { mirrorSet = null; };
export const SPOT = [['sol üst', 'üst orta', 'sağ üst'], ['sol orta', 'orta', 'sağ orta'], ['sol alt', 'alt orta', 'sağ alt']];

export async function pixels(blob) {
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
export const goOn = (when) => ($('composer').hidden
  ? { ready: t('Hazırsan küpün altındaki «Çöz» düğmesine bas.'), same: t('3D küp elindekiyle aynı görünüyorsa küpün altındaki «Çöz» düğmesine bas.'), right: t('Doğruysa küpün altındaki «Çöz» düğmesine bas.') }
  : { ready: t('Hazırsan «çöz» yaz.'), same: t('3D küp elindekiyle aynı görünüyorsa «çöz» yaz.'), right: t('Doğruysa «çöz» yaz.') })[when];

// What the notes about six photos say again and again. marked: each of the six has its own face.
export function photoWords(photos, marked) {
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
export const cap = (text) => text.charAt(0).toUpperCase() + text.slice(1);

// The mirror cube is measured by the app itself: sizes are nothing to ask a language model for.
// photos: six { blob, face }. True when the cube was built.
export async function mirrorFromPhotos(photos) {
  setBusy(true);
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
    setBusy(false);
    $('send').disabled = false;
  }
}

// The plain cube six photos show that were sent while the mirror cube is chosen ('3x3'), or null:
// five or more read as a plain cube's faces, in four kinds of colour or more. It is asked before
// they are measured: a plain cube measures as a mirror cube whose pieces are all of one size.
// greys: a cube in greys counts too.
export async function plainPhotos(photos, greys = true) {
  if (photos.some((p) => p.found || p.sure)) return null; // measured as a mirror cube's before
  setBusy(true);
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
    // a plain cube: five faces read at least, in four colours or more, or in greys from black to white
    const colors = read.map((r) => r.colors);
    if (read.filter((r) => r.colors.ok).length < 5 || (colourKinds(colors) < 4 && !manyColours(colors) && !(greys && greyish(colors)))) return null;
    const side = sideOf(read.map((r) => r.grid), 3) || 3;
    return side + 'x' + side;
  } catch {
    return null;
  } finally {
    wait.remove();
    setBusy(false);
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
    set.queue(queue.then(() => view.dragDone).then(() => {
      if (cube !== read.cube) { next.disabled = true; return; }
      remember();
      read.at = (read.at + 1) % read.middles.length;
      cube.setHomes(withMiddles(read.letters, read.middles[read.at].letters));
      view.sync();
      show();
    }));
  });
  show();
  el.append(next);
  return true;
}
