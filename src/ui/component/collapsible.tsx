import '../theme.css';
import { ChevronsUpDown } from '@lucide/icons';
import { scope, type Ctx, type View } from '@fierst/blokd';
import { Icon } from './icon';

const colScope = scope`
  :scope {
    display: grid;
    gap: 0.5rem;
    font-family: var(--blokd-font-sans);
  }
  .col-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
  }
  .col-title {
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--blokd-on-surface);
  }
  .col-toggle {
    width: 32px;
    height: 32px;
    border-radius: var(--blokd-radius-control);
    border: 1px solid var(--blokd-border);
    background: var(--blokd-surface);
    color: var(--blokd-on-surface-muted);
    display: inline-grid;
    place-items: center;
    cursor: pointer;
    touch-action: manipulation;
    transition: background-color var(--blokd-dur-fast), color var(--blokd-dur-fast);
  }
  .col-toggle:hover { background: var(--blokd-surface-muted); color: var(--blokd-on-surface); }
  .col-toggle:focus-visible { outline: none; box-shadow: var(--blokd-focus-ring); }
  .col-body {
    display: grid;
    gap: 0.5rem;
  }
  .col-body[hidden] { display: none; }
`;

let colSeq = 0;

export function* Collapsible(
  props: {
    title?: string;
    open?: boolean;
    defaultOpen?: boolean;
    forceMount?: boolean;
    disabled?: boolean;
    preview?: View;
    onOpenChange?: (open: boolean) => void;
    class?: string;
    className?: string;
    children?: View;
  },
  ctx: Ctx,
) {
  const panelId = `blokd-col-${++colSeq}`;
  let internalOpen = props.defaultOpen ?? false;

  for (props of ctx) {
    const isControlled = props.open !== undefined;
    const isOpen = isControlled ? Boolean(props.open) : internalOpen;

    const toggle = () => {
      if (props.disabled) return;
      const next = !isOpen;
      if (!isControlled) {
        internalOpen = next;
        ctx.refresh();
      }
      props.onOpenChange?.(next);
    };

    yield (
      <div
        data-slot="collapsible"
        data-state={isOpen ? 'open' : 'closed'}
        data-disabled={props.disabled ? '' : undefined}
        class={[colScope, props.class, props.className].filter(Boolean).join(' ')}
      >
        <div class="col-head">
          {props.title ? <span class="col-title">{props.title}</span> : <span />}
          <button
            type="button"
            class="col-toggle"
            disabled={props.disabled}
            aria-expanded={isOpen}
            aria-controls={panelId}
            aria-label={isOpen ? 'Collapse section' : 'Expand section'}
            onClick={toggle}
          >
            <Icon icon={ChevronsUpDown} size={15} />
          </button>
        </div>
        {props.preview ?? null}
        {isOpen || props.forceMount ? (
          <div id={panelId} data-slot="collapsible-content" class="col-body" hidden={!isOpen}>
            {props.children}
          </div>
        ) : null}
      </div>
    );
  }
}
