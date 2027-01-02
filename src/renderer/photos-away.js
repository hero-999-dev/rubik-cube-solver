// Photos read in a worker (core/reading.js), so that the page does not stand still; in the page itself
// where a worker cannot start.
import { reading } from '../core/reading.js';
import { pixels } from './photos-mirror.js';

// Time for the line that says what is being done to be drawn. A window that is not seen draws nothing,
// and its timers are held back for up to a minute each: there the reading goes straight on.
const drawn = () => (document.hidden ? Promise.resolve() : new Promise((resolve) => setTimeout(resolve, 30)));

// One worker for all the jobs of a reading. stop() has to be called when they are done.
export function readerAway() {
  let worker = null, broken = null;
  const stop = () => { if (worker) worker.terminate(); worker = null; };
  try {
    worker = new Worker(new URL('./readworker.js', import.meta.url), { type: 'module' });
    // Listened for from the start: it may fail to load while the first photo is still being opened.
    broken = new Promise((resolve) => {
      worker.onerror = (e) => {
        e.preventDefault();
        console.error('read worker: ' + (e.message || 'stopped'));
        resolve(null);
      };
    });
  } catch (err) {
    console.error(err);
  }
  // photos: { blob }, whose pixels the job is given. opening(i) is told before the i-th of them is opened,
  // and once more when all are open; step: what the job tells of how far it is. give: buffers in `given`
  // that are handed over, not copied.
  async function ask(job, given, { photos = [], opening = () => {}, step = () => {}, give = [] } = {}) {
    const open = async () => {
      const images = [];
      for (const [i, p] of photos.entries()) {
        opening(i);
        const { data, width, height } = await pixels(p.blob);
        images.push({ data, width, height });
      }
      opening(photos.length);
      return images;
    };
    if (worker) {
      const images = await open();
      const answer = new Promise((resolve) => {
        worker.onmessage = ({ data }) => { if (data.step) step(data.step); else resolve(data); };
      });
      worker.postMessage({ job, images, given }, [...images.map((image) => image.data.buffer), ...give]);
      const got = await Promise.race([broken, answer]);
      if (got && got.error) throw new Error(got.error);
      if (got) return got.result;
      stop();
      if (give.length) throw new Error('read worker stopped'); // what was handed over is gone with it
    }
    // The photos are opened again: their pixels were handed over as well.
    const run = reading(job, await open(), given);
    for (;;) {
      await drawn();
      const now = run.next();
      if (now.done) return now.value;
      step(now.value);
    }
  }
  return { ask, stop };
}
