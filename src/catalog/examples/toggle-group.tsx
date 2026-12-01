import { scope, signal } from '@fierst/blokd';
import { ToggleGroup, ToggleGroupItem } from '../../ui/component/toggle-group';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .stack { width: min(100%, 24rem); display: grid; gap: 0.75rem; justify-items: center; }
  .status { font-size: 0.85rem; color: var(--blokd-on-surface-subtle); }
`;

export function* Demo() {
  const align = signal('center');
  return () => (
    <div class={wrap}>
      <div class="stack">
        <ToggleGroup
          type="single"
          value={align()}
          onValueChange={(v) => align.set(typeof v === 'string' ? v : (v[0] ?? 'left'))}
          ariaLabel="Text alignment"
        >
          <ToggleGroupItem value="left">Left</ToggleGroupItem>
          <ToggleGroupItem value="center">Center</ToggleGroupItem>
          <ToggleGroupItem value="right">Right</ToggleGroupItem>
        </ToggleGroup>
        <div class="status">Alignment: {align()}</div>
      </div>
    </div>
  );
}
