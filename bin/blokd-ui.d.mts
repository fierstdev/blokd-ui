export interface AddOptions {
  uiDir?: string;
  force?: boolean;
  dryRun?: boolean;
  backup?: boolean;
  registry?: string;
  /** @internal Test hook to verify atomic rollback on mid-flight write interruption */
  _simulateWriteFailureAt?: number;
}

export interface AddResult {
  resolved: string[];
  dependencies: string[];
  copied: string[];
  skipped: string[];
  planned: string[];
  lockfile: string;
}

export interface RegistryIndexItem {
  name: string;
  type: string;
  title: string;
  description: string;
  dependencies: string[];
  registryDependencies: string[];
  files: string[];
}

export interface RegistryItemInfo {
  name: string;
  type: string;
  title: string;
  description: string;
  dependencies: string[];
  allDependencies: string[];
  registryDependencies: string[];
  resolvedGraph: string[];
  files: { target: string; sha256: string }[];
}

export interface DiffEntry {
  file: string;
  item: string;
  diff: string;
}

export interface DiffResult {
  checked: string[];
  diffs: DiffEntry[];
  missing: string[];
}

export interface UpdateConflict {
  file: string;
  reason: 'modified-locally' | 'unmanaged-existing-file';
  diff: string;
}

export interface UpdateResult {
  updated: string[];
  planned: string[];
  unchanged: string[];
  conflicts: UpdateConflict[];
  dependencies: string[];
}

export function listRegistryItems(registrySource?: string): Promise<RegistryIndexItem[]>;
export function getRegistryItemInfo(
  name: string,
  registrySource?: string,
): Promise<RegistryItemInfo>;
export function addComponents(
  names: readonly string[],
  projectRoot?: string,
  options?: AddOptions,
): Promise<AddResult>;
export function diffComponents(
  names?: readonly string[],
  projectRoot?: string,
  options?: Pick<AddOptions, 'uiDir' | 'registry'>,
): Promise<DiffResult>;
export function updateComponents(
  names?: readonly string[],
  projectRoot?: string,
  options?: AddOptions,
): Promise<UpdateResult>;
export function runCli(argv?: readonly string[], cwd?: string): Promise<number>;
