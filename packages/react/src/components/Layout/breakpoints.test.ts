// @vitest-environment node
import { readFileSync } from 'node:fs';
import { breakpoints } from '@nusa/tokens';
import { expect, it } from 'vitest';

// Media queries cannot read custom properties, so Layout.css repeats the breakpoint values.
// This keeps the copy honest.
it('keeps the layout media queries in sync with the breakpoint tokens', () => {
  const css = readFileSync(new URL('./Layout.css', import.meta.url), 'utf8');
  const used = [...css.matchAll(/@media \(min-width: (\d+)px\)/g)].map((match) => Number(match[1]));
  expect(used).toEqual(Object.values(breakpoints));
});
