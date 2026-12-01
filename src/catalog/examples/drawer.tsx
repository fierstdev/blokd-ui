import { scope, signal } from '@fierst/blokd';
import { Button } from '../../ui/component/button';
import { Drawer } from '../../ui/component/drawer';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .row { display: flex; justify-content: center; }
  .goal { font-size: 1.75rem; font-weight: 700; text-align: center; padding: 0.75rem 0; }
`;

export function* Demo() {
  const open = signal(false);
  return () => (
    <div class={wrap}>
      <div class="row">
        <Button variant="outline" onClick={() => open.set(true)}>
          Open Drawer
        </Button>
        <Drawer
          open={open}
          title="Move goal"
          description="Set your daily activity target."
          footer={
            <>
              <Button variant="outline" onClick={() => open.set(false)}>
                Cancel
              </Button>
              <Button onClick={() => open.set(false)}>Save Goal</Button>
            </>
          }
        >
          <div class="goal">350 cal / day</div>
        </Drawer>
      </div>
    </div>
  );
}
