// One chat turn through whichever AI command-line tool was chosen (see clis.cjs). Every tool gets the
// same guide, guide.md. No Electron in here, so it also runs from plain node.
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const GUIDE = fs.readFileSync(path.join(__dirname, 'guide.md'), 'utf8').trim();

// state: { puzzle, solved, faces: { U: [rows], … } | null, note }
// attached: the photos go along with the message, so the tool need not open the files
// guide: the guide's text, for a tool that takes it in no other way (first message of a conversation)
// remind: a later message to such a tool
function buildPrompt({ text, photos, state, marks, attached, guide, remind }) {
  const parts = [];
  if (guide) parts.push('<guide>\n' + guide + '\n</guide>');
  if (state) {
    const lines = ['puzzle: ' + state.puzzle, 'solved: ' + state.solved];
    if (state.language) lines.push('app language: ' + state.language);
    if (state.ways) lines.push('ways: ' + state.ways.join(' '));
    if (state.turns) lines.push('turns this puzzle has (the only names a moves action may use here): ' + state.turns.join(' '));
    if (state.faces) lines.push('faces: ' + Object.entries(state.faces).map(([f, rows]) => f + '=' + rows.join('/')).join(' '));
    if (state.guessed) lines.push('guess: the cube on screen was built from too few photos and is not known to be the user\'s; squares guessed: ' + state.guessed.guess + ', squares read with doubt: ' + state.guessed.doubt);
    if (state.note) lines.push('last event: ' + state.note);
    parts.push('<app_state>\n' + lines.join('\n') + '\n</app_state>');
  }
  if (photos && photos.length)
    parts.push('<photos>\n'
      + (attached ? 'These pictures are attached to this message, in this order (the files, should you need to open them):\n'
        : 'Open each of these files with your file-reading tool before answering:\n')
      + photos.map((p, i) => p + (marks && /^[URFDLB]$/.test(marks[i] || '') ? '   (marked by the user as ' + marks[i] + ')' : '')).join('\n') + '\n</photos>');
  parts.push('<user_message>\n' + (text || '(no text, photos only)') + '\n</user_message>');
  if (remind) parts.push('Answer as the guide at the start of this conversation says: end with the one fenced json block of "say" and "actions".');
  return parts.join('\n\n');
}

// Takes the model's text apart: the last fenced json block carries "say" and "actions".
function parseReply(text) {
  const fence = /```(?:json)?\s*([\s\S]*?)```/g;
  let last = null, m;
  while ((m = fence.exec(text))) last = m;
  let data = null, rest = text;
  if (last) {
    try {
      data = JSON.parse(last[1]);
      rest = (text.slice(0, last.index) + text.slice(last.index + last[0].length)).trim();
    } catch { /* not json: show the text as it is */ }
  } else {
    try { data = JSON.parse(text.trim()); rest = ''; } catch { /* plain text */ }
  }
  if (!data || typeof data !== 'object') return { say: text.trim(), actions: [] };
  return {
    say: typeof data.say === 'string' && data.say.trim() ? data.say.trim() : rest,
    actions: Array.isArray(data.actions) ? data.actions.filter((a) => a && typeof a.type === 'string') : [],
  };
}

// Writes a file only when it does not already say this.
function keep(file, text) {
  let old = null;
  try { old = fs.readFileSync(file, 'utf8'); } catch { /* not there yet */ }
  if (old !== text) fs.writeFileSync(file, text);
  return file;
}

// One turn. cli: an entry of clis.CLIS; launch: { file, pre } as clis.find gave it.
// Resolves { text, sessionId }; rejects with a readable Error.
// onChild receives the process so the caller can stop it. guide: only the check tool gives another.
function ask({ cli, launch, model, effort, cwd, sessionId, text, photos = [], state, marks, onChild, timeoutMs = 360000, guide = GUIDE }) {
  return new Promise((resolve, reject) => {
    if (!cli || !launch) { reject(new Error('not-found')); return; }
    fs.mkdirSync(cwd, { recursive: true });
    const inMessage = cli.guide === 'first';
    const prompt = buildPrompt({
      text, photos, state, marks, attached: cli.photos === 'attach',
      guide: inMessage && !sessionId ? guide : null, remind: inMessage && !!sessionId,
    });
    const turn = cli.turn({
      model, effort, session: sessionId, photos, prompt, cwd, guide,
      guideFile: keep(path.join(cwd, 'guide.md'), guide + '\n'),
      promptFile: keep(path.join(cwd, 'message.txt'), prompt),
    });
    let child;
    try {
      child = spawn(launch.file, [...launch.pre, ...turn.args], { cwd, windowsHide: true, env: turn.env ? { ...process.env, ...turn.env } : process.env });
    } catch (err) {
      reject(new Error('CLI could not be started: ' + err.message));
      return;
    }
    if (onChild) onChild(child);
    let out = '', errText = '', done = false;
    const timer = setTimeout(() => { child.kill(); finish(new Error('timeout')); }, timeoutMs);
    function finish(err, value) {
      if (done) return;
      done = true;
      clearTimeout(timer);
      if (err) reject(err); else resolve(value);
    }
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { errText += d; });
    child.on('error', (err) => finish(new Error(err.code === 'ENOENT' ? 'not-found' : err.message)));
    child.on('close', (code, signal) => {
      if (signal) return finish(new Error('stopped'));
      try {
        const reply = cli.read(out, errText, code);
        finish(null, { text: reply.text, sessionId: reply.session || sessionId || null });
      } catch (err) {
        finish(err);
      }
    });
    child.stdin.on('error', () => {});
    child.stdin.end(turn.stdin ? prompt : '');
  });
}

module.exports = { GUIDE, buildPrompt, parseReply, ask };
