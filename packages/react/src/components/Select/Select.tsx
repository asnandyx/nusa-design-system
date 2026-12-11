import { forwardRef, useId } from 'react';
import type { ReactNode, SelectHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import { Field, describedBy } from '../Field/Field';
import { Icon } from '../Icon/Icon';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  /** Visible label. Required. */
  label: ReactNode;
  hideLabel?: boolean;
  hint?: ReactNode;
  error?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  /** Options to render. Alternatively pass `<option>` elements as children. */
  options?: SelectOption[];
  /** Shown as a disabled first option until the user picks a value. */
  placeholder?: string;
}

/**
 * Picks one option from a list.
 *
 * Built on the native `<select>` on purpose: every platform opens its own optimised picker
 * (wheel on iOS, sheet on Android, listbox on desktop) with full keyboard and screen-reader
 * support for free.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  {
    label,
    hideLabel,
    hint,
    error,
    size = 'md',
    options,
    placeholder,
    id: idProp,
    className,
    required,
    disabled,
    children,
    'aria-describedby': ariaDescribedBy,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const uncontrolled = rest.value === undefined;

  return (
    <Field
      id={id}
      label={label}
      hideLabel={hideLabel}
      hint={hint}
      error={error}
      required={required}
      className={className}
    >
      <div
        className={cx(
          'nusa-input',
          'nusa-input--select',
          `nusa-input--${size}`,
          error ? 'nusa-input--invalid' : undefined,
          disabled && 'nusa-input--disabled',
        )}
      >
        <select
          ref={ref}
          id={id}
          className="nusa-input__control"
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, { hint, error }, ariaDescribedBy)}
          {...(placeholder !== undefined && uncontrolled && rest.defaultValue === undefined
            ? { defaultValue: '' }
            : {})}
          {...rest}
        >
          {placeholder !== undefined ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {options?.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
          {children}
        </select>
        <Icon name="chevron-down" size="sm" className="nusa-input__chevron" />
      </div>
    </Field>
  );
});
