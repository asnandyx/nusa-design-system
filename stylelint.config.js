/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard'],
  ignoreFiles: ['**/dist/**', '**/storybook-static/**', '**/node_modules/**', '**/coverage/**'],
  rules: {
    // BEM-style names with the system prefix: .nusa-button, .nusa-button__label, .nusa-button--primary
    'selector-class-pattern': [
      '^[a-z][a-z0-9]*(-[a-z0-9]+)*(__[a-z0-9]+(-[a-z0-9]+)*)?(--[a-z0-9]+(-[a-z0-9]+)*)?$',
      { message: 'Use lowercase BEM: block, block__element, block--modifier' },
    ],
    // Prefix notation (min-width) keeps media queries working on iOS 15 and older Android browsers.
    'media-feature-range-notation': 'prefix',
    // Custom properties carry the system prefix and stay lowercase.
    'custom-property-pattern': [
      '^[a-z][a-z0-9]*(-[a-z0-9]+)*$',
      { message: 'Custom properties are lowercase and hyphenated' },
    ],
    // Blank lines are Prettier's job.
    'rule-empty-line-before': null,
    'declaration-empty-line-before': null,
    'comment-empty-line-before': null,
    'custom-property-empty-line-before': null,
  },
};
