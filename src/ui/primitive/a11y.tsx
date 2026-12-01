// PR-12 — Direction Context (`ltr`/`rtl`), Screen-Reader Live Announcements, VisuallyHidden & Motion/Contrast Queries
import { createContext, provide, useContext, type View } from '@fierst/blokd';
import { Slot, mergeProps } from './slot';

export type Direction = 'ltr' | 'rtl';

const DirectionContext = createContext<Direction | undefined>(undefined);

export interface DirectionProviderProps {
  dir: Direction;
  children?: View;
}

/**
 * Provides reading direction (`'ltr' | 'rtl'`) down the Blokd component tree (`PR-12`).
 */
export function DirectionProvider(props: DirectionProviderProps): View {
  provide(DirectionContext, props.dir);
  return props.children ?? null;
}

/**
 * Resolves reading direction from an explicit prop, nearest `<DirectionProvider>`, or `<html dir>` attribute.
 */
export function useDirection(explicitDir?: Direction): Direction {
  if (explicitDir === 'ltr' || explicitDir === 'rtl') return explicitDir;
  const inherited = useContext(DirectionContext);
  if (inherited === 'ltr' || inherited === 'rtl') return inherited;
  if (typeof document !== 'undefined') {
    const htmlDir = document.documentElement?.getAttribute('dir');
    if (htmlDir === 'rtl') return 'rtl';
  }
  return 'ltr';
}

export const VISUALLY_HIDDEN_STYLE = {
  position: 'absolute',
  border: '0',
  width: '1px',
  height: '1px',
  padding: '0',
  margin: '-1px',
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
  wordWrap: 'normal',
} as const;

export interface VisuallyHiddenProps {
  asChild?: boolean;
  children?: View;
  class?: string;
  className?: string;
  [attribute: string]: unknown;
}

/**
 * Hides content visually while keeping it exposed to screen readers (`PR-12`).
 */
export function VisuallyHidden(props: VisuallyHiddenProps): View {
  const { asChild, children, ...rest } = props;
  const merged = mergeProps({ style: VISUALLY_HIDDEN_STYLE }, rest);
  if (asChild) {
    return <Slot {...merged}>{children}</Slot>;
  }
  return <span {...merged}>{children}</span>;
}

export type LivePoliteness = 'polite' | 'assertive';

interface LiveRegionPair {
  host: HTMLDivElement;
  slots: [HTMLDivElement, HTMLDivElement];
  toggle: 0 | 1;
}

interface DocumentLiveState {
  polite: LiveRegionPair;
  assertive: LiveRegionPair;
}

const liveDocStates = new WeakMap<Document, DocumentLiveState>();

function applySrOnlyStyle(el: HTMLElement): void {
  el.style.position = 'absolute';
  el.style.width = '1px';
  el.style.height = '1px';
  el.style.padding = '0';
  el.style.margin = '-1px';
  el.style.overflow = 'hidden';
  el.style.clipPath = 'inset(50%)';
  el.style.whiteSpace = 'nowrap';
  el.style.border = '0';
}

function createRegionPair(doc: Document, politeness: LivePoliteness): LiveRegionPair {
  const host = doc.createElement('div');
  host.setAttribute('data-blokd-live-region', politeness);
  applySrOnlyStyle(host);

  const makeSlot = (): HTMLDivElement => {
    const slot = doc.createElement('div');
    slot.setAttribute('aria-live', politeness);
    slot.setAttribute('aria-atomic', 'true');
    if (politeness === 'assertive') {
      slot.setAttribute('role', 'alert');
    } else {
      slot.setAttribute('role', 'status');
    }
    host.appendChild(slot);
    return slot;
  };

  const slots: [HTMLDivElement, HTMLDivElement] = [makeSlot(), makeSlot()];
  doc.body.appendChild(host);
  return { host, slots, toggle: 0 };
}

function getLiveState(doc: Document): DocumentLiveState {
  let state = liveDocStates.get(doc);
  if (!state || !state.polite.host.isConnected || !state.assertive.host.isConnected) {
    state?.polite.host.remove();
    state?.assertive.host.remove();
    state = {
      polite: createRegionPair(doc, 'polite'),
      assertive: createRegionPair(doc, 'assertive'),
    };
    liveDocStates.set(doc, state);
  }
  return state;
}

/**
 * Announces `message` to assistive technologies via twin `aria-live` regions (`PR-12`).
 * Alternating twin regions ensures repeated identical messages are spoken reliably, and
 * `data-blokd-live-region` exempts announcements from modal `inert` background isolation.
 */
export function announce(
  message: string,
  politeness: LivePoliteness = 'polite',
  doc: Document | undefined = globalThis.document,
): void {
  if (!doc || !doc.body || !message.trim()) return;
  const state = getLiveState(doc);
  const pair = politeness === 'assertive' ? state.assertive : state.polite;
  const activeIdx = pair.toggle;
  const otherIdx: 0 | 1 = activeIdx === 0 ? 1 : 0;
  pair.toggle = otherIdx;
  pair.slots[otherIdx].textContent = '';
  pair.slots[activeIdx].textContent = message;
}

/**
 * Removes managed `aria-live` host elements from `doc.body` (useful in test teardown).
 */
export function clearLiveRegions(doc: Document | undefined = globalThis.document): void {
  if (!doc) return;
  const state = liveDocStates.get(doc);
  if (!state) return;
  state.polite.host.remove();
  state.assertive.host.remove();
  liveDocStates.delete(doc);
}

export function prefersReducedMotion(win: Window | undefined = globalThis.window): boolean {
  if (!win || typeof win.matchMedia !== 'function') return false;
  return win.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function prefersForcedColors(win: Window | undefined = globalThis.window): boolean {
  if (!win || typeof win.matchMedia !== 'function') return false;
  return win.matchMedia('(forced-colors: active)').matches;
}

export function observeMediaQuery(
  query: string,
  onChange: (matches: boolean) => void,
  win: Window | undefined = globalThis.window,
): () => void {
  if (!win || typeof win.matchMedia !== 'function') return () => {};
  const mql = win.matchMedia(query);
  const listener = (e: MediaQueryListEvent) => onChange(e.matches);
  mql.addEventListener('change', listener);
  return () => {
    mql.removeEventListener('change', listener);
  };
}
