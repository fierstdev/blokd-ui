import './theme.css';
import { scope, type View } from '@fierst/blokd';
import { CopyButton } from './copy-button';

const block = scope`
  :scope {position:relative;display:flex;flex-direction:column;min-width:0;overflow:hidden;border-radius:var(--blokd-radius-lg);background:var(--blokd-surface-muted);color:var(--blokd-on-surface);font-size:.875rem}
  :scope[data-size="sm"] {font-size:.75rem;border-radius:var(--blokd-radius-sm)}
  :scope[data-variant="destructive"] {background:var(--blokd-danger-subtle);color:var(--blokd-danger)}
  [data-slot="code-block-header"],[data-slot="code-block-footer"] {display:flex;align-items:center;gap:.5rem;min-width:0;padding:.75em 1em}
  [data-slot="code-block-title"] {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}
  [data-slot="code-block-actions"] {display:flex;align-items:center;gap:.25em;margin-inline-start:auto}
  :scope > [data-slot="code-block-actions"] {position:absolute;inset:.4em .4em auto auto;z-index:1}
  [data-slot="code-block-content"] {min-width:0;max-height:22rem;overflow:auto;margin:0;padding:1em;white-space:pre;text-align:start;font:inherit;font-family:var(--blokd-font-mono);line-height:1.65}
  [data-slot="code-block-content"]:focus-visible {outline:2px solid var(--blokd-primary);outline-offset:-2px}
  [data-wrap="true"] {white-space:pre-wrap;overflow-wrap:anywhere}
  [data-slot="code-block-line"] {position:relative;display:block;min-height:1lh;padding-inline:.8em}
  [data-numbered="true"] [data-slot="code-block-line"] {counter-increment:line}
  [data-numbered="true"] [data-slot="code-block-line"]::before {content:counter(line);display:inline-block;min-width:3ch;text-align:end;margin-inline-end:1em;color:var(--blokd-on-surface-muted);user-select:none}
  [data-variant="highlighted"],[data-variant="added"] {background:var(--blokd-primary-subtle)}
  [data-variant="removed"] {background:var(--blokd-danger-subtle)}
  [data-variant="added"]::after,[data-variant="removed"]::after {position:absolute;inset-inline-start:0;content:'+';user-select:none}
  [data-variant="removed"]::after {content:'−'}
`;

type Part = { children?: View; class?: string };
export function CodeBlock(
  p: Part & { size?: 'sm' | 'default'; variant?: 'default' | 'destructive' },
) {
  return (
    <div
      data-slot="code-block"
      data-size={p.size}
      data-variant={p.variant}
      class={[block, p.class].filter(Boolean).join(' ')}
    >
      {p.children}
    </div>
  );
}
export function CodeBlockHeader(p: Part) {
  return (
    <div data-slot="code-block-header" class={p.class}>
      {p.children}
    </div>
  );
}
export function CodeBlockTitle(p: Part) {
  return (
    <div data-slot="code-block-title" class={p.class}>
      {p.children}
    </div>
  );
}
export function CodeBlockActions(p: Part) {
  return (
    <div data-slot="code-block-actions" class={p.class}>
      {p.children}
    </div>
  );
}
export function CodeBlockFooter(p: Part) {
  return (
    <div data-slot="code-block-footer" class={p.class}>
      {p.children}
    </div>
  );
}
export function CodeBlockCopyButton(p: { value: string; class?: string }) {
  return <CopyButton text={p.value} class={p.class} />;
}
export function CodeBlockLine(
  p: Part & { variant?: 'added' | 'removed' | 'highlighted' | 'default' },
) {
  return (
    <span data-slot="code-block-line" data-variant={p.variant} class={p.class}>
      {p.children == null || p.children === '' || (Array.isArray(p.children) && !p.children.length)
        ? '\n'
        : p.children}
    </span>
  );
}
export function CodeBlockContent(
  p: Part & { wrap?: boolean; lineNumbers?: boolean; startLine?: number },
) {
  const content =
    p.lineNumbers && typeof p.children === 'string'
      ? p.children
          .replace(/\n$/, '')
          .split('\n')
          .map((line, i) => <CodeBlockLine key={i}>{line}</CodeBlockLine>)
      : p.children;
  return (
    <pre
      data-slot="code-block-content"
      dir="ltr"
      tabIndex={0}
      data-wrap={p.wrap ? 'true' : undefined}
      data-numbered={p.lineNumbers ? 'true' : undefined}
      class={p.class}
      style={{ counterReset: 'line ' + ((p.startLine ?? 1) - 1) }}
    >
      <code data-slot="code-block-code">{content}</code>
    </pre>
  );
}
