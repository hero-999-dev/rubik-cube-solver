// The lessons' words, one file per language (words-<lang>.js), each a map from a text key of
// core/lessons/index.js to the text. A text is paragraphs split by a blank line; lines that start with
// «- » are a list; moves are written in `backticks`. test/lessons.test.js checks that every language has
// every text the lessons show, and nothing more.
import tr from './words-tr.js';
import en from './words-en.js';
import pl from './words-pl.js';
import fr from './words-fr.js';
import es from './words-es.js';
import pt from './words-pt.js';
import it from './words-it.js';
import de from './words-de.js';
// The twisty puzzles' lessons (part 3), one file per language as well.
import twTr from './words-twisty-tr.js';
import twEn from './words-twisty-en.js';
import twPl from './words-twisty-pl.js';
import twFr from './words-twisty-fr.js';
import twEs from './words-twisty-es.js';
import twPt from './words-twisty-pt.js';
import twIt from './words-twisty-it.js';
import twDe from './words-twisty-de.js';

export const LESSON_WORDS = {
  tr: { ...tr, ...twTr },
  en: { ...en, ...twEn },
  pl: { ...pl, ...twPl },
  fr: { ...fr, ...twFr },
  es: { ...es, ...twEs },
  pt: { ...pt, ...twPt },
  it: { ...it, ...twIt },
  de: { ...de, ...twDe },
};
// The text in a language, or null when that language does not have it.
export const lessonText = (key, lang) => {
  const words = LESSON_WORDS[lang] || LESSON_WORDS.tr;
  return Object.hasOwn(words, key) ? words[key] : null;
};
