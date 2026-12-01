#!/usr/bin/env node
// Blokd UI CLI — Hardened Zero-Dependency Code-Owned Component Registry Installer (UI-005)
// Commands:
//   blokd-ui init [--dir src/ui] [--dry-run] [--force] [--backup] [--registry <source>]
//   blokd-ui list [--registry <source>]
//   blokd-ui info <item> [--registry <source>]
//   blokd-ui add <item...> [--dir src/ui] [--dry-run] [--force] [--backup] [--registry <source>]
//   blokd-ui diff [item...] [--dir src/ui] [--registry <source>]
//   blokd-ui update [item...] [--dir src/ui] [--dry-run] [--force] [--backup] [--registry <source>]

import fs from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const BIN_DIR = path.dirname(fileURLToPath(import.meta.url));
const LOCAL_REGISTRY_DIR = path.resolve(BIN_DIR, '../public/r');
const LOCKFILE_NAME = 'blokd-ui.lock.json';
const MAX_REMOTE_MANIFEST_BYTES = 2 * 1024 * 1024;

const ALLOWED_ITEM_TYPES = new Set(['ui:style', 'ui:component', 'ui:primitive']);
const ALLOWED_NPM_DEPENDENCIES = new Set(['@lucide/icons', 'shiki', '@fierst/blokd']);
const SAFE_ITEM_NAME_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SAFE_TARGET_PATH_RE =
  /^src\/ui\/(?:(?:component|primitive)\/)?[a-z0-9][a-z0-9.-]*\.(?:tsx?|css)$/;

function sha256Hex(content) {
  return createHash('sha256').update(content.replace(/\r\n/g, '\n')).digest('hex');
}

function sanitizeUrlForLog(rawUrl) {
  try {
    const u = new URL(rawUrl);
    u.username = '';
    u.password = '';
    u.search = '';
    u.hash = '';
    return u.toString().replace(/\/+$/, '');
  } catch {
    return '<invalid-registry-url>';
  }
}

function validateRemoteOrigin(registrySource) {
  let parsed;
  try {
    parsed = new URL(registrySource);
  } catch {
    throw new Error('Invalid remote registry URL');
  }
  const isLocalLoopback =
    parsed.protocol === 'http:' &&
    (parsed.hostname === '127.0.0.1' || parsed.hostname === 'localhost');
  if (parsed.protocol !== 'https:' && !isLocalLoopback) {
    throw new Error(
      `Insecure remote registry protocol "${parsed.protocol}". Remote registries must use https://.`,
    );
  }
  return parsed;
}

function normalizeUiDir(rawUiDir) {
  const uiDir = (rawUiDir ?? 'src/ui').trim().replace(/\\/g, '/').replace(/\/+$/, '');
  if (!uiDir || uiDir.includes('\0')) {
    throw new Error('Invalid target UI directory');
  }
  if (path.isAbsolute(rawUiDir ?? '') || /^[A-Za-z]:/.test(uiDir) || uiDir.startsWith('/')) {
    throw new Error('Target UI directory must be project-relative, not an absolute path: ' + uiDir);
  }
  const segments = uiDir.split('/');
  if (segments.some((seg) => !seg || seg === '.' || seg === '..')) {
    throw new Error('Path traversal is not permitted in target UI directory: ' + uiDir);
  }
  return uiDir;
}

function assertSafeDestination(projectRoot, relTarget) {
  const absRoot = path.resolve(projectRoot);
  const absDest = path.resolve(absRoot, relTarget);
  const relFromRoot = path.relative(absRoot, absDest);
  if (
    !relFromRoot ||
    relFromRoot.startsWith('..') ||
    path.isAbsolute(relFromRoot) ||
    relFromRoot.split(path.sep).includes('..')
  ) {
    throw new Error('Destination escapes project root: ' + relTarget);
  }

  // Check every existing path segment beneath projectRoot via lstatSync to block ancestor/leaf symlink or junction escape
  const parts = relFromRoot.split(path.sep);
  let cur = absRoot;
  for (const part of parts) {
    cur = path.join(cur, part);
    const stat = fs.lstatSync(cur, { throwIfNoEntry: false });
    if (stat?.isSymbolicLink()) {
      throw new Error('Refusing to replace or traverse symbolic link: ' + relTarget);
    }
  }
  return absDest;
}

async function fetchJsonManifest(name, registrySource) {
  if (name !== 'index' && !SAFE_ITEM_NAME_RE.test(name)) {
    throw new Error('Invalid registry item name: ' + String(name));
  }

  if (registrySource && /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(registrySource)) {
    const parsedBase = validateRemoteOrigin(registrySource);
    const cleanBase = parsedBase.toString().replace(/\/+$/, '');
    const targetUrl = `${cleanBase}/${name}.json`;
    const res = await fetch(targetUrl, { redirect: 'error' });
    if (!res.ok) {
      throw new Error(
        `Registry item "${name}" not found at ${sanitizeUrlForLog(cleanBase)} (HTTP ${res.status})`,
      );
    }
    const text = await res.text();
    if (Buffer.byteLength(text, 'utf8') > MAX_REMOTE_MANIFEST_BYTES) {
      throw new Error(`Remote manifest "${name}" exceeds maximum allowed size`);
    }
    return JSON.parse(text);
  }

  const dir = registrySource ? path.resolve(registrySource) : LOCAL_REGISTRY_DIR;
  const filePath = path.join(dir, `${name}.json`);
  if (!fs.existsSync(filePath)) {
    throw new Error(
      `Unknown Blokd UI component "${name}". Run "blokd-ui list" to see available components.`,
    );
  }
  const raw = fs.readFileSync(filePath, 'utf-8');
  if (Buffer.byteLength(raw, 'utf8') > MAX_REMOTE_MANIFEST_BYTES) {
    throw new Error(`Manifest "${name}" exceeds maximum allowed size`);
  }
  return JSON.parse(raw);
}

function assertNotBrandRegistry(payload) {
  if (
    payload &&
    typeof payload === 'object' &&
    (payload.name === '@fierst/brand-registry' ||
      (typeof payload.$schema === 'string' && payload.$schema.includes('brand-registry')))
  ) {
    throw new Error(
      'Incompatible catalog: @fierst/brand-registry is an internal brand catalog and cannot be installed via blokd-ui.',
    );
  }
}

function parseNpmPackageName(specifier) {
  if (typeof specifier !== 'string' || !specifier.trim()) return null;
  if (specifier.startsWith('@')) {
    const rest = specifier.slice(1);
    const atIdx = rest.indexOf('@');
    return '@' + (atIdx === -1 ? rest : rest.slice(0, atIdx));
  }
  const atIdx = specifier.indexOf('@');
  return atIdx === -1 ? specifier : specifier.slice(0, atIdx);
}

function validateItemManifest(name, item) {
  assertNotBrandRegistry(item);
  if (!item || typeof item !== 'object' || item.name !== name || !Array.isArray(item.files)) {
    throw new Error('Invalid manifest: ' + name);
  }
  if (item.type !== undefined && !ALLOWED_ITEM_TYPES.has(item.type)) {
    throw new Error(`Unsupported registry item type "${item.type}" in ${name}`);
  }
  for (const dep of item.registryDependencies ?? []) {
    if (typeof dep !== 'string' || !SAFE_ITEM_NAME_RE.test(dep)) {
      throw new Error(`Invalid registryDependency "${String(dep)}" in ${name}`);
    }
  }
  for (const pkg of item.dependencies ?? []) {
    const pkgName = parseNpmPackageName(pkg);
    if (!pkgName || !ALLOWED_NPM_DEPENDENCIES.has(pkgName)) {
      throw new Error(`Unapproved npm dependency "${String(pkg)}" declared in ${name}`);
    }
  }
  for (const file of item.files) {
    if (
      !file ||
      typeof file.target !== 'string' ||
      !SAFE_TARGET_PATH_RE.test(file.target) ||
      typeof file.content !== 'string'
    ) {
      throw new Error('Invalid registry file in ' + name);
    }
    const normalized = file.content.replace(/\r\n/g, '\n');
    if (file.sha256 !== undefined && sha256Hex(normalized) !== file.sha256) {
      throw new Error('Registry checksum mismatch: ' + file.target);
    }
  }
}

async function resolveTopologicalGraph(names, registrySource) {
  if (!Array.isArray(names) || names.length === 0) {
    throw new Error('At least one registry item name is required');
  }
  const resolved = new Map();
  const visiting = new Set();
  const npmDeps = new Set();

  const visit = async (name) => {
    if (resolved.has(name)) return;
    if (visiting.has(name)) {
      throw new Error('Cyclic registry dependency: ' + name);
    }
    visiting.add(name);
    const item = await fetchJsonManifest(name, registrySource);
    validateItemManifest(name, item);
    for (const dep of item.registryDependencies ?? []) {
      await visit(dep);
    }
    for (const pkg of item.dependencies ?? []) {
      npmDeps.add(pkg);
    }
    visiting.delete(name);
    resolved.set(name, item);
  };

  for (const name of names) {
    await visit(name);
  }

  return {
    resolved,
    dependencies: [...npmDeps].sort((a, b) => a.localeCompare(b)),
  };
}

function readLockfile(projectRoot) {
  const lockPath = path.resolve(projectRoot, LOCKFILE_NAME);
  const stat = fs.lstatSync(lockPath, { throwIfNoEntry: false });
  if (!stat) {
    return { lockfileVersion: 1, uiDir: 'src/ui', items: {}, files: {} };
  }
  if (stat.isSymbolicLink()) {
    throw new Error('Refusing to read symbolic link lockfile: ' + LOCKFILE_NAME);
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(lockPath, 'utf-8'));
    return {
      lockfileVersion: 1,
      uiDir: typeof parsed.uiDir === 'string' ? parsed.uiDir : 'src/ui',
      items: parsed.items && typeof parsed.items === 'object' ? { ...parsed.items } : {},
      files: parsed.files && typeof parsed.files === 'object' ? { ...parsed.files } : {},
    };
  } catch {
    throw new Error('Corrupted lockfile: ' + LOCKFILE_NAME);
  }
}

function serializeLockfile(lock) {
  const sortedItems = Object.fromEntries(
    Object.entries(lock.items).sort(([a], [b]) => a.localeCompare(b)),
  );
  const sortedFiles = Object.fromEntries(
    Object.entries(lock.files).sort(([a], [b]) => a.localeCompare(b)),
  );
  return (
    JSON.stringify(
      {
        lockfileVersion: 1,
        uiDir: lock.uiDir,
        items: sortedItems,
        files: sortedFiles,
      },
      null,
      2,
    ) + '\n'
  );
}

function computeUnifiedLineDiff(relPath, localContent, upstreamContent) {
  const localLines = localContent.replace(/\r\n/g, '\n').split('\n');
  const upstreamLines = upstreamContent.replace(/\r\n/g, '\n').split('\n');
  if (localLines.join('\n') === upstreamLines.join('\n')) return null;

  const out = [`--- a/${relPath} (local)`, `+++ b/${relPath} (registry)`];
  const maxLen = Math.max(localLines.length, upstreamLines.length);
  let diffCount = 0;
  for (let i = 0; i < maxLen; i++) {
    const l = localLines[i];
    const r = upstreamLines[i];
    if (l === r) continue;
    diffCount += 1;
    if (diffCount <= 40) {
      out.push(`@@ line ${i + 1} @@`);
      if (l !== undefined) out.push(`-${l}`);
      if (r !== undefined) out.push(`+${r}`);
    }
  }
  if (diffCount > 40) {
    out.push(`... (${diffCount - 40} additional differing lines omitted)`);
  }
  return out.join('\n');
}

function commitStagedWritesAtomically(projectRoot, writePlan, nextLockContent, simulateFailIndex) {
  const createdDirs = [];
  const createdFiles = [];
  const backups = new Map();
  const stagedTemps = [];
  let tmpSeq = 0;

  const ensureDirRecorded = (dirPath) => {
    const absRoot = path.resolve(projectRoot);
    const rel = path.relative(absRoot, dirPath);
    const parts = rel && !rel.startsWith('..') ? rel.split(path.sep).filter(Boolean) : [];
    let cur = fs.existsSync(absRoot) ? absRoot : null;
    if (!cur) {
      fs.mkdirSync(absRoot, { recursive: true });
      createdDirs.push(absRoot);
      cur = absRoot;
    }
    for (const part of parts) {
      cur = path.join(cur, part);
      if (!fs.existsSync(cur)) {
        fs.mkdirSync(cur);
        createdDirs.push(cur);
      }
    }
  };

  try {
    // Stage all writes into temporary sibling files first
    for (let i = 0; i < writePlan.length; i++) {
      const entry = writePlan[i];
      ensureDirRecorded(path.dirname(entry.absDest));
      if (fs.existsSync(entry.absDest)) {
        backups.set(entry.absDest, fs.readFileSync(entry.absDest));
        if (entry.writeBackupFile) {
          const bakPath = `${entry.absDest}.bak`;
          fs.writeFileSync(bakPath, backups.get(entry.absDest));
          createdFiles.push(bakPath);
        }
      }
      const tmpPath = `${entry.absDest}.blokd-tmp-${process.pid}-${++tmpSeq}`;
      fs.writeFileSync(tmpPath, entry.content, 'utf-8');
      stagedTemps.push({ tmpPath, absDest: entry.absDest, existed: backups.has(entry.absDest) });
    }

    // Rename staged files into place with optional failure injection for rollback tests
    for (let i = 0; i < stagedTemps.length; i++) {
      if (simulateFailIndex !== undefined && i === simulateFailIndex) {
        throw new Error('Simulated mid-flight write interruption');
      }
      const { tmpPath, absDest, existed } = stagedTemps[i];
      fs.renameSync(tmpPath, absDest);
      if (!existed) {
        createdFiles.push(absDest);
      }
    }

    if (nextLockContent !== null) {
      ensureDirRecorded(path.resolve(projectRoot));
      const lockPath = path.resolve(projectRoot, LOCKFILE_NAME);
      if (fs.existsSync(lockPath) && !backups.has(lockPath)) {
        backups.set(lockPath, fs.readFileSync(lockPath));
      } else if (!fs.existsSync(lockPath)) {
        createdFiles.push(lockPath);
      }
      const lockTmp = `${lockPath}.blokd-tmp-${process.pid}-${++tmpSeq}`;
      fs.writeFileSync(lockTmp, nextLockContent, 'utf-8');
      stagedTemps.push({ tmpPath: lockTmp, absDest: lockPath, existed: backups.has(lockPath) });
      fs.renameSync(lockTmp, lockPath);
    }
  } catch (err) {
    // Clean up any leftover staged temp files
    for (const st of stagedTemps) {
      try {
        if (fs.existsSync(st.tmpPath)) fs.rmSync(st.tmpPath, { force: true });
      } catch {}
    }
    // Restore overwritten files from in-memory backups
    for (const [dest, prevBytes] of backups.entries()) {
      try {
        fs.writeFileSync(dest, prevBytes);
      } catch {}
    }
    // Remove newly created files
    for (const f of createdFiles.reverse()) {
      try {
        if (fs.existsSync(f)) fs.rmSync(f, { force: true });
      } catch {}
    }
    // Remove newly created empty directories in reverse order
    for (const d of createdDirs.reverse()) {
      try {
        if (fs.existsSync(d) && fs.readdirSync(d).length === 0) {
          fs.rmdirSync(d);
        }
      } catch {}
    }
    throw err;
  }
}

export async function listRegistryItems(registrySource) {
  const idx = await fetchJsonManifest('index', registrySource);
  assertNotBrandRegistry(idx);
  return idx.items ?? [];
}

export async function getRegistryItemInfo(name, registrySource) {
  const { resolved, dependencies } = await resolveTopologicalGraph([name], registrySource);
  const item = resolved.get(name);
  return {
    name: item.name,
    type: item.type ?? 'ui:component',
    title: item.title ?? item.name,
    description: item.description ?? '',
    dependencies: item.dependencies ?? [],
    allDependencies: dependencies,
    registryDependencies: item.registryDependencies ?? [],
    resolvedGraph: [...resolved.keys()],
    files: item.files.map((f) => ({
      target: f.target,
      sha256: f.sha256 ?? sha256Hex(f.content),
    })),
  };
}

/**
 * Preflights the full dependency graph, verifies checksums/allowlists/symlinks, and copies
 * owned `.ts` / `.tsx` / `.css` source files atomically into the project while recording `blokd-ui.lock.json`.
 */
export async function addComponents(names, projectRoot = process.cwd(), options = {}) {
  const targetUiDir = normalizeUiDir(options.uiDir);
  const force = Boolean(options.force);
  const dryRun = Boolean(options.dryRun);
  const backup = Boolean(options.backup);
  const registrySource = options.registry;

  const { resolved, dependencies } = await resolveTopologicalGraph(names, registrySource);
  const lock = readLockfile(projectRoot);
  lock.uiDir = targetUiDir;

  const copied = [];
  const skipped = [];
  const planned = [];
  const writePlan = [];
  const seenTargets = new Set();

  for (const item of resolved.values()) {
    const itemFileTargets = [];
    for (const f of item.files ?? []) {
      const relTarget = f.target.replace(/^src\/ui\//, `${targetUiDir}/`);
      itemFileTargets.push(relTarget);
      if (seenTargets.has(relTarget)) continue;
      seenTargets.add(relTarget);

      const absDest = assertSafeDestination(projectRoot, relTarget);
      const normalizedContent = f.content.replace(/\r\n/g, '\n');
      const upstreamHash = f.sha256 ?? sha256Hex(normalizedContent);

      if (fs.existsSync(absDest) && !force) {
        skipped.push(relTarget);
        continue;
      }

      planned.push(relTarget);
      writePlan.push({
        relTarget,
        absDest,
        content: normalizedContent,
        writeBackupFile: backup && fs.existsSync(absDest),
      });
      lock.files[relTarget] = {
        item: item.name,
        upstreamSha256: upstreamHash,
        installedSha256: upstreamHash,
      };
    }

    lock.items[item.name] = {
      type: item.type ?? 'ui:component',
      registryDependencies: item.registryDependencies ?? [],
      dependencies: item.dependencies ?? [],
      files: itemFileTargets,
    };
  }

  if (!dryRun && writePlan.length > 0) {
    commitStagedWritesAtomically(
      projectRoot,
      writePlan,
      serializeLockfile(lock),
      options._simulateWriteFailureAt,
    );
    copied.push(...planned);
  }

  return {
    resolved: [...resolved.keys()],
    dependencies,
    copied,
    skipped,
    planned,
    lockfile: LOCKFILE_NAME,
  };
}

/**
 * Compares installed files in `projectRoot` against the registry manifests and returns unified diffs.
 */
export async function diffComponents(names = [], projectRoot = process.cwd(), options = {}) {
  const lock = readLockfile(projectRoot);
  const targetUiDir = normalizeUiDir(options.uiDir ?? lock.uiDir);
  const registrySource = options.registry;
  const targetNames = names.length > 0 ? names : Object.keys(lock.items);

  if (targetNames.length === 0) {
    return { checked: [], diffs: [], missing: [] };
  }

  const { resolved } = await resolveTopologicalGraph(targetNames, registrySource);
  const checked = [];
  const diffs = [];
  const missing = [];
  const seen = new Set();

  for (const item of resolved.values()) {
    for (const f of item.files ?? []) {
      const relTarget = f.target.replace(/^src\/ui\//, `${targetUiDir}/`);
      if (seen.has(relTarget)) continue;
      seen.add(relTarget);
      const absDest = assertSafeDestination(projectRoot, relTarget);
      checked.push(relTarget);
      if (!fs.existsSync(absDest)) {
        missing.push(relTarget);
        continue;
      }
      const localContent = fs.readFileSync(absDest, 'utf-8');
      const patch = computeUnifiedLineDiff(relTarget, localContent, f.content);
      if (patch) {
        diffs.push({ file: relTarget, item: item.name, diff: patch });
      }
    }
  }

  return { checked, diffs, missing };
}

/**
 * Safely updates lockfile-tracked components when local files match their recorded install hash,
 * refusing to overwrite locally edited or unmanaged files unless `force: true`.
 */
export async function updateComponents(names = [], projectRoot = process.cwd(), options = {}) {
  const lock = readLockfile(projectRoot);
  const targetUiDir = normalizeUiDir(options.uiDir ?? lock.uiDir);
  const force = Boolean(options.force);
  const dryRun = Boolean(options.dryRun);
  const backup = Boolean(options.backup);
  const registrySource = options.registry;

  const targetNames = names.length > 0 ? names : Object.keys(lock.items);
  if (targetNames.length === 0) {
    return { updated: [], unchanged: [], conflicts: [], dependencies: [] };
  }

  const { resolved, dependencies } = await resolveTopologicalGraph(targetNames, registrySource);
  lock.uiDir = targetUiDir;

  const updated = [];
  const unchanged = [];
  const conflicts = [];
  const writePlan = [];
  const seen = new Set();

  for (const item of resolved.values()) {
    const itemTargets = [];
    for (const f of item.files ?? []) {
      const relTarget = f.target.replace(/^src\/ui\//, `${targetUiDir}/`);
      itemTargets.push(relTarget);
      if (seen.has(relTarget)) continue;
      seen.add(relTarget);

      const absDest = assertSafeDestination(projectRoot, relTarget);
      const normalizedUpstream = f.content.replace(/\r\n/g, '\n');
      const upstreamHash = f.sha256 ?? sha256Hex(normalizedUpstream);

      if (!fs.existsSync(absDest)) {
        writePlan.push({ relTarget, absDest, content: normalizedUpstream, writeBackupFile: false });
        updated.push(relTarget);
        lock.files[relTarget] = {
          item: item.name,
          upstreamSha256: upstreamHash,
          installedSha256: upstreamHash,
        };
        continue;
      }

      const localContent = fs.readFileSync(absDest, 'utf-8').replace(/\r\n/g, '\n');
      const localHash = sha256Hex(localContent);
      if (localHash === upstreamHash) {
        unchanged.push(relTarget);
        lock.files[relTarget] = {
          item: item.name,
          upstreamSha256: upstreamHash,
          installedSha256: upstreamHash,
        };
        continue;
      }

      const lockEntry = lock.files[relTarget];
      const isCleanManaged = Boolean(lockEntry && lockEntry.installedSha256 === localHash);

      if (!isCleanManaged && !force) {
        conflicts.push({
          file: relTarget,
          reason: lockEntry ? 'modified-locally' : 'unmanaged-existing-file',
          diff: computeUnifiedLineDiff(relTarget, localContent, normalizedUpstream) ?? '',
        });
        continue;
      }

      writePlan.push({
        relTarget,
        absDest,
        content: normalizedUpstream,
        writeBackupFile: backup,
      });
      updated.push(relTarget);
      lock.files[relTarget] = {
        item: item.name,
        upstreamSha256: upstreamHash,
        installedSha256: upstreamHash,
      };
    }

    lock.items[item.name] = {
      type: item.type ?? 'ui:component',
      registryDependencies: item.registryDependencies ?? [],
      dependencies: item.dependencies ?? [],
      files: itemTargets,
    };
  }

  if (!dryRun && writePlan.length > 0) {
    commitStagedWritesAtomically(
      projectRoot,
      writePlan,
      serializeLockfile(lock),
      options._simulateWriteFailureAt,
    );
  }

  return {
    updated: dryRun ? [] : updated,
    planned: updated,
    unchanged,
    conflicts,
    dependencies,
  };
}

const HELP_TEXT = `Blokd UI — Code-Owned Component & Primitive Registry by Fierst LLC

Usage:
  blokd-ui init [--dir src/ui] [--dry-run] [--force]
  blokd-ui list [--registry <path-or-https-url>]
  blokd-ui info <item> [--registry <path-or-https-url>]
  blokd-ui add <item...> [--dir src/ui] [--dry-run] [--force] [--backup] [--registry <path-or-https-url>]
  blokd-ui diff [item...] [--dir src/ui] [--registry <path-or-https-url>]
  blokd-ui update [item...] [--dir src/ui] [--dry-run] [--force] [--backup] [--registry <path-or-https-url>]

Flags:
  --dir <path>         Project-relative target UI folder (default: src/ui)
  --dry-run            Validate graph and preview file writes without modifying disk
  --force              Overwrite modified or unmanaged local files
  --backup             Write a .bak copy before overwriting an existing file with --force
  --registry <source>  Local directory or https:// registry endpoint
  -h, --help           Show this help message
`;

export async function runCli(argv = process.argv.slice(2), cwd = process.cwd()) {
  if (argv.length === 0 || argv.includes('--help') || argv.includes('-h') || argv[0] === 'help') {
    console.log(HELP_TEXT);
    return 0;
  }

  const cmd = argv[0];
  const force = argv.includes('--force');
  const dryRun = argv.includes('--dry-run');
  const backup = argv.includes('--backup');

  const dirFlagIdx = argv.indexOf('--dir');
  const uiDir = dirFlagIdx !== -1 ? argv[dirFlagIdx + 1] : undefined;
  const regFlagIdx = argv.indexOf('--registry');
  const registry = regFlagIdx !== -1 ? argv[regFlagIdx + 1] : undefined;

  const skipIdx = new Set([0]);
  if (dirFlagIdx !== -1) {
    skipIdx.add(dirFlagIdx);
    skipIdx.add(dirFlagIdx + 1);
  }
  if (regFlagIdx !== -1) {
    skipIdx.add(regFlagIdx);
    skipIdx.add(regFlagIdx + 1);
  }
  const positional = argv.filter((a, i) => !skipIdx.has(i) && !a.startsWith('-'));

  if (cmd === 'list') {
    const items = await listRegistryItems(registry);
    console.log('\nBlokd UI Registry Items:\n');
    for (const it of items) {
      const deps = it.registryDependencies?.length
        ? ` (deps: ${it.registryDependencies.join(', ')})`
        : '';
      console.log(`  ${it.name.padEnd(26)} ${it.description}${deps}`);
    }
    console.log('');
    return 0;
  }

  if (cmd === 'info') {
    if (positional.length !== 1) {
      throw new Error('Usage: blokd-ui info <item> [--registry <source>]');
    }
    const info = await getRegistryItemInfo(positional[0], registry);
    console.log(`${info.name} (${info.type}) — ${info.title}`);
    console.log(`  ${info.description}`);
    console.log(`  Registry graph: ${info.resolvedGraph.join(' -> ')}`);
    console.log(
      `  npm dependencies: ${info.allDependencies.length ? info.allDependencies.join(', ') : 'none'}`,
    );
    for (const f of info.files) {
      console.log(`  file: ${f.target} (sha256: ${f.sha256.slice(0, 12)}…)`);
    }
    return 0;
  }

  if (cmd === 'init' || cmd === 'add') {
    const targets = cmd === 'init' ? ['theme', 'icon'] : positional;
    if (targets.length === 0) {
      throw new Error('Usage: blokd-ui add <component...> [--dir src/ui] [--dry-run] [--force]');
    }
    const res = await addComponents(targets, cwd, {
      uiDir: uiDir ?? 'src/ui',
      force,
      dryRun,
      backup,
      registry,
    });
    console.log(`\nResolved items: ${res.resolved.join(', ')}\n`);
    if (dryRun) {
      for (const f of res.planned) console.log(`  [dry-run] would write ${f}`);
    } else {
      for (const f of res.copied) console.log(`  + ${f}`);
    }
    for (const f of res.skipped) console.log(`  ~ skipped ${f} (use --force to overwrite)`);
    if (res.dependencies.length > 0) {
      console.log(
        `\nEnsure npm dependencies are installed:\n  vp add ${res.dependencies.join(' ')}`,
      );
    }
    console.log('');
    return 0;
  }

  if (cmd === 'diff') {
    const res = await diffComponents(positional, cwd, { uiDir, registry });
    if (res.diffs.length === 0 && res.missing.length === 0) {
      console.log('All checked Blokd UI files match the upstream registry.');
      return 0;
    }
    for (const m of res.missing) {
      console.log(`Missing locally: ${m}`);
    }
    for (const d of res.diffs) {
      console.log(d.diff + '\n');
    }
    return res.diffs.length > 0 ? 1 : 0;
  }

  if (cmd === 'update') {
    const res = await updateComponents(positional, cwd, {
      uiDir,
      force,
      dryRun,
      backup,
      registry,
    });
    if (dryRun) {
      for (const f of res.planned) console.log(`  [dry-run] would update ${f}`);
    } else {
      for (const f of res.updated) console.log(`  ^ updated ${f}`);
    }
    for (const f of res.unchanged) console.log(`  = up-to-date ${f}`);
    for (const c of res.conflicts) {
      console.log(`  ! conflict ${c.file} (${c.reason}) — pass --force [--backup] to overwrite`);
      if (c.diff) console.log(c.diff);
    }
    return res.conflicts.length > 0 ? 1 : 0;
  }

  throw new Error(`Unknown command "${cmd}". Run "blokd-ui --help" for usage.`);
}

const selfPath = (() => {
  const raw = fileURLToPath(import.meta.url);
  try {
    return fs.realpathSync(raw);
  } catch {
    return path.resolve(raw);
  }
})();

const isMain = [process.argv[1], process.argv[2]].filter(Boolean).some((candidate) => {
  const resolvedCandidate = path.resolve(candidate);
  try {
    return fs.realpathSync(resolvedCandidate) === selfPath;
  } catch {
    return resolvedCandidate === selfPath;
  }
});

if (isMain) {
  try {
    const code = await runCli(process.argv.slice(2), process.cwd());
    if (code !== 0) process.exitCode = code;
  } catch (err) {
    console.error(`[@fierst/blokd-ui] ${err instanceof Error ? err.message : String(err)}`);
    process.exit(1);
  }
}
