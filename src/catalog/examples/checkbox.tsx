import { scope } from '@fierst/blokd';
import { Checkbox } from '../../ui/component/checkbox';
import { Label } from '../../ui/component/label';
import { FieldDescription } from '../../ui/component/field';

const examples = scope`
  :scope { display:grid; justify-content:center; gap:1.5rem; }
  .choice { display:flex; align-items:flex-start; gap:.75rem; }
  .choice:first-child { align-items:center; }
  .details { display:grid; gap:.5rem; }
  .unavailable { opacity:.5; }
`;

export function Demo() {
  return (
    <div class={examples}>
      <div class="choice">
        <Checkbox id="library" />
        <Label for="library">Save to library</Label>
      </div>
      <div class="choice">
        <Checkbox id="updates" defaultChecked aria-describedby="updates-detail" />
        <div class="details">
          <Label for="updates">Email updates</Label>
          <FieldDescription id="updates-detail">
            Receive a summary when a new edition is ready.
          </FieldDescription>
        </div>
      </div>
      <div class="choice unavailable">
        <Checkbox id="archived" disabled />
        <Label for="archived">Include archived editions</Label>
      </div>
      <Checkbox
        card
        defaultChecked
        label="Notify me"
        description="Change this preference at any time."
      />
    </div>
  );
}
