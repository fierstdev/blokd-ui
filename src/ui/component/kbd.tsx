import '../theme.css';
import { scope, type View } from '@fierst/blokd';

const kbdScope = scope`
  :scope {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 1.25rem;
    height: 1.25rem;
    padding: 0 0.25rem;
    border-radius: var(--blokd-radius-xs);
    pointer-events: none;
    background: var(--blokd-surface-muted);
    color: var(--blokd-on-surface-muted);
    font-family: var(--blokd-font-sans);
    font-size: 0.75rem;
    font-weight: 500;
    line-height: 1;
    user-select: none;
  }
`;

const kbdGroupScope = scope`
  :scope {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
  }
`;

export function Kbd(props: { class?: string; children?: View }) {
  return (
    <kbd data-slot="kbd" class={[kbdScope, props.class].filter(Boolean).join(' ')}>
      {props.children}
    </kbd>
  );
}

export function KbdGroup(props: { keys?: readonly string[]; children?: View; class?: string }) {
  return (
    <kbd data-slot="kbd-group" class={[kbdGroupScope, props.class].filter(Boolean).join(' ')}>
      {props.children ?? props.keys?.map((k, i) => <Kbd key={`${k}-${i}`}>{k}</Kbd>)}
    </kbd>
  );
}
