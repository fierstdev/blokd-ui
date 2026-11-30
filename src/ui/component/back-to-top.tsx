import '../theme.css';
import { ArrowUp } from '@lucide/icons';
import { scope, type Ctx } from '@fierst/blokd';
import { Icon } from './icon';

const bttScope = scope`
  :scope {
    position: fixed;
    right: calc(1.25rem + var(--blokd-safe-right));
    bottom: calc(1.25rem + var(--blokd-safe-bottom));
    z-index: 40;
    height: 38px;
    padding: 0 0.85rem;
    border-radius: 9999px;
    border: 1px solid var(--blokd-border);
    background: var(--blokd-surface);
    color: var(--blokd-on-surface);
    box-shadow: var(--blokd-shadow-md);
    font-family: var(--blokd-font-sans);
    font-size: 0.8125rem;
    font-weight: 500;
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    cursor: pointer;
    transition: transform var(--blokd-dur-fast), background-color var(--blokd-dur-fast);
  }
  :scope:hover { background: var(--blokd-surface-muted); transform: translateY(-2px); }
  :scope:focus-visible { outline: none; box-shadow: var(--blokd-focus-ring), var(--blokd-shadow-md); }
`;

export function* BackToTop(
  props: {
    threshold?: number;
    label?: string;
    class?: string;
  },
  ctx: Ctx,
) {
  let visible = false;

  if (typeof window !== 'undefined') {
    const onScroll = () => {
      const next = window.scrollY > (props.threshold ?? 320);
      if (next !== visible) {
        visible = next;
        ctx.refresh();
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true, signal: ctx.signal });
  }

  for (props of ctx) {
    if (!visible) {
      yield null;
      continue;
    }
    yield (
      <button
        type="button"
        class={[bttScope, props.class].filter(Boolean).join(' ')}
        aria-label={props.label ?? 'Back to top'}
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
              ? 'instant'
              : 'smooth',
          })
        }
      >
        <Icon icon={ArrowUp} size={14} />
        <span>{props.label ?? 'Top'}</span>
      </button>
    );
  }
}
