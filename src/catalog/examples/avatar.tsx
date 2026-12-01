import { scope } from '@fierst/blokd';
import { Avatar, AvatarGroup } from '../../ui/component/avatar';

const row = scope`
  :scope { display: flex; align-items: center; justify-content: center; gap: 1.25rem; flex-wrap: wrap; }
`;

export function Demo() {
  return (
    <div class={row}>
      <Avatar name="Ada Lovelace" status="online" />
      <AvatarGroup
        max={3}
        items={[
          { name: 'Grace Hopper', status: 'online' },
          { name: 'Alan Turing', status: 'away' },
          { name: 'Margaret Hamilton' },
          { name: 'Barbara Liskov' },
        ]}
      />
    </div>
  );
}
