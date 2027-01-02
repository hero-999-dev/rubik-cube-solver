// Photos read away from the page (core/reading.js).
// Asked { job, images: [{ data, width, height }], given }, it answers { step } as far as the job tells how
// far it is, and then { result } or { error }. It goes on to the next job until it is stopped.
import { reading } from '../core/reading.js';

self.addEventListener('message', ({ data }) => {
  try {
    const run = reading(data.job, data.images, data.given);
    let step = run.next();
    for (; !step.done; step = run.next()) self.postMessage({ step: step.value });
    // The photo made smaller, kept with what was read from it, is large: it is handed over, not copied.
    const seen = step.value && step.value.seen;
    self.postMessage({ result: step.value }, seen ? [seen.rgb.buffer] : []);
  } catch (err) {
    self.postMessage({ error: String((err && err.message) || err) });
  }
});
