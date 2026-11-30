import { Italic } from '@lucide/icons';
import { TogglePrimitive } from '../../ui/primitive/toggle';
import { Icon } from '../../ui/component/icon';
import { scope } from '@fierst/blokd';

const demo = scope`
  :scope { display:flex; justify-content:center; }
  button { display:grid; place-items:center; width:35px; height:35px; padding:0; border:0; border-radius:4px; color:var(--blokd-on-surface); background:var(--blokd-surface); box-shadow:var(--blokd-shadow-xs); }
  button:hover, button[data-state="on"] { background:var(--blokd-primary-subtle); color:var(--blokd-on-primary-subtle); }
  button:focus-visible { outline:2px solid currentColor; outline-offset:2px; }
`;
export function Demo() {
  return (
    <div class={demo}>
      <TogglePrimitive aria-label="Toggle italic">
        <Icon icon={Italic} size={15} />
      </TogglePrimitive>
    </div>
  );
}
