// The faces of a plain cube read from photos in workers: a few at once, and the page does not stand still.
import { readFace } from '../core/face.js';
import { pixels } from './photos-mirror.js';

const AT_ONCE = 4; // no more photos than this are held open at a time: each may be of many megapixels

// photos: { blob, grid }, or { image, grid } when the pixels are held already. side: the stickers along a side they are read with, else as many as are seen.
// known: the face was found before (grid), only its colours are read. most: see pixels.
// step(k) is told before the k-th photo is begun. Returns { grid, colors } for each, in their order.
export async function readFaces(photos, { side = 0, most, known = false, step = () => {} } = {}) {
  const out = new Array(photos.length);
  // What is handed to a worker is lost to the page: pixels held are copied, for they may be read again.
  const open = async ({ blob, image }) => (image ? { ...image, data: image.data.slice() } : pixels(blob, most));
  let next = 0;
  const line = async () => {
    let worker = null, broken = null;
    try {
      worker = new Worker(new URL('./faceworker.js', import.meta.url), { type: 'module' });
      // Listened for from the start: it may fail to load while the first photo is still being opened.
      broken = new Promise((resolve) => {
        worker.onerror = (e) => {
          e.preventDefault();
          console.error('face worker: ' + (e.message || 'stopped'));
          resolve(null);
        };
      });
    } catch (err) {
      console.error(err);
    }
    try {
      while (next < photos.length) {
        const i = next++, grid = known ? photos[i].grid : null;
        step(i + 1);
        let got = null;
        if (worker) {
          const { data, width, height } = await open(photos[i]);
          got = await ask(worker, broken, { image: { data, width, height }, side, grid }, [data.buffer]);
          if (!got) { worker.terminate(); worker = null; }
        }
        if (!got) { // no worker here: in the page itself, which stands still meanwhile
          await new Promise((resolve) => setTimeout(resolve, 30)); // lets the line show
          got = readFace(await open(photos[i]), side, grid);
        }
        if (got.error) throw new Error(got.error);
        out[i] = got;
      }
    } catch (err) {
      next = photos.length; // the others need not go on
      throw err;
    } finally {
      if (worker) worker.terminate();
    }
  };
  const cores = navigator.hardwareConcurrency || 2;
  const lines = Array.from({ length: Math.min(AT_ONCE, photos.length, Math.max(1, cores - 1)) }, line);
  await Promise.all(lines);
  return out;
}

// What the worker answers; null when it could not start or broke down.
function ask(worker, broken, message, give) {
  const answer = new Promise((resolve) => { worker.onmessage = ({ data }) => resolve(data); });
  worker.postMessage(message, give);
  return Promise.race([broken, answer]);
}
