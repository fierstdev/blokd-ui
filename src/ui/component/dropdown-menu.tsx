import '../theme.css';
import { createContext, provide, scope, useContext, type View } from '@fierst/blokd';
import { ChevronRight } from '@lucide/icons';
import { Button, type ButtonProps } from './button';
import { Icon } from './icon';
import { positionPopover } from '../theme';

type Part = { children?: View; class?: string };
const menuId = createContext('');
const radio = createContext({ value: '', onValueChange: (_value: string) => {} });
export function DropdownMenu({ id, children }: Part & { id: string }) {
  provide(menuId, id);
  return children;
}
export const DropdownMenuSub = DropdownMenu;

const panel = scope`
  :scope { position:fixed; inset:auto; margin:0; overflow:auto; box-sizing:border-box; width:10rem; max-width:calc(100vw - 1rem); padding:.25rem; font:400 .875rem/1.25 var(--blokd-font-sans); border:1px solid var(--blokd-border); border-radius:.625rem; background:var(--blokd-menu-surface); color:var(--blokd-on-surface); box-shadow:var(--blokd-shadow-md); }
  [role^="menuitem"] { width:100%; display:flex; align-items:center; gap:.5rem; border:0; padding:.375rem .5rem; min-height:1.75rem; border-radius:.375rem; background:transparent; color:inherit; font:inherit; text-align:start; cursor:default; }
  [role^="menuitem"]:is(:hover,:focus-visible):enabled { outline:0; background:var(--blokd-surface-accent); }
  [role^="menuitem"]:disabled { opacity:.5; }
  [data-variant="destructive"] { color:var(--blokd-danger-text); }
  [data-variant="destructive"]:is(:hover,:focus-visible):enabled { background:var(--blokd-danger-action-surface); color:var(--blokd-on-danger-action-surface); }
  [role="separator"] { height:1px; background:var(--blokd-border); margin:.25rem -.25rem; }
  [data-slot="menu-label"],[data-slot="menu-shortcut"] { font-size:.75rem; color:var(--blokd-on-surface-muted); }
  [data-slot="menu-label"] { padding:.375rem .5rem; font-weight:500; }
  [data-slot="menu-shortcut"], .chevron { margin-inline-start:auto; }
  [role="menuitemradio"]::before { content:''; border-radius:50%; width:.45rem; height:.45rem; margin-inline:.2rem; }
  [aria-checked="true"]::before { background:currentColor; }
  @media(forced-colors:active) { [role^="menuitem"]:focus-visible { outline:2px solid Highlight; outline-offset:-2px; } }
`;

function items(el: HTMLElement) {
  return Array.from(
    el.querySelectorAll<HTMLButtonElement>('button[role^="menuitem"]:enabled'),
  ).filter((b) => b.closest('[role="menu"]') === el);
}
function popup(trigger: HTMLButtonElement) {
  return trigger.popoverTargetElement as HTMLElement;
}
function openFrom(trigger: HTMLButtonElement, last = false) {
  const el = popup(trigger);
  if (!el.matches(':popover-open')) el.showPopover();
  (last ? items(el).at(-1) : items(el)[0])?.focus();
}
export function DropdownMenuTrigger(props: ButtonProps) {
  const id = useContext(menuId);
  return (
    <Button
      variant="outline"
      {...props}
      id={id + '-trigger'}
      aria-controls={id}
      aria-haspopup="menu"
      popovertarget={id}
      onKeyDown={(e: KeyboardEvent) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          openFrom(e.currentTarget as HTMLButtonElement, e.key === 'ArrowUp');
        }
      }}
    >
      {props.children}
    </Button>
  );
}

function triggerFor(el: HTMLElement) {
  return el.ownerDocument.getElementById(el.id + '-trigger') as HTMLButtonElement;
}
function closeTree(el: HTMLElement) {
  const trigger = triggerFor(el);
  const parent = trigger.closest<HTMLElement>('[role="menu"]');
  el.hidePopover();
  if (parent) closeTree(parent);
  else trigger.focus();
}

export function DropdownMenuContent({
  children,
  align = 'start',
  class: extraClass,
}: Part & { align?: 'start' | 'end' }) {
  const id = useContext(menuId);
  let search = '';
  let typedAt = 0;
  function navigate(e: KeyboardEvent) {
    const el = e.currentTarget as HTMLElement;
    if ((e.target as Element).closest('[role="menu"]') !== el) return;
    const enabled = items(el);
    const index = enabled.indexOf(e.target as HTMLButtonElement);
    const current = enabled[index];
    const rtl = getComputedStyle(el).direction === 'rtl';
    if (e.key === 'Tab') {
      closeTree(el);
      return;
    }
    if (
      e.key === 'Escape' ||
      (e.key === (rtl ? 'ArrowRight' : 'ArrowLeft') && triggerFor(el).closest('[role="menu"]'))
    ) {
      e.preventDefault();
      e.stopPropagation();
      el.hidePopover();
      triggerFor(el).focus();
      return;
    }
    if (e.key === (rtl ? 'ArrowLeft' : 'ArrowRight') && current?.popoverTargetElement) {
      e.preventDefault();
      openFrom(current);
      return;
    }
    let next: HTMLButtonElement | undefined;
    if (e.key === 'ArrowDown') next = enabled[(index + 1) % enabled.length];
    else if (e.key === 'ArrowUp') next = enabled.at(index <= 0 ? -1 : index - 1);
    else if (e.key === 'Home') next = enabled[0];
    else if (e.key === 'End') next = enabled.at(-1);
    else if (e.key.length === 1 && e.key !== ' ' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const key = e.key.toLowerCase();
      search = Date.now() - typedAt < 650 && search !== key ? search + key : key;
      typedAt = Date.now();
      next = [...enabled.slice(index + 1), ...enabled.slice(0, index + 1)].find((b) =>
        b.textContent?.trim().toLowerCase().startsWith(search),
      );
    }
    if (next) {
      e.preventDefault();
      next.focus();
    }
  }
  function toggle(e: Event) {
    const el = e.currentTarget as HTMLElement;
    const trigger = triggerFor(el);
    if (!trigger) return;
    trigger.setAttribute('aria-expanded', String((e as ToggleEvent).newState === 'open'));
    if ((e as ToggleEvent).newState !== 'open') return;
    positionPopover(trigger, el, { align, gap: 4 });
    if (trigger.closest('[role="menu"]')) {
      const rect = trigger.getBoundingClientRect();
      const rtl = getComputedStyle(el).direction === 'rtl';
      const right = rect.right + 4,
        left = rect.left - el.offsetWidth - 4;
      const fitsRight = right + el.offsetWidth <= innerWidth - 4;
      const fitsLeft = left >= 4;
      el.style.maxHeight = 'calc(100dvh - 8px)';
      if (!fitsRight && !fitsLeft) {
        el.style.left =
          Math.max(4, Math.min(innerWidth - el.offsetWidth - 4, rect.left + 12)) + 'px';
        const below = rect.bottom + 2;
        const above = rect.top - el.offsetHeight - 2;
        el.style.top =
          (below + el.offsetHeight <= innerHeight - 4 ? below : Math.max(4, above)) + 'px';
      } else {
        el.style.left =
          Math.max(
            4,
            Math.min(innerWidth - el.offsetWidth - 4, (rtl ? fitsLeft : !fitsRight) ? left : right),
          ) + 'px';
        el.style.top =
          Math.max(4, Math.min(rect.top - 4, innerHeight - el.offsetHeight - 4)) + 'px';
      }
    }
    if (!el.contains(document.activeElement)) items(el)[0]?.focus();
  }
  return (
    <div
      id={id}
      role="menu"
      aria-labelledby={id + '-trigger'}
      popover="auto"
      class={[panel, extraClass].filter(Boolean).join(' ')}
      on:toggle={toggle}
      onKeyDown={navigate}
    >
      {children}
    </div>
  );
}
export const DropdownMenuSubContent = DropdownMenuContent;
export function DropdownMenuSubTrigger({ children }: Part) {
  const id = useContext(menuId);
  return (
    <button
      type="button"
      role="menuitem"
      tabIndex={-1}
      id={id + '-trigger'}
      aria-haspopup="menu"
      aria-controls={id}
      popovertarget={id}
      popovertargetaction="show"
      onPointerEnter={(e: PointerEvent) => {
        if (e.pointerType === 'mouse') openFrom(e.currentTarget as HTMLButtonElement);
      }}
    >
      {children}
      <Icon icon={ChevronRight} class="chevron" size={14} />
    </button>
  );
}
export function DropdownMenuGroup({ children }: Part) {
  return <div role="group">{children}</div>;
}
export function DropdownMenuLabel({ children }: Part) {
  return <div data-slot="menu-label">{children}</div>;
}
export function DropdownMenuSeparator() {
  return <div role="separator" />;
}
export function DropdownMenuShortcut({ children }: Part) {
  return <span data-slot="menu-shortcut">{children}</span>;
}
export function DropdownMenuItem({
  children,
  disabled,
  variant = 'default',
  onSelect,
}: Part & { disabled?: boolean; variant?: 'default' | 'destructive'; onSelect?: () => void }) {
  return (
    <button
      type="button"
      role="menuitem"
      tabIndex={-1}
      disabled={disabled}
      data-variant={variant}
      onClick={(e: MouseEvent) => {
        closeTree((e.currentTarget as Element).closest<HTMLElement>('[role="menu"]')!);
        onSelect?.();
      }}
    >
      {children}
    </button>
  );
}
export function DropdownMenuRadioGroup({
  children,
  value,
  onValueChange,
}: Part & { value: string; onValueChange: (value: string) => void }) {
  provide(radio, { value, onValueChange });
  return <div role="group">{children}</div>;
}
export function DropdownMenuRadioItem({ children, value }: Part & { value: string }) {
  const group = useContext(radio);
  return (
    <button
      type="button"
      role="menuitemradio"
      tabIndex={-1}
      aria-checked={group.value === value}
      onClick={(e: MouseEvent) => {
        closeTree((e.currentTarget as Element).closest<HTMLElement>('[role="menu"]')!);
        group.onValueChange(value);
      }}
    >
      {children}
    </button>
  );
}
