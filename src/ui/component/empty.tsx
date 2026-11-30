import '../theme.css';
import { scope, type View } from '@fierst/blokd';

interface PartProps {
  class?: string;
  children?: View;
  [attribute: string]: unknown;
}
const layout = scope`
  :scope { display:flex; min-width:0; flex:1; flex-direction:column; align-items:center; justify-content:center; gap:1.5rem; padding:1.5rem; border-radius:.5rem; text-align:center; text-wrap:balance; }
  @media (min-width:48rem) { :scope { padding:3rem; } }
  [data-slot="empty-header"], [data-slot="empty-content"] { display:flex; flex-direction:column; align-items:center; max-width:24rem; gap:.5rem; }
  [data-slot="empty-content"] { gap:1rem; width:100%; min-width:0; font-size:.875rem; }
  [data-slot="empty-icon"] { margin-bottom:.5rem; display:flex; align-items:center; justify-content:center; flex:none; }
  [data-slot="empty-icon"][data-variant="icon"] { width:2.5rem; height:2.5rem; border-radius:.5rem; background:var(--blokd-surface-muted); color:var(--blokd-on-surface); }
  [data-variant="icon"] svg { height:1.5rem; width:1.5rem; pointer-events:none; }
  [data-slot="empty-title"] { font-size:1.125rem; line-height:1.55; font-weight:500; letter-spacing:-.025em; }
  [data-slot="empty-description"] { font-size:.875rem; line-height:1.625; color:var(--blokd-on-surface-muted); }
  [data-slot="empty-description"] a { text-decoration:underline; text-underline-offset:.25rem; }
`;
export function Empty({ class: extraClass, children, ...attributes }: PartProps) {
  return (
    <div {...attributes} data-slot="empty" class={[layout, extraClass].filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}
export function EmptyMedia({
  variant = 'default',
  children,
  ...attributes
}: PartProps & { variant?: 'default' | 'icon' }) {
  return (
    <div {...attributes} data-slot="empty-icon" data-variant={variant}>
      {children}
    </div>
  );
}
export function EmptyHeader({ children, ...attributes }: PartProps) {
  return (
    <div {...attributes} data-slot="empty-header">
      {children}
    </div>
  );
}
export function EmptyTitle({ children, ...attributes }: PartProps) {
  return (
    <div {...attributes} data-slot="empty-title">
      {children}
    </div>
  );
}
export function EmptyDescription({ children, ...attributes }: PartProps) {
  return (
    <div {...attributes} data-slot="empty-description">
      {children}
    </div>
  );
}
export function EmptyContent({ children, ...attributes }: PartProps) {
  return (
    <div {...attributes} data-slot="empty-content">
      {children}
    </div>
  );
}
