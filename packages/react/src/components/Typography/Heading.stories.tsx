import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '../Layout/Layout';
import { Heading, Text } from './Typography';

const meta = {
  title: 'Components/Typography/Heading',
  component: Heading,
  args: { children: 'One system, every product' },
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** `display` and `xl` step down one size on phones — switch the viewport to see it. */
export const Scale: Story = {
  render: (args) => (
    <Stack gap="4">
      {(['display', 'xl', 'lg', 'md', 'sm', 'xs'] as const).map((size) => (
        <Stack
          key={size}
          direction={{ base: 'column', md: 'row' }}
          gap={{ base: '1', md: '6' }}
          align="baseline"
        >
          <Text mono tone="tertiary" style={{ width: 72, flex: 'none' }}>
            {size}
          </Text>
          <Heading {...args} size={size} />
        </Stack>
      ))}
    </Stack>
  ),
};

/**
 * `level` is for the document outline, `size` is for looks. Here an `<h2>` is rendered small so
 * the outline stays correct inside a compact card.
 */
export const LevelVersusSize: Story = {
  args: { level: 2, size: 'sm', children: 'Billing details' },
};
