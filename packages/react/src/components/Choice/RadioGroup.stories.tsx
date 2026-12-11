import type { Meta, StoryObj } from '@storybook/react-vite';
import { Radio, RadioGroup } from './Choice';

const meta = {
  title: 'Components/Forms/RadioGroup',
  component: RadioGroup,
  subcomponents: { Radio },
  args: {
    label: 'Billing cycle',
    defaultValue: 'monthly',
    children: (
      <>
        <Radio value="monthly">Monthly</Radio>
        <Radio value="yearly">Yearly</Radio>
        <Radio value="custom" disabled>
          Custom (contact sales)
        </Radio>
      </>
    ),
  },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Horizontal groups wrap on narrow screens instead of overflowing. */
export const Horizontal: Story = { args: { orientation: 'horizontal' } };

export const WithDescriptions: Story = {
  args: {
    label: 'Who can see this project?',
    defaultValue: 'team',
    children: (
      <>
        <Radio value="private" description="Only you and people you invite.">
          Private
        </Radio>
        <Radio value="team" description="Everyone in your workspace.">
          Team
        </Radio>
        <Radio value="public" description="Anyone with the link, no sign-in needed.">
          Public
        </Radio>
      </>
    ),
  },
};

export const WithError: Story = {
  args: { defaultValue: undefined, required: true, error: 'Choose a billing cycle to continue.' },
};
