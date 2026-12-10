// Words for the change log: a plain-language name for a change ("em dash →
// hyphen", "2 spaces removed") and the bit of original text around it.
// Pure logic, no DOM.

import { nameOf, typeOf, hex } from './chars.js';
import { ruleById } from './engine.js';

// Everyday names for the characters that turn up most. They also cover the
// time before the Unicode name table has loaded.
const EVERYDAY = new Map([
  [0x20, 'space'], [0x0a, 'line break'], [0x0d, 'carriage return'], [0x09, 'tab'],
  [0x2d, 'hyphen'], [0x22, 'straight quote'], [0x27, 'straight apostrophe'], [0x2e, 'full stop'],
  [0xa0, 'no-break space'], [0xad, 'soft hyphen'],
  [0x2010, 'hyphen character'], [0x2011, 'non-breaking hyphen'], [0x2012, 'figure dash'],
  [0x2013, 'en dash'], [0x2014, 'em dash'], [0x2015, 'horizontal bar'], [0x2212, 'minus sign'],
  [0x2018, 'curly single quote'], [0x2019, 'curly apostrophe'], [0x201c, 'curly quote'], [0x201d, 'curly quote'],
  [0x2026, 'ellipsis'], [0x2022, 'bullet'],
  [0x200b, 'zero width space'], [0x200c, 'zero width non-joiner'], [0x200d, 'zero width joiner'],
  [0x2060, 'word joiner'], [0xfeff, 'byte order mark'], [0xfffd, 'replacement character'],
]);

const BLANK = /^[ \t\p{Zs}]+$/u;
const UNSEEN = /^[\p{Cf}\p{Cc}\p{Zl}\p{Zp}\p{Mn}\u{E0000}-\u{E0FFF}]+$/u;
const WORD = /^[\p{L}\p{N}][\p{L}\p{N}\p{M}]{0,11}$/u; // letters and digits are shown as they are
const LONG = 6; // more different characters than this and the rule says it better

/** Plain name of one character, in lower case. */
export function plainName(cp) {
  if (EVERYDAY.has(cp)) return EVERYDAY.get(cp);
  const name = nameOf(cp);
  if (name) return name.toLowerCase();
  // The name table is not loaded (yet), or has no name: say what kind it is.
  const type = typeOf(cp).replace(/\s*\(.*\)$/, '').toLowerCase();
  if (type === 'character') return hex(cp);
  return type === 'punctuation' ? 'punctuation mark' : type;
}

function many(n, name) {
  if (n === 1) return name;
  return `${n} ${name}${/(s|sh|ch|x)$/.test(name) ? 'es' : 's'}`;
}

/**
 * Describes a short text: "em dash", "2 spaces", "3 invisible characters".
 * Letters and digits stand for themselves. Null when the text is too mixed.
 */
export function describeText(text) {
  const cps = Array.from(text, (ch) => ch.codePointAt(0));
  if (!cps.length) return null;
  if (text === '\r\n') return 'line break (CR LF)';
  if (WORD.test(text)) return text;
  const kinds = new Set(cps);
  if (kinds.size === 1) return many(cps.length, plainName(cps[0]));
  if (BLANK.test(text)) return `${cps.length} blank characters`;
  if (UNSEEN.test(text)) return `${cps.length} invisible characters`;
  if (cps.length === 2) return `${plainName(cps[0])} and ${plainName(cps[1])}`;
  return null;
}

/**
 * Plain-language name of a change: "em dash → hyphen", "zero width space
 * removed", "2 spaces → space". Long or mixed changes (an HTML tag, a link
 * parameter) are named after their rule instead.
 */
export function describeChange(change) {
  const before = change.before || '';
  const after = change.after || '';
  const label = () => change.rules.map((id) => ruleById(id).label).join(', then ');
  const short = (text) => (new Set(text).size <= LONG ? describeText(text) : null);
  if (!before) {
    const a = short(after);
    return a ? `${a} added` : `${label()}: added`;
  }
  const b = short(before);
  if (!after) return b ? `${b} removed` : `${label()} removed`;
  const a = short(after);
  // The same letter stored another way (an accent as its own character) looks identical: count instead.
  if (b && a && before !== after && before.normalize('NFC') === after.normalize('NFC')) {
    return `${after}: ${Array.from(before).length} characters \u2192 ${Array.from(after).length}`;
  }
  if (b && a) return b === a ? `${b} replaced` : `${b} \u2192 ${a}`;
  if (b) return `${b} replaced`;
  return `${label()} replaced`;
}

/**
 * The original text just before and after a change, at most `max` characters
 * on each side and never past a line break. `cutPre` / `cutPost` say whether
 * more of the line was left out.
 */
export function contextOf(input, os, oe, max = 8) {
  const isBreak = (ch) => ch === '\n' || ch === '\r' || ch === '\u2028' || ch === '\u2029';
  let from = os;
  let n = 0;
  while (from > 0 && n < max) {
    let step = 1;
    const code = input.charCodeAt(from - 1);
    if (code >= 0xdc00 && code <= 0xdfff && from > 1) {
      const lead = input.charCodeAt(from - 2);
      if (lead >= 0xd800 && lead <= 0xdbff) step = 2;
    }
    if (isBreak(input[from - 1])) break;
    from -= step;
    n++;
  }
  let to = oe;
  n = 0;
  while (to < input.length && n < max) {
    if (isBreak(input[to])) break;
    const code = input.charCodeAt(to);
    to += code >= 0xd800 && code <= 0xdbff && to + 1 < input.length ? 2 : 1;
    n++;
  }
  return {
    pre: input.slice(from, os),
    post: input.slice(oe, to),
    cutPre: from > 0 && !isBreak(input[from - 1]),
    cutPost: to < input.length && !isBreak(input[to]),
  };
}
