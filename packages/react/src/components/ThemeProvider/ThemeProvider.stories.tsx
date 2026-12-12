import type { Meta, StoryObj } from '@storybook/react-vite';
import { brands } from '@nusa/tokens';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { Card } from '../Card/Card';
import { Checkbox, Switch } from '../Choice/Choice';
import { Grid, Stack } from '../Layout/Layout';
import { TextField } from '../TextField/TextField';
import { Heading, Text } from '../Typography/Typography';
import { ThemeProvider } from './ThemeProvider';

function Sample({ title }: { title: string }) {
  return (
    <Card>
      <Stack gap="4">
        <Stack direction="row" justify="between" align="center" gap="3">
          <Heading level={3} size="sm" style={{ textTransform: 'uppercase' }}>
            {title}
          </Heading>
          <Badge tone="brand">Brand</Badge>
        </Stack>
        <TextField label="Project name" defaultValue="Website redesign" />
        <Stack direction="row" gap="4" wrap>
          <Checkbox defaultChecked>Notify team</Checkbox>
          <Switch defaultChecked>Public</Switch>
        </Stack>
        <Stack direction="row" gap="2">
          <Button variant="primary">Create</Button>
          <Button variant="soft">Save draft</Button>
        </Stack>
      </Stack>
    </Card>
  );
}

const meta = {
  title: 'Components/Theming/ThemeProvider',
  component: ThemeProvider,
  argTypes: {
    brand: { control: 'select', options: brands },
    colorMode: { control: 'inline-radio', options: ['light', 'dark', 'auto'] },
    density: { control: 'inline-radio', options: ['default', 'compact'] },
  },
} satisfies Meta<typeof ThemeProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Use the controls below — this scope ignores the toolbar and follows its own props. */
export const Default: Story = {
  args: { brand: 'rme', colorMode: 'dark', density: 'default', surface: true },
  render: (args) => (
    <ThemeProvider
      {...args}
      style={{
        padding: 'var(--nusa-space-6)',
        borderRadius: 'var(--nusa-radius-xl)',
        maxWidth: 420,
      }}
    >
      <Sample title={String(args.brand)} />
    </ThemeProvider>
  ),
};

/**
 * The same markup under every product brand: only `data-brand` changes. The three products share
 * one typeface and one shape and differ by accent colour, so people always know which one they
 * are in. A brand can also restyle corner radius and typeface when a product needs it.
 */
export const EveryBrand: Story = {
  render: () => (
    <Grid minItemWidth="17rem" gap="4">
      {brands.map((brand) => (
        <ThemeProvider key={brand} brand={brand}>
          <Sample title={brand} />
        </ThemeProvider>
      ))}
    </Grid>
  ),
};

/** Light and dark of each brand, side by side. Scopes nest freely. */
export const EveryBrandBothModes: Story = {
  render: () => (
    <Grid columns={{ base: 1, lg: 2 }} gap="4">
      {brands.flatMap((brand) =>
        (['light', 'dark'] as const).map((mode) => (
          <ThemeProvider
            key={brand + mode}
            brand={brand}
            colorMode={mode}
            surface
            style={{
              padding: 'var(--nusa-space-4)',
              borderRadius: 'var(--nusa-radius-xl)',
              border: '1px solid var(--nusa-color-border-subtle)',
            }}
          >
            <Stack gap="3">
              <Text
                size="sm"
                tone="tertiary"
                mono
              >{`data-brand="${brand}" data-theme="${mode}"`}</Text>
              <Sample title={brand} />
            </Stack>
          </ThemeProvider>
        )),
      )}
    </Grid>
  ),
};
