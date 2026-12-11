import { createContext, forwardRef, useContext, useId, useState } from 'react';
import type { ButtonHTMLAttributes, HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import '../../styles/base.css';
import './Tabs.css';

interface TabsContextValue {
  value: string | undefined;
  select: (value: string) => void;
  tabId: (value: string) => string;
  panelId: (value: string) => string;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabs(component: string): TabsContextValue {
  const context = useContext(TabsContext);
  if (!context) throw new Error(`<${component}> must be used inside <Tabs>.`);
  return context;
}

export interface TabsProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'onChange' | 'defaultValue'
> {
  /** Selected tab (controlled). */
  value?: string;
  /** Initially selected tab (uncontrolled). */
  defaultValue?: string;
  onChange?: (value: string) => void;
}

/** Switches between views of related content without leaving the page. */
export const Tabs = forwardRef<HTMLDivElement, TabsProps>(function Tabs(
  { value: valueProp, defaultValue, onChange, className, ...rest },
  ref,
) {
  const baseId = useId();
  const [internal, setInternal] = useState(defaultValue);
  const value = valueProp !== undefined ? valueProp : internal;
  const slug = (v: string) => v.replaceAll(/[^\w-]/g, '_');

  return (
    <TabsContext.Provider
      value={{
        value,
        select: (next) => {
          if (valueProp === undefined) setInternal(next);
          if (next !== value) onChange?.(next);
        },
        tabId: (v) => `${baseId}tab-${slug(v)}`,
        panelId: (v) => `${baseId}panel-${slug(v)}`,
      }}
    >
      <div ref={ref} className={cx('nusa-tabs', className)} {...rest} />
    </TabsContext.Provider>
  );
});

export interface TabListProps extends HTMLAttributes<HTMLDivElement> {
  /** Names the set of tabs for assistive technology, e.g. "Account settings". */
  'aria-label': string;
  /** Tabs share the full width equally — good for two to four tabs on phones. */
  fitted?: boolean;
}

/** The row of tabs. Scrolls horizontally when the tabs do not fit. */
export const TabList = forwardRef<HTMLDivElement, TabListProps>(function TabList(
  { fitted = false, className, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      role="tablist"
      className={cx('nusa-tabs__list', fitted && 'nusa-tabs__list--fitted', className)}
      {...rest}
    />
  );
});

/** Arrow keys move between tabs (mirrored in right-to-left), Home and End jump to the ends. */
function moveBetweenTabs(event: KeyboardEvent<HTMLButtonElement>) {
  const list = event.currentTarget.closest('[role="tablist"]');
  if (!list) return;
  const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)'));
  const current = tabs.indexOf(event.currentTarget);
  if (current === -1) return;

  const rtl = getComputedStyle(list).direction === 'rtl';
  const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[event.key];
  let next: number | undefined;
  if (step !== undefined) next = (current + step + tabs.length) % tabs.length;
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = tabs.length - 1;
  if (next === undefined) return;

  event.preventDefault();
  const tab = tabs[next];
  tab?.focus();
  tab?.click(); // selection follows focus
  tab?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
}

export interface TabProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value'> {
  /** Identifies the tab and its matching `TabPanel`. */
  value: string;
  /** Icon or badge before the label. */
  iconBefore?: ReactNode;
}

/** A single tab. */
export const Tab = forwardRef<HTMLButtonElement, TabProps>(function Tab(
  { value, iconBefore, className, children, onClick, onKeyDown, ...rest },
  ref,
) {
  const tabs = useTabs('Tab');
  const selected = tabs.value === value;
  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      id={tabs.tabId(value)}
      aria-selected={selected}
      aria-controls={tabs.panelId(value)}
      // Roving tabindex: Tab moves into the list once, arrow keys move between tabs.
      tabIndex={selected ? 0 : -1}
      className={cx('nusa-tabs__tab', className)}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!event.defaultPrevented) moveBetweenTabs(event);
      }}
      onClick={(event) => {
        onClick?.(event);
        tabs.select(value);
      }}
      {...rest}
    >
      {iconBefore}
      {children}
    </button>
  );
});

export interface TabPanelProps extends HTMLAttributes<HTMLDivElement> {
  /** The `value` of the `Tab` that shows this panel. */
  value: string;
}

/** The content shown for the selected tab. */
export const TabPanel = forwardRef<HTMLDivElement, TabPanelProps>(function TabPanel(
  { value, className, ...rest },
  ref,
) {
  const tabs = useTabs('TabPanel');
  return (
    <div
      ref={ref}
      role="tabpanel"
      id={tabs.panelId(value)}
      aria-labelledby={tabs.tabId(value)}
      hidden={tabs.value !== value}
      tabIndex={0}
      className={cx('nusa-tabs__panel', className)}
      {...rest}
    />
  );
});
