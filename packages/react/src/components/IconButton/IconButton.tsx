import { forwardRef } from 'react';
import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Button } from '../Button/Button';
import type { ButtonProps } from '../Button/Button';

export interface IconButtonProps extends Omit<
  ButtonProps,
  'children' | 'iconBefore' | 'iconAfter' | 'fullWidth'
> {
  /** The icon to show, usually an `<Icon />`. */
  icon: ReactNode;
  /** Accessible name — required because there is no visible text. Also shown as a native tooltip. */
  label: string;
}

/** A button that shows only an icon. For toolbars and tight spaces. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, label, variant = 'ghost', className, ...rest },
  ref,
) {
  return (
    <Button
      ref={ref}
      variant={variant}
      className={cx('nusa-button--icon-only', className)}
      aria-label={label}
      title={label}
      iconBefore={icon}
      {...rest}
    />
  );
});
