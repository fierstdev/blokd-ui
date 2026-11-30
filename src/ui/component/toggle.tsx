import '../theme.css';
import { TogglePrimitive, type TogglePrimitiveProps } from '../primitive/toggle';
import { scope, type Ctx, type View } from '@fierst/blokd';

const toggleScope = scope`
  :scope {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    height: 2.25rem;
    min-width: 2.25rem;
    padding: 0 0.5rem;
    border-radius: var(--blokd-radius-control);
    border: 1px solid transparent;
    background: transparent;
    color: var(--blokd-on-surface);
    font-family: var(--blokd-font-sans);
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    touch-action: manipulation;
    transition:
      background-color var(--blokd-dur-fast) var(--blokd-ease-standard),
      border-color var(--blokd-dur-fast) var(--blokd-ease-standard),
      color var(--blokd-dur-fast) var(--blokd-ease-standard);
  }
  :scope.sz-sm { height: 2rem; min-width: 2rem; padding: 0 0.375rem; }
  :scope.sz-lg { height: 2.5rem; min-width: 2.5rem; padding: 0 0.625rem; }
  :scope.v-outline { border-color: var(--blokd-border); box-shadow: var(--blokd-shadow-xs); }
  :scope:hover:not(:disabled) { background: var(--blokd-surface-muted); color: var(--blokd-on-surface); }
  :scope:focus-visible { outline: none; box-shadow: var(--blokd-focus-ring); }
  :scope:disabled { opacity: 0.45; pointer-events: none; }
  :scope[data-state="on"] {
    background: var(--blokd-surface-muted);
    color: var(--blokd-on-surface);

  }
`;

const tgGroupScope = scope`
  :scope {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    padding: 3px;
    border-radius: var(--blokd-radius-control);
    border: 1px solid var(--blokd-border);
    background: var(--blokd-surface);
  }
`;

export function Toggle({
  variant = 'default',
  size = 'default',
  label,
  class: extraClass,
  ...props
}: TogglePrimitiveProps & {
  variant?: 'default' | 'outline';
  size?: 'default' | 'md' | 'sm' | 'lg';
  label?: string;
}) {
  return (
    <TogglePrimitive
      aria-label={label}
      {...props}
      data-slot="toggle"
      class={[toggleScope, 'v-' + variant, 'sz-' + size, extraClass].filter(Boolean).join(' ')}
    />
  );
}

export interface ToggleOption {
  value: string;
  label: string;
  content: View;
  disabled?: boolean;
}

export function* ToggleGroup(
  props: {
    type?: 'single' | 'multiple';
    options: readonly ToggleOption[];
    value?: string | readonly string[];
    defaultValue?: string | readonly string[];
    size?: 'sm' | 'md';
    label?: string;
    onChange?: (value: any) => void;
    class?: string;
  },
  ctx: Ctx,
) {
  const mode = props.type ?? 'single';
  let internal: string[] = Array.isArray(props.defaultValue)
    ? [...props.defaultValue]
    : typeof props.defaultValue === 'string'
      ? [props.defaultValue]
      : [];

  for (props of ctx) {
    const isControlled = props.value !== undefined;
    const selected: string[] = isControlled
      ? Array.isArray(props.value)
        ? [...props.value]
        : typeof props.value === 'string' && props.value
          ? [props.value]
          : []
      : internal;

    const handleToggle = (val: string) => {
      let next: string[];
      if (mode === 'single') {
        next = selected.includes(val) ? [] : [val];
        if (!isControlled) internal = next;
        props.onChange?.(next[0] ?? '');
      } else {
        next = selected.includes(val) ? selected.filter((v) => v !== val) : [...selected, val];
        if (!isControlled) internal = next;
        props.onChange?.(next);
      }
    };

    yield (
      <div
        role="group"
        aria-label={props.label ?? 'Toggle options'}
        class={[tgGroupScope, props.class].filter(Boolean).join(' ')}
      >
        {props.options.map((opt) => (
          <Toggle
            key={opt.value}
            size={props.size ?? 'sm'}
            label={opt.label}
            disabled={opt.disabled}
            pressed={selected.includes(opt.value)}
            onPressedChange={() => handleToggle(opt.value)}
          >
            {opt.content}
          </Toggle>
        ))}
      </div>
    );
  }
}
