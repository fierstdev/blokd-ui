import { scope, signal, type Ctx } from '@fierst/blokd';
import { Button } from '../../ui/component/button';
import { dismissableLayer } from '../../ui/primitive/dismissable-layer';

const wrap = scope`
  :scope { display: grid; justify-items: center; gap: 0.75rem; }
  .layer {
    padding: 0.8rem 1rem;
    border-radius: var(--blokd-radius-md);
    border: 1px solid var(--blokd-border-strong);
    background: var(--blokd-surface-muted);
    font-size: 0.84rem;
    text-align: center;
  }
`;

export function* Demo(_props: Record<string, never>, ctx: Ctx) {
  const open = signal(false);
  const lastReason = signal('none');
  let layerEl: HTMLDivElement | null = null;
  let triggerEl: HTMLElement | null = null;
  let dispose: (() => void) | null = null;

  const stop = () => {
    dispose?.();
    dispose = null;
  };
  ctx.onCleanup(stop);

  return () => {
    ctx.afterRender(() => {
      if (open.peek() && layerEl && !dispose) {
        dispose = dismissableLayer(() => layerEl, {
          insideElements: () => [triggerEl],
          onDismiss: (reason) => {
            lastReason.set(reason);
            open.set(false);
          },
        });
      } else if (!open.peek() && dispose) {
        stop();
      }
    });

    return (
      <div
        class={wrap}
        ref={(el: HTMLDivElement | null) => {
          triggerEl = el?.querySelector('button') ?? null;
        }}
      >
        <Button size="sm" variant="outline" onClick={() => open.update((v) => !v)}>
          {open() ? 'Close Layer' : 'Open Dismissable Layer'}
        </Button>
        {open() ? (
          <div
            class="layer"
            ref={(el: HTMLDivElement | null) => {
              layerEl = el;
            }}
          >
            Press Escape or click outside to dismiss.
          </div>
        ) : (
          <span style={{ fontSize: '0.82rem', color: 'var(--blokd-on-surface-muted)' }}>
            Last dismiss reason: {lastReason()}
          </span>
        )}
      </div>
    );
  };
}
