import { scope, signal } from '@fierst/blokd';
import { Button } from '../../ui/component/button';
import { CommandPalette } from '../../ui/component/command';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .row { display: grid; gap: 0.65rem; justify-items: center; }
  .note { font-size: 0.85rem; color: var(--blokd-on-surface-subtle); }
`;

export function* Demo() {
  const open = signal(false);
  const picked = signal('No command run yet');
  return () => (
    <div class={wrap}>
      <div class="row">
        <Button variant="outline" onClick={() => open.set(true)}>
          Open Command Palette
        </Button>
        <CommandPalette
          open={open()}
          shortcut={false}
          onOpenChange={(v) => open.set(v)}
          onSelect={(item) => picked.set(`Selected: ${item.label}`)}
          items={[
            { id: 'calendar', label: 'Calendar', group: 'Suggestions', hint: 'Open schedule' },
            { id: 'search', label: 'Search Emoji', group: 'Suggestions', keywords: ['icons'] },
            { id: 'settings', label: 'Workspace Settings', group: 'Settings', shortcut: '⌘,' },
            { id: 'billing', label: 'Billing', group: 'Settings', shortcut: '⌘B' },
          ]}
        />
        <div class="note">{picked()}</div>
      </div>
    </div>
  );
}
