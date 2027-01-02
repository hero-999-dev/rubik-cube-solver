// A Gear Cube or a Mixup Cube built from six photos, one of each face: the app reads the pieces itself.
import { t } from './i18n.js';
import { view, cube, puzzle } from './state.js';
import { setPuzzle } from './stage.js';
import { bullets, setBusy, addMessage, note } from './chat.js';
import { goOn, cap } from './photos-mirror.js';
import { readerAway } from './photos-away.js';

export { SOLID } from '../core/reading.js';
export const SOLID_SHOTS = 6;

// photos: six { blob }, in any order and turned any way. True when the puzzle was built.
export async function solidFromPhotos(photos, kind = puzzle) {
  setBusy(true);
  const wait = addMessage('ai wait', ''), label = document.createElement('span');
  label.className = 'dots';
  wait.append(label);
  const reader = readerAway();
  try {
    const sides = [];
    for (const [i, p] of photos.entries()) {
      label.textContent = t('Renkler okunuyor {i}/{n}', { i: i + 1, n: photos.length });
      sides.push(await reader.ask('side', { kind }, { photos: [p] }));
    }
    const lost = sides.flatMap((s, i) => (s.ok ? [] : [t('{n}. fotoğraf', { n: i + 1 })]));
    if (lost.length) {
      note(cap(t('{photos}: bulmacanın yüzü bulunamadı. Yüzü tam karşıdan, düz bir zeminde yeniden çek.', { photos: lost.join(', ') })));
      return false;
    }
    const r = await reader.ask('sides', { kind, sides });
    if (!r.ok) {
      note(r.why === 'close' ? t('İki ayrı dizilim bu altı fotoğrafta aynı görünüyor. Bir katmanı bir adım çevirip altı yüzü yeniden çek.')
        : bullets([t('Altı yüz birbirini tutmuyor: bir yüz iki kez çekilmiş ya da bir renk yanlış okunmuş olabilir.'), t('Fotoğrafları parlama ve gölge olmadan yeniden çek; hepsi aynı bulmacanın aynı hali olmalı.')]));
      return false;
    }
    setPuzzle(kind);
    cube.setState(r.state);
    view.setCube(cube);
    view.resetCamera();
    note(bullets([t('Bulmaca altı fotoğraftan kuruldu ✔'), t('Küpü ekrandaki gibi tut'), goOn('same')]));
    return true;
  } catch (err) {
    note(t('Fotoğraflar ölçülemedi: {error}', { error: err.message || err }));
    return false;
  } finally {
    reader.stop();
    wait.remove();
    setBusy(false);
  }
}
