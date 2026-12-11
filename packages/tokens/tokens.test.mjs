import { readdirSync, readFileSync } from 'node:fs';
import { wcagContrast } from 'culori';
import { describe, expect, it } from 'vitest';

const docs = JSON.parse(readFileSync(new URL('./dist/docs/tokens.json', import.meta.url), 'utf8'));
const load = (brand, mode) =>
  JSON.parse(readFileSync(new URL(`./dist/json/${brand}.${mode}.json`, import.meta.url), 'utf8'));
const get = (tokens, name) => name.split('.').reduce((node, key) => node?.[key], tokens);

const ROLES = ['brand', 'success', 'warning', 'danger', 'info'];
const SURFACES = ['base', 'sunken', 'raised', 'overlay'];
const ACCENTS = ['blue', 'violet', 'pink', 'orange', 'green', 'teal'];

/** [foreground, background, minimum WCAG contrast ratio] */
const PAIRS = [
  // Body text on every surface — AA (4.5:1)
  ...SURFACES.flatMap((s) =>
    [
      'primary',
      'secondary',
      'tertiary',
      'brand',
      'link',
      'success',
      'warning',
      'danger',
      'info',
    ].map((t) => [`color.text.${t}`, `color.surface.${s}`, 4.5]),
  ),
  ['color.text.inverse', 'color.surface.inverse', 4.5],
  // Text on strong fills, in every interaction state
  ...['neutral', ...ROLES].flatMap((r) =>
    ['strong', 'strong-hover', 'strong-active'].map((state) => [
      `color.text.on-${r}`,
      `color.fill.${r}.${state}`,
      4.5,
    ]),
  ),
  // Role-coloured text on its own soft fill (badges, alerts)
  ...ROLES.flatMap((r) =>
    ['soft', 'soft-hover'].map((state) => [`color.text.${r}`, `color.fill.${r}.${state}`, 4.5]),
  ),
  ['color.text.primary', 'color.fill.neutral.soft', 4.5],
  ['color.text.secondary', 'color.fill.neutral.soft', 4.5],
  ['color.text.brand', 'color.fill.selected', 4.5],
  ...ACCENTS.map((a) => [`color.accent.${a}.text`, `color.accent.${a}.soft`, 4.5]),
  // Non-text UI — 3:1 (WCAG 1.4.11)
  ...SURFACES.flatMap((s) => [
    ['color.border.strong', `color.surface.${s}`, 3],
    ['color.border.focus', `color.surface.${s}`, 3],
  ]),
  ...['brand', 'success', 'danger', 'info'].map((r) => [
    `color.fill.${r}.strong`,
    'color.surface.base',
    3,
  ]),
];

describe('token build', () => {
  it('emits every brand and both modes', () => {
    expect(docs.brands.map((b) => b.name)).toEqual(
      expect.arrayContaining(['nusa', 'lagoon', 'ember', 'orchid']),
    );
    expect(docs.modes).toEqual(['light', 'dark']);
  });

  it('gives every theme token a dark value', () => {
    const missing = docs.tokens
      .filter((t) => t.layer === 'theme' && !t.valueDark)
      .map((t) => t.name);
    expect(missing).toEqual([]);
  });
});

describe.each(docs.brands.map((b) => b.name))('contrast — brand "%s"', (brand) => {
  describe.each(docs.modes)('%s mode', (mode) => {
    const tokens = load(brand, mode);
    it.each(PAIRS)('%s on %s ≥ %d:1', (fg, bg, min) => {
      const ratio = wcagContrast(get(tokens, fg), get(tokens, bg));
      expect(
        ratio,
        `${fg} (${get(tokens, fg)}) on ${bg} (${get(tokens, bg)}) = ${ratio.toFixed(2)}:1`,
      ).toBeGreaterThanOrEqual(min);
    });
  });
});

describe('Android resources', () => {
  const dir = new URL('./dist/android/', import.meta.url);
  const brands = readdirSync(dir).filter((name) => name !== 'compose');
  const parse = (path) => {
    const xml = readFileSync(new URL(path, dir), 'utf8');
    expect(xml.startsWith('<?xml version="1.0" encoding="utf-8"?>')).toBe(true);
    return [...xml.matchAll(/<(color|dimen) name="([^"]+)">([^<]+)<\/\1>/g)].map((m) => ({
      tag: m[1],
      name: m[2],
      value: m[3],
    }));
  };

  it('has one resource folder per brand', () => {
    expect(brands.sort()).toEqual(docs.brands.map((b) => b.name).sort());
  });

  it.each(brands)('%s: valid names and values, the same colours in day and night', (brand) => {
    const day = parse(`${brand}/res/values/colors.xml`);
    const night = parse(`${brand}/res/values-night/colors.xml`);
    const dimens = parse(`${brand}/res/values/dimens.xml`);
    for (const resource of [...day, ...night, ...dimens]) {
      expect(resource.name).toMatch(/^[a-z][a-z0-9_]*$/);
    }
    for (const color of [...day, ...night]) expect(color.value).toMatch(/^#[0-9A-F]{8}$/);
    for (const dimen of dimens) expect(dimen.value).toMatch(/^\d+(\.\d+)?dp$/);
    expect(new Set(day.map((r) => r.name)).size).toBe(day.length);
    expect(night.map((r) => r.name)).toEqual(day.map((r) => r.name));
  });
});
