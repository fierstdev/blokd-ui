import { scope } from '@fierst/blokd';
import { ResizableSplit } from '../../ui/component/resizable';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .panel { width: min(100%, 30rem); }
  .pane-inner {
    height: 100%;
    padding: 1rem;
    display: grid;
    place-items: center;
    font-size: 0.88rem;
    font-weight: 600;
  }
`;

export function Demo() {
  return (
    <div class={wrap}>
      <div class="panel">
        <ResizableSplit
          defaultSplit={45}
          height="11rem"
          first={<div class="pane-inner">One</div>}
          second={<div class="pane-inner">Two</div>}
        />
      </div>
    </div>
  );
}
