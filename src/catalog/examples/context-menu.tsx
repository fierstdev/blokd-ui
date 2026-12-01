import { scope, signal } from '@fierst/blokd';
import { ContextMenu } from '../../ui/component/context-menu';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .box { width: min(100%, 24rem); display: grid; gap: 0.75rem; }
  .zone {
    border: 1px dashed var(--blokd-border-strong);
    border-radius: var(--blokd-radius-md);
    background: var(--blokd-surface-low);
    color: var(--blokd-on-surface-subtle);
    min-height: 7.5rem;
    display: grid;
    place-items: center;
    font-size: 0.88rem;
  }
  .note { font-size: 0.82rem; color: var(--blokd-on-surface-subtle); text-align: center; }
`;

export function* Demo() {
  const last = signal('Right-click inside the box');
  return () => (
    <div class={wrap}>
      <div class="box">
        <ContextMenu
          items={[
            { id: 'back', label: 'Back', shortcut: '⌘[', onSelect: () => last.set('Action: Back') },
            {
              id: 'reload',
              label: 'Reload',
              shortcut: '⌘R',
              onSelect: () => last.set('Action: Reload'),
            },
            {
              id: 'save',
              label: 'Save Page As...',
              shortcut: '⌘S',
              separatorBefore: true,
              onSelect: () => last.set('Action: Save Page As'),
            },
          ]}
        >
          <div class="zone">Right-click here</div>
        </ContextMenu>
        <div class="note">{last()}</div>
      </div>
    </div>
  );
}
