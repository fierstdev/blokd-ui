import { scope } from '@fierst/blokd';
import { CheckCircle2, Info } from '@lucide/icons';
import { Alert, AlertDescription, AlertTitle } from '../../ui/component/alert';
import { Icon } from '../../ui/component/icon';
const stack = scope`:scope { display:grid; gap:1rem; justify-items:center; } [data-slot="alert"] { max-width:28rem; }`;
export function Demo() {
  return (
    <div class={stack}>
      <Alert>
        <Icon icon={CheckCircle2} />
        <AlertTitle>Payment successful</AlertTitle>
        <AlertDescription>
          We received your payment of $29.99. Check your email for a copy of the receipt.
        </AlertDescription>
      </Alert>
      <Alert>
        <Icon icon={Info} />
        <AlertTitle>New feature available</AlertTitle>
        <AlertDescription>
          Dark mode is now available. You can turn it on from the appearance section of your account
          settings.
        </AlertDescription>
      </Alert>
    </div>
  );
}
