import { forwardRef } from 'react';
import type { SVGAttributes } from 'react';
import { cx } from '../../utils/cx';
import { icons } from './icons';
import type { IconName } from './icons';
import '../../styles/base.css';
import './Icon.css';

export interface IconProps extends Omit<SVGAttributes<SVGSVGElement>, 'name'> {
  /** Which icon to draw. */
  name: IconName;
  /** `sm` 16px · `md` 20px · `lg` 24px. */
  size?: 'sm' | 'md' | 'lg';
  /**
   * Accessible name. Leave empty when the icon is decorative (it sits next to text that says
   * the same thing) — it is then hidden from assistive technology.
   */
  label?: string;
}

/** A single icon from the Nusa set. Inherits the current text colour. */
export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
  { name, size = 'md', label, className, ...rest },
  ref,
) {
  return (
    <svg
      ref={ref}
      className={cx('nusa-icon', `nusa-icon--${size}`, className)}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      focusable="false"
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      {...rest}
    >
      {icons[name]}
    </svg>
  );
});
