// Presets: ready-made sets of rules and the visitor's own saved ones.
// Pure logic, no DOM.

import { RULES, GROUPS, defaultSettings } from './engine.js';

const groupRules = (id) => GROUPS.find((g) => g.id === id).rules;

function withRules(on) {
  const s = defaultSettings();
  for (const r of RULES) s.rules[r.id] = on(r.id);
  return s;
}

/** Ready-made presets, in the order they are offered. */
export const BUILTIN_PRESETS = [
  { id: 'standard', label: 'Standard', make: () => defaultSettings() },
  {
    id: 'gentle',
    label: 'Gentle',
    // Only what is invisible or broken; layout and typography stay as they are.
    make: () => {
      const keep = new Set([...groupRules('invisible'), 'replacementChar', 'privateUse', 'normalize', 'unusualSpaces', 'lineEndings', 'trailingSpaces']);
      return withRules((id) => keep.has(id));
    },
  },
  {
    id: 'pdf',
    label: 'From PDF',
    make: () => {
      const s = defaultSettings();
      s.rules.joinLines = true;
      return s;
    },
  },
  {
    id: 'ascii',
    label: 'Plain ASCII',
    make: () => {
      const s = withRules((id) => id !== 'removeBlankLines' && id !== 'joinLines');
      s.options.normalizeForm = 'NFKC';
      return s;
    },
  },
  { id: 'all', label: 'All on', make: () => withRules(() => true) },
  { id: 'none', label: 'All off', make: () => withRules(() => false) },
];

const BUILTIN = new Map(BUILTIN_PRESETS.map((p) => [p.id, p]));
export const MAX_NAME = 40;
const MY = 'my:';

/** A copy of the parts of the settings a preset holds. */
export function snapshot(settings) {
  return { rules: { ...settings.rules }, options: { ...settings.options } };
}

export function settingsEqual(a, b) {
  for (const r of RULES) {
    if (Boolean(a.rules[r.id]) !== Boolean(b.rules[r.id])) return false;
    if (r.option && a.options[r.option.key] !== b.options[r.option.key]) return false;
  }
  return true;
}

/** Turns stored data into a valid settings object (unknown or broken parts fall back to the defaults). */
export function toSettings(stored) {
  const s = defaultSettings();
  for (const r of RULES) {
    if (typeof stored?.rules?.[r.id] === 'boolean') s.rules[r.id] = stored.rules[r.id];
    if (r.option) {
      const v = stored?.options?.[r.option.key];
      if (r.option.choices.some(([value]) => value === v)) s.options[r.option.key] = v;
    }
  }
  return s;
}

export const cleanName = (name) => String(name ?? '').replace(/\s+/g, ' ').trim().slice(0, MAX_NAME);
const sameName = (a, b) => a.toLocaleLowerCase('en') === b.toLocaleLowerCase('en');

/** Stored presets made safe to use: valid names, no duplicates, valid settings. */
export function loadCustom(list) {
  if (!Array.isArray(list)) return [];
  const out = [];
  for (const item of list) {
    const name = cleanName(item?.name);
    if (!name || out.some((p) => sameName(p.name, name))) continue;
    out.push({ name, settings: toSettings(item) });
    if (out.length >= 50) break;
  }
  return out;
}

export const storeCustom = (custom) => custom.map((p) => ({ name: p.name, ...snapshot(p.settings) }));

/** Why a name cannot be used, or null if it can. `except` is the name being renamed. */
export function nameProblem(name, custom, except = null) {
  const n = cleanName(name);
  if (!n) return 'Give the preset a name.';
  if (BUILTIN_PRESETS.some((p) => sameName(p.label, n))) return `"${n}" is a ready-made preset. Choose another name.`;
  if (custom.some((p) => sameName(p.name, n) && !(except && sameName(p.name, except)))) return `You already have a preset called "${n}".`;
  return null;
}

export const customId = (name) => MY + name;

/** Settings and label for a preset id, or null if it does not exist. */
export function resolvePreset(id, custom) {
  if (typeof id !== 'string') return null;
  if (BUILTIN.has(id)) return { id, label: BUILTIN.get(id).label, settings: BUILTIN.get(id).make() };
  if (id.startsWith(MY)) {
    const p = custom.find((c) => c.name === id.slice(MY.length));
    if (p) return { id, label: p.name, settings: toSettings(p.settings) };
  }
  return null;
}

/**
 * Which preset the current settings correspond to: the last chosen one if it
 * still matches, otherwise any preset that matches exactly, otherwise the
 * last chosen one marked as changed (or "Custom" when there is none).
 */
export function currentPreset(settings, lastId, custom) {
  const last = resolvePreset(lastId, custom);
  if (last && settingsEqual(settings, last.settings)) return { id: last.id, label: last.label, changed: false };
  for (const p of BUILTIN_PRESETS) {
    if (settingsEqual(settings, p.make())) return { id: p.id, label: p.label, changed: false };
  }
  for (const p of custom) {
    if (settingsEqual(settings, p.settings)) return { id: customId(p.name), label: p.name, changed: false };
  }
  if (last) return { id: last.id, label: last.label, changed: true };
  return { id: null, label: 'Custom', changed: true };
}
