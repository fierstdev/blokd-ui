import { scope, signal } from '@fierst/blokd';
import { Button } from '../../ui/component/button';
import { DirectionProvider, VisuallyHidden, announce, useDirection } from '../../ui/primitive/a11y';

const box = scope`
  :scope { display: grid; justify-items: center; gap: 0.65rem; text-align: center; }
  .status { font-size: 0.84rem; color: var(--blokd-on-surface-muted); margin: 0; }
`;

function DirectionBadge() {
  const dir = useDirection();
  return <span class="status">Resolved direction context: {dir.toUpperCase()}</span>;
}

export function* Demo() {
  const count = signal(0);
  const rtl = signal(false);

  return () => (
    <DirectionProvider dir={rtl() ? 'rtl' : 'ltr'}>
      <div class={box} dir={rtl() ? 'rtl' : 'ltr'}>
        <DirectionBadge />
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              const next = count.peek() + 1;
              count.set(next);
              announce(`Saved draft revision ${next}`, 'polite');
            }}
          >
            Announce Save ({count()})<VisuallyHidden> to screen reader live region</VisuallyHidden>
          </Button>
          <Button size="sm" variant="outline" onClick={() => rtl.update((v) => !v)}>
            Toggle RTL
          </Button>
        </div>
      </div>
    </DirectionProvider>
  );
}
