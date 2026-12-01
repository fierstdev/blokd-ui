import { scope, signal, type Ctx } from '@fierst/blokd';
import { rovingFocus } from '../../ui/primitive/roving-focus';

const bar = scope`
  :scope { display: grid; justify-items: center; gap: 0.65rem; }
  .group {
    display: inline-flex;
    gap: 0.35rem;
    padding: 0.3rem;
    border-radius: var(--blokd-radius-md);
    border: 1px solid var(--blokd-border);
    background: var(--blokd-surface-muted);
  }
  button {
    padding: 0.38rem 0.75rem;
    border: 0;
    border-radius: var(--blokd-radius-sm);
    background: transparent;
    color: var(--blokd-on-surface);
    font: inherit;
    font-size: 0.84rem;
    cursor: pointer;
  }
  button[data-state="active"] {
    background: var(--blokd-surface);
    box-shadow: var(--blokd-shadow-xs);
    font-weight: 550;
  }
  button:disabled { opacity: 0.45; cursor: not-allowed; }
  button:focus-visible { outline: 2px solid var(--blokd-focus-color); outline-offset: 1px; }
`;

export function* Demo(_props: Record<string, never>, ctx: Ctx) {
  const active = signal('left');
  let toolbarEl: HTMLDivElement | null = null;
  let dispose: (() => void) | null = null;
  ctx.onCleanup(() => dispose?.());

  return () => {
    ctx.afterRender(() => {
      if (toolbarEl && !dispose) {
        dispose = rovingFocus(() => toolbarEl, { orientation: 'horizontal' });
      }
    });

    return (
      <div class={bar}>
        <div
          class="group"
          role="toolbar"
          aria-label="Text alignment"
          ref={(el: HTMLDivElement | null) => {
            toolbarEl = el;
          }}
        >
          {(['left', 'center', 'right', 'justify'] as const).map((align) => (
            <button
              key={align}
              type="button"
              data-roving-item=""
              disabled={align === 'justify'}
              data-state={active() === align ? 'active' : 'inactive'}
              onClick={() => active.set(align)}
            >
              {align[0].toUpperCase() + align.slice(1)}
            </button>
          ))}
        </div>
      </div>
    );
  };
}
