// The browser build's stand-in for src/preload.cjs: no AI tools (the page always works offline,
// by code), the settings the app keeps itself (language, theme) live in localStorage already, and
// the solver runs in a module worker the way src/solver/worker.cjs runs in the desktop app.
(() => {
  // Two workers of the same file: one for the solvers, one for the short search, so neither waits.
  const maker = import(new URL('../solver/lane.js', document.baseURI));
  const lane = async () => (await maker).makeLane((answer, gone) => {
    const worker = new Worker(new URL('worker.js', document.baseURI), { type: 'module' });
    worker.addEventListener('message', ({ data }) => answer(data.id, data.result));
    worker.addEventListener('error', (e) => { worker.terminate(); gone(e.message || 'solver stopped'); });
    return { post: (message) => worker.postMessage(message), close: () => worker.terminate() };
  });
  const main = lane();
  const call = async (cmd, payload) => (await main).call(cmd, payload);
  let shortLane = null;
  const short = async (payload) => (await (shortLane || (shortLane = lane()))).call('short', payload);
  const settings = async () => ({ cli: '', model: '', effort: '', choices: {}, clis: [], web: true });

  // The update notice of the page (renderer/update.js), told also what came before it listened.
  let news = null, hear = null;
  const tell = (state) => { news = state; if (hear) hear(state); };

  document.documentElement.classList.add('web');
  // Every file kept on the device, so the app installed on a phone opens with no network.
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    // A newer build takes the page over once its files are kept, while the files on the screen are
    // still the ones before: a page nobody touched is loaded once more, and in one that was touched
    // (what was begun in it would be lost) the update notice offers it.
    let kept = !!navigator.serviceWorker.controller, again = false, touched = false;
    for (const what of ['pointerdown', 'keydown', 'drop', 'paste']) addEventListener(what, () => { touched = true; }, { capture: true, passive: true });
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!kept) { kept = true; return; } // the first build kept is the one on the screen
      if (again) return;
      if (touched) { tell({ phase: 'ready' }); return; }
      again = true;
      location.reload();
    });
    navigator.serviceWorker.register(new URL('../sw.js', document.baseURI), { scope: new URL('../', document.baseURI).pathname, updateViaCache: 'none' }).then((reg) => {
      // The browser looks for a newer build only when a page is loaded, and a phone keeps an installed
      // app open in the background for days: so it is also looked for each time the app comes back to
      // the screen (at most once a minute) and every hour it stays there.
      let last = Date.now();
      const look = (wait) => {
        if (document.visibilityState !== 'visible' || Date.now() - last < wait) return;
        last = Date.now();
        reg.update().catch(() => {}); // no network: the next time
      };
      document.addEventListener('visibilitychange', () => look(6e4));
      addEventListener('online', () => look(6e4));
      setInterval(() => look(36e5), 6e5);
    }).catch(() => {});
  }
  window.rcs = {
    chat: async () => ({ error: 'not-found' }),
    cancelChat: async () => {},
    newChat: async () => {},
    solve: (payload) => call('solve', payload),
    stopSolve: async () => (await main).abandon(),
    repair: (payload) => call('repair', payload),
    fit: (payload) => call('fit', payload),
    few: (payload) => call('few', payload),
    short,
    onUpdate: (cb) => { hear = cb; if (news) cb(news); },
    updateGo: async () => location.reload(),
    updateLater: async () => tell(null),
    getSettings: settings,
    setSettings: settings,
    findClis: settings,
    getGuide: async () => (await fetch(new URL('../guide.md', document.baseURI))).text(),
  };
})();
