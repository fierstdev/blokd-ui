import '../theme.css';
import { X } from '@lucide/icons';
import { scope, signal, type Ctx, type View } from '@fierst/blokd';
import { createStrictContext } from '../primitive/context';
import { createControllableState, type ControllableState } from '../primitive/controllable';
import { Slot, type SlotRenderFn } from '../primitive/slot';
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

interface DialogCompoundContext {
  state: ControllableState<boolean>;
  triggerEl: { current: HTMLElement | null };
  modal: () => boolean;
}

const [provideDialog, useDialog] = createStrictContext<DialogCompoundContext>('Dialog');

export function Dialog({
  id,
  open,
  defaultOpen = false,
  onOpenChange,
  modal = true,
  disableBackdropClose = false,
  title,
  description,
  footer,
  showClose = true,
  onClose,
  class: extraClass,
  className,
  children,
}: {
  id?: string;
  open?: any;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  modal?: boolean;
  disableBackdropClose?: boolean;
  title?: string;
  description?: string;
  footer?: View;
  showClose?: boolean;
  onClose?: () => void;
  class?: string;
  className?: string;
  children?: View;
}) {
  const isBindingObj =
    Array.isArray(open) ||
    typeof open === 'function' ||
    (open && typeof open === 'object' && 'set' in open);

  // Compound mode: `<Dialog open={bool} onOpenChange={...}><DialogTrigger /><DialogContent /></Dialog>`
  if (!isBindingObj && open !== true && open !== false && !title && !description && !footer) {
    return (
      <DialogCompoundRoot
        open={open as boolean | undefined}
        defaultOpen={defaultOpen}
        onOpenChange={(next) => {
          onOpenChange?.(next);
          if (!next) onClose?.();
        }}
        modal={modal}
      >
        {children}
      </DialogCompoundRoot>
    );
  }

  // Compound mode when controlled boolean `open={true|false}` AND children appear without shorthand title/footer
  if (typeof open === 'boolean' && onOpenChange && !title && !description && !footer) {
    return (
      <DialogCompoundRoot
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={(next) => {
          onOpenChange(next);
          if (!next) onClose?.();
        }}
        modal={modal}
      >
        {children}
      </DialogCompoundRoot>
    );
  }

  const getOpen = () =>
    Array.isArray(open)
      ? Boolean(open[0]?.())
      : typeof open === 'function'
        ? Boolean(open())
        : Boolean(open);

  const setOpen = (v: boolean) => {
    if (Array.isArray(open)) open[1]?.(v);
    else if (open && typeof open === 'object' && 'set' in open) open.set(v);
    else onOpenChange?.(v);
  };

  const closeDialog = (el?: HTMLDialogElement | null) => {
    setOpen(false);
    el?.close?.();
  };

  const onBackdropClick = (e: MouseEvent) => {
    if (disableBackdropClose) return;
    if (e.target === e.currentTarget) {
      closeDialog(e.currentTarget as HTMLDialogElement);
    }
  };

  return (
    <dialog
      aria-label={title ?? 'Dialog'}
      id={id}
      bind:open={[getOpen, setOpen]}
      closedby={disableBackdropClose ? 'closerequest' : 'any'}
      onClick={onBackdropClick}
      onClose={onClose}
      class={['blokd-surface-popover', dialogScope, extraClass, className]
        .filter(Boolean)
        .join(' ')}
    >
      {title || description ? (
        <header class="dlg-header">
          <div>
            {title ? <div class="dlg-title">{title}</div> : null}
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

function* DialogCompoundRoot(
  props: {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    modal?: boolean;
    children?: View;
  },
  _ctx: Ctx,
) {
  const triggerEl = { current: null as HTMLElement | null };
  const state = createControllableState<boolean>({
    prop: () => props.open,
    defaultProp: props.defaultOpen ?? false,
    onChange: (next) => {
      props.onOpenChange?.(next);
      if (!next) {
        queueMicrotask(() => triggerEl.current?.focus?.());
      }
    },
    caller: 'Dialog',
  });

  provideDialog({
    state,
    triggerEl,
    modal: () => props.modal ?? true,
  });

  return () => props.children ?? null;
}

export function DialogTrigger(props: {
  asChild?: boolean;
  children?: View | SlotRenderFn;
  onClick?: (e: MouseEvent) => void;
  class?: string;
  className?: string;
  [attribute: string]: unknown;
}) {
  const dlg = useDialog('DialogTrigger');
  const { asChild, children, onClick, class: cls, className, ...rest } = props;
  const open = dlg.state();

  const handleClick = (e: MouseEvent) => {
    dlg.triggerEl.current = e.currentTarget as HTMLElement;
    onClick?.(e);
    if (!e.defaultPrevented) {
      dlg.state.set(true);
    }
  };

  if (asChild) {
    return (
      <Slot
        aria-haspopup="dialog"
        aria-expanded={open}
        class={[cls, className].filter(Boolean).join(' ') || undefined}
        onClick={handleClick}
        {...rest}
      >
        {children}
      </Slot>
    );
  }

  return (
    <Button
      variant="outline"
      aria-haspopup="dialog"
      aria-expanded={open}
      class={[cls, className].filter(Boolean).join(' ') || undefined}
      onClick={handleClick}
      {...rest}
    >
      {children as View}
    </Button>
  );
}

export function DialogContent(props: {
  showCloseButton?: boolean;
  class?: string;
  className?: string;
  children?: View;
  [attribute: string]: unknown;
}) {
  const dlg = useDialog('DialogContent');
  const { showCloseButton = true, class: extraClass, className, children, ...rest } = props;
  let dialogEl: HTMLDialogElement | null = null;

  const setOpen = (v: boolean) => {
    dlg.state.set(v);
    if (!v) dialogEl?.close?.();
  };

  return (
    <dialog
      {...rest}
      ref={(el: HTMLDialogElement | null) => {
        dialogEl = el;
      }}
      data-slot="dialog-content"
      bind:open={[() => dlg.state(), setOpen]}
      closedby="any"
      onClick={(e: MouseEvent) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
      onClose={() => {
        if (dlg.state.peek()) dlg.state.set(false);
        queueMicrotask(() => dlg.triggerEl.current?.focus?.());
      }}
      class={['blokd-surface-popover', dialogScope, extraClass, className]
        .filter(Boolean)
        .join(' ')}
    >
      <div class="dlg-body">{children}</div>
      {showCloseButton ? (
        <button
          type="button"
          class="dlg-close"
          style={{ position: 'absolute', top: '0.85rem', right: '0.85rem' }}
          aria-label="Close"
          onClick={() => setOpen(false)}
        >
          <Icon icon={X} size={15} />
        </button>
      ) : null}
    </dialog>
  );
}

export function DialogHeader({
  class: cls,
  className,
  children,
}: {
  class?: string;
  className?: string;
  children?: View;
}) {
  return (
    <div
      data-slot="dialog-header"
      class={[cls, className].filter(Boolean).join(' ') || undefined}
      style={{ display: 'grid', gap: '0.35rem', paddingRight: '2rem' }}
    >
      {children}
    </div>
  );
}

export function DialogFooter({
  class: cls,
  className,
  children,
}: {
  class?: string;
  className?: string;
  children?: View;
}) {
  return (
    <div data-slot="dialog-footer" class={['dlg-footer', cls, className].filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}

export function DialogTitle({
  class: cls,
  className,
  children,
}: {
  class?: string;
  className?: string;
  children?: View;
}) {
  return (
    <div data-slot="dialog-title" class={['dlg-title', cls, className].filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}

export function DialogDescription({
  class: cls,
  className,
  children,
}: {
  class?: string;
  className?: string;
  children?: View;
}) {
  return (
    <p
      data-slot="dialog-description"
      class={['dlg-desc', cls, className].filter(Boolean).join(' ')}
    >
      {children}
    </p>
  );
}

export function DialogClose(props: {
  asChild?: boolean;
  children?: View | SlotRenderFn;
  onClick?: (e: MouseEvent) => void;
  [attribute: string]: unknown;
}) {
  const dlg = useDialog('DialogClose');
  const { asChild, children, onClick, ...rest } = props;
  const handleClick = (e: MouseEvent) => {
    onClick?.(e);
    if (!e.defaultPrevented) {
      dlg.state.set(false);
    }
  };
  if (asChild) {
    return (
      <Slot onClick={handleClick} {...rest}>
        {children}
      </Slot>
    );
  }
  return (
    <Button variant="outline" onClick={handleClick} {...rest}>
      {(children as View) ?? 'Close'}
    </Button>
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
