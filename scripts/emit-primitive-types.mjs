#!/usr/bin/env node
// Emits `.d.ts` TypeScript declarations for `src/ui/primitive/*` into `dist/primitives/`.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmpTsconfig = path.join(ROOT, 'tsconfig.primitives.tmp.json');

fs.writeFileSync(
  tmpTsconfig,
  JSON.stringify(
    {
      extends: './tsconfig.json',
      compilerOptions: {
        noEmit: false,
        declaration: true,
        emitDeclarationOnly: true,
        allowImportingTsExtensions: false,
        rootDir: 'src/ui/primitive',
        outDir: 'dist/primitives',
      },
      include: ['src/ui/primitive/**/*'],
    },
    null,
    2,
  ),
);

try {
  const tscBin = path.join(ROOT, 'node_modules', 'typescript', 'bin', 'tsc');
  execFileSync(process.execPath, [tscBin, '-p', tmpTsconfig], { cwd: ROOT, stdio: 'inherit' });
} finally {
  fs.rmSync(tmpTsconfig, { force: true });
}
