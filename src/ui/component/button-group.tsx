import '../theme.css';
import { scope, type View } from '@fierst/blokd';
import { Separator } from './separator';
export { ButtonGroup } from './button';

const textStyle = scope`
  :scope { display:inline-flex; align-items:center; gap:.5rem; padding-inline: .75rem; font-size:.875rem; font-weight:500; border:1px solid var(--blokd-input-border); border-radius:var(--blokd-radius-control); background:var(--blokd-surface-muted); color:var(--blokd-on-surface); }
`;
const divider = scope`
  :scope[data-orientation="vertical"] { height:auto; align-self:stretch; }
`;

export function ButtonGroupText({
  class: extraClass,
  children,
  ...attrs
}: {
  class?: string;
  children?: View;
  [key: string]: unknown;
}) {
  return (
    <div
      {...attrs}
      data-slot="button-group-text"
      class={[textStyle, extraClass].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  );
}
export function ButtonGroupSeparator({
  orientation = 'vertical',
  class: extraClass,
  ...attrs
}: Parameters<typeof Separator>[0]) {
  return (
    <Separator
      {...attrs}
      orientation={orientation}
      class={[divider, extraClass].filter(Boolean).join(' ')}
    />
  );
}
