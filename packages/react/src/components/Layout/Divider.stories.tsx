import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from '../Typography/Typography';
import { Divider, Stack } from './Layout';

const meta = {
  title: 'Components/Layout/Divider',
  component: Divider,
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Stack gap="3" style={{ maxWidth: 360 }}>
      <Text>Account</Text>
      <Divider {...args} />
      <Text>Notifications</Text>
    </Stack>
  ),
};

export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: (args) => (
    <Stack direction="row" gap="3" align="center">
      <Text>Draft</Text>
      <Divider {...args} />
      <Text tone="secondary">Edited 2 min ago</Text>
    </Stack>
  ),
};
