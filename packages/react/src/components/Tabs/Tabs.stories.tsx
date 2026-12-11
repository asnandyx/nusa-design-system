import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../Badge/Badge';
import { Icon } from '../Icon/Icon';
import { Text } from '../Typography/Typography';
import { Tab, TabList, TabPanel, Tabs } from './Tabs';

const meta = {
  title: 'Components/Navigation/Tabs',
  component: Tabs,
  subcomponents: { TabList, Tab, TabPanel },
  args: { defaultValue: 'overview' },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Arrow keys move between tabs, Home and End jump to the first and last. */
export const Default: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabList aria-label="Project sections">
        <Tab value="overview">Overview</Tab>
        <Tab value="activity">Activity</Tab>
        <Tab value="members">Members</Tab>
        <Tab value="archive" disabled>
          Archive
        </Tab>
      </TabList>
      <TabPanel value="overview">
        <Text>Status, owners and key dates of the project.</Text>
      </TabPanel>
      <TabPanel value="activity">
        <Text>Everything that changed, newest first.</Text>
      </TabPanel>
      <TabPanel value="members">
        <Text>People with access to this project.</Text>
      </TabPanel>
    </Tabs>
  ),
};

export const WithIconsAndBadges: Story = {
  args: { defaultValue: 'inbox' },
  render: (args) => (
    <Tabs {...args}>
      <TabList aria-label="Mailboxes">
        <Tab value="inbox" iconBefore={<Icon name="mail" size="sm" />}>
          Inbox <Badge tone="brand">12</Badge>
        </Tab>
        <Tab value="starred" iconBefore={<Icon name="star" size="sm" />}>
          Starred
        </Tab>
        <Tab value="team" iconBefore={<Icon name="users" size="sm" />}>
          Team
        </Tab>
      </TabList>
      <TabPanel value="inbox">
        <Text>12 unread conversations.</Text>
      </TabPanel>
      <TabPanel value="starred">
        <Text>Nothing starred yet.</Text>
      </TabPanel>
      <TabPanel value="team">
        <Text>Shared with your team.</Text>
      </TabPanel>
    </Tabs>
  ),
};

/** `fitted` shares the width equally — a natural fit for two to four tabs on a phone. */
export const Fitted: Story = {
  args: { defaultValue: 'login' },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 390 }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Tabs {...args}>
      <TabList aria-label="Account access" fitted>
        <Tab value="login">Sign in</Tab>
        <Tab value="register">Create account</Tab>
      </TabList>
      <TabPanel value="login">
        <Text>Welcome back.</Text>
      </TabPanel>
      <TabPanel value="register">
        <Text>It takes less than a minute.</Text>
      </TabPanel>
    </Tabs>
  ),
};

/** When tabs do not fit, the row scrolls sideways rather than wrapping or shrinking. */
export const Scrollable: Story = {
  args: { defaultValue: 'tab-1' },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 390 }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => {
    const names = ['Overview', 'Analytics', 'Customers', 'Invoices', 'Integrations', 'Settings'];
    return (
      <Tabs {...args}>
        <TabList aria-label="Workspace sections">
          {names.map((name, i) => (
            <Tab key={name} value={`tab-${i + 1}`}>
              {name}
            </Tab>
          ))}
        </TabList>
        {names.map((name, i) => (
          <TabPanel key={name} value={`tab-${i + 1}`}>
            <Text>{name}</Text>
          </TabPanel>
        ))}
      </Tabs>
    );
  },
};
