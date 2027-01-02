// The puzzle photos look like that could not be read as the one chosen, or not with certainty.
import { whichPuzzle } from '../core/which.js';
import { t } from './i18n.js';
import { $, puzzle, cube, photoFaced } from './state.js';
import { setBusy, addMessage } from './chat.js';
import { pixels } from './photos-mirror.js';
import { otherCube } from './photos-cube.js';

const MOST = 700; // the photos are weighed this big: enough to tell puzzles apart, and quick

// In a worker, so that the page does not stand still; in the page itself where a worker cannot start.
function weigh(images, ask) {
  const here = () => new Promise((resolve, reject) => setTimeout(() => { try { resolve(whichPuzzle(images, ask)); } catch (err) { reject(err); } }, 40));
  return new Promise((resolve, reject) => {
    let worker;
    try {
      worker = new Worker(new URL('./whichworker.js', import.meta.url), { type: 'module' });
    } catch (err) {
      console.error(err);
      resolve(here());
      return;
    }
    worker.addEventListener('message', ({ data }) => {
      worker.terminate();
      if (data.error) reject(new Error(data.error));
      else resolve(data.like);
    });
    worker.addEventListener('error', (e) => {
      e.preventDefault();
      console.error('which worker: ' + (e.message || 'stopped'));
      worker.terminate();
      resolve(here());
    });
    worker.postMessage({ images, ask });
  });
}

// photos: { blob }. Returns what whichPuzzle does: a puzzle, 'mirrors' or null. It is only offered: the user
// picks it or not. sure: only a plain cube that fits at least so well.
export async function suggestPuzzle(photos, sure = 0) {
  const size = cube.kind === 'nxn' ? cube.n : 0, plain = size ? otherCube(photos, size) : null;
  const ask = { chosen: puzzle, size, plain, faced: photoFaced(), sure };
  setBusy(true);
  $('send').disabled = true;
  const wait = addMessage('ai wait', '');
  const label = document.createElement('span');
  label.className = 'dots';
  label.textContent = t('Fotoğraflara bakıyor');
  wait.append(label);
  try {
    const images = [];
    for (const p of photos) { const { data, width, height } = await pixels(p.blob, MOST); images.push({ data, width, height }); }
    return await weigh(images, ask);
  } catch (err) {
    console.error(err);
    return plain === 'mirror' ? 'mirrors' : plain;
  } finally {
    wait.remove();
    setBusy(false);
    $('send').disabled = false;
  }
}
