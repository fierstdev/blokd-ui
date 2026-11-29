import './theme.css';
import { scope, type View } from '@fierst/blokd';

const badgeScope = scope`
  :scope {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.15rem 0.55rem;
    border-radius: var(--blokd-radius-badge);
    font-family: var(--blokd-font-sans);
    font-size: 0.75rem;
    font-weight: 500;
    line-height: 1.35;
    border: 1px solid transparent;
    white-space: nowrap;
  }
  :scope.tone-neutral {
    background: var(--blokd-surface-muted);
    color: var(--blokd-on-surface-muted);
    border-color: var(--blokd-border);
  }
  :scope.tone-primary {
    background: var(--blokd-primary-subtle);
    color: var(--blokd-on-primary-subtle);
    border-color: var(--blokd-primary-border);
  }
  :scope.tone-success {
    background: var(--blokd-success-subtle);
    color: var(--blokd-on-success-subtle);
    border-color: var(--blokd-success-border);
  }
  :scope.tone-warning {
    background: var(--blokd-warning-subtle);
    color: var(--blokd-on-warning-subtle);
    border-color: var(--blokd-warning-border);
  }
  :scope.tone-danger {
    background: var(--blokd-danger-subtle);
    color: var(--blokd-on-danger-subtle);
    border-color: var(--blokd-danger-border);
  }
  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }
`;

export type BadgeTone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger';

export function Badge({
  tone = 'neutral',
  dot = false,
  class: extraClass,
  children,
  ...rest
}: {
  tone?: BadgeTone;
  dot?: boolean;
  class?: string;
  children?: View;
  [key: string]: any;
}) {
  return (
    <span {...rest} class={[badgeScope, `tone-${tone}`, extraClass].filter(Boolean).join(' ')}>
      {dot ? <span class="dot" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
