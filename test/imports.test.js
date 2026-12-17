// The window's code is many modules that name each other; nothing but the running app loads them
// all. This reads them as text: every name a module imports from another file of the app must be
// one that file exports, and every file imported must be there.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const src = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src');
const files = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const full = path.join(dir, e.name);
  if (e.isDirectory()) return e.name === 'vendor' ? [] : files(full);
  return /\.js$/.test(e.name) ? [full] : [];
});
// Comments and the insides of strings are not code.
const bare = (text) => text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');

const exportsOf = (file) => {
  const text = bare(fs.readFileSync(file, 'utf8'));
  const names = new Set();
  for (const m of text.matchAll(/^export\s+(?:async\s+)?function\s*\*?\s*([\w$]+)/gm)) names.add(m[1]);
  for (const m of text.matchAll(/^export\s+class\s+([\w$]+)/gm)) names.add(m[1]);
  for (const m of text.matchAll(/^export\s+(?:const|let|var)\s+([\w$]+)/gm)) names.add(m[1]);
  for (const m of text.matchAll(/^export\s*\{([^}]*)\}/gm)) for (const part of m[1].split(',')) {
    const name = part.trim().split(/\s+as\s+/).pop();
    if (name) names.add(name);
  }
  if (/^export\s+default\b/m.test(text)) names.add('default');
  return { names, all: /^export\s*\*\s*from/m.test(text) };
};

test('every name imported from another file of the app is exported there', () => {
  const wrong = [];
  let seen = 0;
  for (const file of files(src)) {
    const text = bare(fs.readFileSync(file, 'utf8'));
    for (const m of text.matchAll(/^import\s*(?:\{([^}]*)\}\s*from\s*)?['"](\.[^'"]+)['"]/gm)) {
      const target = path.resolve(path.dirname(file), m[2]);
      const where = path.relative(src, file).replaceAll('\\', '/');
      if (!fs.existsSync(target)) { wrong.push(`${where}: ${m[2]} is not there`); continue; }
      if (!m[1]) continue;
      const out = exportsOf(target);
      for (const part of m[1].split(',')) {
        const name = part.trim().split(/\s+as\s+/)[0];
        if (!name) continue;
        seen++;
        if (!out.names.has(name) && !out.all) wrong.push(`${where}: ${name} is not exported by ${m[2]}`);
      }
    }
  }
  assert.ok(seen > 300, 'imports found: ' + seen);
  assert.deepEqual(wrong, []);
});

test('the window is not one big file again', () => {
  // Texts in eight languages are data; the rest of the window's modules stay readable in one go.
  const big = files(path.join(src, 'renderer'))
    .filter((f) => path.basename(f) !== 'i18n.js')
    .map((f) => [path.basename(f), fs.readFileSync(f, 'utf8').split('\n').length])
    .filter(([, n]) => n > 800);
  assert.deepEqual(big, []);
});
