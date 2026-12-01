import '../theme.css';
import { LoaderCircle } from '@lucide/icons';
import { scope, type View } from '@fierst/blokd';
import { Slot, type SlotRenderFn } from '../primitive/slot';
import { Icon } from './icon';

const btnScope = scope`
  :scope {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.45rem;
    font-family: var(--blokd-font-sans);
    font-weight: 500;
    line-height: 1;
    border-radius: var(--blokd-radius-control);
    border: 1px solid transparent;
    cursor: pointer;
    user-select: none;
    text-decoration: none;
    white-space: nowrap;
    touch-action: manipulation;
    transition:
      background-color var(--blokd-dur-fast) var(--blokd-ease-standard),
      border-color var(--blokd-dur-fast) var(--blokd-ease-standard),
      color var(--blokd-dur-fast) var(--blokd-ease-standard),
      box-shadow var(--blokd-dur-fast) var(--blokd-ease-standard),
      transform var(--blokd-dur-fast) var(--blokd-ease-motion);
  }
  :scope:focus-visible { outline: 2px solid var(--blokd-focus-color); outline-offset: 2px; }

  :scope:disabled { opacity: 0.5; pointer-events: none; }

  :scope { flex-shrink:0; gap:.5rem; height:2.25rem; padding:0 1rem; border-radius:var(--blokd-radius-sm); font-size:.875rem; line-height:1.25rem; }
  :scope:has(>svg) { padding-inline:.75rem; }
  :scope svg { flex-shrink:0; pointer-events:none; }
  :scope.sz-xs { height:1.5rem; padding-inline:.5rem; font-size:.75rem; gap:.25rem; }
  :scope.sz-xs:has(>svg) { padding-inline:.375rem; }
  :scope.sz-sm { height:2rem; padding-inline:.75rem; gap:.375rem; }
  :scope.sz-sm:has(>svg) { padding-inline:.625rem; }
  :scope.sz-lg { height:2.5rem; padding-inline:1.5rem; }
  :scope.sz-lg:has(>svg) { padding-inline:1rem; }
  :scope[data-size^="icon"] { aspect-ratio:1; padding:0; }
  :scope.sz-icon-xs { height:1.5rem; }
  :scope.sz-icon-sm { height:2rem; }
  :scope.sz-icon-lg { height:2.5rem; }
  :scope.v-default, :scope.v-primary {
    background: var(--blokd-primary);
    color: var(--blokd-on-primary);
    box-shadow: var(--blokd-shadow-xs);
  }
  :scope.v-default:hover, :scope.v-primary:hover { background: var(--blokd-primary-hover); color: var(--blokd-on-primary-hover, var(--blokd-on-primary)); }

  :scope.v-secondary {
    background: var(--blokd-surface-muted);
    color: var(--blokd-on-surface);
  }
  :scope.v-secondary:hover { background: var(--blokd-surface-accent); }

  :scope.v-outline {
    background: var(--blokd-surface);
    color: var(--blokd-on-surface);
    border-color: var(--blokd-input-border);
    box-shadow: var(--blokd-shadow-xs);
  }
  :scope.v-outline:hover {
    background: var(--blokd-surface-muted);
    border-color: var(--blokd-border-strong);
  }

  :scope.v-ghost {
    background: transparent;
    color: var(--blokd-on-surface);
  }
  :scope.v-ghost:hover { background: var(--blokd-surface-muted); }

  :scope.v-destructive {
    background: var(--blokd-danger);
    color: var(--blokd-on-danger);
    box-shadow: var(--blokd-shadow-xs);
  }
  :scope.v-destructive:hover { background: var(--blokd-danger-hover); color: var(--blokd-on-danger-hover, var(--blokd-on-danger)); }

  :scope.v-link {
    background: transparent;
    color: var(--blokd-primary);


  }
  :scope.v-link:hover { text-decoration: underline; text-underline-offset: 4px; }
`;

const groupScope = scope`
  :scope { display:inline-flex; align-items:stretch; max-width:100%; width:fit-content; }
  :scope[data-orientation="vertical"] { flex-direction:column; }
  :scope:has(> [data-slot="button-group"]) { gap:.5rem; }
  :scope[data-orientation="horizontal"] > :not([data-slot="button-group"]):not([popover]):not(:first-child) { margin-inline-start:-1px; border-start-start-radius:0; border-end-start-radius:0; }
  :scope[data-orientation="horizontal"] > :not([data-slot="button-group"]):not([popover]):not(:last-child):not(:has(+ [popover]:last-child)) { border-start-end-radius:0; border-end-end-radius:0; }
  :scope[data-orientation="vertical"] > :not(:first-child) { margin-block-start:-1px; border-start-start-radius:0; border-start-end-radius:0; }
  :scope[data-orientation="vertical"] > :not(:last-child) { border-end-start-radius:0; border-end-end-radius:0; }
  :scope > :focus-within { position:relative; z-index:1; }
`;

export type ButtonVariant =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'destructive'
  | 'link';
export type ButtonSize =
  | 'xs'
  | 'sm'
  | 'default'
  | 'md'
  | 'lg'
  | 'icon'
  | 'icon-xs'
  | 'icon-sm'
  | 'icon-lg';

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  asChild?: boolean;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  class?: string;
  className?: string;
  children?: View | SlotRenderFn;
  [key: string]: any;
}

export function Button({
  variant = 'default',
  size = 'default',
  loading = false,
  disabled = false,
  asChild = false,
  href,
  type = 'button',
  class: extraClass,
  className,
  children,
  ...rest
}: ButtonProps) {
  const cls = [btnScope, `v-${variant}`, `sz-${size}`, extraClass, className]
    .filter(Boolean)
    .join(' ');
  const isDisabled = disabled || loading;

  if (asChild) {
    return (
      <Slot
        data-slot="button"
        data-size={size}
        data-variant={variant}
        aria-disabled={isDisabled ? true : undefined}
        {...rest}
        class={cls}
      >
        {children}
      </Slot>
    );
  }

  if (href !== undefined) {
    return (
      <a
        data-slot="button"
        data-size={size}
        data-variant={variant}
        {...rest}
        href={isDisabled ? undefined : href}
        aria-disabled={isDisabled ? true : undefined}
        tabIndex={isDisabled ? -1 : rest.tabIndex}
        class={cls}
      >
        {loading ? <Icon icon={LoaderCircle} size={15} spin /> : null}
        {children as View}
      </a>
    );
  }

  return (
    <button
      data-slot="button"
      data-size={size}
      data-variant={variant}
      {...rest}
      type={type}
      class={cls}
      disabled={isDisabled}
      aria-busy={loading}
    >
      {loading ? <Icon icon={LoaderCircle} size={15} spin /> : null}
      {children as View}
    </button>
  );
}

export function ButtonGroup({
  label,
  children,
  orientation = 'horizontal',
  class: extraClass,
  ...attributes
}: {
  label?: string;
  children?: View;
  orientation?: 'horizontal' | 'vertical';
  class?: string;
  [attribute: string]: unknown;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      {...attributes}
      data-slot="button-group"
      data-orientation={orientation}
      class={[groupScope, extraClass].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  );
}
