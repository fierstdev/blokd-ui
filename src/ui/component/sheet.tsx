import '../theme.css';
import { X } from '@lucide/icons';
import { scope, type View } from '@fierst/blokd';
import { Icon } from './icon';

const sheetScope = scope`
  :scope {
    margin: 0;
    padding: 0;
    color: var(--blokd-on-surface);
    max-width: none;
    max-height: none;
    overflow: hidden;
    overscroll-behavior: contain;
    opacity: 1;
    transition:
      opacity var(--blokd-dur-med) var(--blokd-ease-standard),
      transform var(--blokd-dur-slow) var(--blokd-ease-motion),
      display var(--blokd-dur-med),
      overlay var(--blokd-dur-med);
    transition-behavior: allow-discrete;
  }
  :scope[open] { display: flex; flex-direction: column; }
  :scope:not([open]) { display: none; }
  :scope::backdrop {
    background: var(--blokd-scrim);
    backdrop-filter: blur(2px);
    -webkit-backdrop-filter: blur(2px);
  }

  :scope.side-right {
    margin-left: auto;
    height: 100dvh;
    width: 100vw;
    border-radius: 0;
    border-top: none;
    border-right: none;
    border-bottom: none;
    transform: translateX(0);
  }
  :scope.side-left {
    margin-right: auto;
    height: 100dvh;
    width: 100vw;
    border-radius: 0;
    border-top: none;
    border-left: none;
    border-bottom: none;
    transform: translateX(0);
  }
  :scope.side-bottom {
    margin: auto auto 0 auto;
    width: 100vw;
    height: fit-content;
    max-height: 85dvh;
    border-radius: var(--blokd-radius-lg) var(--blokd-radius-lg) 0 0;
    border-left: none;
    border-right: none;
    border-bottom: none;
    padding-bottom: var(--blokd-safe-bottom);
    transform: translateY(0);
  }
  :scope.side-top {
    margin: 0 auto auto auto;
    width: 100vw;
    height: fit-content;
    max-height: 85dvh;
    border-radius: 0 0 var(--blokd-radius-lg) var(--blokd-radius-lg);
    border-top: none;
    border-left: none;
    border-right: none;
    border-bottom: 1px solid var(--blokd-border);
    transform: translateY(0);
  }
  @media (min-width: 640px) {
    :scope.side-right,
    :scope.side-left {
      width: min(420px, 90vw);
    }
    :scope.side-bottom,
    :scope.side-top {
      width: min(560px, calc(100vw - 2rem));
      border-left: 1px solid var(--blokd-border);
      border-right: 1px solid var(--blokd-border);
    }
  }

  @starting-style {
    :scope.side-right[open] { opacity: 0; transform: translateX(36px); }
    :scope.side-left[open] { opacity: 0; transform: translateX(-36px); }
    :scope.side-bottom[open] { opacity: 0; transform: translateY(36px); }
    :scope.side-top[open] { opacity: 0; transform: translateY(-36px); }
  }

  .grabber {
    width: 36px;
    height: 4px;
    border-radius: 9999px;
    background: var(--blokd-border-strong);
    margin: 0.6rem auto 0;
    flex-shrink: 0;
  }
  .sheet-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
    padding: 1.15rem 1.25rem 0.95rem;
    border-bottom: 1px solid var(--blokd-border);
    flex-shrink: 0;
  }
  .sheet-title {
    margin: 0;
    font-family: var(--blokd-font-display);
    font-size: 1.05rem;
    font-weight: 600;
    letter-spacing: -0.015em;
  }
  .sheet-desc {
    margin: 0.2rem 0 0;
    font-size: 0.85rem;
    color: var(--blokd-on-surface-muted);
  }
  .sheet-close {
    width: 32px;
    height: 32px;
    border-radius: var(--blokd-radius-sm);
    border: none;
    background: transparent;
    color: var(--blokd-on-surface-muted);
    display: inline-grid;
    place-items: center;
    cursor: pointer;
    flex-shrink: 0;
    transition: background-color var(--blokd-dur-fast), color var(--blokd-dur-fast);
  }
  .sheet-close:hover { background: var(--blokd-surface-muted); color: var(--blokd-on-surface); }
  .sheet-body {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
    padding: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  .sheet-body > * { flex-shrink: 0; }
  .sheet-footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: 0.5rem;
    padding: 0.9rem 1.25rem calc(0.9rem + var(--blokd-safe-bottom));
    background: var(--blokd-surface-muted);
    border-top: 1px solid var(--blokd-border);
    flex-shrink: 0;
  }
`;

export type SheetSide = 'top' | 'right' | 'bottom' | 'left';

export function Sheet({
  id,
  open,
  side = 'right',
  title,
  description,
  footer,
  onClose,
  class: extraClass,
  children,
}: {
  id?: string;
  open?: any;
  side?: SheetSide;
  title?: string;
  description?: string;
  footer?: View;
  onClose?: () => void;
  class?: string;
  children?: View;
}) {
  let dialogEl: HTMLDialogElement | null = null;

  const getOpen = () =>
    Array.isArray(open)
      ? Boolean(open[0]?.())
      : typeof open === 'function'
        ? Boolean(open())
        : Boolean(open);

  const setOpen = (v: boolean) => {
    if (Array.isArray(open)) open[1]?.(v);
    else open?.set?.(v);
  };

  const closeSheet = () => {
    setOpen(false);
    dialogEl?.close?.();
  };

  const onBackdropClick = (e: MouseEvent) => {
    if (e.target === e.currentTarget) {
      closeSheet();
    }
  };

  return (
    <dialog
      aria-label={title ?? 'Panel'}
      id={id}
      ref={(el: Element) => {
        dialogEl = el as HTMLDialogElement;
      }}
      bind:open={[getOpen, setOpen]}
      closedby="any"
      onClick={onBackdropClick}
      onClose={onClose}
      class={['blokd-surface-popover', sheetScope, `side-${side}`, extraClass]
        .filter(Boolean)
        .join(' ')}
    >
      {side === 'bottom' ? <div class="grabber" aria-hidden="true" /> : null}
      {title || description ? (
        <header class="sheet-header">
          <div>
            {title ? <h3 class="sheet-title">{title}</h3> : null}
            {description ? <p class="sheet-desc">{description}</p> : null}
          </div>
          <button type="button" class="sheet-close" aria-label="Close sheet" onClick={closeSheet}>
            <Icon icon={X} size={16} />
          </button>
        </header>
      ) : null}
      <div class="sheet-body">{children}</div>
      {footer ? <footer class="sheet-footer">{footer}</footer> : null}
    </dialog>
  );
}
