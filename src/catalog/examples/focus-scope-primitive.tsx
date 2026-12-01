import { scope, signal, type Ctx } from '@fierst/blokd';
import { Button } from '../../ui/component/button';
import { Input } from '../../ui/component/input';
import { focusScope } from '../../ui/primitive/focus-scope';

const wrap = scope`
  :scope { display: grid; justify-items: center; gap: 0.75rem; }
  .trap {
    width: min(100%, 22rem);
    display: grid;
    gap: 0.65rem;
    padding: 0.9rem;
    border-radius: var(--blokd-radius-md);
    border: 1px solid var(--blokd-border-strong);
    background: var(--blokd-surface-muted);
  }
  .actions { display: flex; justify-content: flex-end; gap: 0.5rem; }
`;

export function* Demo(_props: Record<string, never>, ctx: Ctx) {
  const trapped = signal(false);
  let trapEl: HTMLDivElement | null = null;
  let dispose: (() => void) | null = null;

  const release = () => {
    dispose?.();
    dispose = null;
  };
  ctx.onCleanup(release);

  return () => {
    ctx.afterRender(() => {
      if (trapped.peek() && trapEl && !dispose) {
        dispose = focusScope(() => trapEl, { trapped: true, loop: true });
      } else if (!trapped.peek() && dispose) {
        release();
      }
    });

    return (
      <div class={wrap}>
        {!trapped() ? (
          <Button size="sm" variant="outline" onClick={() => trapped.set(true)}>
            Activate Focus Trap
          </Button>
        ) : (
          <div
            class="trap"
            role="region"
            aria-label="Trapped focus scope"
            ref={(el: HTMLDivElement | null) => {
              trapEl = el;
            }}
          >
            <Input label="Project name" value="Blokd Primitives" />
            <div class="actions">
              <Button size="sm" variant="outline" onClick={() => trapped.set(false)}>
                Release Focus
              </Button>
              <Button size="sm" onClick={() => trapped.set(false)}>
                Save
              </Button>
            </div>
          </div>
        )}
      </div>
    );
  };
}
