// The guided solve (core/lessons: guide.js, guidebig.js) away from the page: a big cube takes seconds.
// Asked { id, name, state: each cubie's m }, it answers { id, result: guided(name, puzzle) }.
import { guided, puzzleOf } from '../core/lessons/index.js';

self.addEventListener('message', ({ data }) => {
  let result;
  try {
    const puzzle = puzzleOf(data.name);
    puzzle.cubies.forEach((q, i) => { q.m = data.state[i]; });
    result = guided(data.name, puzzle);
  } catch (err) {
    result = { ok: false, error: String(err) };
  }
  self.postMessage({ id: data.id, result });
});
