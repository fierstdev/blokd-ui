import { scope, signal } from '@fierst/blokd';
import { Button } from '../../ui/component/button';
import { Slot } from '../../ui/primitive/slot';

const row = scope`
  :scope { display: grid; place-items: center; gap: 0.75rem; text-align: center; }
  .meta { font-size: 0.82rem; color: var(--blokd-on-surface-muted); margin: 0; }
`;

export function* Demo() {
  const clicks = signal(0);
  return () => (
    <div class={row}>
      <Slot
        data-slot="composed-trigger"
        onClick={() => {
          clicks.update((n) => n + 1);
        }}
      >
        <Button variant="outline">Composed Trigger ({clicks()})</Button>
      </Slot>
      <p class="meta">Merges ARIA, data attributes, refs, and event handlers onto a child.</p>
    </div>
  );
}
