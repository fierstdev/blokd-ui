import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { expect, it } from 'vite-plus/test';
import { addComponents } from '../bin/blokd-ui.mjs';

it('ships UI tokens in the initial CSS of a production Blokd starter', async () => {
  const app = fs.mkdtempSync(path.resolve('.blokd-ui-scaffold-'));
  const build = path.resolve('node_modules/vite-plus/bin/vp');
  const entryStyles = () => {
    execFileSync(process.execPath, [build, 'build'], { cwd: app });
    const html = fs.readFileSync(path.join(app, 'dist/index.html'), 'utf8');
    return Array.from(html.matchAll(/<link rel="stylesheet"[^>]+href="\/([^"]+)"/g), (match) =>
      fs.readFileSync(path.join(app, 'dist', match[1]), 'utf8'),
    ).join('\n');
  };
  try {
    execFileSync(process.execPath, ['node_modules/@fierst/blokd/bin/create.mjs', app]);
    expect(entryStyles()).not.toContain('--blokd-radius-control:');
    await addComponents(['button', 'article-preview', 'example-viewer', 'site-menu'], app, {
      uiDir: 'src/controls',
    });
    fs.writeFileSync(
      path.join(app, 'src/main.tsx'),
      `import { render } from '@fierst/blokd';
import { Button } from './controls/component/button';
import { SiteMenu } from './controls/component/site-menu';
import { ArticlePreview } from './controls/component/article-preview';
import { ExampleViewer } from './controls/component/example-viewer';
render(<main><SiteMenu id="nav" links={[]} /><ArticlePreview href="/post/" title="Post" /><ExampleViewer title="Button" files={[]}><Button>Continue</Button></ExampleViewer></main>, document.getElementById('app')!);
`,
    );
    expect(entryStyles()).toContain('--blokd-radius-control:');
  } finally {
    fs.rmSync(app, { recursive: true, force: true });
  }
}, 30000);
