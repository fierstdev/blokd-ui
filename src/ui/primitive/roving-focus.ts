// PR-09 — Roving Tabindex Navigation (DOM Order, Disabled Skip, Orientation, RTL, Typeahead & Mutation Recovery)
import { getDeepActiveElement } from './focus-scope';

export type RovingOrientation = 'horizontal' | 'vertical' | 'both';

export interface RovingFocusOptions {
  /** Selector for candidate items inside `container` (default `'[data-roving-item]'`) */
  itemSelector?: string;
  /** Arrow navigation axis (default `'horizontal'`) */
  orientation?: RovingOrientation;
  /** Explicit reading direction or reactive getter (auto-detected from `dir` attribute when omitted) */
  dir?: 'ltr' | 'rtl' | (() => 'ltr' | 'rtl');
  /** Wrap around from last -> first and first -> last (default `true`) */
  loop?: boolean;
  /** Enable character typeahead focus jumping (default `true`) */
  typeahead?: boolean;
  /** Optional initial active element or selector/predicate */
  getInitialStop?: (items: HTMLElement[]) => HTMLElement | null | undefined;
  /** Invoked whenever the active tabbable stop changes */
  onTabStopChange?: (element: HTMLElement) => void;
}

function isItemDisabled(el: HTMLElement): boolean {
  if ((el as HTMLButtonElement).disabled) return true;
  if (el.getAttribute('aria-disabled') === 'true') return true;
  if (el.hasAttribute('data-disabled') && el.getAttribute('data-disabled') !== 'false') return true;
  if (el.hidden || el.closest('[hidden], [inert]')) return true;
  return false;
}

function resolveDirection(
  container: HTMLElement,
  dirOption: RovingFocusOptions['dir'],
): 'ltr' | 'rtl' {
  const explicit = typeof dirOption === 'function' ? dirOption() : dirOption;
  if (explicit === 'rtl' || explicit === 'ltr') return explicit;
  const closestDir =
    container.closest('[dir]')?.getAttribute('dir') ??
    container.ownerDocument.documentElement.getAttribute('dir');
  return closestDir === 'rtl' ? 'rtl' : 'ltr';
}

/**
 * Manages single-tab-stop roving `tabindex` (`PR-09`) across dynamic collections (`Tabs`, `Toolbar`,
 * `ToggleGroup`, `RadioGroup`, `Menubar`), automatically recovering when the active item is disabled or removed.
 */
export function rovingFocus(
  getContainer: () => HTMLElement | null,
  options: RovingFocusOptions = {},
): () => void {
  if (typeof document === 'undefined') return () => {};
  const container = getContainer();
  if (!container) return () => {};

  const selector = options.itemSelector ?? '[data-roving-item]';
  const orientation = options.orientation ?? 'horizontal';
  const loop = options.loop ?? true;
  const enableTypeahead = options.typeahead ?? true;

  let activeStop: HTMLElement | null = null;
  let searchBuffer = '';
  let searchTimer: ReturnType<typeof setTimeout> | null = null;

  const getAllItems = (): HTMLElement[] =>
    Array.from(container.querySelectorAll<HTMLElement>(selector));

  const getEnabledItems = (): HTMLElement[] => getAllItems().filter((el) => !isItemDisabled(el));

  const syncTabIndices = (focusRecoveredStop = false) => {
    const all = getAllItems();
    const enabled = all.filter((el) => !isItemDisabled(el));

    if (enabled.length === 0) {
      for (const item of all) item.tabIndex = -1;
      activeStop = null;
      return;
    }

    if (!activeStop || !enabled.includes(activeStop)) {
      const candidate =
        options.getInitialStop?.(enabled) ??
        enabled.find(
          (el) =>
            el.getAttribute('aria-selected') === 'true' ||
            el.getAttribute('aria-checked') === 'true' ||
            el.getAttribute('data-state') === 'active' ||
            el.getAttribute('data-state') === 'on',
        ) ??
        enabled[0];
      const nextStop = candidate && enabled.includes(candidate) ? candidate : enabled[0];
      const prevWasFocused =
        activeStop !== null &&
        (getDeepActiveElement(container.ownerDocument) === activeStop ||
          container.contains(getDeepActiveElement(container.ownerDocument)));
      activeStop = nextStop;
      options.onTabStopChange?.(nextStop);
      if (focusRecoveredStop && prevWasFocused) {
        nextStop.focus({ preventScroll: true });
      }
    }

    for (const item of all) {
      item.tabIndex = item === activeStop ? 0 : -1;
    }
  };

  const moveFocusTo = (target: HTMLElement | undefined) => {
    if (!target || isItemDisabled(target)) return;
    activeStop = target;
    syncTabIndices(false);
    target.focus();
    options.onTabStopChange?.(target);
  };

  const onFocusIn = (event: FocusEvent) => {
    const target = (event.target as Element | null)?.closest<HTMLElement>(selector);
    if (!target || !container.contains(target) || isItemDisabled(target)) return;
    if (activeStop !== target) {
      activeStop = target;
      syncTabIndices(false);
      options.onTabStopChange?.(target);
    }
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    const currentItem = (event.target as Element | null)?.closest<HTMLElement>(selector);
    if (!currentItem || !container.contains(currentItem)) return;

    const enabled = getEnabledItems();
    if (enabled.length === 0) return;

    const currentIdx = enabled.indexOf(currentItem);
    const dir = resolveDirection(container, options.dir);
    const allowH = orientation === 'horizontal' || orientation === 'both';
    const allowV = orientation === 'vertical' || orientation === 'both';

    let delta = 0;
    if (allowH && event.key === 'ArrowRight') delta = dir === 'rtl' ? -1 : 1;
    else if (allowH && event.key === 'ArrowLeft') delta = dir === 'rtl' ? 1 : -1;
    else if (allowV && event.key === 'ArrowDown') delta = 1;
    else if (allowV && event.key === 'ArrowUp') delta = -1;

    if (delta !== 0) {
      event.preventDefault();
      if (currentIdx === -1) {
        moveFocusTo(enabled[0]);
        return;
      }
      let nextIdx = currentIdx + delta;
      if (nextIdx < 0) nextIdx = loop ? enabled.length - 1 : 0;
      else if (nextIdx >= enabled.length) nextIdx = loop ? 0 : enabled.length - 1;
      moveFocusTo(enabled[nextIdx]);
      return;
    }

    if (event.key === 'Home' || event.key === 'PageUp') {
      event.preventDefault();
      moveFocusTo(enabled[0]);
      return;
    }

    if (event.key === 'End' || event.key === 'PageDown') {
      event.preventDefault();
      moveFocusTo(enabled[enabled.length - 1]);
      return;
    }

    if (
      enableTypeahead &&
      event.key.length === 1 &&
      event.key !== ' ' &&
      !(currentItem instanceof HTMLInputElement || currentItem instanceof HTMLTextAreaElement)
    ) {
      searchBuffer += event.key.toLowerCase();
      if (searchTimer !== null) clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        searchBuffer = '';
        searchTimer = null;
      }, 500);

      const ordered =
        currentIdx >= 0
          ? [...enabled.slice(currentIdx + 1), ...enabled.slice(0, currentIdx + 1)]
          : enabled;
      const query =
        searchBuffer.length > 1 && new Set(searchBuffer).size === 1
          ? searchBuffer[0]
          : searchBuffer;
      const match = ordered.find((el) => {
        const label = (el.getAttribute('data-roving-text') ?? el.textContent ?? '')
          .trim()
          .toLowerCase();
        return label.startsWith(query);
      });
      if (match) {
        event.preventDefault();
        moveFocusTo(match);
      }
    }
  };

  syncTabIndices(false);
  container.addEventListener('focusin', onFocusIn);
  container.addEventListener('keydown', onKeyDown);

  const observer = new MutationObserver(() => {
    const activeWasFocused =
      activeStop !== null && getDeepActiveElement(container.ownerDocument) === activeStop;
    syncTabIndices(true);
    if (
      activeWasFocused &&
      activeStop &&
      getDeepActiveElement(container.ownerDocument) !== activeStop
    ) {
      activeStop.focus({ preventScroll: true });
    }
  });
  observer.observe(container, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['disabled', 'aria-disabled', 'data-disabled', 'hidden'],
  });

  return () => {
    if (searchTimer !== null) clearTimeout(searchTimer);
    observer.disconnect();
    container.removeEventListener('focusin', onFocusIn);
    container.removeEventListener('keydown', onKeyDown);
  };
}
