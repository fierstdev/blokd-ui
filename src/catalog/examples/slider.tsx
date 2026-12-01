import { scope } from '@fierst/blokd';
import { Slider } from '../../ui/component/slider';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .slider { width: min(100%, 20rem); }
`;

export function Demo() {
  return (
    <div class={wrap}>
      <Slider class="slider" label="Output volume" defaultValue={65} min={0} max={100} unit="%" />
    </div>
  );
}
