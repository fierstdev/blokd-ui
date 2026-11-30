import '../theme.css';
import { FieldDescription } from './field';
import { scope, type View } from '@fierst/blokd';

const fieldScope = scope`
  :scope {
    display: grid;
    gap: 0.375rem;
    font-family: var(--blokd-font-sans);
  }
  .field-label {
    font-size: 0.84rem;
    font-weight: 500;
    color: var(--blokd-on-surface);
  }
  .control-wrap {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: var(--blokd-surface);
    border: 1px solid var(--blokd-input-border);
    border-radius: var(--blokd-radius-control);
    padding: 0 0.75rem;
    min-height: var(--blokd-control-md);
    box-shadow: var(--blokd-shadow-xs);
    transition:
      border-color var(--blokd-dur-fast) var(--blokd-ease-standard),
      box-shadow var(--blokd-dur-fast) var(--blokd-ease-standard);
  }
  .control-wrap:hover { border-color: var(--blokd-border-strong); }
  .control-wrap:focus-within {
    border-color: var(--blokd-focus-color);
    box-shadow: var(--blokd-focus-ring);
  }
  @media (forced-colors: active) {
    .control-wrap:focus-within { outline: 2px solid Highlight; outline-offset: 2px; }
  }
  .control-wrap.is-invalid { border-color: var(--blokd-danger); }
  .control-wrap.is-invalid:focus-within {
    box-shadow: var(--blokd-invalid-focus-ring);
  }
  input, textarea {
    flex: 1;
    min-width: 0;
    border: none;
    outline: none;
    background: transparent;
    color: var(--blokd-on-surface);
    font: inherit;
    /* 16px on mobile prevents iOS Safari zoom; 14px on desktop */
    font-size: 1rem;
    padding: 0.42rem 0;
  }
  @media (min-width: 640px) {
    input, textarea { font-size: 0.875rem; }
  }
  textarea { resize: vertical; min-height: 82px; line-height: 1.5; }
  input::placeholder, textarea::placeholder { color: var(--blokd-on-surface-subtle); }
  .adorn {
    color: var(--blokd-on-surface-subtle);
    font-size: 0.8125rem;
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
  }

  .field-error { font-size: 0.78rem; color: var(--blokd-danger); font-weight: 500; }
`;

let fieldSeq = 0;

export function Input({
  id,
  label,
  hint,
  error,
  leading,
  trailing,
  class: extraClass,
  ...rest
}: {
  id?: string;
  label?: string;
  hint?: string;
  error?: string | null;
  leading?: View;
  trailing?: View;
  class?: string;
  [key: string]: any;
}) {
  const inputId = id ?? `blokd-in-${++fieldSeq}`;
  const descId = error || hint ? `${inputId}-desc` : undefined;
  return (
    <div class={[fieldScope, extraClass].filter(Boolean).join(' ')}>
      {label ? (
        <label class="field-label" for={inputId}>
          {label}
        </label>
      ) : null}
      <div class="control-wrap" class:is-invalid={Boolean(error)}>
        {leading ? <span class="adorn">{leading}</span> : null}
        <input
          data-slot="input"
          {...rest}
          id={inputId}
          aria-invalid={error ? true : rest['aria-invalid']}
          aria-describedby={
            [rest['aria-describedby'], descId].filter(Boolean).join(' ') || undefined
          }
        />
        {trailing ? <span class="adorn">{trailing}</span> : null}
      </div>
      {error ? (
        <span id={descId} class="field-error" role="alert">
          {error}
        </span>
      ) : hint ? (
        <FieldDescription id={descId}>{hint}</FieldDescription>
      ) : null}
    </div>
  );
}

export function Textarea({
  id,
  label,
  hint,
  error,
  class: extraClass,
  ...rest
}: {
  id?: string;
  label?: string;
  hint?: string;
  error?: string | null;
  class?: string;
  [key: string]: any;
}) {
  const inputId = id ?? `blokd-ta-${++fieldSeq}`;
  const descId = error || hint ? `${inputId}-desc` : undefined;
  return (
    <div class={[fieldScope, extraClass].filter(Boolean).join(' ')}>
      {label ? (
        <label class="field-label" for={inputId}>
          {label}
        </label>
      ) : null}
      <div class="control-wrap" class:is-invalid={Boolean(error)}>
        <textarea
          data-slot="input"
          {...rest}
          id={inputId}
          aria-invalid={error ? true : rest['aria-invalid']}
          aria-describedby={
            [rest['aria-describedby'], descId].filter(Boolean).join(' ') || undefined
          }
        />
      </div>
      {error ? (
        <span id={descId} class="field-error" role="alert">
          {error}
        </span>
      ) : hint ? (
        <FieldDescription id={descId}>{hint}</FieldDescription>
      ) : null}
    </div>
  );
}
