import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { Button } from '../Button/Button';
import { Text } from '../Typography/Typography';
import { Stack } from './Layout';

const box: CSSProperties = {
  padding: 'var(--nusa-space-3) var(--nusa-space-4)',
  borderRadius: 'var(--nusa-radius-md)',
  background: 'var(--nusa-color-fill-brand-soft)',
  color: 'var(--nusa-color-text-brand)',
  font: 'var(--nusa-text-label-md)',
};
const Box = ({ children }: { children: string }) => <div style={box}>{children}</div>;

const meta = {
  title: 'Components/Layout/Stack',
  component: Stack,
  args: { gap: '4' },
  argTypes: {
    direction: { control: 'inline-radio', options: ['column', 'row'] },
    gap: { control: 'select', options: ['0', '1', '2', '3', '4', '6', '8', '12'] },
  },
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Stack {...args}>
      <Box>One</Box>
      <Box>Two</Box>
      <Box>Three</Box>
    </Stack>
  ),
};

/**
 * `direction` and `gap` accept a value per breakpoint. This one stacks on phones and sits in a
 * row from `md` (768px) up. Resize the canvas or use the viewport toolbar.
 */
export const Responsive: Story = {
  args: { direction: { base: 'column', md: 'row' }, gap: { base: '2', md: '6' } },
  argTypes: { direction: { control: 'object' }, gap: { control: 'object' } },
  render: (args) => (
    <Stack {...args}>
      <Box>Stacked on phones</Box>
      <Box>Side by side from tablet</Box>
      <Box>No JavaScript involved</Box>
    </Stack>
  ),
};

/** A classic page header: title on the left, actions on the right, wrapping when space runs out. */
export const Alignment: Story = {
  render: () => (
    <Stack direction="row" align="center" justify="between" gap="4" wrap>
      <Text weight="semibold" size="lg">
        Invoices
      </Text>
      <Stack direction="row" gap="2">
        <Button variant="secondary">Export</Button>
        <Button variant="primary">New invoice</Button>
      </Stack>
    </Stack>
  ),
};
