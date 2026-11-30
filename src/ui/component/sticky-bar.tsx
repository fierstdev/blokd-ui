import '../theme.css';
import { scope, type View } from '@fierst/blokd';

const barScope = scope`
  :scope {
    position: fixed;
    left: 50%;
    bottom: calc(1rem + var(--blokd-safe-bottom));
    transform: translateX(-50%) translateY(0);
    z-index: 45;
    width: min(560px, calc(100vw - 1.5rem));
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    flex-wrap: wrap;
    padding: 0.65rem 0.9rem;
    border-radius: var(--blokd-radius-lg);
    font-family: var(--blokd-font-sans);
    transition:
      opacity var(--blokd-dur-med) var(--blokd-ease-standard),
      transform var(--blokd-dur-med) var(--blokd-ease-motion);
  }
  .sb-msg { font-size: 0.85rem; font-weight: 500; color: var(--blokd-on-surface); }
  .sb-actions { display: flex; align-items: center; gap: 0.45rem; flex-wrap: wrap; }
`;

export function StickyActionBar({
  open = true,
  message,
  actions,
  class: extraClass,
}: {
  open?: boolean;
  message: View;
  actions?: View;
  class?: string;
}) {
  if (!open) return null;
  return (
    <div
      role="region"
      aria-label="Action bar"
      class={['blokd-surface-popover', barScope, extraClass].filter(Boolean).join(' ')}
    >
      <div class="sb-msg">{message}</div>
      {actions ? <div class="sb-actions">{actions}</div> : null}
    </div>
  );
}
