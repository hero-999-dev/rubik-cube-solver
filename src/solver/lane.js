// One solver process (Electron) or worker (browser), asked one thing after another. A solve nobody
// waits for any more would hold up what is asked next, so abandon() lets go of it: its caller is
// answered at once, and if it still holds up something else after GRACE a fresh worker takes over what
// is still wanted. The tables of a big puzzle take up to a minute to make, so the worker let go of is
// not stopped but set aside: it ends what it does, and later solves of a puzzle it has tables for go
// to it. Only one is kept so, the last (with its tables it takes some 100 MB), unless the one set aside
// before is wanted again just then. No worker is set aside while nothing waits, or when the next thing
// wanted is a solve of the same puzzle, which needs the very tables being made.
export const GRACE = 400; // ms

// open(answer, gone): starts a worker and returns { post(message), close() }; it calls answer(id, result)
// for each message done, and gone(error) when the worker ends or breaks by itself.
export function makeLane(open, grace = GRACE) {
  let main = null, aside = null, count = 1, timer = null;
  const puzzleOf = ({ payload }) => (payload ? payload.twisty || payload.n : null);
  // A worker as kept here: { asked: id → { cmd, payload, done }, oldest first, done null once let go of;
  // at: the id it works on, or 0; made: the puzzles it has tables for, or is
  // making them: those solved there, and the 3x3 where 'init' was asked }.
  const start = () => {
    const mine = { asked: new Map(), at: 0, made: new Set() };
    mine.worker = open((id, result) => {
      if (mine !== main && mine !== aside) return;
      const one = mine.asked.get(id);
      mine.asked.delete(id);
      if (mine.at === id) mine.at = 0;
      if (one && one.done) one.done(result);
      next(mine);
      if (mine === main) watch(true);
    }, (error) => {
      if (mine !== main && mine !== aside) return;
      if (mine === main) { main = null; watch(true); } else aside = null;
      for (const { done } of mine.asked.values()) if (done) done({ ok: false, error });
    });
    return mine;
  };
  // What waits is told to the worker one at a time, so that none of it is left to one set aside.
  const next = (seat) => {
    if (seat.at || !seat.asked.size) return;
    const [[id, { cmd, payload }]] = seat.asked;
    seat.at = id;
    if (cmd === 'solve') seat.made.add(puzzleOf({ payload }));
    if (cmd === 'init') seat.made.add(3);
    seat.worker.post({ id, cmd, payload });
  };
  const wanted = (seat) => [...seat.asked.values()].some((one) => one.done);
  // The clock runs while the thing being worked on, the oldest asked, is one let go of that holds up another.
  const watch = (anew) => {
    if (anew) { clearTimeout(timer); timer = null; }
    const [first] = main ? main.asked.values() : [];
    if (timer || !first || first.done) return;
    const after = [...main.asked.values()].find((one) => one.done);
    if (!after || (after.cmd === 'solve' && puzzleOf(after) === puzzleOf(first))) return;
    timer = setTimeout(() => {
      timer = null;
      const old = main, left = [...old.asked].filter(([, one]) => one.done);
      for (const id of [...old.asked.keys()]) if (id !== old.at) old.asked.delete(id);
      const spare = aside && wanted(aside) ? old : aside;
      if (spare !== old) aside = old;
      main = start();
      if (spare) spare.worker.close();
      for (const [id, one] of left) main.asked.set(id, one);
      next(main);
    }, grace);
  };
  // The worker for a thing asked: the one set aside for a solve of the puzzle it works on, or of one
  // it has tables for when it is free and the one in use has none.
  const seatFor = (one) => {
    if (aside && one.cmd === 'solve') {
      const [first] = aside.asked.values(), puzzle = puzzleOf(one);
      if (first ? puzzleOf(first) === puzzle : aside.made.has(puzzle) && !(main && main.made.has(puzzle))) return aside;
    }
    return main ||= start();
  };
  const call = (cmd, payload) => new Promise((done) => {
    const one = { cmd, payload, done }, seat = seatFor(one);
    seat.asked.set(count++, one);
    next(seat);
    watch(false);
  });
  const abandon = () => {
    for (const seat of [main, aside]) for (const one of seat ? seat.asked.values() : []) {
      if (one.cmd !== 'solve' || !one.done) continue;
      const { done } = one;
      one.done = null;
      done({ ok: false, error: 'stopped' });
    }
    // A solve let go of before it was begun is not begun.
    for (const seat of [main, aside]) if (seat) for (const [id, one] of [...seat.asked]) if (!one.done && id !== seat.at) seat.asked.delete(id);
    watch(true);
  };
  return { call, abandon };
}
