import '../theme.css';
import { scope, type Ctx, type View } from '@fierst/blokd';
import { createStrictContext } from '../primitive/context';
import { createControllableState, type ControllableState } from '../primitive/controllable';
import { rovingFocus } from '../primitive/roving-focus';

const tabsScope = scope`
  :scope { display: grid; gap: 1rem; min-width: 0; }
  :scope[data-orientation="vertical"] { grid-template-columns: auto minmax(0, 1fr); align-items: start; gap: 1.25rem; }

  /* Variant 1: Segmented (shadcn default) */
  .tablist.v-segmented {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 3px;
    border-radius: var(--blokd-radius-control);
    background: var(--blokd-surface-muted);
    width: fit-content;
    max-width: 100%;
    overflow-x: auto;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }
  :scope[data-orientation="vertical"] .tablist.v-segmented {
    flex-direction: column;
    align-items: stretch;
  }
  .tablist.v-segmented .tab {
    flex-shrink: 0;
    height: calc(var(--blokd-control-sm) - 2px);
    padding: 0 0.75rem;
    border-radius: calc(var(--blokd-radius-control) - 2px);
    border: none;
    background: transparent;
    color: var(--blokd-on-surface-muted);
    font-family: var(--blokd-font-sans);
    font-size: 0.84rem;
    font-weight: 500;
    cursor: pointer;
    touch-action: manipulation;
    transition:
      background-color var(--blokd-dur-fast) var(--blokd-ease-standard),
      color var(--blokd-dur-fast) var(--blokd-ease-standard),
      box-shadow var(--blokd-dur-fast) var(--blokd-ease-standard);
  }
  .tablist.v-segmented .tab:hover:not(:disabled) { color: var(--blokd-on-surface); }
  .tablist.v-segmented .tab.is-active {
    background: var(--blokd-surface);
    color: var(--blokd-on-surface);
    box-shadow: var(--blokd-shadow-xs);
  }

  /* Variant 2: Underline (TailwindUI classic) */
  .tablist.v-underline {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    border-bottom: 1px solid var(--blokd-border);
    max-width: 100%;
    overflow-x: auto;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }
  :scope[data-orientation="vertical"] .tablist.v-underline {
    flex-direction: column;
    align-items: stretch;
    gap: 0.25rem;
    border-bottom: none;
    border-inline-end: 1px solid var(--blokd-border);
    padding-inline-end: 0.75rem;
  }
  .tablist.v-underline .tab {
    flex-shrink: 0;
    padding: 0.55rem 0.1rem;
    margin-bottom: -1px;
    border: none;
    border-bottom: 2px solid transparent;
    background: transparent;
    color: var(--blokd-on-surface-muted);
    font-family: var(--blokd-font-sans);
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    touch-action: manipulation;
    transition: color var(--blokd-dur-fast), border-color var(--blokd-dur-fast);
  }
  .tablist.v-underline .tab:hover:not(:disabled) { color: var(--blokd-on-surface); border-bottom-color: var(--blokd-border-strong); }
  .tablist.v-underline .tab.is-active { color: var(--blokd-primary); border-bottom-color: var(--blokd-primary); }

  .tablist::-webkit-scrollbar { display: none; }
  .tab:disabled { opacity: 0.45; cursor: not-allowed; }
  .tab:focus-visible { outline: none; box-shadow: var(--blokd-focus-ring); }
  .tabpanel { outline: none; min-width: 0; }
`;

export interface TabItem {
  id: string;
  label: string;
  disabled?: boolean;
  content: View | (() => View);
}

interface TabsCompoundCtx {
  uid: string;
  state: ControllableState<string>;
  variant: () => 'segmented' | 'underline';
  orientation: () => 'horizontal' | 'vertical';
  activationMode: () => 'automatic' | 'manual';
  dir: () => 'ltr' | 'rtl' | undefined;
}

const [provideTabs, useTabs] = createStrictContext<TabsCompoundCtx>('Tabs');

let tabSeq = 0;

export function* Tabs(
  props: {
    items?: readonly TabItem[];
    variant?: 'segmented' | 'underline';
    orientation?: 'horizontal' | 'vertical';
    activationMode?: 'automatic' | 'manual';
    dir?: 'ltr' | 'rtl';
    value?: string;
    defaultValue?: string;
    label?: string;
    onChange?: (id: string) => void;
    onValueChange?: (id: string) => void;
    class?: string;
    className?: string;
    children?: View;
  },
  ctx: Ctx,
) {
  const uid = `blokd-tabs-${++tabSeq}`;
  const state = createControllableState<string>({
    prop: () => props.value,
    defaultProp: props.defaultValue ?? props.items?.[0]?.id ?? '',
    onChange: (next) => {
      props.onChange?.(next);
      props.onValueChange?.(next);
    },
    caller: 'Tabs',
  });

  if (!props.items) {
    provideTabs({
      uid,
      state,
      variant: () => props.variant ?? 'segmented',
      orientation: () => props.orientation ?? 'horizontal',
      activationMode: () => props.activationMode ?? 'automatic',
      dir: () => props.dir,
    });
  }

  for (props of ctx) {
    const orientation = props.orientation ?? 'horizontal';
    const activationMode = props.activationMode ?? 'automatic';

    if (!props.items) {
      yield (
        <div
          data-slot="tabs"
          data-orientation={orientation}
          dir={props.dir}
          class={[tabsScope, props.class, props.className].filter(Boolean).join(' ')}
        >
          {props.children}
        </div>
      );
      continue;
    }

    const itemsList = props.items;
    const activeId = state();
    const current =
      itemsList.find((t) => t.id === activeId && !t.disabled) ??
      itemsList.find((t) => !t.disabled) ??
      itemsList[0];

    const select = (id: string, moveFocus = false) => {
      const target = itemsList.find((t) => t.id === id);
      if (target?.disabled) return;
      state.set(id);
      if (moveFocus) {
        queueMicrotask(() => document.getElementById(`${uid}-tab-${id}`)?.focus());
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const enabled = itemsList.filter((t) => !t.disabled);
      if (enabled.length === 0) return;
      const focusedEl = document.activeElement as HTMLElement | null;
      const focusedId = focusedEl?.getAttribute('data-tab-id') ?? current?.id;
      const idx = Math.max(
        0,
        enabled.findIndex((t) => t.id === focusedId),
      );

      const listEl = e.currentTarget as HTMLElement;
      const isRtl =
        (props.dir ??
          listEl.closest('[dir]')?.getAttribute('dir') ??
          document.documentElement.getAttribute('dir')) === 'rtl';

      const prevKey = orientation === 'vertical' ? 'ArrowUp' : isRtl ? 'ArrowRight' : 'ArrowLeft';
      const nextKey = orientation === 'vertical' ? 'ArrowDown' : isRtl ? 'ArrowLeft' : 'ArrowRight';

      let targetItem: TabItem | undefined;
      if (e.key === nextKey) targetItem = enabled[(idx + 1) % enabled.length];
      else if (e.key === prevKey) targetItem = enabled[(idx - 1 + enabled.length) % enabled.length];
      else if (e.key === 'Home') targetItem = enabled[0];
      else if (e.key === 'End') targetItem = enabled[enabled.length - 1];

      if (targetItem) {
        e.preventDefault();
        if (activationMode === 'manual') {
          document.getElementById(`${uid}-tab-${targetItem.id}`)?.focus();
        } else {
          select(targetItem.id, true);
        }
      }
    };

    const panelContent =
      current && typeof current.content === 'function'
        ? current.content()
        : (current?.content ?? null);
    const variant = props.variant ?? 'segmented';

    yield (
      <div
        data-slot="tabs"
        data-orientation={orientation}
        dir={props.dir}
        class={[tabsScope, props.class, props.className].filter(Boolean).join(' ')}
      >
        <div
          role="tablist"
          aria-orientation={orientation}
          aria-label={props.label ?? 'Tabs'}
          data-slot="tabs-list"
          class={`tablist v-${variant}`}
          onKeyDown={onKeyDown}
        >
          {itemsList.map((item) => {
            const selected = item.id === current?.id;
            return (
              <button
                key={item.id}
                id={`${uid}-tab-${item.id}`}
                data-tab-id={item.id}
                data-slot="tabs-trigger"
                data-state={selected ? 'active' : 'inactive'}
                type="button"
                role="tab"
                disabled={item.disabled}
                aria-selected={selected}
                aria-controls={`${uid}-panel`}
                tabIndex={selected ? 0 : -1}
                class="tab"
                class:is-active={selected}
                onClick={() => select(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <div
          id={`${uid}-panel`}
          data-slot="tabs-content"
          role="tabpanel"
          aria-labelledby={current ? `${uid}-tab-${current.id}` : undefined}
          tabIndex={0}
          class="tabpanel"
        >
          {typeof panelContent === 'function' ? panelContent() : panelContent}
        </div>
      </div>
    );
  }
}

export function* TabsList(
  props: {
    label?: string;
    class?: string;
    className?: string;
    children?: View;
  },
  ctx: Ctx,
) {
  const tabs = useTabs('TabsList');
  let listEl: HTMLDivElement | null = null;
  let disposeRoving: (() => void) | null = null;

  ctx.onCleanup(() => {
    disposeRoving?.();
    disposeRoving = null;
  });

  return () => {
    const orientation = tabs.orientation();
    ctx.afterRender(() => {
      if (listEl && !disposeRoving) {
        disposeRoving = rovingFocus(() => listEl, {
          orientation,
          dir: () => tabs.dir() ?? 'ltr',
          onTabStopChange: (el) => {
            const val = el.getAttribute('data-value');
            if (val && tabs.activationMode() === 'automatic' && document.activeElement === el) {
              tabs.state.set(val);
            }
          },
        });
      }
    });

    return (
      <div
        ref={(el: HTMLDivElement | null) => {
          listEl = el;
        }}
        role="tablist"
        aria-orientation={orientation}
        aria-label={props.label ?? 'Tabs'}
        data-slot="tabs-list"
        class={['tablist', `v-${tabs.variant()}`, props.class, props.className]
          .filter(Boolean)
          .join(' ')}
      >
        {props.children}
      </div>
    );
  };
}

export function TabsTrigger(props: {
  value: string;
  disabled?: boolean;
  class?: string;
  className?: string;
  children?: View;
}) {
  const tabs = useTabs('TabsTrigger');
  const selected = tabs.state() === props.value;

  return (
    <button
      id={`${tabs.uid}-tab-${props.value}`}
      type="button"
      role="tab"
      data-slot="tabs-trigger"
      data-roving-item=""
      data-value={props.value}
      data-state={selected ? 'active' : 'inactive'}
      aria-selected={selected}
      aria-controls={`${tabs.uid}-panel-${props.value}`}
      disabled={props.disabled}
      class={['tab', selected ? 'is-active' : '', props.class, props.className]
        .filter(Boolean)
        .join(' ')}
      onClick={() => {
        if (!props.disabled) tabs.state.set(props.value);
      }}
    >
      {props.children}
    </button>
  );
}

export function TabsContent(props: {
  value: string;
  forceMount?: boolean;
  class?: string;
  className?: string;
  children?: View;
}) {
  const tabs = useTabs('TabsContent');
  const active = tabs.state() === props.value;
  if (!active && !props.forceMount) return null;

  return (
    <div
      id={`${tabs.uid}-panel-${props.value}`}
      role="tabpanel"
      data-slot="tabs-content"
      data-state={active ? 'active' : 'inactive'}
      aria-labelledby={`${tabs.uid}-tab-${props.value}`}
      hidden={!active}
      tabIndex={0}
      class={['tabpanel', props.class, props.className].filter(Boolean).join(' ')}
    >
      {props.children}
    </div>
  );
}
