import '../theme.css';
import { ChevronLeft, ChevronRight } from '@lucide/icons';
import { scope, type Ctx } from '@fierst/blokd';
import { Icon } from './icon';

const pagScope = scope`
  :scope {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    flex-wrap: wrap;
    font-family: var(--blokd-font-sans);
  }
  .pages {
    display: none;
    align-items: center;
    gap: 0.25rem;
  }
  .mobile-summary {
    font-size: 0.85rem;
    color: var(--blokd-on-surface-variant);
    font-family: var(--blokd-font-mono);
  }
  @media (min-width: 640px) {
    .pages { display: inline-flex; }
    .mobile-summary { display: none; }
  }

  .pg-btn {
    min-width: var(--blokd-control-sm);
    min-height: var(--blokd-control-sm);
    padding: 0 0.65rem;
    border-radius: var(--blokd-radius-control);
    border: 1px solid var(--blokd-outline-variant);
    background: var(--blokd-surface);
    color: var(--blokd-on-surface);
    font: inherit;
    font-size: 0.85rem;
    font-weight: 550;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.3rem;
    cursor: pointer;
    touch-action: manipulation;
    transition:
      background var(--blokd-dur-fast) var(--blokd-ease-standard),
      border-color var(--blokd-dur-fast) var(--blokd-ease-standard),
      border-radius var(--blokd-dur-fast) var(--blokd-ease-motion);
  }
  .pg-btn:hover:not(:disabled) {
    background: var(--blokd-surface-low);
    border-color: var(--blokd-outline);
  }
  .pg-btn:focus-visible { outline: none; box-shadow: var(--blokd-focus-ring); }
  .pg-btn:disabled { opacity: 0.42; cursor: not-allowed; }
  .pg-btn.is-current {
    background: var(--blokd-primary);
    color: var(--blokd-on-primary);
    border-color: var(--blokd-primary);
  }
  .ellipsis {
    padding: 0 0.35rem;
    color: var(--blokd-on-surface-variant);
    user-select: none;
  }
`;

function buildPageRange(current: number, total: number, siblings = 1): (number | 'ellipsis')[] {
  if (total <= 5 + siblings * 2) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const left = Math.max(2, current - siblings);
  const right = Math.min(total - 1, current + siblings);
  const out: (number | 'ellipsis')[] = [1];
  if (left > 2) out.push('ellipsis');
  for (let p = left; p <= right; p++) out.push(p);
  if (right < total - 1) out.push('ellipsis');
  out.push(total);
  return out;
}

export function* Pagination(
  props: {
    page?: number;
    defaultPage?: number;
    totalPages: number;
    siblings?: number;
    getHref?: (page: number) => string;
    onChange?: (page: number) => void;
    class?: string;
    className?: string;
  },
  ctx: Ctx,
) {
  let internal = props.defaultPage ?? 1;

  for (props of ctx) {
    const total = Math.max(1, props.totalPages);
    const isControlled = props.page !== undefined;
    const current = Math.max(1, Math.min(total, isControlled ? props.page! : internal));

    const goTo = (next: number) => {
      const clamped = Math.max(1, Math.min(total, next));
      if (clamped === current) return;
      if (!isControlled) internal = clamped;
      props.onChange?.(clamped);
    };

    const tokens = buildPageRange(current, total, props.siblings ?? 1);
    const prevDisabled = current <= 1;
    const nextDisabled = current >= total;

    yield (
      <nav
        aria-label="Pagination"
        data-slot="pagination"
        class={[pagScope, props.class, props.className].filter(Boolean).join(' ')}
      >
        {props.getHref && !prevDisabled ? (
          <a
            href={props.getHref(current - 1)}
            class="pg-btn"
            style={{ textDecoration: 'none' }}
            onClick={() => props.onChange?.(current - 1)}
          >
            <Icon icon={ChevronLeft} size={15} />
            <span>Prev</span>
          </a>
        ) : (
          <button
            type="button"
            class="pg-btn"
            disabled={prevDisabled}
            onClick={() => goTo(current - 1)}
          >
            <Icon icon={ChevronLeft} size={15} />
            <span>Prev</span>
          </button>
        )}

        <span class="mobile-summary" aria-live="polite">
          Page {current} / {total}
        </span>

        <div class="pages">
          {tokens.map((tok, idx) =>
            tok === 'ellipsis' ? (
              <span key={`e-${idx}`} class="ellipsis" aria-hidden="true">
                …
              </span>
            ) : props.getHref ? (
              <a
                key={tok}
                href={props.getHref(tok)}
                class="pg-btn"
                class:is-current={tok === current}
                aria-current={tok === current ? 'page' : undefined}
                style={{ textDecoration: 'none' }}
                onClick={() => props.onChange?.(tok)}
              >
                {tok}
              </a>
            ) : (
              <button
                key={tok}
                type="button"
                class="pg-btn"
                class:is-current={tok === current}
                aria-current={tok === current ? 'page' : undefined}
                onClick={() => goTo(tok)}
              >
                {tok}
              </button>
            ),
          )}
        </div>

        {props.getHref && !nextDisabled ? (
          <a
            href={props.getHref(current + 1)}
            class="pg-btn"
            style={{ textDecoration: 'none' }}
            onClick={() => props.onChange?.(current + 1)}
          >
            <span>Next</span>
            <Icon icon={ChevronRight} size={15} />
          </a>
        ) : (
          <button
            type="button"
            class="pg-btn"
            disabled={nextDisabled}
            onClick={() => goTo(current + 1)}
          >
            <span>Next</span>
            <Icon icon={ChevronRight} size={15} />
          </button>
        )}
      </nav>
    );
  }
}
