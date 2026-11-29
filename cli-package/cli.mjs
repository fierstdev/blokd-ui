#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { createRequire } from 'node:module';
import { addComponents, listRegistryItems } from '@fierst/blokd-ui/bin/blokd-ui.mjs';

const require = createRequire(import.meta.url);
const usage = [
  'Usage: blokd-ui add <component...> [--dir path] [--registry source] [--force]',
  '       blokd-ui init [--dir path] [--registry source] [--force]',
  '       blokd-ui list [--registry source]',
  'Example: npx blokd-ui add button',
].join('\n');

try {
  const args = process.argv.slice(2);
  const { values, positionals } = parseArgs({
    args,
    allowPositionals: true,
    options: {
      help: { type: 'boolean', short: 'h' },
      version: { type: 'boolean', short: 'v' },
      dir: { type: 'string' },
      registry: { type: 'string' },
      force: { type: 'boolean' },
    },
  });
  const [command, ...components] = positionals;
  if (values.help || !args.length || command === 'help') {
    console.log(usage);
  } else if (values.version) {
    console.log(require('./package.json').version);
  } else {
    if (!['init', 'add', 'list'].includes(command)) throw new Error(usage);
    if ((command === 'add') !== Boolean(components.length)) throw new Error(usage);
    if (command === 'list' && (values.dir || values.force)) throw new Error(usage);
    if (command === 'list') {
      for (const item of await listRegistryItems(values.registry)) {
        console.log(item.name.padEnd(20) + item.description);
      }
    } else {
      const names = command === 'init' ? ['theme', 'icon'] : components;
      const result = await addComponents(names, process.cwd(), {
        uiDir: values.dir,
        registry: values.registry,
        force: values.force,
      });
      for (const file of result.copied) console.log('Added ' + file);
      for (const file of result.skipped)
        console.log('Kept ' + file + ' (use --force to overwrite)');
      if (result.dependencies.length)
        console.log('Required npm dependencies: npm install ' + result.dependencies.join(' '));
    }
  }
} catch (error) {
  console.error('blokd-ui: ' + error.message);
  process.exitCode = 1;
}
