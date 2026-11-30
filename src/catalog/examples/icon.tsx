import { Compass } from '@lucide/icons';
import { scope } from '@fierst/blokd';
import { Icon } from '../../ui/component/icon';

const centered = scope`
  :scope { display: grid; place-items: center; }
`;

export function Demo() {
  return (
    <div class={centered}>
      <Icon icon={Compass} size={24} label="Compass" />
    </div>
  );
}
