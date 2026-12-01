import { scope } from '@fierst/blokd';
import { Card } from '../../ui/component/card';
import { Input } from '../../ui/component/input';
import { Tabs } from '../../ui/component/tabs';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .tabs { width: min(100%, 24rem); }
`;

export function Demo() {
  return (
    <div class={wrap}>
      <Tabs
        class="tabs"
        items={[
          {
            id: 'account',
            label: 'Account',
            content: () => (
              <Card title="Account" description="Update your account details.">
                <Input label="Name" value="Pedro Duarte" />
              </Card>
            ),
          },
          {
            id: 'security',
            label: 'Password',
            content: () => (
              <Card title="Password" description="Rotate your active credentials.">
                <Input label="Current password" type="password" value="••••••••" />
              </Card>
            ),
          },
        ]}
      />
    </div>
  );
}
