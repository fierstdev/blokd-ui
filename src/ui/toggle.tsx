import './theme.css';
import { scope, type Ctx, type View } from '@fierst/blokd';

const toggleScope = scope`
  :scope {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    height: var(--blokd-control-md);
    min-width: var(--blokd-control-md);
    padding: 0 0.65rem;
    border-radius: var(--blokd-radius-control);
    border: 1px solid transparent;
    background: transparent;
    color: var(--blokd-on-surface-muted);
    font-family: var(--blokd-font-sans);
    font-size: 0.84rem;
    font-weight: 500;
    cursor: pointer;
    touch-action: manipulation;
    transition:
      background-color var(--blokd-dur-fast) var(--blokd-ease-standard),
      border-color var(--blokd-dur-fast) var(--blokd-ease-standard),
      color var(--blokd-dur-fast) var(--blokd-ease-standard);
  }
  :scope.sz-sm { height: var(--blokd-control-sm); min-width: var(--blokd-control-sm); padding: 0 0.5rem; font-size: 0.8rem; }
  :scope.v-outline { border-color: var(--blokd-border); background: var(--blokd-surface); }
  :scope:hover:not(:disabled) { background: var(--blokd-surface-muted); color: var(--blokd-on-surface); }
  :scope:focus-visible { outline: none; box-shadow: var(--blokd-focus-ring); }
  :scope:disabled { opacity: 0.45; pointer-events: none; }
  :scope.is-pressed {
    background: var(--blokd-primary-subtle);
    color: var(--blokd-on-primary-subtle);
    border-color: var(--blokd-primary-border);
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

export function* Toggle(
  props: {
    pressed?: boolean;
    defaultPressed?: boolean;
    variant?: 'default' | 'outline';
    size?: 'sm' | 'md';
    disabled?: boolean;
    label?: string;
    onPressedChange?: (pressed: boolean) => void;
    class?: string;
    children?: View;
  },
  ctx: Ctx,
) {
  let internal = props.defaultPressed ?? false;

  for (props of ctx) {
    const isControlled = props.pressed !== undefined;
    const isPressed = isControlled ? Boolean(props.pressed) : internal;

    const click = () => {
      if (props.disabled) return;
      const next = !isPressed;
      if (!isControlled) internal = next;
      props.onPressedChange?.(next);
    };

    yield (
      <button
        type="button"
        aria-pressed={isPressed}
        aria-label={props.label}
        disabled={props.disabled}
        class={[
          toggleScope,
          props.variant === 'outline' ? 'v-outline' : '',
          props.size === 'sm' ? 'sz-sm' : '',
          props.class,
        ]
          .filter(Boolean)
          .join(' ')}
        class:is-pressed={isPressed}
        onClick={click}
      >
        {props.children}
      </button>
    );
  }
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
