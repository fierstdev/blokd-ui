import '../theme.css';
import { LoaderCircle } from '@lucide/icons';
import { scope, type View } from '@fierst/blokd';
import { Icon } from './icon';

const spinScope = scope`
  :scope {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    color: var(--blokd-on-surface-muted);
    font-family: var(--blokd-font-sans);
    font-size: 0.84rem;
  }
`;

const overlayScope = scope`
  :scope { position: relative; min-width: 0; }
  .lo-scrim {
    position: absolute;
    inset: 0;
    z-index: 10;
    display: grid;
    place-items: center;
    background: color-mix(in srgb, var(--blokd-surface) 78%, transparent);
    border-radius: inherit;
  }
`;

const SIZES = { xs: 13, sm: 16, md: 20, lg: 28 };

export function Spinner({
  size = 'sm',
  label,
  decorative = false,
  class: extraClass,
  className,
}: {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  label?: string;
  decorative?: boolean;
  class?: string;
  className?: string;
}) {
  if (decorative) {
    return (
      <span
        data-slot="spinner"
        aria-hidden="true"
        class={[spinScope, extraClass, className].filter(Boolean).join(' ')}
      >
        <Icon icon={LoaderCircle} size={SIZES[size]} strokeWidth={2} spin />
      </span>
    );
  }
  return (
    <span
      data-slot="spinner"
      aria-label={label ?? 'Loading'}
      role="status"
      aria-live="polite"
      class={[spinScope, extraClass, className].filter(Boolean).join(' ')}
    >
      <Icon icon={LoaderCircle} size={SIZES[size]} strokeWidth={2} spin />
      {label ? <span>{label}</span> : null}
    </span>
  );
}

export function LoadingOverlay({
  loading,
  label = 'Loading…',
  class: extraClass,
  children,
}: {
  loading: boolean;
  label?: string;
  class?: string;
  children?: View;
}) {
  return (
    <div class={[overlayScope, extraClass].filter(Boolean).join(' ')} aria-busy={loading}>
      {children}
      {loading ? (
        <div class="lo-scrim">
          <Spinner size="md" label={label} />
        </div>
      ) : null}
    </div>
  );
}
