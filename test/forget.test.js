import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import forget from '../src/forget.cjs';

// A home folder with what each tool writes, for the app's chat folder and for others beside it.
function world() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rcs-forget-'));
  const home = path.join(root, 'home');
  const cwd = path.join(root, 'App Data', 'rubik-cube-solver', 'chat');
  const others = [path.join(root, 'App Data', 'rubik-cube-solver', 'chat2'), path.join(root, 'App Data', 'rubik-cube-solver'),
    path.join(cwd, 'below'), path.join(root, 'work', 'project')];
  const put = (file, text) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); return file; };
  const db = (file, sql) => { fs.mkdirSync(path.dirname(file), { recursive: true }); const d = new DatabaseSync(file); d.exec(sql); return d; };
  const H = (...p) => path.join(home, ...p);
  put(path.join(cwd, 'photos', '1.jpg'), 'jpg');
  put(path.join(cwd, 'message.txt'), 'the last message');
  put(path.join(cwd, 'vibe-sessions', 'x', 'meta.json'), '{}');

  // Claude Code
  put(H('.claude', 'projects', forget.claudeName(cwd), 'c-ours.jsonl'), JSON.stringify({ cwd }) + '\n');
  for (const o of others) put(H('.claude', 'projects', forget.claudeName(o), 'c-other.jsonl'), JSON.stringify({ cwd: o }) + '\n');
  put(H('.claude', 'sessions', '111.json'), JSON.stringify({ pid: 111, sessionId: 'c-ours', cwd }));
  put(H('.claude', 'sessions', '111.abc.key'), 'k');
  put(H('.claude', 'sessions', '222.json'), JSON.stringify({ pid: 222, sessionId: 'c-other', cwd: others[3] }));
  put(H('.claude', 'history.jsonl'), JSON.stringify({ display: 'mine', project: others[3] }) + '\n');

  // Codex: the thread list (cwd with the long-path prefix), its second copy, logs, the rollouts
  const ours = put(H('.codex', 'sessions', '2026', '12', '12', 'rollout-2026-12-12T10-00-00-x-ours.jsonl.zst'), 'z');
  const known = put(H('.codex', 'sessions', '2026', '12', '11', 'rollout-2026-12-11T10-00-00-x-known.jsonl'), 'j');
  const theirs = put(H('.codex', 'sessions', '2026', '12', '12', 'rollout-2026-12-12T09-00-00-x-other.jsonl'), 'j');
  let d = db(H('.codex', 'state_5.sqlite'), `CREATE TABLE threads (id TEXT PRIMARY KEY, rollout_path TEXT NOT NULL, cwd TEXT NOT NULL, title TEXT);
    CREATE TABLE thread_dynamic_tools (thread_id TEXT, position INTEGER);
    CREATE TABLE thread_spawn_edges (parent_thread_id TEXT, child_thread_id TEXT PRIMARY KEY, status TEXT);`);
  d.prepare('INSERT INTO threads VALUES (?, ?, ?, ?)').run('x-ours', ours.replace(/\.zst$/, ''), '\\\\?\\' + cwd, 'hi');
  d.prepare('INSERT INTO threads VALUES (?, ?, ?, ?)').run('x-other', theirs, others[0], 'theirs');
  d.prepare('INSERT INTO threads VALUES (?, ?, ?, ?)').run('x-parent', theirs, others[1], 'theirs');
  d.exec("INSERT INTO thread_dynamic_tools VALUES ('x-ours', 0), ('x-other', 0); INSERT INTO thread_spawn_edges VALUES ('x-ours', 'x-child', 'done')");
  d.close();
  d = db(H('.codex', 'thread_history_1.sqlite'), 'CREATE TABLE thread_items (thread_id TEXT, item_json TEXT)');
  d.exec("INSERT INTO thread_items VALUES ('x-ours', 'q'), ('x-known', 'q'), ('x-other', 'q')");
  d.close();
  d = db(H('.codex', 'logs_2.sqlite'), 'CREATE TABLE logs (id INTEGER PRIMARY KEY, thread_id TEXT, feedback_log_body TEXT)');
  d.exec("INSERT INTO logs (thread_id) VALUES ('x-ours'), (NULL), ('x-other')");
  d.close();

  // Copilot: a session folder per session, and the shared store with a full-text index
  put(H('.copilot', 'session-state', 'p-ours', 'workspace.yaml'), 'id: p-ours\ncwd: ' + cwd + '\n');
  put(H('.copilot', 'session-state', 'p-quoted', 'workspace.yaml'), 'cwd: "' + cwd + '"\n');
  put(H('.copilot', 'session-state', 'p-other', 'workspace.yaml'), 'cwd: ' + others[0] + '\n');
  d = db(H('.copilot', 'session-store.db'), `CREATE TABLE sessions (id TEXT PRIMARY KEY, cwd TEXT);
    CREATE TABLE turns (id INTEGER PRIMARY KEY, session_id TEXT, user_message TEXT);
    CREATE VIRTUAL TABLE search_index USING fts5(content, session_id UNINDEXED);`);
  d.exec(`INSERT INTO sessions VALUES ('p-ours', '${cwd}'), ('p-db', '${cwd.toUpperCase()}'), ('p-other', '${others[0]}');
    INSERT INTO turns (session_id, user_message) VALUES ('p-ours', 'a'), ('p-db', 'b'), ('p-other', 'c');
    INSERT INTO search_index VALUES ('a', 'p-ours'), ('c', 'p-other');`);
  d.close();

  // Grok: a folder per working folder, a long one under a short name with a .cwd file, the index
  put(H('.grok', 'sessions', forget.grokName(cwd), 'g-ours', 'chat_history.jsonl'), 'q');
  put(H('.grok', 'sessions', forget.grokName(cwd), 'prompt_history.jsonl'), 'q');
  put(H('.grok', 'sessions', 'short-abc123', '.cwd'), cwd);
  put(H('.grok', 'sessions', 'short-abc123', 'g-long', 'chat_history.jsonl'), 'q');
  for (const o of others) put(H('.grok', 'sessions', forget.grokName(o), 'g-other', 'chat_history.jsonl'), 'q');
  d = db(H('.grok', 'sessions', 'session_search.sqlite'), `CREATE TABLE session_docs (session_id TEXT PRIMARY KEY, cwd TEXT NOT NULL, title TEXT NOT NULL, content TEXT NOT NULL);
    CREATE VIRTUAL TABLE session_docs_fts USING fts5(title, content, content='session_docs', content_rowid='rowid');
    CREATE TRIGGER session_docs_ad AFTER DELETE ON session_docs BEGIN
      INSERT INTO session_docs_fts(session_docs_fts, rowid, title, content) VALUES ('delete', old.rowid, old.title, old.content); END;
    CREATE TRIGGER session_docs_ai AFTER INSERT ON session_docs BEGIN
      INSERT INTO session_docs_fts(rowid, title, content) VALUES (new.rowid, new.title, new.content); END;`);
  d.exec(`INSERT INTO session_docs VALUES ('g-ours', '${cwd}', 'cube', 'solve my cube'), ('g-other', '${others[0]}', 'x', 'other words')`);
  d.close();

  // Vibe: what it wrote before its log was pointed into the chat folder
  put(H('.vibe', 'logs', 'session', 'unified', 'v-ours', 'meta.json'), JSON.stringify({ origin_directory: cwd }));
  put(H('.vibe', 'logs', 'session', 'unified', 'v-other', 'meta.json'), JSON.stringify({ origin_directory: others[0] }));
  put(H('.vibe', 'logs', 'session', 'unified', '.session-index.json'), JSON.stringify({ catalog_version: 1, entries: [
    { identity: { session_id: 'v-ours' } }, { identity: { session_id: 'v-other' } }] }));
  put(H('.vibe', 'logs', 'session', 'continue-pointers', 'h1'), 'v-ours\n');
  put(H('.vibe', 'logs', 'session', 'continue-pointers', 'h2'), 'v-other\n');
  put(H('.vibe', 'logs', 'session', 'session_20261015_001220_be94b690', 'meta.json'), JSON.stringify({ environment: { working_directory: cwd } }));
  put(H('.vibe', 'logs', 'session', 'session_20261016_001220_aaaaaaaa', 'meta.json'), JSON.stringify({ environment: { working_directory: others[3] } }));

  // Antigravity
  const agy = (...p) => H('.gemini', 'antigravity-cli', ...p);
  d = db(agy('conversation_summaries.db'), `CREATE TABLE conversation_summaries (conversation_id text, workspace_uris text NOT NULL);
    CREATE VIRTUAL TABLE conversations_fts USING fts5(conversation_id UNINDEXED, body);
    CREATE TABLE conversation_parents (conversation_id TEXT PRIMARY KEY, parent_id TEXT NOT NULL) WITHOUT ROWID;`);
  const ins = d.prepare('INSERT INTO conversation_summaries VALUES (?, ?)');
  ins.run('a-ours', JSON.stringify([forget.fileUri(cwd)]));
  ins.run('a-other', JSON.stringify([forget.fileUri(others[0])]));
  ins.run('a-both', JSON.stringify([forget.fileUri(cwd), forget.fileUri(others[3])]));
  d.exec("INSERT INTO conversations_fts VALUES ('a-ours', 'my words'), ('a-other', 'their words')");
  d.close();
  for (const id of ['a-ours', 'a-other']) {
    put(agy('conversations', id + '.db'), 'db');
    put(agy('brain', id, 'x.md'), 'b');
    put(agy('annotations', id + '.pbtxt'), 'a');
  }

  // Cursor Agent
  put(H('.cursor', 'chats', forget.cursorHash(cwd), 'k-ours', 'meta.json'), JSON.stringify({ cwd }));
  put(H('.cursor', 'chats', forget.cursorHash(others[0]), 'k-other', 'meta.json'), JSON.stringify({ cwd: others[0] }));
  put(H('.cursor', 'projects', forget.cursorName(cwd), 'agent-transcripts', 'k-ours', 'k-ours.jsonl'), 'q');
  put(H('.cursor', 'projects', forget.cursorName(others[0]), 'agent-transcripts', 'k-other', 'k-other.jsonl'), 'q');

  return { root, home, cwd, others, H, known, theirs };
}
const exists = (p) => fs.existsSync(p);
const rows = (file, sql) => { const d = new DatabaseSync(file); try { return d.prepare(sql).all(); } finally { d.close(); } };

test('the names tools give a working folder', () => {
  assert.equal(forget.claudeName('C:\\Users\\a\\AppData\\Roaming\\rubik-cube-solver\\chat'), 'C--Users-a-AppData-Roaming-rubik-cube-solver-chat');
  assert.equal(forget.cursorName('C:\\Users\\a\\AppData\\Roaming\\Rubik Cube Solver\\chat'), 'C-Users-a-AppData-Roaming-Rubik-Cube-Solver-chat');
  assert.equal(forget.grokName('C:\\Users\\a\\chat'), 'C%3A%5CUsers%5Ca%5Cchat');
  if (process.platform === 'win32') {
    assert.equal(forget.fileUri('C:\\Users\\a\\Rubik Cube Solver\\chat'), 'file:///C:/Users/a/Rubik%20Cube%20Solver/chat');
    assert.ok(forget.same('\\\\?\\C:\\Users\\A\\chat\\', 'c:/users/a/chat'));
  }
  assert.equal(forget.same(path.resolve('/x/chat'), path.resolve('/x/chat2')), false);
  assert.equal(forget.same(path.resolve('/x/chat'), path.resolve('/x')), false);
  assert.equal(forget.same('', path.resolve('/x')), false);
  assert.ok(forget.same(forget.uriPath(forget.fileUri(path.resolve('/x/a b/chat'))), path.resolve('/x/a b/chat')));
});

test('everything of the chat folder goes, nothing of any other folder', () => {
  const w = world();
  try {
    const result = forget.forget({ cwd: w.cwd, ids: { codex: ['x-known'], claude: ['c-ours'] }, home: w.home, env: {} });
    const H = w.H;
    assert.equal(exists(w.cwd), false, 'the chat folder');
    for (const tool of ['claude', 'codex', 'copilot', 'grok', 'vibe', 'agy', 'cursor']) {
      assert.ok(result[tool], tool + ' did something');
      assert.deepEqual(result[tool].failed, [], tool);
    }

    assert.equal(exists(H('.claude', 'projects', forget.claudeName(w.cwd))), false);
    for (const o of w.others) assert.ok(exists(H('.claude', 'projects', forget.claudeName(o), 'c-other.jsonl')), o);
    assert.deepEqual(fs.readdirSync(H('.claude', 'sessions')), ['222.json']);
    assert.ok(exists(H('.claude', 'history.jsonl')));

    assert.deepEqual(rows(H('.codex', 'state_5.sqlite'), 'SELECT id FROM threads ORDER BY id').map((r) => r.id), ['x-other', 'x-parent']);
    assert.deepEqual(rows(H('.codex', 'state_5.sqlite'), 'SELECT thread_id FROM thread_dynamic_tools').map((r) => r.thread_id), ['x-other']);
    assert.deepEqual(rows(H('.codex', 'state_5.sqlite'), 'SELECT * FROM thread_spawn_edges'), []);
    assert.deepEqual(rows(H('.codex', 'thread_history_1.sqlite'), 'SELECT thread_id FROM thread_items').map((r) => r.thread_id), ['x-other']);
    assert.deepEqual(rows(H('.codex', 'logs_2.sqlite'), 'SELECT thread_id FROM logs').map((r) => r.thread_id), [null, 'x-other']);
    assert.equal(exists(H('.codex', 'sessions', '2026', '12', '12', 'rollout-2026-12-12T10-00-00-x-ours.jsonl.zst')), false);
    assert.equal(exists(w.known), false, 'a rollout of a session the app used');
    assert.ok(exists(w.theirs));

    assert.deepEqual(fs.readdirSync(H('.copilot', 'session-state')), ['p-other']);
    const store = H('.copilot', 'session-store.db');
    // p-db names our folder in capitals: the same folder on Windows and macOS, another one on Linux.
    const kept = process.platform === 'linux' ? ['p-db', 'p-other'] : ['p-other'];
    assert.deepEqual(rows(store, 'SELECT id FROM sessions ORDER BY 1').map((r) => r.id), kept);
    assert.deepEqual(rows(store, 'SELECT session_id FROM turns ORDER BY 1').map((r) => r.session_id), kept);
    assert.deepEqual(rows(store, "SELECT session_id FROM search_index WHERE search_index MATCH 'a OR c'").map((r) => r.session_id), ['p-other']);

    const grok = H('.grok', 'sessions');
    assert.equal(exists(path.join(grok, forget.grokName(w.cwd))), false);
    assert.equal(exists(path.join(grok, 'short-abc123')), false);
    for (const o of w.others) assert.ok(exists(path.join(grok, forget.grokName(o), 'g-other')), o);
    assert.deepEqual(rows(path.join(grok, 'session_search.sqlite'), 'SELECT session_id FROM session_docs').map((r) => r.session_id), ['g-other']);
    assert.deepEqual(rows(path.join(grok, 'session_search.sqlite'), "SELECT rowid FROM session_docs_fts WHERE session_docs_fts MATCH 'cube'"), []);

    const vibe = H('.vibe', 'logs', 'session');
    assert.deepEqual(fs.readdirSync(path.join(vibe, 'unified')).sort(), ['.session-index.json', 'v-other']);
    assert.deepEqual(JSON.parse(fs.readFileSync(path.join(vibe, 'unified', '.session-index.json'), 'utf8')).entries, [{ identity: { session_id: 'v-other' } }]);
    assert.deepEqual(fs.readdirSync(path.join(vibe, 'continue-pointers')), ['h2']);
    assert.equal(exists(path.join(vibe, 'session_20261015_001220_be94b690')), false);
    assert.ok(exists(path.join(vibe, 'session_20261016_001220_aaaaaaaa')));

    const agy = (...p) => H('.gemini', 'antigravity-cli', ...p);
    assert.deepEqual(rows(agy('conversation_summaries.db'), 'SELECT conversation_id FROM conversation_summaries ORDER BY 1').map((r) => r.conversation_id), ['a-both', 'a-other']);
    assert.deepEqual(rows(agy('conversation_summaries.db'), 'SELECT conversation_id FROM conversations_fts').map((r) => r.conversation_id), ['a-other']);
    for (const dir of ['conversations', 'brain', 'annotations']) assert.deepEqual(fs.readdirSync(agy(dir)).map((n) => n.replace(/\..*$/, '')), ['a-other'], dir);

    assert.deepEqual(fs.readdirSync(H('.cursor', 'chats')), [forget.cursorHash(w.others[0])]);
    assert.deepEqual(fs.readdirSync(H('.cursor', 'projects')), [forget.cursorName(w.others[0])]);

    // A second time finds nothing more to do.
    assert.deepEqual(forget.forget({ cwd: w.cwd, home: w.home, env: {} }), {});
  } finally {
    fs.rmSync(w.root, { recursive: true, force: true });
  }
});

test('the session ids are kept in the chat folder, and go with it', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rcs-forget-'));
  try {
    const cwd = path.join(root, 'chat');
    assert.deepEqual(forget.readIds(cwd), {});
    forget.writeIds(cwd, { claude: ['s1'] });
    assert.deepEqual(forget.readIds(cwd), { claude: ['s1'] });
    const result = forget.forget({ cwd, home: path.join(root, 'home'), env: {}, keepFolder: true });
    assert.ok(exists(cwd));
    assert.deepEqual(fs.readdirSync(cwd), []);
    assert.equal(result.app.removed.length, 1);
    assert.deepEqual(forget.forget({ cwd: '', home: root, env: {} }), {});
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test('two copies open at once keep their chats apart; a crashed copy is cleared at the next start', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rcs-chats-'));
  try {
    const home = path.join(root, 'home');
    const chats = path.join(root, 'chats');
    const mine = path.join(chats, '100-aaaaaa'), other = path.join(chats, '200-bbbbbb'), crashed = path.join(chats, '300-cccccc');
    const fresh = path.join(chats, '400-dddddd'), stale = path.join(chats, '500-eeeeee');
    forget.claim(mine, 100); forget.claim(other, 200); forget.claim(crashed, 300);
    for (const dir of [mine, other, crashed]) fs.writeFileSync(path.join(dir, 'message.txt'), 'hi');
    // the other copy's Claude transcript, and the crashed one's
    const tr = (dir) => { const d = path.join(home, '.claude', 'projects', forget.claudeName(dir)); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, 's.jsonl'), '{}'); return d; };
    const otherTr = tr(other), crashedTr = tr(crashed);
    fs.mkdirSync(fresh); fs.mkdirSync(stale);
    const old = (Date.now() - 120000) / 1000; fs.utimesSync(stale, old, old);
    const alive = (pid) => pid === 100 || pid === 200;
    assert.deepEqual(forget.orphans(chats, mine, { alive }).sort(), [crashed, stale].sort());
    forget.sweep(chats, mine, { alive, home, env: {} });
    assert.ok(fs.existsSync(path.join(other, 'message.txt')), 'the other running copy keeps its chat');
    assert.ok(fs.existsSync(otherTr), 'and its transcript');
    assert.ok(fs.existsSync(path.join(mine, 'message.txt')), 'own folder is not swept');
    assert.ok(fs.existsSync(fresh), 'a folder without owner younger than a minute is left');
    assert.ok(!fs.existsSync(crashed) && !fs.existsSync(crashedTr), 'the crashed copy is cleared with its transcript');
    assert.ok(!fs.existsSync(stale));
    // clearing my own chat leaves the other copy's alone
    forget.forget({ cwd: mine, home, env: {} });
    assert.ok(!fs.existsSync(mine));
    assert.ok(fs.existsSync(path.join(other, 'message.txt')) && fs.existsSync(otherTr));
    assert.equal(forget.isAlive(process.pid), true);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});
