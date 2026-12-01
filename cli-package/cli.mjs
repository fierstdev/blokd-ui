#!/usr/bin/env node
import { createRequire } from 'node:module';
import { runCli } from '@fierst/blokd-ui/bin/blokd-ui.mjs';

const require = createRequire(import.meta.url);
const args = process.argv.slice(2);

if (args.includes('--version') || args.includes('-v')) {
  console.log(require('./package.json').version);
} else {
  try {
    const exitCode = await runCli(args, process.cwd());
    if (exitCode !== 0) process.exitCode = exitCode;
  } catch (error) {
    console.error('blokd-ui: ' + (error instanceof Error ? error.message : String(error)));
    process.exitCode = 1;
  }
}
