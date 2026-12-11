import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '../Layout/Layout';
import { Text } from '../Typography/Typography';
import { Icon } from './Icon';
import { iconNames } from './icons';

const meta = {
  title: 'Components/Typography/Icon',
  component: Icon,
  args: { name: 'bell' },
  argTypes: { name: { control: 'select', options: iconNames } },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <Stack direction="row" gap="4" align="center">
      <Icon {...args} size="sm" />
      <Icon {...args} size="md" />
      <Icon {...args} size="lg" />
    </Stack>
  ),
};

/** Icons take the colour of the text around them. */
export const Colour: Story = {
  render: () => (
    <Stack gap="2">
      <Text tone="success">
        <Icon name="check-circle" /> Payment received
      </Text>
      <Text tone="danger">
        <Icon name="error-circle" /> Card declined
      </Text>
      <Text tone="secondary">
        <Icon name="lock" /> Only you can see this
      </Text>
    </Stack>
  ),
};

/** A meaningful icon without visible text needs a `label`. */
export const Labelled: Story = { args: { name: 'warning-triangle', label: 'Warning' } };
