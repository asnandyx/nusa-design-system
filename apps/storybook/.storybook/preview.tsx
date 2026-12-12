// Latin subset only: this Storybook is written in English and Indonesian.
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-500.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-sans/latin-700.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import '@nusa/tokens/css';
import './preview.css';

import { DocsContainer } from '@storybook/addon-docs/blocks';
import type { Preview } from '@storybook/react-vite';
import { useSyncExternalStore } from 'react';
import type { ComponentProps } from 'react';
import { ThemeProvider } from '@nusa/react';
import { brands, defaultBrand } from '@nusa/tokens';
import { getGlobals, initialGlobals, subscribe, syncGlobals } from './globals';
import { dark, light } from './sbTheme';

/** Product brands are acronyms (ERP, HRIS, RME); anything longer is shown capitalised. */
const brandName = (brand: string) =>
  brand.length <= 4 ? brand.toUpperCase() : brand[0]!.toUpperCase() + brand.slice(1);

/** The docs chrome (headings, tables, code blocks) follows the theme switch too. */
function ThemedDocsContainer(props: ComponentProps<typeof DocsContainer>) {
  const globals = useSyncExternalStore(subscribe, getGlobals);
  return <DocsContainer {...props} theme={globals.theme === 'dark' ? dark : light} />;
}

const preview: Preview = {
  tags: ['autodocs'],

  initialGlobals,

  globalTypes: {
    brand: {
      description: 'Product brand',
      toolbar: {
        title: 'Brand',
        icon: 'paintbrush',
        dynamicTitle: true,
        items: brands.map((brand) => ({
          value: brand,
          title: brand === defaultBrand ? `${brandName(brand)} (default)` : brandName(brand),
        })),
      },
    },
    theme: {
      description: 'Colour mode',
      toolbar: {
        title: 'Theme',
        icon: 'sun',
        dynamicTitle: true,
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
      },
    },
    density: {
      description: 'Control density',
      toolbar: {
        title: 'Density',
        icon: 'ruler',
        dynamicTitle: true,
        items: [
          { value: 'default', title: 'Default density' },
          { value: 'compact', title: 'Compact density' },
        ],
      },
    },
  },

  decorators: [
    (Story, context) => {
      const { brand, theme, density } = context.globals;
      syncGlobals({ brand, theme, density });
      return (
        <ThemeProvider brand={brand} colorMode={theme} density={density}>
          <Story />
        </ThemeProvider>
      );
    },
  ],

  parameters: {
    layout: 'padded',
    // The theme switch owns the background.
    backgrounds: { disable: true },
    controls: {
      expanded: true,
      sort: 'requiredFirst',
      matchers: { color: /(background|color)$/i, date: /Date$/i },
    },
    docs: {
      container: ThemedDocsContainer,
      toc: { headingSelector: 'h2, h3', title: 'On this page' },
    },
    a11y: {
      // Report accessibility violations in the panel without failing the run.
      test: 'todo',
    },
    viewport: {
      options: {
        phone: { name: 'Phone · 390', styles: { width: '390px', height: '844px' }, type: 'mobile' },
        phoneLarge: {
          name: 'Large phone · 480 (sm)',
          styles: { width: '480px', height: '932px' },
          type: 'mobile',
        },
        tablet: {
          name: 'Tablet · 768 (md)',
          styles: { width: '768px', height: '1024px' },
          type: 'tablet',
        },
        laptop: {
          name: 'Laptop · 1024 (lg)',
          styles: { width: '1024px', height: '768px' },
          type: 'desktop',
        },
        desktop: {
          name: 'Desktop · 1280 (xl)',
          styles: { width: '1280px', height: '800px' },
          type: 'desktop',
        },
        wide: {
          name: 'Wide · 1536 (2xl)',
          styles: { width: '1536px', height: '864px' },
          type: 'desktop',
        },
      },
    },
    options: {
      storySort: {
        order: [
          'Welcome',
          'Getting started',
          [
            'Installation',
            'Theming and brands',
            'Cross-platform tokens',
            'Responsive design',
            'Accessibility',
            'Governance',
          ],
          'Foundations',
          [
            'Color',
            'Typography',
            'Spacing and sizing',
            'Shape and elevation',
            'Motion',
            'Iconography',
          ],
          'Components',
          [
            'Actions',
            'Forms',
            'Feedback',
            'Data display',
            'Typography',
            'Layout',
            'Navigation',
            'Overlays',
            'Theming',
          ],
          'Patterns',
        ],
      },
    },
  },
};

export default preview;
