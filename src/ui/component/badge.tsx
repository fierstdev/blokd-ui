import '../theme.css';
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
  :scope[data-variant] { justify-content:center; width:fit-content; flex-shrink:0; gap:.25rem; padding:.125rem .5rem; border-radius:9999px; line-height:1rem; text-decoration:none; }
  :scope[data-variant="default"] { background:var(--blokd-primary); color:var(--blokd-on-primary); }
  :scope[data-variant="secondary"] { background:var(--blokd-surface-muted); color:var(--blokd-on-surface); }
  :scope[data-variant="destructive"] { background:var(--blokd-danger-subtle); color:var(--blokd-on-danger-subtle); }
  :scope[data-variant="outline"] { border-color:var(--blokd-border); }
  :scope[data-variant="link"] { color:var(--blokd-primary); }
  :scope[href][data-variant="link"]:hover { text-decoration:underline; }
  :scope[href][data-variant="default"]:hover { background:var(--blokd-primary-hover); color:var(--blokd-on-primary-hover); }
  :scope[href]:is([data-variant="outline"],[data-variant="ghost"],[data-variant="secondary"]):hover { background:var(--blokd-surface-accent); }
  :scope:focus-visible { outline:2px solid var(--blokd-focus-color); outline-offset:2px; }
  :scope > svg { width:.75rem; height:.75rem; }
  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }
`;

export type BadgeTone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger';

export function Badge({
  tone,
  variant = 'default',
  href,
  dot = false,
  class: extraClass,
  children,
  ...rest
}: {
  tone?: BadgeTone;
  variant?: 'default' | 'secondary' | 'outline' | 'destructive' | 'ghost' | 'link';
  href?: string;
  dot?: boolean;
  class?: string;
  children?: View;
  [key: string]: any;
}) {
  const attributes = {
    ...rest,
    'data-slot': 'badge',
    'data-variant': tone ? undefined : variant,
    class: [badgeScope, tone && 'tone-' + tone, extraClass].filter(Boolean).join(' '),
  };
  const content = (
    <>
      {dot && <span class="dot" aria-hidden="true" />}
      {children}
    </>
  );
  return href !== undefined ? (
    <a {...attributes} href={href}>
      {content}
    </a>
  ) : (
    <span {...attributes}>{content}</span>
  );
}
