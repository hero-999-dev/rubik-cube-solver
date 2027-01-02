// Settings: the AI tool, its model and thinking, the language and the theme; the chat's greeting; and
// everything on the page written again when the language changes.
import { LANGS, getLang, setLang, t, maybe, translatePage } from './i18n.js';
import { rcs, $, THEMES, setTheme, solution, timer, learn, testing } from './state.js';
import { drawNet, layerHelp } from './stage.js';
import { namePalette } from './paint.js';
import { buildTurnButtons } from './moves.js';
import { buildMethods, holdText, renderSolution, nameSolve } from './solve.js';
import { bullets, addMessage, growInput } from './chat.js';
import { renderTray } from './tray.js';
import { addGuide, showGuide } from './guide.js';
import { namePick, namePuzzles, showPhotoKind } from './picker.js';
import { showUpdate } from './update.js';

// The tool, the model and the thinking chosen stand beside the chat's name.
const EFFORT_NAME = { off: 'Kapalı', none: 'Yok', minimal: 'En az', low: 'Az (hızlı yanıt)', medium: 'Orta', high: 'Çok', xhigh: 'Daha çok', max: 'En çok (yavaş)', ultra: 'Ultra (en yavaş)' };
const bare = (label) => label.split(' (')[0];
// A model's name as the tool's list gives it; the remarks the app adds to it are in its language.
const modelName = (label) => maybe(label).replace('(fotoğraf göremez)', t('(fotoğraf göremez)'));
const effortName = (e) => (EFFORT_NAME[e] ? t(EFFORT_NAME[e]) : e);
export let settings = null; // as main last gave them: { cli, model, effort, choices, clis }
const toolOf = (id) => settings.clis.find((c) => c.id === id);
const effortsOf = (tool, modelId) => (tool.models.find((m) => m.id === modelId) || {}).efforts || tool.efforts || [];
// Whether there is an AI tool to ask. Without one the chat still does what the app can do itself.
export const hasAi = async () => { await ready; return !!toolOf(settings.cli); };
export const aiName = () => (toolOf(settings.cli) || { name: '' }).name;
// The tool, its model and its thinking, each in its own span so a narrow chat breaks the line between
// them; the text reads the same as one line joined with " · ".
function showCliName(parts) {
  const box = $('cli-name');
  box.replaceChildren();
  parts.filter(Boolean).forEach((part, i) => {
    if (i) box.append(' · ');
    const span = document.createElement('span');
    span.textContent = part;
    box.append(span);
  });
  box.title = box.textContent;
}

export function showChoice(s) {
  settings = s;
  const tool = toolOf(s.cli);
  $('offline').hidden = !!tool;
  $('composer').hidden = !tool;
  showPhotoKind();
  growInput();
  $('photos-name').hidden = !!tool;
  $('talk-name').hidden = !tool;
  greetAgain();
  if (!tool) {
    showCliName([t(s.web ? 'tarayıcı sürümü' : s.clis.length ? 'yapay zekâ kapalı' : 'yapay zekâ aracı bulunamadı'), t('çevrimdışı')]);
    return;
  }
  const model = tool.models.find((m) => m.id === s.model);
  showCliName([tool.name, model && bare(modelName(model.label)),
    s.effort && t('düşünme: {level}', { level: bare(effortName(s.effort)).toLocaleLowerCase(getLang()) })]);
}

const options = (select, list, value) => {
  select.replaceChildren(...list.map(([id, label]) => new Option(label, id)));
  if (list.some(([id]) => id === value)) select.value = value;
};
// The dialog's lists follow the tool chosen in it: its models, then what the model chosen can think.
function fillEfforts(want) {
  const list = effortsOf(toolOf($('set-cli').value), $('set-model').value);
  options($('set-effort'), list.map((e) => [e, effortName(e)]), list.includes(want) ? want : list.includes('medium') ? 'medium' : list[0]);
  $('effort-label').hidden = !list.length;
}
export function fillModels() {
  const off = $('set-offline').checked;
  const tool = off ? null : toolOf($('set-cli').value), want = (tool && settings.choices[tool.id]) || {};
  for (const id of ['set-model', 'set-effort']) $(id).disabled = !tool;
  $('cli-label').hidden = off && settings.clis.length > 0; // with no tool found its row stays, for «Yeniden ara»
  $('model-label').hidden = !tool;
  if (!tool) {
    $('effort-label').hidden = true;
    $('set-model').replaceChildren();
    $('set-effort').replaceChildren();
    $('set-where').textContent = (settings.clis.length ? '' : t('Bu bilgisayarda bir yapay zekâ aracı bulunamadı. Claude Code, Codex, GitHub Copilot, Grok Build, Mistral Vibe, Antigravity ya da Cursor Agent kur, sonra «Yeniden ara»ya bas.') + ' ')
      + t('Çevrimdışı modda yapay zekâ çağrılmaz, her işi uygulamanın kodu yapar: düz küpleri (2x2–21x21) ve ayna küpü altı fotoğraftan ölçer. Sohbete yalnızca fotoğraf eklenir; yazı kutusunun yerinde fotoğraf ekleme ve küpü kurma düğmeleri durur. Çözme yolları, desenler, karıştır, sıfırla, geri al ve ileri al küpün altındadır.')
      + ' ' + t('2x2, 3x3 ve kutu bulmacalar (2x2x3, 3x5x5…): karşılıklı iki köşenin birer fotoğrafı yeter. Daha azında kalanı tahmin edilir.')
      + ' ' + t('4x4, 5x5 ve Skewb: iki karşılıklı köşe de olur; ikisi de gerekir.');
    return;
  }
  options($('set-model'), tool.models.length ? tool.models.map((m) => [m.id, modelName(m.label)]) : [['', t('Aracın kendi modeli (liste alınamadı)')]], want.model);
  $('set-where').textContent = tool.file + (tool.version ? ' · ' + t('sürüm {v}', { v: tool.version }) : '');
  fillEfforts(want.effort);
}
// Offline mode is ticked when no AI is asked; it stays ticked when no tool was found.
export function fillSettings() {
  $('set-offline').checked = !toolOf(settings.cli);
  $('set-offline').disabled = !settings.clis.length;
  options($('set-cli'), settings.clis.map((c) => [c.id, c.name]), settings.cli);
  $('set-cli').disabled = !settings.clis.length;
  fillModels();
}
export const fillLang = () => {
  options($('set-lang'), Object.entries(LANGS), getLang());
  $('set-theme').value = document.documentElement.dataset.theme;
};
$('set-cli').addEventListener('change', fillModels);
$('set-offline').addEventListener('change', fillModels);
$('set-model').addEventListener('change', () => fillEfforts($('set-effort').value));
$('find-clis').addEventListener('click', async () => {
  $('find-clis').disabled = true;
  $('find-clis').textContent = t('Aranıyor…');
  try { showChoice(await rcs.findClis()); } finally {
    $('find-clis').disabled = false;
    $('find-clis').textContent = t('Yeniden ara');
  }
  fillSettings();
});
$('show-guide').addEventListener('click', async () => {
  $('guide-text').textContent = await rcs.getGuide();
  $('guide').showModal();
});

$('open-settings').addEventListener('click', async () => {
  showChoice(await rcs.getSettings());
  fillLang();
  fillSettings();
  $('settings').returnValue = ''; // Esc leaves it as it is: a save made before must not be made again
  $('settings').showModal();
});
$('settings').addEventListener('close', async () => {
  if ($('settings').returnValue !== 'save') return;
  if ($('set-lang').value !== getLang()) {
    localStorage.setItem('lang', setLang($('set-lang').value));
    relabel();
  }
  setTheme($('set-theme').value);
  localStorage.setItem('theme', document.documentElement.dataset.theme);
  if (!settings.clis.length) return;
  const off = $('set-offline').checked, before = settings.cli + ' ' + settings.model;
  showChoice(await rcs.setSettings(off ? { cli: 'none', model: '', effort: '' }
    : { cli: $('set-cli').value, model: $('set-model').value, effort: $('set-effort').value }));
  if (off && before.trim() && $('messages').children.length > 1)
    addMessage('app', t('Çevrimdışı mod açık: sohbete yalnızca fotoğraf eklenir ve küp buradan kurulur; çözmek için küpün altındaki «Çöz» düğmesine bas.'));
  if (toolOf(settings.cli) && settings.cli + ' ' + settings.model !== before && $('messages').children.length > 1)
    addMessage('app', t('Araç ya da model değişti: yeni seçim önceki konuşmayı bilmiyor, ekrandaki küpü ise her mesajda görür.'));
});

let greeting = null; // the chat's first message: written again when the language changes
const welcomeText = () => {
  return bullets([
    'Bulmacanı fotoğraflarından kur ve çöz (97 bulmaca).',
    'Bulmacanı sol üstteki listeden seç.',
    'Fotoğrafları sürükle, yapıştır (Ctrl+V) ya da 📎 ile ekle: her yüzden bir tane; tam karşıdan, düz zeminde.',
    '2x2, 3x3 ve kutu bulmacalar (2x2x3, 3x5x5…): karşılıklı iki köşenin birer fotoğrafı yeter. Daha azında kalanı tahmin edilir.',
    '4x4, 5x5 ve Skewb: iki karşılıklı köşe de olur; ikisi de gerekir.',
    'Bulmaca kurulunca «çöz» yaz; «katman katman çöz» ya da «dama deseni yap» da olur.',
    'Yanlış renk mi var? «Açılım»a geç, «Boya»dan rengi seç, kareye tıkla.',
  ].map((line) => t(line)));
};
// The browser version cannot reach an AI tool: the chat's header points at the desktop app.
$('get-app').hidden = !document.documentElement.classList.contains('web');
// In the browser the theme and the language are changed straight from the chat header, not in Settings.
$('web-theme').addEventListener('click', () => {
  setTheme(THEMES[(THEMES.indexOf(document.documentElement.dataset.theme) + 1) % THEMES.length]);
  localStorage.setItem('theme', document.documentElement.dataset.theme);
});
const langMenu = (open) => {
  $('lang-menu').hidden = !open;
  $('web-lang').setAttribute('aria-expanded', String(open));
  if (!open) return;
  $('lang-menu').replaceChildren(...Object.entries(LANGS).map(([code, name]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('role', 'menuitemradio');
    b.setAttribute('aria-checked', String(code === getLang()));
    b.lang = code;
    b.textContent = name;
    b.addEventListener('click', () => {
      langMenu(false);
      if (code === getLang()) return;
      localStorage.setItem('lang', setLang(code));
      relabel();
    });
    return b;
  }));
  $('lang-menu').querySelector('[aria-checked="true"]').focus();
};
$('web-lang').addEventListener('click', () => langMenu($('lang-menu').hidden));
// On a phone the theme and the language sit in the top row, right of the puzzle box, so they are in
// reach whichever panel is open; on a wider screen they stay in the chat header, before Settings.
{
  const phone = matchMedia('(max-width: 760px)'), wrap = document.querySelector('.lang-wrap');
  const place = () => {
    langMenu(false);
    if (phone.matches) $('bar').append($('web-theme'), wrap);
    else $('open-settings').before($('web-theme'), wrap);
  };
  phone.addEventListener('change', place);
  place();
}
document.addEventListener('pointerdown', (e) => { if (!e.target.closest('.lang-wrap')) langMenu(false); });
$('lang-menu').addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { langMenu(false); $('web-lang').focus(); }
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    const items = [...$('lang-menu').children], i = items.indexOf(document.activeElement);
    items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
  }
});
// With an AI tool a message, without one the photo guide.
export function welcome() {
  greeting = settings && toolOf(settings.cli) ? addMessage('app', welcomeText()) : addGuide();
}
// Written again in the language now, or as the other of the two once the tool is another.
function greetAgain() {
  if (!greeting || !greeting.isConnected) return;
  const ai = !!(settings && toolOf(settings.cli));
  if (ai === (greeting.id !== 'photo-guide')) { if (ai) greeting.textContent = welcomeText(); else showGuide(); return; }
  const old = greeting;
  welcome();
  old.replaceWith(greeting);
}

// The language was changed: all that is written on the page is written again. What was said in the
// chat stays as it was said, but for the greeting.
export function relabel() {
  translatePage(document);
  nameSolve();
  layerHelp();
  namePuzzles();
  namePick();
  namePalette();
  buildTurnButtons();
  buildMethods(true);
  drawNet();
  if (solution) {
    $('hold').textContent = holdText();
    $('chips').replaceChildren();
    renderSolution();
  }
  renderTray();
  showUpdate();
  timer.relabel();
  learn.relabel();
  greetAgain();
  if (settings) showChoice(settings);
  else $('cli-name').textContent = t('yapay zekâ araçları aranıyor…');
}

$('cli-name').textContent = t('yapay zekâ araçları aranıyor…');
export const ready = rcs.getSettings().then(showChoice);
// Tools were found and none was ever chosen: it is said once, and the choice is the user's.
ready.then(() => {
  if (!settings.unchosen || !settings.clis.length || testing || localStorage.getItem('tools-told')) return;
  localStorage.setItem('tools-told', '1');
  addMessage('app', t('Yapay zekâ aracı bulundu: {names}. Hiçbiri seçili değil; uygulama yapay zekâ olmadan çalışıyor. İstenirse Ayarlar’da çevrimdışı mod kapatılıp bir araç seçilebilir.', { names: settings.clis.map((c) => c.name).join(', ') }));
});
