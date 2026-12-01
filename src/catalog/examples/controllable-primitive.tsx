import { scope, signal } from '@fierst/blokd';
import { Button } from '../../ui/component/button';
import { createControllableState } from '../../ui/primitive/controllable';

const box = scope`
  :scope { display: grid; gap: 0.75rem; justify-items: center; text-align: center; }
  .actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.5rem; }
  .status { font-size: 0.85rem; color: var(--blokd-on-surface-muted); margin: 0; }
`;

export function* Demo() {
  const parentLocked = signal(false);
  const count = createControllableState({
    prop: () => (parentLocked() ? 10 : undefined),
    defaultProp: 1,
  });

  return () => (
    <div class={box}>
      <p class="status">
        Mode: <strong>{count.isControlled ? 'Controlled (pinned to 10)' : 'Uncontrolled'}</strong> ·
        Value: <strong>{count()}</strong>
      </p>
      <div class="actions">
        <Button size="sm" variant="outline" onClick={() => count.set((n) => n + 1)}>
          Increment
        </Button>
        <Button size="sm" variant="outline" onClick={() => count.reset()}>
          Reset
        </Button>
        <Button size="sm" onClick={() => parentLocked.update((v) => !v)}>
          {parentLocked() ? 'Unlock Prop' : 'Pin Controlled Prop'}
        </Button>
      </div>
    </div>
  );
}
