import { scope, signal } from '@fierst/blokd';
import { Button } from '../../ui/component/button';
import { Dialog } from '../../ui/component/dialog';
import { Input } from '../../ui/component/input';

const row = scope`:scope { display: flex; justify-content: center; }`;

export function* Demo() {
  const open = signal(false);
  return () => (
    <div class={row}>
      <Button variant="outline" onClick={() => open.set(true)}>
        Edit Profile
      </Button>
      <Dialog
        open={open}
        title="Edit profile"
        description="Make changes to your public profile here. Click save when you're done."
        footer={
          <>
            <Button variant="outline" onClick={() => open.set(false)}>
              Cancel
            </Button>
            <Button onClick={() => open.set(false)}>Save changes</Button>
          </>
        }
      >
        <Input label="Display name" value="Ada Lovelace" />
        <Input label="Username" value="@ada" />
      </Dialog>
    </div>
  );
}
