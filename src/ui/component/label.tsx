import '../theme.css';
import { LabelPrimitive } from '../primitive/label';
import { scope, type View } from '@fierst/blokd';

const labelScope = scope`
  :scope {
    display: inline-flex;
    align-items: center;
    gap: .5rem; user-select:none;
    font-family: var(--blokd-font-sans);
    font-size: .875rem;
    font-weight: 500;
    color: var(--blokd-on-surface);
    line-height: 1;
  }
  .req { color: var(--blokd-danger); }
`;

const fieldWrapScope = scope`
  :scope {
    display: grid;
    gap: 0.375rem;
    font-family: var(--blokd-font-sans);
  }
  .hint { font-size: 0.78rem; color: var(--blokd-on-surface-muted); }
  .err { font-size: 0.78rem; color: var(--blokd-danger); font-weight: 500; }
`;

export function Label({
  for: targetId,
  htmlFor,
  required = false,
  class: extraClass,
  children,
  ...attributes
}: {
  for?: string;
  htmlFor?: string;
  [attribute: string]: unknown;
  required?: boolean;
  class?: string;
  children?: View;
}) {
  return (
    <LabelPrimitive
      data-slot="label"
      {...attributes}
      for={htmlFor ?? targetId}
      class={[labelScope, extraClass].filter(Boolean).join(' ')}
    >
      {children}
      {required ? (
        <span class="req" aria-hidden="true">
          *
        </span>
      ) : null}
    </LabelPrimitive>
  );
}

export function Field({
  label,
  for: htmlFor,
  required = false,
  hint,
  error,
  class: extraClass,
  children,
}: {
  label?: string;
  for?: string;
  required?: boolean;
  hint?: string;
  error?: string | null;
  class?: string;
  children?: View;
}) {
  return (
    <div class={[fieldWrapScope, extraClass].filter(Boolean).join(' ')}>
      {label ? (
        <Label for={htmlFor} required={required}>
          {label}
        </Label>
      ) : null}
      {children}
      {error ? (
        <span class="err" role="alert">
          {error}
        </span>
      ) : hint ? (
        <span class="hint">{hint}</span>
      ) : null}
    </div>
  );
}
