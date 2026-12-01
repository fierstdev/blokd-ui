import { DropdownMenu } from '../src/ui/component/dropdown-menu';
import { ButtonGroup } from '../src/ui/component/button-group';
import { CodeBlock, CodeBlockContent } from '../src/ui/component/code-block';
import { HighlightedCode, loadHighlighter } from '../src/ui/component/code-highlighter';
import { SiteMenu } from '../src/ui/component/site-menu.tsx';
import { ExampleBlock } from '../src/ui/component/example-block';
import { ExampleViewer } from '../src/ui/component/example-viewer.tsx';
import { ArticlePreview } from '../src/ui/component/article-preview.tsx';
import { describe, expect, it } from 'vite-plus/test';
import { renderToString } from '@fierst/blokd/ssr';
import { Check } from '@lucide/icons';
import { initTheme } from '../src/ui/theme.ts';
import registry from '../registry.json';
import { Accordion } from '../src/ui/component/accordion.tsx';
import { AlertDialog } from '../src/ui/component/alert-dialog.tsx';
import { Alert } from '../src/ui/component/alert.tsx';
import { AppShell } from '../src/ui/component/app-shell.tsx';
import { ApprovalCard } from '../src/ui/component/approval-card.tsx';
import { AspectRatio } from '../src/ui/component/aspect-ratio.tsx';
import { Avatar } from '../src/ui/component/avatar.tsx';
import { BackToTop } from '../src/ui/component/back-to-top.tsx';
import { Badge } from '../src/ui/component/badge.tsx';
import { ConsentBanner } from '../src/ui/component/banner-cookie.tsx';
import { BarChart } from '../src/ui/component/bar-chart.tsx';
import { Breadcrumb } from '../src/ui/component/breadcrumb.tsx';
import { Button } from '../src/ui/component/button.tsx';
import { CalendarHeatmap } from '../src/ui/component/calendar-heatmap.tsx';
import { Calendar } from '../src/ui/component/calendar.tsx';
import { Card } from '../src/ui/component/card.tsx';
import { Carousel } from '../src/ui/component/carousel.tsx';
import { ChatMessage } from '../src/ui/component/chat-message.tsx';
import { Checkbox } from '../src/ui/component/checkbox.tsx';
import { CitationBadge } from '../src/ui/component/citation-badge.tsx';
import { Collapsible } from '../src/ui/component/collapsible.tsx';
import { ColorPicker } from '../src/ui/component/color-picker.tsx';
import { Combobox } from '../src/ui/component/combobox.tsx';
import { FilterBar } from '../src/ui/component/command-bar.tsx';
import { CommandPalette } from '../src/ui/component/command.tsx';
import { Container } from '../src/ui/component/container.tsx';
import { ContextMenu } from '../src/ui/component/context-menu.tsx';
import { CopyButton } from '../src/ui/component/copy-button.tsx';
import { CurrencyInput } from '../src/ui/component/currency-input.tsx';
import { DataTable } from '../src/ui/component/data-table.tsx';
import { DateRangePicker } from '../src/ui/component/date-range-picker.tsx';
import { DescriptionList } from '../src/ui/component/description-list.tsx';
import { Dialog } from '../src/ui/component/dialog.tsx';
import { DiffViewer } from '../src/ui/component/diff-viewer.tsx';
import { DonutChart } from '../src/ui/component/donut-chart.tsx';
import { Drawer } from '../src/ui/component/drawer.tsx';
import { EmptyState } from '../src/ui/component/empty-state.tsx';
import { FileUpload } from '../src/ui/component/file-upload.tsx';
import { Footer } from '../src/ui/component/footer.tsx';
import { Form } from '../src/ui/component/form.tsx';
import { Grid } from '../src/ui/component/grid.tsx';
import { HoverCard } from '../src/ui/component/hover-card.tsx';
import { Icon } from '../src/ui/component/icon.tsx';
import { InlineEdit } from '../src/ui/component/inline-edit.tsx';
import { InputOTP } from '../src/ui/component/input-otp.tsx';
import { Input } from '../src/ui/component/input.tsx';
import { JsonViewer } from '../src/ui/component/json-viewer.tsx';
import { KanbanBoard } from '../src/ui/component/kanban.tsx';
import { Kbd } from '../src/ui/component/kbd.tsx';
import { Label } from '../src/ui/component/label.tsx';
import { LineChart } from '../src/ui/component/line-chart.tsx';
import { MentionInput } from '../src/ui/component/mention-input.tsx';
import { Menubar } from '../src/ui/component/menubar.tsx';
import { Meter } from '../src/ui/component/meter.tsx';
import { MetricList } from '../src/ui/component/metric-list.tsx';
import { MultiSelect } from '../src/ui/component/multi-select.tsx';
import { Navbar } from '../src/ui/component/navbar.tsx';
import { NavigationMenu } from '../src/ui/component/navigation-menu.tsx';
import { NumberInput } from '../src/ui/component/number-input.tsx';
import { PageHeader } from '../src/ui/component/page-header.tsx';
import { Pagination } from '../src/ui/component/pagination.tsx';
import { PasswordInput } from '../src/ui/component/password-input.tsx';
import { PhoneInput } from '../src/ui/component/phone-input.tsx';
import { Popover } from '../src/ui/component/popover.tsx';
import { Progress } from '../src/ui/component/progress.tsx';
import { PromptInput } from '../src/ui/component/prompt-input.tsx';
import { Prose } from '../src/ui/component/prose.tsx';
import { RangeSlider } from '../src/ui/component/range-slider.tsx';
import { Rating } from '../src/ui/component/rating.tsx';
import { ReasoningBlock } from '../src/ui/component/reasoning-block.tsx';
import { ResizableSplit } from '../src/ui/component/resizable.tsx';
import { ScrollArea } from '../src/ui/component/scroll-area.tsx';
import { SearchInput } from '../src/ui/component/search-input.tsx';
import { SectionHeader } from '../src/ui/component/section-header.tsx';
import { SegmentedControl } from '../src/ui/component/segmented-control.tsx';
import { Select } from '../src/ui/component/select.tsx';
import { Separator } from '../src/ui/component/separator.tsx';
import { Sheet } from '../src/ui/component/sheet.tsx';
import { SidebarNav } from '../src/ui/component/sidebar-nav.tsx';
import { Slider } from '../src/ui/component/slider.tsx';
import { Sparkline } from '../src/ui/component/sparkline.tsx';
import { Spinner } from '../src/ui/component/spinner.tsx';
import { StatCard } from '../src/ui/component/stat-card.tsx';
import { StatusDot } from '../src/ui/component/status-dot.tsx';
import { Stepper } from '../src/ui/component/stepper.tsx';
import { StickyActionBar } from '../src/ui/component/sticky-bar.tsx';
import { StreamingText } from '../src/ui/component/streaming-text.tsx';
import { SuggestionChips } from '../src/ui/component/suggestion-chips.tsx';
import { Switch } from '../src/ui/component/switch.tsx';
import { Table } from '../src/ui/component/table.tsx';
import { Tabs } from '../src/ui/component/tabs.tsx';
import { TagInput } from '../src/ui/component/tag-input.tsx';
import { TimePicker } from '../src/ui/component/time-picker.tsx';
import { Timeline } from '../src/ui/component/timeline.tsx';
import { Toaster } from '../src/ui/component/toast.tsx';
import { Skeleton } from '../src/ui/component/skeleton.tsx';
import { NativeSelect } from '../src/ui/component/native-select.tsx';
import { Textarea } from '../src/ui/component/textarea.tsx';
import { Empty } from '../src/ui/component/empty.tsx';
import { FieldSet } from '../src/ui/component/field.tsx';
import { Item } from '../src/ui/component/item.tsx';
import { TogglePrimitive } from '../src/ui/primitive/toggle.tsx';
import { Toggle } from '../src/ui/component/toggle.tsx';
import { TokenUsageBar } from '../src/ui/component/token-usage.tsx';
import { ToolCallCard } from '../src/ui/component/tool-call-card.tsx';
import { Tooltip } from '../src/ui/component/tooltip.tsx';
import { TourCard } from '../src/ui/component/tour.tsx';
import { TreeView } from '../src/ui/component/tree-view.tsx';
import { VisuallyHidden } from '../src/ui/component/visually-hidden.tsx';
import { WorkflowGraph } from '../src/ui/component/workflow-graph.tsx';
import { TypographyH1 } from '../src/ui/component/typography.tsx';
import { RadioGroup, RadioGroupItem } from '../src/ui/component/radio-group.tsx';
import { ToggleGroup, ToggleGroupItem } from '../src/ui/component/toggle-group.tsx';
import { InputGroup, InputGroupInput } from '../src/ui/component/input-group.tsx';
import { DatePicker } from '../src/ui/component/date-picker.tsx';
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarInset,
} from '../src/ui/component/sidebar.tsx';
import { Toaster as SonnerToaster } from '../src/ui/component/sonner.tsx';
import { ChartContainer } from '../src/ui/component/chart.tsx';
import { DirectionProvider as DirectionWrapper } from '../src/ui/component/direction.tsx';

import { LabelPrimitive } from '../src/ui/primitive/label';
import { SeparatorPrimitive } from '../src/ui/primitive/separator';
import {
  DirectionProvider,
  HiddenFormInput,
  IdScopeProvider,
  Portal,
  Presence,
  Slot,
  VisuallyHidden as PrimitiveVisuallyHidden,
  computeFloatingPosition,
  createControllableState,
  dismissableLayer,
  focusScope,
  lockBodyScroll,
  rovingFocus,
} from '../src/ui/primitive';

const fixtures = {
  'slot-primitive': () => (
    <Slot data-slot="trigger">{(slotProps) => <button {...slotProps}>Open</button>}</Slot>
  ),
  'context-primitive': () => (
    <IdScopeProvider prefix="ssr-scope">
      <span>Scoped</span>
    </IdScopeProvider>
  ),
  'controllable-primitive': () => {
    const state = createControllableState({ prop: () => undefined, defaultProp: 'ready' });
    return <span>{state()}</span>;
  },
  'presence-primitive': () => (
    <Presence present>{({ phase }) => <div data-phase={phase}>Present</div>}</Presence>
  ),
  'portal-primitive': () => (
    <Portal>
      <div>Portaled</div>
    </Portal>
  ),
  'dismissable-layer-primitive': () => {
    const dispose = dismissableLayer(() => null, { onDismiss: () => {} });
    dispose();
    return <div>Layer</div>;
  },
  'focus-scope-primitive': () => {
    const dispose = focusScope(() => null);
    dispose();
    return <div>Scope</div>;
  },
  'scroll-lock-primitive': () => {
    const dispose = lockBodyScroll();
    dispose();
    return <div>Lock</div>;
  },
  'roving-focus-primitive': () => {
    const dispose = rovingFocus(() => null);
    dispose();
    return <div>Roving</div>;
  },
  'floating-primitive': () => {
    const coords = computeFloatingPosition(
      {
        top: 40,
        left: 40,
        right: 120,
        bottom: 72,
        width: 80,
        height: 32,
        x: 40,
        y: 40,
        toJSON: () => ({}),
      },
      { width: 160, height: 120 },
      { left: 0, top: 0, width: 1024, height: 768 },
    );
    return <div data-side={coords.side}>Floating</div>;
  },
  'form-control-primitive': () => <HiddenFormInput name="consent" checked value="yes" />,
  'a11y-primitive': () => (
    <DirectionProvider dir="rtl">
      <PrimitiveVisuallyHidden>Screen reader label</PrimitiveVisuallyHidden>
    </DirectionProvider>
  ),
  primitives: () => (
    <IdScopeProvider prefix="all">
      <LabelPrimitive>All primitives</LabelPrimitive>
    </IdScopeProvider>
  ),
  'label-primitive': () => <LabelPrimitive>Title</LabelPrimitive>,
  'separator-primitive': () => <SeparatorPrimitive />,
  'article-preview': () => (
    <ArticlePreview title="Publishing revisions" href="/notes/revisions/" author="Editorial team" />
  ),
  'example-block': () => <ExampleBlock title="Preview">Example</ExampleBlock>,
  'example-viewer': () => (
    <ExampleViewer
      title="Draft title"
      files={[{ filename: 'example.tsx', code: '<input aria-label="Draft title" />' }]}
    >
      <input aria-label="Draft title" />
    </ExampleViewer>
  ),
  'site-menu': () => <SiteMenu id="site-links" links={[{ label: 'Notes', href: '/notes/' }]} />,
  accordion: () => (
    <Accordion items={[{ id: 'hours', title: 'Hours', content: 'Weekdays, 9–5' }]} />
  ),
  'alert-dialog': () => <AlertDialog title="Delete?" description="Confirm" onConfirm={() => {}} />,
  alert: () => <Alert />,
  'app-shell': () => <AppShell sidebar="Navigation" />,
  'approval-card': () => <ApprovalCard title="Approve?" onApprove={() => {}} onReject={() => {}} />,
  'aspect-ratio': () => <AspectRatio />,
  avatar: () => <Avatar name="Ada" />,
  'back-to-top': () => <BackToTop />,
  'dropdown-menu': () => <DropdownMenu id="account" />,
  'button-group': () => <ButtonGroup label="Zoom" />,
  badge: () => <Badge />,
  'banner-cookie': () => <ConsentBanner />,
  'bar-chart': () => (
    <BarChart
      data={[
        { label: 'May', value: 24 },
        { label: 'June', value: 31 },
      ]}
    />
  ),
  breadcrumb: () => <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Settings' }]} />,
  button: () => <Button variant="primary">Continue</Button>,
  'calendar-heatmap': () => <CalendarHeatmap values={[{ date: '2026-11-01', count: 4 }]} />,
  calendar: () => <Calendar />,
  card: () => <Card />,
  carousel: () => (
    <Carousel
      slides={[
        { id: 'intro', content: 'Welcome' },
        { id: 'next', content: 'Get started' },
      ]}
    />
  ),
  'chat-message': () => <ChatMessage />,
  checkbox: () => <Checkbox />,
  'citation-badge': () => <CitationBadge index={1} />,
  collapsible: () => <Collapsible />,
  'color-picker': () => <ColorPicker />,
  combobox: () => <Combobox options={['Oslo', 'Lima']} />,
  'command-bar': () => <FilterBar />,
  command: () => (
    <CommandPalette items={[{ id: 'home', label: 'Home', onSelect: () => location.assign('/') }]} />
  ),
  container: () => <Container />,
  'context-menu': () => (
    <ContextMenu items={[{ id: 'print', label: 'Print', onSelect: () => window.print() }]} />
  ),
  'code-block': () => (
    <CodeBlock>
      <CodeBlockContent lineNumbers>{'a\n\nb'}</CodeBlockContent>
    </CodeBlock>
  ),
  'code-highlighter': () => <HighlightedCode language="text" code="Hello" />,
  'copy-button': () => <CopyButton text="Copy" />,
  'currency-input': () => <CurrencyInput />,
  'data-table': () => (
    <DataTable
      columns={[{ key: 'name', header: 'Name' }]}
      rows={[{ id: 1, name: 'Ada' }]}
      rowKey={(row) => row.id}
    />
  ),
  'date-range-picker': () => <DateRangePicker />,
  'description-list': () => <DescriptionList items={[{ term: 'Owner', detail: 'Ada' }]} />,
  dialog: () => <Dialog />,
  'diff-viewer': () => (
    <DiffViewer
      lines={[
        { kind: 'del', text: 'draft' },
        { kind: 'add', text: 'ready' },
      ]}
    />
  ),
  'donut-chart': () => (
    <DonutChart
      data={[
        { label: 'May', value: 24 },
        { label: 'June', value: 31 },
      ]}
    />
  ),
  drawer: () => <Drawer />,
  'empty-state': () => <EmptyState title="Empty" />,
  'file-upload': () => <FileUpload />,
  footer: () => <Footer brand="Example" columns={[]} />,
  form: () => <Form />,
  grid: () => <Grid />,
  'hover-card': () => <HoverCard trigger="Details" />,
  icon: () => <Icon icon={Check} />,
  'inline-edit': () => <InlineEdit />,
  'input-otp': () => <InputOTP />,
  input: () => <Input label="Email address" type="email" />,
  'json-viewer': () => <JsonViewer data={null} />,
  kanban: () => (
    <KanbanBoard
      columns={[{ id: 'todo', title: 'To do' }]}
      cards={[{ id: 'a', columnId: 'todo', title: 'Review' }]}
    />
  ),
  kbd: () => <Kbd />,
  label: () => <Label />,
  'line-chart': () => (
    <LineChart
      data={[
        { label: 'May', value: 24 },
        { label: 'June', value: 31 },
      ]}
    />
  ),
  'mention-input': () => <MentionInput candidates={[{ handle: 'ada', name: 'Ada' }]} />,
  menubar: () => (
    <Menubar
      menus={[
        {
          id: 'file',
          label: 'File',
          items: [{ id: 'print', label: 'Print', onSelect: () => window.print() }],
        },
      ]}
    />
  ),
  meter: () => <Meter label="Quota" value={1} />,
  'metric-list': () => <MetricList items={[{ label: 'Completed', value: 8 }]} />,
  'multi-select': () => (
    <MultiSelect
      options={[
        { value: 'en', label: 'English' },
        { value: 'es', label: 'Spanish' },
      ]}
    />
  ),
  navbar: () => <Navbar brand="Brand" links={[]} />,
  'navigation-menu': () => (
    <NavigationMenu
      sections={[
        {
          id: 'help',
          label: 'Help',
          links: [{ title: 'Guide', description: 'Getting started', href: '/guide' }],
        },
      ]}
    />
  ),
  'number-input': () => <NumberInput />,
  'page-header': () => <PageHeader title="Title" />,
  pagination: () => <Pagination totalPages={5} />,
  'password-input': () => <PasswordInput />,
  'phone-input': () => <PhoneInput />,
  popover: () => <Popover id="test-popover" />,
  progress: () => <Progress value={64} />,
  'prompt-input': () => <PromptInput />,
  prose: () => <Prose />,
  'range-slider': () => <RangeSlider />,
  rating: () => <Rating />,
  'reasoning-block': () => <ReasoningBlock />,
  resizable: () => <ResizableSplit first="Left" second="Right" />,
  'scroll-area': () => <ScrollArea />,
  'search-input': () => <SearchInput />,
  'section-header': () => <SectionHeader title="Title" />,
  'segmented-control': () => (
    <SegmentedControl
      options={[
        { value: 'en', label: 'English' },
        { value: 'es', label: 'Spanish' },
      ]}
    />
  ),
  select: () => (
    <Select
      options={[
        { value: 'en', label: 'English' },
        { value: 'es', label: 'Spanish' },
      ]}
    />
  ),
  separator: () => <Separator />,
  sheet: () => <Sheet />,
  'sidebar-nav': () => (
    <SidebarNav
      groups={[{ id: 'docs', label: 'Docs', items: [{ label: 'Guide', href: '/guide' }] }]}
    />
  ),
  slider: () => <Slider />,
  sparkline: () => <Sparkline values={[3, 5, 4, 8]} />,
  spinner: () => <Spinner />,
  'stat-card': () => <StatCard label="Count" value={0} />,
  'status-dot': () => <StatusDot />,
  stepper: () => <Stepper steps={[{ id: 'review', title: 'Review' }]} currentStep={0} />,
  'sticky-bar': () => <StickyActionBar message="Saved" />,
  'streaming-text': () => <StreamingText text="Text" />,
  'suggestion-chips': () => (
    <SuggestionChips prompts={['Summarize this']} onSelect={(prompt) => console.log(prompt)} />
  ),
  switch: () => <Switch label="Email updates" />,
  table: () => <Table />,
  tabs: () => <Tabs items={[{ id: 'summary', label: 'Summary', content: 'Monthly totals' }]} />,
  'tag-input': () => <TagInput />,
  'time-picker': () => <TimePicker />,
  timeline: () => <Timeline items={[{ id: 'done', title: 'Published', tone: 'success' }]} />,
  toast: () => <Toaster />,
  'toggle-primitive': () => <TogglePrimitive />,
  field: () => <FieldSet />,
  textarea: () => <Textarea />,
  'native-select': () => <NativeSelect />,
  empty: () => <Empty />,
  skeleton: () => <Skeleton />,
  item: () => <Item />,
  toggle: () => <Toggle />,
  'token-usage': () => <TokenUsageBar inputTokens={0} outputTokens={0} />,
  'tool-call-card': () => <ToolCallCard toolName="Search" />,
  tooltip: () => <Tooltip content="Details" />,
  tour: () => (
    <TourCard step={{ id: 'intro', title: 'Welcome', description: 'Start' }} index={0} total={1} />
  ),
  'tree-view': () => (
    <TreeView
      nodes={[{ id: 'docs', label: 'Docs', children: [{ id: 'guide', label: 'Guide' }] }]}
    />
  ),
  'visually-hidden': () => <VisuallyHidden />,
  'workflow-graph': () => (
    <WorkflowGraph nodes={[{ id: 'review', label: 'Human review', status: 'waiting' }]} />
  ),
  typography: () => <TypographyH1>Heading</TypographyH1>,
  'radio-group': () => (
    <RadioGroup defaultValue="a">
      <RadioGroupItem value="a" label="Option A" />
      <RadioGroupItem value="b" label="Option B" />
    </RadioGroup>
  ),
  'toggle-group': () => (
    <ToggleGroup type="single" defaultValue="left">
      <ToggleGroupItem value="left">Left</ToggleGroupItem>
      <ToggleGroupItem value="right">Right</ToggleGroupItem>
    </ToggleGroup>
  ),
  'input-group': () => (
    <InputGroup>
      <InputGroupInput placeholder="Search" />
    </InputGroup>
  ),
  'date-picker': () => <DatePicker name="date" />,
  sidebar: () => (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>Nav</SidebarContent>
      </Sidebar>
      <SidebarInset>Main</SidebarInset>
    </SidebarProvider>
  ),
  sonner: () => <SonnerToaster />,
  chart: () => (
    <ChartContainer
      config={{ sales: { label: 'Sales' } }}
      summaryData={[{ label: 'Jan', value: 10 }]}
    >
      <BarChart data={[{ label: 'Jan', value: 10 }]} />
    </ChartContainer>
  ),
  direction: () => (
    <DirectionWrapper dir="rtl">
      <span>Text</span>
    </DirectionWrapper>
  ),
};

describe('registry components on the server', () => {
  it('covers the published inventory', () => {
    expect([...Object.keys(fixtures), 'theme', 'tailwind'].sort()).toEqual(
      registry.items.map((i) => i.name).sort(),
    );
    expect(initTheme().mode).toBe('system');
  });
  for (const [name, fixture] of Object.entries(fixtures)) {
    it(name, () => {
      const html = renderToString(fixture(), { revive: false });
      expect(html).not.toMatch(/NaN|\[object Object\]|Infinity/);
    });
  }
});

it('keeps displayed totals and accessible bounds consistent at numeric limits', () => {
  const empty = renderToString(<DonutChart data={[]} />);
  expect(empty).toMatch(/class="dc-total"[^>]*>0/);
  const meter = renderToString(<Meter label="Quota" value={2} max={0.5} />);
  expect(meter).toContain('aria-valuenow="0.5"');
  expect(meter).toContain('100%');
  const progress = renderToString(<Progress value={-3} max={0} />);
  expect(progress).toContain('aria-valuenow="0"');
  expect(progress).toContain('aria-valuemax="100"');
});

it('renders each Lucide path once and splits a controlled international phone number', () => {
  const svg = renderToString(<Icon icon={Check} />);
  expect(svg.match(/<path\b/g)).toHaveLength(Check.node.length);
  const phone = renderToString(<PhoneInput value="+4412345" />);
  expect(phone).toContain('value="12345"');
});

it('keeps streamed highlighting consistent across multiline comments and replacements', async () => {
  const stream = (await loadHighlighter('ts'))!;
  const html = (lines: ReturnType<typeof stream>) =>
    renderToString(<CodeBlockContent>{lines}</CodeBlockContent>, { revive: false });
  stream('/* opening\nnext');
  for (const text of ['/* opening\nnext */\nconst x = 1;', 'const fresh = true;']) {
    const fresh = (await loadHighlighter('typescript'))!;
    const output = html(stream(text));
    expect(output).toContain('--shiki-light');
    expect(output).toEqual(html(fresh(text)));
  }
  expect(await loadHighlighter('unknown')).toBeNull();
});

it('exposes a Lucide icon named by external text as an image', () => {
  const svg = renderToString(<Icon icon={Check} aria-labelledby="status" />, { revive: false });
  expect(svg).toContain('role="img"');
  expect(svg).toContain('aria-labelledby="status"');
  expect(svg).not.toContain('aria-hidden');
});
