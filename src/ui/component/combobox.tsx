import '../theme.css';
import { Check, Plus, X } from '@lucide/icons';
import { scope, type Ctx } from '@fierst/blokd';
import { HiddenFormInput } from '../primitive/form-control';
import { Icon } from './icon';

const cbScope = scope`
  :scope {
    position: relative;
    display: grid;
    gap: 0.375rem;
    font-family: var(--blokd-font-sans);
  }
  .cb-label { font-size: 0.84rem; font-weight: 500; color: var(--blokd-on-surface); }
  .cb-input {
    width: 100%;
    min-height: var(--blokd-control-md);
    padding: 0 0.75rem;
    border-radius: var(--blokd-radius-control);
    border: 1px solid var(--blokd-input-border);
    background: var(--blokd-surface);
    color: var(--blokd-on-surface);
    box-shadow: var(--blokd-shadow-xs);
    font: inherit;
    font-size: 1rem;
    outline: none;
    transition: border-color var(--blokd-dur-fast), box-shadow var(--blokd-dur-fast);
  }
  @media (min-width: 640px) { .cb-input { font-size: 0.875rem; } }
  .cb-input:focus { border-color: var(--blokd-focus-color); box-shadow: var(--blokd-focus-ring); }
  .cb-menu {
    position: absolute;
    z-index: 45;
    top: calc(100% + 4px);
    left: 0;
    right: 0;
    max-height: 220px;
    overflow-y: auto;
    padding: 0.3rem;
    border-radius: var(--blokd-radius-md);
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .cb-opt {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    padding: 0.45rem 0.6rem;
    border: none;
    border-radius: var(--blokd-radius-xs);
    background: transparent;
    color: var(--blokd-on-surface);
    font: inherit;
    font-size: 0.85rem;
    cursor: pointer;
    text-align: left;
  }
  .cb-opt:hover,
  .cb-opt.is-hi { background: var(--blokd-surface-muted); }
  .cb-create { color: var(--blokd-primary); font-weight: 500; }
`;

let cbSeq = 0;

export function* Combobox(
  props: {
    label?: string;
    options: readonly string[];
    value?: string;
    defaultValue?: string;
    name?: string;
    required?: boolean;
    disabled?: boolean;
    clearable?: boolean;
    placeholder?: string;
    creatable?: boolean;
    onChange?: (value: string) => void;
    onValueChange?: (value: string) => void;
    class?: string;
    className?: string;
  },
  ctx: Ctx,
) {
  const uid = `blokd-cb-${++cbSeq}`;
  const initialDefault = props.defaultValue ?? '';
  let internal = initialDefault;
  let query = props.value ?? initialDefault;
  let lastValue = props.value;
  let open = false;
  let hiIdx = 0;

  for (props of ctx) {
    const isControlled = props.value !== undefined;
    const current = isControlled ? props.value! : internal;
    if (props.value !== lastValue) {
      query = current;
      lastValue = props.value;
    }
    const q = query.trim().toLowerCase();
    const matches = q
      ? props.options.filter((o) => o.toLowerCase().includes(q))
      : [...props.options];
    const canCreate = Boolean(
      props.creatable && query.trim() && !props.options.some((o) => o.toLowerCase() === q),
    );
    const total = matches.length + (canCreate ? 1 : 0);
    if (hiIdx >= total) hiIdx = Math.max(0, total - 1);

    const pick = (val: string) => {
      if (props.disabled) return;
      if (!isControlled) internal = val;
      query = val;
      open = false;
      props.onChange?.(val);
      props.onValueChange?.(val);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (props.disabled) return;
      if (e.isComposing) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        open = true;
        if (total > 0) hiIdx = (hiIdx + 1) % total;
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (total > 0) hiIdx = (hiIdx - 1 + total) % total;
      } else if (e.key === 'Escape') {
        open = false;
      } else if (e.key === 'Enter' && open) {
        e.preventDefault();
        if (hiIdx < matches.length) pick(matches[hiIdx]);
        else if (canCreate) pick(query.trim());
      }
    };

    yield (
      <div
        data-slot="combobox"
        class={[cbScope, props.class, props.className].filter(Boolean).join(' ')}
      >
        <HiddenFormInput
          name={props.name}
          value={current}
          disabled={props.disabled}
          required={props.required}
          onReset={() => {
            if (!isControlled) {
              internal = initialDefault;
              query = initialDefault;
              ctx.refresh();
            }
          }}
        />
        {props.label ? (
          <label class="cb-label" for={uid}>
            {props.label}
          </label>
        ) : null}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <input
            id={uid}
            type="text"
            role="combobox"
            disabled={props.disabled}
            aria-expanded={open && total > 0}
            aria-label={props.label ?? props.placeholder ?? 'Choose an option'}
            aria-autocomplete="list"
            aria-activedescendant={open && total > 0 ? `${uid}-option-${hiIdx}` : undefined}
            aria-controls={open && total > 0 ? `${uid}-list` : undefined}
            autocomplete="off"
            class="cb-input"
            placeholder={props.placeholder ?? 'Search or type…'}
            bind:value={query}
            onFocus={() => {
              if (!props.disabled) open = true;
            }}
            onBlur={() => (open = false)}
            onKeyDown={onKeyDown}
          />
          {props.clearable && query && !props.disabled ? (
            <button
              type="button"
              aria-label="Clear selection"
              onClick={() => pick('')}
              style={{
                position: 'absolute',
                right: '0.5rem',
                border: '0',
                background: 'transparent',
                color: 'var(--blokd-on-surface-muted)',
                cursor: 'pointer',
                display: 'inline-grid',
                placeItems: 'center',
                padding: '0.2rem',
              }}
            >
              <Icon icon={X} size={14} />
            </button>
          ) : null}
        </div>
        {open && total > 0 ? (
          <div
            id={`${uid}-list`}
            role="listbox"
            aria-label={props.label ?? 'Options'}
            class="blokd-surface-popover cb-menu"
          >
            {matches.map((opt, idx) => (
              <button
                key={opt}
                id={`${uid}-option-${idx}`}
                tabIndex={-1}
                type="button"
                role="option"
                aria-selected={opt === current}
                class="cb-opt"
                class:is-hi={idx === hiIdx}
                on:mousedown={(e: Event) => e.preventDefault()}
                onClick={() => pick(opt)}
              >
                <span>{opt}</span>
                {opt === current ? (
                  <Icon icon={Check} size={14} color="var(--blokd-primary)" />
                ) : null}
              </button>
            ))}
            {canCreate ? (
              <button
                type="button"
                role="option"
                class="cb-opt cb-create"
                id={`${uid}-option-${matches.length}`}
                tabIndex={-1}
                aria-selected={false}
                class:is-hi={hiIdx === matches.length}
                on:mousedown={(e: Event) => e.preventDefault()}
                onClick={() => pick(query.trim())}
              >
                <span style="display:inline-flex; align-items:center; gap:0.35rem">
                  <Icon icon={Plus} size={14} />
                  <span>Create "{query.trim()}"</span>
                </span>
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    );
  }
}
