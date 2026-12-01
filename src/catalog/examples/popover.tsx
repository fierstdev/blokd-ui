import { scope } from '@fierst/blokd';
import { Button } from '../../ui/component/button';
import { Input } from '../../ui/component/input';
import { Popover } from '../../ui/component/popover';

const row = scope`
  :scope { display: flex; justify-content: center; }
  .panel { display: grid; gap: 0.65rem; padding: 0.5rem; width: 16rem; }
  .heading { margin: 0; font-size: 0.88rem; font-weight: 600; }
  .sub { margin: 0; font-size: 0.78rem; color: var(--blokd-on-surface-muted); }
`;

export function Demo() {
  return (
    <div class={row}>
      <Button variant="outline" popovertarget="dimensions-popover">
        Open Popover
      </Button>
      <Popover id="dimensions-popover">
        <div class="panel">
          <div>
            <h3 class="heading">Dimensions</h3>
            <p class="sub">Set the layer dimensions.</p>
          </div>
          <Input label="Width" value="100%" />
          <Input label="Max. height" value="320px" />
        </div>
      </Popover>
    </div>
  );
}
