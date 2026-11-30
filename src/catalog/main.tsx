import { render, type View } from '@fierst/blokd';
import { ExampleViewer } from '../ui/component/example-viewer';
import './catalog.css';
import { initTheme } from '../ui/theme';
import { CatalogTheme } from './theme-controls';

const modules = import.meta.glob<{ Demo: () => View }>('./examples/*.tsx', { eager: true });
const sources = import.meta.glob<string>('./examples/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
});
const components = Object.entries(modules)
  .map(([path, { Demo }]) => {
    const slug = path.split('/').pop()!.replace('.tsx', '');
    const primitive = slug.endsWith('-primitive');
    const title = slug
      .replace(/-primitive$/, '')
      .split('-')
      .map((word) => word[0].toUpperCase() + word.slice(1))
      .join(' ');
    return { slug, title, primitive, Demo, source: sources[path] };
  })
  .sort((left, right) => left.title.localeCompare(right.title));

const slug = new URLSearchParams(location.search).get('component');
const selected = components.find((component) => component.slug === slug) ?? components[0];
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
