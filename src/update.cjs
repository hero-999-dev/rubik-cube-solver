// Is there a newer release on GitHub, and taking it: the portable Windows exe and the Linux AppImage
// replace themselves, every other kind of install opens the release page. No Electron in here (the
// caller hands in fetch, spawn and the paths), so it is tested from plain node.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const LATEST = 'https://api.github.com/repos/hero-999-dev/rubik-cube-solver/releases/latest';
const PAGE = 'https://github.com/hero-999-dev/rubik-cube-solver/releases/latest';

// ---------- versions ----------
// "v0.10.0", "0.10.0-beta.2" → { nums: [0, 10, 0], pre: ['beta', 2] }; null when it is no version.
function parse(version) {
  const m = /^\s*v?(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?(?:\+[0-9A-Za-z.-]+)?\s*$/.exec(String(version || ''));
  if (!m) return null;
  return { nums: [+m[1], +m[2], +m[3]], pre: m[4] ? m[4].split('.').map((p) => (/^\d+$/.test(p) ? +p : p)) : [] };
}
// Semver order: 0.10.0 > 0.9.0, 1.0.0 > 1.0.0-rc.1. a > b → 1, a < b → -1, the same or unreadable → 0.
function compare(a, b) {
  const x = parse(a), y = parse(b);
  if (!x || !y) return 0;
  for (let i = 0; i < 3; i++) if (x.nums[i] !== y.nums[i]) return x.nums[i] > y.nums[i] ? 1 : -1;
  if (!x.pre.length || !y.pre.length) return x.pre.length === y.pre.length ? 0 : x.pre.length ? -1 : 1;
  for (let i = 0; i < Math.max(x.pre.length, y.pre.length); i++) {
    const p = x.pre[i], q = y.pre[i];
    if (p === undefined) return -1;
    if (q === undefined) return 1;
    if (p === q) continue;
    if (typeof p === 'number' && typeof q === 'number') return p > q ? 1 : -1;
    if (typeof p === 'number') return -1;
    if (typeof q === 'number') return 1;
    return p > q ? 1 : -1;
  }
  return 0;
}
const isNewer = (latest, current) => compare(latest, current) > 0;

// ---------- what this copy of the app is ----------
// 'exe': the portable Windows exe (its launcher names itself in PORTABLE_EXECUTABLE_FILE),
// 'appimage': the Linux AppImage (APPIMAGE), 'page': anything else (mac, deb/rpm/pacman, a dev run,
// the folder build of tools/pack.js): the button only opens the release page.
function kindOf(env = process.env, platform = process.platform) {
  if (platform === 'win32' && env.PORTABLE_EXECUTABLE_FILE && /\.exe$/i.test(env.PORTABLE_EXECUTABLE_FILE)) return 'exe';
  if (platform === 'linux' && env.APPIMAGE) return 'appimage';
  return 'page';
}
const selfFile = (kind, env = process.env) => (kind === 'exe' ? env.PORTABLE_EXECUTABLE_FILE : kind === 'appimage' ? env.APPIMAGE : null);

// The release's file for this kind of copy, or null. The release workflow names them
// RubikCubeSolver-<v>-win-x64.exe and RubikCubeSolver-<v>-linux-x86_64.AppImage.
function pickAsset(release, kind, arch = process.arch) {
  const assets = (release && Array.isArray(release.assets) ? release.assets : [])
    .filter((a) => a && typeof a.name === 'string' && typeof a.browser_download_url === 'string' && a.size > 0);
  if (kind === 'exe') {
    const want = arch === 'arm64' ? /-win-arm64\.exe$/i : /-win-x64\.exe$/i;
    // The x64 exe also runs on Windows on Arm; a release with an arm64 one is taken at its word.
    return assets.find((a) => want.test(a.name)) || assets.find((a) => /-win-x64\.exe$/i.test(a.name)) || null;
  }
  if (kind === 'appimage') {
    const want = arch === 'arm64' ? /-(arm64|aarch64)\.AppImage$/i : /-(x86_64|x64|amd64)\.AppImage$/i;
    return assets.find((a) => want.test(a.name)) || null;
  }
  return null;
}

// ---------- asking GitHub ----------
// fetch: a WHATWG fetch (Electron's net.fetch, or node's). Resolves { version, page, notes, release }
// for the latest release, or null for none / not readable / offline / rate limited: never rejects.
// memo (optional, kept by the caller between checks) remembers the ETag, so a check that finds
// nothing new costs no request of the hourly allowance, and how long GitHub asked to be left alone.
async function latest({ fetch, url = LATEST, memo = {}, now = Date.now(), timeoutMs = 15000 }) {
  if (memo.until && now < memo.until) return memo.last || null;
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'rubik-cube-solver-update-check' };
  if (memo.etag && memo.last) headers['If-None-Match'] = memo.etag;
  let res;
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), timeoutMs);
  try {
    res = await fetch(url, { headers, signal: stop.signal, cache: 'no-store' });
    if (res.status === 304) return memo.last || null;
    if (res.status === 403 || res.status === 429) {
      // Rate limited: GitHub says when to come back (retry-after in seconds, or the reset time).
      const after = Number(res.headers.get('retry-after')), reset = Number(res.headers.get('x-ratelimit-reset'));
      memo.until = after > 0 ? now + after * 1000 : reset > 0 ? reset * 1000 : now + 3600 * 1000;
      return memo.last || null;
    }
    if (!res.ok) return null;
    const release = await res.json();
    const tag = release && (release.tag_name || release.name);
    if (!parse(tag) || release.draft || release.prerelease) return null;
    const found = {
      version: String(tag).trim().replace(/^v/, ''),
      page: /^https:\/\//.test(release.html_url || '') ? release.html_url : PAGE,
      release,
    };
    memo.etag = res.headers.get('etag') || null;
    memo.last = found;
    return found;
  } catch {
    return null; // offline, DNS, timeout, not json: asked again at the next check
  } finally {
    clearTimeout(timer);
  }
}

// ---------- taking it ----------
// The files beside the running one: the download in progress and the copy put aside.
const partOf = (file) => file + '.download';
const asideOf = (file) => file + '.old';

// sha256 from the API's "digest" field ("sha256:<hex>"), or null when the release has none.
function wantedSha(asset) {
  const m = /^sha256:([0-9a-f]{64})$/i.exec(String((asset && asset.digest) || ''));
  return m ? m[1].toLowerCase() : null;
}

class UpdateError extends Error {
  constructor(code, detail) { super(detail || code); this.code = code; }
}

// Checks a downloaded file against the release: its size, its sha256 when GitHub gives one, and
// that it is a program of the right kind. Resolves the sha256; throws UpdateError('verify').
async function verify(file, asset, kind) {
  let stat;
  try { stat = fs.statSync(file); } catch (err) { throw new UpdateError('verify', err.message); }
  if (stat.size !== asset.size) throw new UpdateError('verify', 'size ' + stat.size + ', expected ' + asset.size);
  const hash = crypto.createHash('sha256');
  const head = Buffer.alloc(4);
  const fd = fs.openSync(file, 'r');
  try { fs.readSync(fd, head, 0, 4, 0); } finally { fs.closeSync(fd); }
  if (kind === 'exe' && head.subarray(0, 2).toString('latin1') !== 'MZ') throw new UpdateError('verify', 'not a Windows program');
  if (kind === 'appimage' && head.toString('latin1') !== '\x7fELF') throw new UpdateError('verify', 'not a Linux program');
  await new Promise((resolve, reject) => {
    fs.createReadStream(file).on('data', (d) => hash.update(d)).on('end', resolve).on('error', reject);
  }).catch((err) => { throw new UpdateError('verify', err.message); });
  const sha = hash.digest('hex');
  const want = wantedSha(asset);
  if (want && want !== sha) throw new UpdateError('verify', 'sha256 ' + sha + ', expected ' + want);
  return sha;
}

// Downloads the asset to <file>.download, telling onProgress(got, total) as it goes, then verifies
// it. Resolves the path of the verified download; on any failure nothing is left beside the file.
async function download({ fetch, asset, file, kind, onProgress = () => {}, signal }) {
  const part = partOf(file);
  let out = null;
  try {
    let res;
    try {
      res = await fetch(asset.browser_download_url, {
        headers: { Accept: 'application/octet-stream', 'User-Agent': 'rubik-cube-solver-update-check' }, signal, cache: 'no-store',
      });
    } catch (err) { throw new UpdateError('network', err.message); }
    if (!res.ok || !res.body) throw new UpdateError('network', 'HTTP ' + res.status);
    try { out = fs.openSync(part, 'w'); } catch (err) { throw new UpdateError('write', err.message); }
    let got = 0;
    onProgress(0, asset.size);
    const reader = res.body.getReader();
    for (;;) {
      let chunk;
      try { chunk = await reader.read(); } catch (err) { throw new UpdateError('network', err.message); }
      if (chunk.done) break;
      got += chunk.value.length;
      if (got > asset.size) throw new UpdateError('verify', 'larger than ' + asset.size);
      try { fs.writeSync(out, chunk.value); } catch (err) { throw new UpdateError('write', err.message); }
      onProgress(got, asset.size);
    }
    fs.closeSync(out);
    out = null;
    if (got !== asset.size) throw new UpdateError(got < asset.size ? 'network' : 'verify', got + ' of ' + asset.size + ' bytes');
    await verify(part, asset, kind);
    return part;
  } catch (err) {
    if (out !== null) try { fs.closeSync(out); } catch { /* closed */ }
    fs.rmSync(part, { force: true });
    throw err instanceof UpdateError ? err : new UpdateError('network', err.message);
  }
}

// The running program cannot be overwritten, but it can be renamed: the old one goes aside, the
// verified download takes its name, the new one is started and the caller quits. When anything of
// that fails, everything is put back as it was and the old one keeps working.
// spawn: child_process.spawn (or a stand-in for tests). Resolves the started child.
async function replace({ file, part, spawn, args = [], env = process.env, platform = process.platform }) {
  const aside = asideOf(file);
  // A copy put aside by an earlier update that is still there (in use then) is cleared first.
  try { fs.rmSync(aside, { force: true }); } catch (err) { throw new UpdateError('write', err.message); }
  try { fs.renameSync(file, aside); } catch (err) {
    fs.rmSync(part, { force: true });
    throw new UpdateError('write', err.message);
  }
  try {
    fs.renameSync(part, file);
    if (platform !== 'win32') fs.chmodSync(file, 0o755);
  } catch (err) {
    putBack(file, part, aside);
    throw new UpdateError('write', err.message);
  }
  // The new one gets its own launcher's variables, not the ones the old launcher set.
  const childEnv = { ...env };
  for (const key of ['PORTABLE_EXECUTABLE_FILE', 'PORTABLE_EXECUTABLE_DIR', 'PORTABLE_EXECUTABLE_APP_FILENAME',
    'APPIMAGE', 'APPDIR', 'ARGV0', 'OWD', 'ELECTRON_RUN_AS_NODE']) delete childEnv[key];
  try {
    const child = await new Promise((resolve, reject) => {
      let c;
      try {
        c = spawn(file, args, { detached: true, stdio: 'ignore', cwd: path.dirname(file), env: childEnv, windowsHide: false });
      } catch (err) { reject(err); return; }
      c.once('error', reject);
      c.once('spawn', () => resolve(c));
    });
    child.unref();
    return child;
  } catch (err) {
    putBack(file, part, aside);
    throw new UpdateError('start', err.message);
  }
}
function putBack(file, part, aside) {
  try { if (fs.existsSync(file)) fs.renameSync(file, part); } catch { /* left as it is */ }
  try { fs.renameSync(aside, file); } catch { /* left as it is */ }
  fs.rmSync(part, { force: true });
}

// At start: what an earlier update left beside this file (the old copy, a broken-off download).
// The old copy may still be held for a moment by its launcher, which is cleaning up after itself
// while the new one starts: tried again a few times.
async function cleanLeftovers(file, { tries = 10, waitMs = 1500 } = {}) {
  if (!file) return [];
  const removed = [];
  for (const left of [asideOf(file), partOf(file)]) {
    for (let i = 0; i < tries && fs.existsSync(left); i++) {
      try { fs.rmSync(left, { force: true }); removed.push(left); } catch {
        await new Promise((r) => setTimeout(r, waitMs));
      }
    }
  }
  return removed;
}

module.exports = {
  LATEST, PAGE, parse, compare, isNewer, kindOf, selfFile, pickAsset, latest, wantedSha, verify, download,
  replace, cleanLeftovers, partOf, asideOf, UpdateError,
};
