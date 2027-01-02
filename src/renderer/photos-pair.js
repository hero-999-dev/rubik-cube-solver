// A plain 4x4 or 5x5 (core/corner-pair.js) or a Skewb (core/skewb-pair.js) built from two photos, each of
// one of two opposite corners. Every sticker is seen, so nothing is a guess; one photo is not enough.
import { photoModel } from '../core/layout.js';
import { PAIR_SIZES } from '../core/corner-pair.js';
import { seenColors } from '../core/colors.js';
import { t } from './i18n.js';
import { view, puzzle, cube, queue } from './state.js';
import { setPuzzle, drawNet } from './stage.js';
import { showColors } from './view3d.js';
import { showPalette } from './paint.js';
import { bullets, note } from './chat.js';
import { goOn, pixels, cap } from './photos-mirror.js';
import { whileWaiting, ask, wordsOf, timeText } from './photos-few.js';

// Whether the puzzle chosen is built from photos of two opposite corners.
export const readsPair = () => puzzle === 'skewb' || (cube.kind === 'nxn' && PAIR_SIZES.includes(cube.n));

// photos: two { blob }. quiet: a failure is not told, an AI is asked next.
// Returns 'built', 'unread' (a photo showed no corner) or false (the two do not go together).
export function pairFromPhotos(photos, quiet) {
  const kind = puzzle, skewb = kind === 'skewb', n = skewb ? 0 : cube.n; // what is chosen now, whatever is chosen meanwhile
  return whileWaiting(async (say) => {
    await queue;
    await view.dragDone;
    const read = [];
    for (let i = 0; i < photos.length; i++) {
      say(t('Renkler okunuyor {i}/{n}', { i: i + 1, n: photos.length }));
      const { data, width, height } = await pixels(photos[i].blob);
      read.push(await ask({ step: skewb ? 'skewb' : 'corner', n, image: { data, width, height } }));
    }
    const lost = read.map((_r, i) => i).filter((i) => !read[i].ok);
    if (lost.length) {
      if (!quiet) note(lost.every((i) => read[i].reason === 'time') ? timeText(wordsOf(lost)) : cap(t('{photos}: üç yüzü tam görünen bir köşe bulunamadı. Bulmacayı aydınlık bir yerde, düz bir zeminde köşesinden yeniden çek ya da her yüzden bir fotoğraf ekle.', { photos: wordsOf(lost) })));
      return 'unread';
    }
    say(t('Parçalar yerleştiriliyor'));
    const r = await ask({ step: skewb ? 'skewbs' : 'corners', n, photos: read });
    if (!r.ok) {
      if (!quiet) note(t('İki köşe okundu ama birlikte gerçek bir bulmaca oluşturmuyor. Fotoğraflar karşılıklı iki köşeyi göstermeli ve arada katman çevrilmemeli; bir renk de yanlış okunmuş olabilir. Yeniden çek ya da her yüzden bir fotoğraf ekle.'));
      return false;
    }
    setPuzzle(kind);
    if (skewb) {
      photoModel('skewb').load(cube, r.state);
      view.sync();
    } else {
      const side = n * n, faces = (list) => Array.from({ length: 6 }, (_f, i) => list.slice(i * side, (i + 1) * side));
      cube.setFacelets(r.colors);
      showColors(seenColors(faces(r.rgb), faces(r.colors)));
      view.recolor();
      showPalette();
      drawNet();
    }
    view.resetCamera();
    const sure = skewb ? !r.others.length : r.ways === 1 || r.usual === 1;
    const lines = [t(sure ? 'Bulmaca karşılıklı iki köşenin fotoğraflarından ölçülerek kuruldu ✔'
      : 'Bulmaca kuruldu, ama sonuç kesin değil ⚠: fotoğraflar birden fazla bulmacaya uyuyor.')];
    if (skewb ? r.wrong : r.doubted) lines.push(t('Birkaç karenin rengi parçalara uymadı; bu kareler parçalara göre düzeltildi.'));
    lines.push(t('Küpünle karşılaştır; yanlış kare varsa alttan rengi seç, kareye tıkla.') + ' ' + goOn('ready'));
    note(bullets(lines));
    return 'built';
  });
}
