import { scope, signal } from '@fierst/blokd';
import { Button } from '../../ui/component/button';
import { createControllableState } from '../../ui/primitive/controllable';
import { HiddenFormInput } from '../../ui/primitive/form-control';

const formWrap = scope`
  :scope { display: grid; gap: 0.75rem; justify-items: center; }
  .pill {
    padding: 0.45rem 0.85rem;
    border-radius: var(--blokd-radius-full);
    border: 1px solid var(--blokd-border-strong);
    background: var(--blokd-surface);
    color: var(--blokd-on-surface);
    font: inherit;
    font-size: 0.84rem;
    cursor: pointer;
  }
  .pill[aria-checked="true"] {
    background: var(--blokd-primary);
    color: var(--blokd-on-primary);
    border-color: var(--blokd-primary);
  }
  .actions { display: flex; gap: 0.5rem; }
  .out { font-family: var(--blokd-font-mono); font-size: 0.8rem; color: var(--blokd-on-surface-muted); }
`;

export function* Demo() {
  const checked = createControllableState({ prop: () => undefined, defaultProp: true });
  const payload = signal('{"newsletter":"weekly"}');

  return () => (
    <form
      class={formWrap}
      onSubmit={(e: SubmitEvent) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget as HTMLFormElement);
        payload.set(JSON.stringify(Object.fromEntries(fd.entries())));
      }}
    >
      <button
        type="button"
        role="checkbox"
        class="pill"
        aria-checked={checked()}
        onClick={() => checked.set((v) => !v)}
      >
        Weekly digest: {checked() ? 'Subscribed' : 'Off'}
      </button>
      <HiddenFormInput
        name="newsletter"
        value="weekly"
        checked={checked()}
        onReset={() => checked.reset()}
      />
      <div class="actions">
        <Button type="submit" size="sm">
          Read FormData
        </Button>
        <Button type="reset" size="sm" variant="outline">
          Reset
        </Button>
      </div>
      <output class="out">{payload()}</output>
    </form>
  );
}
