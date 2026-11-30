import { scope, type Ctx } from '@fierst/blokd';
import { FolderCode, ArrowUpRight } from '@lucide/icons';
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from '../../ui/component/empty';
import { Icon } from '../../ui/component/icon';
import { Button } from '../../ui/component/button';
import { Item, ItemContent, ItemTitle, ItemActions } from '../../ui/component/item';

const panel = scope`
  .actions { display:flex; gap:.5rem; justify-content:center; flex-wrap:wrap; }
  a { display:inline-flex; align-items:center; gap:.25rem; color:var(--blokd-on-surface-muted); font-size:.875rem; }
`;
export function* Demo(_props: {}, ctx: Ctx) {
  let project = '';
  function select(name: string) {
    project = name;
    ctx.refresh();
  }
  for (;;)
    yield (
      <div class={panel}>
        {project ? (
          <Item variant="outline">
            <ItemContent>
              <ItemTitle>{project}</ItemTitle>
            </ItemContent>
            <ItemActions>
              <Button variant="outline" size="sm" onClick={() => select('')}>
                Remove
              </Button>
            </ItemActions>
          </Item>
        ) : (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <Icon icon={FolderCode} />
              </EmptyMedia>
              <EmptyTitle>No projects yet</EmptyTitle>
              <EmptyDescription>
                Create a project or open a sample to start your collection.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <div class="actions">
                <Button onClick={() => select('Untitled project')}>Create project</Button>
                <Button variant="outline" onClick={() => select('Field journal')}>
                  Open sample
                </Button>
              </div>
            </EmptyContent>
            <a href="?component=item">
              Explore project rows <Icon icon={ArrowUpRight} size={16} />
            </a>
          </Empty>
        )}
      </div>
    );
}
