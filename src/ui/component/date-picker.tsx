import '../theme.css';
import { Calendar as CalendarIcon, X } from '@lucide/icons';
import { scope, type Ctx, type View } from '@fierst/blokd';
import { createControllableState } from '../primitive/controllable';
import { HiddenFormInput } from '../primitive/form-control';
import { positionPopover } from '../theme';
import { Calendar } from './calendar';
import { DateRangePicker, type DateRange } from './date-range-picker';
import { Icon } from './icon';

export { DateRangePicker, type DateRange };

const dpScope = scope`
  :scope { display: grid; gap: 0.375rem; font-family: var(--blokd-font-sans); }
  .dp-label { font-size: 0.84rem; font-weight: 500; color: var(--blokd-on-surface); }
  .dp-row { position: relative; display: flex; align-items: center; gap: 0.35rem; }
  .dp-trigger {
    flex: 1;
    min-width: 0;
    min-height: var(--blokd-control-md);
    padding: 0 0.8rem;
    border-radius: var(--blokd-radius-control);
    border: 1px solid var(--blokd-input-border);
    background: var(--blokd-surface);
    color: var(--blokd-on-surface);
    box-shadow: var(--blokd-shadow-xs);
    font: inherit;
    font-size: 0.875rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    cursor: pointer;
  }
  .dp-trigger:disabled { opacity: 0.5; cursor: not-allowed; }
  .dp-trigger:focus-visible { outline: none; border-color: var(--blokd-focus-color); box-shadow: var(--blokd-focus-ring); }
  .dp-placeholder { color: var(--blokd-on-surface-subtle); }
  .dp-clear {
    width: var(--blokd-control-sm);
    height: var(--blokd-control-sm);
    border: 1px solid var(--blokd-border);
    border-radius: var(--blokd-radius-control);
    background: var(--blokd-surface);
    color: var(--blokd-on-surface-muted);
    display: inline-grid;
    place-items: center;
    cursor: pointer;
    flex-shrink: 0;
  }
  .dp-clear:hover { background: var(--blokd-surface-muted); color: var(--blokd-on-surface); }
  .dp-pop {
    position: fixed;
    inset: auto;
    margin: 0;
    padding: 0.5rem;
    border-radius: var(--blokd-radius-lg);
    width: min(322px, calc(100vw - 1.5rem));
    height: auto;
    overflow: auto;
    overscroll-behavior: contain;
  }
  .dp-pop:not(:popover-open) { display: none; }
`;

function formatLocalIsoDisplay(iso: string, locale: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return '';
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return '';
  return new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(dt);
}

let seq = 0;

export interface DatePickerProps {
  id?: string;
  label?: string;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  clearable?: boolean;
  value?: string;
  defaultValue?: string;
  min?: string;
  max?: string;
  weekStartsOn?: 0 | 1;
  placeholder?: string;
  locale?: string;
  onChange?: (isoDate: string) => void;
  onValueChange?: (isoDate: string) => void;
  class?: string;
  className?: string;
}

export function* DatePicker(props: DatePickerProps, ctx: Ctx<DatePickerProps>): Generator<View> {
  const uid = props.id ?? `blokd-dpick-${++seq}`;
  const popId = `${uid}-pop`;
  let isOpen = false;
  let triggerEl: HTMLButtonElement | null = null;
  let popEl: HTMLDivElement | null = null;

  const state = createControllableState<string>({
    prop: () => props.value,
    defaultProp: props.defaultValue ?? '',
    onChange: (next) => {
      props.onChange?.(next);
      props.onValueChange?.(next);
    },
    caller: 'DatePicker',
  });

  for (props of ctx) {
    const current = state();
    const display = current ? formatLocalIsoDisplay(current, props.locale ?? 'en-US') : '';

    const handleSelect = (iso: string) => {
      state.set(iso);
      (popEl as HTMLElement & { hidePopover?: () => void })?.hidePopover?.();
    };

    const onToggle = (e: Event & { newState?: string }) => {
      isOpen = e.newState === 'open';
      if (isOpen) {
        positionPopover(triggerEl, popEl, { align: 'start' });
      }
      ctx.refresh();
    };

    yield (
      <div
        data-slot="date-picker"
        class={[dpScope, props.class, props.className].filter(Boolean).join(' ')}
      >
        <HiddenFormInput
          name={props.name}
          value={current}
          disabled={props.disabled}
          required={props.required}
          onReset={() => state.reset()}
        />
        {props.label ? (
          <label class="dp-label" for={uid}>
            {props.label}
          </label>
        ) : null}
        <div class="dp-row">
          <button
            ref={(el: HTMLButtonElement | null) => {
              triggerEl = el;
            }}
            id={uid}
            type="button"
            disabled={props.disabled}
            class="dp-trigger"
            aria-expanded={isOpen}
            aria-controls={popId}
            aria-haspopup="dialog"
            popovertarget={popId}
          >
            <span class:dp-placeholder={!display}>
              {display || (props.placeholder ?? 'Pick a date…')}
            </span>
            <Icon icon={CalendarIcon} size={15} />
          </button>
          {props.clearable && current && !props.disabled ? (
            <button
              type="button"
              class="dp-clear"
              aria-label="Clear date"
              onClick={() => state.set('')}
            >
              <Icon icon={X} size={14} />
            </button>
          ) : null}
        </div>
        <div
          ref={(el: HTMLDivElement | null) => {
            popEl = el;
          }}
          id={popId}
          popover="auto"
          class="blokd-surface-popover dp-pop"
          on:toggle={onToggle}
        >
          <Calendar
            value={current}
            min={props.min}
            max={props.max}
            weekStartsOn={props.weekStartsOn}
            locale={props.locale}
            embedded
            onChange={handleSelect}
          />
        </div>
      </div>
    );
  }
}
