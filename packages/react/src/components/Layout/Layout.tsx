import { forwardRef } from 'react';
import type { CSSProperties, ElementType, HTMLAttributes, Ref } from 'react';
import { cx } from '../../utils/cx';
import { responsiveVars, spaceVar } from '../../utils/responsive';
import type { Responsive, SpaceToken } from '../../utils/responsive';
import '../../styles/base.css';
import './Layout.css';

/* -------------------------------------------------------------------------- */
/* Stack                                                                       */
/* -------------------------------------------------------------------------- */

export interface StackProps extends HTMLAttributes<HTMLElement> {
  /** The element to render, e.g. `ul`, `section`, `form`. */
  as?: ElementType;
  /**
   * Main axis. Responsive: `{ base: 'column', md: 'row' }` stacks on phones and sits side by
   * side from tablets up.
   */
  direction?: Responsive<'row' | 'column'>;
  /** Space between children, as a spacing token. Responsive. */
  gap?: Responsive<SpaceToken>;
  /** Cross-axis alignment (`align-items`). */
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline';
  /** Main-axis distribution (`justify-content`). */
  justify?: 'start' | 'center' | 'end' | 'between';
  /** Let children wrap onto new lines when they run out of room. */
  wrap?: boolean;
}

const FLEX = {
  start: 'flex-start',
  center: 'center',
  end: 'flex-end',
  stretch: 'stretch',
  baseline: 'baseline',
  between: 'space-between',
} as const;

/** Lays children out in one direction with consistent gaps. The workhorse of every layout. */
export const Stack = forwardRef<HTMLElement, StackProps>(function Stack(
  {
    as: Component = 'div',
    direction = 'column',
    gap = '4',
    align,
    justify,
    wrap = false,
    className,
    style,
    ...rest
  },
  ref,
) {
  return (
    <Component
      ref={ref}
      className={cx('nusa-stack', className)}
      style={
        {
          ...responsiveVars('--nusa-l-dir', direction, (d) => d),
          ...responsiveVars('--nusa-l-gap', gap, spaceVar),
          alignItems: align ? FLEX[align] : undefined,
          justifyContent: justify ? FLEX[justify] : undefined,
          flexWrap: wrap ? 'wrap' : undefined,
          ...style,
        } as CSSProperties
      }
      {...rest}
    />
  );
});

/* -------------------------------------------------------------------------- */
/* Grid                                                                        */
/* -------------------------------------------------------------------------- */

export interface GridProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  /** Number of equal columns. Responsive: `{ base: 1, md: 2, xl: 4 }`. */
  columns?: Responsive<number>;
  /**
   * Intrinsic alternative to `columns`: fit as many columns as possible, each at least this
   * wide (any CSS length). Adapts to the *container*, so it needs no breakpoints.
   */
  minItemWidth?: string;
  /** Space between cells, as a spacing token. Responsive. */
  gap?: Responsive<SpaceToken>;
}

/** Arranges children in equal columns that reflow across screen sizes. */
export const Grid = forwardRef<HTMLElement, GridProps>(function Grid(
  { as: Component = 'div', columns = 1, minItemWidth, gap = '4', className, style, ...rest },
  ref,
) {
  return (
    <Component
      ref={ref}
      className={cx('nusa-grid', minItemWidth !== undefined && 'nusa-grid--auto', className)}
      style={
        {
          ...(minItemWidth !== undefined
            ? { '--nusa-l-min': minItemWidth }
            : responsiveVars('--nusa-l-cols', columns, String)),
          ...responsiveVars('--nusa-l-gap', gap, spaceVar),
          ...style,
        } as CSSProperties
      }
      {...rest}
    />
  );
});

/* -------------------------------------------------------------------------- */
/* Divider                                                                     */
/* -------------------------------------------------------------------------- */

export interface DividerProps extends HTMLAttributes<HTMLElement> {
  orientation?: 'horizontal' | 'vertical';
}

/** A thin line that separates groups of content. */
export const Divider = forwardRef<HTMLElement, DividerProps>(function Divider(
  { orientation = 'horizontal', className, ...rest },
  ref,
) {
  if (orientation === 'vertical') {
    return (
      <div
        ref={ref as Ref<HTMLDivElement>}
        role="separator"
        aria-orientation="vertical"
        className={cx('nusa-divider', 'nusa-divider--vertical', className)}
        {...rest}
      />
    );
  }
  return <hr ref={ref as Ref<HTMLHRElement>} className={cx('nusa-divider', className)} {...rest} />;
});
