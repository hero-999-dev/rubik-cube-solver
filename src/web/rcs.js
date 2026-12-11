// The browser build's stand-in for src/preload.cjs: no AI tools (the page always works offline,
// by code), the settings the app keeps itself (language, theme) live in localStorage already, and
// the solver runs in a module worker the way src/solver/worker.cjs runs in the desktop app.
(() => {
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
  const call = (cmd, payload) => new Promise((resolve) => {
    if (broken) return resolve({ ok: false, error: broken });
    const id = next++;
    waiting.set(id, resolve);
    worker.postMessage({ id, cmd, payload });
  });
  const settings = async () => ({ cli: '', model: '', effort: '', choices: {}, clis: [], web: true });

  document.documentElement.classList.add('web');
  // Every file kept on the device, so the app installed on a phone opens with no network.
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register(new URL('../sw.js', document.baseURI), { scope: new URL('../', document.baseURI).pathname }).catch(() => {});
  }
  window.rcs = {
    chat: async () => ({ error: 'not-found' }),
    cancelChat: async () => {},
    newChat: async () => {},
    solve: (payload) => call('solve', payload),
    repair: (payload) => call('repair', payload),
    fit: (payload) => call('fit', payload),
    getSettings: settings,
    setSettings: settings,
    findClis: settings,
    getGuide: async () => (await fetch(new URL('../guide.md', document.baseURI))).text(),
  };
})();
