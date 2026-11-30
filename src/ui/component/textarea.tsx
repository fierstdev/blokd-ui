import '../theme.css';
import { scope } from '@fierst/blokd';

const field = scope`
  :scope { box-sizing:border-box; border:1px solid var(--blokd-input-border); border-radius:var(--blokd-radius-control); background:transparent; color:var(--blokd-on-surface); font:inherit; box-shadow:var(--blokd-shadow-xs); display:block; width:100%; min-height:4rem; padding:.5rem .75rem; field-sizing:content; resize:vertical; font-size:1rem; line-height:1.5; }
  :scope:focus-visible { outline:2px solid var(--blokd-focus-color); outline-offset:1px; }
  :scope::placeholder { color:var(--blokd-on-surface-muted); }
  :scope:disabled { opacity:.5; cursor:not-allowed; }
  :scope[aria-invalid="true"] { border-color:var(--blokd-danger); }
  @media (min-width:768px) { :scope { font-size:.875rem; } }
`;
export function Textarea({
  class: extraClass,
  ...attributes
}: {
  class?: string;
  [key: string]: unknown;
}) {
  return (
    <textarea
      {...attributes}
      data-slot="textarea"
      class={[field, extraClass].filter(Boolean).join(' ')}
    />
  );
}
