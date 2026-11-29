import { defineConfig } from 'vite-plus';
import blokd from '@fierst/blokd/vite';

export default defineConfig({
  publicDir: false,
  plugins: [blokd()],
  build: {
    outDir: 'dist/elements',
    cssTarget: 'esnext',
    lib: {
      entry: 'src/elements/example-block.tsx',
      formats: ['es'],
      fileName: () => 'example-block.js',
    },
  },
});
