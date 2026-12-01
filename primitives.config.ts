import { readdirSync } from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite-plus';
import blokd from '@fierst/blokd/vite';

const primitiveDir = 'src/ui/primitive';
const entries = Object.fromEntries(
  readdirSync(primitiveDir)
    .filter((f) => /\.(ts|tsx)$/.test(f) && !f.endsWith('.d.ts'))
    .map((f) => [f.replace(/\.(ts|tsx)$/, ''), path.join(primitiveDir, f)]),
);

export default defineConfig({
  publicDir: false,
  plugins: [blokd()],
  build: {
    outDir: 'dist/primitives',
    emptyOutDir: true,
    target: 'es2023',
    lib: {
      entry: entries,
      formats: ['es'],
      fileName: (_format, entryName) => `${entryName}.js`,
    },
    rollupOptions: {
      external: [/^@fierst\/blokd(\/.*)?$/],
    },
  },
});
