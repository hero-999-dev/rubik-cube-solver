// A box puzzle (2x2x3 … 3x5x5) built from as many photos as there are: a photo of a corner shows three
// faces, one taken straight on shows one (core/box-few.js, run in the solver process). What no photo shows
// and the pieces do not settle is a guess: it is marked on the puzzle and said to be one, as for a plain
// cube (photos-few.js).
import { clearMarks, markPieces } from '../core/marks.js';
import { photoModel } from '../core/layout.js';
import { t } from './i18n.js';
import { rcs, $, view, puzzle, cube, queue } from './state.js';
import { setPuzzle, drawNet } from './stage.js';
import { keepOf } from './moves.js';
import { holdText, flipsNow } from './solve.js';
import { showColors, COLOR_HEX } from './view3d.js';
import { showPalette } from './paint.js';
import { note, busy, nameOf } from './chat.js';
import { goOn, pixels, cap } from './photos-mirror.js';
import { whileWaiting, ask, wordsOf, buttonOn, chatNow } from './photos-few.js';

// The photos the box on screen was built from, when they are of this chat.
const before = (kind) => (cube.few && cube.few.box === kind && cube.few.chat === chatNow() ? cube.few.photos : []);

// Why photos could not be read: those with the same reason in one line.
function unreadText(photos, lost, kind) {
  const by = new Map();
  for (const i of lost) {
    const { reason, other } = photos[i].box, key = reason === 'size' ? 'size' + (other || '') : reason;
    by.set(key, [...(by.get(key) || []), i]);
  }
  return [...by].map(([, list]) => {
    const { reason, other } = photos[list[0]].box, who = photos.length > 1 ? wordsOf(list) : t('Fotoğraf');
    return cap(reason === 'size' ? (other ? t('{photos}: karelerin sayısı {name} bulmacasına uymuyor, {other} gibi görünüyor.', { photos: who, name: nameOf(kind), other: nameOf(other) })
      : t('{photos}: karelerin sayısı {name} bulmacasına uymuyor.', { photos: who, name: nameOf(kind) }))
      : reason === 'noStickers' ? t('{photos}: renkli kareler ayırt edilemedi. Fotoğraf karanlık, bulanık ya da çok uzaktan çekilmiş olabilir.', { photos: who })
        : t('{photos}: kareler bulundu ama bir köşenin üç yüzü ya da tam karşıdan bir yüz seçilemedi.', { photos: who }));
  }).join('\n') + '\n' + t('Bulmacayı aydınlık bir yerde, düz bir zeminde yeniden çek: ya üç yüzü görünen bir köşesinden ya da bir yüzünün tam karşısından.');
}

// photos: any number of { blob }. quiet: a failure is not told, something else is tried next.
// Returns 'built', 'part' (built, but not every photo could be read), 'unread' (none could) or false.
export function boxFromPhotos(photos, quiet) {
  const kind = puzzle;
  return whileWaiting(async (say) => {
    await queue;
    await view.dragDone;
    const at = cube, stood = keepOf(cube).key;
    for (let i = 0; i < photos.length; i++) {
      const p = photos[i];
      if (p.box && p.boxOf === kind) continue;
      say(t('Renkler okunuyor {i}/{n}', { i: i + 1, n: photos.length }));
      const { data, width, height } = await pixels(p.blob);
      p.box = await ask({ step: 'boxRead', kind, image: { data, width, height } });
      p.boxOf = kind;
    }
    const lost = photos.map((_p, i) => i).filter((i) => !photos[i].box.ok), good = photos.filter((p) => p.box.ok);
    if (!good.length) {
      if (!quiet) note(unreadText(photos, lost, kind));
      return 'unread';
    }
    say(t('Parçalar yerleştiriliyor'));
    const join = (list) => ask({ step: 'boxJoin', kind, photos: list.map((p) => p.box) });
    const old = before(kind).filter((p) => !good.some((q) => q.blob === p.blob)), more = [];
    let used = good, r = await join(good);
    // Photos added to a box still partly a guess are of the same one when all of them fit together as
    // well as the new ones do alone.
    if (old.length && !(r.ok && r.sure)) {
      const both = await join([...old, ...good]);
      if (both.ok && both.wrong <= (r.ok ? r.wrong : 0) + (cube.few.wrong || 0) && (both.fits || !r.ok || !r.fits || !cube.few.fits)) {
        r = both;
        used = [...old, ...good];
        more.push(t('Yeni fotoğraf, ekrandaki bulmacanın fotoğraflarına eklendi.'));
      } else if (r.ok) more.push(t('Yeni fotoğraf ekrandaki bulmacaya uymuyor; bulmaca yalnızca yeni fotoğraftan kuruldu.'));
    }
    const missing = lost.length ? unreadText(photos, lost, kind) : '';
    if (!r.ok) {
      if (!quiet) note([r.problem === 'time' ? t('Fotoğraflara uyan bir dizilim zamanında bulunamadı.')
        : t('Renkler okundu ama parçalar gerçek bir bulmacaya uymuyor; birkaç kare yanlış okunmuş olabilir.') + ' ' + t('Fotoğrafları parlama ve gölge olmadan yeniden çek; hepsi aynı bulmacanın aynı hali olmalı.'), missing].filter(Boolean).join('\n'));
      return false;
    }
    if (cube !== at || keepOf(cube).key !== stood) more.push(t('Fotoğraflar okunurken küp değişti; yerine fotoğraflardan kurulan küp geldi.'));
    if (missing) more.push(missing);
    put(kind, r, used);
    tell(r, used, more, kind);
    return lost.length ? 'part' : 'built';
  });
}

function put(kind, r, photos) {
  setPuzzle(kind);
  photoModel(kind).load(cube, r.state);
  cube.few = { box: kind, photos: photos.map((p) => ({ ...p })), chat: chatNow(), wrong: r.wrong, fits: r.fits };
  // A toy with its colours on other faces is drawn as it is; the letters of the model are labels then.
  cube.labels = !!r.paints;
  if (r.paints) showColors(Object.fromEntries(Object.entries(r.paints).map(([letter, paint]) => [letter, COLOR_HEX[paint]])));
  clearMarks(cube);
  markPieces(cube, r.marks);
  view.recolor();
  showPalette();
  view.sync();
  drawNet();
  view.resetCamera();
}

function tell(r, photos, more, kind) {
  const { total, seen, guessed: k, doubted: d } = r, follows = total - seen - k;
  const lines = [r.sure && !d ? t('Bulmaca fotoğraflardan ölçülerek kuruldu ✔')
    : k ? t('Bu bir tahmin ⚠: {seen}/{total} kare fotoğrafta görünüyor, {k} kare tahmin edildi.', { seen, total, k })
      : t('Bulmaca kuruldu, ama sonuç kesin değil ⚠: {total} kareden {d} tanesi kuşkulu.', { total, d }), ...more];
  if (follows > 0) lines.push(t('Fotoğraflarda görünmeyen {n} karenin rengi, görünen parçalardan çıkarıldı.', { n: follows }));
  if (k) lines.push(t('Uyanlar içinden bitmeye en yakın olanı seçildi; eldeki küp başka biri olabilir.'));
  if (k && d) lines.push(t('{d} kare de kuşkulu okundu; önce onlara bak.', { d }));
  const flips = r.fits ? null : flipsNow();
  if (flips) lines.push(t('{n} orta kenar ters görünüyor. «Çöz» önce dar yüzleri çeyrek (90°) döndürerek onları düzeltir, sonra kalanı çözer. Kenarlar elindekinde ters değilse kareler yanlış okunmuştur: düzelt.', { n: flips.count }));
  else if (!r.fits) lines.push(t('Kareler fotoğraflarda görüldüğü gibi duruyor, ama uygulamadaki {name} dönüşleriyle bu hale gelinmiyor: ! işaretli kareler ya yanlış okundu ya da o parçalar gerçekten ters duruyor. Dar yüzleri çeyrek de dönebilen ya da sökülüp takılmış bir bulmacada bu olabilir; uygulama bu hali çözemez.', { name: nameOf(kind) }));
  if (r.loose) lines.push(t('Fotoğrafların bulmacada birbirine göre nasıl durduğu da bir tahmin.'));
  if (r.odd) lines.push(t('Renklerin yüzlere dizilişi alışılmış küplerdekinden farklı; bir kare yanlış okunmuş olabilir.'));
  const sure = r.sure && !d;
  if (!sure) {
    if (r.fits) lines.push(t('Çözüm ekrandaki küpü çözer; tahmin yanlışsa ya da bir kare yanlış okunduysa eldeki küpü çözmez.'));
    if (k || d) lines.push(t('Küpte ? tahmin, ! kuşkulu kare demek. Eldeki küple karşılaştır: alttan karenin gerçek rengini seçip kareye tıkla; işaret kalkar.'));
  }
  const corner = photos.some((p) => p.box.corner);
  if (k) lines.push(corner ? t('Karşı köşenin fotoğrafı eklenirse bütün kareler görünür ve tahmine gerek kalmaz; kuşkulu okunan kareler kalırsa onlara bakmak yeter.')
    : t('Karşılıklı iki köşenin birer fotoğrafı bütün küpü gösterir; o zaman tahmine gerek kalmaz.'));
  lines.push(t('3D modeli kendi bulmacanla karşılaştır.') + ' ' + holdText() + '.' + (r.fits ? ' ' + goOn(sure ? 'ready' : 'same') : ''));
  const said = note(lines.join('\n'));
  if (k && corner) buttonOn(said, t('Karşı köşenin fotoğrafını ekle'), () => { if (!busy) $('files').click(); });
}
