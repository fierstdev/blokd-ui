import { scope } from '@fierst/blokd';
import { Switch } from '../../ui/component/switch';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .item { width: min(100%, 22rem); padding: 0.85rem 1rem; border: 1px solid var(--blokd-border); border-radius: var(--blokd-radius-md); }
`;

export function Demo() {
  return (
    <div class={wrap}>
      <Switch
        class="item"
        defaultChecked
        label="Airplane Mode"
        description="Disable wireless radios while keeping local notes available."
      />
    </div>
  );
}
