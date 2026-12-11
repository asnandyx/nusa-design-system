import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '../Layout/Layout';
import { Text } from '../Typography/Typography';
import { Avatar, AvatarGroup } from './Avatar';

const PEOPLE = [
  'Rina Wijaya',
  'Budi Santoso',
  'Sari Dewi',
  'Agus Pratama',
  'Maya Putri',
  'Dimas Nugroho',
  'Ayu Lestari',
];

const meta = {
  title: 'Components/Data display/Avatar',
  component: Avatar,
  subcomponents: { AvatarGroup },
  args: { name: 'Rina Wijaya' },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <Stack direction="row" gap="4" align="center">
      {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
        <Avatar key={size} {...args} size={size} />
      ))}
    </Stack>
  ),
};

/** The fallback colour is derived from the name, so a person keeps their colour everywhere. */
export const Colours: Story = {
  render: () => (
    <Stack direction="row" gap="3" wrap>
      {PEOPLE.map((name) => (
        <Avatar key={name} name={name} />
      ))}
    </Stack>
  ),
};

/** Circles for people; squares for teams, projects and products. */
export const Shapes: Story = {
  render: () => (
    <Stack direction="row" gap="4" align="center">
      <Avatar name="Rina Wijaya" />
      <Avatar name="Platform Team" shape="square" />
    </Stack>
  ),
};

export const Group: Story = {
  render: () => (
    <Stack direction="row" gap="3" align="center">
      <AvatarGroup max={4} aria-label="Project members">
        {PEOPLE.map((name) => (
          <Avatar key={name} name={name} />
        ))}
      </AvatarGroup>
      <Text tone="secondary">7 members</Text>
    </Stack>
  ),
};
