import '../theme.css';
import type { View } from '@fierst/blokd';

type Part = { children?: View; class?: string };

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
