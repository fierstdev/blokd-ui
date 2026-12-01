import { scope } from '@fierst/blokd';
import { ScrollArea } from '../../ui/component/scroll-area';
import { Separator } from '../../ui/component/separator';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .panel { width: min(100%, 18rem); }
  .heading { font-weight: 600; font-size: 0.85rem; margin-bottom: 0.5rem; }
  .row { font-size: 0.85rem; padding: 0.35rem 0; }
`;

const TAGS = Array.from({ length: 16 }, (_, i) => `v1.2.${16 - i}-release`);

export function Demo() {
  return (
    <div class={wrap}>
      <div class="panel">
        <ScrollArea maxHeight="11rem" bordered>
          <div class="heading">Tags</div>
          {TAGS.map((tag, idx) => (
            <div key={tag}>
              {idx > 0 ? <Separator /> : null}
              <div class="row">{tag}</div>
            </div>
          ))}
        </ScrollArea>
      </div>
    </div>
  );
}
