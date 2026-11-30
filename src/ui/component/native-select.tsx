import '../theme.css';
import { scope, type View } from '@fierst/blokd';
import { ChevronDown } from '@lucide/icons';
import { Icon } from './icon';

const picker = scope`
  :scope { position:relative; display:inline-flex; width:fit-content; max-width:100%; }
  select { box-sizing:border-box; border:1px solid var(--blokd-input-border); border-radius:var(--blokd-radius-control); background:transparent; color:var(--blokd-on-surface); font:inherit; box-shadow:var(--blokd-shadow-xs); appearance:none; width:100%; min-width:0; height:2.25rem; padding:0 2.25rem 0 .75rem; font-size:.875rem; }
  select[data-size="sm"] {height:2rem;}
  select:focus-visible { outline:2px solid var(--blokd-focus-color); outline-offset:1px; }
  :scope:has(select:disabled) { opacity:.5; }
  select:disabled { cursor:not-allowed; }
  svg { position:absolute; right:.75rem; top:50%; transform:translateY(-50%); pointer-events:none; color:var(--blokd-on-surface-muted); }
  option, optgroup { background:Canvas; color:CanvasText; }
`;
interface SelectAttributes {
  children?: View;
  class?: string;
  [key: string]: unknown;
}
export function NativeSelect({
  size = 'default',
  children,
  ...attributes
}: SelectAttributes & { size?: 'sm' | 'default' }) {
  return (
    <div class={picker} data-slot="native-select-wrapper">
      <select {...attributes} data-slot="native-select" data-size={size}>
        {children}
      </select>
      <Icon icon={ChevronDown} size={16} />
    </div>
  );
}
export function NativeSelectOption({ children, ...attributes }: SelectAttributes) {
  return (
    <option {...attributes} data-slot="native-select-option">
      {children}
    </option>
  );
}
export function NativeSelectOptGroup({ children, ...attributes }: SelectAttributes) {
  return (
    <optgroup {...attributes} data-slot="native-select-optgroup">
      {children}
    </optgroup>
  );
}
