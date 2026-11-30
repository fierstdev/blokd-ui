import '../theme.css';
import { scope, type View } from '@fierst/blokd';

const vhScope = scope`
  :scope {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }
`;

const skipScope = scope`
  :scope {
    position: fixed;
    left: 0.75rem;
    top: 0.75rem;
    z-index: 100;
    padding: 0.5rem 0.9rem;
    border-radius: var(--blokd-radius-control);
    background: var(--blokd-primary);
    color: var(--blokd-on-primary);
    font-family: var(--blokd-font-sans);
    font-size: 0.85rem;
    font-weight: 600;
    text-decoration: none;
    box-shadow: var(--blokd-shadow-md);
    transform: translateY(-140%);
    transition: transform var(--blokd-dur-fast);
  }
  :scope:focus {
    transform: translateY(0);
    outline: none;
    box-shadow: var(--blokd-focus-ring), var(--blokd-shadow-md);
  }
`;

export function VisuallyHidden(props: { children?: View }) {
  return <span class={vhScope}>{props.children}</span>;
}

export function SkipLink({
  href = '#main-content',
  label = 'Skip to main content',
}: {
  href?: string;
  label?: string;
}) {
  return (
    <a href={href} class={skipScope}>
      {label}
    </a>
  );
}
