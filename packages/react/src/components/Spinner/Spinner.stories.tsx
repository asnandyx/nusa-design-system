import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { Stack } from '../Layout/Layout';
import { Text } from '../Typography/Typography';
import { Spinner } from './Spinner';

const meta = {
  title: 'Components/Feedback/Spinner',
  component: Spinner,
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <Stack direction="row" gap="6" align="center">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <Spinner key={size} {...args} size={size} />
      ))}
    </Stack>
  ),
};

/** `inherit` picks up the surrounding text colour — that is how it stays legible on any fill. */
export const Tones: Story = {
  render: (args) => (
    <Stack direction="row" gap="6" align="center">
      <Spinner {...args} tone="brand" />
      <Spinner {...args} tone="neutral" />
      <span
        style={{
          display: 'inline-flex',
          padding: 'var(--nusa-space-3)',
          borderRadius: 'var(--nusa-radius-md)',
          background: 'var(--nusa-color-fill-brand-strong)',
          color: 'var(--nusa-color-text-on-brand)',
        }}
      >
        <Spinner {...args} tone="inherit" />
      </span>
    </Stack>
  ),
};

/**
 * When text next to the spinner already says what is loading, pass `label=""` so screen readers
 * do not hear it twice. Buttons have the spinner built in via their `loading` prop.
 */
export const InContext: Story = {
  render: () => (
    <Stack gap="5" align="start">
      <Stack direction="row" gap="2" align="center" role="status">
        <Spinner size="sm" label="" />
        <Text tone="secondary">Syncing 24 records…</Text>
      </Stack>
      <Button variant="primary" loading loadingLabel="Publishing">
        Publish
      </Button>
    </Stack>
  ),
};
