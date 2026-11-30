import { defineElement } from '@fierst/blokd';
import { ExampleBlock } from '../ui/component/example-block';
import styles from '../ui/component/example-block.css?inline';

const sheet = new CSSStyleSheet();
sheet.replaceSync(':host { display: block; color-scheme: light dark; }' + styles);

function ExampleElement(props: { label?: string }) {
  return (
    <ExampleBlock title={props.label ?? 'Example'}>
      <slot />
    </ExampleBlock>
  );
}

defineElement('blokd-example', ExampleElement, {
  props: { label: 'string' },
  shadow: true,
  styles: sheet,
});
