// PR-06 — Document-Scoped Dismissable Layer Stack (Escape, Pointer-Outside, Focus-Outside, Nested Portal Safe)

export interface DismissableLayerOptions {
  /** Invoked when Escape is pressed on the topmost layer; call `event.preventDefault()` to cancel dismissal */
  onEscapeKeyDown?: (event: KeyboardEvent) => void;
  /** Invoked on `pointerdown` outside the layer; call `event.preventDefault()` to cancel dismissal */
  onPointerDownOutside?: (event: PointerEvent) => void;
  /** Invoked when focus moves outside the layer; call `event.preventDefault()` to cancel dismissal */
  onFocusOutside?: (event: FocusEvent) => void;
  /** Invoked whenever an uncanceled Escape, outside pointerdown, or outside focus dismisses the layer */
  onDismiss: (reason: 'escape' | 'pointer-outside' | 'focus-outside') => void;
  /** Additional elements considered logically "inside" this layer (e.g. an external Trigger button) */
  insideElements?: () => readonly (Element | null | undefined)[];
  /** Optional portal owner ID; clicks inside any `[data-blokd-portal-owner="<layerId>"]` count as inside */
  layerId?: string;
  /** Disable outside pointer events check while keeping Escape active */
  disableOutsidePointerEvents?: boolean;
}

interface LayerEntry {
  getContainer: () => HTMLElement | null;
  options: DismissableLayerOptions;
}

interface DocumentLayerState {
  stack: LayerEntry[];
  detachListeners: (() => void) | null;
}

const docStates = new WeakMap<Document, DocumentLayerState>();

function getDocState(doc: Document): DocumentLayerState {
  let state = docStates.get(doc);
  if (!state) {
    state = { stack: [], detachListeners: null };
    docStates.set(doc, state);
  }
  return state;
}

function isEventInsideLayer(
  entry: LayerEntry,
  target: EventTarget | null,
  composedPath: EventTarget[],
): boolean {
  const container = entry.getContainer();
  if (!container) return false;
  if (composedPath.includes(container)) return true;
  if (target instanceof Node && container.contains(target)) return true;

  const extras = entry.options.insideElements?.() ?? [];
  for (const extra of extras) {
    if (!extra) continue;
    if (composedPath.includes(extra)) return true;
    if (target instanceof Node && extra.contains(target)) return true;
  }

  if (entry.options.layerId) {
    for (const node of composedPath) {
      if (
        node instanceof Element &&
        node.getAttribute('data-blokd-portal-owner') === entry.options.layerId
      ) {
        return true;
      }
    }
  }

  return false;
}

function isEventInsideHigherLayer(
  stack: readonly LayerEntry[],
  entryIndex: number,
  target: EventTarget | null,
  composedPath: EventTarget[],
): boolean {
  for (let i = entryIndex + 1; i < stack.length; i++) {
    if (isEventInsideLayer(stack[i], target, composedPath)) {
      return true;
    }
  }
  return false;
}

function syncDocumentListeners(doc: Document, state: DocumentLayerState): void {
  if (state.stack.length > 0 && !state.detachListeners) {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || state.stack.length === 0) return;
      const top = state.stack[state.stack.length - 1];
      top.options.onEscapeKeyDown?.(event);
      if (event.defaultPrevented) return;
      event.stopPropagation();
      top.options.onDismiss('escape');
    };

    const onPointerDown = (event: PointerEvent) => {
      if (state.stack.length === 0) return;
      // Ignore right-click context menu triggers on primary outside checks
      if (event.button === 2) return;
      const topIdx = state.stack.length - 1;
      const top = state.stack[topIdx];
      if (top.options.disableOutsidePointerEvents) return;
      const path = typeof event.composedPath === 'function' ? event.composedPath() : [];
      if (
        isEventInsideLayer(top, event.target, path) ||
        isEventInsideHigherLayer(state.stack, topIdx, event.target, path)
      ) {
        return;
      }
      top.options.onPointerDownOutside?.(event);
      if (event.defaultPrevented) return;
      top.options.onDismiss('pointer-outside');
    };

    const onFocusIn = (event: FocusEvent) => {
      if (state.stack.length === 0) return;
      const topIdx = state.stack.length - 1;
      const top = state.stack[topIdx];
      if (!top.options.onFocusOutside) return;
      const path = typeof event.composedPath === 'function' ? event.composedPath() : [];
      if (
        isEventInsideLayer(top, event.target, path) ||
        isEventInsideHigherLayer(state.stack, topIdx, event.target, path)
      ) {
        return;
      }
      top.options.onFocusOutside(event);
      if (event.defaultPrevented) return;
      top.options.onDismiss('focus-outside');
    };

    doc.addEventListener('keydown', onKeyDown, true);
    doc.addEventListener('pointerdown', onPointerDown, true);
    doc.addEventListener('focusin', onFocusIn, true);
    state.detachListeners = () => {
      doc.removeEventListener('keydown', onKeyDown, true);
      doc.removeEventListener('pointerdown', onPointerDown, true);
      doc.removeEventListener('focusin', onFocusIn, true);
    };
  } else if (state.stack.length === 0 && state.detachListeners) {
    state.detachListeners();
    state.detachListeners = null;
  }
}

/**
 * Registers a dismissable overlay on the owning document's layer stack (`PR-06`).
 * Returns a deterministic disposer that removes the layer and cleans up document listeners when empty.
 */
export function dismissableLayer(
  getContainer: () => HTMLElement | null,
  options: DismissableLayerOptions,
): () => void {
  if (typeof document === 'undefined') return () => {};
  const doc = getContainer()?.ownerDocument ?? document;
  const state = getDocState(doc);
  const entry: LayerEntry = { getContainer, options };
  state.stack.push(entry);
  syncDocumentListeners(doc, state);

  let disposed = false;
  return () => {
    if (disposed) return;
    disposed = true;
    const idx = state.stack.indexOf(entry);
    if (idx !== -1) state.stack.splice(idx, 1);
    syncDocumentListeners(doc, state);
  };
}

/**
 * Diagnostic helper returning the number of active dismissable layers on `doc` (0 when idle).
 */
export function getActiveDismissableLayerCount(
  doc: Document | undefined = globalThis.document,
): number {
  if (!doc) return 0;
  return docStates.get(doc)?.stack.length ?? 0;
}
