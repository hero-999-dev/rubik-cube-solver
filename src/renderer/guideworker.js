// The guided solve (core/lessons: guide.js, guidebig.js) away from the page: a big cube takes seconds.
// Asked { id, name, state: lessons/loaded.js }, it answers { id, result: guided(name, puzzle) }.
import { guided } from '../core/lessons/index.js';
import { puzzleIn } from '../core/lessons/loaded.js';

self.addEventListener('message', ({ data }) => {
  let result;
  try {
    result = guided(data.name, puzzleIn(data.name, data.state));
  } catch (err) {
    result = { ok: false, error: String(err) };
  }
  self.postMessage({ id: data.id, result });
});
