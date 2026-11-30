import { scope } from '@fierst/blokd';
import { Badge } from '../../ui/component/badge';

const row = scope`:scope { display:flex; align-items:center; justify-content:center; gap:.5rem; flex-wrap:wrap; }`;
export function Demo() {
  return (
    <div class={row}>
      <Badge>Badge</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  );
}
