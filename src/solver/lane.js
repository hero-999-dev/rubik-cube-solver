// One solver process (Electron) or worker (browser), asked one thing after another. A solve nobody
// waits for any more would hold up what is asked next, so abandon() lets go of it: its caller is
// answered at once, and if it still holds up something else after GRACE the worker is stopped and a
// fresh one takes over what is still wanted. A worker's tables go with it, and those of a big puzzle
// take up to a minute to make: so the worker is left to go on while nothing waits, or when the next
// thing wanted is a solve of the same puzzle, which needs the very tables being made.
export const GRACE = 400; // ms

// open(answer, gone): starts a worker and returns { post(message), close() }; it calls answer(id, result)
// for each message done, and gone(error) when the worker ends or breaks by itself.
export function makeLane(open, grace = GRACE) {
  let worker = null, count = 1, timer = null;
  const asked = new Map(); // id → { cmd, payload, done }, oldest first; done is null once let go of
  const start = () => {
    const mine = worker = open((id, result) => {
      if (worker !== mine) return;
      const one = asked.get(id);
      asked.delete(id);
      if (one && one.done) one.done(result);
      watch(true);
    }, (error) => {
      if (worker !== mine) return;
      worker = null;
      watch(true);
      const all = [...asked.values()];
      asked.clear();
      for (const { done } of all) if (done) done({ ok: false, error });
    });
  };
  const puzzleOf = ({ payload }) => (payload ? payload.twisty || payload.n : null);
  // The clock runs while the thing being worked on, the oldest asked, is one let go of that holds up another.
  const watch = (anew) => {
    if (anew) { clearTimeout(timer); timer = null; }
    const [first] = asked.values();
    if (timer || !worker || !first || first.done) return;
    const next = [...asked.values()].find((one) => one.done);
    if (!next || (next.cmd === 'solve' && puzzleOf(next) === puzzleOf(first))) return;
    timer = setTimeout(() => {
      timer = null;
      const old = worker;
      worker = null;
      old.close();
      for (const [id, one] of asked) if (!one.done) asked.delete(id);
      start();
      for (const [id, { cmd, payload }] of asked) worker.post({ id, cmd, payload });
    }, grace);
  };
  const call = (cmd, payload) => new Promise((done) => {
    if (!worker) start();
    const id = count++;
    asked.set(id, { cmd, payload, done });
    worker.post({ id, cmd, payload });
    watch(false);
  });
  const abandon = () => {
    for (const one of asked.values()) {
      if (one.cmd !== 'solve' || !one.done) continue;
      const { done } = one;
      one.done = null;
      done({ ok: false, error: 'stopped' });
    }
    watch(true);
  };
  return { call, abandon };
}
