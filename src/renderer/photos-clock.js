// Rubik's Clock built from two photos, one of each side: the app reads the hands itself.
import { findDials, readClock } from '../core/clock-photo.js';
import { t } from './i18n.js';
import { view, cube } from './state.js';
import { setPuzzle } from './stage.js';
import { bullets, setBusy, addMessage, note } from './chat.js';
import { pixels, goOn, cap } from './photos-mirror.js';

export const CLOCK_SHOTS = 2;

// photos: two { blob }, the first the side that comes to the front. True when the clock was built.
export async function clockFromPhotos(photos) {
  setBusy(true);
  const wait = addMessage('ai wait', ''), label = document.createElement('span');
  label.className = 'dots';
  label.textContent = t('Kadranlar okunuyor');
  wait.append(label);
  try {
    const sides = [];
    for (const p of photos) {
      await new Promise((resolve) => setTimeout(resolve, 30)); // lets the line show
      sides.push(findDials(await pixels(p.blob)));
    }
    const lost = sides.flatMap((s, i) => (s.ok ? [] : [t('{n}. fotoğraf', { n: i + 1 })]));
    if (lost.length) {
      note(cap(t('{photos}: kadranların hepsi okunamadı. O yüzü tam karşıdan, yakından ve parlama olmadan yeniden çek.', { photos: lost.join(', ') })));
      return false;
    }
    const r = readClock(sides);
    if (!r.ok) {
      note(t('İki yüz birbirini tutmuyor: biri yan ya da ters çekilmiş, arada saat çevrilmiş veya bir ibre yanlış okunmuş olabilir. İki yüzü de 12 üstte olacak şekilde yeniden çek.'));
      return false;
    }
    setPuzzle('clock');
    cube.setState(r.state);
    view.setCube(cube);
    view.resetCamera();
    note(bullets([t('Saat iki fotoğraftan kuruldu ✔'), t('Saati 1. fotoğraftaki yüz sana bakacak, 12 üstte olacak şekilde tut.'), goOn('same')]));
    return true;
  } catch (err) {
    note(t('Fotoğraflar ölçülemedi: {error}', { error: err.message || err }));
    return false;
  } finally {
    wait.remove();
    setBusy(false);
  }
}
