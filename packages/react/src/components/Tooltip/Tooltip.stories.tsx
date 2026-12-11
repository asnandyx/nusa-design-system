import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button/Button';
import { Icon } from '../Icon/Icon';
import { IconButton } from '../IconButton/IconButton';
import { Stack } from '../Layout/Layout';
import { Tooltip } from './Tooltip';

const meta = {
  title: 'Components/Overlays/Tooltip',
  component: Tooltip,
  args: { content: 'Copy link to clipboard', children: <Button>Hover or focus me</Button> },
  argTypes: { children: { control: false } },
  parameters: { layout: 'centered' },
  decorators: [
    (Story) => (
      <div style={{ padding: 56 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Placements: Story = {
  render: (args) => (
    <Stack direction="row" gap="4" wrap justify="center">
      {(['top', 'bottom', 'start', 'end'] as const).map((placement) => (
        <Tooltip key={placement} {...args} placement={placement} content={`Placed ${placement}`}>
          <Button>{placement}</Button>
        </Tooltip>
      ))}
    </Stack>
  ),
};

/** The classic use: naming an icon-only button for sighted mouse and keyboard users. */
export const OnIconButton: Story = {
  render: () => (
    <Tooltip content="Notifications">
      <IconButton icon={<Icon name="bell" />} label="Notifications" title={undefined} />
    </Tooltip>
  ),
};
