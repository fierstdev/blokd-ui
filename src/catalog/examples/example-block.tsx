import { ExampleBlock } from '../../ui/example-block';

export function Demo() {
  return (
    <ExampleBlock title="Email field">
      <label>
        Email <input type="email" placeholder="you@example.com" />
      </label>
    </ExampleBlock>
  );
}
