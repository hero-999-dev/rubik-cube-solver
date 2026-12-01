// Builds the browser version into web/ (what Vercel serves): the renderer, the core, the solvers
// and the vendor files as they are, with src/web/rcs.js standing in for the Electron preload and
// src/web/worker.js for the solver process. Works offline only: a browser cannot start AI tools.
// Run tools/vendor.js first (npm install does).
import fs from 'node:fs';
import path from 'node:path';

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

// cubejs comes from the worker, not from Node's require.
change(out('solver', 'solve.js'), [
  ["import { createRequire } from 'node:module';\n", ''],
  ['const require = createRequire(import.meta.url);\n', ''],
  ["    kociemba = require('../vendor/cubejs/cube.cjs');\n    require('../vendor/cubejs/solve.cjs');\n",
    '    kociemba = globalThis.cubejs; // put there by renderer/worker.js\n'],
]);
change(out('renderer', 'index.html'), [
  ['<script type="module" src="app.js"></script>', '<script src="rcs.js"></script>\n<script type="module" src="app.js"></script>'],
  ['<title>Rubik Cube Solver</title>', '<title>Rubik Cube Solver</title>\n  <link rel="icon" href="../icon.png">'],
]);
fs.writeFileSync(out('index.html'), `<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Rubik Cube Solver</title>
  <meta http-equiv="refresh" content="0; url=renderer/">
  <link rel="icon" href="icon.png">
</head>
<body><a href="renderer/">Rubik Cube Solver</a></body>
</html>
`);
let files = 0, bytes = 0;
const count = (dir) => { for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
  const full = path.join(dir, e.name);
  if (e.isDirectory()) count(full); else { files++; bytes += fs.statSync(full).size; }
} };
count(out());
console.log('web: ' + files + ' files, ' + (bytes / 1048576).toFixed(1) + ' MB in web/');
