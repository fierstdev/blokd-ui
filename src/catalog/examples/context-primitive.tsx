import { scope } from '@fierst/blokd';
import { IdScopeProvider, createScopedIds, useId } from '../../ui/primitive/context';

const card = scope`
  :scope { display: grid; gap: 0.5rem; padding: 0.9rem 1rem; border: 1px solid var(--blokd-border); border-radius: var(--blokd-radius-md); background: var(--blokd-surface-muted); font-size: 0.85rem; }
  code { font-family: var(--blokd-font-mono); color: var(--blokd-on-surface); }
  .row { display: flex; justify-content: space-between; gap: 1rem; color: var(--blokd-on-surface-muted); }
`;

function ScopedSample() {
  const rootId = useId(undefined, 'dialog');
  const ids = createScopedIds(rootId);
  return (
    <div class={card} id={rootId}>
      <div class="row">
        <span>Root ID</span>
        <code>{rootId}</code>
      </div>
      <div class="row">
        <span>Title ID</span>
        <code>{ids.part('title')}</code>
      </div>
      <div class="row">
        <span>First Item</span>
        <code>{ids.next('item')}</code>
      </div>
    </div>
  );
}

export function Demo() {
  return (
    <IdScopeProvider prefix="catalog">
      <ScopedSample />
    </IdScopeProvider>
  );
}
