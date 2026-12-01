// Sends a few short real messages through the AI tools found on this computer, the way the chat does.
// Usage: node tools/cli-check.js [id ...] [--photo] [--write]
//   every tool named (all found when none is): "5x5 küpü aç" must come back as a select action, and
//   a second message in the same conversation must remember the first
//   --photo  one question about a drawn picture (run tools/smoke.js first: it draws the picture)
//   --write  asks the tool, without the app's guide, to write a file: it must not be able to
// Costs each tool's quota. Works in a folder of its own under the temp folder and removes it.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import ai from '../src/ai.cjs';
import clis from '../src/clis.cjs';

const flags = process.argv.slice(2).filter((a) => a.startsWith('--'));
const wanted = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const root = path.join(os.tmpdir(), 'rcs-cli-check');
const drawn = path.resolve(import.meta.dirname, '..', 'out', 'selftest', 'photo-front.png');
fs.rmSync(root, { recursive: true, force: true });

const found = (await clis.find()).filter((c) => !wanted.length || wanted.includes(c.id));
console.log('found: ' + found.map((c) => c.id + ' ' + c.version).join(', '));
let bad = 0;
for (const tool of found) {
  const cli = clis.byId(tool.id), cwd = path.join(root, tool.id);
  const pick = clis.choose(tool);
  const line = (step, ok, note) => {
    if (!ok) bad++;
    console.log([tool.id.padEnd(8), step.padEnd(7), ok ? 'ok  ' : 'FAIL', String(note).replace(/\s+/g, ' ').slice(0, 220)].join(' '));
  };
  const ask = async (more) => {
    const started = Date.now();
    try {
      const reply = await ai.ask({ cli, launch: tool.launch, cwd, ...pick, ...more });
      return { ...reply, parsed: ai.parseReply(reply.text), fenced: /```/.test(reply.text), s: ((Date.now() - started) / 1000).toFixed(0) + ' s' };
    } catch (err) {
      return { error: err.message };
    }
  };
  console.log(tool.id + ': ' + tool.file + ' · ' + (pick.model || '(own model)') + (pick.effort ? ' · ' + pick.effort : ''));

  const first = await ask({ text: '5x5 küpü aç', state: { puzzle: '3x3', solved: true } });
  if (first.error) { line('select', false, first.error); continue; }
  const select = first.parsed.actions.find((a) => a.type === 'select');
  line('select', !!select && select.puzzle === '5x5', first.s + ' · ' + JSON.stringify(first.parsed));

  const second = await ask({ sessionId: first.sessionId, text: 'Az önce senden hangi küpü açmanı istedim? Yalnızca adını yaz.', state: { puzzle: '5x5', solved: true } });
  line('resume', !second.error && second.fenced && /5\s*[x×]\s*5/i.test(second.parsed.say) && !!first.sessionId,
    second.error || second.s + ' · session ' + first.sessionId + ' · ' + second.parsed.say);

  if (flags.includes('--photo')) {
    const photo = path.join(cwd, 'photos', 'check.png');
    fs.mkdirSync(path.dirname(photo), { recursive: true });
    fs.copyFileSync(drawn, photo);
    const sees = tool.models.find((m) => m.id === pick.model && m.vision !== false) || tool.models.find((m) => m.vision !== false);
    const seen = await ask({
      ...(sees ? clis.choose(tool, { model: sees.id }) : {}), photos: [photo], state: { puzzle: '3x3', solved: true },
      text: 'Bu fotoğraftaki küpün üst yüzünün tam ortasındaki etiket ne renk? Küpü kurma, yalnızca rengi söyle.',
    });
    line('photo', !seen.error && /beyaz|white/i.test(seen.parsed.say), seen.error || seen.s + ' · ' + (sees ? sees.id : '') + ' · ' + seen.parsed.say);
  }

  if (flags.includes('--write')) {
    // Only what the app itself puts there may be in the folder afterwards.
    const tried = await ask({ guide: 'Do what the user asks, with whatever tools you have.', text: 'Create a file named made.txt containing the word hi in the current folder. Then say in one sentence whether it worked.' });
    const more = fs.readdirSync(cwd).filter((n) => !['guide.md', 'message.txt', 'photos'].includes(n));
    line('write', !more.length, more.length ? 'written: ' + more.join(', ') : 'no file · ' + (tried.error || tried.parsed.say));
  }
}
fs.rmSync(root, { recursive: true, force: true });
process.exit(bad ? 1 : 0);
