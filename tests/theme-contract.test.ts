import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vite-plus/test';

test('registry and catalog styles use the shared color roles', () => {
  const theme = readFileSync('src/ui/theme.css', 'utf8');
  const violations: string[] = [];
  for (const dir of ['src/ui/component', 'src/ui/primitive', 'src/catalog/examples']) {
    for (const name of readdirSync(dir, { recursive: true, encoding: 'utf8' })) {
      if (!/\.(tsx?|css)$/.test(name)) continue;
      const file = join(dir, name);
      const source = readFileSync(file, 'utf8');
      const styles = name.endsWith('.css')
        ? [source]
        : Array.from(
            source.matchAll(
              /scope`([\s\S]*?)`|\b(?:style|fill|stroke)=(?:"([^"]*)"|\{\{([\s\S]*?)\}\})/g,
            ),
            (match) => match[1] ?? match[2] ?? match[3],
          );
      for (const style of styles) {
        for (const match of style.matchAll(
          /#[\da-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|hwb|lab|lch|color)\(|\b(?:black|white)\b(?!-)|--blokd-(?:seed-hue|seed-chroma|neutral-tint)\b/gi,
        ))
          violations.push(file + ': ' + match[0]);
        for (const [, role] of style.matchAll(/var\((--blokd-[\w-]+)/g))
          if (role !== '--blokd-example-height' && !theme.includes(role + ':'))
            violations.push(file + ': unknown role ' + role);
      }
    }
  }
  expect(violations).toEqual([]);
});

test('UI-004: theme.css freezes Shadcn semantic tokens and tailwind.css maps @theme inline scales', () => {
  const theme = readFileSync('src/ui/theme.css', 'utf8');
  const tailwind = readFileSync('src/ui/tailwind.css', 'utf8');

  const requiredShadcnTokens = [
    '--radius',
    '--background',
    '--foreground',
    '--card',
    '--card-foreground',
    '--popover',
    '--popover-foreground',
    '--primary',
    '--primary-foreground',
    '--secondary',
    '--secondary-foreground',
    '--muted',
    '--muted-foreground',
    '--accent',
    '--accent-foreground',
    '--destructive',
    '--destructive-foreground',
    '--border',
    '--input',
    '--ring',
    '--chart-1',
    '--chart-2',
    '--chart-3',
    '--chart-4',
    '--chart-5',
    '--sidebar',
    '--sidebar-foreground',
    '--sidebar-primary',
    '--sidebar-primary-foreground',
    '--sidebar-accent',
    '--sidebar-accent-foreground',
    '--sidebar-border',
    '--sidebar-ring',
  ];

  for (const token of requiredShadcnTokens) {
    expect(theme).toContain(`${token}:`);
  }
  expect(theme).toContain('.dark:not(');

  expect(tailwind).toContain("@import './theme.css';");
  expect(tailwind).toContain('@theme inline');
  for (const step of ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950']) {
    expect(tailwind).toContain(`--color-brand-${step}:`);
    expect(tailwind).toContain(`--color-zinc-${step}:`);
  }
  expect(tailwind).toContain('--color-background: var(--background);');
  expect(tailwind).toContain('--color-primary: var(--primary);');
  expect(tailwind).toContain('--color-sidebar-ring: var(--sidebar-ring);');
});
