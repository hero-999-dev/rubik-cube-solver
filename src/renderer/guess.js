// What is said on the page while the cube on screen has squares that are a guess or were read with
// doubt (core/marks.js): the line on the stage, and the warning repeated with every solution.
import { countMarks } from '../core/marks.js';
import { t } from './i18n.js';
import { $, cube } from './state.js';

// Empty when nothing is marked. marks: how many squares are, on the cube on screen when left out.
export function guessWarning(marks = countMarks(cube)) {
  const { guess, doubt } = marks;
  return guess ? t('⚠ {k} kare tahmin: çözüm ekrandaki küpü çözer; tahmin yanlışsa eldeki küpü çözmez.', { k: guess })
    : doubt ? t('⚠ {d} kare kuşkulu: rengi ya da yeri yanlışsa çözüm eldeki küpü çözmez.', { d: doubt }) : '';
}

export function showLegend() {
  const { guess, doubt } = countMarks(cube), box = $('guess-note');
  box.hidden = !guess && !doubt;
  if (box.hidden) return;
  box.textContent = '⚠ ' + [guess && t('? = tahmin ({k} kare)', { k: guess }), doubt && t('! = kuşkulu ({d} kare)', { d: doubt })].filter(Boolean).join(' · ')
    + ' — ' + t('Alttan renk seçip kareye tıkla: rengi doğruysa da tıkla, işaret kalkar.');
}
