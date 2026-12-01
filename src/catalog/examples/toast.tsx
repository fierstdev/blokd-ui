import { scope } from '@fierst/blokd';
import { Button } from '../../ui/component/button';
import { Toaster, toast } from '../../ui/component/toast';

const row = scope`:scope { display: flex; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }`;

export function Demo() {
  return (
    <div class={row}>
      <Button
        variant="outline"
        onClick={() => toast.show('Scheduled: Catch up', 'Friday, February 10 at 5:57 PM')}
      >
        Show Toast
      </Button>
      <Toaster />
    </div>
  );
}
