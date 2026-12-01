import { scope, signal } from '@fierst/blokd';
import { DatePicker } from '../../ui/component/date-picker';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .field { width: min(100%, 20rem); display: grid; gap: 0.65rem; }
  .note { font-size: 0.85rem; color: var(--blokd-on-surface-subtle); }
`;

export function* Demo() {
  const date = signal('2026-11-30');
  return () => (
    <div class={wrap}>
      <div class="field">
        <DatePicker
          label="Release date"
          name="releaseDate"
          value={date()}
          clearable
          onValueChange={(iso) => date.set(iso)}
        />
        <div class="note">Value: {date() || 'None'}</div>
      </div>
    </div>
  );
}
