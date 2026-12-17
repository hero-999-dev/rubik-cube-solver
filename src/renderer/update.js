// The update notice (desktop only; main asks GitHub, the web build has no onUpdate).
import { t } from './i18n.js';
import { rcs, $ } from './state.js';

// ---------- update notice (desktop only; main asks GitHub, the web build has no onUpdate) ----------
export let updateNow = null; // the state main sent last: null, or { phase, version, how, got, total, code, detail }
export const setUpdateNow = (v) => { updateNow = v; };
export function showUpdate() {
  const u = updateNow;
  $('update').hidden = !u;
  if (!u) return;
  const why = {
    network: t('indirme yarıda kaldı'),
    verify: t('indirilen dosya doğrulanamadı'),
    write: t('program klasörüne yazılamadı'),
    start: t('yeni sürüm başlatılamadı'),
  };
  $('update').classList.toggle('error', u.phase === 'error');
  $('update-text').textContent = u.phase === 'download' ? t('Güncelleme indiriliyor: {v} · %{p}', { v: u.version, p: Math.floor((100 * u.got) / (u.total || 1)) })
    : u.phase === 'restart' ? t('Yeni sürüm başlatılıyor…')
      : u.phase === 'error' ? t('Güncellenemedi ({why}). Bu sürüm olduğu gibi çalışmaya devam ediyor.', { why: why[u.code] || u.detail || u.code })
        : t('Güncelleme var: {v}', { v: u.version });
  $('update-text').title = u.phase === 'error' && u.detail ? u.detail : '';
  $('update-bar').hidden = u.phase !== 'download';
  if (u.phase === 'download') $('update-bar').value = u.total ? u.got / u.total : 0;
  $('update-go').closest('.update-row').hidden = u.phase === 'download' || u.phase === 'restart';
  $('update-go').textContent = t(u.phase === 'error' ? 'Tekrar dene' : 'Güncelle');
  $('update-go').title = u.how === 'page' ? t('İndirme sayfası tarayıcıda açılır') : t('Yeni sürüm indirilir, bu dosyanın yerine geçer ve yeniden başlar');
}
if (window.rcs && rcs.onUpdate) rcs.onUpdate((state) => { updateNow = state; showUpdate(); });
$('update-go').addEventListener('click', () => rcs.updateGo());
$('update-later').addEventListener('click', () => rcs.updateLater());
