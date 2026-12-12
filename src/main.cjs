const { app, BrowserWindow, ipcMain, utilityProcess, shell } = require('electron');
const fs = require('node:fs');
const path = require('node:path');
const ai = require('./ai.cjs');
const clis = require('./clis.cjs');

const APP_ID = 'dev.hero999.rubikcubesolver';
// --selftest=<folder>: run the built-in check, write result.json and screenshots there, quit.
// --selftest-chat adds one real message through the CLI.
// --selftest-photos=<folder> drops the pictures of that folder into the chat, the mirror cube open.
const selftestArg = process.argv.find((a) => a.startsWith('--selftest='));
const selftestDir = selftestArg ? path.resolve(selftestArg.slice('--selftest='.length)) : null;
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
const chatDir = () => path.join(app.getPath('userData'), 'chat');

// ---- the AI tools ----
// The app looks for them itself (clis.cjs). What it found is kept for a day, so only the first start
// of a day, and the "search again" button, run every tool for its version and its models.
const FOUND_VERSION = 1, DAY = 24 * 3600 * 1000;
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
const tools = async () => found || (found = loadFound()) || search();

const { choose } = clis;
function readSettings(list) {
  let saved = {};
  try { saved = JSON.parse(fs.readFileSync(settingsFile(), 'utf8')); } catch { /* first run */ }
  const choices = { ...saved.choices };
  // An older copy knew Claude Code only and kept its model beside the path.
  if (saved.model && !choices.claude) choices.claude = { model: saved.model, effort: saved.effort };
  // 'none': the user chose to work with no AI though tools were found.
  const tool = saved.cli === 'none' ? null : list.find((c) => c.id === saved.cli) || list[0] || null;
  for (const c of list) choices[c.id] = choose(c, choices[c.id]);
  return {
    cli: tool ? tool.id : '', ...(tool ? choices[tool.id] : { model: '', effort: '' }), choices,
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
// Two of the same: 'main' for the solvers, 'short' for the short search, so neither waits.
const lanes = {};
let nextId = 1;
const waiting = new Map();
function solverCall(cmd, payload, lane = 'main') {
  if (!lanes[lane]) {
    const proc = utilityProcess.fork(path.join(__dirname, 'solver', 'worker.cjs'));
    lanes[lane] = proc;
    proc.on('message', ({ id, result }) => {
      const done = waiting.get(id);
      waiting.delete(id);
      if (done) done(result);
    });
    proc.on('exit', () => {
      lanes[lane] = null;
      for (const [id, done] of waiting) if (done.lane === lane) { waiting.delete(id); done({ ok: false, error: 'solver stopped' }); }
    });
  }
  return new Promise((resolve) => {
    const id = nextId++;
    resolve.lane = lane;
    waiting.set(id, resolve);
    lanes[lane].postMessage({ id, cmd, payload });
  });
}

// ---- chat ----
let session = { cli: '', model: '', id: null }; // a conversation belongs to the tool and the model it was begun with
let running = null;
let asking = false;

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
  if (session.cli !== tool.id || session.model !== settings.model) session = { cli: tool.id, model: settings.model, id: null };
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
    session.id = reply.sessionId;
    return ai.parseReply(reply.text);
  } catch (err) {
    // The tool has gone from where it was found: look again before the next message.
    if (err.message === 'not-found') {
      found = null;
      fs.rmSync(foundFile(), { force: true });
    }
    return { error: err.message, tool: tool.name };
  }
}
ipcMain.handle('chat-cancel', () => { if (running) running.kill(); });
ipcMain.handle('chat-new', () => { session.id = null; });
ipcMain.handle('solve', (_e, payload) => solverCall('solve', payload));
ipcMain.handle('repair', (_e, payload) => solverCall('repair', payload));
ipcMain.handle('fit', (_e, payload) => solverCall('fit', payload));
ipcMain.handle('short', (_e, payload) => solverCall('short', payload, 'short'));
ipcMain.handle('settings-get', async () => readSettings(await tools()));
ipcMain.handle('settings-set', async (_e, next) => writeSettings(next, await tools()));
ipcMain.handle('clis-find', async () => { found = null; return readSettings(await search()); });
ipcMain.handle('guide-get', () => ai.GUIDE);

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
});
app.on('window-all-closed', () => {
  if (running) running.kill();
  app.quit();
});
