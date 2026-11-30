import { Input } from '../../ui/component/input';
import { scope } from '@fierst/blokd';

const example = scope`
  :scope { display:grid; justify-items:center; }
  :scope > div { width: min(100%,20rem); }
`;

export function Demo() {
  return (
    <div class={example}>
      <Input
        label="API key"
        type="password"
        autoComplete="off"
        placeholder="sk-…"
        hint="Enter a test key for this example."
      />
    </div>
  );
}
