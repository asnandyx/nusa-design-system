import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from '../Card/Card';
import { Stack } from '../Layout/Layout';
import { Skeleton } from './Progress';

const meta = {
  title: 'Components/Feedback/Skeleton',
  component: Skeleton,
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 360 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Shapes: Story = {
  render: () => (
    <Stack gap="4">
      <Skeleton variant="text" />
      <Skeleton variant="rect" height={96} />
      <Skeleton variant="circle" />
    </Stack>
  ),
};

/** Mirror the layout that is about to load so nothing shifts when the content arrives. */
export const CardPlaceholder: Story = {
  render: () => (
    <Card role="status" aria-busy="true" aria-label="Loading profile">
      <Stack direction="row" gap="3" align="center">
        <Skeleton variant="circle" width={40} height={40} />
        <Stack gap="1" style={{ flex: 1 }}>
          <Skeleton variant="text" width="60%" />
          <Skeleton variant="text" width="40%" />
        </Stack>
      </Stack>
    </Card>
  ),
};
