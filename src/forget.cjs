// The app keeps no chat history. This takes away what a conversation left on disk: the app's own chat
// folder (photos, the last message) and what each AI tool wrote for its sessions in that folder. Only
// what belongs to the chat folder is touched: a tool's records are matched by their working folder
// (exactly that folder, never a folder below or beside it) or by a session id the app itself used.
// Rows in a tool's shared database go one by one (WHERE id = ?); nothing else in it is changed.
// Synchronous, so it also runs while the app quits. No Electron in here: tested from plain node.
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL, fileURLToPath } = require('node:url');

let DatabaseSync = null;
try { ({ DatabaseSync } = require('node:sqlite')); } catch { /* an old runtime: the databases are left */ }

const WIN = process.platform === 'win32';

// The same folder? Windows long-path prefixes, slashes, a trailing separator and (on Windows and
// macOS) letter case do not count.
function norm(p) {
  if (typeof p !== 'string' || !p.trim()) return null;
  let s = p.trim().replace(/^\\\\\?\\(UNC\\)?/, (all, unc) => (unc ? '\\\\' : ''));
  s = path.resolve(s).replace(/[\\/]+$/, '');
  return WIN || process.platform === 'darwin' ? s.toLowerCase() : s;
}
const same = (a, b) => { const x = norm(a); return !!x && x === norm(b); };

// ---------- how each tool names a folder after the working folder ----------
// Claude Code: every character that is not a letter or digit becomes '-'.
const claudeName = (cwd) => cwd.replace(/[^a-zA-Z0-9]/g, '-');
// Cursor Agent's transcripts: every run of such characters becomes one '-', none at the ends.
const cursorName = (cwd) => cwd.replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-+|-+$/g, '');
// Cursor Agent's chats: the md5 of the folder.
const cursorHash = (cwd) => crypto.createHash('md5').update(path.resolve(cwd)).digest('hex');
// Grok Build: the folder, url-encoded.
const grokName = (cwd) => encodeURIComponent(cwd);
// Antigravity: the folder as a file:// URI.
const fileUri = (cwd) => pathToFileURL(path.resolve(cwd)).href;
function uriPath(uri) {
  try { return fileURLToPath(uri); } catch { return null; }
}

// ---------- small helpers that note what they did ----------
function report() { return { removed: [], rows: {}, failed: [] }; }
function rm(out, p) {
  if (!p || !fs.existsSync(p)) return;
  try {
    fs.rmSync(p, { recursive: true, force: true, maxRetries: 4, retryDelay: 150 });
    out.removed.push(p);
  } catch (err) { out.failed.push(p + ': ' + err.code); }
}
const list = (dir) => { try { return fs.readdirSync(dir, { withFileTypes: true }); } catch { return []; } };
const read = (file) => { try { return fs.readFileSync(file, 'utf8'); } catch { return null; } };
const json = (file) => { try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return null; } };
// Databases a tool numbers by version (state_5.sqlite, later state_6.sqlite …).
const numbered = (dir, stem) => list(dir).filter((e) => e.isFile() && new RegExp('^' + stem + '_\\d+\\.sqlite$').test(e.name)).map((e) => path.join(dir, e.name));

// Opens a tool's database (another process may have it open: SQLite waits for its turn), runs fn,
// closes it. fn gets the database and has(table, column).
function withDb(out, file, fn) {
  if (!DatabaseSync || !fs.existsSync(file)) return;
  let db;
  try {
    db = new DatabaseSync(file);
    db.exec('PRAGMA busy_timeout = 4000');
    const cols = new Map();
    const has = (table, col) => {
      if (!cols.has(table)) {
        let names = [];
        try { names = db.prepare('SELECT name FROM pragma_table_info(?)').all(table).map((r) => r.name); } catch { /* no such table */ }
        cols.set(table, new Set(names));
      }
      return col ? cols.get(table).has(col) : cols.get(table).size > 0;
    };
    fn(db, has);
  } catch (err) {
    out.failed.push(file + ': ' + (err.code || err.message));
  } finally {
    try { if (db) db.close(); } catch { /* closed */ }
  }
}
// DELETE FROM table WHERE col = ? for each value; the count goes into the report under file:table.
function del(out, db, has, file, table, col, values) {
  if (!values.length || !has(table, col)) return;
  const stmt = db.prepare('DELETE FROM "' + table + '" WHERE "' + col + '" = ?');
  let n = 0;
  for (const v of values) n += Number(stmt.run(v).changes || 0);
  if (n) out.rows[path.basename(file) + ':' + table] = (out.rows[path.basename(file) + ':' + table] || 0) + n;
}
// Every table of a database that has this column (FTS shadow tables left to their own table).
function tablesWith(db, has, col) {
  const names = db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'").all().map((r) => r.name);
  const shadows = new Set(names.filter((n) => names.some((m) => m !== n && /^(.+)_(data|idx|content|docsize|config)$/.test(n) && n.startsWith(m + '_'))));
  return names.filter((n) => !shadows.has(n) && has(n, col));
}

// ---------- each tool ----------
// o: { cwd, home, env, ids: [session ids the app used with this tool] }
const TOOLS = {
  claude(o, out) {
    const base = o.env.CLAUDE_CONFIG_DIR || path.join(o.home, '.claude');
    // Every transcript of the chat folder lies in one folder named after it.
    rm(out, path.join(base, 'projects', claudeName(o.cwd)));
    // A very long path is cut and given a hash: such a folder goes when its transcripts say they are ours.
    const name = claudeName(o.cwd);
    if (name.length > 200) {
      for (const e of list(path.join(base, 'projects'))) {
        if (!e.isDirectory() || !e.name.startsWith(name.slice(0, 200))) continue;
        const dir = path.join(base, 'projects', e.name);
        const first = list(dir).find((f) => f.name.endsWith('.jsonl'));
        const line = first && (read(path.join(dir, first.name)) || '').split('\n').find((l) => l.includes('"cwd"'));
        try { if (line && same(JSON.parse(line).cwd, o.cwd)) rm(out, dir); } catch { /* not ours */ }
      }
    }
    // The note a running process leaves (sessions/<pid>.json and its keys), when it is one of ours.
    for (const e of list(path.join(base, 'sessions'))) {
      if (!/^\d+\.json$/.test(e.name)) continue;
      const note = json(path.join(base, 'sessions', e.name));
      if (!note || !(same(note.cwd, o.cwd) || o.ids.includes(note.sessionId))) continue;
      const pid = e.name.split('.')[0];
      for (const f of list(path.join(base, 'sessions'))) if (f.name === pid + '.json' || f.name.startsWith(pid + '.')) rm(out, path.join(base, 'sessions', f.name));
    }
  },

  codex(o, out) {
    const base = o.env.CODEX_HOME || path.join(o.home, '.codex');
    const ids = new Set(o.ids), rollouts = new Set();
    for (const file of numbered(base, 'state')) {
      withDb(out, file, (db, has) => {
        if (!has('threads', 'cwd')) return;
        for (const r of db.prepare('SELECT id, cwd, rollout_path FROM threads').all())
          if (same(r.cwd, o.cwd) || ids.has(r.id)) { ids.add(r.id); if (r.rollout_path) rollouts.add(r.rollout_path); }
        const all = [...ids];
        for (const t of tablesWith(db, has, 'thread_id')) del(out, db, has, file, t, 'thread_id', all);
        del(out, db, has, file, 'thread_spawn_edges', 'parent_thread_id', all);
        del(out, db, has, file, 'thread_spawn_edges', 'child_thread_id', all);
        del(out, db, has, file, 'session_model_ids', 'session_id', all);
        del(out, db, has, file, 'threads', 'id', all);
      });
    }
    const all = [...ids];
    // Its second copy of every turn, and its log lines of those threads.
    for (const file of [...numbered(base, 'thread_history'), ...numbered(base, 'logs')])
      withDb(out, file, (db, has) => { for (const t of tablesWith(db, has, 'thread_id')) del(out, db, has, file, t, 'thread_id', all); });
    // The transcripts (rollout-<time>-<thread id>.jsonl, later packed to .jsonl.zst).
    for (const r of rollouts) for (const p of new Set([r, r + '.zst', r.replace(/\.zst$/, '')])) rm(out, p.replace(/^\\\\\?\\/, ''));
    if (all.length) {
      const walk = (dir, depth) => {
        for (const e of list(dir)) {
          const full = path.join(dir, e.name);
          if (e.isDirectory() && depth < 4) walk(full, depth + 1);
          else if (e.isFile() && /^rollout-.*\.jsonl(\.zst)?$/.test(e.name) && all.some((id) => e.name.includes(id))) rm(out, full);
        }
      };
      walk(path.join(base, 'sessions'), 0);
      walk(path.join(base, 'archived_sessions'), 0);
    }
  },

  copilot(o, out) {
    const base = o.env.COPILOT_HOME || path.join(o.home, '.copilot');
    const ids = new Set(o.ids);
    const state = path.join(base, 'session-state');
    for (const e of list(state)) {
      if (!e.isDirectory()) continue;
      const m = /^cwd:\s*(.+?)\s*$/m.exec(read(path.join(state, e.name, 'workspace.yaml')) || '');
      if (m && same(m[1].replace(/^(['"])(.*)\1$/, '$2'), o.cwd)) ids.add(e.name);
    }
    const store = path.join(base, 'session-store.db');
    withDb(out, store, (db, has) => {
      if (has('sessions', 'cwd')) for (const r of db.prepare('SELECT id, cwd FROM sessions').all()) if (same(r.cwd, o.cwd)) ids.add(r.id);
      const all = [...ids];
      for (const t of tablesWith(db, has, 'session_id')) del(out, db, has, store, t, 'session_id', all);
      del(out, db, has, store, 'sessions', 'id', all);
    });
    for (const id of ids) if (/^[\w-]+$/.test(id)) rm(out, path.join(state, id));
  },

  grok(o, out) {
    const base = o.env.GROK_HOME || path.join(o.home, '.grok');
    const sessions = path.join(base, 'sessions'), ids = new Set(o.ids);
    const ours = [path.join(sessions, grokName(o.cwd))];
    // A path too long for a folder name gets a short name and a .cwd file saying what it stands for.
    for (const e of list(sessions)) if (e.isDirectory() && same((read(path.join(sessions, e.name, '.cwd')) || '').trim(), o.cwd)) ours.push(path.join(sessions, e.name));
    for (const dir of new Set(ours)) {
      for (const e of list(dir)) if (e.isDirectory()) ids.add(e.name);
      rm(out, dir); // its sessions and its prompt_history.jsonl
    }
    // The search index (its own triggers take the full-text rows along).
    const index = path.join(sessions, 'session_search.sqlite');
    withDb(out, index, (db, has) => {
      if (has('session_docs', 'cwd')) for (const r of db.prepare('SELECT session_id, cwd FROM session_docs').all()) if (same(r.cwd, o.cwd)) ids.add(r.session_id);
      del(out, db, has, index, 'session_docs', 'session_id', [...ids]);
    });
  },

  vibe(o, out) {
    // The app points Vibe's session log into its own chat folder (see clis.cjs); this is for what was
    // written before, or by a Vibe that does not know that setting.
    const base = o.env.VIBE_HOME || path.join(o.home, '.vibe');
    const logs = path.join(base, 'logs', 'session'), unified = path.join(logs, 'unified');
    const ids = new Set(o.ids);
    for (const e of list(unified)) {
      if (!e.isDirectory()) continue;
      const meta = json(path.join(unified, e.name, 'meta.json')) || {};
      if (same(meta.origin_directory || meta.cwd, o.cwd) || ids.has(e.name)) { ids.add(e.name); rm(out, path.join(unified, e.name)); }
    }
    for (const e of list(logs)) {
      if (!e.isDirectory() || !e.name.startsWith('session_')) continue;
      const meta = json(path.join(logs, e.name, 'meta.json')) || {};
      const env = meta.environment || {};
      if (same(meta.origin_directory || meta.cwd || env.working_directory, o.cwd) || [...ids].some((id) => id.startsWith(e.name.slice(-8)))) rm(out, path.join(logs, e.name));
    }
    if (!ids.size) return;
    // Its index of sessions and its "continue here" pointers name them too.
    const indexFile = path.join(unified, '.session-index.json');
    const index = json(indexFile);
    if (index && Array.isArray(index.entries)) {
      const kept = index.entries.filter((en) => !ids.has(en && en.identity && en.identity.session_id));
      if (kept.length !== index.entries.length) {
        try { fs.writeFileSync(indexFile, JSON.stringify({ ...index, entries: kept })); out.rows['.session-index.json'] = index.entries.length - kept.length; } catch (err) { out.failed.push(indexFile + ': ' + err.code); }
      }
    }
    for (const e of list(path.join(logs, 'continue-pointers'))) {
      const p = path.join(logs, 'continue-pointers', e.name);
      if (ids.has((read(p) || '').trim())) rm(out, p);
    }
  },

  agy(o, out) {
    const base = path.join(o.home, '.gemini', 'antigravity-cli');
    const ids = new Set(o.ids);
    const summaries = path.join(base, 'conversation_summaries.db');
    const purge = (file) => withDb(out, file, (db, has) => {
      if (has('conversation_summaries', 'workspace_uris'))
        for (const r of db.prepare('SELECT conversation_id, workspace_uris FROM conversation_summaries').all()) {
          let uris = [];
          try { uris = JSON.parse(r.workspace_uris); } catch { /* none */ }
          // Only a conversation of the chat folder alone; one with other folders as well is not the app's.
          if (Array.isArray(uris) && uris.length === 1 && same(uriPath(uris[0]), o.cwd)) ids.add(r.conversation_id);
        }
      const all = [...ids];
      del(out, db, has, file, 'conversation_summaries', 'conversation_id', all);
      del(out, db, has, file, 'conversations_fts', 'conversation_id', all);
      del(out, db, has, file, 'conversation_parents', 'conversation_id', all);
      del(out, db, has, file, 'conversation_parents', 'parent_id', all);
    });
    purge(summaries);
    // The IDE's own list can hold a row of a conversation the CLI had: only those ids go there.
    if (ids.size) withDb(out, path.join(o.home, '.gemini', 'antigravity', 'conversation_summaries.db'), (db, has) => {
      const file = path.join(o.home, '.gemini', 'antigravity', 'conversation_summaries.db');
      del(out, db, has, file, 'conversation_summaries', 'conversation_id', [...ids]);
      del(out, db, has, file, 'conversations_fts', 'conversation_id', [...ids]);
    });
    for (const id of ids) {
      if (!/^[\w-]+$/.test(id)) continue;
      for (const suffix of ['.db', '.db-wal', '.db-shm']) rm(out, path.join(base, 'conversations', id + suffix));
      rm(out, path.join(base, 'brain', id));
      rm(out, path.join(base, 'annotations', id + '.pbtxt'));
    }
  },

  cursor(o, out) {
    const config = o.env.CURSOR_CONFIG_DIR || (o.env.XDG_CONFIG_HOME ? path.join(o.env.XDG_CONFIG_HOME, 'cursor') : path.join(o.home, '.cursor'));
    const data = o.env.CURSOR_DATA_DIR || path.join(o.home, '.cursor');
    rm(out, path.join(config, 'chats', cursorHash(o.cwd)));
    for (const e of list(path.join(config, 'chats'))) {
      if (!e.isDirectory()) continue;
      for (const c of list(path.join(config, 'chats', e.name))) {
        const meta = c.isDirectory() && json(path.join(config, 'chats', e.name, c.name, 'meta.json'));
        if (meta && (same(meta.cwd, o.cwd) || o.ids.includes(c.name))) rm(out, path.join(config, 'chats', e.name, c.name));
      }
    }
    rm(out, path.join(data, 'projects', cursorName(o.cwd)));
  },
};

// Everything of the chat folder: each tool's records of it, then the folder itself.
// ids: { claude: [...], codex: [...], … } the sessions the app used. Returns what was done, by tool.
function forget({ cwd, ids = {}, home = os.homedir(), env = process.env, keepFolder = false }) {
  const result = {};
  if (!norm(cwd)) return result;
  for (const [id, clean] of Object.entries(TOOLS)) {
    const out = report();
    try { clean({ cwd: path.resolve(cwd), home, env, ids: [...(ids[id] || [])].filter((s) => typeof s === 'string' && s) }, out); } catch (err) { out.failed.push(String(err.message || err)); }
    if (out.removed.length || Object.keys(out.rows).length || out.failed.length) result[id] = out;
  }
  const own = report();
  if (keepFolder) for (const e of list(cwd)) rm(own, path.join(cwd, e.name));
  else rm(own, cwd);
  if (own.removed.length || own.failed.length) result.app = own;
  return result;
}

// The sessions used in the chat folder, kept in it while the app runs, so a start after a crash
// knows them. The file goes with the folder.
const IDS_FILE = 'sessions.json';
function readIds(cwd) { const d = json(path.join(cwd, IDS_FILE)); return d && typeof d === 'object' ? d : {}; }
function writeIds(cwd, ids) {
  try { fs.mkdirSync(cwd, { recursive: true }); fs.writeFileSync(path.join(cwd, IDS_FILE), JSON.stringify(ids)); } catch { /* the folder scan finds them too */ }
}

// Each running copy of the app has its own chat folder under one root (chats/<pid>-<random>), with an
// owner file naming its process. A copy clears only its own folder; at start it also clears folders whose
// owner is gone (a copy that crashed). A folder whose owner still runs is never touched, so two copies open
// at once keep their conversations apart. A folder without an owner file is left for a minute, in case
// its copy is just starting.
const OWNER_FILE = 'owner.json';
function isAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try { process.kill(pid, 0); return true; } catch (err) { return err.code === 'EPERM'; }
}
function claim(dir, pid = process.pid) {
  try {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, OWNER_FILE), JSON.stringify({ pid, at: Date.now() }));
  } catch { /* the chat still works; a later start may then clear this folder after a minute */ }
}
function orphans(root, own, { alive = isAlive, now = Date.now(), grace = 60000 } = {}) {
  const out = [];
  for (const e of list(root)) {
    if (!e.isDirectory()) continue;
    const dir = path.join(root, e.name);
    if (same(dir, own)) continue;
    const owner = json(path.join(dir, OWNER_FILE));
    if (owner && typeof owner === 'object') { if (!alive(owner.pid)) out.push(dir); continue; }
    let age = 0;
    try { age = now - fs.statSync(dir).mtimeMs; } catch { continue; }
    if (age > grace) out.push(dir);
  }
  return out;
}
// Clears every orphaned chat folder under root (with each tool's records of it). Returns { dir: result }.
function sweep(root, own, opts = {}) {
  const done = {};
  for (const dir of orphans(root, own, opts)) {
    try { done[dir] = forget({ cwd: dir, ids: readIds(dir), ...(opts.home ? { home: opts.home } : {}), ...(opts.env ? { env: opts.env } : {}) }); } catch (err) { done[dir] = { error: String(err.message || err) }; }
  }
  return done;
}

module.exports = { forget, readIds, writeIds, claim, orphans, sweep, isAlive, same, norm, claudeName, cursorName, cursorHash, grokName, fileUri, uriPath, TOOLS };
