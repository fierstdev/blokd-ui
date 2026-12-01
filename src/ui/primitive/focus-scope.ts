// PR-07 — Modal & Non-Modal Focus Scope (Shadow-DOM Aware Tabbing, Pause/Resume Stack & Safe Focus Restore)

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'iframe',
  'summary',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable="true"]',
  '[contenteditable=""]',
].join(',');

/**
 * Resolves the deepest focused element across open Shadow DOM boundaries.
 */
export function getDeepActiveElement(
  root: Document | ShadowRoot = typeof document !== 'undefined' ? document : (null as never),
): HTMLElement | null {
  if (!root) return null;
  let active = root.activeElement as HTMLElement | null;
  while (active?.shadowRoot?.activeElement) {
    active = active.shadowRoot.activeElement as HTMLElement | null;
  }
  return active;
}

function isElementVisibleAndInteractive(el: HTMLElement): boolean {
  if (!el.isConnected) return false;
  if (el.hidden || (el as HTMLElement & { inert?: boolean }).inert) return false;
  if (el.getAttribute('aria-disabled') === 'true') return false;
  if (el.closest('[hidden], [inert]')) return false;

  const win = el.ownerDocument.defaultView;
  if (!win || typeof win.getComputedStyle !== 'function') return true;

  let cur: Element | null = el;
  while (cur) {
    const style = win.getComputedStyle(cur);
    if (style.display === 'none' || style.visibility === 'hidden') {
      return false;
    }
    if (cur.parentElement) {
      cur = cur.parentElement;
    } else {
      const rootNode = cur.getRootNode();
      cur = rootNode instanceof ShadowRoot ? rootNode.host : null;
    }
  }
  return true;
}

/**
 * Collects all visible, keyboard-tabbable elements within `container` (traversing open ShadowRoots).
 * Works reliably inside `position: fixed` modals where `offsetParent` is `null`.
 */
export function getTabbableElements(container: ParentNode | null): HTMLElement[] {
  if (!container) return [];
  const results: HTMLElement[] = [];

  const walk = (node: ParentNode) => {
    const children = node.children;
    for (let i = 0; i < children.length; i++) {
      const child = children[i] as HTMLElement;
      if (child.hidden || (child as HTMLElement & { inert?: boolean }).inert) continue;
      if (
        child.matches(FOCUSABLE_SELECTOR) &&
        child.tabIndex >= 0 &&
        isElementVisibleAndInteractive(child)
      ) {
        results.push(child);
      }
      if (child.shadowRoot) {
        walk(child.shadowRoot);
      }
      walk(child);
    }
  };

  walk(container);
  return results;
}

export function isFocusInside(container: HTMLElement, active: HTMLElement | null): boolean {
  if (!active) return false;
  let cur: Node | null = active;
  while (cur) {
    if (cur === container) return true;
    if (cur.parentNode) {
      cur = cur.parentNode;
    } else if (cur instanceof ShadowRoot) {
      cur = cur.host;
    } else {
      cur = null;
    }
  }
  return false;
}

export interface FocusScopeOptions {
  /** Trap Tab/Shift+Tab and outside focus inside `container` (default `true` for modal, `false` for non-modal) */
  trapped?: boolean;
  /** Wrap Tab from last -> first and Shift+Tab from first -> last (default `true`) */
  loop?: boolean;
  /** Automatically focus initial element on mount (default `true`) */
  autoFocus?: boolean | (() => HTMLElement | null);
  /** Automatically restore focus to trigger / previous active element on unmount (default `true`) */
  restoreFocus?: boolean | (() => HTMLElement | null);
  /** Cancelable mount autofocus hook (`event.preventDefault()` overrides default initial focus) */
  onMountAutoFocus?: (event: CustomEvent) => void;
  /** Cancelable unmount restore-focus hook (`event.preventDefault()` overrides default focus restoration) */
  onUnmountAutoFocus?: (event: CustomEvent) => void;
}

interface FocusScopeEntry {
  getContainer: () => HTMLElement | null;
  options: FocusScopeOptions;
  paused: boolean;
  lastFocusedInside: HTMLElement | null;
}

interface DocumentFocusState {
  stack: FocusScopeEntry[];
  detachListeners: (() => void) | null;
}

const focusDocStates = new WeakMap<Document, DocumentFocusState>();

function getFocusDocState(doc: Document): DocumentFocusState {
  let state = focusDocStates.get(doc);
  if (!state) {
    state = { stack: [], detachListeners: null };
    focusDocStates.set(doc, state);
  }
  return state;
}

function getActiveTrappedScope(stack: readonly FocusScopeEntry[]): FocusScopeEntry | null {
  for (let i = stack.length - 1; i >= 0; i--) {
    const entry = stack[i];
    if (!entry.paused && (entry.options.trapped ?? true)) {
      return entry;
    }
  }
  return null;
}

function focusSafely(el: HTMLElement | null | undefined): boolean {
  if (!el || !el.isConnected) return false;
  if ((el as HTMLButtonElement).disabled || el.hidden) return false;
  try {
    el.focus({ preventScroll: true });
  } catch {
    return false;
  }
  return getDeepActiveElement(el.ownerDocument) === el;
}

function syncFocusDocumentListeners(doc: Document, state: DocumentFocusState): void {
  if (state.stack.length > 0 && !state.detachListeners) {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Tab' || event.altKey || event.ctrlKey || event.metaKey) return;
      const activeScope = getActiveTrappedScope(state.stack);
      if (!activeScope) return;
      const container = activeScope.getContainer();
      if (!container || !container.isConnected) return;

      const loop = activeScope.options.loop ?? true;
      const tabbables = getTabbableElements(container);
      if (tabbables.length === 0) {
        event.preventDefault();
        if (container.tabIndex < 0 && !container.hasAttribute('tabindex')) {
          container.setAttribute('tabindex', '-1');
        }
        focusSafely(container);
        return;
      }

      const first = tabbables[0];
      const last = tabbables[tabbables.length - 1];
      const active = getDeepActiveElement(doc);

      if (event.shiftKey) {
        if (active === first || active === container || !isFocusInside(container, active)) {
          event.preventDefault();
          if (loop) {
            focusSafely(last);
            activeScope.lastFocusedInside = last;
          } else {
            focusSafely(first);
          }
        }
      } else if (active === last || !isFocusInside(container, active)) {
        event.preventDefault();
        if (loop) {
          focusSafely(first);
          activeScope.lastFocusedInside = first;
        } else {
          focusSafely(last);
        }
      }
    };

    const onFocusIn = (event: FocusEvent) => {
      const activeScope = getActiveTrappedScope(state.stack);
      if (!activeScope) return;
      const container = activeScope.getContainer();
      if (!container || !container.isConnected) return;

      const target = getDeepActiveElement(doc) ?? (event.target as HTMLElement | null);
      if (isFocusInside(container, target)) {
        activeScope.lastFocusedInside = target;
        return;
      }

      // Allow focus inside a higher-ranked non-modal scope (e.g. a Popover opened inside a Dialog)
      const activeIdx = state.stack.indexOf(activeScope);
      for (let i = activeIdx + 1; i < state.stack.length; i++) {
        const higherContainer = state.stack[i].getContainer();
        if (higherContainer && isFocusInside(higherContainer, target)) {
          return;
        }
      }

      const fallback =
        (activeScope.lastFocusedInside &&
        isFocusInside(container, activeScope.lastFocusedInside) &&
        isElementVisibleAndInteractive(activeScope.lastFocusedInside)
          ? activeScope.lastFocusedInside
          : null) ??
        getTabbableElements(container)[0] ??
        container;
      focusSafely(fallback);
    };

    doc.addEventListener('keydown', onKeyDown, true);
    doc.addEventListener('focusin', onFocusIn, true);
    state.detachListeners = () => {
      doc.removeEventListener('keydown', onKeyDown, true);
      doc.removeEventListener('focusin', onFocusIn, true);
    };
  } else if (state.stack.length === 0 && state.detachListeners) {
    state.detachListeners();
    state.detachListeners = null;
  }
}

function resolveInitialPreviousFocus(doc: Document): HTMLElement | null {
  const active = getDeepActiveElement(doc);
  if (active && active !== doc.body && active !== doc.documentElement) {
    return active;
  }
  // WebKit / Safari blurs `<button>` to `document.body` on pointer click before `click` handlers mount a modal;
  // recover the clicked interactive trigger under pointer if present.
  try {
    const hovered = doc.querySelectorAll<HTMLElement>(
      'button:hover:not([disabled]), [role="button"]:hover, a[href]:hover, summary:hover',
    );
    if (hovered.length > 0) {
      return hovered[hovered.length - 1];
    }
  } catch {}
  return active;
}

/**
 * Activates a focus scope (`PR-07`) with modal trapping, pause/resume stacking for nested overlays,
 * cancelable mount/unmount events, and safe disconnected-trigger restoration.
 */
export function focusScope(
  getContainer: () => HTMLElement | null,
  options: FocusScopeOptions = {},
): () => void {
  if (typeof document === 'undefined') return () => {};
  const container = getContainer();
  const doc = container?.ownerDocument ?? document;
  const previouslyFocused = resolveInitialPreviousFocus(doc);

  const state = getFocusDocState(doc);
  for (const prev of state.stack) {
    prev.paused = true;
  }

  const entry: FocusScopeEntry = {
    getContainer,
    options,
    paused: false,
    lastFocusedInside: null,
  };
  state.stack.push(entry);
  syncFocusDocumentListeners(doc, state);

  // Initial focus
  if (container && container.isConnected) {
    const mountEvent = new CustomEvent('focusScope.autoFocusOnMount', { cancelable: true });
    options.onMountAutoFocus?.(mountEvent);
    if (!mountEvent.defaultPrevented && options.autoFocus !== false) {
      const explicitTarget =
        typeof options.autoFocus === 'function'
          ? options.autoFocus()
          : container.querySelector<HTMLElement>('[data-autofocus], [autofocus]');
      const currentActive = getDeepActiveElement(doc);
      if (!isFocusInside(container, currentActive)) {
        const firstTabbable = explicitTarget ?? getTabbableElements(container)[0];
        if (firstTabbable && focusSafely(firstTabbable)) {
          entry.lastFocusedInside = firstTabbable;
        } else {
          if (!container.hasAttribute('tabindex')) {
            container.setAttribute('tabindex', '-1');
            container.setAttribute('data-blokd-temp-tabindex', '');
          }
          focusSafely(container);
          entry.lastFocusedInside = container;
        }
      }
    }
  }

  let disposed = false;
  return () => {
    if (disposed) return;
    disposed = true;

    const currentContainer = getContainer();
    if (currentContainer?.hasAttribute('data-blokd-temp-tabindex')) {
      currentContainer.removeAttribute('data-blokd-temp-tabindex');
      currentContainer.removeAttribute('tabindex');
    }

    const idx = state.stack.indexOf(entry);
    if (idx !== -1) {
      state.stack.splice(idx, 1);
    }
    if (state.stack.length > 0) {
      state.stack[state.stack.length - 1].paused = false;
    }
    syncFocusDocumentListeners(doc, state);

    const unmountEvent = new CustomEvent('focusScope.autoFocusOnUnmount', { cancelable: true });
    options.onUnmountAutoFocus?.(unmountEvent);
    if (!unmountEvent.defaultPrevented && options.restoreFocus !== false) {
      const preferredTarget =
        typeof options.restoreFocus === 'function' ? options.restoreFocus() : previouslyFocused;
      const tryRestore = (): boolean => {
        if (focusSafely(preferredTarget)) return true;
        if (previouslyFocused && preferredTarget !== previouslyFocused) {
          return focusSafely(previouslyFocused);
        }
        return false;
      };
      if (
        !tryRestore() &&
        (preferredTarget?.closest('[data-blokd-inert], [inert]') ||
          previouslyFocused?.closest('[data-blokd-inert], [inert]'))
      ) {
        // Sibling `isolateModalOthers` cleanup may run later in the same synchronous unmount batch
        queueMicrotask(() => {
          tryRestore();
        });
      }
    }
  };
}

/**
 * Diagnostic helper returning the number of active focus scopes on `doc` (0 when idle).
 */
export function getActiveFocusScopeCount(doc: Document | undefined = globalThis.document): number {
  if (!doc) return 0;
  return focusDocStates.get(doc)?.stack.length ?? 0;
}
