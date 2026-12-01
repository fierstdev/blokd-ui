import { scope } from '@fierst/blokd';
import { Progress } from '../../ui/component/progress';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .bar { width: min(100%, 20rem); }
`;

export function Demo() {
  return (
    <div class={wrap}>
      <Progress class="bar" label="Uploading assets" value={68} showValue />
    </div>
  );
}
