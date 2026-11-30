import { Input } from '../../ui/component/input';
import { LabelPrimitive } from '../../ui/primitive/label';
import { scope } from '@fierst/blokd';
const row = scope`
  :scope {display:flex;align-items:center;justify-content:center;flex-wrap:wrap;padding:0 20px;gap:15px}
  label {font-size:15px;font-weight:500;line-height:35px}
  .name-field {width:220px;max-width:100%}
`;
export function Demo() {
  return (
    <div class={row}>
      <LabelPrimitive htmlFor="firstName">First name</LabelPrimitive>
      <Input class="name-field" id="firstName" type="text" value="River Park" />
    </div>
  );
}
