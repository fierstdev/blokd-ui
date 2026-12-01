// PR-04 — Presence Lifecycle (Enter/Exit Animation & Transition Coordination + Interruption Cleanup)
import { signal, type Ctx, type View } from '@fierst/blokd';

export type PresencePhase = 'mounted' | 'exiting' | 'unmounted';

function isReducedMotionPreferred(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function parseMaxDurationMs(list: string): number {
  if (!list) return 0;
  let maxMs = 0;
  for (const raw of list.split(',')) {
    const s = raw.trim();
    if (!s) continue;
    if (s.endsWith('ms')) {
      const v = Number.parseFloat(s);
      if (Number.isFinite(v) && v > maxMs) maxMs = v;
    } else if (s.endsWith('s')) {
      const v = Number.parseFloat(s) * 1000;
      if (Number.isFinite(v) && v > maxMs) maxMs = v;
    }
  }
  return maxMs;
}

function hasActiveMotion(el: HTMLElement): number {
  if (typeof window === 'undefined' || typeof window.getComputedStyle !== 'function') return 0;
  const cs = window.getComputedStyle(el);
  const animName = cs.animationName || 'none';
  const animDur =
    animName !== 'none'
      ? parseMaxDurationMs(cs.animationDuration) + parseMaxDurationMs(cs.animationDelay)
      : 0;
  const transDur =
    parseMaxDurationMs(cs.transitionDuration) + parseMaxDurationMs(cs.transitionDelay);
  return Math.max(animDur, transDur);
}

/**
 * Waits for CSS animations or transitions on `el` to finish (or `fallbackMs` safety bound),
 * returning an immediate cancellation disposer if interrupted (`PR-04`).
 */
export function observeExitAnimation(
  el: HTMLElement | null,
  onComplete: () => void,
  fallbackMs = 320,
): () => void {
  if (!el || typeof window === 'undefined' || isReducedMotionPreferred() || !el.isConnected) {
    onComplete();
    return () => {};
  }

  const detectedMs = hasActiveMotion(el);
  if (detectedMs <= 0) {
    onComplete();
    return () => {};
  }

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    cleanup();
    onComplete();
  };

  const onEnd = (event: Event) => {
    if (event.target === el) finish();
  };

  const timeoutMs = Math.min(Math.max(detectedMs + 50, 60), fallbackMs);
  const timer = window.setTimeout(finish, timeoutMs);
  el.addEventListener('animationend', onEnd);
  el.addEventListener('animationcancel', onEnd);
  el.addEventListener('transitionend', onEnd);
  el.addEventListener('transitioncancel', onEnd);

  function cleanup() {
    window.clearTimeout(timer);
    el?.removeEventListener('animationend', onEnd);
    el?.removeEventListener('animationcancel', onEnd);
    el?.removeEventListener('transitionend', onEnd);
    el?.removeEventListener('transitioncancel', onEnd);
  }

  return () => {
    done = true;
    cleanup();
  };
}

export interface PresenceRenderState {
  readonly phase: PresencePhase;
  readonly isPresent: boolean;
  readonly ref: (el: HTMLElement | null) => void;
}

export interface PresenceProps {
  present: boolean;
  forceMount?: boolean;
  exitTimeoutMs?: number;
  onExitComplete?: () => void;
  children: View | ((state: PresenceRenderState) => View);
}

/**
 * Coordinates mount/exit lifecycle so `[data-state="closed"]` CSS animations can complete
 * before DOM removal, while safely cancelling stale exit timers on rapid toggle (`PR-04`).
 */
export function* Presence(props: PresenceProps, ctx: Ctx<PresenceProps>) {
  const phase = signal<PresencePhase>(props.present ? 'mounted' : 'unmounted');
  let node: HTMLElement | null = null;
  let cancelExit: (() => void) | null = null;
  let prevPresent = props.present;

  const stopPendingExit = () => {
    if (cancelExit) {
      cancelExit();
      cancelExit = null;
    }
  };

  ctx.onCleanup(stopPendingExit);

  return () => {
    const nowPresent = Boolean(props.present);
    if (nowPresent !== prevPresent) {
      prevPresent = nowPresent;
      stopPendingExit();
      if (nowPresent) {
        phase.set('mounted');
      } else if (phase.peek() !== 'unmounted') {
        if (!node || typeof window === 'undefined' || isReducedMotionPreferred()) {
          phase.set('unmounted');
          props.onExitComplete?.();
        } else {
          phase.set('exiting');
          ctx.afterRender(() => {
            if (props.present) return;
            cancelExit = observeExitAnimation(
              node,
              () => {
                cancelExit = null;
                if (!props.present) {
                  phase.set('unmounted');
                  props.onExitComplete?.();
                }
              },
              props.exitTimeoutMs ?? 320,
            );
          });
        }
      }
    }

    const currentPhase = phase();
    if (!props.forceMount && !nowPresent && currentPhase === 'unmounted') {
      return null;
    }

    if (typeof props.children === 'function') {
      return props.children({
        phase: nowPresent ? 'mounted' : currentPhase,
        isPresent: nowPresent,
        ref: (el) => {
          node = el;
        },
      });
    }
    return props.children;
  };
}
