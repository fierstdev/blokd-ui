import { SeparatorPrimitive } from '../../ui/primitive/separator';
import { scope } from '@fierst/blokd';
const sample = scope`
  :scope {font-size:15px;line-height:20px}
  .title {font-weight:500}
  [data-orientation] {background:var(--blokd-border)}
  [data-orientation="horizontal"] {height:1px;margin:15px 0}
  [data-orientation="vertical"] {width:1px;height:100%;margin:0 15px}
  .links {display:flex;height:20px;align-items:center}
`;
export function Demo() {
  return (
    <div class={sample}>
      <div class="title">Blokd UI</div>
      <div>Components you can install and customize.</div>
      <SeparatorPrimitive />
      <div class="links">
        Blog
        <SeparatorPrimitive decorative orientation="vertical" />
        Docs
        <SeparatorPrimitive decorative orientation="vertical" />
        Source
      </div>
    </div>
  );
}
