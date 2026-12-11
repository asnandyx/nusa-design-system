import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from '../Card/Card';
import { Divider, Stack } from '../Layout/Layout';
import { Switch } from './Choice';

const meta = {
  title: 'Components/Forms/Switch',
  component: Switch,
  args: { children: 'Dark mode' },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const States: Story = {
  render: () => (
    <Stack gap="3">
      <Switch>Off</Switch>
      <Switch defaultChecked>On</Switch>
      <Switch disabled>Disabled</Switch>
      <Switch disabled defaultChecked>
        Disabled, on
      </Switch>
    </Stack>
  ),
};

/** Switches apply immediately — use them for settings, not for form fields that need a Save. */
export const SettingsList: Story = {
  render: () => (
    <Card style={{ maxWidth: 420 }}>
      <Stack gap="4">
        <Switch defaultChecked description="A summary of activity every Monday morning.">
          Weekly digest
        </Switch>
        <Divider />
        <Switch description="When someone mentions you in a comment.">Mentions</Switch>
        <Divider />
        <Switch defaultChecked description="Sign-ins from a new device or location.">
          Security alerts
        </Switch>
      </Stack>
    </Card>
  ),
};
