import './theme.css';
import { ChevronDown } from '@lucide/icons';
import { scope, type Ctx, type View } from '@fierst/blokd';
import { Icon } from './icon';

const styles = scope`
  [data-slot="accordion-item"] {border-bottom:1px solid var(--blokd-border)}
  [data-slot="accordion-item"]:last-child {border:0}
  h3 {display:flex;margin:0}
  button {display:flex;flex:1;align-items:flex-start;justify-content:space-between;gap:1rem;padding:1rem 0;border:0;border-radius:.375rem;background:transparent;color:var(--blokd-on-surface);font:500 .875rem/1.25rem var(--blokd-font-sans);text-align:start;cursor:pointer}
  button:hover {text-decoration:underline}
  button:focus-visible {outline:3px solid var(--blokd-primary-border)}
  button:disabled {pointer-events:none;opacity:.5}
  button svg {width:1rem;height:1rem;flex-shrink:0;margin-top:.125rem;color:var(--blokd-on-surface-muted);transition:transform 200ms}
  button[data-state="open"] svg {transform:rotate(180deg)}
  .panel {display:grid;grid-template-rows:0fr;visibility:hidden;transition:grid-template-rows 200ms ease-out,visibility 0s linear 200ms}
  .panel[data-state="open"] {grid-template-rows:1fr;visibility:visible;transition-delay:0s}
  .clip {overflow:hidden;min-height:0}
  .body {padding-bottom:1rem;color:var(--blokd-on-surface);font:400 .875rem/1.25rem var(--blokd-font-sans)}
  @media(prefers-reduced-motion:reduce){.panel,button svg{transition:none}}
`;

export interface AccordionItem {
  id: string;
  title: string;
  content: View;
  disabled?: boolean;
  defaultOpen?: boolean;
}

interface Options {
  items: readonly AccordionItem[];
  type?: 'single' | 'multiple';
  exclusive?: boolean;
  value?: string | readonly string[];
  defaultValue?: string | readonly string[];
  collapsible?: boolean;
  onValueChange?: (value: string | string[]) => void;
  disabled?: boolean;
  orientation?: 'vertical' | 'horizontal';
  dir?: 'ltr' | 'rtl';
  class?: string;
  id?: string;
}

let sequence = 0;
function values(value: Options['value']): readonly string[] {
  return typeof value === 'string' ? (value ? [value] : []) : (value ?? []);
}

function navigate(event: KeyboardEvent, horizontal: boolean) {
  const trigger = event.currentTarget as HTMLButtonElement;
  const root = trigger.closest('[data-slot="accordion"]')!;
  const buttons = Array.from(
    root.querySelectorAll<HTMLButtonElement>('[data-slot="accordion-trigger"]:not(:disabled)'),
  ).filter((button) => button.closest('[data-slot="accordion"]') === root);
  const index = buttons.indexOf(trigger);
  const rtl = getComputedStyle(root).direction === 'rtl';
  let next;
  if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = buttons.length - 1;
  else if (event.key === (horizontal ? (rtl ? 'ArrowLeft' : 'ArrowRight') : 'ArrowDown'))
    next = index + 1;
  else if (event.key === (horizontal ? (rtl ? 'ArrowRight' : 'ArrowLeft') : 'ArrowUp'))
    next = index - 1;
  else return;
  event.preventDefault();
  buttons[(next + buttons.length) % buttons.length]?.focus();
}

export function* Accordion(props: Options, ctx: Ctx<Options>) {
  const prefix = props.id ?? 'blokd-accordion-' + ++sequence;
  let internal =
    props.defaultValue === undefined
      ? props.items.filter((item) => item.defaultOpen).map((item) => item.id)
      : values(props.defaultValue);
  for (props of ctx) {
    const single = props.exclusive ?? props.type !== 'multiple';
    const orientation = props.orientation ?? 'vertical';
    const selected = props.value === undefined ? internal : values(props.value);
    yield (
      <div
        class={[styles, props.class].filter(Boolean).join(' ')}
        id={prefix}
        dir={props.dir}
        data-slot="accordion"
        data-orientation={orientation}
      >
        {props.items.map((item) => {
          const open = single ? selected[0] === item.id : selected.includes(item.id);
          const locked = single && open && !props.collapsible;
          const disabled = props.disabled || item.disabled;
          const state = open ? 'open' : 'closed';
          const id = prefix + '-' + encodeURIComponent(item.id);
          function toggle() {
            if (disabled || locked) return;
            const next = single
              ? open
                ? []
                : [item.id]
              : open
                ? selected.filter((value) => value !== item.id)
                : [...selected, item.id];
            if (props.value === undefined) internal = next;
            props.onValueChange?.(single ? (next[0] ?? '') : next);
          }
          return (
            <div
              key={item.id}
              data-slot="accordion-item"
              data-state={state}
              data-orientation={orientation}
              data-disabled={disabled ? '' : undefined}
            >
              <h3>
                <button
                  type="button"
                  data-slot="accordion-trigger"
                  data-state={state}
                  data-orientation={orientation}
                  id={id + '-trigger'}
                  aria-controls={id + '-panel'}
                  aria-expanded={open}
                  aria-disabled={locked || undefined}
                  disabled={disabled}
                  onClick={toggle}
                  onKeyDown={(event: KeyboardEvent) =>
                    navigate(event, orientation === 'horizontal')
                  }
                >
                  {item.title}
                  <Icon icon={ChevronDown} size={16} />
                </button>
              </h3>
              <div
                class="panel"
                data-slot="accordion-content"
                role="region"
                data-state={state}
                data-orientation={orientation}
                id={id + '-panel'}
                aria-labelledby={id + '-trigger'}
                inert={!open}
                aria-hidden={!open}
              >
                <div class="clip">
                  <div class="body">{item.content}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    );
  }
}
