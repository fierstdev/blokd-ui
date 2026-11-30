import {
  Field,
  FieldSet,
  FieldLegend,
  FieldGroup,
  FieldLabel,
  FieldDescription,
} from '../../ui/component/field';
import { Input } from '../../ui/component/input';
import { NativeSelect, NativeSelectOption } from '../../ui/component/native-select';
export function Demo() {
  return (
    <FieldSet>
      <FieldLegend>Notification preferences</FieldLegend>
      <FieldGroup>
        <Field>
          <FieldLabel for="delivery-email">Email address</FieldLabel>
          <Input
            id="delivery-email"
            type="email"
            placeholder="you@example.com"
            aria-describedby="email-help"
          />
          <FieldDescription id="email-help">Where should we send your updates?</FieldDescription>
        </Field>
        <Field>
          <FieldLabel for="delivery-frequency">Frequency</FieldLabel>
          <NativeSelect id="delivery-frequency">
            <NativeSelectOption value="weekly">Weekly digest</NativeSelectOption>
            <NativeSelectOption value="daily">Daily digest</NativeSelectOption>
          </NativeSelect>
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}
