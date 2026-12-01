import { scope, signal, type Ctx } from '@fierst/blokd';
import { Button } from '../../ui/component/button';
import { getScrollLockCount, lockBodyScroll } from '../../ui/primitive/scroll-lock';

const wrap = scope`
  :scope { display: grid; justify-items: center; gap: 0.65rem; text-align: center; }
  .status { margin: 0; font-size: 0.84rem; color: var(--blokd-on-surface-muted); }
`;

export function* Demo(_props: Record<string, never>, ctx: Ctx) {
  const locks = signal<(() => void)[]>([]);

  const releaseAll = () => {
    for (const unlock of locks.peek()) unlock();
    locks.set([]);
  };
  ctx.onCleanup(releaseAll);

  return () => (
    <div class={wrap}>
      <p class="status">
        Active reference-counted scroll locks: <strong>{locks().length}</strong> (DOM count:{' '}
        {getScrollLockCount()})
      </p>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Button
          size="sm"
          variant="outline"
          onClick={() => locks.update((list) => [...list, lockBodyScroll()])}
        >
          Acquire Lock
        </Button>
        <Button
          size="sm"
          variant="outline"
          disabled={locks().length === 0}
          onClick={() => {
            const list = [...locks.peek()];
            list.pop()?.();
            locks.set(list);
          }}
        >
          Release One
        </Button>
      </div>
    </div>
  );
}
