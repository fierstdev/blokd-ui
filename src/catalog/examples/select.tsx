import { scope } from '@fierst/blokd';
import { Select } from '../../ui/component/select';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .inner { width: min(100%, 18rem); }
`;

export function Demo() {
  return (
    <div class={wrap}>
      <Select
        class="inner"
        label="Timezone"
        defaultValue="pst"
        options={[
          { value: 'pst', label: 'Pacific Standard Time (PST)' },
          { value: 'est', label: 'Eastern Standard Time (EST)' },
          { value: 'utc', label: 'Coordinated Universal Time (UTC)' },
          { value: 'cet', label: 'Central European Time (CET)' },
        ]}
      />
    </div>
  );
}
