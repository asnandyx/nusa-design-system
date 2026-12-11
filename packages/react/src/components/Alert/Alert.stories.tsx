import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../Button/Button';
import { Stack } from '../Layout/Layout';
import { Alert } from './Alert';

const meta = {
  title: 'Components/Feedback/Alert',
  component: Alert,
  args: {
    title: 'Scheduled maintenance',
    children: 'Exports will be unavailable on Saturday from 01:00 to 03:00 WIB.',
  },
  argTypes: { actions: { control: false } },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 560 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Each tone has its own icon, so meaning never depends on colour alone. */
export const Tones: Story = {
  render: () => (
    <Stack gap="3">
      <Alert tone="info" title="A new version is available">
        Refresh to get the latest improvements.
      </Alert>
      <Alert tone="success" title="Payment received">
        We emailed the receipt to finance@acme.co.
      </Alert>
      <Alert tone="warning" title="Your trial ends in 3 days">
        Add a payment method to keep your projects.
      </Alert>
      <Alert tone="danger" title="We could not save your changes">
        Check your connection and try again.
      </Alert>
      <Alert tone="neutral" title="Read-only mode">
        You have view access to this workspace.
      </Alert>
    </Stack>
  ),
};

export const WithActions: Story = {
  args: {
    tone: 'warning',
    title: 'Your trial ends in 3 days',
    children: 'Add a payment method to keep your projects and team members.',
    actions: (
      <>
        <Button size="sm" variant="primary">
          Add payment method
        </Button>
        <Button size="sm" variant="ghost">
          Compare plans
        </Button>
      </>
    ),
  },
};

export const Dismissible: Story = {
  render: function DismissibleStory(args) {
    const [open, setOpen] = useState(true);
    return open ? (
      <Alert {...args} tone="success" title="Invitation sent" onDismiss={() => setOpen(false)}>
        Rina will get an email with a link to join.
      </Alert>
    ) : (
      <Button onClick={() => setOpen(true)}>Show again</Button>
    );
  },
};
