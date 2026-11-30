import '../theme.css';
import './example-block.css';
import type { View } from '@fierst/blokd';

export function ExampleBlock(props: { title: string; children: View }) {
  return (
    <section aria-label={props.title} data-slot="example-block">
      {props.children}
    </section>
  );
}
