import { Kbd, KbdGroup } from '../../ui/component/kbd';
import { scope } from '@fierst/blokd';
const shortcuts = scope`
  :scope { display:grid; justify-items:center; gap:1rem; }
`;
export function Demo() {
  return (
    <div class={shortcuts}>
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>⇧</Kbd>
        <Kbd>⌥</Kbd>
        <Kbd>⌃</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd>Ctrl</Kbd> + <Kbd>B</Kbd>
      </KbdGroup>
    </div>
  );
}
