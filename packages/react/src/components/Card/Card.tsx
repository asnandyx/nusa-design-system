import { forwardRef } from 'react';
import type { ElementType, HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import '../../styles/base.css';
import './Card.css';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** The element to render: `article`, `section`, `li`, or `a` / `button` for clickable cards. */
  as?: ElementType;
  /** `outlined` on plain pages, `elevated` to lift off busy backgrounds, `filled` for quiet grouping. */
  variant?: 'outlined' | 'elevated' | 'filled';
  /** Inner spacing. `md` tightens automatically on phones. */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  /** Adds hover and focus affordances. Use together with `as="a"` or `as="button"`. */
  interactive?: boolean;
  /** Passed through when rendered as a link. */
  href?: string;
  /** Passed through when rendered as a link. */
  target?: string;
  /** Passed through when rendered as a link. */
  rel?: string;
}

/** A container that groups related content and actions. */
export const Card = forwardRef<HTMLElement, CardProps>(function Card(
  {
    as: Component = 'div',
    variant = 'outlined',
    padding = 'md',
    interactive = false,
    className,
    ...rest
  },
  ref,
) {
  return (
    <Component
      ref={ref}
      className={cx(
        'nusa-card',
        `nusa-card--${variant}`,
        `nusa-card--pad-${padding}`,
        interactive && 'nusa-card--interactive',
        className,
      )}
      {...rest}
    />
  );
});
