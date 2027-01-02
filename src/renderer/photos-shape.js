// A cube cut to another solid (Fisher, Axis, Ghost, Mirror 4x4…), a Mirror Pyraminx or a Super Square-1 built
// from photos, one looking straight at each of its turning sides, in any order and turned any way: the app reads the pieces itself.
import { GROUP } from '../core/shape-photo.js';
import { readWhole } from '../core/shape-any.js';
import { countMarks } from '../core/marks.js';
import { markDoubts } from '../core/doubts.js';
import { t } from './i18n.js';
import { view, cube } from './state.js';
import { setPuzzle } from './stage.js';
import { bullets, setBusy, addMessage, note } from './chat.js';
import { pixels, goOn, cap } from './photos-mirror.js';
import { swapText } from './guess.js';

// In a worker, for it takes a while; in the page itself where a worker cannot start.
function readAway(kind, images, step) {
  const here = () => new Promise((resolve) => setTimeout(() => resolve(readWhole(kind, images, step)), 40));
  return new Promise((resolve) => {
    let worker;
    try {
      worker = new Worker(new URL('./shapeworker.js', import.meta.url), { type: 'module' });
    } catch (err) {
      console.error(err);
      resolve(here());
      return;
    }
    worker.addEventListener('message', ({ data }) => {
      if (data.step) { step(data.step); return; }
      worker.terminate();
      resolve(data.result);
    });
    worker.addEventListener('error', (e) => {
      e.preventDefault();
      console.error('shape worker: ' + (e.message || 'stopped'));
      worker.terminate();
      resolve(here());
    });
    worker.postMessage({ kind, images });
  });
}

// photos: { blob }, as many as shotsFor(kind) says. True when the puzzle was built.
export async function shapeFromPhotos(photos, kind) {
  setBusy(true);
  const wait = addMessage('ai wait', ''), label = document.createElement('span');
  label.className = 'dots';
  wait.append(label);
  const show = (step) => { label.textContent = step < photos.length ? t('Fotoğraf yerleştiriliyor {i}/{n}', { i: step + 1, n: photos.length }) : t('Parçalar okunuyor; bir dakika sürebilir'); };
  try {
    show(0);
    const images = [];
    for (const p of photos) { const { data, width, height } = await pixels(p.blob); images.push({ data, width, height }); }
    const r = await readAway(kind, images, show);
    if (r.error) throw new Error(r.error);
    if (!r.ok) {
      note(r.why === 'missing' ? cap(t('{photos}: bulmacanın yüzü bulunamadı. Yüzü tam karşıdan, düz bir zeminde yeniden çek.', { photos: t('{n}. fotoğraf', { n: r.photo + 1 }) }))
        : r.why === 'close' ? t('İki ayrı dizilim bu altı fotoğrafta aynı görünüyor. Bir katmanı bir adım çevirip altı yüzü yeniden çek.')
          : bullets([t('Fotoğraflar birbirini tutmuyor: hepsi aynı bulmacanın aynı hali olmalı, hiçbir taraf iki kez çekilmemeli.'),
            t('Köşeden değil, dönen her katmana tam karşıdan bak.'), t('Parlama ve gölge olmasın.')]));
      return false;
    }
    setPuzzle(kind);
    if (r.state) cube.setState(r.state);
    else cube.cubies.forEach((c, i) => { c.m = GROUP[r.turns[i]].slice(); });
    if (r.doubts) markDoubts(cube, r.doubts);
    view.setCube(cube);
    view.resetCamera();
    const { doubt } = countMarks(cube);
    note(bullets([t(photos.length === 6 ? 'Bulmaca altı fotoğraftan kuruldu ✔' : 'Bulmaca dört fotoğraftan kuruldu ✔'),
      ...(doubt ? [t('Tahmini ⚠: {d} karede başka bir parça olabilir; ! ile işaretlendiler.', { d: doubt }), swapText()]
        : r.guess ? [t('Tahmini ⚠: birbirine çok benzeyen parçalar karışmış olabilir; ekrandakini bulmacanla karşılaştır.')] : []),
      t('Küpü ekrandaki gibi tut'), goOn('same')]));
    return true;
  } catch (err) {
    note(t('Fotoğraflar ölçülemedi: {error}', { error: err.message || err }));
    return false;
  } finally {
    wait.remove();
    setBusy(false);
  }
}
