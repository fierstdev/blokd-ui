import { scope, signal } from '@fierst/blokd';
import { Button } from '../../ui/component/button';
import { Form, type StandardSchemaLike, useFormState } from '../../ui/component/form';
import { Input } from '../../ui/component/input';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .form { width: min(100%, 24rem); }
  .note { font-size: 0.85rem; color: var(--blokd-on-surface-subtle); }
`;

const schema: StandardSchemaLike<{ email: string }> = {
  '~standard': {
    validate(input) {
      const data = input as { email?: string };
      if (!data.email || !data.email.includes('@')) {
        return { issues: [{ path: ['email'], message: 'Enter a valid email address.' }] };
      }
      return { value: { email: data.email } };
    },
  },
};

function FormBody({
  email,
  onEmailInput,
  status,
}: {
  email: () => string;
  onEmailInput: (value: string) => void;
  status: () => string;
}) {
  const { pending, errors } = useFormState();
  return (
    <>
      <Input
        label="Work email"
        name="email"
        type="email"
        value={email()}
        error={errors().email}
        placeholder="you@company.com"
        onInput={(e: Event) => onEmailInput((e.currentTarget as HTMLInputElement).value)}
      />
      <Button type="submit" disabled={pending()}>
        {pending() ? 'Submitting...' : 'Request Access'}
      </Button>
      <div class="note">{status()}</div>
    </>
  );
}

export function* Demo() {
  const email = signal('');
  const status = signal('Fill out the form to validate.');
  return () => (
    <div class={wrap}>
      <Form
        class="form"
        schema={schema}
        onValidSubmit={(v: { email: string }) => status.set(`Submitted for ${v.email}`)}
      >
        <FormBody email={email} onEmailInput={(v) => email.set(v)} status={status} />
      </Form>
    </div>
  );
}
