import { Bookmark } from '@lucide/icons';
import { Toggle } from '../../ui/component/toggle';
import { Icon } from '../../ui/component/icon';
import { scope } from '@fierst/blokd';

const demo = scope`
  :scope { display:flex; justify-content:center; }
  [data-state="on"] svg { fill:currentColor; }
`;
export function Demo() {
  return (
    <div class={demo}>
      <Toggle variant="outline" size="sm" aria-label="Toggle bookmark">
        <Icon icon={Bookmark} size={16} />
        Bookmark
      </Toggle>
    </div>
  );
}
