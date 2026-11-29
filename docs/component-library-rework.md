# Component library rework

The first branch build has three ways to document one example. Use ExampleBlock for the live interaction, CodeBlock for an independent source listing, and ExampleViewer when the source belongs beneath the interaction. ExampleViewer accepts the existing title, children and files props. Its native disclosure keeps the preview mounted. Pass sourcePanel for a custom editor and onSource to load it when opened.

## Try the HTML distribution

Run npm run build:elements. Copy dist/downloads/example-block.js to your own site. This ES module includes the Blokd runtime. A static page can load it directly.

```html
<script type="module" src="./example-block.js"></script>

<blokd-example label="Meeting place">
  <label>Where should we meet? <input value="North lawn" /></label>
</blokd-example>
```

The element registers with Blokd’s defineElement() API. Its shadow root hosts the same ExampleBlock used in TSX. A native slot keeps ownership of the input with the page. Set --blokd-surface, --blokd-on-surface, --blokd-border, or the seed hue and chroma on the host to customize it. The module ships its own component styles. The Blokd registry also supplies editable TSX and CSS through the example-block item.

## Porting and review

Use the [shadcn/ui index](https://ui.shadcn.com/llms.txt) to identify components, variants and documented compositions. Use the matching [Radix Primitives](https://www.radix-ui.com/primitives/docs/overview/introduction) for interaction contracts and [Radix Themes](https://www.radix-ui.com/themes/docs/overview/getting-started) for themed composition. Keep Blokd UI’s hue and chroma tokens as the styling interface.

For the next interactive port, use Accordion to exercise single and multiple values, controlled and uncontrolled state, disabled triggers, orientation, keyboard navigation and focus. Compare each supported variant against its named reference at desktop and phone widths, in light and dark themes. Exercise the same interactions from plain HTML, including attribute and property updates, emitted events, form behavior where relevant, and removal and reconnection. Record differences before claiming parity. The example element exercises distribution and composition; the interactive ports and library-wide visual and accessibility audit are still pending.
