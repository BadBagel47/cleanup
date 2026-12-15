import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clean, defaultSettings, RULES } from '../js/engine.js';
import { BUILTIN_PRESETS, resolvePreset, currentPreset, loadCustom, storeCustom, nameProblem, settingsEqual, snapshot, customId, MAX_NAME } from '../js/presets.js';

const on = (s) => RULES.filter((r) => s.rules[r.id]).map((r) => r.id).sort();

test('ready-made presets', () => {
  assert.deepEqual(BUILTIN_PRESETS.map((p) => p.id), ['standard', 'gentle', 'pdf', 'ascii', 'all', 'none']);
  assert.ok(settingsEqual(resolvePreset('standard', []).settings, defaultSettings()));
  assert.equal(on(resolvePreset('all', []).settings).length, RULES.length);
  assert.equal(on(resolvePreset('none', []).settings).length, 0);
  const pdf = resolvePreset('pdf', []).settings;
  assert.deepEqual(on(pdf), [...on(defaultSettings()), 'joinLines'].sort());
  const ascii = resolvePreset('ascii', []).settings;
  assert.ok(ascii.rules.asciiOnly && ascii.rules.accents && ascii.rules.emoji && ascii.rules.quotes);
  assert.ok(!ascii.rules.joinLines && !ascii.rules.removeBlankLines);
  assert.equal(ascii.options.normalizeForm, 'NFKC');
});

test('every ready-made preset differs from the others', () => {
  const made = BUILTIN_PRESETS.map((p) => p.make());
  for (let i = 0; i < made.length; i++) for (let j = i + 1; j < made.length; j++) assert.ok(!settingsEqual(made[i], made[j]), `${i} vs ${j}`);
});

test('Gentle keeps layout and typography, removes invisible and broken characters', () => {
  const s = resolvePreset('gentle', []).settings;
  const text = 'Hello\u200B  world \u2013 \u201Cquote\u201D\u00A0x\uFFFD  \n\n\n\n  indented\u00AD';
  assert.equal(clean(text, s).output, 'Hello  world \u2013 \u201Cquote\u201D x\n\n\n\n  indented');
});

test('From PDF joins broken lines', () => {
  assert.equal(clean('one\ntwo\n\nthree', resolvePreset('pdf', []).settings).output, 'one two\n\nthree');
});

test('Plain ASCII leaves only basic ASCII', () => {
  const out = clean('Sm\u00F6rg\u00E5s \u2013 \u201Cok\u201D \u{1F600} x\u00B2\u2026', resolvePreset('ascii', []).settings).output;
  assert.match(out, /^[\x09\x0A\x20-\x7E]*$/);
  assert.equal(out, 'Smorgas - "ok" x2...');
});

test('current preset: exact match, changed, and custom', () => {
  const s = defaultSettings();
  assert.deepEqual(currentPreset(s, 'standard', []), { id: 'standard', label: 'Standard', changed: false });
  assert.deepEqual(currentPreset(s, undefined, []), { id: 'standard', label: 'Standard', changed: false });
  s.rules.quotes = true;
  assert.deepEqual(currentPreset(s, 'standard', []), { id: 'standard', label: 'Standard', changed: true });
  assert.deepEqual(currentPreset(s, null, []), { id: null, label: 'Custom', changed: true });
  const custom = loadCustom([{ name: 'Mine', ...snapshot(s) }]);
  assert.deepEqual(currentPreset(s, 'standard', custom), { id: customId('Mine'), label: 'Mine', changed: false });
  // matching settings found under another preset
  assert.deepEqual(currentPreset(resolvePreset('pdf', []).settings, 'standard', []), { id: 'pdf', label: 'From PDF', changed: false });
});

test('stored presets are cleaned up', () => {
  const list = loadCustom([
    { name: '  My   preset ', rules: { emoji: true, bogus: 1 }, options: { tabWidth: '2', normalizeForm: 'XYZ' } },
    { name: 'my preset', rules: {} },
    { name: '' },
    null,
    { name: 'x'.repeat(80) },
  ]);
  assert.deepEqual(list.map((p) => p.name), ['My preset', 'x'.repeat(MAX_NAME)]);
  assert.equal(list[0].settings.rules.emoji, true);
  assert.equal(list[0].settings.options.tabWidth, '2');
  assert.equal(list[0].settings.options.normalizeForm, 'NFC');
  assert.deepEqual(loadCustom('nope'), []);
  const round = loadCustom(JSON.parse(JSON.stringify(storeCustom(list))));
  assert.ok(settingsEqual(round[0].settings, list[0].settings));
});

test('names', () => {
  const custom = loadCustom([{ name: 'Mine' }]);
  assert.equal(nameProblem('  ', custom), 'Give the preset a name.');
  assert.match(nameProblem('standard', custom), /ready-made/);
  assert.match(nameProblem('MINE', custom), /already have/);
  assert.equal(nameProblem('Mine', custom, 'Mine'), null);
  assert.equal(nameProblem('Other', custom), null);
});
