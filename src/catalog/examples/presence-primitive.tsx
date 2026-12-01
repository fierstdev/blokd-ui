import { scope, signal } from '@fierst/blokd';
import { Button } from '../../ui/component/button';
import { Presence } from '../../ui/primitive/presence';

const stage = scope`
  :scope { display: grid; justify-items: center; gap: 0.75rem; }
  .card {
    padding: 0.65rem 1rem;
    border-radius: var(--blokd-radius-md);
    border: 1px solid var(--blokd-border);
    background: var(--blokd-surface-muted);
    font-size: 0.85rem;
    transition: opacity var(--blokd-dur-med) var(--blokd-ease-standard), transform var(--blokd-dur-med) var(--blokd-ease-motion);
  }
  .card[data-phase="exiting"] { opacity: 0; transform: scale(0.96); }
`;

export function* Demo() {
  const open = signal(true);
  return () => (
    <div class={stage}>
      <Button size="sm" variant="outline" onClick={() => open.update((v) => !v)}>
        {open() ? 'Hide Surface' : 'Show Surface'}
      </Button>
      <Presence present={open()}>
        {({ phase, ref }) => (
          <div ref={ref} class="card" data-phase={phase}>
            Mounted presence surface ({phase})
          </div>
        )}
      </Presence>
    </div>
  );
}
