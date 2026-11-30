import { scope, type Ctx } from '@fierst/blokd';
import { BadgeCheck, ChevronRight } from '@lucide/icons';
import { Icon } from '../../ui/component/icon';
import { Button } from '../../ui/component/button';
import {
  Item,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemActions,
  ItemMedia,
} from '../../ui/component/item';

const rows = scope`
  :scope { display:grid; justify-items:center; gap:1.5rem; }
  [data-slot="item"] { width:min(100%,28rem); box-sizing:border-box; }
`;
export function* Demo(_props: {}, ctx: Ctx) {
  let pinned = false;
  function togglePin() {
    pinned = !pinned;
    ctx.refresh();
  }
  for (;;)
    yield (
      <div class={rows}>
        <Item variant="outline">
          <ItemContent>
            <ItemTitle>Field notes</ItemTitle>
            <ItemDescription>
              {pinned ? 'Pinned to your library.' : 'A collection of observations from the field.'}
            </ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button size="sm" variant="outline" onClick={togglePin}>
              {pinned ? 'Unpin' : 'Pin'}
            </Button>
          </ItemActions>
        </Item>
        <Item href="?component=icon" variant="outline" size="sm">
          <ItemMedia>
            <Icon icon={BadgeCheck} size={20} />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Explore the icon library</ItemTitle>
          </ItemContent>
          <ItemActions>
            <Icon icon={ChevronRight} size={16} />
          </ItemActions>
        </Item>
      </div>
    );
}
