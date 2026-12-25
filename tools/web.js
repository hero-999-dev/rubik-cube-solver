// Builds the browser version into web/ (what Vercel serves): the renderer, the core, the solvers
// and the vendor files as they are, with src/web/rcs.js standing in for the Electron preload and
// src/web/worker.js for the solver process. Works offline only: a browser cannot start AI tools.
// Run tools/vendor.js first (npm install does).
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';

const root = path.resolve(import.meta.dirname, '..');
const src = (...p) => path.join(root, 'src', ...p);
const out = (...p) => path.join(root, 'web', ...p);
const change = (file, pairs) => {
  let text = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  for (const [from, to] of pairs) {
    if (text.split(from).length !== 2) throw new Error(path.relative(root, file) + ' changed: ' + from.slice(0, 60));
    text = text.replace(from, to);
  }
  fs.writeFileSync(file, text);
};

if (!fs.existsSync(src('vendor', 'three', 'three.module.js'))) throw new Error('src/vendor is missing: run npm install');
fs.rmSync(out(), { recursive: true, force: true });
for (const dir of ['renderer', 'core', 'vendor']) fs.cpSync(src(dir), out(dir), { recursive: true });
fs.mkdirSync(out('solver'), { recursive: true });
for (const f of fs.readdirSync(src('solver')).filter((f) => f.endsWith('.js'))) fs.copyFileSync(src('solver', f), out('solver', f));
for (const f of ['rcs.js', 'worker.js']) fs.copyFileSync(src('web', f), out('renderer', f));
fs.copyFileSync(src('guide.md'), out('guide.md'));
fs.copyFileSync(src('icon.png'), out('icon.png'));
fs.writeFileSync(out('icon-192.png'), shrinkPng(fs.readFileSync(src('icon.png')), 192));

// What a messaging app shows of a link to the site: a picture and two lines. The same for every link:
// the solution in one stands after its #, which is never sent, so no app or server can draw it.
// Those apps want whole addresses, so the page has to know where it will stand: on Vercel, on the
// GitHub Pages of this repository or of a fork, and otherwise as on the Pages of this one.
const [owner, repo] = (process.env.GITHUB_REPOSITORY || 'hero-999-dev/rubik-cube-solver').split('/');
const site = process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL + '/' : `https://${owner}.github.io/${repo}/`;
const about = 'Build a puzzle from photos and solve it step by step. A shared link opens the puzzle with its solution.';
const preview = [['name', 'description', about], ['property', 'og:type', 'website'], ['property', 'og:site_name', 'Rubik Cube Solver'],
  ['property', 'og:title', 'Rubik Cube Solver'], ['property', 'og:description', about], ['property', 'og:url', site + 'renderer/'],
  ['property', 'og:image', site + 'preview.jpg'], ['property', 'og:image:type', 'image/jpeg'],
  ['property', 'og:image:width', '1200'], ['property', 'og:image:height', '630'],
  ['property', 'og:image:alt', 'A scrambled cube from the front and from behind, beside its solution'],
  ['name', 'twitter:card', 'summary_large_image']].map(([kind, name, text]) => `\n  <meta ${kind}="${name}" content="${text}">`).join('');

// cubejs comes from the worker, not from Node's require.
change(out('solver', 'solve.js'), [
  ["import { createRequire } from 'node:module';\n", ''],
  ['const require = createRequire(import.meta.url);\n', ''],
  ["    kociemba = require('../vendor/cubejs/cube.cjs');\n    require('../vendor/cubejs/solve.cjs');\n",
    '    kociemba = globalThis.cubejs; // put there by renderer/worker.js\n'],
]);
change(out('renderer', 'index.html'), [
  ['<script type="module" src="app.js"></script>', '<script src="rcs.js"></script>\n<script type="module" src="app.js"></script>'],
  ['<title>Rubik Cube Solver</title>', '<title>Rubik Cube Solver</title>\n  <link rel="icon" href="../icon.png">'
    + '\n  <link rel="manifest" href="../manifest.webmanifest">\n  <link rel="apple-touch-icon" href="../icon-192.png">'
    + '\n  <meta name="theme-color" content="#0c0d0f">\n  <meta name="mobile-web-app-capable" content="yes">' + preview],
]);
// Installable: on a phone the browser offers to put the app on the home screen, where it opens on
// its own, full screen, and with no network (sw.js keeps every file on the device).
fs.writeFileSync(out('manifest.webmanifest'), JSON.stringify({
  name: 'Rubik Cube Solver',
  short_name: 'Cube Solver',
  description: 'Build a twisty puzzle from photos or by hand and solve it step by step, offline.',
  id: './renderer/',
  start_url: './renderer/',
  scope: './',
  display: 'standalone',
  background_color: '#0c0d0f',
  theme_color: '#0c0d0f',
  icons: [
    { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'icon.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
  ],
}, null, 2) + '\n');

fs.writeFileSync(out('index.html'), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Rubik Cube Solver</title>${preview}
  <script>location.replace('renderer/' + location.search + location.hash);</script>
  <noscript><meta http-equiv="refresh" content="0; url=renderer/"></noscript>
  <link rel="icon" href="icon.png">
</head>
<body><a href="renderer/">Rubik Cube Solver</a></body>
</html>
`);
// The service worker keeps every file of the build; its version is what they hold, so a build
// that changed anything is a new cache.
{
  const list = [];
  const walk = (dir) => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full); else list.push(path.relative(out(), full).split(path.sep).join('/'));
  } };
  walk(out());
  list.sort();
  const hash = crypto.createHash('sha256');
  for (const f of list) hash.update(f).update(fs.readFileSync(out(f)));
  const urls = ['./renderer/', ...list.map((f) => './' + f)];
  fs.writeFileSync(out('sw.js'), fs.readFileSync(src('web', 'sw.js'), 'utf8')
    .replace("'__VERSION__'", JSON.stringify(hash.digest('hex').slice(0, 12)))
    .replace('__FILES__', JSON.stringify(urls, null, 1)));
}
fs.copyFileSync(src('web', 'preview.jpg'), out('preview.jpg')); // after the list: nobody needs it with no network
let files = 0, bytes = 0;
const count = (dir) => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
  const full = path.join(dir, e.name);
  if (e.isDirectory()) count(full); else { files++; bytes += fs.statSync(full).size; }
} };
count(out());
console.log('web: ' + files + ' files, ' + (bytes / 1048576).toFixed(1) + ' MB in web/');

// A PNG (8-bit RGBA, not interlaced, as tools/make-icon.js writes it) made size by size pixels:
// each new pixel the average of those it covers, weighed by how much of each it covers.
function shrinkPng(file, size) {
  let at = 8, w = 0, h = 0;
  const idat = [];
  while (at < file.length) {
    const len = file.readUInt32BE(at), type = file.toString('latin1', at + 4, at + 8), data = file.subarray(at + 8, at + 8 + len);
    if (type === 'IHDR') {
      w = data.readUInt32BE(0); h = data.readUInt32BE(4);
      if (data[8] !== 8 || data[9] !== 6 || data[12] !== 0) throw new Error('icon.png: not 8-bit RGBA');
    }
    if (type === 'IDAT') idat.push(data);
    at += 12 + len;
  }
  const raw = zlib.inflateSync(Buffer.concat(idat)), row = w * 4, px = Buffer.alloc(row * h);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (row + 1)], line = raw.subarray(y * (row + 1) + 1, (y + 1) * (row + 1));
    for (let x = 0; x < row; x++) {
      const a = x >= 4 ? px[y * row + x - 4] : 0, b = y ? px[(y - 1) * row + x] : 0, c = x >= 4 && y ? px[(y - 1) * row + x - 4] : 0;
      const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
      const pred = [0, a, b, (a + b) >> 1, pa <= pb && pa <= pc ? a : pb <= pc ? b : c][f];
      px[y * row + x] = (line[x] + pred) & 255;
    }
  }
  const k = w / size, outRow = size * 4 + 1, small = Buffer.alloc(outRow * size);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const sum = [0, 0, 0, 0];
      let weight = 0;
      for (let sy = Math.floor(y * k); sy < Math.ceil((y + 1) * k); sy++)
        for (let sx = Math.floor(x * k); sx < Math.ceil((x + 1) * k); sx++) {
          const cover = (Math.min(sx + 1, (x + 1) * k) - Math.max(sx, x * k)) * (Math.min(sy + 1, (y + 1) * k) - Math.max(sy, y * k));
          const i = (sy * w + sx) * 4, alpha = px[i + 3] / 255;
          for (let c = 0; c < 3; c++) sum[c] += px[i + c] * alpha * cover;
          sum[3] += alpha * cover;
          weight += cover;
        }
      const o = y * outRow + 1 + x * 4;
      for (let c = 0; c < 3; c++) small[o + c] = sum[3] ? Math.round(sum[c] / sum[3]) : 0;
      small[o + 3] = Math.round((sum[3] / weight) * 255);
    }
  const crc = (buf) => {
    let c = ~0;
    for (const byte of buf) { c ^= byte; for (let i = 0; i < 8; i++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1)); }
    return ~c >>> 0;
  };
  const chunk = (type, data) => {
    const head = Buffer.alloc(8), tail = Buffer.alloc(4), body = Buffer.concat([Buffer.from(type, 'latin1'), data]);
    head.writeUInt32BE(data.length, 0);
    tail.writeUInt32BE(crc(body), 0);
    return Buffer.concat([head.subarray(0, 4), body, tail]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([file.subarray(0, 8), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(small, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}
