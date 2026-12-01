// PR-10 — Viewport- & Zoom-Aware Floating Positioning with Flip, Shift, Arrow & Deterministic Observer Cleanup

export type PhysicalSide = 'top' | 'right' | 'bottom' | 'left';
export type LogicalSide = PhysicalSide | 'inline-start' | 'inline-end';
export type FloatingAlign = 'start' | 'center' | 'end';

export interface VirtualAnchor {
  getBoundingClientRect(): DOMRect;
  ownerDocument?: Document | null;
  isConnected?: boolean;
}

export type AnchorTarget = Element | VirtualAnchor;

export interface FloatingPositionOptions {
  side?: LogicalSide;
  align?: FloatingAlign;
  sideOffset?: number;
  alignOffset?: number;
  collisionPadding?: number;
  flip?: boolean;
  shift?: boolean;
  matchTriggerWidth?: boolean;
  constrainHeight?: boolean;
  dir?: 'ltr' | 'rtl';
  strategy?: 'fixed' | 'absolute';
  arrowEl?: HTMLElement | null;
  arrowPadding?: number;
}

export interface ComputedFloatingCoords {
  x: number;
  y: number;
  side: PhysicalSide;
  align: FloatingAlign;
  availableWidth: number;
  availableHeight: number;
  anchorWidth: number;
  anchorHeight: number;
  arrowX?: number;
  arrowY?: number;
}

function resolvePhysicalSide(side: LogicalSide, dir: 'ltr' | 'rtl'): PhysicalSide {
  if (side === 'inline-start') return dir === 'rtl' ? 'right' : 'left';
  if (side === 'inline-end') return dir === 'rtl' ? 'left' : 'right';
  return side;
}

function oppositeSide(side: PhysicalSide): PhysicalSide {
  switch (side) {
    case 'top':
      return 'bottom';
    case 'bottom':
      return 'top';
    case 'left':
      return 'right';
    case 'right':
      return 'left';
  }
}

function getViewportRect(doc: Document): {
  left: number;
  top: number;
  width: number;
  height: number;
} {
  const win = doc.defaultView;
  const vv = win?.visualViewport;
  if (vv) {
    return {
      left: vv.offsetLeft,
      top: vv.offsetTop,
      width: vv.width,
      height: vv.height,
    };
  }
  const docEl = doc.documentElement;
  return {
    left: 0,
    top: 0,
    width: docEl?.clientWidth || win?.innerWidth || 1024,
    height: docEl?.clientHeight || win?.innerHeight || 768,
  };
}

/**
 * Pure geometry solver (`PR-10`) computing viewport-clamped floating coordinates,
 * flip/shift adjustments, available dimensions, and optional arrow offsets.
 */
export function computeFloatingPosition(
  anchorRect: DOMRectReadOnly,
  floatingSize: { width: number; height: number },
  viewport: { left: number; top: number; width: number; height: number },
  options: FloatingPositionOptions = {},
): ComputedFloatingCoords {
  const dir = options.dir ?? 'ltr';
  const preferredSide = resolvePhysicalSide(options.side ?? 'bottom', dir);
  const align = options.align ?? 'start';
  const sideOffset = options.sideOffset ?? 4;
  const alignOffset = options.alignOffset ?? 0;
  const pad = options.collisionPadding ?? 8;
  const allowFlip = options.flip ?? true;
  const allowShift = options.shift ?? true;

  const minX = viewport.left + pad;
  const maxX = viewport.left + viewport.width - pad;
  const minY = viewport.top + pad;
  const maxY = viewport.top + viewport.height - pad;

  const space: Record<PhysicalSide, number> = {
    top: anchorRect.top - minY - sideOffset,
    bottom: maxY - anchorRect.bottom - sideOffset,
    left: anchorRect.left - minX - sideOffset,
    right: maxX - anchorRect.right - sideOffset,
  };

  let side: PhysicalSide = preferredSide;
  const needed =
    preferredSide === 'top' || preferredSide === 'bottom'
      ? floatingSize.height
      : floatingSize.width;
  if (allowFlip && space[preferredSide] < needed) {
    const opp = oppositeSide(preferredSide);
    if (space[opp] > space[preferredSide]) {
      side = opp;
    }
  }

  // Flip horizontal alignment in RTL for top/bottom placements
  const effectiveAlign: FloatingAlign =
    (side === 'top' || side === 'bottom') && dir === 'rtl'
      ? align === 'start'
        ? 'end'
        : align === 'end'
          ? 'start'
          : 'center'
      : align;

  let x = 0;
  let y = 0;

  if (side === 'top' || side === 'bottom') {
    y =
      side === 'bottom'
        ? anchorRect.bottom + sideOffset
        : anchorRect.top - floatingSize.height - sideOffset;
    if (effectiveAlign === 'start') {
      x = anchorRect.left + alignOffset;
    } else if (effectiveAlign === 'end') {
      x = anchorRect.right - floatingSize.width - alignOffset;
    } else {
      x = anchorRect.left + (anchorRect.width - floatingSize.width) / 2 + alignOffset;
    }
  } else {
    x =
      side === 'right'
        ? anchorRect.right + sideOffset
        : anchorRect.left - floatingSize.width - sideOffset;
    if (effectiveAlign === 'start') {
      y = anchorRect.top + alignOffset;
    } else if (effectiveAlign === 'end') {
      y = anchorRect.bottom - floatingSize.height - alignOffset;
    } else {
      y = anchorRect.top + (anchorRect.height - floatingSize.height) / 2 + alignOffset;
    }
  }

  if (allowShift) {
    const maxShiftX = Math.max(minX, maxX - floatingSize.width);
    const maxShiftY = Math.max(minY, maxY - floatingSize.height);
    x = Math.min(Math.max(x, minX), maxShiftX);
    y = Math.min(Math.max(y, minY), maxShiftY);
  }

  const availableWidth = Math.max(
    0,
    side === 'left' || side === 'right' ? space[side] : maxX - minX,
  );
  const availableHeight = Math.max(
    0,
    side === 'top' || side === 'bottom' ? space[side] : maxY - minY,
  );

  let arrowX: number | undefined;
  let arrowY: number | undefined;
  if (options.arrowEl) {
    const arrowPad = options.arrowPadding ?? 8;
    const arrowRect = options.arrowEl.getBoundingClientRect();
    if (side === 'top' || side === 'bottom') {
      const center = anchorRect.left + anchorRect.width / 2 - x - arrowRect.width / 2;
      arrowX = Math.min(
        Math.max(center, arrowPad),
        Math.max(arrowPad, floatingSize.width - arrowRect.width - arrowPad),
      );
    } else {
      const center = anchorRect.top + anchorRect.height / 2 - y - arrowRect.height / 2;
      arrowY = Math.min(
        Math.max(center, arrowPad),
        Math.max(arrowPad, floatingSize.height - arrowRect.height - arrowPad),
      );
    }
  }

  return {
    x: Math.round(x * 100) / 100,
    y: Math.round(y * 100) / 100,
    side,
    align,
    availableWidth: Math.round(availableWidth),
    availableHeight: Math.round(availableHeight),
    anchorWidth: Math.round(anchorRect.width * 100) / 100,
    anchorHeight: Math.round(anchorRect.height * 100) / 100,
    arrowX,
    arrowY,
  };
}

/**
 * Computes and writes floating position styles + Radix/Blokd CSS custom properties onto `floatingEl`.
 */
export function applyFloatingPosition(
  anchor: AnchorTarget | null,
  floatingEl: HTMLElement | null,
  options: FloatingPositionOptions = {},
): ComputedFloatingCoords | null {
  if (!anchor || !floatingEl || !floatingEl.isConnected) return null;
  if ('isConnected' in anchor && anchor.isConnected === false) return null;

  const doc = floatingEl.ownerDocument;
  const strategy = options.strategy ?? 'fixed';
  const resolvedDir =
    options.dir ??
    ((floatingEl.closest('[dir]')?.getAttribute('dir') ??
      doc.documentElement.getAttribute('dir')) === 'rtl'
      ? 'rtl'
      : 'ltr');

  const anchorRect = anchor.getBoundingClientRect();
  if (options.matchTriggerWidth) {
    floatingEl.style.minWidth = `${anchorRect.width}px`;
  }

  const floatingRect = floatingEl.getBoundingClientRect();
  const viewport = getViewportRect(doc);
  const coords = computeFloatingPosition(
    anchorRect,
    { width: floatingRect.width, height: floatingRect.height },
    viewport,
    { ...options, dir: resolvedDir },
  );

  const win = doc.defaultView;
  const scrollX = strategy === 'absolute' ? (win?.scrollX ?? 0) : 0;
  const scrollY = strategy === 'absolute' ? (win?.scrollY ?? 0) : 0;

  floatingEl.style.position = strategy;
  floatingEl.style.left = `${coords.x + scrollX}px`;
  floatingEl.style.top = `${coords.y + scrollY}px`;
  if (options.constrainHeight && coords.availableHeight > 0) {
    floatingEl.style.maxHeight = `${coords.availableHeight}px`;
  }

  floatingEl.setAttribute('data-side', coords.side);
  floatingEl.setAttribute('data-align', coords.align);
  floatingEl.style.setProperty('--blokd-floating-anchor-width', `${coords.anchorWidth}px`);
  floatingEl.style.setProperty('--blokd-floating-anchor-height', `${coords.anchorHeight}px`);
  floatingEl.style.setProperty('--blokd-floating-available-width', `${coords.availableWidth}px`);
  floatingEl.style.setProperty('--blokd-floating-available-height', `${coords.availableHeight}px`);
  floatingEl.style.setProperty('--radix-popper-anchor-width', `${coords.anchorWidth}px`);
  floatingEl.style.setProperty('--radix-popper-anchor-height', `${coords.anchorHeight}px`);
  floatingEl.style.setProperty('--radix-popper-available-width', `${coords.availableWidth}px`);
  floatingEl.style.setProperty('--radix-popper-available-height', `${coords.availableHeight}px`);

  if (options.arrowEl) {
    options.arrowEl.style.position = 'absolute';
    options.arrowEl.style.left = coords.arrowX !== undefined ? `${coords.arrowX}px` : '';
    options.arrowEl.style.top = coords.arrowY !== undefined ? `${coords.arrowY}px` : '';
    options.arrowEl.setAttribute('data-side', coords.side);
  }

  return coords;
}

let activeFloatingCount = 0;

/**
 * Automatically keeps `floatingEl` aligned with `anchor` across scroll, window resize,
 * pinch-zoom (`visualViewport`), and element `ResizeObserver` changes (`PR-10`).
 * Guaranteed net-zero observer/listener footprint when the returned cleanup function runs.
 */
export function autoUpdateFloating(
  getAnchor: () => AnchorTarget | null,
  getFloating: () => HTMLElement | null,
  options: FloatingPositionOptions = {},
  onUpdate?: (coords: ComputedFloatingCoords | null) => void,
): () => void {
  if (typeof document === 'undefined') return () => {};
  const floating = getFloating();
  const doc = floating?.ownerDocument ?? document;
  const win = doc.defaultView;

  let disposed = false;
  let rafId: number | null = null;

  const runUpdate = () => {
    if (disposed) return;
    const anchor = getAnchor();
    const fl = getFloating();
    if (
      !anchor ||
      !fl ||
      !fl.isConnected ||
      ('isConnected' in anchor && anchor.isConnected === false)
    ) {
      onUpdate?.(null);
      return;
    }
    const coords = applyFloatingPosition(anchor, fl, options);
    onUpdate?.(coords);
  };

  const scheduleUpdate = () => {
    if (disposed || rafId !== null) return;
    if (win && typeof win.requestAnimationFrame === 'function') {
      rafId = win.requestAnimationFrame(() => {
        rafId = null;
        runUpdate();
      });
    } else {
      runUpdate();
    }
  };

  activeFloatingCount += 1;
  runUpdate();

  const resizeObserver =
    typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => {
          scheduleUpdate();
        })
      : null;

  const initialAnchor = getAnchor();
  if (resizeObserver) {
    if (initialAnchor && initialAnchor instanceof Element) {
      resizeObserver.observe(initialAnchor);
    }
    if (floating) {
      resizeObserver.observe(floating);
    }
  }

  doc.addEventListener('scroll', scheduleUpdate, { capture: true, passive: true });
  win?.addEventListener('resize', scheduleUpdate, { passive: true });
  const vv = win?.visualViewport;
  vv?.addEventListener('resize', scheduleUpdate, { passive: true });
  vv?.addEventListener('scroll', scheduleUpdate, { passive: true });

  return () => {
    if (disposed) return;
    disposed = true;
    activeFloatingCount = Math.max(0, activeFloatingCount - 1);
    if (rafId !== null && win && typeof win.cancelAnimationFrame === 'function') {
      win.cancelAnimationFrame(rafId);
      rafId = null;
    }
    resizeObserver?.disconnect();
    doc.removeEventListener('scroll', scheduleUpdate, true);
    win?.removeEventListener('resize', scheduleUpdate);
    vv?.removeEventListener('resize', scheduleUpdate);
    vv?.removeEventListener('scroll', scheduleUpdate);
  };
}

export function getActiveFloatingCount(): number {
  return activeFloatingCount;
}
