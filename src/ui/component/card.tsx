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

type CardPartProps = {
  class?: string;
  className?: string;
  children?: View;
  [attribute: string]: unknown;
};

export function CardHeader({ class: cls, className, children, ...props }: CardPartProps) {
  return (
    <div
      {...props}
      data-slot="card-header"
      class={['card-header', cls, className].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  );
}

export function CardTitle({
  as = 'div',
  class: cls,
  className,
  children,
  ...props
}: CardPartProps & { as?: 'div' | 'h1' | 'h2' | 'h3' | 'h4' }) {
  const classes = ['card-title', cls, className].filter(Boolean).join(' ');
  if (as === 'h1')
    return (
      <h1 {...props} data-slot="card-title" class={classes}>
        {children}
      </h1>
    );
  if (as === 'h2')
    return (
      <h2 {...props} data-slot="card-title" class={classes}>
        {children}
      </h2>
    );
  if (as === 'h3')
    return (
      <h3 {...props} data-slot="card-title" class={classes}>
        {children}
      </h3>
    );
  if (as === 'h4')
    return (
      <h4 {...props} data-slot="card-title" class={classes}>
        {children}
      </h4>
    );
  return (
    <div {...props} data-slot="card-title" class={classes}>
      {children}
    </div>
  );
}

export function CardDescription({ class: cls, className, children, ...props }: CardPartProps) {
  return (
    <p
      {...props}
      data-slot="card-description"
      class={['card-desc', cls, className].filter(Boolean).join(' ')}
    >
      {children}
    </p>
  );
}

export function CardAction({ class: cls, className, children, ...props }: CardPartProps) {
  return (
    <div
      {...props}
      data-slot="card-action"
      class={[cls, className].filter(Boolean).join(' ') || undefined}
    >
      {children}
    </div>
  );
}

export function CardContent({ class: cls, className, children, ...props }: CardPartProps) {
  return (
    <div
      {...props}
      data-slot="card-content"
      class={['card-content', cls, className].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  );
}

export function CardFooter({ class: cls, className, children, ...props }: CardPartProps) {
  return (
    <div
      {...props}
      data-slot="card-footer"
      class={['card-footer', cls, className].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  );
}

export function Card({
  variant = 'default',
  title,
  description,
  action,
  footer,
  headingAs = 'div',
  class: extraClass,
  className,
  children,
  ...rest
}: {
  variant?: CardVariant;
  title?: string;
  description?: string;
  action?: View;
  footer?: View;
  headingAs?: 'div' | 'h1' | 'h2' | 'h3' | 'h4';
  class?: string;
  className?: string;
  children?: View;
  [key: string]: any;
}) {
  const hasShorthand = Boolean(title || description || action || footer);
  return (
    <div
      data-slot="card"
      {...rest}
      class={[cardScope, `v-${variant}`, extraClass, className].filter(Boolean).join(' ')}
    >
      {title || description || action ? (
        <CardHeader>
          <div>
            {title ? <CardTitle as={headingAs}>{title}</CardTitle> : null}
            {description ? <CardDescription>{description}</CardDescription> : null}
          </div>
          {action ? <CardAction>{action}</CardAction> : null}
        </CardHeader>
      ) : null}
      {hasShorthand || !children ? <CardContent>{children}</CardContent> : children}
      {footer ? <CardFooter>{footer}</CardFooter> : null}
    </div>
  );
}
