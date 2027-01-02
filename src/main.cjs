const { app, BrowserWindow, ipcMain, utilityProcess, shell, net } = require('electron');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const ai = require('./ai.cjs');
const clis = require('./clis.cjs');
const update = require('./update.cjs');
const forget = require('./forget.cjs');

const APP_ID = 'dev.hero999.rubikcubesolver';
// --selftest=<folder>: run the built-in check, write result.json and screenshots there, quit.
// --selftest-chat adds one real message through the CLI.
// --selftest-photos=<folder> drops the pictures of that folder into the chat, the mirror cube open.
const selftestArg = process.argv.find((a) => a.startsWith('--selftest='));
const selftestDir = selftestArg ? path.resolve(selftestArg.slice('--selftest='.length)) : null;
// --selftest-update=<folder>: wait for the update notice, press «Güncelle» and log each step there (the
// next start, with no newer release offered, logs the leftover it cleared and quits). With RCS_UPDATE_URL
// naming a test server, this is the end-to-end check of the self-update.
const updateTestArg = process.argv.find((a) => a.startsWith('--selftest-update='));
const updateTestDir = updateTestArg ? path.resolve(updateTestArg.slice('--selftest-update='.length)) : null;
if (updateTestDir) app.setPath('userData', path.join(updateTestDir, 'userdata'));
if (selftestDir) {
  app.setPath('userData', path.join(selftestDir, 'userdata'));
  // The check may run behind other windows; a covered window must go on drawing or it never ends.
  app.commandLine.appendSwitch('disable-features', 'CalculateNativeWinOcclusion');
  app.commandLine.appendSwitch('disable-renderer-backgrounding');
  app.commandLine.appendSwitch('disable-backgrounding-occluded-windows');
}
// A computer whose graphics Chromium will not use (a virtual machine, a blocked Linux driver) still
// gets the 3D cube, drawn in software. The page is the app's own, never a web site.
app.commandLine.appendSwitch('enable-unsafe-swiftshader');

const ICON = path.join(__dirname, 'icon.png');
let win = null;
let loadedMs = null; // process start → page loaded
const settingsFile = () => path.join(app.getPath('userData'), 'settings.json');
// Every running copy of the app gets its own chat folder (see forget.cjs sweep), so two copies open at once
// never clear each other's conversation.
const chatRoot = () => path.join(app.getPath('userData'), 'chats');
const chatName = `${process.pid}-${require('node:crypto').randomBytes(3).toString('hex')}`;
const chatDir = () => path.join(chatRoot(), chatName);

// ---- the AI tools ----
// The app looks for them itself (clis.cjs). What it found is kept for a day, so only the first start
// of a day, and the "search again" button, run every tool for its version and its models.
const FOUND_VERSION = 2, DAY = 24 * 3600 * 1000;
const foundFile = () => path.join(app.getPath('userData'), 'clis.json');
let found = null; // [{ id, name, file, launch, version, models, efforts, photos }]
let searching = null;
function loadFound() {
  try {
    const kept = JSON.parse(fs.readFileSync(foundFile(), 'utf8'));
    if (kept.v === FOUND_VERSION && Date.now() - kept.at < DAY && kept.clis.length
      && kept.clis.every((c) => clis.byId(c.id) && fs.existsSync(c.launch.file))) return kept.clis;
  } catch { /* none kept */ }
  return null;
}
function search() {
  searching ||= clis.find().then((list) => {
    found = list;
    searching = null;
    try {
      fs.mkdirSync(path.dirname(foundFile()), { recursive: true });
      fs.writeFileSync(foundFile(), JSON.stringify({ v: FOUND_VERSION, at: Date.now(), clis: list }, null, 1));
    } catch { /* looked for again next time */ }
    return list;
  });
  return searching;
}
const tools = async () => { await clis.widen(); return found || (found = loadFound()) || search(); };

const { choose, pick } = clis;
function readSettings(list) {
  let saved = {};
  try { saved = JSON.parse(fs.readFileSync(settingsFile(), 'utf8')); } catch { /* first run */ }
  const choices = { ...saved.choices };
  // An older copy knew Claude Code only and kept its model beside the path.
  if (saved.model && !choices.claude) choices.claude = { model: saved.model, effort: saved.effort };
  // 'none': the user chose to work with no AI though tools were found. unchosen: nothing was chosen yet.
  const tool = pick(saved, list);
  for (const c of list) choices[c.id] = choose(c, choices[c.id]);
  return {
    cli: tool ? tool.id : '', ...(tool ? choices[tool.id] : { model: '', effort: '' }), choices, unchosen: !saved.cli && !saved.model,
    clis: list.map(({ launch, ...shown }) => shown),
  };
}
function writeSettings(next, list) {
  const now = readSettings(list);
  const tool = list.find((c) => c.id === next.cli);
  if (tool || next.cli === 'none') {
    const choices = tool ? { ...now.choices, [tool.id]: choose(tool, next) } : now.choices;
    fs.mkdirSync(path.dirname(settingsFile()), { recursive: true });
    fs.writeFileSync(settingsFile(), JSON.stringify({ cli: next.cli, choices }, null, 2));
  }
  return readSettings(list);
}

// ---- solver processes ----
// Two of the same: 'main' for the solvers, 'short' for the short search, so neither waits. A lane may keep one
// more process beside its own, for the tables made in it (solver/lane.js).
const lanes = {};
const laneMaker = import('./solver/lane.js');
async function laneOf(name) {
  const { makeLane } = await laneMaker;
  return lanes[name] || (lanes[name] = makeLane((answer, gone) => {
    const proc = utilityProcess.fork(path.join(__dirname, 'solver', 'worker.cjs'));
    proc.on('message', ({ id, result }) => answer(id, result));
    proc.on('exit', () => gone('solver stopped'));
    return { post: (message) => proc.postMessage(message), close: () => proc.kill() };
  }));
}
const solverCall = async (cmd, payload, lane = 'main') => (await laneOf(lane)).call(cmd, payload);

// ---- chat ----
// The app keeps no chat history: what a conversation leaves on disk (its photos, the last message, and
// what the AI tool writes for its sessions in the chat folder) is cleared by forget.cjs at «Yeni», when
// the tool or model changes, when the app quits, and at start (for a run that ended in a crash).
let session = { cli: '', model: '', id: null }; // a conversation belongs to the tool and the model it was begun with
let running = null;
let asking = false;
let used = {}; // { tool id: [session ids] } of this conversation, also in the chat folder for a crash
let generation = 0; // goes up whenever the conversation is cleared: a turn still under way is then dropped
function forgetChat(why) {
  stopChat();
  generation++;
  session = { ...session, id: null };
  const ids = { ...forget.readIds(chatDir()) };
  for (const [tool, list] of Object.entries(used)) ids[tool] = [...new Set([...(ids[tool] || []), ...list])];
  used = {};
  let done = {};
  const t0 = Date.now();
  try { done = forget.forget({ cwd: chatDir(), ids }); } catch (err) { done = { error: String(err.message || err) }; }
  if (why === 'start') {
    // Folders of copies that ended without clearing (a crash), and the one shared folder older versions used.
    try { done.orphans = forget.sweep(chatRoot(), chatDir()); } catch (err) { done.orphans = { error: String(err.message || err) }; }
    try { done.old = forget.forget({ cwd: path.join(app.getPath('userData'), 'chat') }); } catch { /* left for the next start */ }
  }
  if (why !== 'quit') forget.claim(chatDir());
  if (selftestDir || updateTestDir) {
    const dir = selftestDir || updateTestDir;
    fs.mkdirSync(dir, { recursive: true });
    fs.appendFileSync(path.join(dir, 'forget.jsonl'), JSON.stringify({ at: Date.now(), ms: Date.now() - t0, why, chatDir: chatDir(), ids, done }) + '\n');
  }
  return done;
}

ipcMain.handle('chat', async (_e, { text, images, state, marks }) => {
  if (asking) return { error: 'busy' };
  asking = true;
  try {
    return await chat({ text, images, state, marks });
  } finally {
    asking = false;
    running = null;
  }
});
async function chat({ text, images, state, marks }) {
  const list = await tools();
  const settings = readSettings(list);
  const tool = list.find((c) => c.id === settings.cli);
  if (!tool) return { error: 'not-found' };
  const model = tool.models.find((m) => m.id === settings.model);
  if (images && images.length && model && model.vision === false) return { error: 'no-vision' };
  // Another tool or model begins another conversation: the one before is cleared.
  if (session.cli !== tool.id || session.model !== settings.model) {
    if (session.id || Object.keys(used).length) forgetChat('tool-changed');
    session = { cli: tool.id, model: settings.model, id: null };
  }
  const turnOf = generation;
  const photoDir = path.join(chatDir(), 'photos');
  fs.mkdirSync(photoDir, { recursive: true });
  const stamp = Date.now();
  const photos = (images || []).map((img, i) => {
    const file = path.join(photoDir, stamp + '-' + (i + 1) + '.jpg');
    fs.writeFileSync(file, Buffer.from(img.data));
    return file;
  });
  try {
    const reply = await ai.ask({
      cli: clis.byId(tool.id),
      launch: tool.launch,
      model: settings.model,
      effort: settings.effort,
      cwd: chatDir(),
      sessionId: session.id,
      text, photos, state, marks,
      onChild: (child) => { running = child; },
    });
    if (turnOf !== generation) return { error: 'stopped' }; // cleared while it ran
    session.id = reply.sessionId;
    if (session.id) {
      used[tool.id] = [...new Set([...(used[tool.id] || []), session.id])];
      forget.writeIds(chatDir(), used);
    }
    return ai.parseReply(reply.text);
  } catch (err) {
    // The tool has gone from where it was found: look again before the next message.
    if (err.message === 'not-found') {
      found = null;
      fs.rmSync(foundFile(), { force: true });
    }
    return { error: err.message, tool: tool.name };
  } finally {
    // The photos and the message were for this turn only: the tool has read them, and its session
    // keeps what it needs for the next turn until the conversation is cleared.
    for (const file of [...photos, path.join(chatDir(), 'message.txt')]) fs.rmSync(file, { force: true });
  }
}
ipcMain.handle('chat-cancel', () => { if (running) running.kill(); });
// A turn under way is stopped (before an update restarts the app, or the app closes).
function stopChat() {
  if (running) try { running.kill(); } catch { /* gone */ }
}
ipcMain.handle('chat-new', () => { forgetChat('new'); });
ipcMain.handle('solve', (_e, payload) => solverCall('solve', payload));
ipcMain.handle('solve-stop', async () => { (await laneOf('main')).abandon(); });
ipcMain.handle('repair', (_e, payload) => solverCall('repair', payload));
ipcMain.handle('fit', (_e, payload) => solverCall('fit', payload));
ipcMain.handle('few', (_e, payload) => solverCall('few', payload));
ipcMain.handle('short', (_e, payload) => solverCall('short', payload, 'short'));
ipcMain.handle('settings-get', async () => readSettings(await tools()));
ipcMain.handle('settings-set', async (_e, next) => writeSettings(next, await tools()));
ipcMain.handle('clis-find', async () => { found = null; return readSettings(await search()); });
ipcMain.handle('guide-get', () => ai.GUIDE);

// ---- updates ----
// On start and every few hours: is there a newer release on GitHub? The notice is the renderer's;
// «Sonra» hides a version until the next start. RCS_UPDATE_URL points the check at a test server.
const UPDATE_URL = process.env.RCS_UPDATE_URL || update.LATEST;
const UPDATE_EVERY = 6 * 3600 * 1000;
const updateKind = update.kindOf();
const updateMemo = {}; // the ETag and the rate limit, between checks
const laterFor = new Set(); // versions put off with «Sonra» in this run
let offer = null; // { version, page, asset, how: 'replace' | 'page' }
let updateState = null; // what the notice shows: null (none), or { phase, version, how, … }
let updating = false;
const updateLog = (step, more) => {
  if (!updateTestDir) return;
  fs.mkdirSync(updateTestDir, { recursive: true });
  fs.appendFileSync(path.join(updateTestDir, 'update-log.jsonl'), JSON.stringify({ at: Date.now(), pid: process.pid, step, ...more }) + '\n');
};
function showUpdate(state) {
  updateState = state;
  if (win && !win.isDestroyed()) win.webContents.send('update', state);
}
async function checkUpdate() {
  // A self-test does not ask GitHub; the update test asks its own server.
  if (selftestDir && !process.env.RCS_UPDATE_URL) return null;
  if (updating) return offer;
  const found = await update.latest({ fetch: (url, init) => net.fetch(url, init), url: UPDATE_URL, memo: updateMemo });
  updateLog('checked', { found: found && found.version, current: app.getVersion() });
  if (!found || !update.isNewer(found.version, app.getVersion()) || laterFor.has(found.version)) return null;
  const asset = update.pickAsset(found.release, updateKind);
  offer = { version: found.version, page: found.page, asset, how: asset ? 'replace' : 'page' };
  if (!updateState || updateState.version !== offer.version) showUpdate({ phase: 'offer', version: offer.version, how: offer.how });
  return offer;
}
async function runUpdate() {
  if (!offer || updating) return { ok: false };
  if (offer.how === 'page') {
    shell.openExternal(offer.page);
    laterFor.add(offer.version);
    showUpdate(null);
    return { ok: true, opened: offer.page };
  }
  updating = true;
  const { version, asset, how } = offer;
  const file = update.selfFile(updateKind);
  let shown = 0;
  try {
    updateLog('download', { file, asset: asset.name, size: asset.size });
    const part = await update.download({
      fetch: (url, init) => net.fetch(url, init), asset, file, kind: updateKind,
      onProgress: (got, total) => {
        const now = Date.now();
        if (got === total || now - shown > 150) { shown = now; showUpdate({ phase: 'download', version, how, got, total }); }
      },
    });
    showUpdate({ phase: 'restart', version, how });
    updateLog('verified', { part });
    stopChat();
    await update.replace({ file, part, spawn });
    updateLog('started', { file });
    setTimeout(() => app.quit(), 200);
    return { ok: true };
  } catch (err) {
    updating = false;
    updateLog('failed', { code: err.code || 'error', detail: err.message });
    showUpdate({ phase: 'error', version, how, code: err.code || 'error', detail: String(err.message || err).slice(0, 300) });
    return { ok: false, code: err.code };
  }
}
ipcMain.handle('update-get', () => updateState);
ipcMain.handle('update-go', () => runUpdate());
ipcMain.handle('update-later', () => {
  if (offer && !updating) { laterFor.add(offer.version); showUpdate(null); }
});
function startUpdates() {
  // What an earlier update left beside the exe or AppImage goes first.
  update.cleanLeftovers(update.selfFile(updateKind)).then((removed) => updateLog('cleaned', { removed }));
  const check = () => checkUpdate().catch(() => null);
  setTimeout(check, updateTestDir ? 500 : 4000);
  setInterval(check, UPDATE_EVERY).unref?.();
}
// The update test: the notice is waited for and pressed as a user would, in the window.
async function updateTest() {
  const until = Date.now() + 60000;
  while (!offer && Date.now() < until) await new Promise((r) => setTimeout(r, 300));
  if (!offer) {
    // No newer release (the start after an update): wait for the leftover to be cleared, then go.
    await update.cleanLeftovers(update.selfFile(updateKind));
    updateLog('done', { leftover: fs.existsSync(update.asideOf(update.selfFile(updateKind) || '')) });
    app.quit();
    return;
  }
  for (const theme of ['dark', 'light']) {
    await win.webContents.executeJavaScript('window.selftestTheme(' + JSON.stringify(theme) + ')');
    await new Promise((r) => setTimeout(r, 500));
    fs.writeFileSync(path.join(updateTestDir, 'notice-' + theme + '.png'), (await win.webContents.capturePage()).toPNG());
  }
  updateLog('pressing', { shown: await win.webContents.executeJavaScript('!document.getElementById("update").hidden') });
  await win.webContents.executeJavaScript('document.getElementById("update-go").click()');
  // runUpdate quits; a failure is logged and the test ends with it.
  setTimeout(() => { if (!updating) { updateLog('done', { failed: true }); app.quit(); } }, 30000);
}

async function selftest() {
  const out = { ok: false, loadedMs };
  try {
    fs.mkdirSync(selftestDir, { recursive: true });
    const shots = [];
    const from = process.argv.find((a) => a.startsWith('--selftest-photos='));
    const dir = from && from.slice('--selftest-photos='.length);
    const photos = dir ? fs.readdirSync(dir).filter((n) => /[.](jpe?g|png|webp)$/i.test(n)).sort().map((name) => ({
      name,
      type: 'image/' + (/png$/i.test(name) ? 'png' : /webp$/i.test(name) ? 'webp' : 'jpeg'),
      data: fs.readFileSync(path.join(dir, name)).toString('base64'),
    })) : null;
    const result = await win.webContents.executeJavaScript(
      'window.selftest(' + JSON.stringify({ chat: process.argv.includes('--selftest-chat'), photos }) + ')');
    // Every window shot is taken again at the smallest size the window allows.
    const layout = {};
    const steps = (result.shots || []).flatMap((s) => s.canvasOnly || s.keep ? [s] : [s, { ...s, name: s.name + '-small', small: true }]);
    const [w0, h0] = win.getContentSize();
    for (const step of steps) {
      if (step.small) win.setContentSize(900, 660); else win.setContentSize(w0, h0);
      await win.webContents.executeJavaScript('window.selftestShot(' + JSON.stringify(step) + ')');
      const image = await win.webContents.capturePage(step.canvasOnly ? await canvasRect() : undefined);
      fs.writeFileSync(path.join(selftestDir, step.name + '.png'), image.toPNG());
      shots.push(step.name);
      if (!step.canvasOnly) {
        const found = await win.webContents.executeJavaScript('window.selftestLayout()');
        if (found.length) layout[step.name] = found;
      }
    }
    win.setContentSize(w0, h0);
    Object.assign(out, result, { shots, layout, platform: process.platform });
    // After a real chat turn: what of it is on disk while the app runs (cleared again when it quits).
    if (process.argv.includes('--selftest-chat')) {
      const walk = (dir) => { try { return fs.readdirSync(dir, { recursive: true }).map(String).sort(); } catch { return null; } };
      const claudeDir = path.join(process.env.CLAUDE_CONFIG_DIR || path.join(require('node:os').homedir(), '.claude'), 'projects', forget.claudeName(chatDir()));
      out.chatOnDisk = { chatDir: chatDir(), files: walk(chatDir()), claudeDir, claude: walk(claudeDir), ids: forget.readIds(chatDir()) };
    }
    // Texts shown in a language other than Turkish that the app has no words for, by language.
    out.untranslated = await win.webContents.executeJavaScript('window.selftestMissing()');
    out.ok = out.ok && Object.values(out.untranslated).every((texts) => !texts.length);
  } catch (err) {
    out.error = String((err && err.stack) || err);
  }
  fs.writeFileSync(path.join(selftestDir, 'result.json'), JSON.stringify(out, null, 2));
  app.quit();
}
async function canvasRect() {
  const r = await win.webContents.executeJavaScript(
    '(() => { const b = document.querySelector("#stage").getBoundingClientRect(); return { x: b.x, y: b.y, width: b.width, height: b.height }; })()');
  return { x: Math.round(r.x), y: Math.round(r.y), width: Math.round(r.width), height: Math.round(r.height) };
}

function createWindow() {
  win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 900,
    minHeight: 660,
    backgroundColor: '#14161b',
    title: 'Rubik Cube Solver',
    ...(fs.existsSync(ICON) ? { icon: ICON } : {}),
    autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.cjs'), contextIsolation: true, nodeIntegration: false, backgroundThrottling: !selftestDir },
  });
  win.removeMenu();
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e) => e.preventDefault());
  if (selftestDir) {
    const log = [];
    win.webContents.on('console-message', (e) => {
      log.push(e.level + ' ' + e.message);
      fs.mkdirSync(selftestDir, { recursive: true });
      fs.writeFileSync(path.join(selftestDir, 'console.log'), log.join('\n'));
    });
    win.webContents.once('did-finish-load', () => setTimeout(selftest, 800));
  }
  if (updateTestDir) win.webContents.once('did-finish-load', () => setTimeout(updateTest, 300));
  // The 3x3 tables take a few seconds of one core; they start once the window has its page, so the
  // first solve does not wait for them and the first picture does not wait for the tables.
  win.webContents.once('did-finish-load', () => {
    loadedMs = Math.round(Date.now() - process.getCreationTime());
    solverCall('init');
  });
  win.loadFile(path.join(__dirname, 'renderer', 'index.html'));
}

app.setAppUserModelId(APP_ID);
app.whenReady().then(() => {
  createWindow();
  // What a run that did not end well left of its chat.
  forgetChat('start');
  startUpdates();
});
app.on('will-quit', () => { forgetChat('quit'); });
app.on('window-all-closed', () => {
  stopChat();
  app.quit();
});
