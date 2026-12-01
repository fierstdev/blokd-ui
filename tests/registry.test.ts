import fs from 'node:fs';
import { execFileSync, execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vite-plus/test';
import {
  addComponents,
  diffComponents,
  getRegistryItemInfo,
  listRegistryItems,
  runCli,
  updateComponents,
} from '../bin/blokd-ui.mjs';

const EXPECTED_ITEMS = [
  'theme',
  'tailwind',
  'icon',
  'button',
  'button-group',
  'dropdown-menu',
  'badge',
  'card',
  'input',
  'switch',
  'tabs',
  'dialog',
  'popover',
  'toast',
  'data-table',
  'sheet',
  'command',
  'select',
  'accordion',
  'tooltip',
  'progress',
  'checkbox',
  'avatar',
  'alert',
  'breadcrumb',
  'pagination',
  'slider',
  'calendar',
  'app-shell',
  'separator',
  'slot-primitive',
  'context-primitive',
  'controllable-primitive',
  'presence-primitive',
  'portal-primitive',
  'dismissable-layer-primitive',
  'focus-scope-primitive',
  'scroll-lock-primitive',
  'roving-focus-primitive',
  'floating-primitive',
  'form-control-primitive',
  'a11y-primitive',
  'primitives',
  'separator-primitive',
  'toggle-primitive',
  'item',
  'empty',
  'native-select',
  'textarea',
  'field',
  'skeleton',
  'label-primitive',
  'aspect-ratio',
  'scroll-area',
  'collapsible',
  'resizable',
  'label',
  'toggle',
  'input-otp',
  'number-input',
  'tag-input',
  'multi-select',
  'file-upload',
  'combobox',
  'rating',
  'context-menu',
  'hover-card',
  'menubar',
  'stepper',
  'drawer',
  'stat-card',
  'description-list',
  'empty-state',
  'timeline',
  'kbd',
  'copy-button',
  'code-block',
  'code-highlighter',
  'carousel',
  'container',
  'page-header',
  'section-header',
  'prose',
  'grid',
  'sticky-bar',
  'footer',
  'navbar',
  'sidebar-nav',
  'visually-hidden',
  'password-input',
  'search-input',
  'color-picker',
  'date-range-picker',
  'time-picker',
  'range-slider',
  'segmented-control',
  'phone-input',
  'currency-input',
  'mention-input',
  'form',
  'inline-edit',
  'alert-dialog',
  'spinner',
  'meter',
  'banner-cookie',
  'tour',
  'command-bar',
  'navigation-menu',
  'back-to-top',
  'table',
  'tree-view',
  'kanban',
  'bar-chart',
  'line-chart',
  'donut-chart',
  'sparkline',
  'calendar-heatmap',
  'diff-viewer',
  'json-viewer',
  'status-dot',
  'metric-list',
  'chat-message',
  'prompt-input',
  'streaming-text',
  'reasoning-block',
  'tool-call-card',
  'approval-card',
  'citation-badge',
  'suggestion-chips',
  'token-usage',
  'workflow-graph',
  'article-preview',
  'example-viewer',
  'example-block',
  'site-menu',
  'typography',
  'radio-group',
  'toggle-group',
  'input-group',
  'date-picker',
  'sidebar',
  'sonner',
  'chart',
  'direction',
];

describe('Blokd UI Code-Owned Registry & CLI ', () => {
  it('lists all built registry items with non-empty embedded source manifests', async () => {
    const items = await listRegistryItems();
    expect(items.length).toBe(EXPECTED_ITEMS.length);
    const names = items.map((i) => i.name);
    for (const expected of EXPECTED_ITEMS) {
      expect(names).toContain(expected);
    }
  });

  it('recursively resolves registryDependencies + npm dependencies and installs files non-destructively', async () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'blokd-ui-test-'));
    try {
      const first = await addComponents(
        ['approval-card', 'alert-dialog', 'navbar', 'date-range-picker', 'workflow-graph'],
        tmp,
      );
      for (const req of [
        'theme',
        'icon',
        'button',
        'badge',
        'dialog',
        'input',
        'sheet',
        'calendar',
        'approval-card',
        'alert-dialog',
        'navbar',
        'date-range-picker',
        'workflow-graph',
      ]) {
        expect(first.resolved).toContain(req);
      }
      expect(first.dependencies).toEqual(['@lucide/icons']);
      expect(first.copied).toContain('src/ui/component/approval-card.tsx');
      expect(first.copied).toContain('src/ui/component/workflow-graph.tsx');
      expect(first.skipped).toEqual([]);

      // Simulate user customizing owned button.tsx
      const btnPath = path.join(tmp, 'src/ui/component/button.tsx');
      fs.writeFileSync(btnPath, '// user customization\n', 'utf-8');

      const second = await addComponents(['bar-chart', 'diff-viewer', 'prompt-input', 'tour'], tmp);
      expect(second.skipped).toContain('src/ui/component/button.tsx');
      expect(second.copied).toContain('src/ui/component/bar-chart.tsx');
      expect(second.copied).toContain('src/ui/component/diff-viewer.tsx');
      expect(second.copied).toContain('src/ui/component/prompt-input.tsx');
      expect(fs.readFileSync(btnPath, 'utf-8')).toBe('// user customization\n');

      const third = await addComponents(['button'], tmp, { force: true });
      expect(third.copied).toContain('src/ui/component/button.tsx');
      expect(fs.readFileSync(btnPath, 'utf-8')).not.toBe('// user customization\n');
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });
});
describe('standalone registry installs', () => {
  it('rejects a damaged manifest before copying any component', async () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'blokd-ui-checksum-'));
    try {
      const project = path.join(tmp, 'project');
      const theme = JSON.parse(fs.readFileSync('public/r/theme.json', 'utf8'));
      theme.files[1].content += '\n';
      fs.writeFileSync(path.join(tmp, 'theme.json'), JSON.stringify(theme));
      await expect(addComponents(['theme'], project, { registry: tmp })).rejects.toThrow(
        'Registry checksum mismatch: src/ui/theme.ts',
      );
      expect(fs.existsSync(project)).toBe(false);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it.each(EXPECTED_ITEMS)('installs %s with its source and all local imports', async (name) => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'blokd-ui-item-'));
    try {
      const result = await addComponents([name], tmp);
      for (const target of result.copied) {
        const file = path.join(tmp, target);
        const source = fs.readFileSync(file, 'utf8');
        expect(source).toBe(fs.readFileSync(target, 'utf8').replaceAll('\r\n', '\n'));
        if (target.startsWith('src/ui/primitive/')) expect(source).not.toContain('./theme.css');
        else if (target.endsWith('.tsx')) expect(source).toContain("import '../theme.css';");
        for (const match of source.matchAll(/(?:from|import) ['"](\.\/[^'"]+)['"]/g)) {
          const imported = path.resolve(path.dirname(file), match[1]);
          expect(['', '.ts', '.tsx'].some((ext) => fs.existsSync(imported + ext))).toBe(true);
        }
        if (source.includes("from '@lucide/icons'"))
          expect(result.dependencies).toContain('@lucide/icons');
      }
      expect(result.resolved).toContain(name);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });
});

it('installs a component and its primitive together in a custom UI directory', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'blokd-ui-layout-'));
  try {
    const options = { uiDir: 'src/design' };
    const result = await addComponents(['label'], tmp, options);
    expect(result.copied).toContain('src/design/component/label.tsx');
    expect(result.copied).toContain('src/design/primitive/label.tsx');
    const second = await addComponents(['label', 'label-primitive'], tmp, options);
    expect(second.copied).toEqual([]);
    expect(second.skipped).toContain('src/design/primitive/label.tsx');
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

describe('UI-005 Hardened CLI Security, Lockfile, Diff, Update & Packed Tarball', () => {
  it('supports info and --dry-run without touching disk, including paths with spaces', async () => {
    const info = await getRegistryItemInfo('label');
    expect(info.name).toBe('label');
    expect(info.resolvedGraph).toEqual(['theme', 'slot-primitive', 'label-primitive', 'label']);
    expect(info.files[0].sha256).toMatch(/^[a-f0-9]{64}$/);

    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'blokd ui space-'));
    const projectWithSpaces = path.join(tmp, 'My Blokd App');
    try {
      const dry = await addComponents(['button'], projectWithSpaces, { dryRun: true });
      expect(dry.copied).toEqual([]);
      expect(dry.planned).toContain('src/ui/component/button.tsx');
      expect(fs.existsSync(projectWithSpaces)).toBe(false);

      const live = await addComponents(['button'], projectWithSpaces);
      expect(live.copied).toContain('src/ui/component/button.tsx');
      expect(fs.existsSync(path.join(projectWithSpaces, 'blokd-ui.lock.json'))).toBe(true);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it('rejects cycles, missing deps, unapproved npm deps, brand-registry payloads, http://, traversal, and ancestor symlinks', async () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'blokd-ui-sec-'));
    try {
      // 1. Cycle
      fs.writeFileSync(
        path.join(tmp, 'alpha.json'),
        JSON.stringify({
          name: 'alpha',
          type: 'ui:component',
          registryDependencies: ['beta'],
          files: [],
        }),
      );
      fs.writeFileSync(
        path.join(tmp, 'beta.json'),
        JSON.stringify({
          name: 'beta',
          type: 'ui:component',
          registryDependencies: ['alpha'],
          files: [],
        }),
      );
      await expect(
        addComponents(['alpha'], path.join(tmp, 'proj-cycle'), { registry: tmp }),
      ).rejects.toThrow('Cyclic registry dependency: alpha');

      // 2. Missing dependency
      fs.writeFileSync(
        path.join(tmp, 'orphan.json'),
        JSON.stringify({
          name: 'orphan',
          type: 'ui:component',
          registryDependencies: ['nonexistent-item'],
          files: [],
        }),
      );
      await expect(
        addComponents(['orphan'], path.join(tmp, 'proj-missing'), { registry: tmp }),
      ).rejects.toThrow('Unknown Blokd UI component "nonexistent-item"');

      // 3. Unapproved npm dependency
      fs.writeFileSync(
        path.join(tmp, 'rogue.json'),
        JSON.stringify({
          name: 'rogue',
          type: 'ui:component',
          dependencies: ['evil-typosquat-pkg'],
          files: [],
        }),
      );
      await expect(
        addComponents(['rogue'], path.join(tmp, 'proj-rogue'), { registry: tmp }),
      ).rejects.toThrow('Unapproved npm dependency "evil-typosquat-pkg"');

      // 4. @fierst/brand-registry catalog confusion guard
      const brandDir = path.join(tmp, 'brand-reg');
      fs.mkdirSync(brandDir);
      fs.writeFileSync(
        path.join(brandDir, 'index.json'),
        JSON.stringify({ name: '@fierst/brand-registry', items: [] }),
      );
      await expect(listRegistryItems(brandDir)).rejects.toThrow(
        'Incompatible catalog: @fierst/brand-registry',
      );

      // 5. Insecure http:// remote origin
      await expect(listRegistryItems('http://evil.example.com/r')).rejects.toThrow(
        'Insecure remote registry protocol',
      );

      // 6. Path traversal & absolute uiDir
      await expect(
        addComponents(['badge'], path.join(tmp, 'proj-trav'), { uiDir: '../outside' }),
      ).rejects.toThrow('Path traversal is not permitted');
      await expect(
        addComponents(['badge'], path.join(tmp, 'proj-abs'), { uiDir: path.resolve(tmp, 'abs') }),
      ).rejects.toThrow('must be project-relative');

      // 7. Ancestor directory symlink/junction escape
      const realOutside = path.join(tmp, 'outside-secret');
      fs.mkdirSync(realOutside, { recursive: true });
      const victimProj = path.join(tmp, 'victim');
      fs.mkdirSync(path.join(victimProj, 'src'), { recursive: true });
      fs.symlinkSync(
        realOutside,
        path.join(victimProj, 'src', 'ui'),
        process.platform === 'win32' ? 'junction' : 'dir',
      );
      await expect(addComponents(['badge'], victimProj)).rejects.toThrow(
        'Refusing to replace or traverse symbolic link',
      );
      expect(fs.readdirSync(realOutside)).toEqual([]);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it('rolls back all staged writes and created directories on mid-flight write interruption', async () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'blokd-ui-rollback-'));
    const project = path.join(tmp, 'app');
    try {
      await expect(
        addComponents(['label'], project, { _simulateWriteFailureAt: 2 }),
      ).rejects.toThrow('Simulated mid-flight write interruption');
      expect(fs.existsSync(project)).toBe(false);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it('upgrades clean lock-managed files while protecting locally edited files with diff and --backup', async () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'blokd-ui-update-'));
    const regDir = path.join(tmp, 'reg');
    const project = path.join(tmp, 'project');
    fs.mkdirSync(regDir, { recursive: true });

    const writeRegVersion = (badgeBody: string, cardBody: string) => {
      for (const [name, content] of [
        ['badge', badgeBody],
        ['card', cardBody],
      ] as const) {
        const sha256 = createHash('sha256').update(content).digest('hex');
        fs.writeFileSync(
          path.join(regDir, `${name}.json`),
          JSON.stringify({
            name,
            type: 'ui:component',
            title: name,
            description: name,
            dependencies: [],
            registryDependencies: [],
            files: [
              {
                path: `src/ui/component/${name}.tsx`,
                target: `src/ui/component/${name}.tsx`,
                sha256,
                content,
              },
            ],
          }),
        );
      }
    };

    try {
      writeRegVersion('export const v = 1;\n', 'export const card = 1;\n');
      await addComponents(['badge', 'card'], project, { registry: regDir });

      // User customizes card.tsx locally, leaves badge.tsx untouched
      const cardPath = path.join(project, 'src/ui/component/card.tsx');
      const badgePath = path.join(project, 'src/ui/component/badge.tsx');
      fs.writeFileSync(cardPath, 'export const card = "custom-local-edit";\n', 'utf-8');

      // Upstream ships v2 of both badge and card
      writeRegVersion('export const v = 2;\n', 'export const card = 2;\n');

      const diffBefore = await diffComponents([], project, { registry: regDir });
      expect(diffBefore.diffs.map((d) => d.file).sort()).toEqual([
        'src/ui/component/badge.tsx',
        'src/ui/component/card.tsx',
      ]);

      // Safe update upgrades clean `badge.tsx` to v2, refuses to overwrite `card.tsx`!
      const safeUpd = await updateComponents([], project, { registry: regDir });
      expect(safeUpd.updated).toEqual(['src/ui/component/badge.tsx']);
      expect(safeUpd.conflicts).toHaveLength(1);
      expect(safeUpd.conflicts[0].file).toBe('src/ui/component/card.tsx');
      expect(safeUpd.conflicts[0].reason).toBe('modified-locally');
      expect(fs.readFileSync(badgePath, 'utf-8')).toBe('export const v = 2;\n');
      expect(fs.readFileSync(cardPath, 'utf-8')).toBe('export const card = "custom-local-edit";\n');

      // Explicit force + backup writes card.tsx.bak and updates card.tsx
      const forced = await updateComponents(['card'], project, {
        registry: regDir,
        force: true,
        backup: true,
      });
      expect(forced.updated).toEqual(['src/ui/component/card.tsx']);
      expect(fs.readFileSync(`${cardPath}.bak`, 'utf-8')).toBe(
        'export const card = "custom-local-edit";\n',
      );
      expect(fs.readFileSync(cardPath, 'utf-8')).toBe('export const card = 2;\n');
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it('packs @fierst/blokd-ui into a tarball and executes CLI commands in a clean temp directory', async () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'blokd-ui-pack-'));
    try {
      const packOut = execSync(`npm pack --pack-destination "${tmp}"`, {
        cwd: process.cwd(),
        encoding: 'utf-8',
      }).trim();
      const tarballName = packOut.split(/\r?\n/).pop()!.trim();
      const tarballPath = path.join(tmp, tarballName);
      expect(fs.existsSync(tarballPath)).toBe(true);

      const consumer = path.join(tmp, 'Clean Consumer');
      fs.mkdirSync(consumer, { recursive: true });
      fs.writeFileSync(
        path.join(consumer, 'package.json'),
        JSON.stringify({ name: 'clean-consumer', private: true, type: 'module' }, null, 2),
      );
      execSync(`npm install --no-audit --no-fund "${tarballPath}"`, {
        cwd: consumer,
        stdio: 'pipe',
      });

      const cliBin = path.join(
        consumer,
        'node_modules',
        '@fierst',
        'blokd-ui',
        'bin',
        'blokd-ui.mjs',
      );
      const helpOut = execFileSync(process.execPath, [cliBin, '--help'], {
        cwd: consumer,
        encoding: 'utf-8',
      });
      expect(helpOut).toContain('blokd-ui update');
      expect(helpOut).toContain('blokd-ui diff');

      execFileSync(process.execPath, [cliBin, 'add', 'button', 'primitives'], {
        cwd: consumer,
        stdio: 'pipe',
      });
      expect(fs.existsSync(path.join(consumer, 'src/ui/component/button.tsx'))).toBe(true);
      expect(fs.existsSync(path.join(consumer, 'src/ui/primitive/index.ts'))).toBe(true);
      expect(fs.existsSync(path.join(consumer, 'blokd-ui.lock.json'))).toBe(true);

      // Verify compiled @fierst/blokd-ui/primitives subpath resolves from the installed tarball
      const primitivesEntry = path.join(
        consumer,
        'node_modules',
        '@fierst',
        'blokd-ui',
        'dist',
        'primitives',
        'index.js',
      );
      expect(fs.existsSync(primitivesEntry)).toBe(true);
      expect(await runCli(['diff'], consumer)).toBe(0);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  }, 30_000);
});
