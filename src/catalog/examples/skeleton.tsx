import { scope } from '@fierst/blokd';
import { Skeleton } from '../../ui/component/skeleton';

const profile = scope`
  :scope { display:flex; align-items:center; justify-content:center; gap:1rem; }
  .avatar { width:3rem; height:3rem; flex:none; border-radius:50%; }
  .lines { display:grid; gap:.5rem; width:250px; min-width:0; }
  .line { height:1rem; }
  .short { width:80%; }
`;
export function Demo() {
  return (
    <div class={profile} role="status" aria-label="Loading profile">
      <Skeleton class="avatar" />
      <div class="lines">
        <Skeleton class="line" />
        <Skeleton class="line short" />
      </div>
    </div>
  );
}
