import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Stack } from '../Layout/Layout';
import { Checkbox } from './Choice';

const meta = {
  title: 'Components/Forms/Checkbox',
  component: Checkbox,
  args: { children: 'Email me product updates' },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const States: Story = {
  render: () => (
    <Stack gap="3">
      <Checkbox>Unchecked</Checkbox>
      <Checkbox defaultChecked>Checked</Checkbox>
      <Checkbox indeterminate>Indeterminate</Checkbox>
      <Checkbox invalid>Invalid</Checkbox>
      <Checkbox disabled>Disabled</Checkbox>
      <Checkbox disabled defaultChecked>
        Disabled, checked
      </Checkbox>
    </Stack>
  ),
};

export const WithDescription: Story = {
  args: {
    children: 'Require two-factor authentication',
    description: 'Members will be asked to set it up the next time they sign in.',
  },
};

const REGIONS = ['Jakarta', 'Surabaya', 'Denpasar'];

/** A parent checkbox reflects its children: all, none, or — indeterminate — some. */
export const Group: Story = {
  render: function GroupStory() {
    const [selected, setSelected] = useState<string[]>(['Jakarta']);
    const all = selected.length === REGIONS.length;
    return (
      <Stack gap="2">
        <Checkbox
          checked={all}
          indeterminate={selected.length > 0 && !all}
          onChange={() => setSelected(all ? [] : REGIONS)}
        >
          All regions
        </Checkbox>
        <Stack gap="2" style={{ paddingInlineStart: 'var(--nusa-space-6)' }}>
          {REGIONS.map((region) => (
            <Checkbox
              key={region}
              checked={selected.includes(region)}
              onChange={(event) =>
                setSelected(
                  event.target.checked
                    ? [...selected, region]
                    : selected.filter((r) => r !== region),
                )
              }
            >
              {region}
            </Checkbox>
          ))}
        </Stack>
      </Stack>
    );
  },
};
