import '../theme.css';
import { X } from '@lucide/icons';
import { scope, signal, type View } from '@fierst/blokd';
import { Button } from './button';
import { Icon } from './icon';

const dialogScope = scope`
  :scope {
    padding: 0;
    margin: auto auto calc(0.75rem + var(--blokd-safe-bottom));
    border-radius: var(--blokd-radius-lg);
    color: var(--blokd-on-surface);
    width: calc(100vw - 1.5rem);
    max-width: 480px;
    height: fit-content;
    max-height: calc(100dvh - 2rem);
    overflow: hidden;
    overscroll-behavior: contain;
    opacity: 1;
    transform: translateY(0) scale(1);
    transition:
      opacity var(--blokd-dur-med) var(--blokd-ease-standard),
      transform var(--blokd-dur-med) var(--blokd-ease-motion),
      display var(--blokd-dur-med),
      overlay var(--blokd-dur-med);
    transition-behavior: allow-discrete;
  }
  :scope[open] {
    display: flex;
    flex-direction: column;
  }
  :scope:not([open]) { display: none; }
  @media (min-width: 640px) {
    :scope { margin: auto; }
  }
  @starting-style {
    :scope[open] {
      opacity: 0;
      transform: translateY(6px) scale(0.97);
    }
  }
  :scope::backdrop {
    background: var(--blokd-scrim);
    backdrop-filter: blur(2px);
    -webkit-backdrop-filter: blur(2px);
    overscroll-behavior: contain;
  }
  .dlg-header {
    flex: 0 0 auto;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
    padding: 1.25rem 1.35rem 1rem;
    border-bottom: 1px solid var(--blokd-border);
  }
  .dlg-title {
    margin: 0;
    font-family: var(--blokd-font-display);
    font-size: 1.05rem;
    font-weight: 600;
    letter-spacing: -0.015em;
  }
  .dlg-desc {
    margin: 0.25rem 0 0;
    font-size: 0.85rem;
    color: var(--blokd-on-surface-muted);
  }
  .dlg-close {
    width: 30px;
    height: 30px;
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
  .dlg-close:hover { background: var(--blokd-surface-muted); color: var(--blokd-on-surface); }
  .dlg-close:focus-visible { outline: none; box-shadow: var(--blokd-focus-ring); }
  .dlg-body {
    flex: 1 1 auto;
    min-height: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
    padding: 1.15rem 1.35rem;
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
  }
  .dlg-body > * { flex-shrink: 0; }
  .dlg-footer {
    flex: 0 0 auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 0.5rem;
    padding: 0.9rem 1.35rem;
    background: var(--blokd-surface-muted);
    border-top: 1px solid var(--blokd-border);
  }
`;

export function Dialog({
  id,
  open,
  title,
  description,
  footer,
  showClose = true,
  onClose,
  class: extraClass,
  children,
}: {
  id?: string;
  open?: any;
  title?: string;
  description?: string;
  footer?: View;
  showClose?: boolean;
  onClose?: () => void;
  class?: string;
  children?: View;
}) {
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

  const closeDialog = (el?: HTMLDialogElement | null) => {
    setOpen(false);
    el?.close?.();
  };

  const onBackdropClick = (e: MouseEvent) => {
    if (e.target === e.currentTarget) {
      closeDialog(e.currentTarget as HTMLDialogElement);
    }
  };

  return (
    <dialog
      aria-label={title ?? 'Dialog'}
      id={id}
      bind:open={[getOpen, setOpen]}
      closedby="any"
      onClick={onBackdropClick}
      onClose={onClose}
      class={['blokd-surface-popover', dialogScope, extraClass].filter(Boolean).join(' ')}
    >
      {title || description ? (
        <header class="dlg-header">
          <div>
            {title ? <h3 class="dlg-title">{title}</h3> : null}
            {description ? <p class="dlg-desc">{description}</p> : null}
          </div>
          {showClose ? (
            <button
              type="button"
              class="dlg-close"
              aria-label="Close dialog"
              onClick={(e: MouseEvent) =>
                closeDialog((e.currentTarget as HTMLElement).closest('dialog'))
              }
            >
              <Icon icon={X} size={15} />
            </button>
          ) : null}
        </header>
      ) : null}
      {children ? <div class="dlg-body">{children}</div> : null}
      {footer ? <footer class="dlg-footer">{footer}</footer> : null}
    </dialog>
  );
}

export interface ConfirmDialogOptions {
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
}

/**
 * Blokd-native `yield*` Confirmation Modal Flow.
 */
export function* confirmDialog(opts: ConfirmDialogOptions): Generator<View, boolean, any> {
  const decision = signal<boolean | null>(null);

  const choose = (val: boolean) => {
    decision.set(val);
  };

  while (decision() === null) {
    yield (
      <Dialog
        open={[
          () => decision() === null,
          (v: boolean) => {
            if (!v && decision() === null) decision.set(false);
          },
        ]}
        title={opts.title}
        description={opts.description}
        showClose={false}
        footer={
          <>
            <Button variant="outline" onClick={() => choose(false)}>
              {opts.cancelLabel ?? 'Cancel'}
            </Button>
            <Button variant={opts.danger ? 'destructive' : 'primary'} onClick={() => choose(true)}>
              {opts.confirmLabel ?? 'Confirm'}
            </Button>
          </>
        }
      />
    );
  }

  return decision()!;
}
