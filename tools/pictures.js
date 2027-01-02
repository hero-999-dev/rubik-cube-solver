// Draws the little pictures of the puzzle list: every puzzle as the app's own stage shows it solved, side by
// side in src/renderer/puzzles.webp, in the order of PUZZLES; after them the far corners of CORNER_SHOTS. Run it again after adding a puzzle:
//   node tools/web.js && node tools/pictures.js        (CHROME=<path> where Chrome is not found by itself)
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..'), web = path.join(root, 'web');
const chrome = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find((f) => f && fs.existsSync(f));
if (!chrome) throw new Error('Chrome not found: set CHROME');
if (!fs.existsSync(path.join(web, 'renderer', 'index.html'))) throw new Error('web/ is missing: run node tools/web.js');

const TYPE = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  const file = path.join(web, p);
  if (!file.startsWith(web) || !fs.existsSync(file)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': TYPE[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(0, '127.0.0.1');
await new Promise((resolve) => server.once('listening', resolve));

const home = fs.mkdtempSync(path.join(os.tmpdir(), 'rcs-pictures-'));
const child = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + home, '--no-first-run', '--window-size=1280,900', 'about:blank'], { stdio: 'ignore' });
const rest = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
try {
  const note = path.join(home, 'DevToolsActivePort');
  for (let i = 0; i < 100 && !fs.existsSync(note); i++) await rest(100);
  const port = fs.readFileSync(note, 'utf8').split('\n')[0];
  const page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === 'page');
  const socket = new WebSocket(page.webSocketDebuggerUrl), waiting = new Map();
  await new Promise((resolve) => { socket.onopen = resolve; });
  socket.onmessage = (e) => { const m = JSON.parse(e.data); waiting.get(m.id)?.(m); };
  let id = 0;
  const call = (method, params = {}) => new Promise((resolve) => { waiting.set(++id, resolve); socket.send(JSON.stringify({ id, method, params })); });
  await call('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/renderer/` });
  await rest(2500);
  const answer = await call('Runtime.evaluate', { awaitPromise: true, returnByValue: true, expression: `(${draw})()` });
  const { value, description } = answer.result.exceptionDetails?.exception || answer.result.result;
  if (!value) throw new Error(description || 'nothing drawn');
  const file = path.join(root, 'src', 'renderer', 'puzzles.webp');
  fs.writeFileSync(file, Buffer.from(value.data, 'base64'));
  // What was drawn, for test/pictures.test.js.
  fs.writeFileSync(path.join(root, 'tools', 'pictures.json'), `${JSON.stringify(value.drawn)}\n`);
  console.log(`${value.n} pictures, ${(fs.statSync(file).size / 1024).toFixed(0)} KB`);
} finally {
  child.kill();
  server.close();
}

// In the page.
async function draw() {
  const { CORNER_SHOTS, PUZZLES, PICTURE } = await import('/renderer/state.js'), { setPuzzle } = await import('/renderer/stage.js'), { lookNow, bounds } = await import('/renderer/share-card.js');
  const { side, across } = PICTURE, all = [...PUZZLES.map((name) => [name]), ...CORNER_SHOTS.map((name) => [name, true])], sheet = document.createElement('canvas'), ctx = sheet.getContext('2d');
  sheet.width = side * across;
  sheet.height = side * Math.ceil(all.length / across);
  for (const [i, [name, far]] of all.entries()) {
    setPuzzle(name);
    const look = lookNow(far), [x, y, w, h] = bounds(look);
    // Halved again and again: one big step would drop the thin lines between the pieces.
    let from = look, [fx, fy, fw, fh] = [x, y, w, h];
    const f = (side - 4) / Math.max(w, h);
    while (Math.max(fw, fh) > 2 * side) {
      const half = document.createElement('canvas');
      half.width = Math.ceil(fw / 2); half.height = Math.ceil(fh / 2);
      const c = half.getContext('2d');
      c.imageSmoothingQuality = 'high';
      c.drawImage(from, fx, fy, fw, fh, 0, 0, fw / 2, fh / 2);
      [from, fx, fy, fw, fh] = [half, 0, 0, fw / 2, fh / 2];
    }
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(from, fx, fy, fw, fh, (i % across + 0.5) * side - w * f / 2, (Math.floor(i / across) + 0.5) * side - h * f / 2, w * f, h * f);
  }
  const blob = await new Promise((resolve) => sheet.toBlob(resolve, 'image/webp', 0.86)), bytes = new Uint8Array(await blob.arrayBuffer());
  let text = '';
  for (let k = 0; k < bytes.length; k += 8192) text += String.fromCharCode(...bytes.subarray(k, k + 8192));
  return { n: all.length, drawn: { across, side, drawn: all.map(([name, far]) => (far ? `${name} far` : name)) }, data: btoa(text) };
}
