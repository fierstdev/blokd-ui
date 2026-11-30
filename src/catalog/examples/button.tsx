import { scope } from '@fierst/blokd';
import { ArrowUp } from '@lucide/icons';
import { Button } from '../../ui/component/button';
import { Icon } from '../../ui/component/icon';

const row = scope`
  :scope { display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:.5rem; }
  button { height:2rem; border-radius:.625rem; }
  button[data-size="default"] { padding-inline:.625rem; }
`;

export function Demo() {
  return (
    <div class={row}>
      <Button variant="outline">Button</Button>
      <Button variant="outline" size="icon" aria-label="Submit">
        <Icon icon={ArrowUp} size={16} />
      </Button>
    </div>
  );
}
