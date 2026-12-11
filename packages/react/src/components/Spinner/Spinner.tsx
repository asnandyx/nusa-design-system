import { forwardRef } from 'react';
import type { HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import '../../styles/base.css';
import './Spinner.css';

export interface SpinnerProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** `xs` 12px · `sm` 16px · `md` 24px · `lg` 32px · `xl` 48px. */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  /** `inherit` takes the surrounding text colour — use it inside buttons and on coloured fills. */
  tone?: 'brand' | 'neutral' | 'inherit';
  /**
   * What is loading, announced to screen readers. Pass an empty string when nearby text already
   * says it (the spinner is then decorative).
   */
  label?: string;
}

/** An indeterminate loading indicator for waits of unknown length. */
export const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(function Spinner(
  { size = 'md', tone = 'brand', label = 'Loading', className, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cx('nusa-spinner', `nusa-spinner--${size}`, `nusa-spinner--${tone}`, className)}
      role={label ? 'status' : undefined}
      aria-hidden={label ? undefined : true}
      {...rest}
    >
      <svg className="nusa-spinner__svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle className="nusa-spinner__track" cx="12" cy="12" r="9.5" strokeWidth="3" />
        <circle
          className="nusa-spinner__arc"
          cx="12"
          cy="12"
          r="9.5"
          strokeWidth="3"
          strokeLinecap="round"
          pathLength="100"
        />
      </svg>
      {label ? <span className="nusa-visually-hidden">{label}</span> : null}
    </span>
  );
});
