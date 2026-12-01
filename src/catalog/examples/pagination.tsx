import { scope } from '@fierst/blokd';
import { Pagination } from '../../ui/component/pagination';

const row = scope`:scope { display: flex; justify-content: center; }`;

export function Demo() {
  return (
    <div class={row}>
      <Pagination defaultPage={2} totalPages={8} />
    </div>
  );
}
