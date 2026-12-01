import { scope } from '@fierst/blokd';
import { Button } from '../../ui/component/button';
import { Card } from '../../ui/component/card';
import { Input } from '../../ui/component/input';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .card { width: min(100%, 22rem); }
`;

export function Demo() {
  return (
    <div class={wrap}>
      <Card
        class="card"
        title="Create project"
        description="Deploy your new workspace in one step."
        footer={
          <>
            <Button variant="outline" size="sm">
              Cancel
            </Button>
            <Button size="sm">Deploy</Button>
          </>
        }
      >
        <Input label="Project name" placeholder="Name of your project" value="Construct Starter" />
      </Card>
    </div>
  );
}
