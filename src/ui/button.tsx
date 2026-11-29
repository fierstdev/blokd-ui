import './theme.css';
import { LoaderCircle } from '@lucide/icons';
import { scope, type View } from '@fierst/blokd';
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
  :scope:focus-visible { outline: none; box-shadow: var(--blokd-focus-ring); }
  :scope:active:not(:disabled) { transform: scale(0.98); }
  :scope:disabled { opacity: 0.5; pointer-events: none; }

  /* Proven shadcn / TailwindUI control heights */
  :scope.sz-sm { height: var(--blokd-control-sm); padding: 0 0.75rem; font-size: 0.8125rem; }
  :scope.sz-md { height: var(--blokd-control-md); padding: 0 1rem; font-size: 0.875rem; }
  :scope.sz-lg { height: var(--blokd-control-lg); padding: 0 1.25rem; font-size: 0.9375rem; }
  :scope.sz-icon { height: var(--blokd-control-md); width: var(--blokd-control-md); padding: 0; }

  :scope.v-primary {
    background: var(--blokd-primary);
    color: var(--blokd-on-primary);
    box-shadow: var(--blokd-shadow-xs);
  }
  :scope.v-primary:hover { background: var(--blokd-primary-hover); }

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
  :scope.v-destructive:hover { background: var(--blokd-danger-hover); }

  :scope.v-link {
    background: transparent;
    color: var(--blokd-primary);
    padding-left: 0.25rem;
    padding-right: 0.25rem;
  }
  :scope.v-link:hover { text-decoration: underline; text-underline-offset: 4px; }
`;

const groupScope = scope`
  :scope {
    display: inline-flex;
    align-items: center;
    max-width: 100%;
    overflow-x: auto;
    scrollbar-width: none;
  }
  :scope::-webkit-scrollbar { display: none; }
  :scope > button:not(:first-child) {
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
    margin-left: -1px;
  }
  :scope > button:not(:last-child) {
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }
  :scope > button:focus-visible { position: relative; z-index: 1; }
`;

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  class?: string;
  children?: View;
  [key: string]: any;
}

export function Button({
  variant = 'outline',
  size = 'md',
  loading = false,
  disabled = false,
  type = 'button',
  class: extraClass,
  children,
  ...rest
}: ButtonProps) {
  const cls = [btnScope, `v-${variant}`, `sz-${size}`, extraClass].filter(Boolean).join(' ');
  return (
    <button {...rest} type={type} class={cls} disabled={disabled || loading} aria-busy={loading}>
      {loading ? <Icon icon={LoaderCircle} size={15} spin /> : null}
      {children}
    </button>
  );
}

export function ButtonGroup(props: { class?: string; children?: View; label?: string }) {
  return (
    <div
      role="group"
      aria-label={props.label}
      class={[groupScope, props.class].filter(Boolean).join(' ')}
    >
      {props.children}
    </div>
  );
}
