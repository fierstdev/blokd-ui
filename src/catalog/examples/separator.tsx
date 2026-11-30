import { Separator } from '../../ui/component/separator';
import { scope } from '@fierst/blokd';
const sample = scope`
  :scope {width:100%;max-width:100%;margin:auto;font-size:.875rem}
  h2 {margin:0;font-size:inherit;line-height:1;font-weight:500}
  p {margin:.25rem 0 0;color:var(--blokd-on-surface-muted)}
  .divider {margin:1rem 0}
  .links {display:flex;height:1.25rem;align-items:center;gap:1rem}
`;
export function Demo() {
  return (
    <div class={sample}>
      <h2>Blokd UI</h2>
      <p>Components you can install and customize.</p>
      <Separator class="divider" />
      <div class="links">
        Blog
        <Separator orientation="vertical" />
        Docs
        <Separator orientation="vertical" />
        Source
      </div>
    </div>
  );
}
