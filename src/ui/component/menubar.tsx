import '../theme.css';
import { navigateMenu } from '../theme';
import { scope, type Ctx } from '@fierst/blokd';

const mbScope = scope`
  :scope {
    display: inline-flex;
    align-items: center;
    gap: 0.2rem;
    padding: 3px;
    border-radius: var(--blokd-radius-control);
    border: 1px solid var(--blokd-border);
    background: var(--blokd-surface);
    box-shadow: var(--blokd-shadow-xs);
    font-family: var(--blokd-font-sans);
    max-width: 100%;
    overflow-x: auto;
    scrollbar-width: none;
  }
  :scope::-webkit-scrollbar { display: none; }
  .mb-group { position: relative; }
  .mb-trigger {
    height: 30px;
    padding: 0 0.65rem;
    border: none;
    border-radius: calc(var(--blokd-radius-control) - 2px);
    background: transparent;
    color: var(--blokd-on-surface);
    font: inherit;
    font-size: 0.84rem;
    font-weight: 500;
    cursor: pointer;
    white-space: nowrap;
    transition: background-color var(--blokd-dur-fast);
  }
  .mb-trigger:hover,
  .mb-trigger.is-open { background: var(--blokd-surface-muted); }
  .mb-trigger:focus-visible { outline: none; box-shadow: var(--blokd-focus-ring); }
  .mb-menu {
    position: absolute;
    z-index: 55;
    top: calc(100% + 6px);
    left: 0;
    min-width: 196px;
    padding: 0.35rem;
    border-radius: var(--blokd-radius-md);
    display: grid;
    gap: 2px;
  }
  .mb-item {
    width: 100%;
    min-height: 30px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.38rem 0.6rem;
    border: none;
    border-radius: var(--blokd-radius-xs);
    background: transparent;
    color: var(--blokd-on-surface);
    font: inherit;
    font-size: 0.84rem;
    cursor: pointer;
    text-align: left;
  }
  .mb-item:hover:not(:disabled) { background: var(--blokd-surface-muted); }
  .mb-item:disabled { opacity: 0.45; cursor: not-allowed; }
  .mb-kbd { font-family: var(--blokd-font-mono); font-size: 0.72rem; color: var(--blokd-on-surface-subtle); }
  .mb-sep { height: 1px; background: var(--blokd-border); margin: 0.25rem 0.3rem; }
`;

export interface MenubarMenu {
  id: string;
  label: string;
  items: readonly {
    id: string;
    label: string;
    shortcut?: string;
    disabled?: boolean;
    separatorBefore?: boolean;
    onSelect: () => void;
  }[];
}

export function* Menubar(
  props: {
    menus: readonly MenubarMenu[];
    label?: string;
    dir?: 'ltr' | 'rtl';
    class?: string;
    className?: string;
  },
  ctx: Ctx,
) {
  let openId: string | null = null;
  let focusedIdx = 0;
  let barEl: HTMLDivElement | null = null;

  if (typeof window !== 'undefined') {
    const close = () => {
      if (openId !== null) {
        openId = null;
        ctx.refresh();
      }
    };
    window.addEventListener('pointerdown', close, { signal: ctx.signal });
    window.addEventListener(
      'keydown',
      (e: KeyboardEvent) => {
        if (openId !== null && e.key === 'Escape') {
          (
            document.activeElement
              ?.closest('.mb-group')
              ?.querySelector('.mb-trigger') as HTMLElement | null
          )?.focus();
          close();
        }
      },
      { signal: ctx.signal },
    );
  }

  for (props of ctx) {
    yield (
      <div
        ref={(el: HTMLDivElement | null) => {
          barEl = el;
        }}
        role="menubar"
        dir={props.dir}
        aria-label={props.label ?? 'Application menu'}
        data-slot="menubar"
        class={[mbScope, props.class, props.className].filter(Boolean).join(' ')}
        on:pointerdown={(e: Event) => e.stopPropagation()}
      >
        {props.menus.map((menu, idx) => {
          const isOpen = openId === menu.id;
          return (
            <div key={menu.id} class="mb-group">
              <button
                type="button"
                role="menuitem"
                aria-haspopup="menu"
                aria-expanded={isOpen}
                tabIndex={focusedIdx === idx ? 0 : -1}
                class="mb-trigger"
                class:is-open={isOpen}
                onFocus={() => {
                  focusedIdx = idx;
                }}
                onClick={() => {
                  focusedIdx = idx;
                  openId = isOpen ? null : menu.id;
                }}
                onKeyDown={(e: KeyboardEvent) => {
                  const trigger = e.currentTarget as HTMLButtonElement;
                  const bar = trigger.closest('[role="menubar"]') as HTMLElement | null;
                  const isRtl =
                    (props.dir ??
                      bar?.closest('[dir]')?.getAttribute('dir') ??
                      document.documentElement.getAttribute('dir')) === 'rtl';

                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    openId = menu.id;
                    queueMicrotask(() =>
                      trigger.parentElement
                        ?.querySelector<HTMLButtonElement>('.mb-item:enabled')
                        ?.focus(),
                    );
                  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                    e.preventDefault();
                    const forward = isRtl ? e.key === 'ArrowLeft' : e.key === 'ArrowRight';
                    const triggers = Array.from(
                      bar!.querySelectorAll<HTMLButtonElement>('.mb-trigger'),
                    );
                    const nextIdx =
                      (triggers.indexOf(trigger) + (forward ? 1 : -1) + triggers.length) %
                      triggers.length;
                    focusedIdx = nextIdx;
                    const wasOpen = openId !== null;
                    openId = wasOpen ? (props.menus[nextIdx]?.id ?? null) : null;
                    triggers[nextIdx].focus();
                  } else if (e.key === 'Home') {
                    e.preventDefault();
                    focusedIdx = 0;
                    bar?.querySelectorAll<HTMLButtonElement>('.mb-trigger')[0]?.focus();
                  } else if (e.key === 'End') {
                    e.preventDefault();
                    const triggers = bar?.querySelectorAll<HTMLButtonElement>('.mb-trigger');
                    if (triggers?.length) {
                      focusedIdx = triggers.length - 1;
                      triggers[focusedIdx].focus();
                    }
                  }
                }}
                onMouseEnter={() => {
                  if (openId !== null && openId !== menu.id) {
                    focusedIdx = idx;
                    openId = menu.id;
                  }
                }}
              >
                {menu.label}
              </button>
              {isOpen ? (
                <div
                  role="menu"
                  aria-label={menu.label}
                  onKeyDown={(e: KeyboardEvent) => {
                    const isRtl =
                      (props.dir ?? document.documentElement.getAttribute('dir')) === 'rtl';
                    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                      e.preventDefault();
                      const forward = isRtl ? e.key === 'ArrowLeft' : e.key === 'ArrowRight';
                      const nextIdx =
                        (idx + (forward ? 1 : -1) + props.menus.length) % props.menus.length;
                      focusedIdx = nextIdx;
                      openId = props.menus[nextIdx]?.id ?? null;
                      queueMicrotask(() => {
                        const nextPanel = barEl
                          ?.querySelectorAll('.mb-group')
                          [nextIdx]?.querySelector<HTMLButtonElement>('.mb-item:enabled');
                        nextPanel?.focus();
                      });
                      return;
                    }
                    navigateMenu(e);
                  }}
                  class="blokd-surface-popover mb-menu"
                >
                  {menu.items.map((item) => (
                    <div key={item.id}>
                      {item.separatorBefore ? <div class="mb-sep" role="separator" /> : null}
                      <button
                        type="button"
                        role="menuitem"
                        disabled={item.disabled}
                        class="mb-item"
                        onClick={() => {
                          openId = null;
                          item.onSelect();
                        }}
                      >
                        <span>{item.label}</span>
                        {item.shortcut ? <span class="mb-kbd">{item.shortcut}</span> : null}
                      </button>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    );
  }
}
