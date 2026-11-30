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
