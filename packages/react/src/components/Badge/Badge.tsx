import { forwardRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import '../../styles/base.css';
import './Badge.css';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Meaning of the badge. Colour is never the only cue — always pair it with a clear label. */
  tone?: 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'info';
  /** `soft` for most cases; `strong` when the badge must stand out (counts, critical status). */
  variant?: 'soft' | 'strong';
  /** Optional leading icon. */
  icon?: ReactNode;
}

/** A compact label for status, category or count. Not interactive. */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { tone = 'neutral', variant = 'soft', icon, className, children, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cx('nusa-badge', `nusa-badge--${tone}`, `nusa-badge--${variant}`, className)}
      {...rest}
    >
      {icon}
      {children}
    </span>
  );
});
