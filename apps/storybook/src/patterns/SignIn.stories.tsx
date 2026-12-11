import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import {
  Alert,
  Button,
  Card,
  Checkbox,
  Divider,
  Heading,
  Icon,
  Link,
  Stack,
  Text,
  TextField,
} from '@nusa/react';

function SignIn() {
  const [state, setState] = useState<'idle' | 'loading' | 'error'>('idle');
  return (
    <main
      style={{
        minHeight: '100dvh',
        display: 'grid',
        placeItems: 'center',
        padding: 'var(--nusa-space-4)',
        background: 'var(--nusa-color-surface-sunken)',
      }}
    >
      <Card variant="elevated" padding="lg" style={{ width: '100%', maxWidth: 420 }}>
        <Stack
          as="form"
          gap="6"
          onSubmit={(event: React.FormEvent) => {
            event.preventDefault();
            setState('loading');
            setTimeout(() => setState('error'), 1200);
          }}
        >
          <Stack gap="2">
            <Heading level={1} size="lg">
              Sign in
            </Heading>
            <Text tone="secondary">Welcome back. Enter your details to continue.</Text>
          </Stack>

          {state === 'error' ? (
            <Alert tone="danger" title="That email and password do not match">
              Check for typos, or <Link href="#">reset your password</Link>.
            </Alert>
          ) : null}

          <Stack gap="4">
            <TextField
              label="Work email"
              type="email"
              autoComplete="username"
              placeholder="you@company.com"
              startAdornment={<Icon name="mail" />}
              required
            />
            <TextField
              label="Password"
              type="password"
              autoComplete="current-password"
              startAdornment={<Icon name="lock" />}
              required
            />
            <Stack direction="row" justify="between" align="center" gap="3" wrap>
              <Checkbox defaultChecked>Keep me signed in</Checkbox>
              <Link href="#" underline="hover">
                Forgot password?
              </Link>
            </Stack>
          </Stack>

          <Stack gap="3">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={state === 'loading'}
              loadingLabel="Signing in"
            >
              Sign in
            </Button>
            <Stack direction="row" gap="3" align="center">
              <Divider style={{ flex: 1 }} />
              <Text size="sm" tone="tertiary">
                or
              </Text>
              <Divider style={{ flex: 1 }} />
            </Stack>
            <Button variant="secondary" size="lg" fullWidth iconBefore={<Icon name="users" />}>
              Continue with single sign-on
            </Button>
          </Stack>

          <Text tone="secondary" align="center">
            New here? <Link href="#">Create an account</Link>
          </Text>
        </Stack>
      </Card>
    </main>
  );
}

const meta = {
  title: 'Patterns/Sign in',
  component: SignIn,
  tags: ['!autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof SignIn>;

export default meta;

/**
 * One form, every device: full-width actions and a 16px input font on phones, a centred card on
 * larger screens. Submit it to see the loading and error states.
 */
export const Default: StoryObj<typeof meta> = {};
