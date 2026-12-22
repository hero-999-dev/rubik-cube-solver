// The browser build's solver: what src/solver/worker.cjs does in the desktop app. cubejs is
// CommonJS, so its two files are run here and put on globalThis.cubejs, where the browser build of
// solve.js looks for it. Messages are taken at once and answered when everything has loaded.
const text = async (file) => {
  const reply = await fetch(new URL(file, import.meta.url));
  if (!reply.ok) throw new Error(file + ': ' + reply.status);
  return reply.text();
};
const ready = (async () => {
  const cube = { exports: {} };
  new Function('module', 'exports', await text('../vendor/cubejs/cube.cjs'))(cube, cube.exports);
  new Function('module', 'exports', 'require', await text('../vendor/cubejs/solve.cjs'))
    .call({ Cube: cube.exports }, { exports: {} }, {}, () => cube.exports);
  globalThis.cubejs = cube.exports;
  const [solver, validate] = await Promise.all([import('../solver/index.js'), import('../core/validate.js')]);
  return { solver, validate };
})();

self.addEventListener('message', async ({ data }) => {
  const { id, cmd, payload } = data;
  try {
    const { solver, validate } = await ready;
    let result;
    if (cmd === 'init') { solver.init(); result = { ok: true }; }
    else if (cmd === 'solve') result = solver.solveAny(payload);
    else if (cmd === 'repair') result = validate.repair(payload.faces, payload.n);
    else if (cmd === 'fit') result = validate.fitFaces(payload.faces, payload.n, payload);
    else if (cmd === 'few') result = (await import('../core/few-ask.js')).fewFrom(payload);
    else if (cmd === 'short') result = (await import('../core/short.js')).shortFrom(payload);
    else result = { ok: false, error: 'unknown command' };
    self.postMessage({ id, result });
  } catch (err) {
    self.postMessage({ id, result: { ok: false, error: String((err && err.message) || err) } });
  }
});
