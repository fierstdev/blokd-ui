import { Input } from '../../ui/component/input';
import { ExampleBlock } from '../../ui/component/example-block';

export function Demo() {
  return (
    <ExampleBlock title="Email field">
      <Input label="Email" type="email" placeholder="you@example.com" />
    </ExampleBlock>
  );
}
