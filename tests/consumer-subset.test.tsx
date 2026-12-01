import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { renderToString } from '@fierst/blokd/ssr';
import { describe, expect, it } from 'vite-plus/test';
import { addComponents } from '../bin/blokd-ui.mjs';
import { ConsumerReferenceApp } from '../src/catalog/consumer-reference';

describe('UI-006 Consumer Subset Qualification (Blokd SSR & Construct c7t)', () => {
  it('renders ConsumerReferenceApp cleanly on the server with revival markers', () => {
    const html = renderToString(<ConsumerReferenceApp />);
    expect(html).toContain('Workspace Administration');
    expect(html).toContain('Ada Lovelace');
    expect(html).toContain('Team Directory');
    expect(html).not.toMatch(/NaN|\[object Object\]|Infinity/);
  });

  it('installs the G1 consumer subset into a clean Construct (@fierst/c7t) app and passes vp check + c7t SSG build', async () => {
    const app = fs.mkdtempSync(path.resolve('.blokd-ui-c7t-fixture-'));
    const vpBin = path.resolve('node_modules/vite-plus/bin/vp');
    const c7tBin = path.resolve('node_modules/@fierst/c7t/bin/c7t.mjs');

    try {
      const installed = await addComponents(
        [
          'tailwind',
          'button',
          'badge',
          'breadcrumb',
          'card',
          'checkbox',
          'dialog',
          'alert-dialog',
          'dropdown-menu',
          'field',
          'input',
          'select',
          'switch',
          'table',
          'tabs',
          'textarea',
          'toast',
          'primitives',
        ],
        app,
      );
      expect(installed.copied).toContain('src/ui/theme.css');
      expect(installed.copied).toContain('src/ui/tailwind.css');
      expect(installed.copied).toContain('src/ui/primitive/index.ts');
      expect(installed.copied).toContain('src/ui/component/dialog.tsx');
      expect(installed.copied).toContain('src/ui/component/select.tsx');
      expect(installed.copied).toContain('src/ui/component/switch.tsx');

      fs.writeFileSync(
        path.join(app, 'package.json'),
        JSON.stringify(
          {
            name: 'c7t-blokd-ui-consumer-fixture',
            private: true,
            type: 'module',
          },
          null,
          2,
        ),
      );

      fs.writeFileSync(
        path.join(app, 'tsconfig.json'),
        JSON.stringify(
          {
            compilerOptions: {
              target: 'ES2023',
              module: 'ESNext',
              moduleResolution: 'bundler',
              jsx: 'react-jsx',
              jsxImportSource: '@fierst/blokd',
              strict: true,
              noEmit: true,
              skipLibCheck: true,
              types: ['node', 'vite-plus/client', '@fierst/c7t/env'],
            },
            include: ['src'],
          },
          null,
          2,
        ),
      );

      fs.writeFileSync(
        path.join(app, 'vite.config.ts'),
        `import { defineConfig } from 'vite-plus';
import blokd from '@fierst/blokd/vite';
import { c7t } from '@fierst/c7t/vite';

export default defineConfig({
  plugins: [c7t(), blokd()],
});
`,
      );

      fs.mkdirSync(path.join(app, 'src/routes'), { recursive: true });
      fs.writeFileSync(
        path.join(app, 'src/routes/index.tsx'),
        `import '../ui/theme.css';
import { signal } from '@fierst/blokd';
import { Badge } from '../ui/component/badge';
import { Button } from '../ui/component/button';
import { Card } from '../ui/component/card';
import { Checkbox } from '../ui/component/checkbox';
import { Dialog } from '../ui/component/dialog';
import { Input } from '../ui/component/input';
import { Select } from '../ui/component/select';
import { Switch } from '../ui/component/switch';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/component/table';
import { Tabs } from '../ui/component/tabs';

export const prerender = true;

export function head() {
  return { title: 'Construct + Blokd UI Consumer Fixture' };
}

export default function* HomePage() {
  const open = signal(false);
  return () => (
    <main>
      <h1>Construct Account Portal</h1>
      <Tabs
        items={[
          {
            id: 'overview',
            label: 'Overview',
            content: () => (
              <Card title="Team" description="Installed from Blokd UI registry">
                <Table aria-label="Members">
                  <TableHeader>
                    <TableRow>
                      <TableHead>Member</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Ada Lovelace</TableCell>
                      <TableCell><Badge>Active</Badge></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
                <form>
                  <Input name="email" label="Email" type="email" required />
                  <Select name="role" label="Role" defaultValue="admin" options={[{ value: 'admin', label: 'Admin' }]} />
                  <Switch name="alerts" label="Alerts" defaultChecked />
                  <Checkbox name="terms" label="Accept terms" />
                  <Button type="button" onClick={() => open.set(true)}>Open Dialog</Button>
                </form>
              </Card>
            ),
          },
        ]}
      />
      <Dialog open={open} title="Invite">
        <p>Ready for Construct SSR revival.</p>
      </Dialog>
    </main>
  );
}
`,
      );

      execFileSync(process.execPath, [vpBin, 'check', '--fix'], { cwd: app, stdio: 'pipe' });
      execFileSync(process.execPath, [vpBin, 'check'], { cwd: app, stdio: 'pipe' });
      execFileSync(process.execPath, [c7tBin, 'build'], { cwd: app, stdio: 'pipe' });

      const prerenderedHtml = fs.readFileSync(path.join(app, 'dist/client/index.html'), 'utf-8');
      expect(prerenderedHtml).toContain('Construct Account Portal');
      expect(prerenderedHtml).toContain('Ada Lovelace');
    } finally {
      fs.rmSync(app, { recursive: true, force: true });
    }
  }, 45_000);

  it('builds a Construct (@fierst/c7t) app with csr: islands and persistent layout overlays', async () => {
    const app = fs.mkdtempSync(path.resolve('.blokd-ui-c7t-islands-'));
    const vpBin = path.resolve('node_modules/vite-plus/bin/vp');
    const c7tBin = path.resolve('node_modules/@fierst/c7t/bin/c7t.mjs');

    try {
      await addComponents(['tailwind', 'button', 'dialog', 'toast', 'primitives'], app);
      fs.writeFileSync(
        path.join(app, 'package.json'),
        JSON.stringify({ name: 'c7t-islands-fixture', private: true, type: 'module' }, null, 2),
      );
      fs.writeFileSync(
        path.join(app, 'tsconfig.json'),
        JSON.stringify(
          {
            compilerOptions: {
              target: 'ES2023',
              module: 'ESNext',
              moduleResolution: 'bundler',
              jsx: 'react-jsx',
              jsxImportSource: '@fierst/blokd',
              strict: true,
              noEmit: true,
              skipLibCheck: true,
              types: ['node', 'vite-plus/client', '@fierst/c7t/env'],
            },
            include: ['src'],
          },
          null,
          2,
        ),
      );
      fs.writeFileSync(
        path.join(app, 'vite.config.ts'),
        `import { defineConfig } from 'vite-plus';
import blokd from '@fierst/blokd/vite';
import { c7t } from '@fierst/c7t/vite';

export default defineConfig({
  plugins: [c7t({ csr: 'islands' }), blokd()],
});
`,
      );
      fs.mkdirSync(path.join(app, 'src/routes'), { recursive: true });
      fs.writeFileSync(
        path.join(app, 'src/routes/layout.tsx'),
        `import '../ui/theme.css';
import { signal, type View } from '@fierst/blokd';
import { Button } from '../ui/component/button';
import { Dialog } from '../ui/component/dialog';
import { Toaster } from '../ui/component/toast';

export default function* AppLayout({ children }: { children?: View }) {
  const open = signal(false);
  return () => (
    <div data-testid="islands-layout">
      <nav aria-label="Primary">
        <a href="/">Home</a>
        <a href="/settings">Settings</a>
        <Button type="button" onClick={() => open.set(true)}>Open Layout Dialog</Button>
      </nav>
      <main>{children}</main>
      <Dialog open={open} title="Layout Preferences">
        <p>Persistent shell modal</p>
      </Dialog>
      <Toaster />
    </div>
  );
}
`,
      );
      fs.writeFileSync(
        path.join(app, 'src/routes/index.tsx'),
        `export const prerender = true;
export function head() { return { title: 'Islands Home' }; }
export default function Home() { return <h1>Home Page</h1>; }
`,
      );
      fs.writeFileSync(
        path.join(app, 'src/routes/settings.tsx'),
        `export const prerender = true;
export function head() { return { title: 'Islands Settings' }; }
export default function Settings() { return <h1>Settings Page</h1>; }
`,
      );

      execFileSync(process.execPath, [vpBin, 'check', '--fix'], { cwd: app, stdio: 'pipe' });
      execFileSync(process.execPath, [vpBin, 'check'], { cwd: app, stdio: 'pipe' });
      execFileSync(process.execPath, [c7tBin, 'build'], { cwd: app, stdio: 'pipe' });

      const homeHtml = fs.readFileSync(path.join(app, 'dist/client/index.html'), 'utf-8');
      const settingsHtml = fs.readFileSync(
        path.join(app, 'dist/client/settings/index.html'),
        'utf-8',
      );
      expect(homeHtml).toContain('Home Page');
      expect(homeHtml).toContain('Open Layout Dialog');
      expect(settingsHtml).toContain('Settings Page');
    } finally {
      fs.rmSync(app, { recursive: true, force: true });
    }
  }, 45_000);
});
