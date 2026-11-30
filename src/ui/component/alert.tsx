import '../theme.css';
import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from '@lucide/icons';
import { scope, type Ctx, type View } from '@fierst/blokd';
import { Icon } from './icon';

const alertScope = scope`
  :scope {
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
    padding: 0.9rem 1.05rem;
    border-radius: var(--blokd-radius-md);
    border: 1px solid var(--blokd-outline-variant);
    background: var(--blokd-surface-low);
    color: var(--blokd-on-surface);
    font-family: var(--blokd-font-sans);
    transition: border-radius var(--blokd-dur-fast) var(--blokd-ease-motion);
  }
  :scope.tone-info {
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
  :scope.is-banner {
    border-radius: 0;
    border-left: none;
    border-right: none;
    align-items: center;
    padding: 0.7rem 1rem;
  }
  .lead-icon {
    margin-top: 2px;
    display: inline-flex;
    flex-shrink: 0;
  }
  .body {
    flex: 1;
    min-width: 0;
    display: grid;
    gap: 0.2rem;
  }
  .title {
    margin: 0;
    font-size: 0.92rem;
    font-weight: 650;
    letter-spacing: -0.01em;
  }
  .desc {
    margin: 0;
    font-size: 0.85rem;
    opacity: 0.9;
    line-height: 1.45;
  }
  .actions {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin-top: 0.35rem;
  }
  .dismiss {
    border: none;
    background: transparent;
    color: currentColor;
    opacity: 0.7;
    cursor: pointer;
    padding: 0.25rem;
    border-radius: var(--blokd-radius-xs);
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
    touch-action: manipulation;
  }
  .dismiss:hover { opacity: 1; background: var(--blokd-surface-accent); }
`;

const callout = scope`
  :scope { position:relative; display:grid; width:100%; grid-template-columns:0 minmax(0,1fr); align-items:start; row-gap:.125rem; padding:.5rem .625rem; border:1px solid var(--blokd-border); border-radius:.625rem; background:var(--blokd-surface); color:var(--blokd-on-surface); font:.875rem/1.25rem var(--blokd-font-sans); }
  :scope:has(>svg) { grid-template-columns:1rem minmax(0,1fr); column-gap:.5rem; }
  :scope > svg { grid-column:1; grid-row:1 / span 2; width:1rem; height:1rem; translate:0 .125rem; }
  [data-slot="alert-title"],[data-slot="alert-description"] { grid-column:2; min-width:0; }
  [data-slot="alert-title"] { font-weight:500; }
  [data-slot="alert-description"] { color:var(--blokd-on-surface-muted); text-wrap:balance; }
  @media(min-width:768px) { [data-slot="alert-description"] { text-wrap:pretty; } }
  [data-slot="alert-title"] a,[data-slot="alert-description"] a { text-decoration:underline; text-underline-offset:3px; }
  [data-slot="alert-description"] p { margin:0; }
  [data-slot="alert-description"] p:not(:last-child) { margin-block-end:1rem; }
  :scope:has(>[data-slot="alert-action"]) { padding-inline-end:4.5rem; }
  [data-slot="alert-action"] { position:absolute; inset-block-start:.5rem; inset-inline-end:.5rem; }
  :scope[data-variant="destructive"], :scope[data-variant="destructive"] [data-slot="alert-description"] { color:var(--blokd-danger-text); }
`;
type Part = { children?: View; class?: string; [attribute: string]: unknown };
export function AlertTitle({ children, ...props }: Part) {
  return (
    <div {...props} data-slot="alert-title">
      {children}
    </div>
  );
}
export function AlertDescription({ children, ...props }: Part) {
  return (
    <div {...props} data-slot="alert-description">
      {children}
    </div>
  );
}
export function AlertAction({ children, ...props }: Part) {
  return (
    <div {...props} data-slot="alert-action">
      {children}
    </div>
  );
}

export type AlertTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

const TONE_ICONS = {
  neutral: Info,
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: AlertCircle,
};

export function* Alert(
  props: Part & {
    variant?: 'default' | 'destructive';
    tone?: AlertTone;
    title?: string;
    description?: string;
    action?: View;
    dismissible?: boolean;
    banner?: boolean;
    onDismiss?: () => void;
    class?: string;
    children?: View;
  },
  ctx: Ctx,
) {
  let dismissed = false;

  for (props of ctx) {
    if (dismissed) {
      yield null;
      continue;
    }

    const {
      variant = 'default',
      tone: legacyTone,
      title,
      description,
      action,
      dismissible,
      banner,
      onDismiss,
      class: extraClass,
      children,
      ...attrs
    } = props;
    if (!(legacyTone || title || description || action || dismissible || banner)) {
      yield (
        <div
          role="alert"
          {...attrs}
          data-slot="alert"
          data-variant={variant}
          class={[callout, extraClass].filter(Boolean).join(' ')}
        >
          {children}
        </div>
      );
      continue;
    }
    const tone = props.tone ?? 'neutral';
    const role = tone === 'danger' || tone === 'warning' ? 'alert' : 'status';

    yield (
      <div
        role={role}
        class={[alertScope, `tone-${tone}`, props.banner ? 'is-banner' : '', props.class]
          .filter(Boolean)
          .join(' ')}
      >
        <span class="lead-icon" aria-hidden="true">
          <Icon icon={TONE_ICONS[tone]} size={18} />
        </span>
        <div class="body">
          {props.title ? <p class="title">{props.title}</p> : null}
          {props.description ? <p class="desc">{props.description}</p> : null}
          {props.children ? <div class="desc">{props.children}</div> : null}
          {props.action ? <div class="actions">{props.action}</div> : null}
        </div>
        {props.dismissible ? (
          <button
            type="button"
            class="dismiss"
            aria-label="Dismiss notification"
            onClick={() => {
              dismissed = true;
              onDismiss?.();
            }}
          >
            <Icon icon={X} size={16} />
          </button>
        ) : null}
      </div>
    );
  }
}

export function Banner(props: {
  tone?: AlertTone;
  title?: string;
  description?: string;
  action?: View;
  dismissible?: boolean;
  onDismiss?: () => void;
  class?: string;
  children?: View;
}) {
  return <Alert {...props} banner />;
}
