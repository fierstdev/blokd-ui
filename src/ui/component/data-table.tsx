import '../theme.css';
import { ArrowDown, ArrowUp, ArrowUpDown, Search } from '@lucide/icons';
import { scope, type Ctx, type View } from '@fierst/blokd';
import { Input } from './input';
import { Icon } from './icon';

const tableScope = scope`
  :scope { display: grid; gap: 0.85rem; min-width: 0; }
  .table-shell {
    border: 1px solid var(--blokd-outline-variant);
    border-radius: var(--blokd-radius-md);
    background: var(--blokd-surface);
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.88rem;
  }

  /* Mobile-first stacked card layout (< 640px) */
  thead { display: none; }
  tbody { display: grid; }
  tbody tr {
    display: grid;
    gap: 0.4rem;
    padding: 0.85rem 1rem;
    border-bottom: 1px solid var(--blokd-outline-variant);
  }
  tbody tr:last-child { border-bottom: none; }
  tbody td {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0;
    border: none;
  }
  tbody td::before {
    content: attr(data-label);
    font-size: 0.74rem;
    font-weight: 650;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--blokd-on-surface-variant);
  }
  tbody td.empty {
    display: block;
    padding: 1.5rem;
    text-align: center;
    color: var(--blokd-on-surface-variant);
  }
  tbody td.empty::before { content: none; }

  /* Tabular layout at >= 640px */
  @media (min-width: 640px) {
    thead { display: table-header-group; }
    tbody { display: table-row-group; }
    tbody tr {
      display: table-row;
      padding: 0;
      border-bottom: none;
    }
    th,
    tbody td {
      display: table-cell;
      text-align: left;
      vertical-align: middle;
      padding: 0.7rem 0.9rem;
      border-bottom: 1px solid var(--blokd-outline-variant);
    }
    tbody td::before { content: none; }
    tbody tr:last-child td { border-bottom: none; }
    tbody tr:hover { background: var(--blokd-surface-low); }
    th {
      font-size: 0.76rem;
      font-weight: 650;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--blokd-on-surface-variant);
      background: var(--blokd-surface-low);
      white-space: nowrap;
    }
  }

  .sort-btn {
    border: none;
    background: transparent;
    color: inherit;
    font: inherit;
    text-transform: inherit;
    letter-spacing: inherit;
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    cursor: pointer;
    padding: 0;
  }
  .sort-btn:hover { color: var(--blokd-on-surface); }
  .mobile-sort {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    flex-wrap: wrap;
    font-size: 0.78rem;
    color: var(--blokd-on-surface-variant);
  }
  .mobile-sort-btn {
    border: 1px solid var(--blokd-outline-variant);
    background: var(--blokd-surface);
    color: var(--blokd-on-surface);
    border-radius: var(--blokd-radius-control);
    padding: 0.25rem 0.6rem;
    font: inherit;
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    cursor: pointer;
    touch-action: manipulation;
  }
  .mobile-sort-btn.is-sorted {
    background: var(--blokd-primary-container);
    color: var(--blokd-on-primary-container);
    border-color: transparent;
  }
  @media (min-width: 640px) {
    .mobile-sort { display: none; }
  }
`;

export interface ColumnDef<T> {
  key: string;
  header: string;
  sortable?: boolean;
  render?: (row: T) => View;
}

export function* DataTable<T extends Record<string, any>>(
  props: {
    rows: readonly T[];
    columns: readonly ColumnDef<T>[];
    rowKey: (row: T) => string | number;
    searchable?: boolean;
    searchPlaceholder?: string;
    selectable?: boolean;
    selectedKeys?: readonly (string | number)[];
    onSelectionChange?: (keys: (string | number)[]) => void;
    hideableColumns?: boolean;
    pageSize?: number;
    loading?: boolean;
    emptyText?: string;
    class?: string;
    className?: string;
  },
  ctx: Ctx,
) {
  let query = '';
  let sortKey = '';
  let sortDir: 'asc' | 'desc' = 'asc';
  let internalSelected = new Set<string | number>(props.selectedKeys ?? []);
  const hiddenCols = new Set<string>();
  let page = 1;

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      sortDir = sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      sortKey = key;
      sortDir = 'asc';
    }
    ctx.refresh();
  };

  for (props of ctx) {
    const q = query.trim().toLowerCase();
    let visible = q
      ? props.rows.filter((row) =>
          Object.values(row).some((val) =>
            String(val ?? '')
              .toLowerCase()
              .includes(q),
          ),
        )
      : [...props.rows];

    if (sortKey) {
      visible = [...visible].sort((a, b) => {
        const av = a[sortKey];
        const bv = b[sortKey];
        const cmp =
          typeof av === 'number' && typeof bv === 'number'
            ? av - bv
            : String(av ?? '').localeCompare(String(bv ?? ''));
        return sortDir === 'asc' ? cmp : -cmp;
      });
    }

    const totalPages = props.pageSize ? Math.max(1, Math.ceil(visible.length / props.pageSize)) : 1;
    if (page > totalPages) page = totalPages;
    const pagedRows = props.pageSize
      ? visible.slice((page - 1) * props.pageSize, page * props.pageSize)
      : visible;

    const displayedColumns = props.columns.filter((c) => !hiddenCols.has(c.key));
    const selectedSet = props.selectedKeys ? new Set(props.selectedKeys) : internalSelected;
    const allVisibleSelected =
      pagedRows.length > 0 && pagedRows.every((r) => selectedSet.has(props.rowKey(r)));

    const updateSelection = (nextSet: Set<string | number>) => {
      if (!props.selectedKeys) internalSelected = nextSet;
      props.onSelectionChange?.([...nextSet]);
      ctx.refresh();
    };

    const colSpanCount = displayedColumns.length + (props.selectable ? 1 : 0);

    yield (
      <div
        data-slot="data-table"
        class={[tableScope, props.class, props.className].filter(Boolean).join(' ')}
      >
        {props.searchable || props.hideableColumns ? (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.5rem',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            {props.searchable ? (
              <Input
                style={{ flex: '1 1 14rem' }}
                bind:value={query}
                placeholder={props.searchPlaceholder ?? 'Filter rows…'}
                leading={<Icon icon={Search} size={15} />}
              />
            ) : (
              <span />
            )}
            {props.hideableColumns ? (
              <div
                style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}
                role="group"
                aria-label="Toggle columns"
              >
                {props.columns.map((col) => {
                  const shown = !hiddenCols.has(col.key);
                  return (
                    <button
                      key={col.key}
                      type="button"
                      class="mobile-sort-btn"
                      aria-pressed={shown}
                      onClick={() => {
                        if (shown && displayedColumns.length > 1) hiddenCols.add(col.key);
                        else hiddenCols.delete(col.key);
                        ctx.refresh();
                      }}
                    >
                      {col.header}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
        ) : null}

        {displayedColumns.some((c) => c.sortable) ? (
          <div class="mobile-sort" role="group" aria-label="Sort table">
            <span>Sort:</span>
            {displayedColumns
              .filter((c) => c.sortable)
              .map((col) => {
                const isSorted = sortKey === col.key;
                return (
                  <button
                    key={col.key}
                    type="button"
                    class="mobile-sort-btn"
                    class:is-sorted={isSorted}
                    onClick={() => toggleSort(col.key)}
                  >
                    <span>{col.header}</span>
                    <Icon
                      icon={isSorted ? (sortDir === 'asc' ? ArrowUp : ArrowDown) : ArrowUpDown}
                      size={13}
                    />
                  </button>
                );
              })}
          </div>
        ) : null}

        <div class="table-shell">
          <table>
            <thead>
              <tr>
                {props.selectable ? (
                  <th style={{ width: '2.25rem' }}>
                    <input
                      type="checkbox"
                      aria-label="Select all rows"
                      checked={allVisibleSelected}
                      onChange={(e: Event) => {
                        const next = new Set(selectedSet);
                        const checked = (e.currentTarget as HTMLInputElement).checked;
                        for (const r of pagedRows) {
                          const k = props.rowKey(r);
                          if (checked) next.add(k);
                          else next.delete(k);
                        }
                        updateSelection(next);
                      }}
                    />
                  </th>
                ) : null}
                {displayedColumns.map((col) => {
                  const isSorted = sortKey === col.key;
                  const ariaSort = isSorted
                    ? sortDir === 'asc'
                      ? 'ascending'
                      : 'descending'
                    : 'none';
                  return (
                    <th key={col.key} aria-sort={col.sortable ? ariaSort : undefined}>
                      {col.sortable ? (
                        <button type="button" class="sort-btn" onClick={() => toggleSort(col.key)}>
                          <span>{col.header}</span>
                          <Icon
                            icon={
                              isSorted ? (sortDir === 'asc' ? ArrowUp : ArrowDown) : ArrowUpDown
                            }
                            size={14}
                          />
                        </button>
                      ) : (
                        col.header
                      )}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {props.loading ? (
                <tr>
                  <td colspan={colSpanCount} class="empty">
                    Loading rows…
                  </td>
                </tr>
              ) : pagedRows.length === 0 ? (
                <tr>
                  <td colspan={colSpanCount} class="empty">
                    {props.emptyText ?? 'No matching rows.'}
                  </td>
                </tr>
              ) : (
                pagedRows.map((row) => {
                  const rk = props.rowKey(row);
                  const rowSelected = selectedSet.has(rk);
                  return (
                    <tr key={rk} data-state={rowSelected ? 'selected' : undefined}>
                      {props.selectable ? (
                        <td data-label="Select">
                          <input
                            type="checkbox"
                            aria-label={`Select row ${String(rk)}`}
                            checked={rowSelected}
                            onChange={(e: Event) => {
                              const next = new Set(selectedSet);
                              if ((e.currentTarget as HTMLInputElement).checked) next.add(rk);
                              else next.delete(rk);
                              updateSelection(next);
                            }}
                          />
                        </td>
                      ) : null}
                      {displayedColumns.map((col) => (
                        <td key={col.key} data-label={col.header}>
                          {col.render ? col.render(row) : String(row[col.key] ?? '')}
                        </td>
                      ))}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {props.pageSize && totalPages > 1 ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.82rem',
              color: 'var(--blokd-on-surface-muted)',
            }}
          >
            <span>
              Page {page} of {totalPages}
            </span>
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              <button
                type="button"
                class="mobile-sort-btn"
                disabled={page <= 1}
                onClick={() => {
                  page = Math.max(1, page - 1);
                  ctx.refresh();
                }}
              >
                Prev
              </button>
              <button
                type="button"
                class="mobile-sort-btn"
                disabled={page >= totalPages}
                onClick={() => {
                  page = Math.min(totalPages, page + 1);
                  ctx.refresh();
                }}
              >
                Next
              </button>
            </div>
          </div>
        ) : null}
      </div>
    );
  }
}
