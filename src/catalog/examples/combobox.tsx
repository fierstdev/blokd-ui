import { scope, signal } from '@fierst/blokd';
import { Combobox } from '../../ui/component/combobox';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .field { width: min(100%, 20rem); display: grid; gap: 0.65rem; }
  .note { font-size: 0.85rem; color: var(--blokd-on-surface-subtle); }
`;

export function* Demo() {
  const framework = signal('Blokd');
  return () => (
    <div class={wrap}>
      <div class="field">
        <Combobox
          label="Framework"
          name="framework"
          placeholder="Select framework..."
          clearable
          value={framework()}
          onValueChange={(v) => framework.set(v)}
          options={['Blokd', 'Construct', 'Vite+', 'Playwright', 'TypeScript']}
        />
        <div class="note">Value: {framework() || 'None'}</div>
      </div>
    </div>
  );
}
