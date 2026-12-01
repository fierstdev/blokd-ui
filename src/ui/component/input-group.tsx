import '../theme.css';
import { scope, type View } from '@fierst/blokd';
import { Button, type ButtonProps } from './button';

const groupScope = scope`
  :scope {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
    min-width: 0;
    min-height: 2.25rem;
    border: 1px solid var(--blokd-input-border);
    border-radius: var(--blokd-radius-control);
    background: var(--blokd-surface);
    box-shadow: var(--blokd-shadow-xs);
    transition: border-color var(--blokd-dur-fast), box-shadow var(--blokd-dur-fast);
  }
  :scope:has(> textarea) {
    height: auto;
    align-items: stretch;
    flex-direction: column;
  }
  :scope:focus-within {
    border-color: var(--blokd-focus-color);
    box-shadow: var(--blokd-focus-ring);
  }
  :scope:has([aria-invalid="true"]) {
    border-color: var(--blokd-danger);
  }
  :scope:has(> input:disabled) {
    opacity: 0.5;
  }
  [data-slot="input-group-control"] {
    flex: 1;
    min-width: 0;
    width: 100%;
    border: 0;
    outline: 0;
    background: transparent;
    color: var(--blokd-on-surface);
    font: inherit;
    font-size: 0.875rem;
    padding: 0.42rem 0.75rem;
  }
  textarea[data-slot="input-group-control"] {
    resize: vertical;
    min-height: 4.5rem;
    padding: 0.6rem 0.75rem;
  }
  [data-slot="input-group-addon"] {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    padding-inline: 0.65rem;
    color: var(--blokd-on-surface-muted);
    font-size: 0.84rem;
    user-select: none;
    cursor: text;
  }
  [data-slot="input-group-addon"][data-align="block-end"] {
    justify-content: space-between;
    padding: 0.4rem 0.6rem;
    border-top: 1px solid var(--blokd-border);
  }
  [data-slot="input-group-text"] {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    color: var(--blokd-on-surface-muted);
    font-size: 0.84rem;
  }
`;

type GroupPart = {
  class?: string;
  className?: string;
  children?: View;
  [attribute: string]: unknown;
};

export function InputGroup({ class: cls, className, children, ...rest }: GroupPart): View {
  return (
    <div
      role="group"
      {...rest}
      data-slot="input-group"
      class={[groupScope, cls, className].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  );
}

export function InputGroupAddon({
  align = 'inline-start',
  class: cls,
  className,
  children,
  ...rest
}: GroupPart & {
  align?: 'inline-start' | 'inline-end' | 'block-start' | 'block-end';
}): View {
  return (
    <div
      {...rest}
      data-slot="input-group-addon"
      data-align={align}
      class={[cls, className].filter(Boolean).join(' ') || undefined}
      onClick={(e: MouseEvent) => {
        const target = e.target as HTMLElement | null;
        if (target?.closest('button, a, input, select, textarea')) return;
        const group = (e.currentTarget as HTMLElement).closest('[data-slot="input-group"]');
        group?.querySelector<HTMLElement>('[data-slot="input-group-control"]')?.focus();
      }}
    >
      {children}
    </div>
  );
}

export function InputGroupButton({
  size = 'xs',
  variant = 'ghost',
  type = 'button',
  ...props
}: ButtonProps): View {
  return (
    <Button {...props} type={type} size={size} variant={variant} data-slot="input-group-button" />
  );
}

export function InputGroupText({ class: cls, className, children, ...rest }: GroupPart): View {
  return (
    <span
      {...rest}
      data-slot="input-group-text"
      class={[cls, className].filter(Boolean).join(' ') || undefined}
    >
      {children}
    </span>
  );
}

export function InputGroupInput({
  class: cls,
  className,
  value,
  defaultValue,
  ...rest
}: GroupPart & {
  type?: string;
  placeholder?: string;
  value?: string | number;
  defaultValue?: string | number;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  readOnly?: boolean;
}): View {
  return (
    <input
      {...rest}
      value={value ?? defaultValue}
      data-slot="input-group-control"
      class={[cls, className].filter(Boolean).join(' ') || undefined}
      ref={(el: HTMLInputElement | null) => {
        if (el && defaultValue !== undefined && el.defaultValue !== String(defaultValue)) {
          el.defaultValue = String(defaultValue);
        }
      }}
    />
  );
}

export function InputGroupTextarea({
  class: cls,
  className,
  value,
  defaultValue,
  ...rest
}: GroupPart & {
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  name?: string;
  rows?: number;
  disabled?: boolean;
  required?: boolean;
  readOnly?: boolean;
}): View {
  return (
    <textarea
      {...rest}
      value={value ?? defaultValue}
      data-slot="input-group-control"
      class={[cls, className].filter(Boolean).join(' ') || undefined}
      ref={(el: HTMLTextAreaElement | null) => {
        if (el && defaultValue !== undefined && el.defaultValue !== defaultValue) {
          el.defaultValue = defaultValue;
        }
      }}
    />
  );
}
