import '../theme.css';
import { scope, type View } from '@fierst/blokd';

const proseScope = scope`
  :scope {
    font-family: var(--blokd-font-sans);
    font-size: 0.9375rem;
    line-height: 1.68;
    color: var(--blokd-on-surface);
    max-width: 68ch;
  }
  h1, h2, h3, h4 {
    font-family: var(--blokd-font-display);
    font-weight: 650;
    letter-spacing: -0.02em;
    color: var(--blokd-on-surface);
    margin: 1.4em 0 0.5em;
    line-height: 1.25;
  }
  h1 { font-size: 1.75rem; margin-top: 0; }
  h2 { font-size: 1.3rem; padding-bottom: 0.35rem; border-bottom: 1px solid var(--blokd-border); }
  h3 { font-size: 1.05rem; }
  p { margin: 0 0 0.95em; color: var(--blokd-on-surface-muted); }
  a { color: var(--blokd-primary); text-underline-offset: 3px; }
  ul, ol { margin: 0 0 1em; padding-left: 1.35rem; color: var(--blokd-on-surface-muted); }
  li { margin: 0.25rem 0; }
  blockquote {
    margin: 1rem 0;
    padding: 0.6rem 1rem;
    border-left: 3px solid var(--blokd-primary);
    background: var(--blokd-surface-muted);
    border-radius: 0 var(--blokd-radius-sm) var(--blokd-radius-sm) 0;
    color: var(--blokd-on-surface);
  }
  code {
    font-family: var(--blokd-font-mono);
    font-size: 0.85em;
    padding: 0.12rem 0.35rem;
    border-radius: var(--blokd-radius-xs);
    background: var(--blokd-surface-muted);
    border: 1px solid var(--blokd-border);
  }
  pre {
    padding: 0.9rem 1rem;
    border-radius: var(--blokd-radius-md);
    background: var(--blokd-surface-muted);
    border: 1px solid var(--blokd-border);
    overflow-x: auto;
  }
  pre code { padding: 0; border: none; background: transparent; }
`;

const textScope = scope`
  :scope { margin: 0; font-family: var(--blokd-font-sans); }
  :scope.t-default { color: var(--blokd-on-surface); }
  :scope.t-muted { color: var(--blokd-on-surface-muted); }
  :scope.t-subtle { color: var(--blokd-on-surface-subtle); }
  :scope.t-primary { color: var(--blokd-primary); }
  :scope.t-danger { color: var(--blokd-danger); }
  :scope.sz-xs { font-size: 0.75rem; }
  :scope.sz-sm { font-size: 0.84rem; }
  :scope.sz-md { font-size: 0.9375rem; }
  :scope.sz-lg { font-size: 1.125rem; }
`;

export function Prose(props: { class?: string; children?: View }) {
  return <div class={[proseScope, props.class].filter(Boolean).join(' ')}>{props.children}</div>;
}

export function Text({
  size = 'sm',
  tone = 'default',
  weight,
  class: extraClass,
  children,
}: {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  tone?: 'default' | 'muted' | 'subtle' | 'primary' | 'danger';
  weight?: 400 | 500 | 600 | 700;
  class?: string;
  children?: View;
}) {
  return (
    <p
      class={[textScope, `sz-${size}`, `t-${tone}`, extraClass].filter(Boolean).join(' ')}
      style={weight ? { fontWeight: weight } : undefined}
    >
      {children}
    </p>
  );
}
