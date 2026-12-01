import { scope, signal } from '@fierst/blokd';
import { Calendar } from '../../ui/component/calendar';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .box { display: grid; gap: 0.75rem; justify-items: center; }
  .note { font-size: 0.85rem; color: var(--blokd-on-surface-subtle); }
`;

export function* Demo() {
  const selected = signal('2026-11-30');
  return () => (
    <div class={wrap}>
      <div class="box">
        <Calendar embedded value={selected()} onChange={(iso) => selected.set(iso)} />
        <div class="note">Selected date: {selected()}</div>
      </div>
    </div>
  );
}
