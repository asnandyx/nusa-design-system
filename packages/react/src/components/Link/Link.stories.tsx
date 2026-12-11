import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from '../Layout/Layout';
import { Text } from '../Typography/Typography';
import { Link } from './Link';

const meta = {
  title: 'Components/Actions/Link',
  component: Link,
  args: { href: '#', children: 'Read the release notes' },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Inside a sentence the underline stays on: colour alone must never carry meaning. */
export const Inline: Story = {
  render: (args) => (
    <Text style={{ maxWidth: 480 }}>
      Tokens are compiled for every platform. See the <Link {...args}>cross-platform guide</Link>{' '}
      for how to consume them on iOS and Android.
    </Text>
  ),
};

export const External: Story = { args: { external: true, children: 'Open status page' } };

/** Stand-alone links in navigation or lists may drop the underline until hovered. */
export const Standalone: Story = {
  render: (args) => (
    <Stack gap="2">
      <Link {...args} underline="hover">
        Billing
      </Link>
      <Link {...args} underline="hover">
        Team members
      </Link>
      <Link {...args} underline="hover" tone="neutral">
        Sign out
      </Link>
    </Stack>
  ),
};
