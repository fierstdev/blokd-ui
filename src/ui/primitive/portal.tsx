// PR-05 — Owner-Document-Aware Portal with SSR Safety & Deterministic Cleanup
import { render, signal, type Ctx, type View } from '@fierst/blokd';
import { useId } from './context';

export interface PortalProps {
  /** Custom target container (defaults to `ownerDocument.body` on the client) */
  container?: Element | DocumentFragment | null;
  /** Render inline in place without portaling (useful for non-portaled modes or tests) */
  disabled?: boolean;
  /** Optional logical owner ID linking a portaled child overlay to its parent dismissable layer */
  ownerId?: string;
  children?: View;
}

/**
 * Projects `children` into `container ?? ownerDocument.body` on the client while remaining
 * 100% pure during SSR (`PR-05`). Automatically disposes the portaled root and removes the
 * host node on unmount or route navigation—leaving zero orphan nodes in `document.body`.
 */
export function* Portal(props: PortalProps, ctx: Ctx<PortalProps>) {
  const portalId = useId(undefined, 'portal');
  const revision = signal(0);
  let anchorCommentRef: HTMLElement | null = null;
  let hostEl: HTMLDivElement | null = null;
  let disposePortaledRender: (() => void) | null = null;
  let activeContainer: Element | DocumentFragment | null = null;

  const teardownPortal = () => {
    if (disposePortaledRender) {
      disposePortaledRender();
      disposePortaledRender = null;
    }
    if (hostEl) {
      hostEl.remove();
      hostEl = null;
    }
    activeContainer = null;
  };

  ctx.onCleanup(teardownPortal);

  const ensureMounted = () => {
    if (typeof document === 'undefined' || props.disabled) {
      teardownPortal();
      return;
    }
    const ownerDoc = anchorCommentRef?.ownerDocument ?? document;
    const target = props.container === undefined ? ownerDoc.body : props.container;
    if (!target) {
      teardownPortal();
      return;
    }
    if (activeContainer === target && hostEl) {
      if (props.ownerId) hostEl.setAttribute('data-blokd-portal-owner', props.ownerId);
      else hostEl.removeAttribute('data-blokd-portal-owner');
      return;
    }

    teardownPortal();
    activeContainer = target;
    hostEl = ownerDoc.createElement('div');
    hostEl.setAttribute('data-blokd-portal', portalId);
    if (props.ownerId) {
      hostEl.setAttribute('data-blokd-portal-owner', props.ownerId);
    }
    const dirAttr =
      anchorCommentRef?.closest('[dir]')?.getAttribute('dir') ??
      ownerDoc.documentElement.getAttribute('dir');
    if (dirAttr) {
      hostEl.setAttribute('dir', dirAttr);
    }
    target.appendChild(hostEl);

    function PortaledSubtree() {
      return () => {
        revision();
        return props.children ?? null;
      };
    }

    disposePortaledRender = render(<PortaledSubtree />, hostEl);
  };

  return () => {
    if (props.disabled) {
      teardownPortal();
      return props.children ?? null;
    }
    if (typeof document === 'undefined') {
      return null;
    }
    revision.update((n) => n + 1);
    ctx.afterRender(ensureMounted);
    return (
      <span
        hidden
        data-blokd-portal-anchor={portalId}
        ref={(el: HTMLSpanElement | null) => {
          anchorCommentRef = el;
        }}
      />
    );
  };
}
