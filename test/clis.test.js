import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import ai from '../src/ai.cjs';
import clis from '../src/clis.cjs';

const jsonl = (...events) => events.map((e) => JSON.stringify(e)).join('\n') + '\n';

test('each tool\'s answer is read for its text and its conversation', () => {
  assert.deepEqual(clis.readClaude(JSON.stringify({ result: 'hi', session_id: 's1', is_error: false }), '', 0), { text: 'hi', session: 's1' });
  assert.deepEqual(clis.readCodex(jsonl(
    { type: 'thread.started', thread_id: 't1' },
    { type: 'item.completed', item: { type: 'error', message: 'a warning' } },
    { type: 'item.completed', item: { type: 'agent_message', text: 'first' } },
    { type: 'item.completed', item: { type: 'agent_message', text: 'last' } },
    { type: 'turn.completed' }), '', 0), { text: 'last', session: 't1' });
  assert.deepEqual(clis.readCopilot(jsonl(
    { type: 'assistant.message', data: { content: 'answer', phase: 'final_answer' } },
    { type: 'result', sessionId: 'c1', exitCode: 0 }), '', 0), { text: 'answer', session: 'c1' });
  assert.deepEqual(clis.readVibe(JSON.stringify([
    { type: 'message', role: 'user', sessionId: 'v1', content: [{ type: 'text', text: 'q' }] },
    { type: 'reasoning', role: 'assistant', sessionId: 'v1', content: [{ type: 'text', text: 'hm' }] },
    { type: 'message', role: 'assistant', sessionId: 'v1', content: [{ type: 'text', text: 'said' }] }]),
  'Reading API keys from the system keyring', 0), { text: 'said', session: 'v1' });
  assert.deepEqual(clis.readGrok(JSON.stringify({ text: 'g', stopReason: 'end', sessionId: 'g1' }), '', 0), { text: 'g', session: 'g1' });
  assert.deepEqual(clis.readAgy(JSON.stringify({ conversation_id: 'a1', status: 'SUCCESS', response: 'r' }), '', 0), { text: 'r', session: 'a1' });
});

test('a tool\'s error comes out as a short readable message', () => {
  assert.throws(() => clis.readClaude(JSON.stringify({ is_error: true, result: 'Not logged in' }), '', 1), /Not logged in/);
  assert.throws(() => clis.readClaude('', 'Authentication required', 1), /Authentication required/);
  assert.throws(() => clis.readCodex(jsonl(
    { type: 'thread.started', thread_id: 't1' },
    { type: 'turn.failed', error: { message: JSON.stringify({ error: { message: 'model not supported' } }) } }), '', 1), /^Error: model not supported$/);
  assert.throws(() => clis.readCopilot('', 'no network', 1), /no network/);
  assert.throws(() => clis.readVibe('', 'Error: API error occurred: Status 400', 1), /Status 400/);
  assert.throws(() => clis.readVibe('[]', '', 0), /no answer/);
  assert.throws(() => clis.readGrok(JSON.stringify({ type: 'error', message: 'outdated client (426)' }), '', 1), /426/);
  assert.throws(() => clis.readAgy(JSON.stringify({ status: 'ERROR', error: 'quota' }), '', 1), /quota/);
  assert.throws(() => clis.readAgy('', '', 3), /exit 3/);
});

test('model lists', () => {
  assert.deepEqual(clis.codexModels(JSON.stringify({ models: [
    { slug: 'a', display_name: 'A', visibility: 'list', default_reasoning_level: 'low', supported_reasoning_levels: [{ effort: 'low' }, { effort: 'high' }] },
    { slug: 'hidden', visibility: 'hide' }] })),
  [{ id: 'a', label: 'A', efforts: ['low', 'high'], effort: 'low' }]);
  assert.deepEqual(clis.codexModels('not json'), []);

  const help = ['  `model`: the model to use', '    - "m-one"', '    - "m-two"', '  `theme`: colours', '    - "dark"'].join('\n');
  assert.deepEqual(clis.copilotModels(help).map((m) => m.id), ['auto', 'm-one', 'm-two']);
  assert.equal(clis.copilotModels(help)[0].first, true);
  assert.deepEqual(clis.copilotModels('nothing here'), []);

  const config = ['active_model = "blind"', '', '[[models]]', 'name = "big-latest"', 'alias = "big"', 'thinking = "high"', '',
    '[[models]]', 'name = "blind-1"', 'alias = "blind"', '', '[[models]]', 'name = "unknown"', '', '[tools]', 'alias = "not a model"'].join('\n');
  const catalog = JSON.stringify({ some: { payload: { models: [
    { id: 'big-latest', capabilities: { vision: true }, parameters: { reasoning: ['none', 'high', 'max'] } },
    { id: 'blind-1', aliases: ['blind'], capabilities: { vision: false }, parameters: { reasoning: ['low'] } }] } } });
  assert.deepEqual(clis.vibeModels(config, catalog), [
    { id: 'big', label: 'big', vision: true, efforts: ['off', 'high', 'max'], effort: 'high', first: false },
    { id: 'blind', label: 'blind (fotoğraf göremez)', vision: false, efforts: ['low'], effort: undefined, first: true },
    { id: 'unknown', label: 'unknown', vision: undefined, efforts: [], effort: undefined, first: false }]);
  assert.deepEqual(clis.vibeModels('', ''), []);

  assert.deepEqual(clis.grokModels('Available models:\n  * grok-4.7 (default)\n    grok-code\n'), [
    { id: 'grok-4.7', label: 'grok-4.7', first: true }, { id: 'grok-code', label: 'grok-code', first: false }]);
  assert.deepEqual(clis.agyModels('Fetching available models...\ngem-high\tGem (High)\ngem-low\tGem (Low)\n'), [
    { id: 'gem-high', label: 'Gem (High)' }, { id: 'gem-low', label: 'Gem (Low)' }]);
  assert.deepEqual(clis.cursorModels('Available models\n\nauto - Auto (current)\ngpt-x - GPT X\n'), [
    { id: 'auto', label: 'Auto', first: true }, { id: 'gpt-x', label: 'GPT X', first: false }]);
});

test('a model and its thinking are always chosen', () => {
  const tool = { efforts: ['low', 'medium', 'high'], models: [
    { id: 'plain' }, { id: 'own', first: true, efforts: ['high', 'max'], effort: 'max' }, { id: 'none', efforts: [] }] };
  assert.deepEqual(clis.choose(tool), { model: 'own', effort: 'max' });
  assert.deepEqual(clis.choose(tool, { model: 'own', effort: 'high' }), { model: 'own', effort: 'high' });
  assert.deepEqual(clis.choose(tool, { model: 'own', effort: 'low' }), { model: 'own', effort: 'max' });
  assert.deepEqual(clis.choose(tool, { model: 'plain' }), { model: 'plain', effort: 'medium' });
  assert.deepEqual(clis.choose(tool, { model: 'gone', effort: 'high' }), { model: 'own', effort: 'high' });
  assert.deepEqual(clis.choose(tool, { model: 'none', effort: 'high' }), { model: 'none', effort: '' });
  assert.deepEqual(clis.choose({ efforts: [], models: [] }), { model: '', effort: '' });
});

test('the newer of two versions', () => {
  assert.equal(clis.newer('1.0.70', '1.0.5'), true);
  assert.equal(clis.newer('1.0.5', '1.0.70'), false);
  assert.equal(clis.newer('2.1', '2.1.0'), false);
  assert.equal(clis.newer('2026.10.01', '2026.09.26'), true);
  assert.equal(clis.newer('1.0', ''), true);
});

test('one turn of each tool', () => {
  const ctx = { model: 'm', effort: 'high', session: null, photos: ['a.jpg', 'b.jpg'], prompt: 'say "hi" & more', cwd: 'work', guide: 'GUIDE', guideFile: 'guide.md', promptFile: 'message.txt' };
  for (const cli of clis.CLIS) {
    for (const session of [null, 's1']) {
      const turn = cli.turn({ ...ctx, session });
      assert.ok(turn.args.every((a) => typeof a === 'string' && a), cli.id + ' has an empty word');
      // The message reaches the tool on its input, in a file, or as one whole word: never through a shell.
      assert.ok(turn.stdin || turn.args.includes(ctx.prompt) || turn.args.includes(ctx.promptFile), cli.id);
      assert.equal(turn.args.includes('s1'), !!session, cli.id + ' session');
    }
    // No model and no level named: nothing of them in the words.
    const bare = cli.turn({ ...ctx, model: '', effort: '' });
    assert.ok(!bare.args.includes('') && !bare.args.includes(undefined), cli.id);
  }
  const codex = clis.byId('codex').turn({ ...ctx, session: 's1' }).args;
  assert.deepEqual(codex.slice(0, 3), ['exec', 'resume', 's1']);
  assert.deepEqual(codex.slice(-4), ['-i', 'a.jpg', '-i', 'b.jpg']);
  // Vibe refuses a model on a later turn of a conversation.
  assert.ok(clis.byId('vibe').turn(ctx).args.includes('--model'));
  assert.ok(!clis.byId('vibe').turn({ ...ctx, session: 's1' }).args.includes('--model'));
  assert.equal(clis.byId('agy').turn(ctx).args.at(-1), ctx.prompt);
  // What a tool would keep of the chat outside the chat folder is sent into it, or not written at all.
  const copilot = clis.byId('copilot').turn(ctx).args;
  assert.equal(copilot[copilot.indexOf('--log-level') + 1], 'none');
  assert.equal(copilot[copilot.indexOf('--log-dir') + 1], path.join('work', 'logs'));
  const agy = clis.byId('agy').turn(ctx).args;
  assert.equal(agy[agy.indexOf('--log-file') + 1], path.join('work', 'agy.log'));
  assert.deepEqual(clis.byId('vibe').turn(ctx).env, { VIBE_SESSION_LOGGING__SAVE_DIR: path.join('work', 'vibe-sessions') });
});

test('the guide goes into the first message only where a tool has no other door for it', () => {
  const first = ai.buildPrompt({ text: 'merhaba', guide: 'THE GUIDE', photos: ['p.jpg'], attached: true });
  assert.ok(first.startsWith('<guide>\nTHE GUIDE\n</guide>'));
  assert.match(first, /attached to this message/);
  const later = ai.buildPrompt({ text: 'merhaba', remind: true, photos: ['p.jpg'] });
  assert.ok(!later.includes('<guide>'));
  assert.match(later, /Open each of these files/);
  assert.match(later, /fenced json block/);
  assert.ok(ai.GUIDE.length > 500 && /"say"/.test(ai.GUIDE) && /set_cube/.test(ai.GUIDE));
  for (const cli of clis.CLIS) assert.ok(['system', 'first'].includes(cli.guide) && ['attach', 'read'].includes(cli.photos), cli.id);
});

test('a .cmd is read for the program it starts', { skip: process.platform !== 'win32' }, () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rcs-clis-'));
  try {
    const put = (rel, text = '') => {
      const file = path.join(dir, rel);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, text);
      return file;
    };
    assert.deepEqual(clis.launchOf(put('plain\\tool.exe')), { file: path.join(dir, 'plain\\tool.exe'), pre: [] });

    // One line round a program.
    const real = put('real\\tool.exe');
    assert.deepEqual(clis.launchOf(put('wrap\\tool.cmd', '"' + real + '" %*\r\n')), { file: real, pre: [] });
    assert.equal(clis.launchOf(put('wrap\\gone.cmd', '"' + path.join(dir, 'real\\gone.exe') + '" %*\r\n')), null);

    // What npm writes.
    const shim = ['@ECHO off', 'SETLOCAL', 'IF EXIST "%dp0%\\node.exe" (', '  SET "_prog=%dp0%\\node.exe"', ') ELSE (', '  SET "_prog=node"', ')',
      'endLocal & goto #_undefined_# 2>NUL || title %COMSPEC% & "%_prog%"  "%dp0%\\node_modules\\@some\\tool\\bin\\tool.js" %*', ''].join('\r\n');
    const script = put('npm\\node_modules\\@some\\tool\\bin\\tool.js');
    const cmd = put('npm\\tool.cmd', shim);
    const node = put('nodes\\node.exe');
    assert.deepEqual(clis.launchOf(cmd, { PATH: path.join(dir, 'nodes') }), { file: node, pre: [script] });
    assert.equal(clis.launchOf(cmd, { PATH: path.join(dir, 'empty') }), null);
    const own = put('npm\\node.exe');
    assert.deepEqual(clis.launchOf(cmd, { PATH: path.join(dir, 'nodes') }), { file: own, pre: [script] });
    assert.equal(clis.launchOf(put('npm\\lost.cmd', shim.replace('tool.js', 'lost.js')), { PATH: '' }), null);

    // Cursor Agent: the newest version folder's own node.
    for (const v of ['2026.09.26-aaa', '2026.10.01-bbb', 'notes']) { put('cur\\versions\\' + v + '\\node.exe'); put('cur\\versions\\' + v + '\\index.js'); }
    put('cur\\versions\\2026.11.02-ccc\\node.exe'); // half a folder: no index.js
    assert.deepEqual(clis.launchOf(put('cur\\cursor-agent.cmd', '@echo off\r\npowershell -File "%~dp0cursor-agent.ps1" %*\r\n')),
      { file: path.join(dir, 'cur\\versions\\2026.10.01-bbb\\node.exe'), pre: [path.join(dir, 'cur\\versions\\2026.10.01-bbb\\index.js')] });

    // Anything else is left alone rather than run through the shell.
    assert.equal(clis.launchOf(put('odd\\tool.cmd', '@echo off\r\ncall something %*\r\n')), null);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('where a tool is looked for', () => {
  const home = path.join('H', 'me');
  const list = clis.places(clis.byId('grok'), { PATH: ['one', 'two'].join(path.delimiter), APPDATA: 'roam', LOCALAPPDATA: 'loc' }, home);
  const ext = process.platform === 'win32' ? '.exe' : '';
  assert.ok(list.includes(path.join(home, '.grok', 'bin', 'grok' + ext)));
  assert.ok(list.includes(path.join(home, '.local', 'bin', 'grok' + ext)));
  assert.ok(list.includes(path.join('roam', 'npm', 'grok' + (process.platform === 'win32' ? '.cmd' : ''))));
  assert.ok(list.indexOf(path.join(home, '.grok', 'bin', 'grok' + ext)) < list.indexOf(path.join('one', 'grok' + ext)));
  assert.equal(new Set(list).size, list.length);
});
