// PR-02 — Deterministic Scoped IDs, Strict Tree Contexts & Ordered DOM Collections
import { createContext, provide, useContext, type Context, type View } from '@fierst/blokd';

interface IdScopeState {
  prefix: string;
  count: number;
}

const IdScopeContext = createContext<IdScopeState | null>(null);

// Fallback counter used ONLY on the client when no <IdScopeProvider> wraps the app;
// during SSR without a provider, deterministic scope counters inside compound roots prevent cross-request drift.
let clientFallbackCounter = 0;

export interface IdScopeProviderProps {
  prefix?: string;
  children?: View;
}

/**
 * Provides an isolated, deterministic ID counter for SSR + client `claim()` parity (`PR-02`).
 */
export function IdScopeProvider(props: IdScopeProviderProps): View {
  provide(IdScopeContext, {
    prefix: props.prefix ?? 'blokd-ui',
    count: 0,
  });
  return props.children ?? null;
}

/**
 * Generates a deterministic ID within the nearest `IdScopeProvider` (or compound root scope),
 * returning `explicitId` unchanged whenever supplied.
 */
export function useId(explicitId?: string, kind = 'id'): string {
  if (explicitId) return explicitId;
  const scope = useContext(IdScopeContext);
  if (scope) {
    scope.count += 1;
    return `${scope.prefix}-${kind}-${scope.count}`;
  }
  if (typeof document === 'undefined') {
    return `blokd-ssr-${kind}-1`;
  }
  clientFallbackCounter += 1;
  return `blokd-ui-${kind}-${clientFallbackCounter}`;
}

/**
 * Creates a deterministic local sub-ID generator anchored to a root ID (`${rootId}-${suffix}`).
 */
export function createScopedIds(rootId: string) {
  let localSeq = 0;
  return {
    rootId,
    part: (name: string) => `${rootId}-${name}`,
    next: (name = 'item') => `${rootId}-${name}-${++localSeq}`,
  };
}

/**
 * Creates a typed Blokd `Context` pair that throws a clear diagnostic if a compound child
 * (`<Dialog.Trigger>`, `<Tabs.Trigger>`) is rendered outside its owning Root.
 */
export function createStrictContext<T>(rootName: string, defaultValue?: T) {
  const Ctx: Context<T | undefined> = createContext<T | undefined>(defaultValue);

  function provideStrict(value: T): void {
    provide(Ctx, value);
  }

  function useStrict(partName: string): T {
    const val = useContext(Ctx);
    if (val === undefined) {
      throw new Error(`[Blokd UI] <${partName}> must be used within <${rootName}>.`);
    }
    return val;
  }

  return [provideStrict, useStrict, Ctx] as const;
}

export interface CollectionEntry<M = Record<string, unknown>> {
  readonly element: HTMLElement;
  readonly meta: M;
}

export interface Collection<M = Record<string, unknown>> {
  register(element: HTMLElement | null, meta: M): () => void;
  getItems(): CollectionEntry<M>[];
  clear(): void;
}

function compareDomOrder(a: HTMLElement, b: HTMLElement): number {
  if (a === b) return 0;
  const pos = a.compareDocumentPosition(b);
  if (pos & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
  if (pos & Node.DOCUMENT_POSITION_PRECEDING) return 1;
  return 0;
}

/**
 * Tracks interactive child items (`MenuItem`, `SelectItem`, `TabsTrigger`, `RadioGroupItem`)
 * and returns connected items sorted in true DOM tree order (`PR-02`).
 */
export function createCollection<M = Record<string, unknown>>(): Collection<M> {
  const map = new Map<HTMLElement, M>();

  return {
    register(element, meta) {
      if (!element) return () => {};
      map.set(element, meta);
      return () => {
        map.delete(element);
      };
    },
    getItems() {
      const connected: CollectionEntry<M>[] = [];
      for (const [el, meta] of map.entries()) {
        if (el.isConnected) {
          connected.push({ element: el, meta });
        } else {
          map.delete(el);
        }
      }
      connected.sort((x, y) => compareDomOrder(x.element, y.element));
      return connected;
    },
    clear() {
      map.clear();
    },
  };
}
