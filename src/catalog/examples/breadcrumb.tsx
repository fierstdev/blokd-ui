import { scope } from '@fierst/blokd';
import { Breadcrumb } from '../../ui/component/breadcrumb';

const row = scope`:scope { display: flex; justify-content: center; }`;

export function Demo() {
  return (
    <div class={row}>
      <Breadcrumb
        items={[
          { label: 'Home', href: '#preview' },
          { label: 'Components', href: '?component=breadcrumb' },
          { label: 'Breadcrumb' },
        ]}
      />
    </div>
  );
}
