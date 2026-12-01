import '../theme.css';
import { scope, type View } from '@fierst/blokd';

const arScope = scope`
  :scope {
    position: relative;
    width: 100%;
    overflow: hidden;
    border-radius: var(--blokd-radius-md);
    background: var(--blokd-surface-muted);
  }
  :scope > img,
  :scope > video,
  :scope > iframe {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    border: none;
  }
`;

export function AspectRatio({
  ratio = 16 / 9,
  class: extraClass,
  className,
  children,
}: {
  ratio?: number | string;
  class?: string;
  className?: string;
  children?: View;
}) {
  return (
    <div
      data-slot="aspect-ratio"
      class={[arScope, extraClass, className].filter(Boolean).join(' ')}
      style={{ aspectRatio: String(ratio) }}
    >
      {children}
    </div>
  );
}
