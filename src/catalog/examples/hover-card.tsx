import { scope } from '@fierst/blokd';
import { Button } from '../../ui/component/button';
import { HoverCard } from '../../ui/component/hover-card';

const wrap = scope`
  :scope { display: grid; justify-items: center; padding: 2rem 0; }
  .title { font-weight: 600; font-size: 0.95rem; }
  .desc { font-size: 0.85rem; color: var(--blokd-on-surface-subtle); margin-top: 0.25rem; }
`;

export function Demo() {
  return (
    <div class={wrap}>
      <HoverCard label="Framework details" trigger={<Button variant="link">@fierst/blokd</Button>}>
        <div class="title">@fierst/blokd</div>
        <div class="desc">
          Generator-first reactive UI runtime with built-in SSR and scoped CSS.
        </div>
      </HoverCard>
    </div>
  );
}
