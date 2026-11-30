import '../theme.css';
import { scope, type View } from '@fierst/blokd';
import { Separator } from './separator';

interface PartProps {
  class?: string;
  children?: View;
  [attribute: string]: unknown;
}

const itemStyle = scope`
  :scope { display:flex; flex-wrap:wrap; align-items:center; gap:1rem; padding:1rem; color:inherit; text-decoration:none; border:1px solid transparent; border-radius:var(--blokd-radius-control); font-size:.875rem; transition:background-color 100ms; }
  :scope[data-size="sm"] { gap:.625rem; padding:.75rem 1rem; }
  :scope[data-variant="outline"] { border-color:var(--blokd-border); }
  :scope[data-variant="muted"], :scope[href]:hover { background:color-mix(in srgb,var(--blokd-surface-muted) 50%,transparent); }
  :scope:focus-visible { outline:2px solid currentColor; outline-offset:2px; }
  [data-slot="item-media"] { display:flex; flex-shrink:0; align-items:center; justify-content:center; gap:.5rem; }
  :scope:has([data-slot="item-description"]) [data-slot="item-media"] { align-self:flex-start; translate:0 .125rem; }
  [data-slot="item-media"][data-variant="icon"] { width:2rem; height:2rem; background:var(--blokd-surface-muted); border:1px solid var(--blokd-border); border-radius:.25rem; }
  [data-slot="item-media"][data-variant="image"] { width:2.5rem; height:2.5rem; border-radius:.25rem; overflow:hidden; }
  [data-slot="item-media"] img { width:100%; height:100%; object-fit:cover; }
  [data-slot="item-content"] { min-width:0; display:flex; flex:1; flex-direction:column; gap:.25rem; }
  [data-slot="item-content"] + [data-slot="item-content"] { flex:none; }
  [data-slot="item-title"] { display:flex; align-items:center; gap:.5rem; width:fit-content; font-weight:500; line-height:1.375; }
  [data-slot="item-description"] { margin:0; color:var(--blokd-on-surface-muted); line-height:1.5; text-wrap:balance; display:-webkit-box; -webkit-box-orient:vertical; -webkit-line-clamp:2; overflow:hidden; }
  [data-slot="item-actions"], [data-slot="item-header"], [data-slot="item-footer"] { display:flex; align-items:center; gap:.5rem; }
  [data-slot="item-header"], [data-slot="item-footer"] { flex-basis:100%; justify-content:space-between; }
`;

export function Item({
  href,
  variant = 'default',
  size = 'default',
  class: extraClass,
  children,
  ...attributes
}: PartProps & {
  href?: string;
  variant?: 'default' | 'outline' | 'muted';
  size?: 'default' | 'sm';
}) {
  const root = {
    ...attributes,
    class: [itemStyle, extraClass].filter(Boolean).join(' '),
    'data-slot': 'item',
    'data-variant': variant,
    'data-size': size,
  };
  return href !== undefined ? (
    <a {...root} href={href}>
      {children}
    </a>
  ) : (
    <div {...root}>{children}</div>
  );
}
const group = scope`:scope { display:flex; flex-direction:column; }`;
export function ItemGroup({ class: extraClass, children, ...attributes }: PartProps) {
  return (
    <div
      role="list"
      {...attributes}
      class={[group, extraClass].filter(Boolean).join(' ')}
      data-slot="item-group"
    >
      {children}
    </div>
  );
}
export function ItemSeparator(props: Parameters<typeof Separator>[0]) {
  return <Separator {...props} />;
}
export function ItemMedia({
  variant = 'default',
  children,
  ...attributes
}: PartProps & { variant?: 'default' | 'icon' | 'image' }) {
  return (
    <div {...attributes} data-slot="item-media" data-variant={variant}>
      {children}
    </div>
  );
}
export function ItemContent({ children, ...attributes }: PartProps) {
  return (
    <div {...attributes} data-slot="item-content">
      {children}
    </div>
  );
}
export function ItemTitle({ children, ...attributes }: PartProps) {
  return (
    <div {...attributes} data-slot="item-title">
      {children}
    </div>
  );
}
export function ItemDescription({ children, ...attributes }: PartProps) {
  return (
    <p {...attributes} data-slot="item-description">
      {children}
    </p>
  );
}
export function ItemActions({ children, ...attributes }: PartProps) {
  return (
    <div {...attributes} data-slot="item-actions">
      {children}
    </div>
  );
}
export function ItemHeader({ children, ...attributes }: PartProps) {
  return (
    <div {...attributes} data-slot="item-header">
      {children}
    </div>
  );
}
export function ItemFooter({ children, ...attributes }: PartProps) {
  return (
    <div {...attributes} data-slot="item-footer">
      {children}
    </div>
  );
}
