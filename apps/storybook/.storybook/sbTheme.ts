import { create } from 'storybook/theming';

/**
 * Storybook's own chrome, dressed in Nusa. Values are literals on purpose: the manager UI
 * lives outside the preview iframe and cannot read the design tokens' CSS custom properties.
 */
const fontBase =
  '"IBM Plex Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
const fontCode = '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace';

const shared = {
  brandTitle: 'Nusa Design System',
  brandUrl: './',
  brandTarget: '_self',
  fontBase,
  fontCode,
  appBorderRadius: 6,
  inputBorderRadius: 4,
} as const;

export const light = create({
  base: 'light',
  ...shared,
  brandImage: './nusa-logo.svg',
  colorPrimary: '#3967c1',
  colorSecondary: '#3967c1',
  appBg: '#f8fafd',
  appContentBg: '#ffffff',
  appPreviewBg: '#ffffff',
  appBorderColor: '#e3e8ee',
  textColor: '#111923',
  textMutedColor: '#485462',
  textInverseColor: '#ffffff',
  barBg: '#ffffff',
  barTextColor: '#485462',
  barSelectedColor: '#3967c1',
  barHoverColor: '#2a52a1',
  inputBg: '#ffffff',
  inputBorder: '#808a97',
  inputTextColor: '#111923',
});

export const dark = create({
  base: 'dark',
  ...shared,
  brandImage: './nusa-logo-dark.svg',
  colorPrimary: '#7caaff',
  colorSecondary: '#7caaff',
  appBg: '#091018',
  appContentBg: '#111923',
  appPreviewBg: '#111923',
  appBorderColor: '#313b49',
  textColor: '#f8fafd',
  textMutedColor: '#a9b2bd',
  textInverseColor: '#091018',
  barBg: '#111923',
  barTextColor: '#a9b2bd',
  barSelectedColor: '#7caaff',
  barHoverColor: '#aac8ff',
  inputBg: '#111923',
  inputBorder: '#808a97',
  inputTextColor: '#f8fafd',
});
