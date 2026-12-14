import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import update from '../src/update.cjs';

const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'rcs-update-'));
const EXE = Buffer.concat([Buffer.from('MZ'), crypto.randomBytes(200000)]);

test('versions are compared as semver', () => {
  assert.equal(update.compare('0.10.0', '0.9.0'), 1);
  assert.equal(update.compare('v0.9.0', '0.10.0'), -1);
  assert.equal(update.compare('v1.2.3', '1.2.3'), 0);
  assert.equal(update.compare('1.0.0', '1.0.0-rc.1'), 1);
  assert.equal(update.compare('1.0.0-rc.2', '1.0.0-rc.10'), -1);
  assert.equal(update.compare('1.0.0-alpha', '1.0.0-alpha.1'), -1);
  assert.equal(update.compare('1.0.0-beta', '1.0.0-alpha.5'), 1);
  assert.equal(update.compare('2.0.0', '10.0.0'), -1);
  assert.equal(update.isNewer('0.11.0', '0.10.0'), true);
  assert.equal(update.isNewer('0.10.0', '0.10.0'), false);
  assert.equal(update.isNewer('0.9.9', '0.10.0'), false);
  // A tag that is no version is never newer.
  assert.equal(update.isNewer('latest', '0.10.0'), false);
  assert.equal(update.isNewer('', '0.10.0'), false);
});

test('which kind of copy is running', () => {
  assert.equal(update.kindOf({ PORTABLE_EXECUTABLE_FILE: 'C:\\a\\RubikCubeSolver-0.10.0-win-x64.exe' }, 'win32'), 'exe');
  assert.equal(update.kindOf({}, 'win32'), 'page'); // a dev run or the folder build of tools/pack.js
  assert.equal(update.kindOf({ APPIMAGE: '/home/u/Rubik.AppImage' }, 'linux'), 'appimage');
  assert.equal(update.kindOf({}, 'linux'), 'page'); // deb, rpm, pacman
  assert.equal(update.kindOf({ APPIMAGE: '/x' }, 'darwin'), 'page');
  assert.equal(update.selfFile('exe', { PORTABLE_EXECUTABLE_FILE: 'C:\\a.exe' }), 'C:\\a.exe');
  assert.equal(update.selfFile('page', { PORTABLE_EXECUTABLE_FILE: 'C:\\a.exe' }), null);
});

test('the release file for each kind of copy', () => {
  const asset = (name) => ({ name, size: 10, browser_download_url: 'https://x/' + name });
  const release = { assets: [
    asset('RubikCubeSolver-0.11.0-mac-arm64.dmg'), asset('RubikCubeSolver-0.11.0-mac-x64.zip'),
    asset('RubikCubeSolver-0.11.0-linux-x86_64.AppImage'), asset('RubikCubeSolver-0.11.0-linux-amd64.deb'),
    asset('RubikCubeSolver-0.11.0-win-x64.exe'), asset('RubikCubeSolver-0.11.0-win-x64.exe.blockmap'),
  ] };
  assert.equal(update.pickAsset(release, 'exe', 'x64').name, 'RubikCubeSolver-0.11.0-win-x64.exe');
  assert.equal(update.pickAsset(release, 'exe', 'arm64').name, 'RubikCubeSolver-0.11.0-win-x64.exe');
  assert.equal(update.pickAsset(release, 'appimage', 'x64').name, 'RubikCubeSolver-0.11.0-linux-x86_64.AppImage');
  assert.equal(update.pickAsset(release, 'appimage', 'arm64'), null);
  assert.equal(update.pickAsset(release, 'page', 'x64'), null);
  assert.equal(update.pickAsset({ assets: [{ ...asset('RubikCubeSolver-0.11.0-win-x64.exe'), size: 0 }] }, 'exe', 'x64'), null);
  assert.equal(update.pickAsset({}, 'exe'), null);
  assert.equal(update.pickAsset(null, 'exe'), null);
});

// A stand-in for fetch: answers from a list, notes what it was asked.
function fakeFetch(answers) {
  const asked = [];
  const fn = async (url, init) => {
    asked.push({ url, headers: init.headers });
    const a = answers.shift();
    if (a instanceof Error) throw a;
    const headers = new Map(Object.entries(a.headers || {}));
    return { status: a.status, ok: a.status >= 200 && a.status < 300, headers: { get: (k) => headers.get(k) ?? null },
      json: async () => (typeof a.body === 'string' ? JSON.parse(a.body) : a.body) };
  };
  fn.asked = asked;
  return fn;
}

test('asking GitHub: found, unchanged, rate limited, offline, nonsense', async () => {
  const body = { tag_name: 'v0.11.0', html_url: 'https://github.com/hero-999-dev/rubik-cube-solver/releases/tag/v0.11.0', assets: [] };
  const memo = {};
  const fetch = fakeFetch([
    { status: 200, body, headers: { etag: '"e1"' } },
    { status: 304 },
    { status: 403, headers: { 'x-ratelimit-reset': String(Math.floor(Date.now() / 1000) + 600), 'x-ratelimit-remaining': '0' } },
  ]);
  const first = await update.latest({ fetch, memo });
  assert.equal(first.version, '0.11.0');
  assert.equal(first.page, body.html_url);
  assert.equal(fetch.asked[0].url, update.LATEST);
  assert.ok(fetch.asked[0].headers['User-Agent']);
  // The second asks with the ETag; a 304 keeps what was found.
  assert.equal((await update.latest({ fetch, memo })).version, '0.11.0');
  assert.equal(fetch.asked[1].headers['If-None-Match'], '"e1"');
  // Rate limited: what was known stays, and GitHub is not asked again before the reset.
  assert.equal((await update.latest({ fetch, memo })).version, '0.11.0');
  assert.ok(memo.until > Date.now());
  assert.equal((await update.latest({ fetch, memo })).version, '0.11.0');
  assert.equal(fetch.asked.length, 3);

  assert.equal(await update.latest({ fetch: fakeFetch([new Error('getaddrinfo ENOTFOUND api.github.com')]) }), null);
  assert.equal(await update.latest({ fetch: fakeFetch([{ status: 500, body: {} }]) }), null);
  assert.equal(await update.latest({ fetch: fakeFetch([{ status: 200, body: 'not json' }]) }), null);
  assert.equal(await update.latest({ fetch: fakeFetch([{ status: 200, body: { tag_name: 'nightly' } }]) }), null);
  assert.equal(await update.latest({ fetch: fakeFetch([{ status: 200, body: { tag_name: 'v9.0.0', prerelease: true } }]) }), null);
  // A release page that is not https is not opened: the project's own page instead.
  assert.equal((await update.latest({ fetch: fakeFetch([{ status: 200, body: { tag_name: '1.0.0', html_url: 'javascript:x' } }]) })).page, update.PAGE);
  const r429 = {};
  await update.latest({ fetch: fakeFetch([{ status: 429, headers: { 'retry-after': '120' } }]), memo: r429 });
  assert.ok(r429.until > Date.now() + 100000);
  // A server that never answers is given up on.
  assert.equal(await update.latest({ fetch: (url, init) => new Promise((resolve, reject) => {
    init.signal.addEventListener('abort', () => reject(new Error('aborted')));
  }), timeoutMs: 50 }), null);
});

test('a download is checked: size, sha256 digest, kind of program', async () => {
  const dir = tmp();
  try {
    const file = path.join(dir, 'f.exe');
    fs.writeFileSync(file, EXE);
    const good = { size: EXE.length, digest: 'sha256:' + sha(EXE) };
    assert.equal(await update.verify(file, good, 'exe'), sha(EXE));
    assert.equal(await update.verify(file, { size: EXE.length }, 'exe'), sha(EXE)); // no digest: size alone
    await assert.rejects(update.verify(file, { ...good, size: EXE.length + 1 }, 'exe'), (e) => e.code === 'verify' && /size/.test(e.message));
    await assert.rejects(update.verify(file, { ...good, digest: 'sha256:' + '0'.repeat(64) }, 'exe'), (e) => e.code === 'verify' && /sha256/.test(e.message));
    await assert.rejects(update.verify(file, good, 'appimage'), (e) => e.code === 'verify');
    fs.writeFileSync(file, Buffer.from('not a program at all'));
    await assert.rejects(update.verify(file, { size: 20 }, 'exe'), (e) => e.code === 'verify');
    assert.equal(update.wantedSha({ digest: 'SHA256:AB' }), null);
    assert.equal(update.wantedSha({ digest: 'sha256:' + 'A'.repeat(64) }), 'a'.repeat(64));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

// A local server for the downloads: /good the file, /short half of it then the end, /bad other bytes.
async function server() {
  const srv = http.createServer((req, res) => {
    if (req.url === '/good') { res.writeHead(200, { 'content-length': EXE.length }); res.end(EXE); return; }
    if (req.url === '/bad') { const other = Buffer.from(EXE); other[1000] ^= 1; res.end(other); return; }
    if (req.url === '/short') { res.write(EXE.subarray(0, 5000)); res.end(); return; }
    res.writeHead(404); res.end();
  });
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  return { url: 'http://127.0.0.1:' + srv.address().port, close: () => new Promise((r) => srv.close(r)) };
}

test('downloading beside the running file, with progress; a failure leaves nothing', async () => {
  const dir = tmp(), srv = await server();
  try {
    const file = path.join(dir, 'RubikCubeSolver-0.10.0-win-x64.exe');
    fs.writeFileSync(file, 'old');
    const asset = (p) => ({ name: 'RubikCubeSolver-0.11.0-win-x64.exe', size: EXE.length, digest: 'sha256:' + sha(EXE), browser_download_url: srv.url + p });
    const seen = [];
    const part = await update.download({ fetch, asset: asset('/good'), file, kind: 'exe', onProgress: (got, total) => seen.push([got, total]) });
    assert.equal(part, update.partOf(file));
    assert.equal(sha(fs.readFileSync(part)), sha(EXE));
    assert.deepEqual(seen.at(-1), [EXE.length, EXE.length]);
    assert.deepEqual(seen[0], [0, EXE.length]);
    fs.rmSync(part);
    for (const [p, code] of [['/bad', 'verify'], ['/short', 'network'], ['/missing', 'network']]) {
      await assert.rejects(update.download({ fetch, asset: asset(p), file, kind: 'exe' }), (e) => e.code === code, p);
      assert.equal(fs.existsSync(update.partOf(file)), false, p);
    }
    await assert.rejects(update.download({ fetch, asset: { ...asset('/good'), browser_download_url: 'http://127.0.0.1:1/x' }, file, kind: 'exe' }), (e) => e.code === 'network');
    assert.equal(fs.readFileSync(file, 'utf8'), 'old');
  } finally {
    await srv.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

// A stand-in for child_process.spawn: 'spawn' or 'error' a moment later.
function fakeSpawn(fails) {
  const calls = [];
  const fn = (file, args, opts) => {
    calls.push({ file, args, opts, content: fs.readFileSync(file) });
    const child = new EventEmitter();
    child.unref = () => { child.unrefed = true; };
    setTimeout(() => (fails ? child.emit('error', Object.assign(new Error('spawn EACCES'), { code: 'EACCES' })) : child.emit('spawn')), 5);
    return child;
  };
  fn.calls = calls;
  return fn;
}

test('replacing the running file: old one aside, new one in its place and started; put back on failure', async () => {
  const dir = tmp();
  try {
    const file = path.join(dir, 'RubikCubeSolver-0.10.0-win-x64.exe'), part = update.partOf(file);
    fs.writeFileSync(file, 'old');
    fs.writeFileSync(part, EXE);
    const spawn = fakeSpawn(false);
    const env = { PATH: 'p', PORTABLE_EXECUTABLE_FILE: file, PORTABLE_EXECUTABLE_DIR: dir, APPIMAGE: 'x', KEEP: '1' };
    const child = await update.replace({ file, part, spawn, env, platform: 'win32' });
    assert.equal(child.unrefed, true);
    assert.equal(sha(fs.readFileSync(file)), sha(EXE));
    assert.equal(fs.readFileSync(update.asideOf(file), 'utf8'), 'old');
    assert.equal(fs.existsSync(part), false);
    assert.equal(spawn.calls[0].file, file);
    assert.equal(sha(spawn.calls[0].content), sha(EXE)); // the new one is what starts
    assert.equal(spawn.calls[0].opts.detached, true);
    assert.deepEqual(Object.keys(spawn.calls[0].opts.env).sort(), ['KEEP', 'PATH']);
    // The next start clears the old copy.
    assert.deepEqual(await update.cleanLeftovers(file, { waitMs: 10 }), [update.asideOf(file)]);
    assert.equal(fs.existsSync(update.asideOf(file)), false);
    assert.deepEqual(await update.cleanLeftovers(null), []);

    // The new one does not start: the old one is back under its name, nothing else is left.
    fs.writeFileSync(file, 'old');
    fs.writeFileSync(part, EXE);
    await assert.rejects(update.replace({ file, part, spawn: fakeSpawn(true), env, platform: 'win32' }), (e) => e.code === 'start');
    assert.equal(fs.readFileSync(file, 'utf8'), 'old');
    assert.deepEqual(fs.readdirSync(dir), [path.basename(file)]);
    // spawn itself throws: the same.
    fs.writeFileSync(part, EXE);
    await assert.rejects(update.replace({ file, part, spawn: () => { throw new Error('no'); }, env, platform: 'win32' }), (e) => e.code === 'start');
    assert.equal(fs.readFileSync(file, 'utf8'), 'old');
    assert.deepEqual(fs.readdirSync(dir), [path.basename(file)]);
    // The file to replace is gone: nothing is touched but the download, which goes.
    fs.writeFileSync(part, EXE);
    await assert.rejects(update.replace({ file: path.join(dir, 'gone.exe'), part, spawn: fakeSpawn(false), env, platform: 'win32' }), (e) => e.code === 'write');
    assert.deepEqual(fs.readdirSync(dir), [path.basename(file)]);
    // A broken-off download from an earlier run is cleared at start too.
    fs.writeFileSync(part, 'half');
    assert.deepEqual(await update.cleanLeftovers(file, { waitMs: 10 }), [part]);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
