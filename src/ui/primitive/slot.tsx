// PR-01 — Event, Class, Style, Ref & Single-Child Slot Composition (`asChild`)
import { COMP, _comp, type CompView, type View } from '@fierst/blokd';

export type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | readonly ClassValue[]
  | Record<string, unknown>;

export function cn(...inputs: readonly ClassValue[]): string {
  const out: string[] = [];
  const push = (val: ClassValue): void => {
    if (!val || typeof val === 'boolean') return;
    if (typeof val === 'string' || typeof val === 'number') {
      const trimmed = String(val).trim();
      if (trimmed) out.push(trimmed);
      return;
    }
    if (Array.isArray(val)) {
      for (const item of val) push(item);
      return;
    }
    if (typeof val === 'object') {
      for (const [key, enabled] of Object.entries(val)) {
        if (enabled && key.trim()) out.push(key.trim());
      }
    }
  };
  for (const input of inputs) push(input);
  return out.join(' ');
}

export interface ComposeEventOptions {
  /** Skip internal handler when `event.defaultPrevented` is true (default: `true`) */
  checkForDefaultPrevented?: boolean;
}

export function composeEventHandlers<E extends Event = Event>(
  userHandler: ((event: E) => unknown) | undefined,
  internalHandler: ((event: E) => unknown) | undefined,
  options: ComposeEventOptions = {},
): (event: E) => unknown {
  const { checkForDefaultPrevented = true } = options;
  return (event: E) => {
    const res = userHandler?.(event);
    if (!checkForDefaultPrevented || !event.defaultPrevented) {
      return internalHandler?.(event);
    }
    return res;
  };
}

export type RefCallback<T extends Element = Element> = ((el: T | null) => void) | undefined;

export function composeRefs<T extends Element = Element>(
  ...refs: readonly RefCallback<T>[]
): ((el: T | null) => void) | undefined {
  const active = refs.filter((r): r is (el: T | null) => void => typeof r === 'function');
  if (active.length === 0) return undefined;
  if (active.length === 1) return active[0];
  return (el: T | null) => {
    for (const ref of active) ref(el);
  };
}

function isEventPropKey(key: string): boolean {
  return key.startsWith('on:') || (/^on[A-Z]/.test(key) && key.length > 2);
}

function mergeStyleValues(a: unknown, b: unknown): unknown {
  if (!a) return b;
  if (!b) return a;
  if (typeof a === 'string' && typeof b === 'string') {
    const cleanA = a.trim().replace(/;$/, '');
    const cleanB = b.trim();
    return cleanA ? `${cleanA}; ${cleanB}` : cleanB;
  }
  if (typeof a === 'object' && typeof b === 'object') {
    return { ...(a as Record<string, unknown>), ...(b as Record<string, unknown>) };
  }
  return b;
}

/**
 * Merges primitive `slotProps` with consumer `childProps`.
 * - Event handlers run consumer handler first, then primitive handler (respecting `defaultPrevented` by default in `composeEventHandlers` or running both on raw merge).
 * - `class` and `className` concatenate cleanly into `class`.
 * - `style` objects/strings merge with `childProps` taking precedence on colliding properties.
 * - `ref` callbacks compose so both primitive and consumer receive the DOM element.
 */
export function mergeProps(
  slotProps: Record<string, any>,
  childProps: Record<string, any>,
): Record<string, any> {
  const merged: Record<string, any> = { ...slotProps };

  for (const key of Object.keys(childProps)) {
    const slotVal = slotProps[key];
    const childVal = childProps[key];

    if (key === 'class' || key === 'className') {
      continue;
    }
    if (key === 'style') {
      merged.style = mergeStyleValues(slotVal, childVal);
    } else if (key === 'ref') {
      merged.ref = composeRefs(slotVal, childVal);
    } else if (
      isEventPropKey(key) &&
      typeof slotVal === 'function' &&
      typeof childVal === 'function'
    ) {
      // Consumer handler runs first; if it calls preventDefault(), primitive handler respects it.
      merged[key] = composeEventHandlers(childVal, slotVal);
    } else if (childVal !== undefined) {
      merged[key] = childVal;
    }
  }

  const combinedClass = cn(
    slotProps.class,
    slotProps.className,
    childProps.class,
    childProps.className,
  );
  delete merged.className;
  if (combinedClass) {
    merged.class = combinedClass;
  } else {
    delete merged.class;
  }

  return merged;
}

function isCompView(val: unknown): val is CompView {
  return Boolean(val && typeof val === 'object' && COMP in (val as Record<symbol, unknown>));
}

function unwrapSingleChild(children: unknown): unknown {
  if (!Array.isArray(children)) return children;
  const nonEmpty = children.filter((c) => c !== null && c !== undefined && typeof c !== 'boolean');
  if (nonEmpty.length === 0) return null;
  if (nonEmpty.length > 1) {
    throw new Error('[Blokd UI] <Slot> expected a single child component or render function.');
  }
  return nonEmpty[0];
}

export type SlotRenderFn = (slotProps: Record<string, any>) => View;

export interface SlotProps {
  children?: View | SlotRenderFn;
  class?: string;
  className?: string;
  style?: string | Record<string, string | number | undefined>;
  ref?: RefCallback<any>;
  [attribute: string]: any;
}

/**
 * Headless `asChild` composition primitive (`PR-01`).
 * - Clones a single Blokd `CompView` child (`<Button />`) with merged ARIA, `data-*`, `class`, `style`, `ref`, and event handlers.
 * - Supports a render-prop child `{(props) => <a {...props} href="/docs">Docs</a>}` for intrinsic HTML elements.
 */
export function Slot(props: SlotProps): View {
  const { children, ...rawSlotProps } = props;
  const slotProps = mergeProps({}, rawSlotProps);

  if (typeof children === 'function') {
    return (children as SlotRenderFn)(slotProps);
  }

  const target = unwrapSingleChild(children);
  if (target == null || typeof target === 'boolean') {
    return null;
  }

  if (isCompView(target)) {
    const nextProps = mergeProps(slotProps, target.p ?? {});
    return _comp(target[COMP], nextProps, target.k);
  }

  throw new Error(
    '[Blokd UI] <Slot> requires a Blokd component child (e.g. <Button />) or a render function `(props) => <a {...props} />` for intrinsic HTML elements.',
  );
}
