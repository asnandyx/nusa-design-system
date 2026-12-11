import { forwardRef } from 'react';
import type { AnchorHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon/Icon';
import '../../styles/base.css';
import './Link.css';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** `neutral` blends into body copy; `brand` stands out. */
  tone?: 'brand' | 'neutral';
  /** Inline links inside sentences must stay underlined (`always`) so colour is not the only cue. */
  underline?: 'always' | 'hover';
  /** Opens in a new tab, adds the external icon and tells screen readers about it. */
  external?: boolean;
}

/** Navigates to another page or resource. For actions, use `Button`. */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  {
    tone = 'brand',
    underline = 'always',
    external = false,
    className,
    children,
    target,
    rel,
    ...rest
  },
  ref,
) {
  return (
    <a
      ref={ref}
      className={cx(
        'nusa-link',
        `nusa-link--${tone}`,
        `nusa-link--underline-${underline}`,
        className,
      )}
      target={external ? '_blank' : target}
      rel={external ? 'noopener noreferrer' : rel}
      {...rest}
    >
      {children}
      {external ? (
        <>
          <Icon name="external-link" size="sm" className="nusa-link__icon" />
          <span className="nusa-visually-hidden"> (opens in a new tab)</span>
        </>
      ) : null}
    </a>
  );
});
