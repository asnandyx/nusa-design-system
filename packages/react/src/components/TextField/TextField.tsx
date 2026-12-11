import { forwardRef, useId } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Field, describedBy } from '../Field/Field';

export interface TextFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'prefix'
> {
  /** Visible label. Required — placeholders are not labels. */
  label: ReactNode;
  /** Hide the label visually but keep it for assistive technology. */
  hideLabel?: boolean;
  /** Helper text below the input. */
  hint?: ReactNode;
  /** Validation message. Marks the input invalid and replaces the hint. */
  error?: ReactNode;
  /** Control height. Follows the active density. */
  size?: 'sm' | 'md' | 'lg';
  /** Icon or short text before the value, e.g. a search icon or a currency. */
  startAdornment?: ReactNode;
  /** Icon, unit or button after the value. */
  endAdornment?: ReactNode;
}

/** A single-line text input with a label, optional hint and validation message. */
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  {
    label,
    hideLabel,
    hint,
    error,
    size = 'md',
    startAdornment,
    endAdornment,
    id: idProp,
    className,
    required,
    disabled,
    'aria-describedby': ariaDescribedBy,
    ...rest
  },
  ref,
) {
  const generatedId = useId();
  const id = idProp ?? generatedId;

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
          `nusa-input--${size}`,
          error ? 'nusa-input--invalid' : undefined,
          disabled && 'nusa-input--disabled',
        )}
      >
        {startAdornment}
        <input
          ref={ref}
          id={id}
          className="nusa-input__control"
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, { hint, error }, ariaDescribedBy)}
          {...rest}
        />
        {endAdornment}
      </div>
    </Field>
  );
});
