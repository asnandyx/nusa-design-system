import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/react-vite';
import remarkGfm from 'remark-gfm';
import { mergeConfig } from 'vite';

// `title` is not in StorybookConfig's type, but Storybook reads it as a preset for the static
// page's <title> ("Nusa Design System - Storybook" instead of "storybook - Storybook").
const config: StorybookConfig & { title: string } = {
  title: 'Nusa Design System',
  framework: { name: '@storybook/react-vite', options: {} },
  stories: [
    '../src/**/*.mdx',
    '../src/**/*.stories.@(ts|tsx)',
    // Component stories live next to the components they document.
    '../../../packages/react/src/**/*.stories.@(ts|tsx)',
  ],
  addons: [
    {
      name: '@storybook/addon-docs',
      // GitHub-flavoured markdown: tables, task lists and strikethrough in MDX pages.
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } },
    },
    '@storybook/addon-a11y',
  ],
  staticDirs: ['../public'],
  core: { disableTelemetry: true },
  typescript: { reactDocgen: 'react-docgen' },
  viteFinal: (viteConfig) =>
    mergeConfig(viteConfig, {
      resolve: {
        alias: {
          // Point at source so stories hot-reload without rebuilding the library.
          '@nusa/react': fileURLToPath(
            new URL('../../../packages/react/src/index.ts', import.meta.url),
          ),
        },
      },
    }),
};

export default config;
