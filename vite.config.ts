import { defineConfig } from 'vite-plus';
import { readFileSync } from 'node:fs';
import blokd from '@fierst/blokd/vite';

export default defineConfig({
  plugins: [
    blokd(),
    {
      name: 'blokd-ui-documentation',
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'llms.txt',
          source: readFileSync(new URL('./llms.txt', import.meta.url)),
        });
      },
    },
  ],
  test: {
    include: ['tests/**/*.test.{ts,tsx}'],
  },
  lint: {
    ignorePatterns: ['dist/**', 'public/r/**'],
    rules: {
      'require-yield': 'off',
    },
    options: { typeAware: true, typeCheck: true },
  },
  fmt: {
    ignorePatterns: ['dist/**', 'public/r/**', 'docs/components.md'],
    singleQuote: true,
    semi: true,
  },
});
