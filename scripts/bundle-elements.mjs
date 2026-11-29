import { build } from 'vite-plus';

// The Blokd build emits additional entry points for island revival. Flatten the
// browser entry and its imports into the file that a static site downloads.
await build({
  configFile: false,
  publicDir: false,
  build: {
    outDir: 'dist/downloads',
    lib: {
      entry: 'dist/elements/example-block.js',
      formats: ['es'],
      fileName: () => 'example-block.js',
    },
  },
});
