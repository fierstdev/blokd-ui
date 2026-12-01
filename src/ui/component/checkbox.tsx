import '../theme.css';
import { Check, Minus } from '@lucide/icons';
import { scope, type Ctx } from '@fierst/blokd';
import { Icon } from './icon';

const checkScope = scope`
  :scope {
    position: relative;
    display: inline-flex;
    align-items: flex-start;
    gap: 0.7rem;
    cursor: pointer;
    user-select: none;
    touch-action: manipulation;
    font-family: var(--blokd-font-sans);
    min-height: 28px;
  }
  :scope.is-standalone {align-items:center; min-height:0}
  :scope.is-standalone .box {width:16px; height:16px; margin:0; border-width:1px; border-radius:4px;}
  :scope.is-disabled { opacity: 0.45; cursor: not-allowed; }
  :scope.is-card {
    display: flex;
    width: 100%;
    padding: 0.85rem 1rem;
    border-radius: var(--blokd-radius-md);
    border: 1px solid var(--blokd-outline-variant);
    background: var(--blokd-surface);
    transition:
      border-color var(--blokd-dur-fast) var(--blokd-ease-standard),
      background-color var(--blokd-dur-fast) var(--blokd-ease-standard),
      border-radius var(--blokd-dur-fast) var(--blokd-ease-motion);
  }
  :scope.is-card:hover:not(.is-disabled) {
    border-color: var(--blokd-outline);
    background: var(--blokd-surface-low);
  }
  :scope.is-card.is-checked {
    border-color: var(--blokd-primary);
    background: var(--blokd-primary-container);
  }
  :scope.is-card.is-checked .label { color: var(--blokd-on-primary-container); }
  :scope.is-card.is-checked .desc { color: var(--blokd-on-primary-container); opacity: 0.82; }

  .native-input {
    position: absolute;
    top: 0;
    left: 0;
    opacity: 0;
    width: 20px;
    height: 20px;
    margin: 0;
    cursor: inherit;
    z-index: 1;
  }

  .box {
    pointer-events: none;
    width: 20px;
    height: 20px;
    margin-top: 1px;
    border-radius: var(--blokd-radius-xs);
    border: 1.5px solid var(--blokd-outline);
    background: var(--blokd-surface);
    color: var(--blokd-on-primary);
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
    transition:
      background var(--blokd-dur-fast) var(--blokd-ease-standard),
      border-color var(--blokd-dur-fast) var(--blokd-ease-standard),
      transform var(--blokd-dur-fast) var(--blokd-ease-motion),
      border-radius var(--blokd-dur-fast) var(--blokd-ease-motion);
  }
  @media (pointer: coarse) {
    .box { width: 22px; height: 22px; }
  }
  .native-input:focus-visible + .box {
    box-shadow: var(--blokd-focus-ring);
    border-color: var(--blokd-focus-color);
  }
  :scope:active:not(.is-disabled) .box { transform: scale(0.92); }
  .box.is-checked {
    background: var(--blokd-primary);
    border-color: var(--blokd-primary);
  }

  .check-indicator { display:grid; place-items:center; opacity:0; transform:scale(.85); transition:opacity 120ms ease-out, transform 120ms ease-out; }
  .box.is-checked .check-indicator { opacity:1; transform:scale(1); }
  @media (prefers-reduced-motion: reduce) {
    .box, .check-indicator { transition:none; }
    :scope:active:not(.is-disabled) .box { transform:none; }
  }

  .radio-dot {
    width: 20px;
    height: 20px;
    margin-top: 1px;
    border-radius: var(--blokd-radius-full);
    border: 1.5px solid var(--blokd-outline);
    background: var(--blokd-surface);
    display: inline-grid;
    place-items: center;
    flex-shrink: 0;
    transition:
      border-color var(--blokd-dur-fast) var(--blokd-ease-standard),
      transform var(--blokd-dur-fast) var(--blokd-ease-motion);
  }
  @media (pointer: coarse) {
    .radio-dot { width: 22px; height: 22px; }
  }
  .native-input:focus-visible + .radio-dot {
    box-shadow: var(--blokd-focus-ring);
    border-color: var(--blokd-focus-color);
  }
  .radio-dot.is-checked { border-color: var(--blokd-primary); border-width: 2px; }
  .radio-pip {
    width: 10px;
    height: 10px;
    border-radius: var(--blokd-radius-full);
    background: var(--blokd-primary);
    transform: scale(0);
    transition: transform var(--blokd-dur-med) var(--blokd-ease-motion);
  }
  .radio-dot.is-checked .radio-pip { transform: scale(1); }

  .copy { display: grid; gap: 0.12rem; }
  .label { font-size: 0.92rem; font-weight: 550; color: var(--blokd-on-surface); line-height: 1.35; }
  .desc { font-size: 0.82rem; color: var(--blokd-on-surface-variant); line-height: 1.4; }
`;

const groupScope = scope`
  :scope {
    border: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.55rem;
    font-family: var(--blokd-font-sans);
  }
  :scope.is-horizontal {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem 1.25rem;
  }
  legend {
    padding: 0;
    margin-bottom: 0.35rem;
    font-size: 0.84rem;
    font-weight: 600;
    color: var(--blokd-on-surface);
  }
`;

export function* Checkbox(
  props: {
    'aria-describedby'?: string;
    checked?: boolean;
    defaultChecked?: boolean;
    indeterminate?: boolean;
    label?: string;
    description?: string;
    disabled?: boolean;
    required?: boolean;
    card?: boolean;
    id?: string;
    name?: string;
    value?: string;
    onChange?: (checked: boolean) => void;
    onCheckedChange?: (checked: boolean) => void;
    class?: string;
    className?: string;
  },
  ctx: Ctx,
) {
  const initialDefault = props.defaultChecked ?? false;
  let internal = initialDefault;
  let boundForm: HTMLFormElement | null = null;

  const onFormReset = () => {
    queueMicrotask(() => {
      if (props.checked === undefined) {
        internal = initialDefault;
        ctx.refresh();
      }
    });
  };
  ctx.onCleanup(() => {
    boundForm?.removeEventListener('reset', onFormReset);
    boundForm = null;
  });

  for (props of ctx) {
    const isControlled = props.checked !== undefined;
    const isChecked = isControlled ? Boolean(props.checked) : internal;
    const active = isChecked || Boolean(props.indeterminate);

    const onInputChange = (e: Event) => {
      if (props.disabled) return;
      const next = (e.target as HTMLInputElement).checked;
      if (!isControlled) internal = next;
      props.onChange?.(next);
      props.onCheckedChange?.(next);
    };

    yield (
      <label
        data-slot="checkbox"
        class={[
          checkScope,
          props.card ? 'is-card' : '',
          !props.label && !props.description && !props.card ? 'is-standalone' : '',
          active ? 'is-checked' : '',
          props.class,
          props.className,
        ]
          .filter(Boolean)
          .join(' ')}
        class:is-disabled={Boolean(props.disabled)}
      >
        <input
          id={props.id}
          type="checkbox"
          class="native-input"
          ref={(el) => {
            if (el) {
              el.indeterminate = Boolean(props.indeterminate);
              const nextForm = el.form ?? el.closest('form');
              if (nextForm !== boundForm) {
                boundForm?.removeEventListener('reset', onFormReset);
                boundForm = nextForm;
                boundForm?.addEventListener('reset', onFormReset);
              }
            }
          }}
          name={props.name}
          value={props.value ?? 'on'}
          checked={isChecked}
          disabled={props.disabled}
          required={props.required}
          aria-describedby={props['aria-describedby']}
          aria-checked={props.indeterminate ? 'mixed' : isChecked}
          onChange={onInputChange}
        />
        <span class="box" class:is-checked={active} aria-hidden="true">
          <span class="check-indicator">
            <Icon icon={props.indeterminate ? Minus : Check} size={14} strokeWidth={2} />
          </span>
        </span>
        {props.label || props.description ? (
          <span class="copy">
            {props.label ? <span class="label">{props.label}</span> : null}
            {props.description ? <span class="desc">{props.description}</span> : null}
          </span>
        ) : null}
      </label>
    );
  }
}

export interface ChoiceOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export function* CheckboxGroup(
  props: {
    legend?: string;
    options: readonly ChoiceOption[];
    value?: readonly string[];
    defaultValue?: readonly string[];
    card?: boolean;
    orientation?: 'vertical' | 'horizontal';
    onChange?: (values: string[]) => void;
    class?: string;
  },
  ctx: Ctx,
) {
  let internal = [...(props.defaultValue ?? [])];

  for (props of ctx) {
    const isControlled = props.value !== undefined;
    const selected = isControlled ? props.value! : internal;

    const toggle = (val: string, checked: boolean) => {
      const next = checked
        ? [...new Set([...selected, val])]
        : selected.filter((item) => item !== val);
      if (!isControlled) internal = next;
      props.onChange?.(next);
    };

    yield (
      <fieldset
        class={[groupScope, props.orientation === 'horizontal' ? 'is-horizontal' : '', props.class]
          .filter(Boolean)
          .join(' ')}
      >
        {props.legend ? <legend>{props.legend}</legend> : null}
        {props.options.map((opt) => (
          <Checkbox
            key={opt.value}
            value={opt.value}
            label={opt.label}
            description={opt.description}
            disabled={opt.disabled}
            card={props.card}
            checked={selected.includes(opt.value)}
            onChange={(checked) => toggle(opt.value, checked)}
          />
        ))}
      </fieldset>
    );
  }
}

let radioGroupSeq = 0;

export function* RadioGroup(
  props: {
    legend?: string;
    name?: string;
    options: readonly ChoiceOption[];
    value?: string;
    defaultValue?: string;
    card?: boolean;
    orientation?: 'vertical' | 'horizontal';
    onChange?: (value: string) => void;
    class?: string;
  },
  ctx: Ctx,
) {
  const groupName = props.name ?? `blokd-rg-${++radioGroupSeq}`;
  let internal = props.defaultValue ?? props.options[0]?.value ?? '';

  for (props of ctx) {
    const isControlled = props.value !== undefined;
    const current = isControlled ? props.value! : internal;

    const choose = (val: string) => {
      if (!isControlled) internal = val;
      props.onChange?.(val);
    };

    yield (
      <fieldset
        role="radiogroup"
        class={[groupScope, props.orientation === 'horizontal' ? 'is-horizontal' : '', props.class]
          .filter(Boolean)
          .join(' ')}
      >
        {props.legend ? <legend>{props.legend}</legend> : null}
        {props.options.map((opt) => {
          const isChecked = opt.value === current;
          return (
            <label
              key={opt.value}
              class={[checkScope, props.card ? 'is-card' : '', isChecked ? 'is-checked' : '']
                .filter(Boolean)
                .join(' ')}
              class:is-disabled={Boolean(opt.disabled)}
            >
              <input
                type="radio"
                class="native-input"
                name={groupName}
                value={opt.value}
                checked={isChecked}
                disabled={opt.disabled}
                onChange={() => !opt.disabled && choose(opt.value)}
              />
              <span class="radio-dot" class:is-checked={isChecked} aria-hidden="true">
                <span class="radio-pip" />
              </span>
              <span class="copy">
                <span class="label">{opt.label}</span>
                {opt.description ? <span class="desc">{opt.description}</span> : null}
              </span>
            </label>
          );
        })}
      </fieldset>
    );
  }
}
