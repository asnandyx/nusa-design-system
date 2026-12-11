import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from '../Icon/Icon';
import { Stack } from '../Layout/Layout';
import { Text } from '../Typography/Typography';
import { TextField } from './TextField';

const meta = {
  title: 'Components/Forms/TextField',
  component: TextField,
  args: { label: 'Work email', placeholder: 'you@company.com' },
  argTypes: { startAdornment: { control: false }, endAdornment: { control: false } },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 360 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHint: Story = {
  args: {
    label: 'Workspace URL',
    hint: 'Lowercase letters, numbers and hyphens only.',
    placeholder: 'acme',
  },
};

/** The message is linked to the input, so screen readers read it together with the label. */
export const WithError: Story = {
  args: {
    defaultValue: 'jane@',
    error: 'Enter a complete email address, like jane@company.com.',
    required: true,
  },
};

export const Adornments: Story = {
  render: () => (
    <Stack gap="4">
      <TextField
        label="Search"
        hideLabel
        placeholder="Search projects"
        type="search"
        startAdornment={<Icon name="search" />}
      />
      <TextField
        label="Amount"
        inputMode="decimal"
        defaultValue="250.00"
        startAdornment={
          <Text as="span" tone="secondary">
            Rp
          </Text>
        }
        endAdornment={
          <Text as="span" tone="tertiary" size="sm">
            IDR
          </Text>
        }
      />
      <TextField
        label="Password"
        type="password"
        defaultValue="correct horse"
        startAdornment={<Icon name="lock" />}
      />
    </Stack>
  ),
};

/**
 * Heights follow the density switch. On touch devices the text never drops below 16px, which
 * stops iOS from zooming the page when the field is focused.
 */
export const Sizes: Story = {
  render: (args) => (
    <Stack gap="4">
      <TextField {...args} size="sm" label="Small" />
      <TextField {...args} size="md" label="Medium" />
      <TextField {...args} size="lg" label="Large" />
    </Stack>
  ),
};

export const Disabled: Story = { args: { disabled: true, defaultValue: 'jane@company.com' } };
