import { scope, signal } from '@fierst/blokd';
import { Menubar } from '../../ui/component/menubar';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .stack { display: grid; gap: 0.75rem; justify-items: center; }
  .note { font-size: 0.85rem; color: var(--blokd-on-surface-subtle); }
`;

export function* Demo() {
  const status = signal('Use mouse or Arrow keys across menus');
  return () => (
    <div class={wrap}>
      <div class="stack">
        <Menubar
          label="Application menubar"
          menus={[
            {
              id: 'file',
              label: 'File',
              items: [
                {
                  id: 'new-tab',
                  label: 'New Tab',
                  shortcut: '⌘T',
                  onSelect: () => status.set('New Tab'),
                },
                {
                  id: 'new-window',
                  label: 'New Window',
                  shortcut: '⌘N',
                  onSelect: () => status.set('New Window'),
                },
                {
                  id: 'print',
                  label: 'Print...',
                  shortcut: '⌘P',
                  separatorBefore: true,
                  onSelect: () => status.set('Print'),
                },
              ],
            },
            {
              id: 'edit',
              label: 'Edit',
              items: [
                { id: 'undo', label: 'Undo', shortcut: '⌘Z', onSelect: () => status.set('Undo') },
                { id: 'redo', label: 'Redo', shortcut: '⇧⌘Z', onSelect: () => status.set('Redo') },
              ],
            },
            {
              id: 'view',
              label: 'View',
              items: [
                {
                  id: 'sidebar',
                  label: 'Toggle Sidebar',
                  shortcut: '⌘B',
                  onSelect: () => status.set('Toggle Sidebar'),
                },
                { id: 'fullscreen', label: 'Fullscreen', onSelect: () => status.set('Fullscreen') },
              ],
            },
          ]}
        />
        <div class="note">{status()}</div>
      </div>
    </div>
  );
}
