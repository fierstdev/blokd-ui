import './theme.css';
import { ChevronDown } from '@lucide/icons';
import { scope, type View } from '@fierst/blokd';
import { Icon } from './icon';

const accScope = scope`
  :scope {
    display: grid;
    border: 1px solid var(--blokd-border);
    border-radius: var(--blokd-radius-lg);
    background: var(--blokd-surface);
    overflow: hidden;
  }
  details {
    border-bottom: 1px solid var(--blokd-border);
  }
  details:last-child { border-bottom: none; }

  summary {
    list-style: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.85rem 1.05rem;
    font-family: var(--blokd-font-sans);
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--blokd-on-surface);
    cursor: pointer;
    user-select: none;
    transition: background-color var(--blokd-dur-fast) var(--blokd-ease-standard);
  }
  summary::-webkit-details-marker { display: none; }
  summary:hover { background: var(--blokd-surface-muted); }
  summary:focus-visible { outline: none; box-shadow: inset var(--blokd-focus-ring); }

  .chev {
    color: var(--blokd-on-surface-muted);
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    transition: transform var(--blokd-dur-med) var(--blokd-ease-motion);
  }
  details[open] .chev { transform: rotate(180deg); }

  .acc-panel {
    padding: 0 1.05rem 0.95rem;
    font-size: 0.84rem;
    color: var(--blokd-on-surface-muted);
    line-height: 1.55;
  }
`;

export interface AccordionItem {
  id: string;
  title: string;
  content: View;
  defaultOpen?: boolean;
}

let accSeq = 0;

/**
 * Native `<details>` Accordion.
 * - `type="single"` (default, or `exclusive={true}`): shares an HTML `name` attribute so
 *   the browser natively auto-closes inactive panels with zero JavaScript state.
 * - `type="multiple"` (or `exclusive={false}`): omits `name` so any or all items can stay
 *   expanded simultaneously.
 */
export function Accordion({
  items,
  type = 'single',
  exclusive,
  class: extraClass,
}: {
  items: readonly AccordionItem[];
  type?: 'single' | 'multiple';
  /** Legacy alias for `type === 'single'`. Takes precedence if explicitly passed. */
  exclusive?: boolean;
  class?: string;
}) {
  const isSingle = exclusive !== undefined ? exclusive : type === 'single';
  const groupName = isSingle ? `blokd-acc-${++accSeq}` : undefined;

  return (
    <div class={[accScope, extraClass].filter(Boolean).join(' ')}>
      {items.map((item) => (
        <details key={item.id} name={groupName} open={item.defaultOpen}>
          <summary>
            <span>{item.title}</span>
            <span class="chev" aria-hidden="true">
              <Icon icon={ChevronDown} size={15} />
            </span>
          </summary>
          <div class="acc-panel">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
