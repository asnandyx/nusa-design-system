import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '../Layout/Layout';
import { Text } from './Typography';

const meta = {
  title: 'Components/Typography/Text',
  component: Text,
  args: { children: 'Design once, ship to every product and every screen.' },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <Stack gap="2">
      <Text {...args} size="lg">
        Large — 16px. Lead paragraphs and comfortable reading.
      </Text>
      <Text {...args} size="md">
        Medium — 14px. The default for interface text.
      </Text>
      <Text {...args} size="sm">
        Small — 12px. Captions, hints and metadata.
      </Text>
      <Text {...args} mono>
        Mono — 13px. order_8f3a91c2
      </Text>
    </Stack>
  ),
};

export const Weights: Story = {
  render: (args) => (
    <Stack gap="2">
      <Text {...args} weight="regular">
        Regular 400
      </Text>
      <Text {...args} weight="medium">
        Medium 500
      </Text>
      <Text {...args} weight="semibold">
        Semibold 600
      </Text>
      <Text {...args} weight="bold">
        Bold 700
      </Text>
    </Stack>
  ),
};

/** Tones map to semantic colour tokens, so they stay legible in every brand and theme. */
export const Tones: Story = {
  render: (args) => (
    <Stack gap="2">
      {(
        [
          'primary',
          'secondary',
          'tertiary',
          'brand',
          'success',
          'warning',
          'danger',
          'info',
        ] as const
      ).map((tone) => (
        <Text key={tone} {...args} tone={tone}>
          {tone} — The quick brown fox jumps over the lazy dog.
        </Text>
      ))}
    </Stack>
  ),
};

export const Truncation: Story = {
  render: (args) => (
    <Stack gap="4" style={{ maxWidth: 320 }}>
      <Text {...args} truncate>
        One line only: a very long file name that will not fit in this narrow column at all.pdf
      </Text>
      <Text {...args} truncate={2}>
        Clamped to two lines: tokens are the single source of truth for colour, type, spacing, shape
        and motion — compiled for the web, iOS, Android and React Native from one set of files.
      </Text>
    </Stack>
  ),
};
