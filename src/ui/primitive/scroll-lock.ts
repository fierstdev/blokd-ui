// PR-08 — Reference-Counted Body Scroll Lock & Sibling Inert/ARIA Isolation

interface ScrollLockState {
  count: number;
  originalOverflow: string;
  originalPaddingRight: string;
  originalOverscroll: string;
  detachTouchGuard: (() => void) | null;
}

const scrollStates = new WeakMap<Document, ScrollLockState>();

function canElementScroll(el: HTMLElement, deltaY: number): boolean {
  const win = el.ownerDocument.defaultView;
  if (!win || typeof win.getComputedStyle !== 'function') return false;
  const style = win.getComputedStyle(el);
  const overflowY = style.overflowY;
  const isScrollable = overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay';
  if (!isScrollable || el.scrollHeight <= el.clientHeight) return false;
  if (deltaY < 0) return el.scrollTop > 0;
  if (deltaY > 0) return el.scrollTop + el.clientHeight < el.scrollHeight;
  return true;
}

/**
 * Reference-counted `document.body` scroll lock (`PR-08`).
 * Preserves existing inline `overflow` / `paddingRight`, compensates for classic scrollbar width,
 * blocks background iOS touch rubber-banding while allowing inner scrollable areas, and restores
 * styles only when the final nested modal releases its lock.
 */
export function lockBodyScroll(doc: Document | undefined = globalThis.document): () => void {
  if (!doc || !doc.body) return () => {};

  let state = scrollStates.get(doc);
  if (!state) {
    state = {
      count: 0,
      originalOverflow: '',
      originalPaddingRight: '',
      originalOverscroll: '',
      detachTouchGuard: null,
    };
    scrollStates.set(doc, state);
  }

  if (state.count === 0) {
    const body = doc.body;
    const docEl = doc.documentElement;
    const win = doc.defaultView;

    state.originalOverflow = body.style.overflow;
    state.originalPaddingRight = body.style.paddingRight;
    state.originalOverscroll = docEl.style.overscrollBehavior;

    const scrollbarWidth = win ? Math.max(0, win.innerWidth - docEl.clientWidth) : 0;
    if (scrollbarWidth > 0 && win) {
      const computedPad = Number.parseFloat(win.getComputedStyle(body).paddingRight) || 0;
      body.style.paddingRight = `${computedPad + scrollbarWidth}px`;
    }
    body.style.overflow = 'hidden';
    docEl.style.overscrollBehavior = 'contain';
    body.setAttribute('data-blokd-scroll-locked', '');

    let lastTouchY = 0;
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) lastTouchY = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      const deltaY = lastTouchY - e.touches[0].clientY;
      lastTouchY = e.touches[0].clientY;
      let cur = e.target as HTMLElement | null;
      while (cur && cur !== body && cur !== docEl) {
        if (canElementScroll(cur, deltaY)) return;
        cur = cur.parentElement;
      }
      if (e.cancelable) e.preventDefault();
    };

    doc.addEventListener('touchstart', onTouchStart, { passive: true });
    doc.addEventListener('touchmove', onTouchMove, { passive: false });
    state.detachTouchGuard = () => {
      doc.removeEventListener('touchstart', onTouchStart);
      doc.removeEventListener('touchmove', onTouchMove);
    };
  }

  state.count += 1;

  let released = false;
  return () => {
    if (released || !state) return;
    released = true;
    state.count = Math.max(0, state.count - 1);
    if (state.count === 0) {
      state.detachTouchGuard?.();
      state.detachTouchGuard = null;
      doc.body.style.overflow = state.originalOverflow;
      doc.body.style.paddingRight = state.originalPaddingRight;
      doc.documentElement.style.overscrollBehavior = state.originalOverscroll;
      doc.body.removeAttribute('data-blokd-scroll-locked');
    }
  };
}

export function getScrollLockCount(doc: Document | undefined = globalThis.document): number {
  if (!doc) return 0;
  return scrollStates.get(doc)?.count ?? 0;
}

interface InertRecord {
  count: number;
  originalInert: boolean;
  originalAriaHidden: string | null;
}

const inertRecords = new WeakMap<Element, InertRecord>();

function markElementInert(el: HTMLElement): void {
  let rec = inertRecords.get(el);
  if (!rec) {
    rec = {
      count: 0,
      originalInert: Boolean((el as HTMLElement & { inert?: boolean }).inert),
      originalAriaHidden: el.getAttribute('aria-hidden'),
    };
    inertRecords.set(el, rec);
  }
  if (rec.count === 0) {
    (el as HTMLElement & { inert?: boolean }).inert = true;
    el.setAttribute('aria-hidden', 'true');
    el.setAttribute('data-blokd-inert', '');
  }
  rec.count += 1;
}

function unmarkElementInert(el: HTMLElement): void {
  const rec = inertRecords.get(el);
  if (!rec) return;
  rec.count = Math.max(0, rec.count - 1);
  if (rec.count === 0) {
    (el as HTMLElement & { inert?: boolean }).inert = rec.originalInert;
    if (rec.originalAriaHidden === null) {
      el.removeAttribute('aria-hidden');
    } else {
      el.setAttribute('aria-hidden', rec.originalAriaHidden);
    }
    el.removeAttribute('data-blokd-inert');
    inertRecords.delete(el);
  }
}

/**
 * Reference-counted background isolation for modal dialogs (`PR-08`).
 * Marks sibling branches outside `keepElements` as `inert` + `aria-hidden="true"` (skipping
 * `script`, `style`, and `[data-blokd-live-region]` nodes so screen-reader announcements still fire),
 * restoring exact prior attributes when the last modal unmounts.
 */
export function isolateModalOthers(
  keepElements: readonly (Element | null | undefined)[],
  doc: Document | undefined = globalThis.document,
): () => void {
  if (!doc || !doc.body) return () => {};
  const validTargets = keepElements.filter((el): el is Element => Boolean(el && el.isConnected));
  if (validTargets.length === 0) return () => {};

  const affected: HTMLElement[] = [];
  const keepSet = new Set<Element>(validTargets);

  const isolateBranch = (parent: Element) => {
    const children = parent.children;
    for (let i = 0; i < children.length; i++) {
      const child = children[i];
      if (!(child instanceof HTMLElement)) continue;
      const tag = child.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'LINK' || tag === 'TEMPLATE') continue;
      if (child.hasAttribute('data-blokd-live-region')) continue;
      if (keepSet.has(child)) continue;

      let containsTarget = false;
      for (const target of validTargets) {
        if (child.contains(target)) {
          containsTarget = true;
          break;
        }
      }

      if (containsTarget) {
        isolateBranch(child);
      } else {
        markElementInert(child);
        affected.push(child);
      }
    }
  };

  isolateBranch(doc.body);

  let released = false;
  return () => {
    if (released) return;
    released = true;
    for (const el of affected) {
      unmarkElementInert(el);
    }
    affected.length = 0;
  };
}

export function getInertCount(el: Element): number {
  return inertRecords.get(el)?.count ?? 0;
}
