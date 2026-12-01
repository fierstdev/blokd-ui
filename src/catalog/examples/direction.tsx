import { scope, signal } from '@fierst/blokd';
import { Button } from '../../ui/component/button';
import { DirectionProvider, useDirection } from '../../ui/component/direction';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .stack { width: min(100%, 24rem); display: grid; gap: 0.75rem; justify-items: center; }
  .box {
    width: 100%;
    padding: 0.85rem 1rem;
    border: 1px solid var(--blokd-border);
    border-radius: var(--blokd-radius-md);
    background: var(--blokd-surface-low);
    font-size: 0.88rem;
  }
`;

function ReadDirection() {
  const dir = useDirection();
  return (
    <div dir={dir} class="box">
      Active reading direction: <strong>{dir.toUpperCase()}</strong>
    </div>
  );
}

export function* Demo() {
  const rtl = signal(true);
  return () => (
    <div class={wrap}>
      <div class="stack">
        <Button variant="outline" onClick={() => rtl.set(!rtl())}>
          Toggle Direction ({rtl() ? 'RTL' : 'LTR'})
        </Button>
        <DirectionProvider dir={rtl() ? 'rtl' : 'ltr'}>
          <ReadDirection />
        </DirectionProvider>
      </div>
    </div>
  );
}
