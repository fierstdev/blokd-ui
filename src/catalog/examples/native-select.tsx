import { scope } from '@fierst/blokd';
import { NativeSelect, NativeSelectOption } from '../../ui/component/native-select';
const demo = scope`:scope { display:flex; justify-content:center; }`;
export function Demo() {
  return (
    <div class={demo}>
      <NativeSelect aria-label="Select a fruit">
        <NativeSelectOption value="">Select a fruit</NativeSelectOption>
        <NativeSelectOption value="apple">Apple</NativeSelectOption>
        <NativeSelectOption value="banana">Banana</NativeSelectOption>
        <NativeSelectOption value="orange">Orange</NativeSelectOption>
      </NativeSelect>
    </div>
  );
}
