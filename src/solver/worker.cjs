// Runs in an Electron utility process so the table build and the searches never block the window.
// A second one runs the short search (core/short.js), so it goes on at the same time as the solver.
const ready = import('./index.js');
const repairReady = import('../core/validate.js');
const shortReady = import('../core/short.js');
const fewReady = import('../core/few-ask.js');

process.parentPort.on('message', async ({ data }) => {
  const { id, cmd, payload } = data;
  try {
    const solver = await ready;
    let result;
    if (cmd === 'init') { solver.init(); result = { ok: true }; }
    else if (cmd === 'solve') result = solver.solveAny(payload);
    else if (cmd === 'repair') result = (await repairReady).repair(payload.faces, payload.n);
    else if (cmd === 'fit') result = (await repairReady).fitFaces(payload.faces, payload.n, payload);
    else if (cmd === 'few') result = (await fewReady).fewFrom(payload);
    else if (cmd === 'short') result = (await shortReady).shortFrom(payload);
    else result = { ok: false, error: 'unknown command' };
    process.parentPort.postMessage({ id, result });
  } catch (err) {
    process.parentPort.postMessage({ id, result: { ok: false, error: String((err && err.message) || err) } });
  }
});
