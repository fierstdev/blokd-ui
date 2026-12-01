import { scope } from '@fierst/blokd';
import { NavigationMenu } from '../../ui/component/navigation-menu';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
`;

export function Demo() {
  return (
    <div class={wrap}>
      <NavigationMenu
        sections={[
          {
            id: 'getting-started',
            label: 'Getting started',
            links: [
              {
                title: 'Introduction',
                description: 'Generator-first accessible components owned in your repo.',
                href: '#intro',
              },
              {
                title: 'Installation',
                description: 'Add individual modules via the CLI registry installer.',
                href: '#install',
              },
            ],
          },
          {
            id: 'primitives',
            label: 'Primitives',
            links: [
              {
                title: 'Focus Scope',
                description: 'Trap and restore keyboard focus across dialogs and sheets.',
                href: '#focus-scope',
              },
              {
                title: 'Roving Focus',
                description: 'WAI-ARIA arrow-key navigation with RTL support.',
                href: '#roving-focus',
              },
            ],
          },
        ]}
      />
    </div>
  );
}
