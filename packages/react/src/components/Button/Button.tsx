import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, MouseEvent, ReactNode, Ref } from 'react';
import { cx } from '../../utils/cx';
import { Spinner } from '../Spinner/Spinner';
import '../../styles/base.css';
import './Button.css';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /**
   * Visual weight. Use one `primary` per view; `secondary` for alternatives; `soft` and `ghost`
   * for low-emphasis actions; `danger` for destructive ones.
   */
  variant?: 'primary' | 'secondary' | 'soft' | 'ghost' | 'danger';
  /** Control height. Follows the active density. */
  size?: 'sm' | 'md' | 'lg';
  /** Shows a spinner and blocks interaction while keeping the button focusable and its width stable. */
  loading?: boolean;
  /** Announced to screen readers while `loading`. */
  loadingLabel?: string;
  /** Icon (or any node) before the label. */
  iconBefore?: ReactNode;
  /** Icon (or any node) after the label. */
  iconAfter?: ReactNode;
  /** Stretch to the width of the container — typical for primary actions on phones. */
  fullWidth?: boolean;
  /** Native button type. Defaults to `button` so it never submits a form by accident. */
  type?: 'button' | 'submit' | 'reset';
  /** Renders an `<a>` that looks like a button. Use for navigation. */
  href?: string;
  /** Anchor target, only with `href`. */
  target?: string;
  /** Anchor rel, only with `href`. */
  rel?: string;
}

/** Triggers an action or, with `href`, navigates. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'secondary',
    size = 'md',
    loading = false,
    loadingLabel = 'Loading',
    iconBefore,
    iconAfter,
    fullWidth = false,
    type = 'button',
    href,
    target,
    rel,
    disabled = false,
    className,
    children,
    onClick,
    ...rest
  },
  ref,
) {
  const inert = disabled || loading;
  const classes = cx(
    'nusa-button',
    `nusa-button--${variant}`,
    `nusa-button--${size}`,
    fullWidth && 'nusa-button--full',
    loading && 'nusa-button--loading',
    className,
  );

  const content = (
    <>
      <span className="nusa-button__content">
        {iconBefore}
        {children != null && children !== false ? (
          <span className="nusa-button__label">{children}</span>
        ) : null}
        {iconAfter}
      </span>
      {loading ? (
        <span className="nusa-button__spinner">
          <Spinner size={size === 'lg' ? 'md' : 'sm'} tone="inherit" label={loadingLabel} />
        </span>
      ) : null}
    </>
  );

  if (href !== undefined) {
    return (
      <a
        ref={ref as unknown as Ref<HTMLAnchorElement>}
        className={classes}
        href={inert ? undefined : href}
        target={target}
        rel={target === '_blank' ? (rel ?? 'noopener noreferrer') : rel}
        role={inert ? 'link' : undefined}
        aria-disabled={inert || undefined}
        aria-busy={loading || undefined}
        {...(rest as object)}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      disabled={disabled}
      // A loading button stays focusable (so focus is not lost mid-task) but ignores clicks.
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      onClick={(event: MouseEvent<HTMLButtonElement>) => {
        if (loading) {
          event.preventDefault();
          return;
        }
        onClick?.(event);
      }}
      {...rest}
    >
      {content}
    </button>
  );
});
