// The browser build's stand-in for src/preload.cjs: no AI tools (the page always works offline,
// by code), the settings the app keeps itself (language, theme) live in localStorage already, and
// the solver runs in a module worker the way src/solver/worker.cjs runs in the desktop app.
(() => {
  // Two workers of the same file: one for the solvers, one for the short search, so neither waits.
  const lane = () => {
    const worker = new Worker(new URL('worker.js', document.baseURI), { type: 'module' });
    const waiting = new Map();
    let next = 1;
    let broken = '';
    const stop = (error) => {
      broken = error;
      for (const done of waiting.values()) done({ ok: false, error });
      waiting.clear();
    };
    worker.addEventListener('message', ({ data }) => {
      const done = waiting.get(data.id);
      waiting.delete(data.id);
      if (done) done(data.result);
    });
    worker.addEventListener('error', (e) => stop(e.message || 'solver stopped'));
    return (cmd, payload) => new Promise((resolve) => {
      if (broken) return resolve({ ok: false, error: broken });
      const id = next++;
      waiting.set(id, resolve);
      worker.postMessage({ id, cmd, payload });
    });
  };
  const call = lane();
  let shortLane = null;
  const short = (payload) => (shortLane || (shortLane = lane()))('short', payload);
  const settings = async () => ({ cli: '', model: '', effort: '', choices: {}, clis: [], web: true });

  document.documentElement.classList.add('web');
  // Every file kept on the device, so the app installed on a phone opens with no network.
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    // A newer build takes the page over a few seconds after it opened, while the files on the screen
    // are still the ones kept before: the page is then loaded once more, unless it was touched by then
    // (what was begun in it would be lost; the newer build then shows the next time the page opens).
    const kept = !!navigator.serviceWorker.controller;
    let again = false, touched = false;
    for (const what of ['pointerdown', 'keydown', 'drop', 'paste']) addEventListener(what, () => { touched = true; }, { capture: true, passive: true });
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!kept || again || touched) return;
      again = true;
      location.reload();
    });
    navigator.serviceWorker.register(new URL('../sw.js', document.baseURI), { scope: new URL('../', document.baseURI).pathname }).catch(() => {});
  }
  window.rcs = {
    chat: async () => ({ error: 'not-found' }),
    cancelChat: async () => {},
    newChat: async () => {},
    solve: (payload) => call('solve', payload),
    repair: (payload) => call('repair', payload),
    fit: (payload) => call('fit', payload),
    short,
    getSettings: settings,
    setSettings: settings,
    findClis: settings,
    getGuide: async () => (await fetch(new URL('../guide.md', document.baseURI))).text(),
  };
})();
