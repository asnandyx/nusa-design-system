import { cloneElement, useId, useState } from 'react';
import type { KeyboardEventHandler, ReactElement, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import '../../styles/base.css';
import './Tooltip.css';

export interface TooltipProps {
  /** Short, plain-text hint. Never put essential information or interactive content here. */
  content: ReactNode;
  /** Preferred side of the trigger. */
  placement?: 'top' | 'bottom' | 'start' | 'end';
  /** The element the tooltip describes. Must be focusable (a button, link or input). */
  children: ReactElement<{
    'aria-describedby'?: string;
    onKeyDown?: KeyboardEventHandler<HTMLElement>;
  }>;
  className?: string;
}

/**
 * A short hint shown when its trigger is hovered or keyboard-focused.
 *
 * Tooltips do not appear on touch screens, so treat them as a bonus: the interface must make
 * sense without them.
 */
export function Tooltip({ content, placement = 'top', children, className }: TooltipProps) {
  const id = useId();
  // WCAG 1.4.13: content that appears on hover/focus must be dismissible with Escape.
  const [dismissed, setDismissed] = useState(false);

  return (
    <span
      className={cx('nusa-tooltip', dismissed && 'nusa-tooltip--dismissed', className)}
      onMouseLeave={() => setDismissed(false)}
      onBlur={() => setDismissed(false)}
    >
      {cloneElement(children, {
        'aria-describedby': [children.props['aria-describedby'], id].filter(Boolean).join(' '),
        onKeyDown: (event) => {
          children.props.onKeyDown?.(event);
          if (event.key === 'Escape') setDismissed(true);
        },
      })}
      <span
        id={id}
        role="tooltip"
        className={cx('nusa-tooltip__bubble', `nusa-tooltip__bubble--${placement}`)}
      >
        {content}
      </span>
    </span>
  );
}
