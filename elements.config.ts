import { defineConfig } from 'vite-plus';
import blokd from '@fierst/blokd/vite';

export default defineConfig({
  publicDir: false,
  plugins: [blokd()],
  build: {
    outDir: 'dist/elements',
    cssTarget: 'esnext',
    lib: {
      entry: {
        'example-block': 'src/elements/example-block.tsx',
        'flow-approval-widget': 'src/elements/flow-approval-widget.tsx',
      },
      formats: ['es'],
      fileName: (_format, name) => `${name}.js`,
    },
  },
});
