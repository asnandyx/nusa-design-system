import { forwardRef } from 'react';
import type { CSSProperties, ElementType, HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import '../../styles/base.css';
import './Typography.css';

type Tone =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'brand'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'inherit';

/* -------------------------------------------------------------------------- */
/* Text                                                                        */
/* -------------------------------------------------------------------------- */

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** The element to render. Pick for meaning (`p`, `span`, `label`…), not for looks. */
  as?: ElementType;
  /** `lg` 16px · `md` 14px · `sm` 12px. */
  size?: 'lg' | 'md' | 'sm';
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
  /** Text colour role. `inherit` takes the colour of the parent. */
  tone?: Tone;
  align?: 'start' | 'center' | 'end';
  /** `true` truncates to one line with an ellipsis; a number clamps to that many lines. */
  truncate?: boolean | number;
  /** Monospace, for code, IDs and tabular figures. */
  mono?: boolean;
}

/** Body copy, labels and any other running text. */
export const Text = forwardRef<HTMLElement, TextProps>(function Text(
  {
    as: Component = 'p',
    size = 'md',
    weight,
    tone = 'primary',
    align,
    truncate,
    mono = false,
    className,
    style,
    ...rest
  },
  ref,
) {
  const clamp = typeof truncate === 'number' ? truncate : undefined;
  return (
    <Component
      ref={ref}
      className={cx(
        'nusa-text',
        `nusa-text--${size}`,
        mono && 'nusa-text--mono',
        weight && `nusa-text--${weight}`,
        `nusa-tone--${tone}`,
        align && `nusa-align--${align}`,
        truncate === true && 'nusa-text--truncate',
        clamp !== undefined && 'nusa-text--clamp',
        className,
      )}
      style={
        clamp !== undefined ? ({ '--nusa-text-lines': clamp, ...style } as CSSProperties) : style
      }
      {...rest}
    />
  );
});

/* -------------------------------------------------------------------------- */
/* Heading                                                                     */
/* -------------------------------------------------------------------------- */

type HeadingSize = 'display' | 'xl' | 'lg' | 'md' | 'sm' | 'xs';

const SIZE_BY_LEVEL: Record<1 | 2 | 3 | 4 | 5 | 6, HeadingSize> = {
  1: 'xl',
  2: 'lg',
  3: 'md',
  4: 'sm',
  5: 'xs',
  6: 'xs',
};

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  /** Semantic level → `<h1>`–`<h6>`. Follow the document outline; never skip levels. */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Visual size, independent of `level`. Defaults to the size that matches the level. */
  size?: HeadingSize;
  tone?: Tone;
  align?: 'start' | 'center' | 'end';
}

/** Titles and section headings. Large sizes step down automatically on phones. */
export const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(function Heading(
  { level = 2, size, tone = 'primary', align, className, ...rest },
  ref,
) {
  const Component = `h${level}` as const;
  return (
    <Component
      ref={ref}
      className={cx(
        'nusa-heading',
        `nusa-heading--${size ?? SIZE_BY_LEVEL[level]}`,
        `nusa-tone--${tone}`,
        align && `nusa-align--${align}`,
        className,
      )}
      {...rest}
    />
  );
});
