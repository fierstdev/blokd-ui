import { scope } from '@fierst/blokd';
import { Button } from '../../ui/component/button';
import { Toaster, showToast } from '../../ui/component/sonner';

const row = scope`:scope { display: flex; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }`;

export function Demo() {
  return (
    <div class={row}>
      <Button
        variant="outline"
        onClick={() =>
          showToast('Event has been created', {
            description: 'Sunday, December 03, 2026 at 9:00 AM',
            action: { label: 'Undo', onClick: () => {} },
          })
        }
      >
        Show Sonner Toast
      </Button>
      <Toaster />
    </div>
  );
}
