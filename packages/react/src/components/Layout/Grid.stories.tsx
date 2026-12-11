import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { Grid } from './Layout';

const cell: CSSProperties = {
  padding: 'var(--nusa-space-6) var(--nusa-space-4)',
  borderRadius: 'var(--nusa-radius-md)',
  background: 'var(--nusa-color-fill-brand-soft)',
  color: 'var(--nusa-color-text-brand)',
  font: 'var(--nusa-text-label-md)',
  textAlign: 'center',
};
const cells = (n: number) =>
  Array.from({ length: n }, (_, i) => (
    <div key={i} style={cell}>
      {i + 1}
    </div>
  ));

const meta = {
  title: 'Components/Layout/Grid',
  component: Grid,
  args: { gap: '4' },
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

/** One column on phones, two on tablets, four on desktops. */
export const ResponsiveColumns: Story = {
  args: { columns: { base: 1, md: 2, xl: 4 } },
  render: (args) => <Grid {...args}>{cells(8)}</Grid>,
};

/**
 * `minItemWidth` needs no breakpoints at all: the grid fits as many columns as the *container*
 * allows. Use it for card lists that live in sidebars, modals and full pages alike.
 */
export const AutoFit: Story = {
  args: { minItemWidth: '12rem' },
  render: (args) => <Grid {...args}>{cells(6)}</Grid>,
};
