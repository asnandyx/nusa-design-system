import { createContext, forwardRef, useContext, useMemo } from 'react';
import type { HTMLAttributes } from 'react';
import type { Brand, ColorMode, Density } from '@nusa/tokens';
import { cx } from '../../utils/cx';
import '../../styles/base.css';
import './ThemeProvider.css';

export interface Theme {
  /** Which product brand to render. Sets `data-brand`. */
  brand: Brand | (string & {});
  /** `auto` follows the operating system. Sets `data-theme`. */
  colorMode: ColorMode;
  /** `compact` shrinks controls for data-dense desktop tools. Sets `data-density`. */
  density: Density;
}

export interface ThemeProviderProps extends HTMLAttributes<HTMLDivElement>, Partial<Theme> {
  /** Paint the scope with the page surface colour. Turn off for inline, nested scopes. */
  surface?: boolean;
}

const DEFAULT_THEME: Theme = { brand: 'nusa', colorMode: 'light', density: 'default' };
const ThemeContext = createContext<Theme>(DEFAULT_THEME);

/** Read the brand, colour mode and density of the nearest `ThemeProvider`. */
export const useTheme = (): Theme => useContext(ThemeContext);

/**
 * Scopes brand, colour mode and density for everything inside it. Scopes nest: a dark,
 * `lagoon`-branded panel can live inside a light, `nusa`-branded page.
 *
 * Unset props inherit from the parent provider.
 */
export const ThemeProvider = forwardRef<HTMLDivElement, ThemeProviderProps>(function ThemeProvider(
  { brand, colorMode, density, surface = false, className, children, ...rest },
  ref,
) {
  const parent = useTheme();
  const theme = useMemo<Theme>(
    () => ({
      brand: brand ?? parent.brand,
      colorMode: colorMode ?? parent.colorMode,
      density: density ?? parent.density,
    }),
    [brand, colorMode, density, parent.brand, parent.colorMode, parent.density],
  );

  return (
    <ThemeContext.Provider value={theme}>
      <div
        ref={ref}
        className={cx('nusa-theme', surface && 'nusa-theme--surface', className)}
        // All three attributes are always written together: semantic tokens are re-resolved on
        // the element that carries them, so a scope must be self-contained.
        data-brand={theme.brand}
        data-theme={theme.colorMode}
        data-density={theme.density}
        {...rest}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
});

/**
 * Apply a theme to an element you do not render with React — typically `document.documentElement`,
 * so the whole page (including portals and the body background) follows it.
 */
export function applyTheme(element: HTMLElement, theme: Partial<Theme>): void {
  if (theme.brand) element.dataset.brand = theme.brand;
  if (theme.colorMode) element.dataset.theme = theme.colorMode;
  if (theme.density) element.dataset.density = theme.density;
}
