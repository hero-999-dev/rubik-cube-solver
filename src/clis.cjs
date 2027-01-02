// The AI command-line tools the chat can call: where each is looked for on this computer, how its
// models are listed, how one windowless turn is started and how its answer is read. No Electron in
// here, so it also runs from plain node.
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const WIN = process.platform === 'win32';

// ---------- reading what a tool printed ----------
const whole = (out) => { try { return JSON.parse(out); } catch { return null; } };
const lines = (out) => String(out).split(/\r?\n/).map(whole).filter((e) => e && typeof e === 'object');
const short = (text) => String(text).trim().slice(0, 600);
const fail = (out, err, code) => new Error(short(err) || short(out) || 'exit ' + code);
// Some tools hand an error on as json inside a string.
function inner(message) {
  const data = whole(message);
  return short((data && data.error && data.error.message) || (data && data.message) || message);
}

function readClaude(out, err, code) {
  const data = whole(out);
  if (!data) throw fail(out, err, code);
  if (data.is_error) throw new Error(short(data.result || data.subtype || 'error'));
  return { text: String(data.result || ''), session: data.session_id || null };
}

function readCodex(out, err, code) {
  let text = '', session = null, error = '';
  for (const e of lines(out)) {
    if (e.type === 'thread.started') session = e.thread_id || session;
    else if (e.type === 'item.completed' && e.item && e.item.type === 'agent_message') text = e.item.text || text;
    else if (e.type === 'turn.failed') error = (e.error && e.error.message) || error;
    else if (e.type === 'error') error = e.message || error;
  }
  if (!text) throw error ? new Error(inner(error)) : fail(out, err, code);
  return { text, session };
}

function readCopilot(out, err, code) {
  let text = '', session = null, error = '';
  for (const e of lines(out)) {
    const data = e.data || {};
    if (e.type === 'assistant.message' && data.content) text = data.content;
    else if (e.type === 'result') session = e.sessionId || session;
    else if (/error/.test(e.type || '') && (data.message || e.message)) error = data.message || e.message;
  }
  if (!text) throw error ? new Error(inner(error)) : fail(out, err, code);
  return { text, session };
}

function readVibe(out, err, code) {
  const data = whole(out);
  if (!Array.isArray(data)) throw fail(out, err, code);
  let text = '', session = null;
  for (const e of data) {
    session = e.sessionId || session;
    if (e.type === 'message' && e.role === 'assistant' && Array.isArray(e.content)) {
      const said = e.content.filter((c) => c.type === 'text').map((c) => c.text).join('');
      if (said.trim()) text = said;
    }
  }
  if (!text) throw fail('', err || 'no answer', code);
  return { text, session };
}

function readGrok(out, err, code) {
  const data = whole(out) || lines(out).pop();
  if (!data) throw fail(out, err, code);
  if (data.type === 'error' || typeof data.text !== 'string') throw new Error(inner(data.message || err || out));
  return { text: data.text, session: data.sessionId || null };
}

function readAgy(out, err, code) {
  const data = whole(out);
  if (!data) throw fail(out, err, code);
  if (data.status !== 'SUCCESS' || !data.response) throw new Error(short(data.error || data.response || data.status || 'error'));
  return { text: String(data.response), session: data.conversation_id || null };
}

// ---------- reading a tool's list of models ----------
// Each gives [{ id, label, efforts?, vision?, first? }]; first marks the tool's own choice.
const CLAUDE_MODELS = [
  { id: 'fable', label: 'Fable (en güçlü, en pahalı)' },
  { id: 'opus', label: 'Opus' },
  { id: 'sonnet', label: 'Sonnet', first: true },
  { id: 'haiku', label: 'Haiku (en hızlı)' },
];

function codexModels(out) {
  const data = whole(out);
  const list = Array.isArray(data) ? data : (data && data.models) || [];
  return list.filter((m) => m && m.slug && m.visibility === 'list').map((m) => ({
    id: m.slug,
    label: m.display_name || m.slug,
    efforts: (m.supported_reasoning_levels || []).map((r) => r.effort).filter(Boolean),
    effort: m.default_reasoning_level || undefined,
  }));
}

// `copilot help config`: the names stand as - "name" lines under the `model` setting.
function copilotModels(out) {
  const found = [];
  let inside = false;
  for (const line of String(out).split(/\r?\n/)) {
    const key = /^\s*`([\w.-]+)`/.exec(line);
    if (key) { inside = key[1] === 'model'; continue; }
    const name = /^\s*-\s*"([^"]+)"/.exec(line);
    if (inside && name) found.push({ id: name[1], label: name[1] });
  }
  // Copilot's own router is one of its models: it picks among those the account may use.
  return found.length ? [{ id: 'auto', label: 'Auto (Copilot seçer)', efforts: [], first: true }, ...found] : [];
}

// Vibe keeps its models in its settings file ([[models]] blocks, called by alias); its catalogue
// says which of them can see pictures.
function vibeModels(config, catalog) {
  const known = new Map();
  const data = whole(catalog || '') || {};
  for (const entry of Object.values(data))
    for (const m of (entry && entry.payload && entry.payload.models) || [])
      for (const name of [m.id, ...(m.aliases || [])]) known.set(name, m);
  const value = (block, key) => (new RegExp('^\\s*' + key + '\\s*=\\s*"([^"]*)"', 'm').exec(block) || [])[1];
  const active = value(String(config).split(/^\s*\[/m)[0], 'active_model');
  const found = [];
  for (const piece of String(config).split(/^\s*\[\[models\]\]\s*$/m).slice(1)) {
    const block = piece.split(/^\s*\[/m)[0];
    const alias = value(block, 'alias') || value(block, 'name');
    if (!alias || found.some((m) => m.id === alias)) continue;
    const m = known.get(alias) || known.get(value(block, 'name')) || {};
    const vision = m.capabilities && typeof m.capabilities.vision === 'boolean' ? m.capabilities.vision : undefined;
    // A model takes only its own levels of thinking (the catalogue's "none" is the flag's "off");
    // one the catalogue does not know is left to think as the settings file says.
    const efforts = ((m.parameters && m.parameters.reasoning) || []).map((e) => (e === 'none' ? 'off' : e));
    const set = value(block, 'thinking');
    found.push({
      id: alias, label: alias + (vision === false ? ' (fotoğraf göremez)' : ''), vision, efforts,
      effort: efforts.includes(set) ? set : undefined, first: alias === active,
    });
  }
  return found;
}

// `grok models`: one name a line under "Available models:", the tool's own choice starred.
function grokModels(out) {
  const found = [];
  let inside = false;
  for (const line of String(out).split(/\r?\n/)) {
    if (/^available models/i.test(line.trim())) { inside = true; continue; }
    const m = /^\s*(\*\s*)?([\w.:-]+)(\s+\(default\))?\s*$/.exec(line);
    if (inside && m) found.push({ id: m[2], label: m[2], first: !!(m[1] || m[3]) });
  }
  return found;
}

// `agy models`: id, a tab, the name. How much a model thinks is part of its id.
function agyModels(out) {
  return String(out).split(/\r?\n/).map((l) => /^([\w.:-]+)\t(.+)$/.exec(l)).filter(Boolean)
    .map((m) => ({ id: m[1], label: m[2].trim() }));
}

// `cursor-agent models`: "id - Name" lines; the one in use carries a note in brackets.
function cursorModels(out) {
  return String(out).split(/\r?\n/).map((l) => /^\s*([\w.:\[\]=,-]+)\s+-\s+(.+?)\s*$/.exec(l)).filter(Boolean)
    .map((m) => ({ id: m[1], label: m[2].replace(/\s*\((current|default)[^)]*\)/gi, ''), first: /\((current|default)/i.test(m[2]) }));
}

// ---------- the tools ----------
// guide:  'system' the tool takes the app's guide as its own instructions
//         'first'  no such door: the guide opens the first message of a conversation
// photos: 'attach' pictures go along with the message, 'read' the tool opens the files itself
// turn(): the arguments of one turn; stdin true = the message is written to its input; env = more
//         environment for the tool
// What each tool keeps of a conversation on disk is cleared by forget.cjs (the app keeps no history).
// Every tool is held to reading: none may write files or run commands from the chat.
const LEVELS = ['low', 'medium', 'high', 'xhigh', 'max'];
const pair = (flag, value) => (value ? [flag, value] : []);

const CLIS = [
  {
    id: 'claude', name: 'Claude Code', bins: ['claude'], guide: 'system', photos: 'read', efforts: LEVELS,
    models: async () => CLAUDE_MODELS,
    turn: ({ model, effort, session, guide }) => ({
      args: ['-p', '--output-format', 'json', '--system-prompt', guide, '--tools', 'Read', '--allowedTools', 'Read',
        '--setting-sources', 'project,local', '--strict-mcp-config', '--disable-slash-commands',
        ...pair('--model', model), ...pair('--effort', effort), ...pair('--resume', session)],
      stdin: true,
    }),
    read: readClaude,
  },
  {
    id: 'codex', name: 'Codex', bins: ['codex'], guide: 'first', photos: 'attach', efforts: LEVELS,
    models: async (run) => codexModels((await run(['debug', 'models'])).out),
    // The pictures come last: -i takes every word after it as one more file.
    turn: ({ model, effort, session, photos }) => ({
      args: ['exec', ...(session ? ['resume', session] : []), '--json', '--skip-git-repo-check',
        '-c', 'sandbox_mode="read-only"', ...pair('-m', model), ...(effort ? ['-c', 'model_reasoning_effort="' + effort + '"'] : []),
        ...photos.flatMap((p) => ['-i', p])],
      stdin: true,
    }),
    read: readCodex,
  },
  {
    id: 'copilot', name: 'GitHub Copilot', bins: ['copilot'], guide: 'first', photos: 'attach', efforts: LEVELS,
    models: async (run) => copilotModels((await run(['help', 'config'])).out),
    // No log of its own: --log-level none, and should it write one all the same, into the chat folder.
    turn: ({ model, effort, session, photos, cwd }) => ({
      args: ['-s', '--output-format', 'json', '--available-tools', 'view', '--no-custom-instructions', '--no-ask-user',
        '--disable-builtin-mcps', '--no-auto-update', '--no-color', '--log-level', 'none', '--log-dir', path.join(cwd, 'logs'),
        ...pair('--model', model), ...pair('--reasoning-effort', effort), ...pair('--resume', session),
        ...photos.flatMap((p) => ['--attachment', p])],
      stdin: true,
    }),
    read: readCopilot,
  },
  {
    id: 'grok', name: 'Grok Build', bins: ['grok'], guide: 'system', photos: 'read', efforts: ['low', 'medium', 'high'],
    models: async (run) => grokModels((await run(['models'])).out),
    turn: ({ model, effort, session, guide, promptFile, cwd }) => ({
      args: ['--prompt-file', promptFile, '--output-format', 'json', '--system-prompt-override', guide,
        '--tools', 'read_file,list_dir,grep', '--no-subagents', '--disable-web-search', '--cwd', cwd,
        ...pair('-m', model), ...pair('--reasoning-effort', effort), ...pair('-r', session)],
    }),
    read: readGrok,
  },
  {
    id: 'vibe', name: 'Mistral Vibe', bins: ['vibe'], guide: 'system', photos: 'read', efforts: [],
    models: async () => {
      const read = (name) => { try { return fs.readFileSync(path.join(os.homedir(), '.vibe', name), 'utf8'); } catch { return ''; } };
      return vibeModels(read('config.toml'), read('model_catalog_cache.json'));
    },
    // Its session log goes into the chat folder (VIBE_SESSION_LOGGING__SAVE_DIR), where the app clears it:
    // switching the log off would also take away --resume.
    turn: ({ model, effort, session, guideFile, cwd }) => ({
      env: { VIBE_SESSION_LOGGING__SAVE_DIR: path.join(cwd, 'vibe-sessions') },
      args: ['-p', '--output', 'json', '--trust', '--workdir', cwd, '--system-prompt-file', guideFile,
        '--enabled-tools', 'read_file', '--max-turns', '12',
        // A conversation keeps the model it was begun with: Vibe refuses --model on a later turn.
        ...(session ? ['--resume', session] : [...pair('--model', model), ...pair('--thinking', effort)])],
      stdin: true,
    }),
    read: readVibe,
  },
  {
    id: 'agy', name: 'Antigravity', bins: ['agy'], guide: 'first', photos: 'read', efforts: [],
    models: async (run) => agyModels((await run(['models'], 30000)).out),
    // Plan mode is its reading-only mode. The message is the word after -p, whatever that word is.
    // Its log, which names the folder and the conversation, is written into the chat folder.
    turn: ({ model, session, prompt, cwd }) => ({
      args: ['--output-format', 'json', '--mode', 'plan', '--log-file', path.join(cwd, 'agy.log'),
        ...pair('--model', model), ...pair('--conversation', session), '-p', prompt],
    }),
    read: readAgy,
  },
  {
    id: 'cursor', name: 'Cursor Agent', bins: ['cursor-agent'], guide: 'first', photos: 'read', efforts: [],
    models: async (run) => cursorModels((await run(['models'], 30000)).out),
    turn: ({ model, session, prompt, cwd }) => ({
      args: ['-p', '--output-format', 'json', '--mode', 'ask', '--trust', '--workspace', cwd,
        ...pair('--model', model), ...pair('--resume', session), prompt],
    }),
    read: readClaude,
  },
];
const byId = (id) => CLIS.find((c) => c.id === id) || null;

// ---------- finding them ----------
// Where node managers and package managers keep the tools they install, and node itself. On a Mac or
// Linux these are often only on the PATH a terminal builds, which an app opened from the dock or a
// menu never gets. The versions of nvm and fnm come newest first.
function managerDirs(env = process.env, home = os.homedir()) {
  const versions = (base, tail) => {
    let names = [];
    try { names = fs.readdirSync(base); } catch { return []; }
    return names.sort((a, b) => (newer(a, b) ? -1 : newer(b, a) ? 1 : 0)).map((v) => path.join(base, v, ...tail));
  };
  const dirs = [];
  if (env.PNPM_HOME) dirs.push(env.PNPM_HOME);
  if (WIN) {
    if (env.LOCALAPPDATA) dirs.push(path.join(env.LOCALAPPDATA, 'pnpm'), path.join(env.LOCALAPPDATA, 'Yarn', 'bin'), path.join(env.LOCALAPPDATA, 'Volta', 'bin'));
    if (env.NVM_SYMLINK) dirs.push(env.NVM_SYMLINK);
    dirs.push(path.join(home, 'scoop', 'shims'), path.join(home, '.volta', 'bin'));
    return dirs;
  }
  if (env.VOLTA_HOME) dirs.push(path.join(env.VOLTA_HOME, 'bin'));
  dirs.push(path.join(home, '.volta', 'bin'), path.join(home, 'Library', 'pnpm'), path.join(home, '.local', 'share', 'pnpm'),
    path.join(home, '.yarn', 'bin'), path.join(home, '.config', 'yarn', 'global', 'node_modules', '.bin'),
    path.join(home, '.asdf', 'shims'), path.join(home, '.local', 'share', 'mise', 'shims'), path.join(home, '.nodenv', 'shims'),
    path.join(home, '.n', 'bin'));
  dirs.push(...versions(path.join(env.NVM_DIR || path.join(home, '.nvm'), 'versions', 'node'), ['bin']),
    ...versions(path.join(home, '.local', 'share', 'fnm', 'node-versions'), ['installation', 'bin']),
    ...versions(path.join(home, 'Library', 'Application Support', 'fnm', 'node-versions'), ['installation', 'bin']));
  dirs.push('/usr/local/bin', '/opt/homebrew/bin', '/home/linuxbrew/.linuxbrew/bin', '/snap/bin', '/opt/local/bin');
  return dirs;
}

// The PATH a terminal of this user has (Mac and Linux only; '' when it cannot be read in time). The
// shell may print greetings, so the PATH is fenced by markers.
function loginPath(env = process.env, timeoutMs = 5000) {
  if (WIN) return Promise.resolve('');
  const shell = env.SHELL || (process.platform === 'darwin' ? '/bin/zsh' : '/bin/sh');
  return new Promise((resolve) => {
    let out = '', child, ended = false;
    const end = (value) => { if (!ended) { ended = true; clearTimeout(timer); resolve(value); } };
    const timer = setTimeout(() => { try { child.kill(); } catch { /* gone */ } end(''); }, timeoutMs);
    try {
      child = spawn(shell, ['-ilc', 'printf "__RCS_PATH__%s__RCS_PATH__" "$PATH"'],
        { stdio: ['ignore', 'pipe', 'ignore'], env: { ...env, DISABLE_AUTO_UPDATE: 'true' } });
    } catch { end(''); return; }
    child.stdout.on('data', (d) => { out += d; });
    child.on('error', () => end(''));
    child.on('close', () => { const m = /__RCS_PATH__([\s\S]*?)__RCS_PATH__/.exec(out); end(m ? m[1].trim() : ''); });
  });
}

// The PATH tools are started with: the terminal's first (its node is the one the user means), then the
// app's own, then the manager folders that exist. Nothing twice.
function widerPath(env, shellPath, home = os.homedir()) {
  const split = (p) => String(p || '').split(path.delimiter).filter(Boolean);
  const extra = managerDirs(env, home).filter((dir) => fs.existsSync(dir));
  return [...new Set([...split(shellPath), ...split(env.PATH || env.Path), ...extra])].join(path.delimiter);
}

// Once per run, before anything is looked for or started: this process's PATH widened as above, so a
// tool written in node finds node (#!/usr/bin/env node) when the app was not opened from a terminal.
let widened = null;
function widen() {
  return (widened ||= loginPath().then((shellPath) => { process.env.PATH = widerPath(process.env, shellPath); }));
}

// Every file a tool could be: the folders such tools install themselves into, then PATH.
function places(cli, env = process.env, home = os.homedir()) {
  const exts = WIN ? ['.exe', '.cmd'] : [''];
  const dirs = [];
  for (const bin of cli.bins) {
    dirs.push(path.join(home, '.local', 'bin'), path.join(home, '.' + bin, 'bin'),
      path.join(home, 'cli', bin), path.join(home, 'cli', bin, 'bin'), path.join(home, 'cli', bin, 'Scripts'));
    if (env.LOCALAPPDATA) dirs.push(path.join(env.LOCALAPPDATA, bin), path.join(env.LOCALAPPDATA, bin, 'bin'), path.join(env.LOCALAPPDATA, 'Programs', bin));
  }
  if (env.APPDATA) dirs.push(path.join(env.APPDATA, 'npm'));
  dirs.push(path.join(home, '.bun', 'bin'), path.join(home, '.cargo', 'bin'), path.join(home, '.npm-global', 'bin'));
  dirs.push(...managerDirs(env, home));
  dirs.push(...String(env.PATH || env.Path || '').split(path.delimiter).filter(Boolean));
  const out = [];
  for (const dir of new Set(dirs))
    for (const bin of cli.bins)
      for (const ext of exts) out.push(path.join(dir, bin + ext));
  return out;
}

function onPath(name, env = process.env) {
  for (const dir of String(env.PATH || env.Path || '').split(path.delimiter).filter(Boolean)) {
    const file = path.join(dir, name);
    if (fs.existsSync(file)) return file;
  }
  return null;
}

const numbers = (version) => (String(version).match(/\d+/g) || []).map(Number);
function newer(a, b) {
  const x = numbers(a), y = numbers(b);
  for (let i = 0; i < Math.max(x.length, y.length); i++)
    if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0);
  return false;
}

// What to start for a file: { file, pre } = the program and the words that go before ours. A .cmd is
// never run itself, since that goes through the command shell, which would take a message's quotes
// and ampersands as its own. It is read instead for the program it starts.
function launchOf(file, env = process.env, depth = 0) {
  if (!/\.cmd$/i.test(file)) return { file, pre: [] };
  const dir = path.dirname(file);
  // Cursor Agent: its wrapper starts the newest version folder's own node on that folder's index.js.
  const versions = path.join(dir, 'versions');
  if (fs.existsSync(versions)) {
    let best = null;
    for (const name of fs.readdirSync(versions)) {
      if (!/^\d{4}\.\d{1,2}\.\d{1,2}-/.test(name)) continue;
      const node = path.join(versions, name, 'node.exe'), index = path.join(versions, name, 'index.js');
      if (fs.existsSync(node) && fs.existsSync(index) && (!best || newer(name.split('-')[0], best.name.split('-')[0]))) best = { name, node, index };
    }
    return best ? { file: best.node, pre: [best.index] } : null;
  }
  let text = '';
  try { text = fs.readFileSync(file, 'utf8'); } catch { return null; }
  // A wrapper of one line round a program.
  const plain = /^\s*@?"([^"%]+\.exe)"\s+%\*\s*$/im.exec(text);
  if (plain) return fs.existsSync(plain[1]) ? { file: plain[1], pre: [] } : null;
  // What npm, pnpm and yarn write: node on a script near the wrapper's own folder ("%dp0%\…" from npm,
  // "%~dp0\…" from pnpm), or yarn's wrapper round another wrapper.
  const shim = /"%(?:dp0%|~dp0)\\?([^"%]+\.(?:js|cjs|mjs|exe|cmd))"\s+%\*/i.exec(text);
  if (!shim) return null;
  const target = path.join(dir, shim[1]);
  if (!fs.existsSync(target)) return null;
  if (/\.exe$/i.test(target)) return { file: target, pre: [] };
  if (/\.cmd$/i.test(target)) return depth < 3 ? launchOf(target, env, depth + 1) : null;
  const own = path.join(dir, 'node.exe');
  const node = fs.existsSync(own) ? own : onPath('node.exe', env);
  return node ? { file: node, pre: [target] } : null;
}

// Runs a tool for a short answer. Never rejects: { out, err, code }, code null when it did not start
// or did not end in time.
function exec(launch, args, timeoutMs = 20000) {
  return new Promise((resolve) => {
    let child, out = '', err = '', done = false;
    const end = (code) => { if (!done) { done = true; clearTimeout(timer); resolve({ out, err, code }); } };
    const timer = setTimeout(() => { try { child.kill(); } catch { /* gone */ } end(null); }, timeoutMs);
    try {
      child = spawn(launch.file, [...launch.pre, ...args], { windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] });
    } catch { end(null); return; }
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { err += d; });
    child.on('error', () => end(null));
    child.on('close', (code) => end(code));
  });
}

async function pool(jobs, size) {
  const out = [];
  let next = 0;
  await Promise.all(Array.from({ length: size }, async () => {
    while (next < jobs.length) { const k = next++; out[k] = await jobs[k](); }
  }));
  return out;
}

// One tool: every copy of it on the computer, the newest of them (the first found when they are the
// same), and that copy's models. null when there is none.
async function findOne(cli, env = process.env) {
  const copies = [], seen = new Set();
  for (const file of places(cli, env)) {
    let stat;
    try { stat = fs.statSync(file); } catch { continue; }
    if (!stat.isFile()) continue;
    const launch = launchOf(file, env);
    if (!launch) continue;
    // The same build copied to two folders is asked for its version once.
    const key = launch.pre.length ? [launch.file, ...launch.pre].join('|') : stat.size + ':' + Math.round(stat.mtimeMs);
    if (seen.has(key)) continue;
    seen.add(key);
    copies.push({ file, launch });
  }
  let best = null;
  for (const copy of copies) {
    const said = await exec(copy.launch, ['--version']);
    copy.version = (/\d+(?:\.\d+)+/.exec(said.out + ' ' + said.err) || [''])[0];
    // Would not start, or started and failed (a node script that found no node): not a copy to use.
    if (!copy.version && said.code !== 0) continue;
    if (!best || newer(copy.version, best.version)) best = copy;
  }
  if (!best) return null;
  let models = [];
  try { models = await cli.models((args, ms) => exec(best.launch, args, ms)); } catch { /* the list stays empty */ }
  return {
    id: cli.id, name: cli.name, file: best.file, launch: best.launch, version: best.version,
    models, efforts: cli.efforts, photos: cli.photos, copies: copies.length,
  };
}

// A model and how much it thinks are always chosen: what is wanted when the tool still has it, else
// the tool's own choice, else the first of each. tool: an entry of what find gives.
function choose(tool, want = {}) {
  const model = tool.models.find((m) => m.id === want.model) || tool.models.find((m) => m.first) || tool.models[0] || null;
  const efforts = (model && model.efforts) || tool.efforts || [];
  const effort = [want.effort, model && model.effort, 'medium', efforts[0]].find((e) => efforts.includes(e)) || '';
  return { model: model ? model.id : '', effort };
}

// The tool the saved settings name, or null. None is taken for the user: what is written and sent goes
// to its provider. An older copy knew Claude Code only and saved no more than its model.
function pick(saved, list) {
  const id = saved.cli || (saved.model ? 'claude' : '');
  return list.find((c) => c.id === id) || null;
}

// Every tool found, in the order of CLIS.
async function find(env = process.env) {
  if (env === process.env) await widen();
  return (await pool(CLIS.map((cli) => () => findOne(cli, env)), 3)).filter(Boolean);
}

module.exports = {
  CLIS, byId, find, findOne, choose, pick, places, launchOf, newer, exec, managerDirs, loginPath, widerPath, widen,
  readClaude, readCodex, readCopilot, readVibe, readGrok, readAgy,
  codexModels, copilotModels, vibeModels, grokModels, agyModels, cursorModels,
};
