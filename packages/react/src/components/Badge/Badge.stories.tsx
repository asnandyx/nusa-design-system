import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from '../Icon/Icon';
import { Stack } from '../Layout/Layout';
import { Text } from '../Typography/Typography';
import { Badge } from './Badge';

const TONES = ['neutral', 'brand', 'success', 'warning', 'danger', 'info'] as const;

const meta = {
  title: 'Components/Feedback/Badge',
  component: Badge,
  args: { children: 'In review' },
  argTypes: { icon: { control: false } },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Tones: Story = {
  render: () => (
    <Stack gap="3">
      <Stack direction="row" gap="2" wrap>
        {TONES.map((tone) => (
          <Badge key={tone} tone={tone}>
            {tone}
          </Badge>
        ))}
      </Stack>
      <Stack direction="row" gap="2" wrap>
        {TONES.map((tone) => (
          <Badge key={tone} tone={tone} variant="strong">
            {tone}
          </Badge>
        ))}
      </Stack>
    </Stack>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <Stack direction="row" gap="2" wrap>
      <Badge tone="success" icon={<Icon name="check" />}>
        Paid
      </Badge>
      <Badge tone="warning" icon={<Icon name="warning-triangle" />}>
        Overdue
      </Badge>
      <Badge tone="neutral" icon={<Icon name="lock" />}>
        Private
      </Badge>
    </Stack>
  ),
};

export const Count: Story = {
  render: () => (
    <Stack direction="row" gap="6" align="center">
      <Text>
        Inbox{' '}
        <Badge tone="brand" variant="strong">
          12
        </Badge>
      </Text>
      <Text>
        Errors{' '}
        <Badge tone="danger" variant="strong">
          3
        </Badge>
      </Text>
      <Text>
        Archived <Badge>99+</Badge>
      </Text>
    </Stack>
  ),
};
