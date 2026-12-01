import '../theme.css';
import { createContext, provide, scope, useContext, type Ctx, type View } from '@fierst/blokd';

interface TooltipProviderState {
  delayDuration: number;
  skipDelayDuration: number;
  lastClosedAt: number;
}

const TooltipProviderContext = createContext<TooltipProviderState | null>(null);

export function TooltipProvider({
  delayDuration = 160,
  skipDelayDuration = 300,
  children,
}: {
  delayDuration?: number;
  skipDelayDuration?: number;
  children?: View;
}) {
  provide(TooltipProviderContext, {
    delayDuration,
    skipDelayDuration,
    lastClosedAt: 0,
  });
  return children ?? null;
}

const tipScope = scope`
  :scope {
    position: relative;
    display: inline-flex;
    align-items: center;
  }
  .tip-bubble {
    position: absolute;
    z-index: 50;
    left: 50%;
    bottom: calc(100% + 6px);
    transform: translateX(-50%) translateY(3px) scale(0.97);
    opacity: 0;
    pointer-events: none;
    width: max-content;
    max-width: min(260px, calc(100vw - 2rem));
    text-align: center;
    padding: 0.32rem 0.62rem;
    border-radius: var(--blokd-radius-sm);
    background: var(--blokd-inverted-bg);
    color: var(--blokd-inverted-fg);
    box-shadow: var(--blokd-shadow-md);
    font-family: var(--blokd-font-sans);
    font-size: 0.75rem;
    font-weight: 500;
    transition:
      opacity var(--blokd-dur-fast) var(--blokd-ease-standard),
      transform var(--blokd-dur-fast) var(--blokd-ease-motion);
  }
  .tip-bubble.align-start { left: 0; transform: translateY(3px) scale(0.97); }
  .tip-bubble.align-end { left: auto; right: 0; transform: translateY(3px) scale(0.97); }
  .tip-bubble.side-bottom { bottom: auto; top: calc(100% + 6px); transform: translateX(-50%) translateY(-3px) scale(0.97); }
  .tip-bubble.side-bottom.align-start { transform: translateY(-3px) scale(0.97); }
  .tip-bubble.side-bottom.align-end { transform: translateY(-3px) scale(0.97); }
  .tip-bubble.is-open { opacity: 1; transform: translateX(-50%) translateY(0) scale(1); }
  .tip-bubble.align-start.is-open,
  .tip-bubble.align-end.is-open { transform: translateY(0) scale(1); }
  @media (hover: none) { .tip-bubble { display: none; } }
`;

let tipSeq = 0;

export function* Tooltip(
  props: {
    content: string;
    side?: 'top' | 'bottom';
    align?: 'center' | 'start' | 'end';
    delay?: number;
    class?: string;
    className?: string;
    children?: View;
  },
  ctx: Ctx,
) {
  const tipId = `blokd-tip-${++tipSeq}`;
  const provider = useContext(TooltipProviderContext);
  let open = false;
  let timer: ReturnType<typeof setTimeout> | null = null;

  const clearTimer = () => {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  };

  const show = (e?: Event) => {
    if ((e as PointerEvent)?.pointerType === 'touch') return;
    clearTimer();
    const withinSkipWindow =
      provider !== null &&
      provider.lastClosedAt > 0 &&
      Date.now() - provider.lastClosedAt <= provider.skipDelayDuration;
    const wait = withinSkipWindow ? 0 : (props.delay ?? provider?.delayDuration ?? 160);
    if (wait <= 0) {
      open = true;
      ctx.refresh();
      return;
    }
    timer = setTimeout(() => {
      open = true;
      ctx.refresh();
    }, wait);
  };

  const hide = () => {
    clearTimer();
    if (open) {
      open = false;
      if (provider) provider.lastClosedAt = Date.now();
      ctx.refresh();
    }
  };

  try {
    for (props of ctx) {
      const alignCls =
        props.align === 'start' ? 'align-start' : props.align === 'end' ? 'align-end' : '';
      yield (
        <span
          data-slot="tooltip"
          class={[tipScope, props.class, props.className].filter(Boolean).join(' ')}
          aria-describedby={open ? tipId : undefined}
          on:pointerenter={show}
          on:pointerleave={hide}
          on:focusin={show}
          on:focusout={hide}
          onKeyDown={(e: KeyboardEvent) => {
            if (e.key === 'Escape') hide();
          }}
        >
          {props.children}
          <span
            id={tipId}
            role="tooltip"
            class={['tip-bubble', props.side === 'bottom' ? 'side-bottom' : '', alignCls]
              .filter(Boolean)
              .join(' ')}
            class:is-open={open}
          >
            {props.content}
          </span>
        </span>
      );
    }
  } finally {
    clearTimer();
  }
}
