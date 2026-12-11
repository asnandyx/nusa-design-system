import { forwardRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon/Icon';
import type { IconName } from '../Icon/icons';
import { IconButton } from '../IconButton/IconButton';
import '../../styles/base.css';
import './Alert.css';

type AlertTone = 'info' | 'success' | 'warning' | 'danger' | 'neutral';

const ICON: Record<AlertTone, IconName> = {
  info: 'info',
  success: 'check-circle',
  warning: 'warning-triangle',
  danger: 'error-circle',
  neutral: 'info',
};

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Meaning of the message. `danger` and `warning` interrupt screen readers; the others wait politely. */
  tone?: AlertTone;
  /** Short summary. Keep it to one line. */
  title?: ReactNode;
  /** Buttons or links that resolve the message. Stack under the text on narrow screens. */
  actions?: ReactNode;
  /** Shows a close button and is called when it is pressed. */
  onDismiss?: () => void;
  /** Accessible name of the close button. */
  dismissLabel?: string;
}

/** An inline message about the state of a page, section or task. */
export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
  {
    tone = 'info',
    title,
    actions,
    onDismiss,
    dismissLabel = 'Dismiss',
    className,
    children,
    ...rest
  },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cx('nusa-alert', `nusa-alert--${tone}`, className)}
      role={tone === 'danger' || tone === 'warning' ? 'alert' : 'status'}
      {...rest}
    >
      <Icon name={ICON[tone]} className="nusa-alert__icon" />
      <div className="nusa-alert__content">
        {title != null ? <div className="nusa-alert__title">{title}</div> : null}
        {children != null ? <div className="nusa-alert__body">{children}</div> : null}
        {actions != null ? <div className="nusa-alert__actions">{actions}</div> : null}
      </div>
      {onDismiss ? (
        <IconButton
          className="nusa-alert__dismiss"
          size="sm"
          icon={<Icon name="close" size="sm" />}
          label={dismissLabel}
          onClick={onDismiss}
        />
      ) : null}
    </div>
  );
});
