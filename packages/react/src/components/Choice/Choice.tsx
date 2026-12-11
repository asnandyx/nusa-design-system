import {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import type { ChangeEvent, InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import '../../styles/base.css';
import './Choice.css';

type ChoiceInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'children'>;

function ChoiceContent({
  label,
  description,
  descriptionId,
}: {
  label: ReactNode;
  description?: ReactNode;
  descriptionId: string;
}) {
  if (label == null && description == null) return null;
  return (
    <span className="nusa-choice__content">
      {label != null ? <span className="nusa-choice__label">{label}</span> : null}
      {description != null ? (
        <span id={descriptionId} className="nusa-choice__description">
          {description}
        </span>
      ) : null}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* Checkbox                                                                    */
/* -------------------------------------------------------------------------- */

export interface CheckboxProps extends ChoiceInputProps {
  /** The label. Without one, pass `aria-label`. */
  children?: ReactNode;
  /** Secondary line under the label. */
  description?: ReactNode;
  /** "Some, but not all" — for a parent checkbox of a partially selected group. */
  indeterminate?: boolean;
  /** Marks the checkbox as failing validation. */
  invalid?: boolean;
}

/** Selects any number of options, or toggles a single setting that takes effect on submit. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { children, description, indeterminate = false, invalid = false, className, disabled, ...rest },
  forwardedRef,
) {
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(forwardedRef, () => inputRef.current as HTMLInputElement, []);
  const descriptionId = useId();

  // `indeterminate` exists only as a DOM property, never as an HTML attribute.
  useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label
      className={cx(
        'nusa-choice',
        'nusa-choice--checkbox',
        disabled && 'nusa-choice--disabled',
        invalid && 'nusa-choice--invalid',
        className,
      )}
    >
      <span className="nusa-choice__control">
        <input
          ref={inputRef}
          type="checkbox"
          className="nusa-choice__input"
          disabled={disabled}
          aria-invalid={invalid || undefined}
          aria-describedby={description != null ? descriptionId : undefined}
          {...rest}
        />
        <span className="nusa-choice__box" aria-hidden="true">
          <svg
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path className="nusa-choice__check" d="M3.5 8.5l3 3 6-6.5" />
            <path className="nusa-choice__dash" d="M4 8h8" />
          </svg>
        </span>
      </span>
      <ChoiceContent label={children} description={description} descriptionId={descriptionId} />
    </label>
  );
});

/* -------------------------------------------------------------------------- */
/* Radio                                                                       */
/* -------------------------------------------------------------------------- */

interface RadioGroupContextValue {
  name: string;
  value: string | undefined;
  disabled: boolean;
  invalid: boolean;
  onChange: (value: string) => void;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export interface RadioGroupProps {
  /** Group label, rendered as the `<legend>`. */
  label: ReactNode;
  /** Selected value (controlled). */
  value?: string;
  /** Initially selected value (uncontrolled). */
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Form field name. Generated when omitted. */
  name?: string;
  /** `horizontal` suits two or three short options; it still wraps on narrow screens. */
  orientation?: 'vertical' | 'horizontal';
  hint?: ReactNode;
  error?: ReactNode;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  /** `Radio` elements. */
  children: ReactNode;
}

/** A set of mutually exclusive options. */
export function RadioGroup({
  label,
  value: valueProp,
  defaultValue,
  onChange,
  name: nameProp,
  orientation = 'vertical',
  hint,
  error,
  disabled = false,
  required = false,
  className,
  children,
}: RadioGroupProps) {
  const generatedName = useId();
  const messageId = useId();
  const legendId = useId();
  const [internal, setInternal] = useState(defaultValue);
  const value = valueProp !== undefined ? valueProp : internal;

  return (
    <fieldset
      // `radiogroup` (rather than the implicit `group`) is what allows required / invalid states.
      role="radiogroup"
      aria-labelledby={legendId}
      className={cx('nusa-radio-group', className)}
      disabled={disabled}
      aria-describedby={error || hint ? messageId : undefined}
      aria-required={required || undefined}
      aria-invalid={error ? true : undefined}
    >
      <legend id={legendId} className="nusa-radio-group__legend">
        {label}
        {required ? (
          <span className="nusa-field__required" aria-hidden="true">
            *
          </span>
        ) : null}
      </legend>
      <RadioGroupContext.Provider
        value={{
          name: nameProp ?? generatedName,
          value,
          disabled,
          invalid: Boolean(error),
          onChange: (next) => {
            if (valueProp === undefined) setInternal(next);
            onChange?.(next);
          },
        }}
      >
        <div
          className={cx('nusa-radio-group__options', `nusa-radio-group__options--${orientation}`)}
        >
          {children}
        </div>
      </RadioGroupContext.Provider>
      {error ? (
        <p id={messageId} className="nusa-field__message nusa-field__message--error">
          {error}
        </p>
      ) : hint ? (
        <p id={messageId} className="nusa-field__message">
          {hint}
        </p>
      ) : null}
    </fieldset>
  );
}

export interface RadioProps extends Omit<ChoiceInputProps, 'value'> {
  /** The value this option submits. */
  value: string;
  /** The label. */
  children?: ReactNode;
  /** Secondary line under the label. */
  description?: ReactNode;
}

/** One option inside a `RadioGroup`. */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { value, children, description, className, disabled, onChange, ...rest },
  ref,
) {
  const group = useContext(RadioGroupContext);
  const descriptionId = useId();
  const isDisabled = disabled ?? group?.disabled ?? false;

  return (
    <label
      className={cx(
        'nusa-choice',
        'nusa-choice--radio',
        isDisabled && 'nusa-choice--disabled',
        group?.invalid && 'nusa-choice--invalid',
        className,
      )}
    >
      <span className="nusa-choice__control">
        <input
          ref={ref}
          type="radio"
          className="nusa-choice__input"
          value={value}
          name={group?.name}
          disabled={isDisabled}
          aria-describedby={description != null ? descriptionId : undefined}
          {...(group ? { checked: group.value === value } : {})}
          onChange={(event: ChangeEvent<HTMLInputElement>) => {
            onChange?.(event);
            if (event.target.checked) group?.onChange(value);
          }}
          {...rest}
        />
        <span className="nusa-choice__box" aria-hidden="true">
          <span className="nusa-choice__dot" />
        </span>
      </span>
      <ChoiceContent label={children} description={description} descriptionId={descriptionId} />
    </label>
  );
});

/* -------------------------------------------------------------------------- */
/* Switch                                                                      */
/* -------------------------------------------------------------------------- */

export interface SwitchProps extends ChoiceInputProps {
  /** The label. Without one, pass `aria-label`. */
  children?: ReactNode;
  /** Secondary line under the label. */
  description?: ReactNode;
}

/** Turns a single setting on or off, effective immediately. */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { children, description, className, disabled, ...rest },
  ref,
) {
  const descriptionId = useId();
  return (
    <label
      className={cx(
        'nusa-choice',
        'nusa-choice--switch',
        disabled && 'nusa-choice--disabled',
        className,
      )}
    >
      <span className="nusa-choice__control">
        <input
          ref={ref}
          type="checkbox"
          role="switch"
          className="nusa-choice__input"
          disabled={disabled}
          aria-describedby={description != null ? descriptionId : undefined}
          {...rest}
        />
        <span className="nusa-choice__track" aria-hidden="true">
          <span className="nusa-choice__thumb" />
        </span>
      </span>
      <ChoiceContent label={children} description={description} descriptionId={descriptionId} />
    </label>
  );
});
