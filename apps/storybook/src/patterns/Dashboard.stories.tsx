import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Alert,
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Card,
  Divider,
  Grid,
  Heading,
  Icon,
  IconButton,
  ProgressBar,
  Stack,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  Text,
  TextField,
} from '@nusa/react';

const STATS = [
  { label: 'Revenue', value: 'Rp 482,5 jt', delta: '+12.4%', tone: 'success' as const },
  { label: 'Active customers', value: '3.218', delta: '+4.1%', tone: 'success' as const },
  { label: 'Open invoices', value: '64', delta: '8 overdue', tone: 'warning' as const },
  { label: 'Churn', value: '1,8%', delta: '−0.3 pt', tone: 'success' as const },
];

const INVOICES = [
  {
    id: 'INV-2041',
    customer: 'Sinar Abadi',
    amount: 'Rp 18.400.000',
    status: 'Paid',
    tone: 'success' as const,
  },
  {
    id: 'INV-2040',
    customer: 'Kopi Nusantara',
    amount: 'Rp 6.250.000',
    status: 'Due in 3 days',
    tone: 'info' as const,
  },
  {
    id: 'INV-2039',
    customer: 'Laut Biru Logistik',
    amount: 'Rp 42.900.000',
    status: 'Overdue',
    tone: 'danger' as const,
  },
  {
    id: 'INV-2038',
    customer: 'Mega Karya',
    amount: 'Rp 9.800.000',
    status: 'Draft',
    tone: 'neutral' as const,
  },
];

function Dashboard() {
  return (
    <div style={{ minHeight: '100dvh', background: 'var(--nusa-color-surface-sunken)' }}>
      {/* App bar */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 'var(--nusa-z-sticky)',
          borderBottom: '1px solid var(--nusa-color-border-subtle)',
          background: 'var(--nusa-color-surface-base)',
          padding: 'var(--nusa-space-3) var(--nusa-space-4)',
        }}
      >
        <Stack direction="row" align="center" justify="between" gap="3">
          <Stack direction="row" align="center" gap="3">
            <IconButton icon={<Icon name="menu" />} label="Open navigation" />
            <Heading level={1} size="sm">
              Finance
            </Heading>
          </Stack>
          <Stack direction="row" align="center" gap="1">
            <IconButton icon={<Icon name="search" />} label="Search" />
            <IconButton icon={<Icon name="bell" />} label="Notifications" />
            <Avatar
              name="Rina Wijaya"
              size="sm"
              style={{ marginInlineStart: 'var(--nusa-space-2)' }}
            />
          </Stack>
        </Stack>
      </header>

      <main style={{ maxWidth: 1200, margin: '0 auto', padding: 'var(--nusa-space-4)' }}>
        <Stack gap={{ base: '4', md: '6' }}>
          {/* Page header: stacks on phones, one row from tablets */}
          <Stack direction={{ base: 'column', md: 'row' }} justify="between" gap="3">
            <Stack gap="1">
              <Heading level={2} size="xl">
                Overview
              </Heading>
              <Text tone="secondary">November 2026 · updated 2 minutes ago</Text>
            </Stack>
            <Stack direction="row" gap="2" align="center">
              <Button variant="secondary" iconBefore={<Icon name="download" />}>
                Export
              </Button>
              <Button variant="primary" iconBefore={<Icon name="plus" />}>
                New invoice
              </Button>
            </Stack>
          </Stack>

          <Alert
            tone="warning"
            title="8 invoices are overdue"
            actions={
              <Button size="sm" variant="secondary">
                Send reminders
              </Button>
            }
          >
            Together they are worth Rp 96,2 jt. Reminders usually recover two thirds within a week.
          </Alert>

          {/* 1 column on phones → 2 on tablets → 4 on desktops */}
          <Grid columns={{ base: 1, sm: 2, xl: 4 }} gap="4">
            {STATS.map((stat) => (
              <Card key={stat.label} variant="elevated">
                <Stack gap="2">
                  <Text tone="secondary">{stat.label}</Text>
                  <Heading level={3} size="lg">
                    {stat.value}
                  </Heading>
                  <div>
                    <Badge tone={stat.tone}>{stat.delta}</Badge>
                  </div>
                </Stack>
              </Card>
            ))}
          </Grid>

          {/* Two thirds / one third from laptops up, stacked below */}
          <Stack direction={{ base: 'column', lg: 'row' }} gap="4" align="start">
            <Card variant="elevated" padding="none" style={{ flex: 2, width: '100%' }}>
              <Tabs defaultValue="recent">
                <div style={{ padding: 'var(--nusa-space-2) var(--nusa-space-4) 0' }}>
                  <TabList aria-label="Invoices">
                    <Tab value="recent">Recent</Tab>
                    <Tab value="overdue">
                      Overdue <Badge tone="danger">8</Badge>
                    </Tab>
                    <Tab value="drafts">Drafts</Tab>
                  </TabList>
                </div>
                <TabPanel value="recent" style={{ padding: 0 }}>
                  <Stack as="ul" gap="0">
                    {INVOICES.map((invoice, i) => (
                      <li key={invoice.id}>
                        {i > 0 ? <Divider /> : null}
                        <Stack
                          direction="row"
                          align="center"
                          justify="between"
                          gap="3"
                          style={{ padding: 'var(--nusa-space-3) var(--nusa-space-4)' }}
                        >
                          <Stack direction="row" align="center" gap="3" style={{ minWidth: 0 }}>
                            <Avatar name={invoice.customer} shape="square" size="sm" />
                            <Stack gap="0" style={{ minWidth: 0 }}>
                              <Text weight="medium" truncate>
                                {invoice.customer}
                              </Text>
                              <Text size="sm" tone="tertiary" mono>
                                {invoice.id}
                              </Text>
                            </Stack>
                          </Stack>
                          <Stack
                            direction={{ base: 'column', sm: 'row' }}
                            align="end"
                            gap={{ base: '1', sm: '4' }}
                            style={{ flex: 'none' }}
                          >
                            <Text weight="medium">{invoice.amount}</Text>
                            <Badge tone={invoice.tone}>{invoice.status}</Badge>
                          </Stack>
                        </Stack>
                      </li>
                    ))}
                  </Stack>
                </TabPanel>
                <TabPanel value="overdue" style={{ padding: 'var(--nusa-space-4)' }}>
                  <Text tone="secondary">8 overdue invoices.</Text>
                </TabPanel>
                <TabPanel value="drafts" style={{ padding: 'var(--nusa-space-4)' }}>
                  <Text tone="secondary">No drafts.</Text>
                </TabPanel>
              </Tabs>
            </Card>

            <Card variant="elevated" style={{ flex: 1, width: '100%' }}>
              <Stack gap="5">
                <Stack gap="1">
                  <Heading level={3} size="sm">
                    Quarter goal
                  </Heading>
                  <Text tone="secondary">Rp 1,2 M of Rp 1,5 M collected</Text>
                </Stack>
                <ProgressBar label="Quarter goal" value={80} showLabel />
                <Divider />
                <Stack gap="3">
                  <Text weight="medium">Collections team</Text>
                  <AvatarGroup max={4} size="sm" aria-label="Collections team">
                    {[
                      'Budi Santoso',
                      'Sari Dewi',
                      'Agus Pratama',
                      'Maya Putri',
                      'Dimas Nugroho',
                      'Ayu Lestari',
                    ].map((name) => (
                      <Avatar key={name} name={name} />
                    ))}
                  </AvatarGroup>
                </Stack>
                <TextField label="Quick note" placeholder="Add a note for the team" />
                <Button variant="soft" fullWidth>
                  Post note
                </Button>
              </Stack>
            </Card>
          </Stack>
        </Stack>
      </main>
    </div>
  );
}

const meta = {
  title: 'Patterns/Dashboard',
  component: Dashboard,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Dashboard>;

export default meta;

/**
 * A complete screen built only from Nusa components and tokens. Switch brand, theme, density and
 * viewport in the toolbar: nothing here is written per brand or per device.
 */
export const Default: StoryObj<typeof meta> = {};
