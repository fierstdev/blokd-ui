import { scope } from '@fierst/blokd';
import { Button } from '../../ui/component/button';
import { Tooltip } from '../../ui/component/tooltip';

const row = scope`:scope { display: flex; justify-content: center; }`;

export function Demo() {
  return (
    <div class={row}>
      <Tooltip content="Add to library">
        <Button variant="outline">Hover or Focus</Button>
      </Tooltip>
    </div>
  );
}
