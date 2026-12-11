import { addons } from 'storybook/preview-api';

/**
 * A tiny store for the toolbar state (brand / theme / density).
 *
 * Decorators only run when a story renders, but pure MDX pages (Welcome, Foundations) need the
 * theme too. So we listen to Storybook's channel directly, mirror the globals onto <html> — the
 * same data attributes any Nusa app sets — and let React subscribe for the docs chrome.
 */
export interface NusaGlobals {
  brand: string;
  theme: 'light' | 'dark';
  density: 'default' | 'compact';
}

export const initialGlobals: NusaGlobals = { brand: 'nusa', theme: 'light', density: 'default' };

let current: NusaGlobals = { ...initialGlobals };
const listeners = new Set<() => void>();

function apply(globals: Partial<NusaGlobals> | undefined) {
  const next = { ...current };
  if (globals?.brand) next.brand = globals.brand;
  if (globals?.theme) next.theme = globals.theme;
  if (globals?.density) next.density = globals.density;
  const changed =
    next.brand !== current.brand ||
    next.theme !== current.theme ||
    next.density !== current.density;
  current = next;

  const root = document.documentElement;
  root.dataset.brand = current.brand;
  root.dataset.theme = current.theme;
  root.dataset.density = current.density;
  if (changed) listeners.forEach((listener) => listener());
}

export const getGlobals = (): NusaGlobals => current;
export const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};
export const syncGlobals = apply;

apply(initialGlobals);
const channel = addons.getChannel();
channel.on('setGlobals', ({ globals }: { globals: Partial<NusaGlobals> }) => apply(globals));
channel.on('globalsUpdated', ({ globals }: { globals: Partial<NusaGlobals> }) => apply(globals));
