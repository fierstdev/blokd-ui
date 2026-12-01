import '../theme.css';
import { scope, type View } from '@fierst/blokd';

type Part = { class?: string; children?: View; [attribute: string]: unknown };
const frame = scope`
  :scope { position:relative; width:100%; overflow-x:auto; }
  :scope:focus-visible { outline:2px solid var(--blokd-focus-color); outline-offset:2px; }
  table { width:100%; border-collapse:collapse; caption-side:bottom; font:.875rem/1.25rem var(--blokd-font-sans); color:var(--blokd-on-surface); }
  tr { border-bottom:1px solid var(--blokd-border); transition:background-color var(--blokd-dur-fast); }
  tbody tr:last-child, tfoot tr:last-child { border-bottom:0; }
  tr:hover, tr:has([aria-expanded="true"]), tfoot { background:color-mix(in srgb,var(--blokd-surface-muted) 50%,transparent); }
  tr[data-state="selected"] { background:var(--blokd-surface-muted); }
  tfoot { border-top:1px solid var(--blokd-border); font-weight:500; }
  th,td { text-align:start; vertical-align:middle; white-space:nowrap; padding:.5rem; }
  th { height:2.5rem; font-weight:500; padding-block:0; }
  :is(th,td):has([role="checkbox"]) { padding-inline-end:0; }
  :is(th,td) > [role="checkbox"] { translate:0 2px; }
  .is-num { text-align:end; font-variant-numeric:tabular-nums; }
  caption { margin-block-start:1rem; color:var(--blokd-on-surface-muted); }
`;
export function Table({ children, ...attributes }: Part) {
  return (
    <div class={frame} data-slot="table-container" tabIndex={0}>
      <table {...attributes} data-slot="table">
        {children}
      </table>
    </div>
  );
}
export function TableHeader({ children, ...props }: Part) {
  return (
    <thead {...props} data-slot="table-header">
      {children}
    </thead>
  );
}
export function TableBody({ children, ...props }: Part) {
  return (
    <tbody {...props} data-slot="table-body">
      {children}
    </tbody>
  );
}
export function TableFooter({ children, ...props }: Part) {
  return (
    <tfoot {...props} data-slot="table-footer">
      {children}
    </tfoot>
  );
}
export function TableRow({ children, ...props }: Part) {
  return (
    <tr {...props} data-slot="table-row">
      {children}
    </tr>
  );
}
export function TableHead({
  numeric,
  scope = 'col',
  children,
  class: cls,
  ...props
}: Part & { numeric?: boolean; scope?: 'col' | 'row' | 'colgroup' | 'rowgroup' }) {
  return (
    <th
      scope={scope}
      {...props}
      class={[numeric && 'is-num', cls].filter(Boolean).join(' ')}
      data-slot="table-head"
    >
      {children}
    </th>
  );
}
export function TableCell({
  numeric,
  children,
  class: cls,
  ...props
}: Part & { numeric?: boolean }) {
  return (
    <td
      {...props}
      class={[numeric && 'is-num', cls].filter(Boolean).join(' ')}
      data-slot="table-cell"
    >
      {children}
    </td>
  );
}
export function TableCaption({ children, ...props }: Part) {
  return (
    <caption {...props} data-slot="table-caption">
      {children}
    </caption>
  );
}
