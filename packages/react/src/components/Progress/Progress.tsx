import { forwardRef } from 'react';
import type { CSSProperties, HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import '../../styles/base.css';
import './Progress.css';

/* -------------------------------------------------------------------------- */
/* ProgressBar                                                                 */
/* -------------------------------------------------------------------------- */

export interface ProgressBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** What is progressing. Always announced; shown visually with `showLabel`. */
  label: string;
  /** Current value. Omit for an indeterminate bar (unknown duration). */
  value?: number;
  /** The value that means "done". */
  max?: number;
  /** Show the label and percentage above the bar. */
  showLabel?: boolean;
  tone?: 'brand' | 'success' | 'danger';
  size?: 'sm' | 'md';
}

/** Shows how far a known-length task has come — or, without `value`, that it is under way. */
export const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(function ProgressBar(
  { label, value, max = 100, showLabel = false, tone = 'brand', size = 'md', className, ...rest },
  ref,
) {
  const indeterminate = value === undefined;
  const percent = indeterminate ? 0 : Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div
      ref={ref}
      className={cx('nusa-progress', `nusa-progress--${tone}`, `nusa-progress--${size}`, className)}
      {...rest}
    >
      {showLabel ? (
        <div className="nusa-progress__header" aria-hidden="true">
          <span>{label}</span>
          {indeterminate ? null : (
            <span className="nusa-progress__value">{Math.round(percent)}%</span>
          )}
        </div>
      ) : null}
      <div
        className={cx(
          'nusa-progress__track',
          indeterminate && 'nusa-progress__track--indeterminate',
        )}
        role="progressbar"
        aria-label={label}
        aria-valuemin={indeterminate ? undefined : 0}
        aria-valuemax={indeterminate ? undefined : max}
        aria-valuenow={indeterminate ? undefined : value}
      >
        <div
          className="nusa-progress__bar"
          style={indeterminate ? undefined : { width: `${percent}%` }}
        />
      </div>
    </div>
  );
});

/* -------------------------------------------------------------------------- */
/* Skeleton                                                                    */
/* -------------------------------------------------------------------------- */

export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  /** `text` matches a line of body text; `rect` and `circle` take explicit dimensions. */
  variant?: 'text' | 'rect' | 'circle';
  /** Any CSS length, or a number of pixels. */
  width?: string | number;
  /** Any CSS length, or a number of pixels. */
  height?: string | number;
}

const length = (value: string | number | undefined) =>
  typeof value === 'number' ? `${value}px` : value;

/**
 * A placeholder in the shape of content that is still loading. Purely visual — mark the region
 * that is loading with `aria-busy` so assistive technology knows.
 */
export const Skeleton = forwardRef<HTMLSpanElement, SkeletonProps>(function Skeleton(
  { variant = 'text', width, height, className, style, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={cx('nusa-skeleton', `nusa-skeleton--${variant}`, className)}
      style={{ width: length(width), height: length(height), ...style } as CSSProperties}
      {...rest}
    />
  );
});
