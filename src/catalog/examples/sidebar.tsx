import { scope, signal } from '@fierst/blokd';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from '../../ui/component/sidebar';

const wrap = scope`
  :scope { display: grid; justify-items: center; }
  .frame {
    width: min(100%, 38rem);
    min-height: 15rem;
    border: 1px solid var(--blokd-border);
    border-radius: var(--blokd-radius-md);
    overflow: hidden;
  }
  .bar-head { font-weight: 600; font-size: 0.88rem; }
  .top { display: flex; align-items: center; gap: 0.6rem; }
  .page-title { font-weight: 600; font-size: 0.92rem; }
  .body { font-size: 0.85rem; color: var(--blokd-on-surface-subtle); }
`;

export function* Demo() {
  const active = signal('inbox');
  return () => (
    <div class={wrap}>
      <div class="frame">
        <SidebarProvider>
          <Sidebar>
            <SidebarHeader>
              <div class="bar-head">Acme Inc</div>
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Application</SidebarGroupLabel>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={active() === 'inbox'}
                      onClick={() => active.set('inbox')}
                    >
                      <span data-sidebar="label-text">Inbox</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={active() === 'calendar'}
                      onClick={() => active.set('calendar')}
                    >
                      <span data-sidebar="label-text">Calendar</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={active() === 'settings'}
                      onClick={() => active.set('settings')}
                    >
                      <span data-sidebar="label-text">Settings</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <SidebarInset>
            <div class="top">
              <SidebarTrigger />
              <div class="page-title">Current view: {active()}</div>
            </div>
            <div class="body">Toggle the sidebar via the trigger button or Ctrl/Cmd+B.</div>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </div>
  );
}
