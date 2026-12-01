import { build } from 'vite-plus';

// The Blokd build emits additional entry points for island revival. Flatten each
// custom-element browser entry and its imports into a standalone downloadable ESM file.
for (const elementName of ['example-block', 'flow-approval-widget']) {
  await build({
    configFile: false,
    publicDir: false,
    build: {
      outDir: 'dist/downloads',
      emptyOutDir: elementName === 'example-block',
      lib: {
        entry: `dist/elements/${elementName}.js`,
        formats: ['es'],
        fileName: () => `${elementName}.js`,
      },
    },
  });
}
