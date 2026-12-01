import '../theme.css';
import { Calendar as CalendarIcon, ChevronDown, ChevronLeft, ChevronRight } from '@lucide/icons';
import { scope, signal, type Ctx, type View } from '@fierst/blokd';
import { Icon } from './icon';
import { Dialog } from './dialog';
import { Button } from './button';
import { positionPopover } from '../theme';

const calScope = scope`
  :scope {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
    padding: 0.85rem;
    border-radius: var(--blokd-radius-lg);
    border: 1px solid var(--blokd-border);
    background: var(--blokd-surface);
    color: var(--blokd-on-surface);
    font-family: var(--blokd-font-sans);
    width: 100%;
    max-width: 320px;
  }
  :scope.is-embedded {
    border: none;
    background: transparent;
    padding: 0.25rem;
    max-width: none;
  }
  .cal-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.35rem;
  }
  .cal-selects {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    flex: 1;
    justify-content: center;
    min-width: 0;
  }
  .cal-select-wrap {
    position: relative;
    display: inline-flex;
    align-items: center;
  }
  .cal-select {
    appearance: none;
    -webkit-appearance: none;
    height: 30px;
    padding: 0 1.45rem 0 0.5rem;
    border-radius: var(--blokd-radius-sm);
    border: 1px solid var(--blokd-border);
    background: var(--blokd-surface);
    color: var(--blokd-on-surface);
    font-family: var(--blokd-font-sans);
    font-size: 0.8125rem;
    font-weight: 500;
    cursor: pointer;
    transition: border-color var(--blokd-dur-fast), background-color var(--blokd-dur-fast);
  }
  .cal-select:hover { background: var(--blokd-surface-muted); border-color: var(--blokd-border-strong); }
  .cal-select:focus-visible { outline: none; border-color: var(--blokd-focus-color); box-shadow: var(--blokd-focus-ring); }
  .cal-select-chev {
    position: absolute;
    right: 0.35rem;
    pointer-events: none;
    color: var(--blokd-on-surface-muted);
    display: inline-flex;
  }

  .nav-btn {
    width: 30px;
    height: 30px;
    border-radius: var(--blokd-radius-sm);
    border: 1px solid var(--blokd-border);
    background: var(--blokd-surface);
    color: var(--blokd-on-surface);
    display: inline-grid;
    place-items: center;
    cursor: pointer;
    flex-shrink: 0;
    touch-action: manipulation;
    transition: background-color var(--blokd-dur-fast), border-color var(--blokd-dur-fast);
  }
  .nav-btn:hover { background: var(--blokd-surface-muted); border-color: var(--blokd-border-strong); }
  .nav-btn:focus-visible { outline: none; box-shadow: var(--blokd-focus-ring); }

  .cal-grid {
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 2px;
    text-align: center;
  }
  .cal-row { display: contents; }
  .dow {
    font-size: 0.72rem;
    font-weight: 500;
    color: var(--blokd-on-surface-subtle);
    padding: 0.25rem 0;
  }
  .day {
    width: 100%;
    height: 34px;
    border: 1px solid transparent;
    border-radius: var(--blokd-radius-sm);
    background: transparent;
    color: var(--blokd-on-surface);
    font-family: var(--blokd-font-sans);
    font-size: 0.84rem;
    font-weight: 450;
    cursor: pointer;
    display: inline-grid;
    place-items: center;
    touch-action: manipulation;
    transition: background-color var(--blokd-dur-fast), color var(--blokd-dur-fast);
  }
  .day:hover:not(:disabled) { background: var(--blokd-surface-muted); }
  .day:focus-visible { outline: none; box-shadow: var(--blokd-focus-ring); }
  .day.is-outside { color: var(--blokd-on-surface-muted); }
  .day.is-today { background: var(--blokd-surface-muted); font-weight: 600; }
  .day.is-selected {
    background: var(--blokd-primary);
    color: var(--blokd-on-primary);
    font-weight: 600;
  }
  .day.is-selected:hover:not(:disabled) { background: var(--blokd-primary-hover); color: var(--blokd-on-primary-hover, var(--blokd-on-primary)); }
  .day:disabled { opacity: 0.3; cursor: not-allowed; }

  .cal-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    padding-top: 0.5rem;
    border-top: 1px solid var(--blokd-border);
  }
  .cal-jump-input {
    width: 118px;
    height: 28px;
    padding: 0 0.5rem;
    border-radius: var(--blokd-radius-xs);
    border: 1px solid var(--blokd-input-border);
    background: var(--blokd-surface);
    color: var(--blokd-on-surface);
    font-family: var(--blokd-font-mono);
    font-size: 0.78rem;
    outline: none;
    transition: border-color var(--blokd-dur-fast), box-shadow var(--blokd-dur-fast);
  }
  .cal-jump-input:focus { border-color: var(--blokd-focus-color); box-shadow: var(--blokd-focus-ring); }
  .cal-jump-input.is-err { border-color: var(--blokd-danger); }
  .today-btn {
    border: none;
    background: transparent;
    color: var(--blokd-primary);
    font-family: var(--blokd-font-sans);
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;
    padding: 0.25rem 0.5rem;
    border-radius: var(--blokd-radius-xs);
    transition: background-color var(--blokd-dur-fast);
  }
  .today-btn:hover { background: var(--blokd-primary-subtle); }
`;

const pickerScope = scope`
  :scope { display: grid; gap: 0.375rem; font-family: var(--blokd-font-sans); }
  .dp-label { font-size: 0.84rem; font-weight: 500; color: var(--blokd-on-surface); }
  .dp-trigger {
    width: 100%;
    min-height: var(--blokd-control-md);
    padding: 0 0.8rem;
    border-radius: var(--blokd-radius-control);
    border: 1px solid var(--blokd-input-border);
    background: var(--blokd-surface);
    color: var(--blokd-on-surface);
    box-shadow: var(--blokd-shadow-xs);
    font: inherit;
    font-size: 1rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    cursor: pointer;
    touch-action: manipulation;
    transition: border-color var(--blokd-dur-fast), box-shadow var(--blokd-dur-fast);
  }
  @media (min-width: 640px) {
    .dp-trigger { font-size: 0.875rem; }
  }
  .dp-trigger:hover { border-color: var(--blokd-border-strong); }
  .dp-trigger:focus-visible { outline: none; border-color: var(--blokd-focus-color); box-shadow: var(--blokd-focus-ring); }
  .dp-placeholder { color: var(--blokd-on-surface-subtle); }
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
    opacity: 1;
    transform: translateY(0) scale(1);
    transition:
      opacity var(--blokd-dur-fast) var(--blokd-ease-standard),
      transform var(--blokd-dur-fast) var(--blokd-ease-motion),
      display var(--blokd-dur-fast),
      overlay var(--blokd-dur-fast);
    transition-behavior: allow-discrete;
  }
  .dp-pop:not(:popover-open) { display: none; }
  @starting-style {
    .dp-pop:popover-open {
      opacity: 0;
      transform: translateY(-4px) scale(0.97);
    }
  }
`;

/** Convert a Date into local ISO `YYYY-MM-DD` without UTC timezone drift. */
export function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** Parses `YYYY-MM-DD` or `MM/DD/YYYY` safely into a valid local Date. */
function parseFlexibleDate(raw?: string): Date | null {
  if (!raw) return null;
  const s = raw.trim();
  let y: number, m: number, d: number;
  if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(s)) {
    [y, m, d] = s.split('-').map(Number);
  } else if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(s)) {
    const parts = s.split('/').map(Number);
    m = parts[0];
    d = parts[1];
    y = parts[2];
  } else {
    return null;
  }
  if (m < 1 || m > 12 || d < 1 || d > 31) return null;
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
  return dt;
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export function* Calendar(
  props: {
    value?: string;
    defaultValue?: string;
    min?: string;
    max?: string;
    /** 0 = Sunday (default), 1 = Monday */
    weekStartsOn?: 0 | 1;
    /** Custom predicate disabling specific YYYY-MM-DD dates */
    isDateDisabled?: (isoDate: string) => boolean;
    /** Earliest selectable year in the year dropdown (default: 1900 or min's year). */
    fromYear?: number;
    /** Latest selectable year in the year dropdown (default: currentYear + 20 or max's year). */
    toYear?: number;
    locale?: string;
    embedded?: boolean;
    onChange?: (isoDate: string) => void;
    class?: string;
    className?: string;
  },
  ctx: Ctx,
) {
  const initialDate = parseFlexibleDate(props.value ?? props.defaultValue) ?? new Date();
  let viewYear = initialDate.getFullYear();
  let viewMonth = initialDate.getMonth();
  let internalVal = props.defaultValue ?? '';
  let draftText = props.value ?? props.defaultValue ?? '';
  let draftInvalid = false;
  let lastSyncedProp = props.value;
  let focusedIso = props.value ?? props.defaultValue ?? toIsoDate(initialDate);
  let gridEl: HTMLDivElement | null = null;

  for (props of ctx) {
    if (props.value !== lastSyncedProp) {
      lastSyncedProp = props.value;
      draftText = props.value ?? '';
      draftInvalid = false;
      const parsedNext = parseFlexibleDate(props.value);
      if (parsedNext) {
        viewYear = parsedNext.getFullYear();
        viewMonth = parsedNext.getMonth();
        focusedIso = toIsoDate(parsedNext);
      }
    }

    const isControlled = props.value !== undefined;
    const selectedIso = isControlled ? (props.value ?? '') : internalVal;
    const todayIso = toIsoDate(new Date());
    const locale = props.locale ?? 'en-US';
    const weekStart = props.weekStartsOn ?? 0;

    const minDate = parseFlexibleDate(props.min);
    const maxDate = parseFlexibleDate(props.max);
    const currentYear = new Date().getFullYear();
    const minYear = props.fromYear ?? (minDate ? minDate.getFullYear() : 1900);
    const maxYear = props.toYear ?? (maxDate ? maxDate.getFullYear() : currentYear + 20);

    const monthFormatter = new Intl.DateTimeFormat(locale, { month: 'short' });
    const months = Array.from({ length: 12 }, (_, idx) => ({
      idx,
      label: monthFormatter.format(new Date(2026, idx, 1)),
    }));
    const years: number[] = [];
    const loY = Math.min(minYear, viewYear);
    const hiY = Math.max(maxYear, viewYear);
    for (let y = hiY; y >= loY; y--) years.push(y);

    const gridLabel = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(
      new Date(viewYear, viewMonth, 1),
    );

    const weekdayHeaders = weekStart === 1 ? [...WEEKDAYS.slice(1), WEEKDAYS[0]] : WEEKDAYS;
    const rawFirstDow = new Date(viewYear, viewMonth, 1).getDay();
    const leadDays = (rawFirstDow - weekStart + 7) % 7;
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();

    const isOutOfBounds = (iso: string) =>
      Boolean(
        (props.min && iso < props.min) ||
        (props.max && iso > props.max) ||
        props.isDateDisabled?.(iso),
      );

    const cells: { iso: string; day: number; outside: boolean; disabled: boolean }[] = [];
    for (let i = leadDays - 1; i >= 0; i--) {
      const d = new Date(viewYear, viewMonth - 1, prevMonthDays - i);
      const iso = toIsoDate(d);
      cells.push({
        iso,
        day: d.getDate(),
        outside: true,
        disabled: isOutOfBounds(iso),
      });
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const iso = toIsoDate(new Date(viewYear, viewMonth, day));
      cells.push({
        iso,
        day,
        outside: false,
        disabled: isOutOfBounds(iso),
      });
    }
    while (cells.length < 42) {
      const nextDay = cells.length - leadDays - daysInMonth + 1;
      const d = new Date(viewYear, viewMonth + 1, nextDay);
      const iso = toIsoDate(d);
      cells.push({
        iso,
        day: d.getDate(),
        outside: true,
        disabled: isOutOfBounds(iso),
      });
    }

    const activeStopIso =
      cells.find((c) => !c.disabled && c.iso === focusedIso)?.iso ??
      cells.find((c) => !c.disabled && c.iso === selectedIso)?.iso ??
      cells.find((c) => !c.disabled && !c.outside)?.iso ??
      cells[0]?.iso;

    const shiftMonth = (delta: number) => {
      const next = new Date(viewYear, viewMonth + delta, 1);
      viewYear = next.getFullYear();
      viewMonth = next.getMonth();
      focusedIso = toIsoDate(next);
    };

    const selectDay = (iso: string) => {
      if (isOutOfBounds(iso)) return;
      if (!isControlled) internalVal = iso;
      draftText = iso;
      draftInvalid = false;
      focusedIso = iso;
      const parsed = parseFlexibleDate(iso);
      if (parsed) {
        viewYear = parsed.getFullYear();
        viewMonth = parsed.getMonth();
      }
      props.onChange?.(iso);
    };

    const commitDraft = () => {
      const parsed = parseFlexibleDate(draftText);
      if (!parsed) {
        draftInvalid = draftText.trim().length > 0;
        return;
      }
      const iso = toIsoDate(parsed);
      if (isOutOfBounds(iso)) {
        draftInvalid = true;
        return;
      }
      selectDay(iso);
    };

    const jumpToday = () => {
      const now = new Date();
      viewYear = now.getFullYear();
      viewMonth = now.getMonth();
      const iso = toIsoDate(now);
      if (!isOutOfBounds(iso)) selectDay(iso);
    };

    const onGridKeyDown = (iso: string, e: KeyboardEvent) => {
      const cur = parseFlexibleDate(iso);
      if (!cur) return;
      let nextDate: Date | null = null;
      if (e.key === 'ArrowRight') {
        nextDate = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate() + 1);
      } else if (e.key === 'ArrowLeft') {
        nextDate = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate() - 1);
      } else if (e.key === 'ArrowDown') {
        nextDate = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate() + 7);
      } else if (e.key === 'ArrowUp') {
        nextDate = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate() - 7);
      } else if (e.key === 'PageDown') {
        nextDate = new Date(cur.getFullYear(), cur.getMonth() + 1, cur.getDate());
      } else if (e.key === 'PageUp') {
        nextDate = new Date(cur.getFullYear(), cur.getMonth() - 1, cur.getDate());
      } else if (e.key === 'Home') {
        const dowOffset = (cur.getDay() - weekStart + 7) % 7;
        nextDate = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate() - dowOffset);
      } else if (e.key === 'End') {
        const dowOffset = (cur.getDay() - weekStart + 7) % 7;
        nextDate = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate() + (6 - dowOffset));
      }
      if (!nextDate) return;
      e.preventDefault();
      const nextIso = toIsoDate(nextDate);
      viewYear = nextDate.getFullYear();
      viewMonth = nextDate.getMonth();
      focusedIso = nextIso;
      ctx.refresh();
      queueMicrotask(() => {
        gridEl?.querySelector<HTMLButtonElement>(`button[data-date="${nextIso}"]`)?.focus();
      });
    };

    yield (
      <div
        data-slot="calendar"
        class={[calScope, props.embedded ? 'is-embedded' : '', props.class, props.className]
          .filter(Boolean)
          .join(' ')}
      >
        <div class="cal-head">
          <button
            type="button"
            class="nav-btn"
            aria-label="Previous month"
            onClick={() => shiftMonth(-1)}
          >
            <Icon icon={ChevronLeft} size={15} />
          </button>

          <div class="cal-selects">
            <span class="cal-select-wrap">
              <select
                class="cal-select"
                aria-label="Select month"
                value={String(viewMonth)}
                onChange={(e: Event) => {
                  viewMonth = Number((e.target as HTMLSelectElement).value);
                }}
              >
                {months.map((m) => (
                  <option key={m.idx} value={String(m.idx)} selected={m.idx === viewMonth}>
                    {m.label}
                  </option>
                ))}
              </select>
              <span class="cal-select-chev" aria-hidden="true">
                <Icon icon={ChevronDown} size={13} />
              </span>
            </span>

            <span class="cal-select-wrap">
              <select
                class="cal-select"
                aria-label="Select year"
                value={String(viewYear)}
                onChange={(e: Event) => {
                  viewYear = Number((e.target as HTMLSelectElement).value);
                }}
              >
                {years.map((y) => (
                  <option key={y} value={String(y)} selected={y === viewYear}>
                    {y}
                  </option>
                ))}
              </select>
              <span class="cal-select-chev" aria-hidden="true">
                <Icon icon={ChevronDown} size={13} />
              </span>
            </span>
          </div>

          <button
            type="button"
            class="nav-btn"
            aria-label="Next month"
            onClick={() => shiftMonth(1)}
          >
            <Icon icon={ChevronRight} size={15} />
          </button>
        </div>

        <div
          class="cal-grid"
          role="grid"
          aria-label={gridLabel}
          ref={(el: HTMLDivElement | null) => {
            gridEl = el;
          }}
        >
          {(() => {
            const dayFmt = new Intl.DateTimeFormat(locale, {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            });
            const weeks: (typeof cells)[] = [];
            for (let i = 0; i < cells.length; i += 7) {
              weeks.push(cells.slice(i, i + 7));
            }
            return (
              <>
                <div class="cal-row" role="row">
                  {weekdayHeaders.map((w) => (
                    <span key={w} class="dow" role="columnheader">
                      {w}
                    </span>
                  ))}
                </div>
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} class="cal-row" role="row">
                    {week.map((cell) => {
                      const [cy, cm, cd] = cell.iso.split('-').map(Number);
                      const readable = dayFmt.format(new Date(cy, cm - 1, cd));
                      return (
                        <span key={cell.iso} class="cal-row" role="gridcell">
                          <button
                            type="button"
                            data-date={cell.iso}
                            tabIndex={cell.iso === activeStopIso ? 0 : -1}
                            disabled={cell.disabled}
                            aria-pressed={cell.iso === selectedIso}
                            aria-label={readable}
                            class="day"
                            class:is-outside={cell.outside}
                            class:is-today={cell.iso === todayIso}
                            class:is-selected={cell.iso === selectedIso}
                            onKeyDown={(e: KeyboardEvent) => onGridKeyDown(cell.iso, e)}
                            onClick={() => selectDay(cell.iso)}
                          >
                            {cell.day}
                          </button>
                        </span>
                      );
                    })}
                  </div>
                ))}
              </>
            );
          })()}
        </div>

        <div class="cal-foot">
          <input
            type="text"
            class="cal-jump-input"
            aria-invalid={draftInvalid}
            class:is-err={draftInvalid}
            placeholder="YYYY-MM-DD"
            aria-label="Enter date (YYYY-MM-DD or MM/DD/YYYY)"
            bind:value={draftText}
            onBlur={commitDraft}
            onKeyDown={(e: KeyboardEvent) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                commitDraft();
              }
            }}
          />
          <button type="button" class="today-btn" onClick={jumpToday}>
            Today
          </button>
        </div>
      </div>
    );
  }
}

let dpSeq = 0;

export function* DatePicker(
  props: {
    label?: string;
    value?: string;
    defaultValue?: string;
    min?: string;
    max?: string;
    fromYear?: number;
    toYear?: number;
    placeholder?: string;
    locale?: string;
    onChange?: (isoDate: string) => void;
    class?: string;
  },
  ctx: Ctx,
) {
  const uid = `blokd-dp-${++dpSeq}`;
  const popId = `${uid}-pop`;
  let internalVal = props.defaultValue ?? '';
  let isOpen = false;

  for (props of ctx) {
    const isControlled = props.value !== undefined;
    const current = isControlled ? (props.value ?? '') : internalVal;
    const parsed = parseFlexibleDate(current);
    const display = parsed
      ? new Intl.DateTimeFormat(props.locale ?? 'en-US', { dateStyle: 'medium' }).format(parsed)
      : '';

    const handleSelect = (iso: string) => {
      if (!isControlled) internalVal = iso;
      props.onChange?.(iso);
      const el = document.getElementById(popId) as any;
      el?.hidePopover?.();
    };

    const onToggle = (e: any) => {
      isOpen = e.newState === 'open';
      if (isOpen) {
        positionPopover(document.getElementById(uid), document.getElementById(popId), {
          align: 'end',
        });
      }
      ctx.refresh();
    };

    yield (
      <div class={[pickerScope, props.class].filter(Boolean).join(' ')}>
        {props.label ? (
          <label class="dp-label" for={uid}>
            {props.label}
          </label>
        ) : null}
        <button
          id={uid}
          type="button"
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
        <div id={popId} popover="auto" class="blokd-surface-popover dp-pop" on:toggle={onToggle}>
          <Calendar
            value={current}
            min={props.min}
            max={props.max}
            fromYear={props.fromYear}
            toYear={props.toYear}
            locale={props.locale}
            embedded
            onChange={handleSelect}
          />
        </div>
      </div>
    );
  }
}

/**
 * Blokd-native `yield*` Date Picker Modal Flow.
 * Includes direct Month/Year dropdowns and quick date typing (ideal for birthdates or scheduling):
 *   const releaseDate = yield* pickDate({ title: 'Schedule Rollout', initial: '2026-12-01' });
 */
export function* pickDate(
  opts: {
    title?: string;
    description?: string;
    initial?: string;
    min?: string;
    max?: string;
    fromYear?: number;
    toYear?: number;
  } = {},
): Generator<View, string | null, any> {
  const decided = signal(false);
  const chosen = signal(opts.initial ?? toIsoDate(new Date()));
  let result: string | null = null;

  while (!decided()) {
    yield (
      <Dialog
        open={[
          () => !decided(),
          (v: boolean) => {
            if (!v && !decided()) {
              result = null;
              decided.set(true);
            }
          },
        ]}
        title={opts.title ?? 'Select Date'}
        description={opts.description}
        footer={
          <>
            <Button
              variant="outline"
              onClick={() => {
                result = null;
                decided.set(true);
              }}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                result = chosen();
                decided.set(true);
              }}
            >
              Confirm Date
            </Button>
          </>
        }
      >
        <div style="display:flex; justify-content:center">
          <Calendar
            value={chosen()}
            min={opts.min}
            max={opts.max}
            fromYear={opts.fromYear}
            toYear={opts.toYear}
            embedded
            onChange={(iso) => chosen.set(iso)}
          />
        </div>
      </Dialog>
    );
  }

  return result;
}
