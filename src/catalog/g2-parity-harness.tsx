import { claim, scope, signal } from '@fierst/blokd';
import { renderToString } from '@fierst/blokd/ssr';
import {
  Portal,
  dismissableLayer,
  focusScope,
  getActiveDismissableLayerCount,
  getActiveFloatingCount,
  getActiveFocusScopeCount,
  getScrollLockCount,
  lockBodyScroll,
} from '../ui/primitive';
import { AlertDialog } from '../ui/component/alert-dialog';
import { AspectRatio } from '../ui/component/aspect-ratio';
import { Button } from '../ui/component/button';
import { Calendar } from '../ui/component/calendar';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../ui/component/card';
import { Carousel } from '../ui/component/carousel';
import { BarChart, ChartContainer, ChartLegend, type ChartConfig } from '../ui/component/chart';
import { Checkbox } from '../ui/component/checkbox';
import { Collapsible } from '../ui/component/collapsible';
import { Combobox } from '../ui/component/combobox';
import { DataTable } from '../ui/component/data-table';
import { DatePicker } from '../ui/component/date-picker';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/component/dialog';
import { DirectionProvider, useDirection } from '../ui/component/direction';
import { Form, type StandardSchemaLike, useFormState } from '../ui/component/form';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from '../ui/component/input-group';
import { InputOTP } from '../ui/component/input-otp';
import { Input } from '../ui/component/input';
import { Menubar } from '../ui/component/menubar';
import { Pagination } from '../ui/component/pagination';
import { RadioGroup, RadioGroupItem } from '../ui/component/radio-group';
import { ResizableSplit } from '../ui/component/resizable';
import { Sheet } from '../ui/component/sheet';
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
} from '../ui/component/sidebar';
import { Slider } from '../ui/component/slider';
import { Toaster, showToast } from '../ui/component/sonner';
import { Spinner } from '../ui/component/spinner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/component/tabs';
import { ToggleGroup, ToggleGroupItem } from '../ui/component/toggle-group';
import { Tooltip, TooltipProvider } from '../ui/component/tooltip';
import { TypographyH2, TypographyP } from '../ui/component/typography';

const harnessScope = scope`
  :scope {
    max-width: 1080px;
    margin: 0 auto;
    padding: 1.5rem 1rem 4rem;
    display: grid;
    gap: 2rem;
    font-family: var(--blokd-font-sans);
  }
  .section {
    border: 1px solid var(--blokd-border);
    border-radius: var(--blokd-radius-lg);
    background: var(--blokd-surface);
    padding: 1.25rem;
    display: grid;
    gap: 1rem;
  }
  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    align-items: center;
  }
  .grid-two {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  }
  .sb-frame {
    border: 1px solid var(--blokd-border);
    border-radius: var(--blokd-radius-md);
    overflow: hidden;
    min-height: 14rem;
  }
  .slide-box {
    min-height: 6rem;
    display: grid;
    place-items: center;
    background: var(--blokd-surface-muted);
    border-radius: var(--blokd-radius-md);
    font-weight: 600;
  }
`;

const asyncEmailSchema: StandardSchemaLike<{ accountEmail: string }> = {
  '~standard': {
    async validate(input) {
      await Promise.resolve();
      const data = input as { accountEmail?: string };
      if (!data.accountEmail || !data.accountEmail.includes('@')) {
        return {
          issues: [{ path: ['accountEmail'], message: 'Schema validation: email must contain @' }],
        };
      }
      return { value: { accountEmail: data.accountEmail } };
    },
  },
};

function SchemaFormFields({ status }: { status: () => string }) {
  const { pending, errors } = useFormState();
  return (
    <>
      <Input
        name="accountEmail"
        label="Schema Account Email"
        error={errors().accountEmail}
        placeholder="dev@fierst.dev"
      />
      <div class="row">
        <Button type="submit" data-testid="schema-submit" disabled={pending()}>
          {pending() ? 'Checking...' : 'Validate & Submit'}
        </Button>
        <span data-testid="schema-status">{status()}</span>
      </div>
    </>
  );
}

function ClaimableToggleWidget() {
  const active = signal(false);
  return () => (
    <button
      type="button"
      data-testid="claimed-first-click-btn"
      aria-pressed={active()}
      onClick={() => active.set(!active())}
    >
      Claimed count: {active() ? 'on' : 'off'}
    </button>
  );
}

function* NestedPortalCleanupZone(
  { onClose, onCounts }: { onClose: () => void; onCounts: () => void },
  ctx: any,
) {
  let panelRef: HTMLDivElement | null = null;
  let cleanups: (() => void)[] = [];

  ctx.onCleanup(() => {
    while (cleanups.length) cleanups.pop()?.();
    onCounts();
  });

  return () => (
    <Portal>
      <div
        ref={(el: HTMLDivElement | null) => {
          panelRef = el;
          if (el && cleanups.length === 0) {
            cleanups = [
              lockBodyScroll(el.ownerDocument),
              focusScope(() => panelRef, { restoreFocus: true }),
              dismissableLayer(() => panelRef, { onDismiss: onClose }),
            ];
            onCounts();
          }
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Route Overlay"
        data-testid="nav-portal-overlay"
        style={{
          position: 'fixed',
          bottom: '1rem',
          right: '1rem',
          padding: '0.75rem 1rem',
          background: 'var(--blokd-surface)',
          border: '1px solid var(--blokd-border)',
          borderRadius: 'var(--blokd-radius-md)',
          zIndex: '70',
        }}
      >
        <button type="button" onClick={onClose}>
          Close Overlay
        </button>
      </div>
    </Portal>
  );
}

function DirectionProbe() {
  const dir = useDirection();
  return (
    <div dir={dir} data-testid="dir-probe">
      Direction: {dir}
    </div>
  );
}

const CHART_CONFIG: ChartConfig = {
  visits: { label: 'Visits', colorToken: '--chart-1' },
};

const TABLE_ROWS = [
  { id: 'r1', name: 'Charlie', role: 'Admin', score: 30 },
  { id: 'r2', name: 'Alice', role: 'Editor', score: 90 },
  { id: 'r3', name: 'Bob', role: 'Viewer', score: 60 },
];

export function* G2ParityHarness() {
  const nativeOutput = signal('unsubmitted');
  const schemaStatus = signal('idle');
  const alertOpen = signal(false);
  const sheetOpen = signal(false);
  const activeTab = signal('one');
  const toggleSingle = signal('center');
  const toggleMulti = signal<string[]>(['bold']);
  const calValue = signal('2028-02-28');
  const datePickerValue = signal('2028-02-29');
  const menubarAction = signal('none');
  const currentPage = signal(2);
  const selectedRows = signal<(string | number)[]>([]);
  const toastActionLog = signal('waiting');
  const routeView = signal<'active' | 'away'>('active');
  const overlayMounted = signal(false);
  const leakReadout = signal('0:0:0:0');
  let claimInitialized = false;

  const sampleLeaks = () => {
    if (typeof document === 'undefined') return '0:0:0:0';
    return [
      getActiveFocusScopeCount(document),
      getActiveDismissableLayerCount(document),
      getScrollLockCount(document),
      getActiveFloatingCount(),
    ].join(':');
  };

  return () => (
    <main class={harnessScope} data-testid="g2-parity-harness">
      <header>
        <h1>Gate G2 Parity Harness</h1>
        <TypographyP>Behavioral parity fixtures across all 60 in-scope components.</TypographyP>
      </header>

      <section class="section" aria-labelledby="h-foundation">
        <TypographyH2 id="h-foundation">Foundation & Compound Card</TypographyH2>
        <div class="row">
          <Button asChild>
            {(slotProps) => (
              <a {...slotProps} href="#aschild-target" data-testid="button-aschild-link">
                AsChild Link Button
              </a>
            )}
          </Button>
          <Spinner decorative />
        </div>
        <div id="aschild-target">AsChild Anchor Target</div>
        <Card>
          <CardHeader>
            <CardTitle>Compound Card</CardTitle>
            <CardDescription>Composed header, action, content, and footer</CardDescription>
            <CardAction>
              <Button variant="outline" size="sm">
                Action
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <AspectRatio ratio={16 / 9}>
              <div class="slide-box">16:9 Box</div>
            </AspectRatio>
          </CardContent>
          <CardFooter>Card Footer</CardFooter>
        </Card>
      </section>

      <section class="section" aria-labelledby="h-forms">
        <TypographyH2 id="h-forms">Forms, InputGroup & Standard Schema</TypographyH2>
        <form
          data-testid="g2-native-form"
          onSubmit={(e: SubmitEvent) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget as HTMLFormElement);
            const dump = {
              terms: fd.get('terms') ?? 'off',
              tier: fd.get('tier'),
              volume: fd.get('volume'),
              pin: fd.get('pin'),
              framework: fd.get('framework'),
              launch: fd.get('launch'),
              domain: fd.get('domain'),
            };
            nativeOutput.set(JSON.stringify(dump));
          }}
          onReset={() => {
            nativeOutput.set('reset');
          }}
        >
          <div class="grid-two">
            <Checkbox name="terms" label="Accept Terms" required />
            <RadioGroup name="tier" defaultValue="pro" ariaLabel="Plan Tier" required>
              <RadioGroupItem value="free" label="Free" />
              <RadioGroupItem value="pro" label="Pro" />
              <RadioGroupItem value="team" label="Team" />
            </RadioGroup>
            <Slider name="volume" label="Volume" defaultValue={40} min={0} max={100} />
            <InputOTP name="pin" label="Security PIN" maxLength={4} defaultValue="1234" required />
            <Combobox
              name="framework"
              label="Combobox Framework"
              defaultValue="Blokd"
              options={['Blokd', 'Construct', 'Playwright']}
              clearable
            />
            <DatePicker
              name="launch"
              label="Launch Date"
              value={datePickerValue()}
              onValueChange={(v) => datePickerValue.set(v)}
              clearable
            />
            <InputGroup>
              <InputGroupAddon align="inline-start" data-testid="ig-addon">
                <InputGroupText>https://</InputGroupText>
              </InputGroupAddon>
              <InputGroupInput
                id="ig-domain"
                name="domain"
                aria-label="Custom Domain"
                defaultValue="app.fierst.dev"
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton>Verify</InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </div>
          <div class="row" style={{ marginTop: '0.75rem' }}>
            <Button type="submit" data-testid="native-form-submit">
              Submit Native Form
            </Button>
            <Button type="reset" variant="outline" data-testid="native-form-reset">
              Reset Native Form
            </Button>
            <output data-testid="native-form-output">{nativeOutput()}</output>
          </div>
        </form>

        <Form
          data-testid="g2-schema-form"
          schema={asyncEmailSchema}
          onValidSubmit={(v: { accountEmail: string }) =>
            schemaStatus.set(`valid:${v.accountEmail}`)
          }
        >
          <SchemaFormFields status={schemaStatus} />
        </Form>
      </section>

      <section class="section" aria-labelledby="h-choices">
        <TypographyH2 id="h-choices">ToggleGroup, Tabs, Collapsible & Direction</TypographyH2>
        <div class="row">
          <ToggleGroup
            type="single"
            value={toggleSingle()}
            onValueChange={(v) => toggleSingle.set(typeof v === 'string' ? v : '')}
            ariaLabel="Single Toggle"
          >
            <ToggleGroupItem value="left">Left</ToggleGroupItem>
            <ToggleGroupItem value="center">Center</ToggleGroupItem>
            <ToggleGroupItem value="right">Right</ToggleGroupItem>
          </ToggleGroup>
          <span data-testid="toggle-single-val">{toggleSingle()}</span>

          <ToggleGroup
            type="multiple"
            value={toggleMulti()}
            onValueChange={(v) => toggleMulti.set(Array.isArray(v) ? v : [v])}
            ariaLabel="Multi Toggle"
          >
            <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
            <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
          </ToggleGroup>
          <span data-testid="toggle-multi-val">{toggleMulti().join(',')}</span>
        </div>

        <Tabs
          value={activeTab()}
          onValueChange={(v) => activeTab.set(v)}
          activationMode="manual"
          orientation="horizontal"
        >
          <TabsList label="Manual Tabs">
            <TabsTrigger value="one">Tab One</TabsTrigger>
            <TabsTrigger value="disabled-tab" disabled>
              Disabled Tab
            </TabsTrigger>
            <TabsTrigger value="three">Tab Three</TabsTrigger>
          </TabsList>
          <TabsContent value="one">Panel One Content</TabsContent>
          <TabsContent value="three">Panel Three Content</TabsContent>
        </Tabs>

        <div class="row">
          <Collapsible title="Force Mounted Details" forceMount>
            <div data-testid="force-mounted-inner">Hidden DOM Preserved</div>
          </Collapsible>
          <Collapsible title="Disabled Collapsible" disabled>
            <div>Never opens</div>
          </Collapsible>
        </div>

        <DirectionProvider dir="rtl">
          <DirectionProbe />
        </DirectionProvider>
      </section>

      <section class="section" aria-labelledby="h-overlays">
        <TypographyH2 id="h-overlays">Overlays, Menubar, TooltipProvider & Pagination</TypographyH2>
        <div class="row">
          <Dialog>
            <DialogTrigger data-testid="compound-dlg-trigger">Open Compound Dialog</DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Compound Dialog Title</DialogTitle>
                <DialogDescription>Press Escape or Close to return focus.</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose asChild>
                  {(slotProps) => (
                    <Button {...slotProps} variant="outline" data-testid="compound-dlg-close">
                      Done
                    </Button>
                  )}
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Button
            variant="destructive"
            data-testid="open-alert-dlg"
            onClick={() => alertOpen.set(true)}
          >
            Delete Item
          </Button>
          <AlertDialog
            open={alertOpen}
            title="Confirm permanent action"
            description="Backdrop click will NOT close this alert dialog."
            confirmLabel="Confirm Delete"
            onConfirm={() => alertOpen.set(false)}
          />

          <Button
            variant="outline"
            data-testid="open-top-sheet"
            onClick={() => sheetOpen.set(true)}
          >
            Top Sheet
          </Button>
          <Sheet open={sheetOpen} side="top" title="Top Drawer Announcement">
            <p>Top-mounted sheet content</p>
          </Sheet>
        </div>

        <TooltipProvider delayDuration={180} skipDelayDuration={500}>
          <div class="row">
            <Tooltip content="First warm tooltip">
              <Button variant="outline" data-testid="tip-one">
                Tip One
              </Button>
            </Tooltip>
            <Tooltip content="Second warm tooltip">
              <Button variant="outline" data-testid="tip-two">
                Tip Two
              </Button>
            </Tooltip>
          </div>
        </TooltipProvider>

        <div class="row">
          <Menubar
            label="RTL Menubar"
            dir="rtl"
            menus={[
              {
                id: 'first',
                label: 'First',
                items: [{ id: 'a1', label: 'Alpha', onSelect: () => menubarAction.set('Alpha') }],
              },
              {
                id: 'second',
                label: 'Second',
                items: [{ id: 'b1', label: 'Beta', onSelect: () => menubarAction.set('Beta') }],
              },
            ]}
          />
          <span data-testid="menubar-action">{menubarAction()}</span>
        </div>

        <Pagination
          totalPages={4}
          page={currentPage()}
          onChange={(p) => currentPage.set(p)}
          getHref={(p) => `#page-${p}`}
        />
      </section>

      <section class="section" aria-labelledby="h-complex">
        <TypographyH2 id="h-complex">
          Calendar, DataTable, Resizable, Carousel, Sidebar, Toast & Chart
        </TypographyH2>
        <div class="grid-two">
          <div>
            <Calendar
              embedded
              weekStartsOn={1}
              value={calValue()}
              onChange={(iso) => calValue.set(iso)}
            />
            <div data-testid="calendar-val">{calValue()}</div>
          </div>

          <DataTable
            rowKey={(r) => r.id}
            selectable
            selectedKeys={selectedRows()}
            onSelectionChange={(keys) => selectedRows.set(keys)}
            hideableColumns
            pageSize={2}
            columns={[
              { key: 'name', header: 'Name', sortable: true },
              { key: 'role', header: 'Role', sortable: true },
              { key: 'score', header: 'Score', sortable: true },
            ]}
            rows={TABLE_ROWS}
          />
        </div>

        <ResizableSplit
          storageKey="g2-split-demo"
          defaultSplit={40}
          height="7rem"
          first={<div class="slide-box">Left Pane</div>}
          second={<div class="slide-box">Right Pane</div>}
        />

        <Carousel
          label="G2 Carousel"
          slides={[
            { id: 'c1', content: <div class="slide-box">Slide 1</div> },
            { id: 'c2', content: <div class="slide-box">Slide 2</div> },
            { id: 'c3', content: <div class="slide-box">Slide 3</div> },
          ]}
        />

        <div class="sb-frame">
          <SidebarProvider storageKey="g2-sidebar-demo">
            <Sidebar>
              <SidebarHeader>Acme</SidebarHeader>
              <SidebarContent>
                <SidebarGroup>
                  <SidebarGroupLabel>Workspace</SidebarGroupLabel>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton isActive>Overview</SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroup>
              </SidebarContent>
            </Sidebar>
            <SidebarInset>
              <div class="row">
                <SidebarTrigger />
                <span data-testid="sidebar-inset-label">Sidebar Content</span>
              </div>
            </SidebarInset>
          </SidebarProvider>
        </div>

        <div class="row">
          <Button
            variant="outline"
            data-testid="fire-sonner-btn"
            onClick={() =>
              showToast('Deployment ready', {
                description: 'Click Undo within 5s',
                duration: 4000,
                action: { label: 'Undo', onClick: () => toastActionLog.set('undone') },
              })
            }
          >
            Fire Toast
          </Button>
          <span data-testid="toast-action-log">{toastActionLog()}</span>
          <Toaster />
        </div>

        <div class="grid-two">
          <ChartContainer config={CHART_CONFIG} title="Empty chart test" summaryData={[]}>
            <BarChart data={[]} />
          </ChartContainer>
          <ChartContainer
            config={CHART_CONFIG}
            title="Monthly desktop chart"
            summaryData={[{ label: 'Jan', value: 120 }]}
          >
            <BarChart data={[{ label: 'Jan', value: 120 }]} />
            <ChartLegend config={CHART_CONFIG} />
          </ChartContainer>
        </div>

        <div class="row">
          <div
            data-testid="ssr-claim-host"
            ref={(el: HTMLDivElement | null) => {
              if (el && !claimInitialized) {
                claimInitialized = true;
                el.innerHTML = renderToString(<ClaimableToggleWidget />, {
                  revive: true,
                  _inIsland: true,
                });
                claim(ClaimableToggleWidget, {}, el);
              }
            }}
          />
          <Button
            variant="outline"
            data-testid="mount-nav-overlay"
            onClick={() => {
              routeView.set('active');
              overlayMounted.set(true);
              queueMicrotask(() => leakReadout.set(sampleLeaks()));
            }}
          >
            Open Portal Overlay
          </Button>
          <Button
            variant="outline"
            data-testid="navigate-away-btn"
            onClick={() => {
              routeView.set('away');
              overlayMounted.set(false);
            }}
          >
            Navigate Away
          </Button>
          <span data-testid="primitive-leak-counts">{leakReadout()}</span>
          {routeView() === 'active' && overlayMounted() ? (
            <NestedPortalCleanupZone
              onClose={() => overlayMounted.set(false)}
              onCounts={() => queueMicrotask(() => leakReadout.set(sampleLeaks()))}
            />
          ) : null}
        </div>
      </section>
    </main>
  );
}
