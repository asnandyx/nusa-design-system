import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon/Icon';
import '../../styles/base.css';
import './Field.css';

export interface FieldProps {
  /** `id` of the control this field labels. Hint and error ids are derived from it. */
  id: string;
  /** Visible label. Every control needs one. */
  label: ReactNode;
  /** Keep the label for assistive technology but hide it visually (e.g. a search box with an icon). */
  hideLabel?: boolean;
  /** Helper text shown below the control. */
  hint?: ReactNode;
  /** Validation message. Replaces the hint and marks the control invalid. */
  error?: ReactNode;
  /** Adds the required marker to the label. */
  required?: boolean;
  className?: string;
  children: ReactNode;
}

/** `aria-describedby` value for a control inside a `Field`. */
export function describedBy(
  id: string,
  { hint, error }: { hint?: ReactNode; error?: ReactNode },
  extra?: string,
): string | undefined {
  return (
    [extra, error ? `${id}-error` : hint ? `${id}-hint` : undefined].filter(Boolean).join(' ') ||
    undefined
  );
}

/**
 * Label + hint + error wiring for a form control. `TextField` and `Select` use it internally;
 * use it directly to give a custom control the same anatomy.
 */
export function Field({
  id,
  label,
  hideLabel,
  hint,
  error,
  required,
  className,
  children,
}: FieldProps) {
  return (
    <div className={cx('nusa-field', className)}>
      <label htmlFor={id} className={cx('nusa-field__label', hideLabel && 'nusa-visually-hidden')}>
        {label}
        {required ? (
          <span className="nusa-field__required" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="nusa-field__message nusa-field__message--error">
          <Icon name="error-circle" size="sm" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="nusa-field__message">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
