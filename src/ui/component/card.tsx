import '../theme.css';
import { scope, type View } from '@fierst/blokd';

const cardScope = scope`
  :scope {
    min-width: 0;
    display: flex;
    flex-direction: column;
    border-radius: var(--blokd-radius-lg);
    color: var(--blokd-on-surface);
    overflow: hidden;
  }
  :scope.v-default {
    background: var(--blokd-surface);
    border: 1px solid var(--blokd-border);
    box-shadow: var(--blokd-shadow-xs);
  }
  :scope.v-elevated {
    background: var(--blokd-surface);
    border: 1px solid var(--blokd-border);
    box-shadow: var(--blokd-shadow-md);
  }
  :scope.v-muted {
    background: var(--blokd-surface-muted);
    border: 1px solid var(--blokd-border);
  }
  .card-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
    padding: 1.25rem 1.25rem 0;
  }
  .card-title {
    margin: 0;
    font-family: var(--blokd-font-display);
    font-size: 0.98rem;
    font-weight: 600;
    letter-spacing: -0.015em;
    line-height: 1.35;
  }
  .card-desc {
    margin: 0.25rem 0 0;
    font-size: 0.84rem;
    color: var(--blokd-on-surface-muted);
    line-height: 1.45;
  }
  .card-content {
    padding: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
  }
  .card-footer {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 0.5rem;
    padding: 0.85rem 1.25rem;
    background: var(--blokd-surface-muted);
    border-top: 1px solid var(--blokd-border);
  }
`;

export type CardVariant = 'default' | 'elevated' | 'muted';

export function Card({
  variant = 'default',
  title,
  description,
  action,
  footer,
  class: extraClass,
  children,
  ...rest
}: {
  variant?: CardVariant;
  title?: string;
  description?: string;
  action?: View;
  footer?: View;
  class?: string;
  children?: View;
  [key: string]: any;
}) {
  return (
    <div
      data-slot="card"
      {...rest}
      class={[cardScope, `v-${variant}`, extraClass].filter(Boolean).join(' ')}
    >
      {title || description || action ? (
        <div data-slot="card-header" class="card-header">
          <div>
            {title ? (
              <div data-slot="card-title" class="card-title">
                {title}
              </div>
            ) : null}
            {description ? (
              <p data-slot="card-description" class="card-desc">
                {description}
              </p>
            ) : null}
          </div>
          {action ?? null}
        </div>
      ) : null}
      <div data-slot="card-content" class="card-content">
        {children}
      </div>
      {footer ? (
        <div data-slot="card-footer" class="card-footer">
          {footer}
        </div>
      ) : null}
    </div>
  );
}
