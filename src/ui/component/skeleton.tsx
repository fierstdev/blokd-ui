import '../theme.css';
import { scope } from '@fierst/blokd';

const placeholder = scope`
  :scope { background:var(--blokd-surface-muted); border-radius:var(--blokd-radius-control); animation:blokd-skeleton-pulse 2s cubic-bezier(.4,0,.6,1) infinite; }
  @keyframes blokd-skeleton-pulse { 50% { opacity:.5; } }
  @media (prefers-reduced-motion: reduce) { :scope { animation:none; } }
`;
export function Skeleton({
  class: extraClass,
  ...attributes
}: {
  class?: string;
  [attribute: string]: unknown;
}) {
  return (
    <div
      aria-hidden="true"
      {...attributes}
      data-slot="skeleton"
      class={[placeholder, extraClass].filter(Boolean).join(' ')}
    />
  );
}
