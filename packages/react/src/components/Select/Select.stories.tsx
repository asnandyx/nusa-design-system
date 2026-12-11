import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select } from './Select';

const options = [
  { value: 'id', label: 'Indonesia' },
  { value: 'sg', label: 'Singapore' },
  { value: 'my', label: 'Malaysia' },
  { value: 'th', label: 'Thailand' },
  { value: 'vn', label: 'Vietnam' },
];

const meta = {
  title: 'Components/Forms/Select',
  component: Select,
  args: { label: 'Country', options, defaultValue: 'id' },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 360 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithPlaceholder: Story = {
  args: {
    defaultValue: undefined,
    placeholder: 'Choose a country',
    hint: 'Used for tax and invoicing.',
  },
};

export const WithError: Story = {
  args: {
    defaultValue: undefined,
    placeholder: 'Choose a country',
    error: 'Select the country you operate in.',
    required: true,
  },
};

export const Disabled: Story = { args: { disabled: true } };
