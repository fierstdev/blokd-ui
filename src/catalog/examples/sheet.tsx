import { scope, signal } from '@fierst/blokd';
import { Button } from '../../ui/component/button';
import { Input } from '../../ui/component/input';
import { Sheet } from '../../ui/component/sheet';

const row = scope`:scope { display: flex; justify-content: center; }`;

export function* Demo() {
  const open = signal(false);
  return () => (
    <div class={row}>
      <Button variant="outline" onClick={() => open.set(true)}>
        Open Sheet
      </Button>
      <Sheet
        open={open}
        side="right"
        title="Notification settings"
        description="Configure how alerts reach your devices."
        footer={<Button onClick={() => open.set(false)}>Save preferences</Button>}
      >
        <Input label="Notification email" type="email" value="team@fierst.dev" />
      </Sheet>
    </div>
  );
}
