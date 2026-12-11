import type { Breakpoint } from '@nusa/tokens';

export type ResponsiveKey = 'base' | Breakpoint;

/**
 * A value, or a map of values per breakpoint (mobile first).
 * `{ base: 'column', md: 'row' }` → column on phones, row from tablets up.
 */
export type Responsive<T> = T | Partial<Record<ResponsiveKey, T>>;

/**
 * Turns a responsive prop into CSS custom properties. The stylesheet picks the right one per
 * breakpoint with media queries, so there is no JavaScript at runtime and no layout shift on
 * server-rendered pages.
 */
export function responsiveVars<T extends string | number>(
  name: string,
  value: Responsive<T> | undefined,
  toCss: (value: T) => string,
): Record<string, string> {
  if (value === undefined || value === null) return {};
  if (typeof value !== 'object') return { [name]: toCss(value) };
  const vars: Record<string, string> = {};
  for (const [breakpoint, v] of Object.entries(value) as [ResponsiveKey, T | undefined][]) {
    if (v !== undefined) vars[breakpoint === 'base' ? name : `${name}-${breakpoint}`] = toCss(v);
  }
  return vars;
}

export type SpaceToken =
  '0' | '0-5' | '1' | '1-5' | '2' | '3' | '4' | '5' | '6' | '8' | '10' | '12' | '16' | '20';

export const spaceVar = (space: SpaceToken): string => `var(--nusa-space-${space})`;
