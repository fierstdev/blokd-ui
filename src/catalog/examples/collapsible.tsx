import { scope } from '@fierst/blokd';
import { Collapsible } from '../../ui/component/collapsible';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .col { width: min(100%, 22rem); }
  .item { padding: 0.45rem 0.7rem; border: 1px solid var(--blokd-border); border-radius: var(--blokd-radius-sm); font-family: var(--blokd-font-mono); font-size: 0.8rem; }
`;

export function Demo() {
  return (
    <div class={wrap}>
      <Collapsible
        class="col"
        title="@fierst/blokd-ui starred repositories"
        preview={<div class="item">@fierst/blokd</div>}
      >
        <div style={{ display: 'grid', gap: '0.4rem', marginTop: '0.4rem' }}>
          <div class="item">@fierst/c7t</div>
          <div class="item">@fierst/blokd-ui</div>
        </div>
      </Collapsible>
    </div>
  );
}
