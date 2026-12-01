import { render, type View } from '@fierst/blokd';
import { ExampleViewer } from '../ui/component/example-viewer';
import './catalog.css';
import { initTheme } from '../ui/theme';
import { CatalogTheme } from './theme-controls';
import { PrimitivesHarness } from './primitives-harness';
import { ConsumerReferenceApp } from './consumer-reference';
import { G2ParityHarness } from './g2-parity-harness';

const modules = import.meta.glob<{ Demo: () => View }>('./examples/*.tsx', { eager: true });
const sources = import.meta.glob<string>('./examples/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
});
const TITLE_OVERRIDES: Record<string, string> = {
  'a11y-primitive': 'A11y & Announcer',
  'context-primitive': 'Context & IDs',
  'controllable-primitive': 'Controllable State',
  'floating-primitive': 'Floating Position',
  'input-otp': 'Input OTP',
};

const components = Object.entries(modules)
  .map(([path, { Demo }]) => {
    const slug = path.split('/').pop()!.replace('.tsx', '');
    const primitive = slug.endsWith('-primitive');
    const title =
      TITLE_OVERRIDES[slug] ??
      slug
        .replace(/-primitive$/, '')
        .split('-')
        .map((word) => word[0].toUpperCase() + word.slice(1))
        .join(' ');
    return { slug, title, primitive, Demo, source: sources[path] };
  })
  .sort((left, right) => left.title.localeCompare(right.title));

const params = new URLSearchParams(location.search);
if (params.get('harness') === 'primitives') {
  document.title = 'Primitives Harness · Blokd UI';
  render(<PrimitivesHarness />, document.getElementById('app')!);
} else if (params.get('harness') === 'consumer-reference') {
  document.title = 'Consumer Reference · Blokd UI';
  render(<ConsumerReferenceApp />, document.getElementById('app')!);
  initTheme({ mode: 'light' });
} else if (params.get('harness') === 'g2-parity') {
  document.title = 'Gate G2 Parity Harness · Blokd UI';
  render(<G2ParityHarness />, document.getElementById('app')!);
  initTheme({ mode: 'light' });
} else {
  const slug = params.get('component');
  const selected =
    components.find((component) => component.slug === slug) ??
    components.find((component) => !component.primitive) ??
    components[0];
  const { Demo } = selected;
  document.title = selected.title + ' · Blokd UI';
  render(
    <>
      <a class="skip-link" href="#preview">
        Skip to preview
      </a>
      <header class="catalog-header">
        <a href="./">Blokd UI</a>
        <span>Component registry</span>
      </header>
      <div class="catalog-layout">
        <aside>
          {['Components', 'Primitives'].map((group) => (
            <nav aria-label={group}>
              <h2>{group}</h2>
              {components
                .filter((item) => item.primitive === (group === 'Primitives'))
                .map((component) => (
                  <a
                    key={component.slug}
                    href={'?component=' + component.slug}
                    aria-current={component === selected ? 'page' : undefined}
                  >
                    {component.title}
                  </a>
                ))}
            </nav>
          ))}
          <CatalogTheme />
        </aside>
        <main id="preview">
          <h1>{selected.title}</h1>
          <p class="install">
            <code>npx blokd-ui add {selected.slug}</code>
          </p>
          <ExampleViewer
            title={selected.title + ' preview'}
            files={[{ filename: selected.slug + '.tsx', code: selected.source }]}
          >
            <div class="specimen">
              <Demo />
            </div>
          </ExampleViewer>
          {selected.slug === 'example-block' && (
            <p>
              <a href="/downloads/example-block.js" download="example-block.js">
                Download Web Component
              </a>
            </p>
          )}
        </main>
      </div>
    </>,
    document.getElementById('app')!,
  );
  const initial = initTheme(
    { mode: 'light', customHue: 219, customChroma: 0 },
    document.querySelector<HTMLElement>('#preview .specimen')!,
  );
  document.documentElement.dataset.blokdMode = initial.mode;
}
