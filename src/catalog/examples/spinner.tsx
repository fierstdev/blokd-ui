import { scope } from '@fierst/blokd';
import { Spinner } from '../../ui/component/spinner';
import { Item, ItemContent, ItemTitle, ItemMedia } from '../../ui/component/item';
const demo = scope`
  :scope { display:grid; justify-items:center; }
  [data-slot="item"] { width:min(100%,20rem); box-sizing:border-box; border-radius:1rem; }
  .count { font-variant-numeric:tabular-nums; }
`;
export function Demo() {
  return (
    <div class={demo}>
      <Item variant="muted">
        <ItemMedia>
          <Spinner />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Preparing export…</ItemTitle>
        </ItemContent>
        <ItemContent>
          <span class="count">24 files</span>
        </ItemContent>
      </Item>
    </div>
  );
}
