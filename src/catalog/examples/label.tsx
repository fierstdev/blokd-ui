import { Label } from '../../ui/component/label';
import { Checkbox } from '../../ui/component/checkbox';
import { scope } from '@fierst/blokd';
const row = scope`
  :scope {display:flex;align-items:center;justify-content:center;gap:8px}
`;
export function Demo() {
  return (
    <div class={row}>
      <Checkbox id="terms" />
      <Label for="terms">Accept terms and conditions</Label>
    </div>
  );
}
