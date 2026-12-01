import { scope, signal } from '@fierst/blokd';
import { Button } from '../../ui/component/button';
import { Portal } from '../../ui/primitive/portal';

const wrap = scope`
  :scope { display: grid; justify-items: center; gap: 0.65rem; text-align: center; }
  .hint { margin: 0; font-size: 0.82rem; color: var(--blokd-on-surface-muted); }
`;

const banner = scope`
  :scope {
    position: fixed;
    right: 1rem;
    bottom: 1rem;
    z-index: 40;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.65rem 0.9rem;
    border-radius: var(--blokd-radius-md);
    border: 1px solid var(--blokd-border);
    background: var(--blokd-surface);
    color: var(--blokd-on-surface);
    box-shadow: var(--blokd-shadow-md);
    font-size: 0.84rem;
  }
`;

export function* Demo() {
  const active = signal(false);
  return () => (
    <div class={wrap}>
      <Button size="sm" variant="outline" onClick={() => active.update((v) => !v)}>
        {active() ? 'Unmount Portal' : 'Mount Body Portal'}
      </Button>
      <p class="hint">Projects children into document.body with automatic cleanup.</p>
      {active() ? (
        <Portal>
          <div class={banner} role="status">
            <span>Portaled into document.body</span>
            <Button size="xs" variant="ghost" onClick={() => active.set(false)}>
              Dismiss
            </Button>
          </div>
        </Portal>
      ) : null}
    </div>
  );
}
