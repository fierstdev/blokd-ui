import { scope, signal } from '@fierst/blokd';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from '../../ui/component/input-group';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .col { width: min(100%, 24rem); display: grid; gap: 0.75rem; }
`;

export function* Demo() {
  const handle = signal('');
  const saved = signal(false);
  return () => (
    <div class={wrap}>
      <div class="col">
        <InputGroup>
          <InputGroupAddon align="inline-start">
            <InputGroupText>https://</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput
            aria-label="Workspace domain"
            placeholder="acme.blokd.dev"
            value={handle()}
            onInput={(e: Event) => {
              handle.set((e.currentTarget as HTMLInputElement).value);
              saved.set(false);
            }}
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton onClick={() => saved.set(true)}>
              {saved() ? 'Saved' : 'Claim'}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </div>
    </div>
  );
}
