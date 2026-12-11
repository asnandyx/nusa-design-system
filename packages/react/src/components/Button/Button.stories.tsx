import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from '../Icon/Icon';
import { Stack } from '../Layout/Layout';
import { Button } from './Button';

const meta = {
  title: 'Components/Actions/Button',
  component: Button,
  args: { children: 'Save changes', variant: 'primary' },
  argTypes: {
    iconBefore: { control: false },
    iconAfter: { control: false },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** One `primary` per view. Everything else steps down in emphasis. */
export const Variants: Story = {
  render: (args) => (
    <Stack direction="row" gap="3" align="center" wrap>
      <Button {...args} variant="primary">
        Primary
      </Button>
      <Button {...args} variant="secondary">
        Secondary
      </Button>
      <Button {...args} variant="soft">
        Soft
      </Button>
      <Button {...args} variant="ghost">
        Ghost
      </Button>
      <Button {...args} variant="danger">
        Danger
      </Button>
    </Stack>
  ),
};

/** Heights come from `size.control.*`, so they follow the density switch in the toolbar. */
export const Sizes: Story = {
  render: (args) => (
    <Stack direction="row" gap="3" align="center" wrap>
      <Button {...args} size="sm">
        Small
      </Button>
      <Button {...args} size="md">
        Medium
      </Button>
      <Button {...args} size="lg">
        Large
      </Button>
    </Stack>
  ),
};

export const WithIcons: Story = {
  render: (args) => (
    <Stack direction="row" gap="3" align="center" wrap>
      <Button {...args} iconBefore={<Icon name="plus" />}>
        New project
      </Button>
      <Button {...args} variant="secondary" iconAfter={<Icon name="arrow-right" />}>
        Continue
      </Button>
      <Button {...args} variant="ghost" iconBefore={<Icon name="download" />}>
        Export
      </Button>
    </Stack>
  ),
};

/** The width stays put and the button stays focusable, so nothing jumps while saving. */
export const Loading: Story = {
  args: { loading: true, loadingLabel: 'Saving' },
  render: (args) => (
    <Stack direction="row" gap="3" align="center" wrap>
      <Button {...args}>Save changes</Button>
      <Button {...args} variant="secondary">
        Save changes
      </Button>
      <Button {...args} variant="soft">
        Save changes
      </Button>
    </Stack>
  ),
};

export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => (
    <Stack direction="row" gap="3" align="center" wrap>
      <Button {...args}>Primary</Button>
      <Button {...args} variant="secondary">
        Secondary
      </Button>
      <Button {...args} variant="ghost">
        Ghost
      </Button>
    </Stack>
  ),
};

/** On phones, primary actions usually span the full width. Try the viewport toolbar. */
export const FullWidth: Story = {
  args: { fullWidth: true, size: 'lg', children: 'Continue' },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 360 }}>
        <Story />
      </div>
    ),
  ],
};

/** With `href` it renders a real link — right-click, middle-click and screen readers all agree. */
export const AsLink: Story = {
  args: {
    href: '#',
    children: 'View documentation',
    variant: 'secondary',
    iconAfter: <Icon name="external-link" size="sm" />,
  },
};
