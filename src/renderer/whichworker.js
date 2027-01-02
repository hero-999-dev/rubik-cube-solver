// Which puzzle photos show, weighed away from the page (core/which.js): it takes up to half a minute.
// Asked { images: [{ data, width, height }], ask }, it answers { like } or { error }.
import { whichPuzzle } from '../core/which.js';

self.addEventListener('message', ({ data }) => {
  try {
    self.postMessage({ like: whichPuzzle(data.images, data.ask) });
  } catch (err) {
    self.postMessage({ error: String(err) });
  }
});
