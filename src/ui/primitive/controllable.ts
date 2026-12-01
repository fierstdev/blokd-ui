// PR-03 — Controlled & Uncontrolled State Precedence Without Stale Mirroring
import { signal } from '@fierst/blokd';

export interface ControllableStateOptions<T> {
  /** Getter reading the latest parent prop (`() => props.open` or `() => props.value`) */
  prop: () => T | undefined;
  /** Initial fallback value used while uncontrolled */
  defaultProp: T;
  /** Change request callback invoked once whenever the state transitions to a distinct value */
  onChange?: (next: T) => void;
  /** Optional component name for controlled/uncontrolled mode switch diagnostics */
  caller?: string;
}

export interface ControllableState<T> {
  /** Reactive read (subscribes current Blokd render closure when uncontrolled; reads live prop when controlled) */
  (): T;
  /** Read current authoritative value without subscribing */
  peek(): T;
  /** Request state transition (updates internal fallback if uncontrolled and notifies `onChange`) */
  set(next: T | ((prev: T) => T)): void;
  /** Reset uncontrolled internal value back to `defaultProp` (used on native `<form>` reset) */
  reset(): void;
  /** True when parent currently supplies a defined prop */
  readonly isControlled: boolean;
}

/**
 * Manages Radix-parity controlled/uncontrolled state (`PR-03`).
 * Never mirrors controlled props into stale local state: when `prop()` is defined,
 * `state()` reads it directly and `state.set(next)` emits `onChange(next)` without mutating internal fallback.
 */
export function createControllableState<T>(
  options: ControllableStateOptions<T>,
): ControllableState<T> {
  const { prop, defaultProp, onChange, caller } = options;
  const uncontrolled = signal<T>(defaultProp);
  let wasControlled: boolean | undefined = prop() !== undefined;

  const checkModeSwitch = (nowControlled: boolean) => {
    if (wasControlled !== undefined && wasControlled !== nowControlled && caller) {
      const from = wasControlled ? 'controlled' : 'uncontrolled';
      const to = nowControlled ? 'controlled' : 'uncontrolled';
      console.warn(
        `[Blokd UI] ${caller} changed from ${from} to ${to}. Decide between controlled or uncontrolled for the lifetime of the component.`,
      );
      wasControlled = nowControlled;
    }
  };

  const read = (): T => {
    const controlledVal = prop();
    const isCtrl = controlledVal !== undefined;
    checkModeSwitch(isCtrl);
    return isCtrl ? controlledVal : uncontrolled();
  };

  const peek = (): T => {
    const controlledVal = prop();
    return controlledVal !== undefined ? controlledVal : uncontrolled.peek();
  };

  const set = (updater: T | ((prev: T) => T)): void => {
    const current = peek();
    const next = typeof updater === 'function' ? (updater as (prev: T) => T)(current) : updater;
    if (Object.is(current, next)) return;
    if (prop() === undefined) {
      uncontrolled.set(next);
    }
    onChange?.(next);
  };

  const reset = (): void => {
    if (prop() !== undefined) return;
    uncontrolled.set(defaultProp);
  };

  return Object.assign(read, {
    peek,
    set,
    reset,
    get isControlled() {
      return prop() !== undefined;
    },
  });
}
