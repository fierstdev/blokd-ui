import '../theme.css';
import { X } from '@lucide/icons';
import { scope, type View } from '@fierst/blokd';
import { SearchInput } from './search-input';
import { Icon } from './icon';

const fbScope = scope`
  :scope {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.6rem;
    font-family: var(--blokd-font-sans);
  }
  .fb-left { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; flex: 1; min-width: 200px; }
  .fb-chips { display: flex; flex-wrap: wrap; align-items: center; gap: 0.35rem; }
  .fb-chip {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    height: 30px;
    padding: 0 0.6rem;
    border-radius: var(--blokd-radius-control);
    border: 1px solid var(--blokd-border);
    background: var(--blokd-surface);
    color: var(--blokd-on-surface-muted);
    font: inherit;
    font-size: 0.8rem;
    font-weight: 500;
    cursor: pointer;
    transition: background-color var(--blokd-dur-fast), border-color var(--blokd-dur-fast), color var(--blokd-dur-fast);
  }
  .fb-chip:hover { background: var(--blokd-surface-muted); color: var(--blokd-on-surface); }
  .fb-chip.is-active {
    background: var(--blokd-primary-subtle);
    border-color: var(--blokd-primary-border);
    color: var(--blokd-on-primary-subtle);
  }
  .fb-clear {
    border: none;
    background: transparent;
    color: var(--blokd-on-surface-muted);
    font-size: 0.8rem;
    font-weight: 500;
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    cursor: pointer;
    padding: 0.25rem 0.45rem;
    border-radius: var(--blokd-radius-xs);
  }
  .fb-clear:hover { background: var(--blokd-surface-muted); color: var(--blokd-on-surface); }
`;

export function FilterBar({
  query,
  onQueryChange,
  searchPlaceholder = 'Filter items…',
  filters = [],
  activeFilters = [],
  onToggleFilter,
  onClearAll,
  right,
  class: extraClass,
}: {
  query?: string;
  onQueryChange?: (q: string) => void;
  searchPlaceholder?: string;
  filters?: readonly { id: string; label: string }[];
  activeFilters?: readonly string[];
  onToggleFilter?: (id: string) => void;
  onClearAll?: () => void;
  right?: View;
  class?: string;
}) {
  const hasActive = Boolean(query?.trim() || activeFilters.length > 0);
  return (
    <div class={[fbScope, extraClass].filter(Boolean).join(' ')}>
      <div class="fb-left">
        {onQueryChange ? (
          <SearchInput
            value={query ?? ''}
            placeholder={searchPlaceholder}
            onChange={onQueryChange}
          />
        ) : null}
        {filters.length > 0 ? (
          <div class="fb-chips" role="group" aria-label="Filters">
            {filters.map((f) => {
              const active = activeFilters.includes(f.id);
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  class="fb-chip"
                  class:is-active={active}
                  onClick={() => onToggleFilter?.(f.id)}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        ) : null}
        {hasActive && onClearAll ? (
          <button type="button" class="fb-clear" onClick={onClearAll}>
            <Icon icon={X} size={13} />
            <span>Reset</span>
          </button>
        ) : null}
      </div>
      {right ?? null}
    </div>
  );
}
