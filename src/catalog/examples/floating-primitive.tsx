import { scope, signal, type Ctx } from '@fierst/blokd';
import { Button } from '../../ui/component/button';
import { autoUpdateFloating } from '../../ui/primitive/floating';
import { Portal } from '../../ui/primitive/portal';

const wrap = scope`
  :scope { display: flex; justify-content: center; }
`;

const card = scope`
  :scope {
    z-index: 50;
    padding: 0.6rem 0.85rem;
    border-radius: var(--blokd-radius-md);
    border: 1px solid var(--blokd-border);
    background: var(--blokd-surface);
    color: var(--blokd-on-surface);
    box-shadow: var(--blokd-shadow-md);
    font-size: 0.82rem;
  }
`;

export function* Demo(_props: Record<string, never>, ctx: Ctx) {
  const open = signal(false);
  let anchorEl: HTMLElement | null = null;
  let floatingEl: HTMLDivElement | null = null;
  let dispose: (() => void) | null = null;

  const stop = () => {
    dispose?.();
    dispose = null;
  };
  ctx.onCleanup(stop);

  return () => {
    ctx.afterRender(() => {
      if (open.peek() && anchorEl && floatingEl && !dispose) {
        dispose = autoUpdateFloating(
          () => anchorEl,
          () => floatingEl,
          { side: 'bottom', align: 'center', sideOffset: 6 },
        );
      } else if (!open.peek() && dispose) {
        stop();
      }
    });

    return (
      <div
        class={wrap}
        ref={(el: HTMLDivElement | null) => {
          anchorEl = el?.querySelector('button') ?? null;
        }}
      >
        <Button size="sm" variant="outline" onClick={() => open.update((v) => !v)}>
          {open() ? 'Hide Anchored Card' : 'Show Anchored Card'}
        </Button>
        {open() ? (
          <Portal>
            <div
              class={card}
              ref={(el: HTMLDivElement | null) => {
                floatingEl = el;
              }}
            >
              Collision-aware floating card
            </div>
          </Portal>
        ) : null}
      </div>
    );
  };
}
