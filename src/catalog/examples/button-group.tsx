import { scope, type Ctx } from '@fierst/blokd';
import {
  Archive,
  ArrowLeft,
  CalendarPlus,
  Clock,
  Ellipsis,
  ListFilter,
  MailCheck,
  Tag,
  Trash2,
} from '@lucide/icons';
import { Button } from '../../ui/component/button';
import { ButtonGroup } from '../../ui/component/button-group';
import { Icon } from '../../ui/component/icon';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from '../../ui/component/dropdown-menu';

const row = scope`
  :scope { display:flex; justify-content:center; }
  [data-slot="button-group"] { flex-wrap:wrap; justify-content:center; }
  @media(max-width:639px){ .back { display:none; } }
`;
export function* Demo(_props: {}, ctx: Ctx) {
  let label = 'personal';
  for (;;)
    yield (
      <div class={row}>
        <ButtonGroup aria-label="Mail actions">
          <ButtonGroup class="back" aria-label="Navigation">
            <Button size="icon-sm" variant="outline" aria-label="Go back">
              <Icon icon={ArrowLeft} size={16} />
            </Button>
          </ButtonGroup>
          <ButtonGroup aria-label="Message actions">
            <Button size="sm" variant="outline">
              Archive
            </Button>
            <Button size="sm" variant="outline">
              Report
            </Button>
          </ButtonGroup>
          <ButtonGroup aria-label="Additional actions">
            <Button size="sm" variant="outline">
              Snooze
            </Button>
            <DropdownMenu id="mail-actions">
              <DropdownMenuTrigger size="icon-sm" aria-label="More options">
                <Icon icon={Ellipsis} size={16} />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <Icon icon={MailCheck} size={16} />
                    Mark as Read
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Icon icon={Archive} size={16} />
                    Archive
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    <Icon icon={Clock} size={16} />
                    Snooze
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Icon icon={CalendarPlus} size={16} />
                    Add to Calendar
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Icon icon={ListFilter} size={16} />
                    Add to List
                  </DropdownMenuItem>
                  <DropdownMenuSub id="mail-label">
                    <DropdownMenuSubTrigger>
                      <Icon icon={Tag} size={16} />
                      Label As...
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent>
                      <DropdownMenuRadioGroup
                        value={label}
                        onValueChange={(value) => {
                          label = value;
                          ctx.refresh();
                        }}
                      >
                        <DropdownMenuRadioItem value="personal">Personal</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="work">Work</DropdownMenuRadioItem>
                        <DropdownMenuRadioItem value="other">Other</DropdownMenuRadioItem>
                      </DropdownMenuRadioGroup>
                    </DropdownMenuSubContent>
                  </DropdownMenuSub>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem variant="destructive">
                    <Icon icon={Trash2} size={16} />
                    Trash
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </ButtonGroup>
        </ButtonGroup>
      </div>
    );
}
