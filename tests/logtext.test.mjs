import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clean, defaultSettings } from '../js/engine.js';
import { loadNames } from '../js/chars.js';
import { describeChange, describeText, plainName, contextOf } from '../js/logtext.js';

function only(...ids) {
  const s = defaultSettings();
  for (const id of Object.keys(s.rules)) s.rules[id] = ids.includes(id);
  return s;
}
const names = (text, ...ids) => clean(text, only(...ids)).changes.map(describeChange);

test('common characters have everyday names without the name table', () => {
  assert.deepEqual(names('a \u2014 b', 'dashes'), ['em dash \u2192 hyphen']);
  assert.deepEqual(names('\u201Chi\u201D', 'quotes'), ['curly quote \u2192 straight quote', 'curly quote \u2192 straight quote']);
  assert.deepEqual(names('a\u200Bb', 'zeroWidth'), ['zero width space removed']);
  assert.deepEqual(names('a\u00A0b', 'unusualSpaces'), ['no-break space \u2192 space']);
});

test('repeated characters are counted', () => {
  assert.deepEqual(names('a   \nb', 'trailingSpaces'), ['3 spaces removed']);
  assert.equal(describeText('...'), '3 full stops');
  assert.equal(describeText('\u2014\u2014'), '2 em dashes');
  assert.equal(describeText(' \t\u00A0'), '3 blank characters');
  assert.equal(describeText('\u200B\u200D\u2060'), '3 invisible characters');
  assert.equal(describeText(''), null);
});

test('letters and digits stand for themselves', () => {
  assert.deepEqual(names('\uFB01sh', 'ligatures'), ['\uFB01 \u2192 fi']);
  assert.equal(describeText('caf\u00E9'), 'caf\u00E9');
  assert.deepEqual(names('a\u0308', 'normalize'), ['\u00E4: 2 characters \u2192 1']);
});

test('long or mixed changes are named after their rule', () => {
  assert.deepEqual(names('a <b>bold</b> b', 'htmlTags'), ['HTML tags removed', 'HTML tags removed']);
  assert.deepEqual(names('x?utm_source=news&id=4 https://e.com/p?utm_source=news&id=4', 'urlTracking'), ['Tracking codes in links removed']);
});

test('before the name table loads a character is named by its type, after it by its name', async () => {
  const change = { before: '\u202E', after: '', rules: ['bidi'] };
  assert.equal(describeChange(change), 'invisible format character removed');
  assert.equal(plainName(0x2a), 'punctuation mark');
  assert.ok(await loadNames());
  assert.equal(describeChange(change), 'right-to-left override removed');
  assert.equal(describeText('**'), '2 asterisks');
});

test('context: up to eight characters on each side, never past a line break', () => {
  const text = 'first line\nThe quick brown \u2014 fox jumps over\nlast';
  const at = text.indexOf('\u2014');
  assert.deepEqual(contextOf(text, at, at + 1), { pre: 'k brown ', post: ' fox jum', cutPre: true, cutPost: true });
  assert.deepEqual(contextOf(text, 11, 14), { pre: '', post: ' quick b', cutPre: false, cutPost: true });
  const end = text.indexOf('over') + 4;
  assert.deepEqual(contextOf(text, end - 4, end), { pre: 'x jumps ', post: '', cutPre: true, cutPost: false });
  assert.deepEqual(contextOf('ab', 1, 1), { pre: 'a', post: 'b', cutPre: false, cutPost: false });
});

test('context does not split characters outside the basic plane', () => {
  const text = '\u{1F600}\u{1F600}\u{1F600}x\u{1F600}\u{1F600}\u{1F600}';
  const at = text.indexOf('x');
  assert.deepEqual(contextOf(text, at, at + 1, 2), { pre: '\u{1F600}\u{1F600}', post: '\u{1F600}\u{1F600}', cutPre: true, cutPost: true });
});
