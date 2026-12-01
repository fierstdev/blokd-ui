import '../theme.css';
import { scope, type Ctx, type View } from '@fierst/blokd';
import { createStrictContext } from '../primitive/context';
import { createControllableState, type ControllableState } from '../primitive/controllable';
import { HiddenFormInput } from '../primitive/form-control';
import { rovingFocus } from '../primitive/roving-focus';

interface RadioGroupContextValue {
  uid: string;
  state: ControllableState<string>;
  disabled: () => boolean;
  name: () => string | undefined;
}

let rgSeq = 0;

const [provideRadioGroup, useRadioGroup] =
  createStrictContext<RadioGroupContextValue>('RadioGroup');

const groupScope = scope`
  :scope {
    display: grid;
    gap: 0.65rem;
    font-family: var(--blokd-font-sans);
  }
  :scope[data-orientation="horizontal"] {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.85rem 1.25rem;
  }
`;

const itemScope = scope`
  :scope {
    aspect-ratio: 1;
    width: 1rem;
    height: 1rem;
    padding: 0;
    margin: 0;
    border-radius: 9999px;
    border: 1.5px solid var(--blokd-input-border);
    background: var(--blokd-surface);
    color: var(--blokd-primary);
    box-shadow: var(--blokd-shadow-xs);
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
    cursor: pointer;
    transition: border-color var(--blokd-dur-fast), box-shadow var(--blokd-dur-fast);
  }
  :scope[data-state="checked"] {
    border-color: var(--blokd-primary);
  }
  :scope:focus-visible {
    outline: none;
    box-shadow: var(--blokd-focus-ring);
  }
  :scope:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  .indicator {
    width: 0.5rem;
    height: 0.5rem;
    border-radius: 9999px;
    background: var(--blokd-primary);
  }
`;

const rowScope = scope`
  :scope {
    display: flex;
    align-items: flex-start;
    gap: 0.55rem;
  }
  .rg-text {
    display: grid;
    gap: 0.1rem;
  }
  .rg-label {
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--blokd-on-surface);
    cursor: pointer;
    line-height: 1.25;
  }
  .rg-desc {
    font-size: 0.78rem;
    color: var(--blokd-on-surface-muted);
    line-height: 1.35;
  }
`;

export interface RadioGroupOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onChange?: (value: string) => void;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  orientation?: 'vertical' | 'horizontal';
  dir?: 'ltr' | 'rtl';
  loop?: boolean;
  options?: readonly RadioGroupOption[];
  class?: string;
  className?: string;
  children?: View;
  [attribute: string]: unknown;
}

export function* RadioGroup(props: RadioGroupProps, ctx: Ctx<RadioGroupProps>) {
  const state = createControllableState<string>({
    prop: () => props.value,
    defaultProp: props.defaultValue ?? '',
    onChange: (next) => {
      props.onValueChange?.(next);
      props.onChange?.(next);
    },
    caller: 'RadioGroup',
  });

  let rootEl: HTMLDivElement | null = null;
  let disposeRoving: (() => void) | null = null;
  const uid = `blokd-rg-${++rgSeq}`;

  provideRadioGroup({
    uid,
    state,
    disabled: () => Boolean(props.disabled),
    name: () => props.name,
  });

  ctx.onCleanup(() => {
    disposeRoving?.();
    disposeRoving = null;
  });

  return () => {
    const orientation = props.orientation ?? 'vertical';
    const current = state();

    ctx.afterRender(() => {
      if (rootEl && !disposeRoving) {
        disposeRoving = rovingFocus(() => rootEl, {
          orientation: 'both',
          dir: () => props.dir ?? 'ltr',
          loop: props.loop ?? true,
          onTabStopChange: (el) => {
            const val = el.getAttribute('data-value');
            if (val !== null && document.activeElement === el) {
              state.set(val);
            }
          },
        });
      }
    });

    const {
      value: _v,
      defaultValue: _dv,
      onValueChange: _ovc,
      onChange: _oc,
      name,
      required,
      disabled,
      orientation: _or,
      dir,
      loop: _loop,
      options,
      class: extraClass,
      className,
      children,
      ...rest
    } = props;

    return (
      <div
        {...rest}
        ref={(el: HTMLDivElement | null) => {
          rootEl = el;
        }}
        role="radiogroup"
        dir={dir}
        aria-required={required ? true : undefined}
        data-slot="radio-group"
        data-orientation={orientation}
        class={[groupScope, extraClass, className].filter(Boolean).join(' ')}
      >
        {options
          ? options.map((opt) => (
              <label
                key={opt.value}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  cursor: opt.disabled || disabled ? 'not-allowed' : 'pointer',
                }}
              >
                <RadioGroupItem value={opt.value} aria-label={opt.label} disabled={opt.disabled} />
                <span>{opt.label}</span>
              </label>
            ))
          : children}
        <HiddenFormInput
          name={name}
          value={current}
          disabled={disabled}
          required={required}
          onReset={() => state.reset()}
        />
      </div>
    );
  };
}

export interface RadioGroupItemProps {
  value: string;
  id?: string;
  label?: string;
  description?: string;
  disabled?: boolean;
  class?: string;
  className?: string;
  [attribute: string]: unknown;
}

export function RadioGroupItem(props: RadioGroupItemProps): View {
  const group = useRadioGroup('RadioGroupItem');
  const { value, id, label, description, disabled, class: extraClass, className, ...rest } = props;
  const isDisabled = Boolean(disabled || group.disabled());
  const checked = group.state() === value;
  const itemId = id ?? `${group.uid}-${value.replace(/[^a-zA-Z0-9_-]/g, '_')}`;
  const labelId = label ? `${itemId}-label` : undefined;
  const descId = description ? `${itemId}-desc` : undefined;

  const control = (
    <button
      {...rest}
      id={itemId}
      type="button"
      role="radio"
      aria-checked={checked}
      aria-labelledby={rest['aria-labelledby'] ?? labelId}
      aria-describedby={rest['aria-describedby'] ?? descId}
      data-slot="radio-group-item"
      data-roving-item=""
      data-value={value}
      data-state={checked ? 'checked' : 'unchecked'}
      data-disabled={isDisabled ? '' : undefined}
      disabled={isDisabled}
      class={[itemScope, extraClass, className].filter(Boolean).join(' ')}
      onClick={() => {
        if (!isDisabled) group.state.set(value);
      }}
    >
      {checked ? (
        <span data-slot="radio-group-indicator" class="indicator" aria-hidden="true" />
      ) : null}
    </button>
  );

  if (!label && !description) {
    return control;
  }

  return (
    <div class={rowScope}>
      {control}
      <div class="rg-text">
        {label ? (
          <label id={labelId} for={itemId} class="rg-label">
            {label}
          </label>
        ) : null}
        {description ? (
          <span id={descId} class="rg-desc">
            {description}
          </span>
        ) : null}
      </div>
    </div>
  );
}
