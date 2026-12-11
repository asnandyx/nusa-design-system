import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { Grid, Stack } from '../Layout/Layout';
import { Heading, Text } from '../Typography/Typography';
import { Card } from './Card';

const meta = {
  title: 'Components/Data display/Card',
  component: Card,
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Card {...args} style={{ maxWidth: 380 }}>
      <Stack gap="4">
        <Stack gap="1">
          <Stack direction="row" justify="between" align="center" gap="3">
            <Heading level={3} size="sm">
              Team plan
            </Heading>
            <Badge tone="success">Active</Badge>
          </Stack>
          <Text tone="secondary">12 of 20 seats used. Renews on 1 March.</Text>
        </Stack>
        <Stack direction="row" gap="2">
          <Button variant="primary">Manage seats</Button>
          <Button variant="ghost">View invoice</Button>
        </Stack>
      </Stack>
    </Card>
  ),
};

export const Variants: Story = {
  render: (args) => (
    <Grid minItemWidth="14rem" gap="4">
      {(['outlined', 'elevated', 'filled'] as const).map((variant) => (
        <Card key={variant} {...args} variant={variant}>
          <Stack gap="1">
            <Heading level={3} size="xs">
              {variant}
            </Heading>
            <Text tone="secondary">The corner radius comes from the brand.</Text>
          </Stack>
        </Card>
      ))}
    </Grid>
  ),
};

/** Render as a link or button so the whole card is one focusable, clickable target. */
export const Interactive: Story = {
  args: { as: 'a', href: '#', interactive: true },
  render: (args) => (
    <Grid minItemWidth="14rem" gap="4">
      {['Getting started', 'Design tokens', 'Components'].map((title) => (
        <Card key={title} {...args}>
          <Stack gap="1">
            <Heading level={3} size="xs">
              {title}
            </Heading>
            <Text tone="secondary">Open the guide</Text>
          </Stack>
        </Card>
      ))}
    </Grid>
  ),
};
