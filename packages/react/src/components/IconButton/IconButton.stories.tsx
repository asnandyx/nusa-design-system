import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from '../Icon/Icon';
import { Divider, Stack } from '../Layout/Layout';
import { IconButton } from './IconButton';

const meta = {
  title: 'Components/Actions/IconButton',
  component: IconButton,
  args: { label: 'Settings', icon: <Icon name="settings" /> },
  argTypes: { icon: { control: false } },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <Stack direction="row" gap="3" align="center">
      <IconButton {...args} variant="ghost" />
      <IconButton {...args} variant="secondary" />
      <IconButton {...args} variant="soft" />
      <IconButton {...args} variant="primary" icon={<Icon name="plus" />} label="Add" />
      <IconButton {...args} variant="danger" icon={<Icon name="trash" />} label="Delete" />
    </Stack>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <Stack direction="row" gap="3" align="center">
      <IconButton {...args} size="sm" icon={<Icon name="edit" size="sm" />} label="Edit" />
      <IconButton {...args} size="md" icon={<Icon name="edit" />} label="Edit" />
      <IconButton {...args} size="lg" icon={<Icon name="edit" size="lg" />} label="Edit" />
    </Stack>
  ),
};

/** A typical toolbar. On touch screens every button keeps a 44px hit area. */
export const Toolbar: Story = {
  render: () => (
    <Stack direction="row" gap="1" align="center" role="toolbar" aria-label="Document actions">
      <IconButton icon={<Icon name="edit" />} label="Edit" />
      <IconButton icon={<Icon name="copy" />} label="Duplicate" />
      <IconButton icon={<Icon name="download" />} label="Download" />
      <Divider orientation="vertical" style={{ marginInline: 4 }} />
      <IconButton icon={<Icon name="trash" />} label="Delete" />
      <IconButton icon={<Icon name="more-horizontal" />} label="More actions" />
    </Stack>
  ),
};
