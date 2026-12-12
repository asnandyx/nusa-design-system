/**
 * Doc blocks for the Foundations pages. They read the metadata emitted by the token build
 * (@nusa/tokens/docs) and render live CSS custom properties, so the documentation can never
 * drift from the tokens — and it follows the brand / theme switch in the toolbar.
 */
import { useEffect, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import docs from '@nusa/tokens/docs';
import { Badge, Card, Grid, Heading, Icon, Stack, Text, iconNames } from '@nusa/react';
import './blocks.css';

export interface TokenDoc {
  name: string;
  cssVar: string;
  type: string;
  layer: string;
  description: string | null;
  alias: string | null;
  value: string;
  valueDark: string | null;
  aliasDark: string | null;
}

const tokens = docs.tokens as TokenDoc[];
const byPrefix = (prefix: string) =>
  tokens.filter((t) => t.name === prefix || t.name.startsWith(`${prefix}.`));
const v = (cssVar: string) => `var(${cssVar})`;

function CopyButton({ value, children }: { value: string; children: ReactNode }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1200);
    return () => clearTimeout(timer);
  }, [copied]);
  return (
    <button
      type="button"
      className="nds-copy"
      title={`Copy ${value}`}
      onClick={() => {
        void navigator.clipboard?.writeText(value).catch(() => undefined);
        setCopied(true);
      }}
    >
      {copied ? 'Copied' : children}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/* Colour                                                                      */
/* -------------------------------------------------------------------------- */

/** Every primitive palette as a row of swatches. */
export function ColorPalettes() {
  const palettes = [
    ...new Set(
      byPrefix('color')
        .filter((t) => t.layer === 'base')
        .map((t) => t.name.split('.')[1]!),
    ),
  ];
  return (
    <div className="sb-unstyled nds-stack">
      {palettes.map((palette) => (
        <PaletteRow key={palette} name={palette} />
      ))}
    </div>
  );
}

/** The active brand palette — changes with the brand switch in the toolbar. */
export function BrandPalette() {
  return <PaletteRow name="brand" live />;
}

function PaletteRow({ name, live = false }: { name: string; live?: boolean }) {
  const steps = byPrefix(`color.${name}`);
  return (
    <div className="sb-unstyled nds-palette">
      <div className="nds-palette__name">{name}</div>
      <div className="nds-palette__steps">
        {steps.map((token) => (
          <div key={token.name} className="nds-palette__step">
            <div className="nds-palette__chip" style={{ background: v(token.cssVar) }} />
            <div className="nds-palette__label">{token.name.split('.').at(-1)}</div>
            {live ? null : <div className="nds-palette__hex">{token.value}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

/** A table of semantic colour tokens for one group, e.g. `color.text`. */
export function SemanticColors({ group }: { group: string }) {
  const rows = byPrefix(group).filter((t) => t.layer === 'theme');
  return (
    <div className="sb-unstyled nds-table-wrap">
      <table className="nds-table">
        <thead>
          <tr>
            <th>Token</th>
            <th>Light</th>
            <th>Dark</th>
            <th>Use for</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((token) => (
            <tr key={token.name}>
              <td>
                <div className="nds-token">
                  <span className="nds-swatch" style={{ background: v(token.cssVar) }} />
                  <CopyButton value={v(token.cssVar)}>{token.name}</CopyButton>
                </div>
              </td>
              <td>
                <code>{token.alias?.replace('color.', '') ?? token.value}</code>
              </td>
              <td>
                <code>{token.aliasDark?.replace('color.', '') ?? token.valueDark}</code>
              </td>
              <td>{token.description ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Generic token table                                                         */
/* -------------------------------------------------------------------------- */

type Preview = 'space' | 'radius' | 'size' | 'none';

function TokenPreview({ token, kind }: { token: TokenDoc; kind: Preview }) {
  if (kind === 'space')
    return <span className="nds-preview-space" style={{ width: v(token.cssVar) }} />;
  if (kind === 'size')
    return (
      <span
        className="nds-preview-size"
        style={{ width: v(token.cssVar), height: v(token.cssVar) }}
      />
    );
  if (kind === 'radius')
    return <span className="nds-preview-radius" style={{ borderRadius: v(token.cssVar) }} />;
  return null;
}

/** Tokens under a prefix (`space`, `radius`, `breakpoint`…) with their value and a preview. */
export function TokenTable({
  prefix,
  preview = 'none',
  px = false,
}: {
  prefix: string;
  preview?: Preview;
  px?: boolean;
}) {
  const rows = byPrefix(prefix).filter((t) => t.type !== 'typography');
  const toPx = (value: string) =>
    value.endsWith('rem') ? `${Number.parseFloat(value) * 16}px` : value;
  return (
    <div className="sb-unstyled nds-table-wrap">
      <table className="nds-table">
        <thead>
          <tr>
            <th>Token</th>
            <th>Value</th>
            {preview !== 'none' ? <th>Preview</th> : null}
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((token) => (
            <tr key={token.name}>
              <td>
                <CopyButton value={v(token.cssVar)}>{token.name}</CopyButton>
              </td>
              <td>
                <code>{token.alias ? `{${token.alias}}` : token.value}</code>
                {px && token.value.endsWith('rem') ? (
                  <span className="nds-muted"> · {toPx(token.value)}</span>
                ) : null}
              </td>
              {preview !== 'none' ? (
                <td>
                  <TokenPreview token={token} kind={preview} />
                </td>
              ) : null}
              <td>{token.description ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Typography                                                                  */
/* -------------------------------------------------------------------------- */

const SPECIMEN: Record<string, string> = {
  display: 'One system, every product',
  heading: 'Design once, ship everywhere',
  body: 'Tokens are the single source of truth for colour, type, spacing, shape and motion.',
  label: 'Save changes',
  code: 'const theme = themes.nusa.light;',
};

/** Every text style, rendered with its own token. */
export function TypeScale() {
  const styles = tokens.filter((t) => t.type === 'typography');
  return (
    <div className="sb-unstyled nds-type">
      {styles.map((token) => {
        const [, size, lineHeight] = /([\d.]+)rem\/([\d.]+)rem/.exec(token.value) ?? [];
        const style = {
          font: v(token.cssVar),
          letterSpacing: `var(${token.cssVar}-letter-spacing, normal)`,
        } as CSSProperties;
        return (
          <div key={token.name} className="nds-type__row">
            <div className="nds-type__meta">
              <CopyButton value={`font: ${v(token.cssVar)};`}>{token.name}</CopyButton>
              <span className="nds-muted">
                {Number(size) * 16}/{Number(lineHeight) * 16}px
              </span>
            </div>
            <div style={style}>{SPECIMEN[token.name.split('.')[1]!]}</div>
          </div>
        );
      })}
    </div>
  );
}

/** The three font families with a specimen each. */
export function FontFamilies() {
  return (
    <Grid minItemWidth="15rem" gap="4">
      {byPrefix('font.family').map((token) => (
        <Card key={token.name}>
          <Stack gap="2">
            <Text size="sm" tone="tertiary" mono>
              {token.name}
            </Text>
            <div
              style={{
                fontFamily: v(token.cssVar),
                fontSize: 40,
                lineHeight: 1.1,
                fontWeight: 600,
              }}
            >
              Aa
            </div>
            <Text tone="secondary" style={{ fontFamily: v(token.cssVar) }}>
              {token.alias
                ? `Alias of ${token.alias}`
                : token.value.split(',')[0]!.replaceAll('"', '').replace(' Variable', '')}
            </Text>
            <Text size="sm" tone="tertiary">
              {token.description}
            </Text>
          </Stack>
        </Card>
      ))}
    </Grid>
  );
}

/* -------------------------------------------------------------------------- */
/* Elevation, motion, icons                                                    */
/* -------------------------------------------------------------------------- */

export function Elevations() {
  return (
    <div className="sb-unstyled nds-elevations">
      {byPrefix('elevation').map((token) => (
        <div key={token.name} className="nds-elevation" style={{ boxShadow: v(token.cssVar) }}>
          <Text weight="medium">{token.name}</Text>
          <Text size="sm" tone="secondary">
            {token.description}
          </Text>
        </div>
      ))}
    </div>
  );
}

/** Press play to compare durations and easing curves. */
export function MotionDemo() {
  const [run, setRun] = useState(0);
  const durations = byPrefix('motion.duration');
  const easings = byPrefix('motion.easing');
  return (
    <div className="sb-unstyled nds-stack">
      <div>
        <button type="button" className="nds-play" onClick={() => setRun((n) => n + 1)}>
          <Icon name="arrow-right" size="sm" /> Play
        </button>
      </div>
      <div className="nds-motion">
        {[
          ...durations.map((d) => ({ token: d, duration: d, easing: easings[0]! })),
          ...easings.map((e) => ({ token: e, duration: durations.at(-1)!, easing: e })),
        ].map(({ token, duration, easing }) => (
          <div key={token.name} className="nds-motion__row">
            <div className="nds-motion__meta">
              <code>{token.name}</code>
              <span className="nds-muted">{token.value}</span>
            </div>
            <div className="nds-motion__track">
              <span
                key={run}
                className={run > 0 ? 'nds-motion__dot nds-motion__dot--run' : 'nds-motion__dot'}
                style={{
                  animationDuration: `calc(${v(duration.cssVar)} * 4)`,
                  animationTimingFunction: v(easing.cssVar),
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <Text size="sm" tone="tertiary">
        Slowed down 4× so the differences are visible.
      </Text>
    </div>
  );
}

export function IconGallery() {
  return (
    <div className="sb-unstyled nds-icons">
      {iconNames.map((name) => (
        <CopyButton key={name} value={`<Icon name="${name}" />`}>
          <span className="nds-icons__item">
            <Icon name={name} size="lg" />
            <span>{name}</span>
          </span>
        </CopyButton>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Welcome page                                                                */
/* -------------------------------------------------------------------------- */

export const stats = {
  tokens: tokens.length,
  brands: docs.brands.length,
  icons: iconNames.length,
};

export function Hero({ children }: { children: ReactNode }) {
  return (
    <div className="sb-unstyled nds-hero">
      <Badge tone="brand">v0.1 · Foundation release</Badge>
      <Heading level={1} size="display">
        One system, every product, every screen.
      </Heading>
      <Text as="div" size="lg" tone="secondary" style={{ maxWidth: '44rem' }}>
        {children}
      </Text>
    </div>
  );
}

export function LinkCard({
  href,
  icon,
  title,
  children,
}: {
  href: string;
  icon: Parameters<typeof Icon>[0]['name'];
  title: string;
  children: ReactNode;
}) {
  return (
    <Card as="a" href={href} target="_parent" interactive>
      <Stack gap="3">
        <span className="nds-link-card__icon">
          <Icon name={icon} />
        </span>
        <Stack gap="1">
          <Heading level={3} size="sm">
            {title}
          </Heading>
          <Text as="div" tone="secondary">
            {children}
          </Text>
        </Stack>
      </Stack>
    </Card>
  );
}

export function CardGrid({ children, min = '15rem' }: { children: ReactNode; min?: string }) {
  return (
    <div className="sb-unstyled nds-card-grid">
      <Grid minItemWidth={min} gap="4">
        {children}
      </Grid>
    </div>
  );
}

/** The list of design principles. A list, not a card grid: they are read in order, as a set. */
export function Principles({ children }: { children: ReactNode }) {
  return <div className="sb-unstyled nds-principles">{children}</div>;
}

/** A design principle: what we believe, and the question that settles a trade-off. */
export function Principle({
  title,
  test,
  children,
}: {
  title: string;
  test: string;
  children: ReactNode;
}) {
  return (
    <div className="nds-principle">
      <Heading level={3} size="sm">
        {title}
      </Heading>
      <Stack gap="1">
        <Text as="div" tone="secondary">
          {children}
        </Text>
        <Text as="div">
          <Text as="span" weight="semibold">
            When in doubt:
          </Text>{' '}
          {test}
        </Text>
      </Stack>
    </div>
  );
}

export function Pillar({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card variant="filled">
      <Stack gap="1">
        <Heading level={3} size="sm">
          {title}
        </Heading>
        <Text as="div" tone="secondary">
          {children}
        </Text>
      </Stack>
    </Card>
  );
}
