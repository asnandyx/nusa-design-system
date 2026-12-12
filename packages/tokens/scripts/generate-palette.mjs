/**
 * Generates the primitive colour palette (tokens/base/color.palette.json).
 *
 * Every hue is built on the SAME perceptual lightness ramp in OKLCH. That is what makes the
 * system multi-brand safe: swapping `color.brand.*` from ink to plum or tosca keeps the
 * contrast of every semantic pairing intact, because step 600 of any hue is as dark as step 600
 * of any other hue.
 *
 * Run `pnpm --filter @nusa/tokens palette` after changing the config below, then rebuild.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { clampChroma, formatHex, wcagContrast } from 'culori';

const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

/** Shared lightness ramp (OKLCH L). 600 is tuned so white text on it always passes WCAG AA. */
const LIGHTNESS = {
  50: 0.975,
  100: 0.945,
  200: 0.895,
  300: 0.83,
  400: 0.74,
  500: 0.63,
  600: 0.53,
  700: 0.455,
  800: 0.385,
  900: 0.31,
  950: 0.24,
};

/** Chroma multipliers per step. `light` peaks earlier — yellows are only vivid when bright. */
const CHROMA_CURVES = {
  default: {
    50: 0.14,
    100: 0.28,
    200: 0.48,
    300: 0.7,
    400: 0.9,
    500: 1,
    600: 1,
    700: 0.9,
    800: 0.78,
    900: 0.64,
    950: 0.5,
  },
  light: {
    50: 0.25,
    100: 0.5,
    200: 0.8,
    300: 1,
    400: 1,
    500: 0.95,
    600: 0.82,
    700: 0.72,
    800: 0.62,
    900: 0.52,
    950: 0.42,
  },
};

/** Hue angle + peak chroma for every chromatic palette. Add a hue here to add a palette. */
const HUES = {
  blue: { h: 252, c: 0.19 },
  violet: { h: 302, c: 0.21 },
  pink: { h: 354, c: 0.2 },
  red: { h: 25, c: 0.2 },
  orange: { h: 48, c: 0.17 },
  amber: { h: 82, c: 0.17, curve: 'light' },
  green: { h: 152, c: 0.15 },
  teal: { h: 192, c: 0.12 },
  // Product accents. They stay clear of red, amber and green, which always mean status.
  ink: { h: 262, c: 0.15 }, // ERP
  plum: { h: 305, c: 0.15 }, // HRIS
  tosca: { h: 200, c: 0.1 }, // RME
};

/** Neutrals are a blue-tinted grey ("ink on paper"), a little stronger than a plain cool grey. */
const NEUTRAL = {
  h: 255,
  tint: 1.25, // multiplies the chroma of every step below
  steps: {
    0: [1, 0],
    50: [0.985, 0.003],
    100: [0.967, 0.005],
    200: [0.928, 0.008],
    300: [0.872, 0.011],
    400: [0.76, 0.015],
    500: [0.63, 0.018],
    600: [0.53, 0.02],
    700: [0.44, 0.022],
    800: [0.35, 0.022],
    850: [0.295, 0.021],
    900: [0.25, 0.02],
    950: [0.21, 0.018],
    1000: [0.17, 0.016],
  },
};

const toHex = (l, c, h) => formatHex(clampChroma({ mode: 'oklch', l, c, h }, 'oklch'));

const color = {
  $type: 'color',
  $description: 'Primitive palette. Generated — do not edit by hand.',
};

color.neutral = {};
for (const [step, [l, c]] of Object.entries(NEUTRAL.steps)) {
  color.neutral[step] = { $value: toHex(l, c * NEUTRAL.tint, NEUTRAL.h) };
}

for (const [name, { h, c, curve = 'default' }] of Object.entries(HUES)) {
  color[name] = {};
  for (const step of STEPS) {
    color[name][step] = { $value: toHex(LIGHTNESS[step], c * CHROMA_CURVES[curve][step], h) };
  }
}

mkdirSync(new URL('../tokens/base/', import.meta.url), { recursive: true });
writeFileSync(
  new URL('../tokens/base/color.palette.json', import.meta.url),
  JSON.stringify({ color }, null, 2) + '\n',
);

// Report: contrast of white text on every 600 step (must be ≥ 4.5 for AA).
const rows = Object.keys(HUES).map((name) => {
  const hex = color[name][600].$value;
  return `${name.padEnd(8)} 600 ${hex}  white:${wcagContrast('#fff', hex).toFixed(2)}`;
});
console.log(rows.join('\n'));
console.log(`\n✔ wrote tokens/base/color.palette.json (${Object.keys(color).length - 2} palettes)`);
