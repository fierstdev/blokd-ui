import '../theme.css';
import { scope, type View } from '@fierst/blokd';
import { Prose, Text } from './prose';

export { Prose, Text };

const typoScope = scope`
  :scope { font-family: var(--blokd-font-sans); color: var(--blokd-on-surface); overflow-wrap: anywhere; }
  :scope[data-variant="h1"] { font-family: var(--blokd-font-display); font-size: clamp(1.85rem, 4vw, 2.25rem); font-weight: 800; letter-spacing: -0.025em; line-height: 1.15; margin: 0; }
  :scope[data-variant="h2"] { font-family: var(--blokd-font-display); font-size: 1.5rem; font-weight: 650; letter-spacing: -0.02em; line-height: 1.25; padding-bottom: 0.4rem; border-bottom: 1px solid var(--blokd-border); margin: 0; }
  :scope[data-variant="h3"] { font-family: var(--blokd-font-display); font-size: 1.25rem; font-weight: 600; letter-spacing: -0.015em; line-height: 1.3; margin: 0; }
  :scope[data-variant="h4"] { font-family: var(--blokd-font-display); font-size: 1.05rem; font-weight: 600; letter-spacing: -0.01em; line-height: 1.35; margin: 0; }
  :scope[data-variant="p"] { font-size: 0.9375rem; line-height: 1.7; margin: 0; }
  :scope[data-variant="lead"] { font-size: 1.125rem; line-height: 1.6; color: var(--blokd-on-surface-muted); margin: 0; }
  :scope[data-variant="large"] { font-size: 1.05rem; font-weight: 600; line-height: 1.45; }
  :scope[data-variant="small"] { font-size: 0.8125rem; font-weight: 500; line-height: 1.25; }
  :scope[data-variant="muted"] { font-size: 0.84rem; color: var(--blokd-on-surface-muted); margin: 0; }
  :scope[data-variant="blockquote"] { margin: 0; padding-inline-start: 1rem; border-inline-start: 2px solid var(--blokd-border-strong); font-style: italic; color: var(--blokd-on-surface-muted); }
  :scope[data-variant="code"] { font-family: var(--blokd-font-mono); font-size: 0.84em; font-weight: 600; padding: 0.15rem 0.35rem; border-radius: var(--blokd-radius-xs); background: var(--blokd-surface-muted); }
  :scope[data-variant="list"] { margin: 0; padding-inline-start: 1.35rem; display: grid; gap: 0.35rem; font-size: 0.9375rem; line-height: 1.6; }
`;

type TypoProps = {
  class?: string;
  className?: string;
  children?: View;
  [attribute: string]: unknown;
};

function clsOf(a?: string, b?: string) {
  return [typoScope, a, b].filter(Boolean).join(' ');
}

export function TypographyH1({ class: c, className, children, ...rest }: TypoProps) {
  return (
    <h1 {...rest} data-slot="typography-h1" data-variant="h1" class={clsOf(c, className)}>
      {children}
    </h1>
  );
}

export function TypographyH2({ class: c, className, children, ...rest }: TypoProps) {
  return (
    <h2 {...rest} data-slot="typography-h2" data-variant="h2" class={clsOf(c, className)}>
      {children}
    </h2>
  );
}

export function TypographyH3({ class: c, className, children, ...rest }: TypoProps) {
  return (
    <h3 {...rest} data-slot="typography-h3" data-variant="h3" class={clsOf(c, className)}>
      {children}
    </h3>
  );
}

export function TypographyH4({ class: c, className, children, ...rest }: TypoProps) {
  return (
    <h4 {...rest} data-slot="typography-h4" data-variant="h4" class={clsOf(c, className)}>
      {children}
    </h4>
  );
}

export function TypographyP({ class: c, className, children, ...rest }: TypoProps) {
  return (
    <p {...rest} data-slot="typography-p" data-variant="p" class={clsOf(c, className)}>
      {children}
    </p>
  );
}

export function TypographyBlockquote({ class: c, className, children, ...rest }: TypoProps) {
  return (
    <blockquote
      {...rest}
      data-slot="typography-blockquote"
      data-variant="blockquote"
      class={clsOf(c, className)}
    >
      {children}
    </blockquote>
  );
}

export function TypographyList({ class: c, className, children, ...rest }: TypoProps) {
  return (
    <ul {...rest} data-slot="typography-list" data-variant="list" class={clsOf(c, className)}>
      {children}
    </ul>
  );
}

export function TypographyInlineCode({ class: c, className, children, ...rest }: TypoProps) {
  return (
    <code {...rest} data-slot="typography-code" data-variant="code" class={clsOf(c, className)}>
      {children}
    </code>
  );
}

export function TypographyLead({ class: c, className, children, ...rest }: TypoProps) {
  return (
    <p {...rest} data-slot="typography-lead" data-variant="lead" class={clsOf(c, className)}>
      {children}
    </p>
  );
}

export function TypographyLarge({ class: c, className, children, ...rest }: TypoProps) {
  return (
    <div {...rest} data-slot="typography-large" data-variant="large" class={clsOf(c, className)}>
      {children}
    </div>
  );
}

export function TypographySmall({ class: c, className, children, ...rest }: TypoProps) {
  return (
    <small {...rest} data-slot="typography-small" data-variant="small" class={clsOf(c, className)}>
      {children}
    </small>
  );
}

export function TypographyMuted({ class: c, className, children, ...rest }: TypoProps) {
  return (
    <p {...rest} data-slot="typography-muted" data-variant="muted" class={clsOf(c, className)}>
      {children}
    </p>
  );
}
