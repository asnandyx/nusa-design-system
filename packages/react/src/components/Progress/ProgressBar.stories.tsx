import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '../Layout/Layout';
import { ProgressBar } from './Progress';

const meta = {
  title: 'Components/Feedback/ProgressBar',
  component: ProgressBar,
  args: { label: 'Uploading report.pdf', value: 64, showLabel: true },
  argTypes: { value: { control: { type: 'range', min: 0, max: 100 } } },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 420 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Omit `value` when you cannot tell how long it will take. */
export const Indeterminate: Story = { args: { value: undefined, label: 'Preparing export' } };

export const Tones: Story = {
  render: () => (
    <Stack gap="5">
      <ProgressBar label="Storage used" value={42} showLabel />
      <ProgressBar label="Onboarding complete" value={100} tone="success" showLabel />
      <ProgressBar label="Quota almost reached" value={96} tone="danger" showLabel />
    </Stack>
  ),
};

export const Small: Story = { args: { size: 'sm', showLabel: false } };
