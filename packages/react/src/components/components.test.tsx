import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import {
  Alert,
  Avatar,
  AvatarGroup,
  Button,
  Checkbox,
  Grid,
  Heading,
  Icon,
  IconButton,
  Modal,
  ProgressBar,
  Radio,
  RadioGroup,
  Select,
  Spinner,
  Stack,
  Switch,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  TextField,
  ThemeProvider,
  Tooltip,
  useTheme,
} from '../index';

describe('Button', () => {
  it('is a real button that does not submit forms by default', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toHaveAttribute('type', 'button');
    await userEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('stays focusable but ignores clicks while loading', async () => {
    const onClick = vi.fn();
    render(
      <Button loading loadingLabel="Saving" onClick={onClick}>
        Save
      </Button>,
    );
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(button).not.toBeDisabled();
    expect(screen.getByRole('status')).toHaveTextContent('Saving');
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders a link when given href', () => {
    render(
      <Button href="/docs" target="_blank">
        Docs
      </Button>,
    );
    const link = screen.getByRole('link', { name: 'Docs' });
    expect(link).toHaveAttribute('href', '/docs');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('requires an accessible name for icon-only buttons', () => {
    render(<IconButton icon={<Icon name="close" />} label="Close" />);
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
  });
});

describe('TextField and Select', () => {
  it('links label, hint and error to the input', () => {
    const { rerender } = render(<TextField label="Email" hint="We never share it." />);
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAccessibleDescription('We never share it.');
    expect(input).not.toHaveAttribute('aria-invalid');

    rerender(<TextField label="Email" hint="We never share it." error="Enter an email." />);
    expect(input).toBeInvalid();
    expect(input).toHaveAccessibleDescription('Enter an email.');
  });

  it('renders options and a placeholder', async () => {
    const onChange = vi.fn();
    render(
      <Select
        label="Country"
        placeholder="Choose"
        onChange={onChange}
        options={[
          { value: 'id', label: 'Indonesia' },
          { value: 'sg', label: 'Singapore' },
        ]}
      />,
    );
    const select = screen.getByLabelText('Country');
    expect(select).toHaveValue('');
    await userEvent.selectOptions(select, 'sg');
    expect(select).toHaveValue('sg');
    expect(onChange).toHaveBeenCalledOnce();
  });
});

describe('Checkbox, Radio and Switch', () => {
  it('toggles a checkbox and supports indeterminate', async () => {
    render(
      <>
        <Checkbox>Accept</Checkbox>
        <Checkbox indeterminate>Some</Checkbox>
      </>,
    );
    const accept = screen.getByRole('checkbox', { name: 'Accept' });
    await userEvent.click(accept);
    expect(accept).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Some' })).toBePartiallyChecked();
  });

  it('keeps one radio selected per group and reports changes', async () => {
    const onChange = vi.fn();
    render(
      <RadioGroup label="Plan" defaultValue="a" onChange={onChange}>
        <Radio value="a">Monthly</Radio>
        <Radio value="b">Yearly</Radio>
      </RadioGroup>,
    );
    const group = screen.getByRole('radiogroup', { name: 'Plan' });
    expect(within(group).getByRole('radio', { name: 'Monthly' })).toBeChecked();
    await userEvent.click(within(group).getByRole('radio', { name: 'Yearly' }));
    expect(within(group).getByRole('radio', { name: 'Yearly' })).toBeChecked();
    expect(within(group).getByRole('radio', { name: 'Monthly' })).not.toBeChecked();
    expect(onChange).toHaveBeenCalledWith('b');
  });

  it('marks the radio group invalid, not each radio', () => {
    render(
      <RadioGroup label="Plan" error="Choose a plan.">
        <Radio value="a">Monthly</Radio>
      </RadioGroup>,
    );
    const group = screen.getByRole('radiogroup', { name: 'Plan' });
    expect(group).toHaveAttribute('aria-invalid', 'true');
    expect(group).toHaveAccessibleDescription('Choose a plan.');
    expect(screen.getByRole('radio', { name: 'Monthly' })).not.toHaveAttribute('aria-invalid');
  });

  it('exposes a switch role', async () => {
    render(<Switch>Dark mode</Switch>);
    const toggle = screen.getByRole('switch', { name: 'Dark mode' });
    await userEvent.click(toggle);
    expect(toggle).toBeChecked();
  });
});

describe('Tabs', () => {
  const setup = () =>
    render(
      <Tabs defaultValue="one">
        <TabList aria-label="Sections">
          <Tab value="one">One</Tab>
          <Tab value="two">Two</Tab>
          <Tab value="three" disabled>
            Three
          </Tab>
        </TabList>
        <TabPanel value="one">First panel</TabPanel>
        <TabPanel value="two">Second panel</TabPanel>
        <TabPanel value="three">Third panel</TabPanel>
      </Tabs>,
    );

  it('shows the panel of the selected tab only', async () => {
    setup();
    expect(screen.getByRole('tabpanel')).toHaveTextContent('First panel');
    await userEvent.click(screen.getByRole('tab', { name: 'Two' }));
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Second panel');
  });

  it('moves with arrow keys, wraps around and skips disabled tabs', async () => {
    setup();
    await userEvent.tab();
    expect(screen.getByRole('tab', { name: 'One' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Two' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'One' })).toHaveFocus();
    expect(screen.getByRole('tabpanel')).toHaveTextContent('First panel');
  });

  it('labels each panel with its tab', () => {
    setup();
    expect(screen.getByRole('tabpanel')).toHaveAccessibleName('One');
  });
});

describe('Modal', () => {
  function Example({ onClose = () => {} }) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Open</Button>
        <Modal
          open={open}
          onClose={() => {
            onClose();
            setOpen(false);
          }}
          title="Invite"
          description="Send an invitation."
        >
          Body
        </Modal>
      </>
    );
  }

  it('opens as a named dialog and closes from the close button', async () => {
    const onClose = vi.fn();
    render(<Example onClose={onClose} />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Open' }));
    const dialog = screen.getByRole('dialog', { name: 'Invite' });
    expect(dialog).toHaveAccessibleDescription('Send an invitation.');
    await userEvent.click(within(dialog).getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledOnce();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('Feedback and data display', () => {
  it('picks the live-region role from the alert tone', () => {
    render(
      <>
        <Alert tone="danger" title="Failed" />
        <Alert tone="success" title="Saved" />
      </>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Failed');
    expect(screen.getByRole('status')).toHaveTextContent('Saved');
  });

  it('announces spinners unless they are decorative', () => {
    const { container } = render(
      <>
        <Spinner label="Loading invoices" />
        <Spinner label="" />
      </>,
    );
    expect(screen.getByRole('status')).toHaveTextContent('Loading invoices');
    expect(container.querySelectorAll('[aria-hidden="true"].nusa-spinner')).toHaveLength(1);
  });

  it('reports progress values', () => {
    render(<ProgressBar label="Upload" value={30} max={60} />);
    const bar = screen.getByRole('progressbar', { name: 'Upload' });
    expect(bar).toHaveAttribute('aria-valuenow', '30');
    expect(bar).toHaveAttribute('aria-valuemax', '60');
  });

  it('derives initials and collapses overflowing avatars', () => {
    render(
      <AvatarGroup max={2}>
        <Avatar name="Rina Wijaya" />
        <Avatar name="Budi" />
        <Avatar name="Sari Dewi" />
      </AvatarGroup>,
    );
    expect(screen.getByRole('img', { name: 'Rina Wijaya' })).toHaveTextContent('RW');
    expect(screen.getByRole('img', { name: 'Budi' })).toHaveTextContent('B');
    expect(screen.getByRole('img', { name: '1 more: Sari Dewi' })).toHaveTextContent('+1');
  });

  it('hides the tooltip on Escape and brings it back on the next hover', async () => {
    const onKeyDown = vi.fn();
    const { container } = render(
      <Tooltip content="Copy link">
        <button type="button" onKeyDown={onKeyDown}>
          Copy
        </button>
      </Tooltip>,
    );
    const wrapper = container.querySelector('.nusa-tooltip')!;
    screen.getByRole('button', { name: 'Copy' }).focus();
    await userEvent.keyboard('{Escape}');
    expect(wrapper).toHaveClass('nusa-tooltip--dismissed');
    expect(onKeyDown).toHaveBeenCalled(); // the trigger's own handler still runs
    await userEvent.unhover(wrapper);
    expect(wrapper).not.toHaveClass('nusa-tooltip--dismissed');
  });

  it('describes its trigger with the tooltip', () => {
    render(
      <Tooltip content="Copy link">
        <button type="button">Copy</button>
      </Tooltip>,
    );
    expect(screen.getByRole('button', { name: 'Copy' })).toHaveAccessibleDescription('Copy link');
  });

  it('hides decorative icons and names meaningful ones', () => {
    const { container } = render(
      <>
        <Icon name="check" />
        <Icon name="lock" label="Private" />
      </>,
    );
    expect(container.querySelector('svg[aria-hidden="true"]')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Private' })).toBeInTheDocument();
  });
});

describe('Theming and layout', () => {
  function Probe() {
    const theme = useTheme();
    return <span data-testid="probe">{`${theme.brand}/${theme.colorMode}/${theme.density}`}</span>;
  }

  it('writes all three attributes and nested scopes inherit unset values', () => {
    render(
      <ThemeProvider brand="lagoon" colorMode="dark" data-testid="outer">
        <ThemeProvider density="compact" data-testid="inner">
          <Probe />
        </ThemeProvider>
      </ThemeProvider>,
    );
    expect(screen.getByTestId('outer')).toHaveAttribute('data-brand', 'lagoon');
    const inner = screen.getByTestId('inner');
    expect(inner).toHaveAttribute('data-brand', 'lagoon');
    expect(inner).toHaveAttribute('data-theme', 'dark');
    expect(inner).toHaveAttribute('data-density', 'compact');
    expect(screen.getByTestId('probe')).toHaveTextContent('lagoon/dark/compact');
  });

  it('turns responsive props into per-breakpoint custom properties', () => {
    render(
      <>
        <Stack data-testid="stack" direction={{ base: 'column', md: 'row' }} gap="6" />
        <Grid data-testid="grid" columns={{ base: 1, xl: 4 }} />
      </>,
    );
    const stack = screen.getByTestId('stack').style;
    expect(stack.getPropertyValue('--nusa-l-dir')).toBe('column');
    expect(stack.getPropertyValue('--nusa-l-dir-md')).toBe('row');
    expect(stack.getPropertyValue('--nusa-l-gap')).toBe('var(--nusa-space-6)');
    const grid = screen.getByTestId('grid').style;
    expect(grid.getPropertyValue('--nusa-l-cols')).toBe('1');
    expect(grid.getPropertyValue('--nusa-l-cols-xl')).toBe('4');
  });

  it('maps heading level to tag and default size', () => {
    render(<Heading level={3}>Title</Heading>);
    const heading = screen.getByRole('heading', { level: 3, name: 'Title' });
    expect(heading).toHaveClass('nusa-heading--md');
  });
});
