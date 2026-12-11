import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../Button/Button';
import { Stack } from '../Layout/Layout';
import { Select } from '../Select/Select';
import { TextField } from '../TextField/TextField';
import { Text } from '../Typography/Typography';
import { Modal } from './Modal';

const meta = {
  title: 'Components/Overlays/Modal',
  component: Modal,
  args: { open: false, onClose: () => {}, title: 'Invite a teammate' },
  argTypes: { footer: { control: false }, open: { control: false } },
  parameters: { docs: { story: { inline: true } } },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Open it, then try Escape, the backdrop and the Tab key: focus stays inside and returns to the
 * button afterwards. On a phone-sized viewport the modal becomes a bottom sheet.
 */
export const Default: Story = {
  render: function DefaultStory(args) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="primary" onClick={() => setOpen(true)}>
          Invite teammate
        </Button>
        <Modal
          {...args}
          open={open}
          onClose={() => setOpen(false)}
          description="They will get an email with a link to join your workspace."
          footer={
            <>
              <Button variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setOpen(false)}>
                Send invitation
              </Button>
            </>
          }
        >
          <Stack gap="4">
            <TextField label="Email address" type="email" placeholder="name@company.com" />
            <Select
              label="Role"
              defaultValue="member"
              options={[
                { value: 'admin', label: 'Admin' },
                { value: 'member', label: 'Member' },
                { value: 'viewer', label: 'Viewer' },
              ]}
            />
          </Stack>
        </Modal>
      </>
    );
  },
};

/** For destructive decisions, name the consequence and make the safe choice easy to hit. */
export const Confirmation: Story = {
  render: function ConfirmationStory(args) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="danger" onClick={() => setOpen(true)}>
          Delete project
        </Button>
        <Modal
          {...args}
          size="sm"
          title="Delete “Website redesign”?"
          open={open}
          onClose={() => setOpen(false)}
          closeOnBackdrop={false}
          footer={
            <>
              <Button variant="ghost" onClick={() => setOpen(false)}>
                Keep project
              </Button>
              <Button variant="danger" onClick={() => setOpen(false)}>
                Delete project
              </Button>
            </>
          }
        >
          <Text tone="secondary">
            All 48 tasks and 12 files will be removed for everyone. This cannot be undone.
          </Text>
        </Modal>
      </>
    );
  },
};

/** Long content scrolls inside the body; the header and footer stay in place. */
export const LongContent: Story = {
  render: function LongContentStory(args) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Read terms</Button>
        <Modal
          {...args}
          title="Terms of service"
          size="lg"
          open={open}
          onClose={() => setOpen(false)}
          footer={
            <Button variant="primary" onClick={() => setOpen(false)}>
              I agree
            </Button>
          }
        >
          {Array.from({ length: 12 }, (_, i) => (
            <Text key={i} tone="secondary">
              {i + 1}. You keep ownership of everything you create. We only process your content to
              provide the service, never to train models or to sell to third parties, and you can
              export or delete it at any time from the workspace settings.
            </Text>
          ))}
        </Modal>
      </>
    );
  },
};
