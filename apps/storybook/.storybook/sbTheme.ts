import { create } from 'storybook/theming';

/**
 * Storybook's own chrome, dressed in Nusa. Values are literals on purpose: the manager UI
 * lives outside the preview iframe and cannot read the design tokens' CSS custom properties.
 */
const fontBase =
  '"Inter Variable", Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
const fontCode =
  '"JetBrains Mono Variable", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';

const shared = {
  brandTitle: 'Nusa Design System',
  brandUrl: './',
  brandTarget: '_self',
  fontBase,
  fontCode,
  appBorderRadius: 8,
  inputBorderRadius: 8,
} as const;

export const light = create({
  base: 'light',
  ...shared,
  brandImage: './nusa-logo.svg',
  colorPrimary: '#5253e1',
  colorSecondary: '#5253e1',
  appBg: '#f9fafc',
  appContentBg: '#ffffff',
  appPreviewBg: '#ffffff',
  appBorderColor: '#e4e7ed',
  textColor: '#141821',
  textMutedColor: '#4d535f',
  textInverseColor: '#ffffff',
  barBg: '#ffffff',
  barTextColor: '#4d535f',
  barSelectedColor: '#5253e1',
  barHoverColor: '#4140bc',
  inputBg: '#ffffff',
  inputBorder: '#848994',
  inputTextColor: '#141821',
});

export const dark = create({
  base: 'dark',
  ...shared,
  brandImage: './nusa-logo-dark.svg',
  colorPrimary: '#94a2ff',
  colorSecondary: '#94a2ff',
  appBg: '#0c0f17',
  appContentBg: '#141821',
  appPreviewBg: '#141821',
  appBorderColor: '#353b46',
  textColor: '#f9fafc',
  textMutedColor: '#acb1bb',
  textInverseColor: '#0c0f17',
  barBg: '#141821',
  barTextColor: '#acb1bb',
  barSelectedColor: '#94a2ff',
  barHoverColor: '#b8c3ff',
  inputBg: '#141821',
  inputBorder: '#848994',
  inputTextColor: '#f9fafc',
});
