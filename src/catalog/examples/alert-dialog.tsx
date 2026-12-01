import { scope, signal } from '@fierst/blokd';
import { AlertDialog } from '../../ui/component/alert-dialog';
import { Button } from '../../ui/component/button';

const row = scope`:scope { display: flex; justify-content: center; }`;

export function* Demo() {
  const open = signal(false);
  return () => (
    <div class={row}>
      <Button variant="destructive" onClick={() => open.set(true)}>
        Delete Workspace
      </Button>
      <AlertDialog
        open={open}
        title="Are you absolutely sure?"
        description="This action cannot be undone. This will permanently delete the workspace and remove associated records."
        confirmLabel="Continue"
        onConfirm={() => open.set(false)}
      />
    </div>
  );
}
