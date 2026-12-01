import '../theme.css';
import { PanelLeft } from '@lucide/icons';
import { scope, signal, type Ctx, type View } from '@fierst/blokd';
import { createStrictContext } from '../primitive/context';
import { createControllableState } from '../primitive/controllable';
import { Button } from './button';
import { Icon } from './icon';
import { Sheet } from './sheet';
import { SidebarNav, type SidebarNavGroup } from './sidebar-nav';

export { SidebarNav, type SidebarNavGroup };

export interface SidebarContextValue {
  open: () => boolean;
  setOpen: (next: boolean) => void;
  openMobile: () => boolean;
  setOpenMobile: (next: boolean) => void;
  isMobile: () => boolean;
  toggleSidebar: () => void;
  state: () => 'expanded' | 'collapsed';
}

const [provideSidebar, useSidebar] = createStrictContext<SidebarContextValue>('SidebarProvider');
export { useSidebar };

const providerScope = scope`
  :scope {
    display: flex;
    width: 100%;
    min-height: 18rem;
    border: 1px solid var(--blokd-border);
    border-radius: var(--blokd-radius-lg);
    overflow: hidden;
    background: var(--blokd-bg);
    color: var(--blokd-on-surface);
  }
`;

const sidebarScope = scope`
  :scope {
    width: 15.5rem;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    background: var(--sidebar, var(--blokd-surface-muted));
    color: var(--sidebar-foreground, var(--blokd-on-surface));
    border-inline-end: 1px solid var(--sidebar-border, var(--blokd-border));
    transition: width var(--blokd-dur-med) var(--blokd-ease-motion);
    overflow: hidden;
  }
  :scope[data-state="collapsed"] {
    width: 3.25rem;
  }
  :scope[data-state="collapsed"] [data-sidebar="group-label"],
  :scope[data-state="collapsed"] [data-sidebar="label-text"] {
    display: none;
  }
  @media (max-width: 767px) {
    :scope { display: none; }
  }
  .sb-header, .sb-footer { padding: 0.65rem; border-bottom: 1px solid var(--sidebar-border, var(--blokd-border)); }
  .sb-footer { border-bottom: 0; border-top: 1px solid var(--sidebar-border, var(--blokd-border)); margin-top: auto; }
  .sb-content { flex: 1; overflow-y: auto; padding: 0.65rem; display: grid; gap: 0.75rem; align-content: start; }
  .sb-group-label {
    font-size: 0.72rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--blokd-on-surface-muted);
    padding: 0.25rem 0.45rem;
  }
  .sb-menu { list-style: none; margin: 0; padding: 0; display: grid; gap: 2px; }
  .sb-menu-btn {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.45rem 0.55rem;
    border-radius: var(--blokd-radius-sm);
    border: 0;
    background: transparent;
    color: var(--sidebar-foreground, var(--blokd-on-surface));
    text-decoration: none;
    font: inherit;
    font-size: 0.85rem;
    font-weight: 500;
    cursor: pointer;
    text-align: start;
  }
  .sb-menu-btn:hover,
  .sb-menu-btn[data-active="true"] {
    background: var(--sidebar-accent, var(--blokd-surface-accent));
    color: var(--sidebar-accent-foreground, var(--blokd-on-surface));
  }
`;

export function* SidebarProvider(
  props: {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Optional client-only persistence key (never read during SSR to prevent hydration mismatch). */
    storageKey?: string;
    class?: string;
    className?: string;
    children?: View;
  },
  ctx: Ctx,
) {
  const openState = createControllableState<boolean>({
    prop: () => props.open,
    defaultProp: props.defaultOpen ?? true,
    onChange: (next) => {
      if (props.storageKey && typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(props.storageKey, String(next));
        } catch {}
      }
      props.onOpenChange?.(next);
    },
    caller: 'SidebarProvider',
  });
  const mobileOpen = signal(false);
  const mobileMatch = signal(false);
  let restoredStorage = false;

  const isMobileViewport = () =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(max-width: 767px)').matches
      : false;

  const toggleSidebar = () => {
    if (isMobileViewport()) {
      mobileOpen.update((v) => !v);
    } else {
      openState.set((v) => !v);
    }
  };

  provideSidebar({
    open: () => openState(),
    setOpen: (next) => openState.set(next),
    openMobile: () => mobileOpen(),
    setOpenMobile: (next) => mobileOpen.set(next),
    isMobile: () => mobileMatch(),
    toggleSidebar,
    state: () => (openState() ? 'expanded' : 'collapsed'),
  });

  if (typeof window !== 'undefined') {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        toggleSidebar();
      }
    };
    window.addEventListener('keydown', onKeyDown, { signal: ctx.signal });
  }

  return () => {
    ctx.afterRender(() => {
      mobileMatch.set(isMobileViewport());
      if (
        props.storageKey &&
        !restoredStorage &&
        typeof window !== 'undefined' &&
        props.open === undefined
      ) {
        restoredStorage = true;
        try {
          const saved = window.localStorage.getItem(props.storageKey);
          if (saved === 'true' || saved === 'false') {
            openState.set(saved === 'true');
          }
        } catch {}
      }
    });

    return (
      <div
        data-slot="sidebar-wrapper"
        class={[providerScope, props.class, props.className].filter(Boolean).join(' ')}
      >
        {props.children}
      </div>
    );
  };
}

export function Sidebar({
  side = 'left',
  class: cls,
  className,
  children,
}: {
  side?: 'left' | 'right';
  class?: string;
  className?: string;
  children?: View;
}) {
  const sb = useSidebar('Sidebar');
  const currentState = sb.state();

  return (
    <>
      <aside
        data-slot="sidebar"
        data-state={currentState}
        data-side={side}
        class={[sidebarScope, cls, className].filter(Boolean).join(' ')}
      >
        {children}
      </aside>
      <Sheet
        side={side}
        title="Sidebar Navigation"
        open={[() => sb.openMobile(), (v: boolean) => sb.setOpenMobile(v)]}
      >
        {children}
      </Sheet>
    </>
  );
}

export function SidebarTrigger({
  class: cls,
  className,
  onClick,
}: {
  class?: string;
  className?: string;
  onClick?: (e: MouseEvent) => void;
}) {
  const sb = useSidebar('SidebarTrigger');
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      data-slot="sidebar-trigger"
      aria-label="Toggle Sidebar"
      aria-expanded={sb.open()}
      class={[cls, className].filter(Boolean).join(' ')}
      onClick={(e: MouseEvent) => {
        onClick?.(e);
        if (!e.defaultPrevented) sb.toggleSidebar();
      }}
    >
      <Icon icon={PanelLeft} size={16} />
    </Button>
  );
}

export function SidebarInset({
  class: cls,
  className,
  children,
}: {
  class?: string;
  className?: string;
  children?: View;
}) {
  return (
    <div
      data-slot="sidebar-inset"
      style={{
        flex: '1',
        minWidth: '0',
        padding: '1rem',
        display: 'grid',
        gap: '0.75rem',
        alignContent: 'start',
      }}
      class={[cls, className].filter(Boolean).join(' ') || undefined}
    >
      {children}
    </div>
  );
}

export function SidebarHeader({ children }: { children?: View }) {
  return (
    <div data-slot="sidebar-header" class="sb-header">
      {children}
    </div>
  );
}

export function SidebarContent({ children }: { children?: View }) {
  return (
    <div data-slot="sidebar-content" class="sb-content">
      {children}
    </div>
  );
}

export function SidebarFooter({ children }: { children?: View }) {
  return (
    <div data-slot="sidebar-footer" class="sb-footer">
      {children}
    </div>
  );
}

export function SidebarGroup({ children }: { children?: View }) {
  return <div data-slot="sidebar-group">{children}</div>;
}

export function SidebarGroupLabel({ children }: { children?: View }) {
  return (
    <div data-slot="sidebar-group-label" data-sidebar="group-label" class="sb-group-label">
      {children}
    </div>
  );
}

export function SidebarMenu({ children }: { children?: View }) {
  return (
    <ul data-slot="sidebar-menu" class="sb-menu">
      {children}
    </ul>
  );
}

export function SidebarMenuItem({ children }: { children?: View }) {
  return <li data-slot="sidebar-menu-item">{children}</li>;
}

export function SidebarMenuButton({
  href,
  isActive = false,
  onClick,
  children,
}: {
  href?: string;
  isActive?: boolean;
  onClick?: (e: MouseEvent) => void;
  children?: View;
}) {
  if (href) {
    return (
      <a
        href={href}
        data-slot="sidebar-menu-button"
        data-active={isActive ? 'true' : undefined}
        aria-current={isActive ? 'page' : undefined}
        class="sb-menu-btn"
        onClick={onClick}
      >
        {children}
      </a>
    );
  }
  return (
    <button
      type="button"
      data-slot="sidebar-menu-button"
      data-active={isActive ? 'true' : undefined}
      class="sb-menu-btn"
      onClick={onClick}
    >
      {children}
    </button>
  );
}
