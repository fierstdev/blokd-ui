# Component and API reference

The 144 registry items below are sorted by install slug. Each entry includes its local imports, direct dependencies and public declarations. In function signatures, the first parameter describes the props; Blokd supplies the context parameter. Open the implementation for internal defaults or the linked showcase for an example with application state.

## Platform, Forms, SSR & Keyboard Guarantees (`G1`/`G2`)
- **Compatibility:** Built natively on `@fierst/blokd@1.3.0` (`function*` generators, live `props` Proxy, native `finally` cleanup) and `@fierst/c7t@1.0.3`. No React runtime is shipped or required.
- **Installation:** Install components directly into source via `npx blokd-ui add <slug...>` (or install headless primitives via `npx blokd-ui add primitives` / `@fierst/blokd-ui/primitives`).
- **Controlled vs. Uncontrolled State:** Interactive controls use `createControllableState` so controlled `value`/`open`/`checked` props remain authoritative without stale mirroring while uncontrolled defaults preserve `<form>` `reset()`.
- **Forms & Accessibility:** Native `<form>` controls synchronize via `HiddenFormInput` (`FormData`, constraint `required`, `disabled`, and `reset`), full WAI-ARIA APG keyboard traversal (`Arrow*`, `Home`/`End`, `Escape`, typeahead), `DirectionProvider` RTL mirroring, and `0` `axe-core` violations.
- **SSR & Lazy Revival:** Components import cleanly on the server (`renderToString` / `claim()` without global SSR leakage in `Toaster`, `Sidebar`, or `ResizableSplit`).
- **Intentional API Differences from React/Radix:** Generator lifecycle instead of hooks (`useEffect`/`useRef`); `class` & `className` accepted interchangeably; `ref={(el) => ...}` callback ref pattern; `asChild` implemented via `Slot` (`CompView` or render-prop fallback).

- [a11y-primitive](#a11y-primitive) — Direction, VisuallyHidden & Live Announcer Primitive
- [accordion](#accordion) — Accordion
- [alert](#alert) — Alert & Banner
- [alert-dialog](#alert-dialog) — AlertDialog & yield* confirmDestructive()
- [app-shell](#app-shell) — AppShell, Sidebar & NavItem
- [approval-card](#approval-card) — ApprovalCard & yield* requestApproval()
- [article-preview](#article-preview) — Article Preview
- [aspect-ratio](#aspect-ratio) — AspectRatio
- [avatar](#avatar) — Avatar & AvatarGroup
- [back-to-top](#back-to-top) — BackToTop
- [badge](#badge) — Badge
- [banner-cookie](#banner-cookie) — ConsentBanner
- [bar-chart](#bar-chart) — BarChart
- [breadcrumb](#breadcrumb) — Breadcrumb
- [button](#button) — Button & ButtonGroup
- [button-group](#button-group) — Button Group
- [calendar](#calendar) — Calendar, DatePicker & yield* pickDate()
- [calendar-heatmap](#calendar-heatmap) — CalendarHeatmap
- [card](#card) — Card
- [carousel](#carousel) — Carousel
- [chart](#chart) — Chart
- [chat-message](#chat-message) — ChatMessage & ChatList
- [checkbox](#checkbox) — Checkbox, CheckboxGroup & RadioGroup
- [citation-badge](#citation-badge) — CitationBadge & SourceList
- [code-block](#code-block) — Code Block
- [code-highlighter](#code-highlighter) — Code Highlighter
- [collapsible](#collapsible) — Collapsible
- [color-picker](#color-picker) — ColorPicker
- [combobox](#combobox) — Combobox
- [command](#command) — CommandPalette & yield* pickCommand()
- [command-bar](#command-bar) — FilterBar
- [container](#container) — Container, Stack & Cluster
- [context-menu](#context-menu) — ContextMenu
- [context-primitive](#context-primitive) — Scoped IDs, Context & Collection Primitive
- [controllable-primitive](#controllable-primitive) — Controllable State Primitive
- [copy-button](#copy-button) — CopyButton & CodeBlock
- [currency-input](#currency-input) — CurrencyInput
- [data-table](#data-table) — DataTable
- [date-picker](#date-picker) — Date Picker
- [date-range-picker](#date-range-picker) — DateRangePicker
- [description-list](#description-list) — DescriptionList
- [dialog](#dialog) — Dialog & yield* confirmDialog()
- [diff-viewer](#diff-viewer) — DiffViewer
- [direction](#direction) — Direction
- [dismissable-layer-primitive](#dismissable-layer-primitive) — Dismissable Layer Primitive
- [donut-chart](#donut-chart) — DonutChart
- [drawer](#drawer) — Drawer & yield* promptDrawer()
- [dropdown-menu](#dropdown-menu) — Dropdown Menu
- [empty](#empty) — Empty
- [empty-state](#empty-state) — EmptyState
- [example-block](#example-block) — Example Block
- [example-viewer](#example-viewer) — Example Viewer
- [field](#field) — Field
- [file-upload](#file-upload) — FileUpload
- [floating-primitive](#floating-primitive) — Floating Positioning Primitive
- [focus-scope-primitive](#focus-scope-primitive) — Focus Scope Primitive
- [footer](#footer) — Footer
- [form](#form) — Form, FormSection & FormActions
- [form-control-primitive](#form-control-primitive) — Hidden Form Association Primitive
- [grid](#grid) — Grid, BentoGrid & BentoCard
- [hover-card](#hover-card) — HoverCard
- [icon](#icon) — Icon (Lucide)
- [inline-edit](#inline-edit) — InlineEdit
- [input](#input) — Input & Textarea
- [input-group](#input-group) — Input Group
- [input-otp](#input-otp) — InputOTP
- [item](#item) — Item
- [json-viewer](#json-viewer) — JsonViewer
- [kanban](#kanban) — KanbanBoard
- [kbd](#kbd) — Kbd & KbdGroup
- [label](#label) — Label & Field
- [label-primitive](#label-primitive) — Label primitive
- [line-chart](#line-chart) — LineChart & AreaChart
- [mention-input](#mention-input) — MentionInput
- [menubar](#menubar) — Menubar
- [meter](#meter) — Meter
- [metric-list](#metric-list) — MetricList
- [multi-select](#multi-select) — MultiSelect
- [native-select](#native-select) — Native Select
- [navbar](#navbar) — Navbar
- [navigation-menu](#navigation-menu) — NavigationMenu
- [number-input](#number-input) — NumberInput
- [page-header](#page-header) — PageHeader
- [pagination](#pagination) — Pagination
- [password-input](#password-input) — PasswordInput
- [phone-input](#phone-input) — PhoneInput
- [popover](#popover) — Popover & DropdownMenu
- [portal-primitive](#portal-primitive) — Portal Primitive
- [presence-primitive](#presence-primitive) — Presence Lifecycle Primitive
- [primitives](#primitives) — Headless Primitives Barrel
- [progress](#progress) — Progress, ProgressRing & Skeleton
- [prompt-input](#prompt-input) — PromptInput
- [prose](#prose) — Prose & Text
- [radio-group](#radio-group) — Radio Group
- [range-slider](#range-slider) — RangeSlider
- [rating](#rating) — Rating
- [reasoning-block](#reasoning-block) — ReasoningBlock
- [resizable](#resizable) — ResizableSplit
- [roving-focus-primitive](#roving-focus-primitive) — Roving Focus Primitive
- [scroll-area](#scroll-area) — ScrollArea
- [scroll-lock-primitive](#scroll-lock-primitive) — Scroll Lock & Inert Isolation Primitive
- [search-input](#search-input) — SearchInput
- [section-header](#section-header) — SectionHeader
- [segmented-control](#segmented-control) — SegmentedControl
- [select](#select) — Select (Searchable Combobox)
- [separator](#separator) — Separator
- [separator-primitive](#separator-primitive) — Separator primitive
- [sheet](#sheet) — Sheet (Drawer)
- [sidebar](#sidebar) — Sidebar
- [sidebar-nav](#sidebar-nav) — SidebarNav
- [site-menu](#site-menu) — Site Menu
- [skeleton](#skeleton) — Skeleton
- [slider](#slider) — Slider
- [slot-primitive](#slot-primitive) — Slot & Prop Composition Primitive
- [sonner](#sonner) — Sonner
- [sparkline](#sparkline) — Sparkline
- [spinner](#spinner) — Spinner & LoadingOverlay
- [stat-card](#stat-card) — StatCard & StatGrid
- [status-dot](#status-dot) — StatusDot & UptimeBar
- [stepper](#stepper) — Stepper & yield* runWizard()
- [sticky-bar](#sticky-bar) — StickyActionBar
- [streaming-text](#streaming-text) — StreamingText
- [suggestion-chips](#suggestion-chips) — SuggestionChips
- [switch](#switch) — Switch
- [table](#table) — Table
- [tabs](#tabs) — Tabs
- [tag-input](#tag-input) — TagInput
- [tailwind](#tailwind) — Tailwind CSS v4 Theme & OKLCH Palette Bridge
- [textarea](#textarea) — Textarea
- [theme](#theme) — Theme & Design Tokens
- [time-picker](#time-picker) — TimePicker
- [timeline](#timeline) — Timeline
- [toast](#toast) — Toast & Toaster
- [toggle](#toggle) — Toggle & ToggleGroup
- [toggle-group](#toggle-group) — Toggle Group
- [toggle-primitive](#toggle-primitive) — Toggle primitive
- [token-usage](#token-usage) — TokenUsageBar
- [tool-call-card](#tool-call-card) — ToolCallCard
- [tooltip](#tooltip) — Tooltip
- [tour](#tour) — TourCard & yield* runTour()
- [tree-view](#tree-view) — TreeView
- [typography](#typography) — Typography
- [visually-hidden](#visually-hidden) — VisuallyHidden & SkipLink
- [workflow-graph](#workflow-graph) — WorkflowGraph

## a11y-primitive

RTL/LTR DirectionProvider, VisuallyHidden, twin aria-live announcements, and motion/forced-colors helpers (PR-12).

Install with `npx blokd-ui add a11y-primitive`. Direct registry dependencies: slot-primitive. Direct npm dependencies: none.

Exports from `./ui/primitive/a11y`: `Direction`, `DirectionProviderProps`, `DirectionProvider`, `useDirection`, `VISUALLY_HIDDEN_STYLE`, `VisuallyHiddenProps`, `VisuallyHidden`, `LivePoliteness`, `announce`, `clearLiveRegions`, `prefersReducedMotion`, `prefersForcedColors`, `observeMediaQuery`.

Minimal TSX usage

```tsx
import { Direction } from './ui/primitive/a11y';

(
    <DirectionProvider dir="rtl">
      <PrimitiveVisuallyHidden>Screen reader label</PrimitiveVisuallyHidden>
    </DirectionProvider>
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/primitive/a11y.tsx) · [a11y-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/a11y-primitive.tsx#L11) · [direction.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/direction.tsx#L19)

API contracts

```ts
export type Direction = 'ltr' | 'rtl';

export interface DirectionProviderProps {
  dir: Direction;
  children?: View;
}

export function DirectionProvider(props: DirectionProviderProps): View

export function useDirection(explicitDir?: Direction): Direction

export const VISUALLY_HIDDEN_STYLE = {
  position: 'absolute',
  border: '0',
  width: '1px',
  height: '1px',
  padding: '0',
  margin: '-1px',
  overflow: 'hidden',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
  wordWrap: 'normal',
} as const;

export interface VisuallyHiddenProps {
  asChild?: boolean;
  children?: View;
  class?: string;
  className?: string;
  [attribute: string]: unknown;
}

export function VisuallyHidden(props: VisuallyHiddenProps): View

export type LivePoliteness = 'polite' | 'assertive';

export function announce(
  message: string,
  politeness: LivePoliteness = 'polite',
  doc: Document | undefined = globalThis.document,
): void

export function clearLiveRegions(doc: Document | undefined = globalThis.document): void

export function prefersReducedMotion(win: Window | undefined = globalThis.window): boolean

export function prefersForcedColors(win: Window | undefined = globalThis.window): boolean

export function observeMediaQuery(
  query: string,
  onChange: (matches: boolean) => void,
  win: Window | undefined = globalThis.window,
): () => void
```

## accordion

Keyboard-navigable disclosure panels with controlled or local state, single or multiple selection, and horizontal or vertical navigation.

Install with `npx blokd-ui add accordion`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/accordion`: `AccordionItem`, `Accordion`.

Minimal TSX usage

```tsx
import { Accordion } from './ui/component/accordion';

(
    <Accordion items={[{ id: 'hours', title: 'Hours', content: 'Weekdays, 9–5' }]} />
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/accordion.tsx) · [accordion.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/accordion.tsx#L7)

API contracts

```ts
export interface AccordionItem {
  id: string;
  title: string;
  content: View;
  disabled?: boolean;
  defaultOpen?: boolean;
}

export function* Accordion(props: Options, ctx: Ctx<Options>)
```

## alert

Composable default and destructive alerts with title, description and action slots, plus dismissible status callouts and banners.

Install with `npx blokd-ui add alert`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/alert`: `AlertTitle`, `AlertDescription`, `AlertAction`, `AlertTone`, `Alert`, `Banner`.

Minimal TSX usage

```tsx
import { Alert } from './ui/component/alert';

<Alert />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/alert.tsx) · [alert.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/alert.tsx#L9)

API contracts

```ts
export function AlertTitle({ children, ...props }: Part)

export function AlertDescription({ children, ...props }: Part)

export function AlertAction({ children, ...props }: Part)

export type AlertTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export function* Alert(
  props: Part & {
    variant?: 'default' | 'destructive';
    tone?: AlertTone;
    title?: string;
    description?: string;
    action?: View;
    dismissible?: boolean;
    banner?: boolean;
    onDismiss?: () => void;
    class?: string;
    children?: View;
  },
  ctx: Ctx,
)

export function Banner(props: {
  tone?: AlertTone;
  title?: string;
  description?: string;
  action?: View;
  dismissible?: boolean;
  onDismiss?: () => void;
  class?: string;
  children?: View;
})
```

## alert-dialog

High-friction destructive confirmation dialog with optional phrase-typing guard and yield* confirmDestructive().

Install with `npx blokd-ui add alert-dialog`. Direct registry dependencies: theme, icon, dialog, button, input. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/alert-dialog`: `AlertDialog`, `confirmDestructive`.

Minimal TSX usage

```tsx
import { AlertDialog } from './ui/component/alert-dialog';

<AlertDialog title="Delete?" description="Confirm" onConfirm={() => {}} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/alert-dialog.tsx) · [alert-dialog.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/alert-dialog.tsx#L14)

API contracts

```ts
export function* AlertDialog(
  props: {
    open?: any;
    title: string;
    description: string;
    confirmPhrase?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    onConfirm: () => void;
    onCancel?: () => void;
  },
  ctx: Ctx,
)

export function* confirmDestructive(opts: {
  title: string;
  description: string;
  confirmPhrase?: string;
  confirmLabel?: string;
}): Generator<View, boolean, any>
```

## app-shell

Mobile-first application layout with icon-only collapsible desktop sidebar, automatic mobile Sheet drawer, crisp topbar, and plain <a href> NavItem.

Install with `npx blokd-ui add app-shell`. Direct registry dependencies: theme, icon, sheet. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/app-shell`: `NavItem`, `Sidebar`, `AppShell`.

Minimal TSX usage

```tsx
import { AppShell } from './ui/component/app-shell';

<AppShell sidebar="Navigation" />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/app-shell.tsx) · [sidebar.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/sidebar.tsx#L37)

API contracts

```ts
export function NavItem({
  href,
  label,
  icon,
  active = false,
  compact = false,
  badge,
  onClick,
  class: extraClass,
}: {
  href?: string;
  label: string;
  icon?: LucideIconInput;
  active?: boolean;
  compact?: boolean;
  badge?: View;
  onClick?: (e: MouseEvent) => void;
  class?: string;
})

export function Sidebar({
  header,
  footer,
  collapsed = false,
  class: extraClass,
  children,
}: {
  header?: View;
  footer?: View;
  collapsed?: boolean;
  class?: string;
  children?: View;
})

export function* AppShell(
  props: {
    brand?: View;
    sidebar: View | ((opts: { collapsed: boolean; closeMobile: () => void }) => View);
    topbar?: View;
    collapsible?: boolean;
    class?: string;
    children?: View;
  },
  ctx: Ctx,
)
```

## approval-card

@fierst/flow HITL approval card with assignee role, SHA-256 hash, code preview, and yield* requestApproval().

Install with `npx blokd-ui add approval-card`. Direct registry dependencies: theme, icon, badge, button. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/approval-card`: `ApprovalCard`, `requestApproval`.

Minimal TSX usage

```tsx
import { ApprovalCard } from './ui/component/approval-card';

<ApprovalCard title="Approve?" onApprove={() => {}} onReject={() => {}} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/approval-card.tsx)

API contracts

```ts
export function ApprovalCard({
  title,
  description,
  assigneeRole,
  artifactHash,
  codePreview,
  danger = false,
  approveLabel = 'Approve & Resume',
  rejectLabel = 'Reject',
  onApprove,
  onReject,
  class: extraClass,
}: {
  title: string;
  description?: string;
  assigneeRole?: string;
  artifactHash?: string;
  codePreview?: string;
  danger?: boolean;
  approveLabel?: string;
  rejectLabel?: string;
  onApprove: () => void;
  onReject: () => void;
  class?: string;
})

export function* requestApproval(opts: {
  title: string;
  description?: string;
  assigneeRole?: string;
  artifactHash?: string;
  codePreview?: string;
  danger?: boolean;
}): Generator<View, boolean, any>
```

## article-preview

Linked editorial card with featured styling, a semantic publication date, byline, summary, and reading time.

Install with `npx blokd-ui add article-preview`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/article-preview`: `ArticlePreview`.

Minimal TSX usage

```tsx
import { ArticlePreview } from './ui/component/article-preview';

(
    <ArticlePreview title="Publishing revisions" href="/notes/revisions/" author="Editorial team" />
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/article-preview.tsx)

API contracts

```ts
export function ArticlePreview(props: {
  title: string;
  href: string;
  summary?: string;
  eyebrow?: string;
  featured?: boolean;
  headingLevel?: 2 | 3;
  author?: string;
  published?: { dateTime: string; label: string };
  readingTime?: string;
})
```

## aspect-ratio

Native CSS aspect-ratio media wrapper for images, videos, and embeds.

Install with `npx blokd-ui add aspect-ratio`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/aspect-ratio`: `AspectRatio`.

Minimal TSX usage

```tsx
import { AspectRatio } from './ui/component/aspect-ratio';

<AspectRatio />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/aspect-ratio.tsx) · [aspect-ratio.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/aspect-ratio.tsx#L29)

API contracts

```ts
export function AspectRatio({
  ratio = 16 / 9,
  class: extraClass,
  className,
  children,
}: {
  ratio?: number | string;
  class?: string;
  className?: string;
  children?: View;
})
```

## avatar

Responsive user avatar with automatic initials fallback, status indicator dots, adaptive geometry, and overlapping AvatarGroup.

Install with `npx blokd-ui add avatar`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/avatar`: `AvatarSize`, `AvatarStatus`, `Avatar`, `AvatarGroup`.

Minimal TSX usage

```tsx
import { Avatar } from './ui/component/avatar';

<Avatar name="Ada" />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/avatar.tsx) · [avatar.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/avatar.tsx#L11)

API contracts

```ts
export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

export type AvatarStatus = 'online' | 'away' | 'busy' | 'offline';

export function* Avatar(
  props: {
    name: string;
    src?: string;
    alt?: string;
    size?: AvatarSize;
    status?: AvatarStatus;
    class?: string;
  },
  ctx: Ctx,
)

export function AvatarGroup({
  items,
  max = 4,
  size = 'md',
  class: extraClass,
}: {
  items: readonly { name: string; src?: string; status?: AvatarStatus }[];
  max?: number;
  size?: AvatarSize;
  class?: string;
}): View
```

## back-to-top

Scroll-aware floating pill button that appears smoothly past a scroll threshold.

Install with `npx blokd-ui add back-to-top`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/back-to-top`: `BackToTop`.

Minimal TSX usage

```tsx
import { BackToTop } from './ui/component/back-to-top';

<BackToTop />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/back-to-top.tsx)

API contracts

```ts
export function* BackToTop(
  props: {
    threshold?: number;
    label?: string;
    class?: string;
  },
  ctx: Ctx,
)
```

## badge

High-contrast semantic status pills with optional indicator dot.

Install with `npx blokd-ui add badge`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/badge`: `BadgeTone`, `Badge`.

Minimal TSX usage

```tsx
import { Badge } from './ui/component/badge';

<Badge />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/badge.tsx) · [badge.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/badge.tsx#L8)

API contracts

```ts
export type BadgeTone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger';

export function Badge({
  tone,
  variant = 'default',
  href,
  dot = false,
  class: extraClass,
  children,
  ...rest
}: {
  tone?: BadgeTone;
  variant?: 'default' | 'secondary' | 'outline' | 'destructive' | 'ghost' | 'link';
  href?: string;
  dot?: boolean;
  class?: string;
  children?: View;
  [key: string]: any;
})
```

## banner-cookie

Non-intrusive bottom privacy consent banner with Accept All and Essential Only actions.

Install with `npx blokd-ui add banner-cookie`. Direct registry dependencies: theme, button. Direct npm dependencies: none.

Exports from `./ui/component/banner-cookie`: `ConsentBanner`.

Minimal TSX usage

```tsx
import { ConsentBanner } from './ui/component/banner-cookie';

<ConsentBanner />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/banner-cookie.tsx)

API contracts

```ts
export function* ConsentBanner(
  props: {
    title?: string;
    description?: string;
    onAccept?: () => void;
    onDecline?: () => void;
    class?: string;
  },
  ctx: Ctx,
)
```

## bar-chart

Zero-dependency responsive SVG bar chart with hover callouts and gridlines.

Install with `npx blokd-ui add bar-chart`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/bar-chart`: `ChartDatum`, `BarChart`.

Minimal TSX usage

```tsx
import { BarChart } from './ui/component/bar-chart';

(
    <BarChart
      data={[
        { label: 'May', value: 24 },
        { label: 'June', value: 31 },
      ]}
    />
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/bar-chart.tsx) · [chart.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/chart.tsx#L26)

API contracts

```ts
export interface ChartDatum {
  label: string;
  value: number;
}

export function* BarChart(
  props: {
    data: readonly ChartDatum[];
    height?: number;
    unit?: string;
    label?: string;
    class?: string;
  },
  ctx: Ctx,
)
```

## breadcrumb

Horizontally scrollable semantic breadcrumb trail with Lucide chevrons and plain <a href> links.

Install with `npx blokd-ui add breadcrumb`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/breadcrumb`: `BreadcrumbItem`, `Breadcrumb`.

Minimal TSX usage

```tsx
import { Breadcrumb } from './ui/component/breadcrumb';

<Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Settings' }]} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/breadcrumb.tsx) · [breadcrumb.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/breadcrumb.tsx#L9)

API contracts

```ts
export interface BreadcrumbItem {
  label: string;
  href?: string;
  onClick?: (e: MouseEvent) => void;
}

export function Breadcrumb({
  items,
  label = 'Breadcrumb',
  class: extraClass,
}: {
  items: readonly BreadcrumbItem[];
  label?: string;
  class?: string;
})
```

## button

Proven primary/secondary/outline/ghost/destructive/link buttons with subtle press feedback, Lucide loading spinner, and connected ButtonGroup.

Install with `npx blokd-ui add button`. Direct registry dependencies: theme, icon, slot-primitive. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/button`: `ButtonVariant`, `ButtonSize`, `ButtonProps`, `Button`, `ButtonGroup`.

Minimal TSX usage

```tsx
import { Button } from './ui/component/button';

<Button variant="primary">Continue</Button>
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/button.tsx) · [a11y-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/a11y-primitive.tsx#L24) · [alert-dialog.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/alert-dialog.tsx#L11) · [button-group.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/button-group.tsx#L40) · [button.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/button.tsx#L15) · [card.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/card.tsx#L20) · [command.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/command.tsx#L17) · [controllable-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/controllable-primitive.tsx#L25) · [dialog.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/dialog.tsx#L12) · [direction.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/direction.tsx#L32) · [dismissable-layer-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/dismissable-layer-primitive.tsx#L52) · [drawer.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/drawer.tsx#L16) · [empty.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/empty.tsx#L34) · [floating-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/floating-primitive.tsx#L55) · [focus-scope-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/focus-scope-primitive.tsx#L43) · [form-control-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/form-control-primitive.tsx#L56) · [form.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/form.tsx#L45) · [hover-card.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/hover-card.tsx#L14) · [item.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/item.tsx#L35) · [popover.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/popover.tsx#L16) · [portal-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/portal-primitive.tsx#L33) · [presence-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/presence-primitive.tsx#L22) · [scroll-lock-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/scroll-lock-primitive.tsx#L26) · [sheet.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/sheet.tsx#L12) · [slot-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/slot-primitive.tsx#L20) · [sonner.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/sonner.tsx#L10) · [toast.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/toast.tsx#L10) · [tooltip.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/tooltip.tsx#L11)

API contracts

```ts
export type ButtonVariant =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'destructive'
  | 'link';

export type ButtonSize =
  | 'xs'
  | 'sm'
  | 'default'
  | 'md'
  | 'lg'
  | 'icon'
  | 'icon-xs'
  | 'icon-sm'
  | 'icon-lg';

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  asChild?: boolean;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  class?: string;
  className?: string;
  children?: View | SlotRenderFn;
  [key: string]: any;
}

export function Button({
  variant = 'default',
  size = 'default',
  loading = false,
  disabled = false,
  asChild = false,
  href,
  type = 'button',
  class: extraClass,
  className,
  children,
  ...rest
}: ButtonProps)

export function ButtonGroup({
  label,
  children,
  orientation = 'horizontal',
  class: extraClass,
  ...attributes
}: {
  label?: string;
  children?: View;
  orientation?: 'horizontal' | 'vertical';
  class?: string;
  [attribute: string]: unknown;
})
```

## button-group

Join related controls horizontally or vertically with optional separators and text.

Install with `npx blokd-ui add button-group`. Direct registry dependencies: button, separator. Direct npm dependencies: none.

Exports from `./ui/component/button-group`: `ButtonGroup`, `ButtonGroupText`, `ButtonGroupSeparator`.

Minimal TSX usage

```tsx
import { ButtonGroup } from './ui/component/button-group';

<ButtonGroup label="Zoom" />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/button-group.tsx) · [button-group.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/button-group.tsx#L40)

API contracts

```ts
export { ButtonGroup } from './button';

export function ButtonGroupText({
  class: extraClass,
  children,
  ...attrs
}: {
  class?: string;
  children?: View;
  [key: string]: unknown;
})

export function ButtonGroupSeparator({
  orientation = 'vertical',
  class: extraClass,
  ...attrs
}: Parameters<typeof Separator>[0])
```

## calendar

Zero-dependency Intl Calendar with Month & Year dropdowns (1900–2046) + direct date input, Popover DatePicker, and yield* pickDate().

Install with `npx blokd-ui add calendar`. Direct registry dependencies: theme, icon, button, dialog. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/calendar`: `toIsoDate`, `Calendar`, `DatePicker`, `pickDate`.

Minimal TSX usage

```tsx
import { Calendar } from './ui/component/calendar';

<Calendar />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/calendar.tsx) · [calendar.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/calendar.tsx#L15) · [date-picker.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/date-picker.tsx#L15)

API contracts

```ts
export function toIsoDate(d: Date): string

export function* Calendar(
  props: {
    value?: string;
    defaultValue?: string;
    min?: string;
    max?: string;
    /** 0 = Sunday (default), 1 = Monday */
    weekStartsOn?: 0 | 1;
    /** Custom predicate disabling specific YYYY-MM-DD dates */
    isDateDisabled?: (isoDate: string) => boolean;
    /** Earliest selectable year in the year dropdown (default: 1900 or min's year). */
    fromYear?: number;
    /** Latest selectable year in the year dropdown (default: currentYear + 20 or max's year). */
    toYear?: number;
    locale?: string;
    embedded?: boolean;
    onChange?: (isoDate: string) => void;
    class?: string;
    className?: string;
  },
  ctx: Ctx,
)

export function* DatePicker(
  props: {
    label?: string;
    value?: string;
    defaultValue?: string;
    min?: string;
    max?: string;
    fromYear?: number;
    toYear?: number;
    placeholder?: string;
    locale?: string;
    onChange?: (isoDate: string) => void;
    class?: string;
  },
  ctx: Ctx,
)

export function* pickDate(
  opts: {
    title?: string;
    description?: string;
    initial?: string;
    min?: string;
    max?: string;
    fromYear?: number;
    toYear?: number;
  } = {},
): Generator<View, string | null, any>
```

## calendar-heatmap

Activity and contribution density heatmap grid using OKLCH primary intensity stops.

Install with `npx blokd-ui add calendar-heatmap`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/calendar-heatmap`: `CalendarHeatmap`.

Minimal TSX usage

```tsx
import { CalendarHeatmap } from './ui/component/calendar-heatmap';

<CalendarHeatmap values={[{ date: '2026-11-01', count: 4 }]} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/calendar-heatmap.tsx)

API contracts

```ts
export function CalendarHeatmap({
  values,
  label = 'Activity heatmap',
  class: extraClass,
}: {
  /** Array of { date, count } entries (typically 7 * weeks). */
  values: readonly { date: string; count: number }[];
  label?: string;
  class?: string;
})
```

## card

Crisp opaque cards (default, elevated, muted) with 1px hairline borders, shadow-xs, and header/content/footer slots.

Install with `npx blokd-ui add card`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/card`: `CardVariant`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`, `Card`.

Minimal TSX usage

```tsx
import { Card } from './ui/component/card';

<Card />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/card.tsx) · [card.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/card.tsx#L14) · [tabs.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/tabs.tsx#L21)

API contracts

```ts
export type CardVariant = 'default' | 'elevated' | 'muted';

export function CardHeader({ class: cls, className, children, ...props }: CardPartProps)

export function CardTitle({
  as = 'div',
  class: cls,
  className,
  children,
  ...props
}: CardPartProps & { as?: 'div' | 'h1' | 'h2' | 'h3' | 'h4' })

export function CardDescription({ class: cls, className, children, ...props }: CardPartProps)

export function CardAction({ class: cls, className, children, ...props }: CardPartProps)

export function CardContent({ class: cls, className, children, ...props }: CardPartProps)

export function CardFooter({ class: cls, className, children, ...props }: CardPartProps)

export function Card({
  variant = 'default',
  title,
  description,
  action,
  footer,
  headingAs = 'div',
  class: extraClass,
  className,
  children,
  ...rest
}: {
  variant?: CardVariant;
  title?: string;
  description?: string;
  action?: View;
  footer?: View;
  headingAs?: 'div' | 'h1' | 'h2' | 'h3' | 'h4';
  class?: string;
  className?: string;
  children?: View;
  [key: string]: any;
})
```

## carousel

Zero-dependency CSS Scroll-Snap carousel with touch swiping, dot indicators, and Prev/Next controls.

Install with `npx blokd-ui add carousel`. Direct registry dependencies: theme, icon, a11y-primitive. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/carousel`: `Carousel`.

Minimal TSX usage

```tsx
import { Carousel } from './ui/component/carousel';

(
    <Carousel
      slides={[
        { id: 'intro', content: 'Welcome' },
        { id: 'next', content: 'Get started' },
      ]}
    />
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/carousel.tsx) · [carousel.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/carousel.tsx#L23)

API contracts

```ts
export function* Carousel(
  props: {
    slides: readonly { id: string; content: View }[];
    label?: string;
    autoplayMs?: number;
    class?: string;
    className?: string;
  },
  ctx: Ctx,
)
```

## chart

Accessible ChartContainer and ChartLegend wrapper with series CSS tokens and screen-reader data table fallback.

Install with `npx blokd-ui add chart`. Direct registry dependencies: theme, a11y-primitive, bar-chart, donut-chart, line-chart, sparkline. Direct npm dependencies: none.

Exports from `./ui/component/chart`: `BarChart`, `DonutChart`, `LineChart`, `Sparkline`, `ChartDatum`, `ChartSeriesConfig`, `ChartConfig`, `ChartContainer`, `ChartLegend`.

Minimal TSX usage

```tsx
import { BarChart } from './ui/component/chart';

(
    <ChartContainer
      config={{ sales: { label: 'Sales' } }}
      summaryData={[{ label: 'Jan', value: 10 }]}
    >
      <BarChart data={[{ label: 'Jan', value: 10 }]} />
    </ChartContainer>
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/chart.tsx) · [chart.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/chart.tsx#L25)

API contracts

```ts
export { BarChart, DonutChart, LineChart, Sparkline, type ChartDatum };

export interface ChartSeriesConfig {
  label: string;
  colorToken?: '--chart-1' | '--chart-2' | '--chart-3' | '--chart-4' | '--chart-5' | '--primary';
}

export type ChartConfig = Record<string, ChartSeriesConfig>;

export function ChartContainer({
  config,
  title = 'Chart summary',
  summaryData,
  emptyText = 'No chart data available.',
  class: cls,
  className,
  children,
}: {
  config: ChartConfig;
  title?: string;
  summaryData?: readonly ChartDatum[];
  emptyText?: string;
  class?: string;
  className?: string;
  children?: View;
}): View

export function ChartLegend({ config }: { config: ChartConfig }): View
```

## chat-message

Clean user, assistant, and system chat bubbles with avatar, timestamp, and action slots.

Install with `npx blokd-ui add chat-message`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/chat-message`: `ChatMessage`, `ChatList`.

Minimal TSX usage

```tsx
import { ChatMessage } from './ui/component/chat-message';

<ChatMessage />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/chat-message.tsx)

API contracts

```ts
export function ChatMessage({
  role = 'assistant',
  author,
  timestamp,
  actions,
  class: extraClass,
  children,
}: {
  role?: 'user' | 'assistant' | 'system';
  author?: string;
  timestamp?: string;
  actions?: View;
  class?: string;
  children?: View;
})

export function ChatList(props: { class?: string; children?: View })
```

## checkbox

Accessible checkboxes (with indeterminate state), checkbox groups, and radio groups supporting inline and card layouts.

Install with `npx blokd-ui add checkbox`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/checkbox`: `Checkbox`, `ChoiceOption`, `CheckboxGroup`, `RadioGroup`.

Minimal TSX usage

```tsx
import { Checkbox } from './ui/component/checkbox';

<Checkbox />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/checkbox.tsx) · [checkbox.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/checkbox.tsx#L18) · [label.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/label.tsx#L10) · [radio-group.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/radio-group.tsx#L15)

API contracts

```ts
export function* Checkbox(
  props: {
    'aria-describedby'?: string;
    checked?: boolean;
    defaultChecked?: boolean;
    indeterminate?: boolean;
    label?: string;
    description?: string;
    disabled?: boolean;
    required?: boolean;
    card?: boolean;
    id?: string;
    name?: string;
    value?: string;
    onChange?: (checked: boolean) => void;
    onCheckedChange?: (checked: boolean) => void;
    class?: string;
    className?: string;
  },
  ctx: Ctx,
)

export interface ChoiceOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export function* CheckboxGroup(
  props: {
    legend?: string;
    options: readonly ChoiceOption[];
    value?: readonly string[];
    defaultValue?: readonly string[];
    card?: boolean;
    orientation?: 'vertical' | 'horizontal';
    onChange?: (values: string[]) => void;
    class?: string;
  },
  ctx: Ctx,
)

export function* RadioGroup(
  props: {
    legend?: string;
    name?: string;
    options: readonly ChoiceOption[];
    value?: string;
    defaultValue?: string;
    card?: boolean;
    orientation?: 'vertical' | 'horizontal';
    onChange?: (value: string) => void;
    class?: string;
  },
  ctx: Ctx,
)
```

## citation-badge

Inline superscript [1] citation chip and footer source link cards.

Install with `npx blokd-ui add citation-badge`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/citation-badge`: `CitationBadge`, `SourceList`.

Minimal TSX usage

```tsx
import { CitationBadge } from './ui/component/citation-badge';

<CitationBadge index={1} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/citation-badge.tsx)

API contracts

```ts
export function CitationBadge({
  index,
  href,
  title,
}: {
  index: number;
  href?: string;
  title?: string;
})

export function SourceList({
  sources,
  class: extraClass,
}: {
  sources: readonly { title: string; href: string }[];
  class?: string;
})
```

## code-block

Composable source, diffs and terminal output with copy controls.

Install with `npx blokd-ui add code-block`. Direct registry dependencies: copy-button, code-highlighter. Direct npm dependencies: none.

Exports from `./ui/component/code-block`: `CodeBlock`, `CodeBlockHeader`, `CodeBlockTitle`, `CodeBlockActions`, `CodeBlockFooter`, `CodeBlockCopyButton`, `CodeBlockContent`, `CodeBlockLine`, `CodeBlockSource`.

Minimal TSX usage

```tsx
import { CodeBlock } from './ui/component/code-block';

(
    <CodeBlock>
      <CodeBlockContent lineNumbers>{'a\n\nb'}</CodeBlockContent>
    </CodeBlock>
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/code-block.tsx) · [code-block.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/code-block.tsx#L13)

API contracts

```ts
export function CodeBlock(
  p: Part & { size?: 'sm' | 'default'; variant?: 'default' | 'destructive' },
)

export function CodeBlockHeader(p: Part)

export function CodeBlockTitle(p: Part)

export function CodeBlockActions(p: Part)

export function CodeBlockFooter(p: Part)

export function CodeBlockCopyButton(p: { value: string; class?: string })

export { CodeBlockContent, CodeBlockLine } from './code-block-content';

export { HighlightedCode as CodeBlockSource } from './code-highlighter';
```

## code-highlighter

Lazy syntax highlighting and incremental streaming for code blocks.

Install with `npx blokd-ui add code-highlighter`. Direct registry dependencies: theme. Direct npm dependencies: shiki@^4.6.0.

Exports from `./ui/component/code-highlighter`: `loadHighlighter`, `highlightCode`, `HighlightedCode`.

Minimal TSX usage

```tsx
import { HighlightedCode } from './ui/component/code-highlighter';

<HighlightedCode language="text" code="Hello" />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/code-highlighter.tsx)

API contracts

```ts
export async function loadHighlighter(language: string)

export async function highlightCode(code: string, language: string)

export function* HighlightedCode(
  props: { code: string; language: string; lineNumbers?: boolean },
  ctx: Ctx,
)
```

## collapsible

Accessible single disclosure section with preview slot and Lucide toggle control.

Install with `npx blokd-ui add collapsible`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/collapsible`: `Collapsible`.

Minimal TSX usage

```tsx
import { Collapsible } from './ui/component/collapsible';

<Collapsible />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/collapsible.tsx) · [collapsible.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/collapsible.tsx#L13)

API contracts

```ts
export function* Collapsible(
  props: {
    title?: string;
    open?: boolean;
    defaultOpen?: boolean;
    forceMount?: boolean;
    disabled?: boolean;
    preview?: View;
    onOpenChange?: (open: boolean) => void;
    class?: string;
    className?: string;
    children?: View;
  },
  ctx: Ctx,
)
```

## color-picker

Swatch palette + native color picker + hex text input inside a viewport-clamped Popover.

Install with `npx blokd-ui add color-picker`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/color-picker`: `ColorPicker`.

Minimal TSX usage

```tsx
import { ColorPicker } from './ui/component/color-picker';

<ColorPicker />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/color-picker.tsx)

API contracts

```ts
export function* ColorPicker(
  props: {
    label?: string;
    value?: string;
    defaultValue?: string;
    swatches?: readonly string[];
    onChange?: (hex: string) => void;
    class?: string;
  },
  ctx: Ctx,
)
```

## combobox

Autocomplete text input with filterable listbox, keyboard nav, and optional creatable values.

Install with `npx blokd-ui add combobox`. Direct registry dependencies: theme, icon, form-control-primitive. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/combobox`: `Combobox`.

Minimal TSX usage

```tsx
import { Combobox } from './ui/component/combobox';

<Combobox options={['Oslo', 'Lima']} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/combobox.tsx) · [combobox.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/combobox.tsx#L15)

API contracts

```ts
export function* Combobox(
  props: {
    label?: string;
    options: readonly string[];
    value?: string;
    defaultValue?: string;
    name?: string;
    required?: boolean;
    disabled?: boolean;
    clearable?: boolean;
    placeholder?: string;
    creatable?: boolean;
    onChange?: (value: string) => void;
    onValueChange?: (value: string) => void;
    class?: string;
    className?: string;
  },
  ctx: Ctx,
)
```

## command

Opaque ⌘K command palette with grouped search, auto-focus, keyboard nav, ctx.signal cleanup, and yield* pickCommand().

Install with `npx blokd-ui add command`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/command`: `CommandItem`, `CommandPalette`, `pickCommand`.

Minimal TSX usage

```tsx
import { CommandPalette } from './ui/component/command';

(
    <CommandPalette items={[{ id: 'home', label: 'Home', onSelect: () => location.assign('/') }]} />
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/command.tsx) · [command.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/command.tsx#L20)

API contracts

```ts
export interface CommandItem {
  id: string;
  label: string;
  hint?: string;
  group?: string;
  keywords?: readonly string[];
  shortcut?: string;
  onSelect?: () => void;
}

export function* CommandPalette(
  props: {
    items: readonly CommandItem[];
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    onSelect?: (item: CommandItem) => void;
    placeholder?: string;
    shortcut?: boolean;
    class?: string;
  },
  ctx: Ctx,
)

export function* pickCommand(
  items: readonly CommandItem[],
  opts: { placeholder?: string } = {},
): Generator<View, CommandItem | null, any>
```

## command-bar

Interactive dashboard and table filter toolbar with search, toggleable filter chips, and reset.

Install with `npx blokd-ui add command-bar`. Direct registry dependencies: theme, icon, search-input. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/command-bar`: `FilterBar`.

Minimal TSX usage

```tsx
import { FilterBar } from './ui/component/command-bar';

<FilterBar />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/command-bar.tsx)

API contracts

```ts
export function FilterBar({
  query,
  onQueryChange,
  searchPlaceholder = 'Filter items…',
  filters = [],
  activeFilters = [],
  onToggleFilter,
  onClearAll,
  right,
  class: extraClass,
}: {
  query?: string;
  onQueryChange?: (q: string) => void;
  searchPlaceholder?: string;
  filters?: readonly { id: string; label: string }[];
  activeFilters?: readonly string[];
  onToggleFilter?: (id: string) => void;
  onClearAll?: () => void;
  right?: View;
  class?: string;
})
```

## container

Responsive page Container (sm/md/lg/xl/full) plus vertical Stack and wrapping Cluster layout primitives.

Install with `npx blokd-ui add container`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/container`: `Container`, `Stack`, `Cluster`.

Minimal TSX usage

```tsx
import { Container } from './ui/component/container';

<Container />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/container.tsx)

API contracts

```ts
export function Container({
  size = 'xl',
  class: extraClass,
  children,
}: {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  class?: string;
  children?: View;
})

export function Stack({
  gap = '0.85rem',
  align,
  class: extraClass,
  children,
}: {
  gap?: string;
  align?: 'stretch' | 'flex-start' | 'center' | 'flex-end';
  class?: string;
  children?: View;
})

export function Cluster({
  gap = '0.5rem',
  justify,
  align = 'center',
  class: extraClass,
  children,
}: {
  gap?: string;
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between';
  align?: 'flex-start' | 'center' | 'flex-end' | 'baseline';
  class?: string;
  children?: View;
})
```

## context-menu

Right-click viewport-clamped floating menu with shortcuts, separators, destructive items, and ctx.signal cleanup.

Install with `npx blokd-ui add context-menu`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/context-menu`: `ContextMenuItem`, `ContextMenu`.

Minimal TSX usage

```tsx
import { ContextMenu } from './ui/component/context-menu';

(
    <ContextMenu items={[{ id: 'print', label: 'Print', onSelect: () => window.print() }]} />
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/context-menu.tsx) · [context-menu.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/context-menu.tsx#L25)

API contracts

```ts
export interface ContextMenuItem {
  id: string;
  label: string;
  shortcut?: string;
  danger?: boolean;
  disabled?: boolean;
  separatorBefore?: boolean;
  onSelect: () => void;
}

export function* ContextMenu(
  props: {
    items: readonly ContextMenuItem[];
    class?: string;
    children?: View;
  },
  ctx: Ctx,
)
```

## context-primitive

Deterministic SSR/client ID scope, strict compound context, and DOM-ordered item collections (PR-02).

Install with `npx blokd-ui add context-primitive`. Direct registry dependencies: none. Direct npm dependencies: none.

Exports from `./ui/primitive/context`: `IdScopeProviderProps`, `IdScopeProvider`, `useId`, `createScopedIds`, `createStrictContext`, `CollectionEntry`, `Collection`, `createCollection`.

Minimal TSX usage

```tsx
import { IdScopeProvider } from './ui/primitive/context';

(
    <IdScopeProvider prefix="ssr-scope">
      <span>Scoped</span>
    </IdScopeProvider>
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/primitive/context.tsx) · [context-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/context-primitive.tsx#L11)

API contracts

```ts
export interface IdScopeProviderProps {
  prefix?: string;
  children?: View;
}

export function IdScopeProvider(props: IdScopeProviderProps): View

export function useId(explicitId?: string, kind = 'id'): string

export function createScopedIds(rootId: string)

export function createStrictContext<T>(rootName: string, defaultValue?: T)

export interface CollectionEntry<M = Record<string, unknown>> {
  readonly element: HTMLElement;
  readonly meta: M;
}

export interface Collection<M = Record<string, unknown>> {
  register(element: HTMLElement | null, meta: M): () => void;
  getItems(): CollectionEntry<M>[];
  clear(): void;
}

export function createCollection<M = Record<string, unknown>>(): Collection<M>
```

## controllable-primitive

Controlled and uncontrolled state precedence without stale local mirroring (PR-03).

Install with `npx blokd-ui add controllable-primitive`. Direct registry dependencies: none. Direct npm dependencies: none.

Exports from `./ui/primitive/controllable`: `ControllableStateOptions`, `ControllableState`, `createControllableState`.

Minimal TSX usage

```tsx
import { ControllableState } from './ui/primitive/controllable';

{
    const state = createControllableState({ prop: () => undefined, defaultProp: 'ready' });
    return <span>{state()}</span>;
  }
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/primitive/controllable.ts) · [controllable-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/controllable-primitive.tsx#L13) · [form-control-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/form-control-primitive.tsx#L28)

API contracts

```ts
export interface ControllableStateOptions<T> {
  /** Getter reading the latest parent prop (`() => props.open` or `() => props.value`) */
  prop: () => T | undefined;
  /** Initial fallback value used while uncontrolled */
  defaultProp: T;
  /** Change request callback invoked once whenever the state transitions to a distinct value */
  onChange?: (next: T) => void;
  /** Optional component name for controlled/uncontrolled mode switch diagnostics */
  caller?: string;
}

export interface ControllableState<T> {
  /** Reactive read (subscribes current Blokd render closure when uncontrolled; reads live prop when controlled) */
  (): T;
  /** Read current authoritative value without subscribing */
  peek(): T;
  /** Request state transition (updates internal fallback if uncontrolled and notifies `onChange`) */
  set(next: T | ((prev: T) => T)): void;
  /** Reset uncontrolled internal value back to `defaultProp` (used on native `<form>` reset) */
  reset(): void;
  /** True when parent currently supplies a defined prop */
  readonly isControlled: boolean;
}

export function createControllableState<T>(
  options: ControllableStateOptions<T>,
): ControllableState<T>
```

## copy-button

Clipboard copy button with animated Check feedback and clean CodeBlock with filename header.

Install with `npx blokd-ui add copy-button`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/copy-button`: `CopyButton`, `CodeBlock`.

Minimal TSX usage

```tsx
import { CopyButton } from './ui/component/copy-button';

<CopyButton text="Copy" />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/copy-button.tsx) · [code-block.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/code-block.tsx#L13)

API contracts

```ts
export function* CopyButton(
  props: {
    text: string;
    label?: string;
    copiedLabel?: string;
    resetMs?: number;
    onCopy?: () => void;
    onError?: (error: unknown) => void;
    class?: string;
  },
  ctx: Ctx,
)

export function CodeBlock({
  code,
  filename,
  class: extraClass,
}: {
  code: string;
  filename?: string;
  class?: string;
})
```

## currency-input

Tabular-numeral monetary input with currency symbol, ISO badge, and blur precision formatting.

Install with `npx blokd-ui add currency-input`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/currency-input`: `CurrencyInput`.

Minimal TSX usage

```tsx
import { CurrencyInput } from './ui/component/currency-input';

<CurrencyInput />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/currency-input.tsx)

API contracts

```ts
export function* CurrencyInput(
  props: {
    label?: string;
    currency?: 'USD' | 'EUR' | 'GBP' | 'JPY' | 'CAD';
    value?: number;
    defaultValue?: number;
    placeholder?: string;
    onChange?: (amount: number) => void;
    class?: string;
  },
  ctx: Ctx,
)
```

## data-table

Mobile-first sortable, searchable, O(n log n) LIS-keyed table that stacks into labeled cards on small screens.

Install with `npx blokd-ui add data-table`. Direct registry dependencies: theme, input, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/data-table`: `ColumnDef`, `DataTable`.

Minimal TSX usage

```tsx
import { DataTable } from './ui/component/data-table';

(
    <DataTable
      columns={[{ key: 'name', header: 'Name' }]}
      rows={[{ id: 1, name: 'Ada' }]}
      rowKey={(row) => row.id}
    />
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/data-table.tsx) · [data-table.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/data-table.tsx#L28)

API contracts

```ts
export interface ColumnDef<T> {
  key: string;
  header: string;
  sortable?: boolean;
  render?: (row: T) => View;
}

export function* DataTable<T extends Record<string, any>>(
  props: {
    rows: readonly T[];
    columns: readonly ColumnDef<T>[];
    rowKey: (row: T) => string | number;
    searchable?: boolean;
    searchPlaceholder?: string;
    selectable?: boolean;
    selectedKeys?: readonly (string | number)[];
    onSelectionChange?: (keys: (string | number)[]) => void;
    hideableColumns?: boolean;
    pageSize?: number;
    loading?: boolean;
    emptyText?: string;
    class?: string;
    className?: string;
  },
  ctx: Ctx,
)
```

## date-picker

Accessible popup Calendar DatePicker with hidden form input, clear action, and DateRangePicker re-export.

Install with `npx blokd-ui add date-picker`. Direct registry dependencies: theme, icon, calendar, date-range-picker, controllable-primitive, form-control-primitive. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/date-picker`: `DateRangePicker`, `DateRange`, `DatePickerProps`, `DatePicker`.

Minimal TSX usage

```tsx
import { DatePicker } from './ui/component/date-picker';

<DatePicker name="date" />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/date-picker.tsx) · [date-picker.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/date-picker.tsx#L15)

API contracts

```ts
export { DateRangePicker, type DateRange };

export interface DatePickerProps {
  id?: string;
  label?: string;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  clearable?: boolean;
  value?: string;
  defaultValue?: string;
  min?: string;
  max?: string;
  weekStartsOn?: 0 | 1;
  placeholder?: string;
  locale?: string;
  onChange?: (isoDate: string) => void;
  onValueChange?: (isoDate: string) => void;
  class?: string;
  className?: string;
}

export function* DatePicker(props: DatePickerProps, ctx: Ctx<DatePickerProps>): Generator<View>
```

## date-range-picker

Start/End date range selector with quick range presets (7/30/90 days) and automatic range normalization.

Install with `npx blokd-ui add date-range-picker`. Direct registry dependencies: theme, icon, calendar. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/date-range-picker`: `DateRange`, `DateRangePicker`.

Minimal TSX usage

```tsx
import { DateRange } from './ui/component/date-range-picker';

<DateRangePicker />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/date-range-picker.tsx)

API contracts

```ts
export interface DateRange {
  start: string;
  end: string;
}

export function* DateRangePicker(
  props: {
    label?: string;
    value?: DateRange;
    defaultValue?: DateRange;
    onChange?: (range: DateRange) => void;
    class?: string;
  },
  ctx: Ctx,
)
```

## description-list

Structured semantic <dl> key-value detail list with responsive stacked mobile layout and optional striping.

Install with `npx blokd-ui add description-list`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/description-list`: `DescriptionItem`, `DescriptionList`.

Minimal TSX usage

```tsx
import { DescriptionList } from './ui/component/description-list';

<DescriptionList items={[{ term: 'Owner', detail: 'Ada' }]} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/description-list.tsx)

API contracts

```ts
export interface DescriptionItem {
  id?: string;
  term: string;
  detail: View;
}

export function DescriptionList({
  items,
  striped = false,
  class: extraClass,
}: {
  items: readonly DescriptionItem[];
  striped?: boolean;
  class?: string;
})
```

## dialog

Opaque elevated native <dialog> with Safari-safe scrollable body, backdrop light-dismiss, and Blokd's yield* confirmDialog() flow.

Install with `npx blokd-ui add dialog`. Direct registry dependencies: theme, button, icon, context-primitive, controllable-primitive, slot-primitive. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/dialog`: `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription`, `DialogClose`, `ConfirmDialogOptions`, `confirmDialog`.

Minimal TSX usage

```tsx
import { Dialog } from './ui/component/dialog';

<Dialog />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/dialog.tsx) · [dialog.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/dialog.tsx#L15)

API contracts

```ts
export function Dialog({
  id,
  open,
  defaultOpen = false,
  onOpenChange,
  modal = true,
  disableBackdropClose = false,
  title,
  description,
  footer,
  showClose = true,
  onClose,
  class: extraClass,
  className,
  children,
}: {
  id?: string;
  open?: any;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  modal?: boolean;
  disableBackdropClose?: boolean;
  title?: string;
  description?: string;
  footer?: View;
  showClose?: boolean;
  onClose?: () => void;
  class?: string;
  className?: string;
  children?: View;
})

export function DialogTrigger(props: {
  asChild?: boolean;
  children?: View | SlotRenderFn;
  onClick?: (e: MouseEvent) => void;
  class?: string;
  className?: string;
  [attribute: string]: unknown;
})

export function DialogContent(props: {
  showCloseButton?: boolean;
  class?: string;
  className?: string;
  children?: View;
  [attribute: string]: unknown;
})

export function DialogHeader({
  class: cls,
  className,
  children,
}: {
  class?: string;
  className?: string;
  children?: View;
})

export function DialogFooter({
  class: cls,
  className,
  children,
}: {
  class?: string;
  className?: string;
  children?: View;
})

export function DialogTitle({
  class: cls,
  className,
  children,
}: {
  class?: string;
  className?: string;
  children?: View;
})

export function DialogDescription({
  class: cls,
  className,
  children,
}: {
  class?: string;
  className?: string;
  children?: View;
})

export function DialogClose(props: {
  asChild?: boolean;
  children?: View | SlotRenderFn;
  onClick?: (e: MouseEvent) => void;
  [attribute: string]: unknown;
})

export interface ConfirmDialogOptions {
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
}

export function* confirmDialog(opts: ConfirmDialogOptions): Generator<View, boolean, any>
```

## diff-viewer

Unified code and SQL diff viewer with line numbers and semantic add/delete highlights.

Install with `npx blokd-ui add diff-viewer`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/diff-viewer`: `DiffLine`, `DiffViewer`.

Minimal TSX usage

```tsx
import { DiffViewer } from './ui/component/diff-viewer';

(
    <DiffViewer
      lines={[
        { kind: 'del', text: 'draft' },
        { kind: 'add', text: 'ready' },
      ]}
    />
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/diff-viewer.tsx)

API contracts

```ts
export interface DiffLine {
  kind: 'ctx' | 'add' | 'del';
  text: string;
  lineNo?: number;
}

export function DiffViewer({
  filename = 'migration.sql',
  lines,
  class: extraClass,
}: {
  filename?: string;
  lines: readonly DiffLine[];
  class?: string;
})
```

## direction

DirectionProvider and useDirection hook for RTL and LTR text direction propagation.

Install with `npx blokd-ui add direction`. Direct registry dependencies: theme, a11y-primitive. Direct npm dependencies: none.

Exports from `./ui/component/direction`: `DirectionProvider`, `useDirection`, `Direction`.

Minimal TSX usage

```tsx
import { Direction } from './ui/component/direction';

(
    <DirectionWrapper dir="rtl">
      <span>Text</span>
    </DirectionWrapper>
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/direction.tsx) · [a11y-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/a11y-primitive.tsx#L11) · [direction.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/direction.tsx#L19)

API contracts

```ts
export { DirectionProvider, useDirection, type Direction } from '../primitive/a11y';
```

## dismissable-layer-primitive

Document-scoped Escape, pointer-outside, and focus-outside stack with nested portal safety (PR-06).

Install with `npx blokd-ui add dismissable-layer-primitive`. Direct registry dependencies: none. Direct npm dependencies: none.

Exports from `./ui/primitive/dismissable-layer`: `DismissableLayerOptions`, `dismissableLayer`, `getActiveDismissableLayerCount`.

Minimal TSX usage

```tsx
import { dismissableLayer } from './ui/primitive/dismissable-layer';

{
    const dispose = dismissableLayer(() => null, { onDismiss: () => {} });
    dispose();
    return <div>Layer</div>;
  }
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/primitive/dismissable-layer.ts) · [dismissable-layer-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/dismissable-layer-primitive.tsx#L33)

API contracts

```ts
export interface DismissableLayerOptions {
  /** Invoked when Escape is pressed on the topmost layer; call `event.preventDefault()` to cancel dismissal */
  onEscapeKeyDown?: (event: KeyboardEvent) => void;
  /** Invoked on `pointerdown` outside the layer; call `event.preventDefault()` to cancel dismissal */
  onPointerDownOutside?: (event: PointerEvent) => void;
  /** Invoked when focus moves outside the layer; call `event.preventDefault()` to cancel dismissal */
  onFocusOutside?: (event: FocusEvent) => void;
  /** Invoked whenever an uncanceled Escape, outside pointerdown, or outside focus dismisses the layer */
  onDismiss: (reason: 'escape' | 'pointer-outside' | 'focus-outside') => void;
  /** Additional elements considered logically "inside" this layer (e.g. an external Trigger button) */
  insideElements?: () => readonly (Element | null | undefined)[];
  /** Optional portal owner ID; clicks inside any `[data-blokd-portal-owner="<layerId>"]` count as inside */
  layerId?: string;
  /** Disable outside pointer events check while keeping Escape active */
  disableOutsidePointerEvents?: boolean;
}

export function dismissableLayer(
  getContainer: () => HTMLElement | null,
  options: DismissableLayerOptions,
): () => void

export function getActiveDismissableLayerCount(
  doc: Document | undefined = globalThis.document,
): number
```

## donut-chart

Zero-dependency SVG donut chart with center KPI total and percentage legend.

Install with `npx blokd-ui add donut-chart`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/donut-chart`: `DonutSlice`, `DonutChart`.

Minimal TSX usage

```tsx
import { DonutChart } from './ui/component/donut-chart';

(
    <DonutChart
      data={[
        { label: 'May', value: 24 },
        { label: 'June', value: 31 },
      ]}
    />
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/donut-chart.tsx)

API contracts

```ts
export interface DonutSlice {
  label: string;
  value: number;
  color?: string;
}

export function DonutChart({
  data,
  size = 136,
  strokeWidth = 18,
  centerLabel = 'Total',
  class: extraClass,
}: {
  data: readonly DonutSlice[];
  size?: number;
  strokeWidth?: number;
  centerLabel?: string;
  class?: string;
})
```

## drawer

Mobile-first bottom action drawer built on Sheet plus Blokd-native yield* promptDrawer() flow.

Install with `npx blokd-ui add drawer`. Direct registry dependencies: theme, sheet, button. Direct npm dependencies: none.

Exports from `./ui/component/drawer`: `Drawer`, `DrawerAction`, `promptDrawer`.

Minimal TSX usage

```tsx
import { Drawer } from './ui/component/drawer';

<Drawer />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/drawer.tsx) · [drawer.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/drawer.tsx#L19)

API contracts

```ts
export function Drawer({
  id,
  open,
  title,
  description,
  footer,
  onClose,
  class: extraClass,
  children,
}: {
  id?: string;
  open?: any;
  title?: string;
  description?: string;
  footer?: View;
  onClose?: () => void;
  class?: string;
  children?: View;
})

export interface DrawerAction {
  id: string;
  label: string;
  danger?: boolean;
}

export function* promptDrawer(opts: {
  title: string;
  description?: string;
  actions: readonly DrawerAction[];
  cancelLabel?: string;
}): Generator<View, string | null, any>
```

## dropdown-menu

Composable action menus with keyboard navigation, nested submenus, shortcuts and radio choices.

Install with `npx blokd-ui add dropdown-menu`. Direct registry dependencies: button, icon, theme. Direct npm dependencies: none.

Exports from `./ui/component/dropdown-menu`: `DropdownMenu`, `DropdownMenuSub`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuSubContent`, `DropdownMenuSubTrigger`, `DropdownMenuGroup`, `DropdownMenuLabel`, `DropdownMenuSeparator`, `DropdownMenuShortcut`, `DropdownMenuItem`, `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`.

Minimal TSX usage

```tsx
import { DropdownMenu } from './ui/component/dropdown-menu';

<DropdownMenu id="account" />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/dropdown-menu.tsx) · [button-group.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/button-group.tsx#L58) · [dropdown-menu.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/dropdown-menu.tsx#L20)

API contracts

```ts
export function DropdownMenu({ id, children }: Part & { id: string })

export const DropdownMenuSub = DropdownMenu;

export function DropdownMenuTrigger(props: ButtonProps)

export function DropdownMenuContent({
  children,
  align = 'start',
  class: extraClass,
}: Part & { align?: 'start' | 'end' })

export const DropdownMenuSubContent = DropdownMenuContent;

export function DropdownMenuSubTrigger({ children }: Part)

export function DropdownMenuGroup({ children }: Part)

export function DropdownMenuLabel({ children }: Part)

export function DropdownMenuSeparator()

export function DropdownMenuShortcut({ children }: Part)

export function DropdownMenuItem({
  children,
  disabled,
  variant = 'default',
  onSelect,
}: Part & { disabled?: boolean; variant?: 'default' | 'destructive'; onSelect?: () => void })

export function DropdownMenuRadioGroup({
  children,
  value,
  onValueChange,
}: Part & { value: string; onValueChange: (value: string) => void })

export function DropdownMenuRadioItem({ children, value }: Part & { value: string })
```

## empty

Composable empty state with media, title, description and actions.

Install with `npx blokd-ui add empty`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/empty`: `Empty`, `EmptyMedia`, `EmptyHeader`, `EmptyTitle`, `EmptyDescription`, `EmptyContent`.

Minimal TSX usage

```tsx
import { Empty } from './ui/component/empty';

<Empty />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/empty.tsx) · [empty.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/empty.tsx#L40)

API contracts

```ts
export function Empty({ class: extraClass, children, ...attributes }: PartProps)

export function EmptyMedia({
  variant = 'default',
  children,
  ...attributes
}: PartProps & { variant?: 'default' | 'icon' })

export function EmptyHeader({ children, ...attributes }: PartProps)

export function EmptyTitle({ children, ...attributes }: PartProps)

export function EmptyDescription({ children, ...attributes }: PartProps)

export function EmptyContent({ children, ...attributes }: PartProps)
```

## empty-state

Dashed-border empty state placeholder with centered Lucide icon, copy, and call-to-action slot.

Install with `npx blokd-ui add empty-state`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/empty-state`: `EmptyState`.

Minimal TSX usage

```tsx
import { EmptyState } from './ui/component/empty-state';

<EmptyState title="Empty" />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/empty-state.tsx)

API contracts

```ts
export function EmptyState({
  title,
  description,
  icon = Inbox,
  action,
  class: extraClass,
}: {
  title: string;
  description?: string;
  icon?: LucideIconInput;
  action?: View;
  class?: string;
})
```

## example-block

A labeled preview surface for a live component.

Install with `npx blokd-ui add example-block`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/example-block`: `ExampleBlock`.

Minimal TSX usage

```tsx
import { ExampleBlock } from './ui/component/example-block';

<ExampleBlock title="Preview">Example</ExampleBlock>
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/example-block.tsx) · [example-block.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/example-block.tsx#L6)

API contracts

```ts
export function ExampleBlock(props: { title: string; children: View })
```

## example-viewer

Inspect copyable source beneath a live example in an inline disclosure.

Install with `npx blokd-ui add example-viewer`. Direct registry dependencies: example-block, code-block, code-highlighter. Direct npm dependencies: none.

Exports from `./ui/component/example-viewer`: `ExampleViewer`.

Minimal TSX usage

```tsx
import { ExampleViewer } from './ui/component/example-viewer';

(
    <ExampleViewer
      title="Draft title"
      files={[{ filename: 'example.tsx', code: '<input aria-label="Draft title" />' }]}
    >
      <input aria-label="Draft title" />
    </ExampleViewer>
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/example-viewer.tsx) · [example-viewer.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/example-viewer.tsx#L7)

API contracts

```ts
export function ExampleViewer(props: {
  title: string;
  children: View;
  files: readonly { filename: string; code: string; language?: string }[];
  sourcePanel?: View;
  onSource?: () => void;
})
```

## field

Composable labeled controls, descriptions, validation messages and native fieldsets.

Install with `npx blokd-ui add field`. Direct registry dependencies: theme, label, separator. Direct npm dependencies: none.

Exports from `./ui/component/field`: `FieldSet`, `FieldGroup`, `FieldContent`, `FieldTitle`, `FieldDescription`, `Field`, `FieldLabel`, `FieldLegend`, `FieldSeparator`, `FieldError`.

Minimal TSX usage

```tsx
import { FieldSet } from './ui/component/field';

<FieldSet />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/field.tsx) · [checkbox.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/checkbox.tsx#L25) · [field.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/field.tsx#L13)

API contracts

```ts
export function FieldSet({ class: extraClass, children, ...attributes }: FieldPartProps)

export function FieldGroup({ class: extraClass, children, ...attributes }: FieldPartProps)

export function FieldContent({ class: extraClass, children, ...attributes }: FieldPartProps)

export function FieldTitle({ class: extraClass, children, ...attributes }: FieldPartProps)

export function FieldDescription({ class: extraClass, children, ...attributes }: FieldPartProps)

export function Field({
  orientation = 'vertical',
  class: extraClass,
  children,
  ...attributes
}: FieldPartProps & { orientation?: 'vertical' | 'horizontal' | 'responsive' })

export function FieldLabel({ children, ...props }: Parameters<typeof Label>[0])

export function FieldLegend({
  variant = 'legend',
  class: extraClass,
  children,
  ...attributes
}: FieldPartProps & { variant?: 'legend' | 'label' })

export function FieldSeparator({ class: extraClass, children, ...attributes }: FieldPartProps)

export function FieldError({
  errors = [],
  class: extraClass,
  children,
  ...attributes
}: FieldPartProps & { errors?: ReadonlyArray<{ message?: string } | undefined> })
```

## file-upload

Drag-and-drop & click file upload dropzone with max-size validation and removable file list.

Install with `npx blokd-ui add file-upload`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/file-upload`: `FileUpload`.

Minimal TSX usage

```tsx
import { FileUpload } from './ui/component/file-upload';

<FileUpload />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/file-upload.tsx)

API contracts

```ts
export function* FileUpload(
  props: {
    label?: string;
    accept?: string;
    multiple?: boolean;
    maxSizeBytes?: number;
    hint?: string;
    onChange?: (files: File[]) => void;
    class?: string;
  },
  ctx: Ctx,
)
```

## floating-primitive

Viewport- and visualViewport-aware anchor positioning with flip, shift, arrow, and observer cleanup (PR-10).

Install with `npx blokd-ui add floating-primitive`. Direct registry dependencies: none. Direct npm dependencies: none.

Exports from `./ui/primitive/floating`: `PhysicalSide`, `LogicalSide`, `FloatingAlign`, `VirtualAnchor`, `AnchorTarget`, `FloatingPositionOptions`, `ComputedFloatingCoords`, `computeFloatingPosition`, `applyFloatingPosition`, `autoUpdateFloating`, `getActiveFloatingCount`.

Minimal TSX usage

```tsx
import { computeFloatingPosition } from './ui/primitive/floating';

{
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
  }
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/primitive/floating.ts) · [floating-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/floating-primitive.tsx#L38)

API contracts

```ts
export type PhysicalSide = 'top' | 'right' | 'bottom' | 'left';

export type LogicalSide = PhysicalSide | 'inline-start' | 'inline-end';

export type FloatingAlign = 'start' | 'center' | 'end';

export interface VirtualAnchor {
  getBoundingClientRect(): DOMRect;
  ownerDocument?: Document | null;
  isConnected?: boolean;
}

export type AnchorTarget = Element | VirtualAnchor;

export interface FloatingPositionOptions {
  side?: LogicalSide;
  align?: FloatingAlign;
  sideOffset?: number;
  alignOffset?: number;
  collisionPadding?: number;
  flip?: boolean;
  shift?: boolean;
  matchTriggerWidth?: boolean;
  constrainHeight?: boolean;
  dir?: 'ltr' | 'rtl';
  strategy?: 'fixed' | 'absolute';
  arrowEl?: HTMLElement | null;
  arrowPadding?: number;
}

export interface ComputedFloatingCoords {
  x: number;
  y: number;
  side: PhysicalSide;
  align: FloatingAlign;
  availableWidth: number;
  availableHeight: number;
  anchorWidth: number;
  anchorHeight: number;
  arrowX?: number;
  arrowY?: number;
}

export function computeFloatingPosition(
  anchorRect: DOMRectReadOnly,
  floatingSize: { width: number; height: number },
  viewport: { left: number; top: number; width: number; height: number },
  options: FloatingPositionOptions = {},
): ComputedFloatingCoords

export function applyFloatingPosition(
  anchor: AnchorTarget | null,
  floatingEl: HTMLElement | null,
  options: FloatingPositionOptions = {},
): ComputedFloatingCoords | null

export function autoUpdateFloating(
  getAnchor: () => AnchorTarget | null,
  getFloating: () => HTMLElement | null,
  options: FloatingPositionOptions = {},
  onUpdate?: (coords: ComputedFloatingCoords | null) => void,
): () => void

export function getActiveFloatingCount(): number
```

## focus-scope-primitive

Shadow-DOM-aware modal focus trap, pause/resume stack, and disconnected-trigger focus restoration (PR-07).

Install with `npx blokd-ui add focus-scope-primitive`. Direct registry dependencies: none. Direct npm dependencies: none.

Exports from `./ui/primitive/focus-scope`: `getDeepActiveElement`, `getTabbableElements`, `isFocusInside`, `FocusScopeOptions`, `focusScope`, `getActiveFocusScopeCount`.

Minimal TSX usage

```tsx
import { focusScope } from './ui/primitive/focus-scope';

{
    const dispose = focusScope(() => null);
    dispose();
    return <div>Scope</div>;
  }
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/primitive/focus-scope.ts) · [focus-scope-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/focus-scope-primitive.tsx#L34)

API contracts

```ts
export function getDeepActiveElement(
  root: Document | ShadowRoot = typeof document !== 'undefined' ? document : (null as never),
): HTMLElement | null

export function getTabbableElements(container: ParentNode | null): HTMLElement[]

export function isFocusInside(container: HTMLElement, active: HTMLElement | null): boolean

export interface FocusScopeOptions {
  /** Trap Tab/Shift+Tab and outside focus inside `container` (default `true` for modal, `false` for non-modal) */
  trapped?: boolean;
  /** Wrap Tab from last -> first and Shift+Tab from first -> last (default `true`) */
  loop?: boolean;
  /** Automatically focus initial element on mount (default `true`) */
  autoFocus?: boolean | (() => HTMLElement | null);
  /** Automatically restore focus to trigger / previous active element on unmount (default `true`) */
  restoreFocus?: boolean | (() => HTMLElement | null);
  /** Cancelable mount autofocus hook (`event.preventDefault()` overrides default initial focus) */
  onMountAutoFocus?: (event: CustomEvent) => void;
  /** Cancelable unmount restore-focus hook (`event.preventDefault()` overrides default focus restoration) */
  onUnmountAutoFocus?: (event: CustomEvent) => void;
}

export function focusScope(
  getContainer: () => HTMLElement | null,
  options: FocusScopeOptions = {},
): () => void

export function getActiveFocusScopeCount(doc: Document | undefined = globalThis.document): number
```

## footer

Multi-column SaaS and documentation footer with brand block, link columns, and legal bar.

Install with `npx blokd-ui add footer`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/footer`: `FooterColumn`, `Footer`.

Minimal TSX usage

```tsx
import { Footer } from './ui/component/footer';

<Footer brand="Example" columns={[]} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/footer.tsx)

API contracts

```ts
export interface FooterColumn {
  heading: string;
  links: readonly { label: string; href: string }[];
}

export function Footer({
  brand,
  tagline,
  columns,
  copyright,
  extra,
  class: extraClass,
}: {
  brand: View;
  tagline?: string;
  columns: readonly FooterColumn[];
  copyright?: string;
  extra?: View;
  class?: string;
})
```

## form

Structured two-column split or stacked Tailwind UI settings form layout.

Install with `npx blokd-ui add form`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/form`: `StandardSchemaIssue`, `StandardSchemaLike`, `FormStateContextValue`, `useFormState`, `FormProps`, `Form`, `FormSection`, `FormActions`.

Minimal TSX usage

```tsx
import { Form } from './ui/component/form';

<Form />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/form.tsx) · [form.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/form.tsx#L33)

API contracts

```ts
export interface StandardSchemaIssue {
  readonly message: string;
  readonly path?: ReadonlyArray<PropertyKey | { readonly key: PropertyKey }>;
}

export interface StandardSchemaLike<Input = Record<string, unknown>, Output = Input> {
  readonly '~standard': {
    readonly validate: (
      value: unknown,
    ) =>
      | { readonly value?: Output; readonly issues?: ReadonlyArray<StandardSchemaIssue> }
      | Promise<{ readonly value?: Output; readonly issues?: ReadonlyArray<StandardSchemaIssue> }>;
  };
}

export interface FormStateContextValue {
  readonly pending: () => boolean;
  readonly errors: () => Record<string, string>;
}

export function useFormState(): FormStateContextValue

export interface FormProps {
  onSubmit?: (e: SubmitEvent, values: Record<string, FormDataEntryValue>) => unknown;
  onValidSubmit?: (values: any, e: SubmitEvent) => unknown;
  onReset?: (e: Event) => void;
  validate?: (
    values: Record<string, FormDataEntryValue>,
    formData: FormData,
  ) => Record<string, string> | Promise<Record<string, string>>;
  schema?: StandardSchemaLike<any, any>;
  noValidate?: boolean;
  class?: string;
  className?: string;
  children?: View;
  [attribute: string]: unknown;
}

export function* Form(props: FormProps, _ctx: Ctx<FormProps>)

export function FormSection({
  title,
  description,
  layout = 'split',
  class: extraClass,
  className,
  children,
}: {
  title: string;
  description?: string;
  layout?: 'split' | 'stacked';
  class?: string;
  className?: string;
  children?: View;
})

export function FormActions(props: { class?: string; className?: string; children?: View })
```

## form-control-primitive

Native FormData, required constraint validation, disabled exclusion, and form reset synchronization (PR-11).

Install with `npx blokd-ui add form-control-primitive`. Direct registry dependencies: none. Direct npm dependencies: none.

Exports from `./ui/primitive/form-control`: `HiddenFormInputProps`, `HiddenFormInput`.

Minimal TSX usage

```tsx
import { HiddenFormInput } from './ui/primitive/form-control';

<HiddenFormInput name="consent" checked value="yes" />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/primitive/form-control.tsx) · [form-control-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/form-control-primitive.tsx#L49)

API contracts

```ts
export interface HiddenFormInputProps {
  /** Field `name`; when omitted, no hidden input is rendered (preventing duplicate/nameless form entries) */
  name?: string;
  /** Submitted string value (defaults to `'on'` for checkable controls or `''` for text/select controls) */
  value?: string;
  /** Boolean checked state for `Checkbox`, `Switch`, or `RadioGroup`; omit for value-based controls (`Select`, `Slider`) */
  checked?: boolean;
  /** Native `indeterminate` state for tri-state checkboxes */
  indeterminate?: boolean;
  /** Excludes field from `FormData` and constraint validation when true */
  disabled?: boolean;
  /** Enables native HTML5 constraint validation (`form.checkValidity()` / `:invalid`) */
  required?: boolean;
  /** Explicit owning `<form id="...">` association when rendered outside the `<form>` subtree */
  form?: string;
  /** Invoked when the owning `<form>` fires a `reset` event */
  onReset?: () => void;
}

export function* HiddenFormInput(props: HiddenFormInputProps, ctx: Ctx<HiddenFormInputProps>)
```

## grid

Responsive 1/2/3/4-column Grid and multi-span BentoGrid / BentoCard feature showcase layout.

Install with `npx blokd-ui add grid`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/grid`: `Grid`, `BentoGrid`, `BentoCard`.

Minimal TSX usage

```tsx
import { Grid } from './ui/component/grid';

<Grid />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/grid.tsx)

API contracts

```ts
export function Grid({
  cols = 3,
  gap,
  class: extraClass,
  children,
}: {
  cols?: 1 | 2 | 3 | 4;
  gap?: string;
  class?: string;
  children?: View;
})

export function BentoGrid(props: { gap?: string; class?: string; children?: View })

export function BentoCard({
  title,
  description,
  colSpan = 1,
  rowSpan = 1,
  class: extraClass,
  children,
}: {
  title: string;
  description?: string;
  colSpan?: 1 | 2;
  rowSpan?: 1 | 2;
  class?: string;
  children?: View;
})
```

## hover-card

Rich hover/focus preview card with open/close delays, Escape dismiss, and try/finally timer cleanup.

Install with `npx blokd-ui add hover-card`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/hover-card`: `HoverCard`.

Minimal TSX usage

```tsx
import { HoverCard } from './ui/component/hover-card';

<HoverCard trigger="Details" />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/hover-card.tsx) · [hover-card.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/hover-card.tsx#L14)

API contracts

```ts
export function* HoverCard(
  props: {
    label?: string;
    trigger: View;
    side?: 'bottom' | 'top';
    align?: 'start' | 'end';
    openDelay?: number;
    closeDelay?: number;
    class?: string;
    children?: View;
  },
  ctx: Ctx,
)
```

## icon

Zero-overhead Slot-Compiled SVG renderer for tree-shakeable `@lucide/icons` (and legacy `lucide` / `@lucide/lab` nodes) across Client, Shadow DOM, and SSR.

Install with `npx blokd-ui add icon`. Direct registry dependencies: theme. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/icon`: `LucideIconNode`, `LucideIconData`, `LucideIconInput`, `IconProps`, `Icon`, `createIcon`.

Minimal TSX usage

```tsx
import { Check } from '@lucide/icons';
import { Icon } from './ui/component/icon';

<Icon icon={Check} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/icon.tsx) · [alert.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/alert.tsx#L10) · [button-group.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/button-group.tsx#L43) · [button.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/button.tsx#L17) · [empty.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/empty.tsx#L43) · [icon.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/icon.tsx#L12) · [item.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/item.tsx#L42) · [toggle-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/toggle-primitive.tsx#L16) · [toggle.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/toggle.tsx#L14)

API contracts

```ts
export type LucideIconNode = readonly [
  tag: string,
  attrs: Readonly<Record<string, string | number | undefined>>,
  children?: readonly LucideIconNode[],
];

export interface LucideIconData {
  readonly name?: string;
  readonly node: readonly LucideIconNode[];
  readonly aliases?: readonly string[];
  readonly size?: number;
  readonly width?: number;
  readonly height?: number;
}

export type LucideIconInput = LucideIconData | readonly LucideIconNode[];

export interface IconProps {
  /** Tree-shaken icon imported from `@lucide/icons` (or a `LucideIconNode[]` tuple array). */
  icon: LucideIconInput;
  /** Icon width & height in px or CSS length (default: 18). */
  size?: number | string;
  /** SVG stroke width (default: 1.75 for Blokd UI optical balance). */
  strokeWidth?: number;
  /** Scale stroke width inversely with `size` so lines stay visually consistent at any scale. */
  absoluteStrokeWidth?: boolean;
  /** Override stroke color (defaults to `currentColor`). */
  color?: string;
  /** Animate continuous rotation (ideal for `LoaderCircle`). */
  spin?: boolean;
  /** Accessible label. When omitted, the icon is treated as decorative (`aria-hidden="true"`). */
  label?: string;
  class?: string;
  [key: string]: any;
}

export function Icon({
  icon,
  size = 18,
  strokeWidth = 1.75,
  absoluteStrokeWidth = false,
  color,
  spin = false,
  label,
  class: extraClass,
  ...rest
}: IconProps): SlotView

export function createIcon(
  icon: LucideIconInput,
  defaults: Omit<IconProps, 'icon'> = {},
): (props?: Omit<IconProps, 'icon'>) => SlotView
```

## inline-edit

Click-to-edit text control with Enter-to-save, Escape-to-cancel, and pencil affordance.

Install with `npx blokd-ui add inline-edit`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/inline-edit`: `InlineEdit`.

Minimal TSX usage

```tsx
import { InlineEdit } from './ui/component/inline-edit';

<InlineEdit />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/inline-edit.tsx)

API contracts

```ts
export function* InlineEdit(
  props: {
    value?: string;
    defaultValue?: string;
    placeholder?: string;
    onSave?: (next: string) => void;
    class?: string;
  },
  ctx: Ctx,
)
```

## input

Accessible form inputs with bind:value, label, hint, aria-invalid error announcements, and adornments.

Install with `npx blokd-ui add input`. Direct registry dependencies: theme, field. Direct npm dependencies: none.

Exports from `./ui/component/input`: `Input`, `Textarea`.

Minimal TSX usage

```tsx
import { Input } from './ui/component/input';

<Input label="Email address" type="email" />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/input.tsx) · [card.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/card.tsx#L27) · [dialog.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/dialog.tsx#L28) · [example-block.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/example-block.tsx#L7) · [field.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/field.tsx#L18) · [focus-scope-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/focus-scope-primitive.tsx#L55) · [form.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/form.tsx#L36) · [input.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/input.tsx#L12) · [label-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/label-primitive.tsx#L13) · [popover.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/popover.tsx#L25) · [sheet.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/sheet.tsx#L22) · [tabs.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/tabs.tsx#L22) · [textarea.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/textarea.tsx#L4)

API contracts

```ts
export function Input({
  id,
  label,
  hint,
  error,
  leading,
  trailing,
  class: extraClass,
  ...rest
}: {
  id?: string;
  label?: string;
  hint?: string;
  error?: string | null;
  leading?: View;
  trailing?: View;
  class?: string;
  [key: string]: any;
})

export function Textarea({
  id,
  label,
  hint,
  error,
  class: extraClass,
  ...rest
}: {
  id?: string;
  label?: string;
  hint?: string;
  error?: string | null;
  class?: string;
  [key: string]: any;
})
```

## input-group

Composable input wrapper with leading/trailing addons, inline buttons, text labels, and textarea support.

Install with `npx blokd-ui add input-group`. Direct registry dependencies: theme, button. Direct npm dependencies: none.

Exports from `./ui/component/input-group`: `InputGroup`, `InputGroupAddon`, `InputGroupButton`, `InputGroupText`, `InputGroupInput`, `InputGroupTextarea`.

Minimal TSX usage

```tsx
import { InputGroup } from './ui/component/input-group';

(
    <InputGroup>
      <InputGroupInput placeholder="Search" />
    </InputGroup>
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/input-group.tsx) · [input-group.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/input-group.tsx#L21)

API contracts

```ts
export function InputGroup({ class: cls, className, children, ...rest }: GroupPart): View

export function InputGroupAddon({
  align = 'inline-start',
  class: cls,
  className,
  children,
  ...rest
}: GroupPart & {
  align?: 'inline-start' | 'inline-end' | 'block-start' | 'block-end';
}): View

export function InputGroupButton({
  size = 'xs',
  variant = 'ghost',
  type = 'button',
  ...props
}: ButtonProps): View

export function InputGroupText({ class: cls, className, children, ...rest }: GroupPart): View

export function InputGroupInput({
  class: cls,
  className,
  value,
  defaultValue,
  ...rest
}: GroupPart & {
  type?: string;
  placeholder?: string;
  value?: string | number;
  defaultValue?: string | number;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  readOnly?: boolean;
}): View

export function InputGroupTextarea({
  class: cls,
  className,
  value,
  defaultValue,
  ...rest
}: GroupPart & {
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  name?: string;
  rows?: number;
  disabled?: boolean;
  required?: boolean;
  readOnly?: boolean;
}): View
```

## input-otp

Verification code input with auto-advance, Backspace rewind, paste support, and one-time-code autocomplete.

Install with `npx blokd-ui add input-otp`. Direct registry dependencies: theme, form-control-primitive. Direct npm dependencies: none.

Exports from `./ui/component/input-otp`: `InputOTPGroup`, `InputOTPSeparator`, `InputOTP`.

Minimal TSX usage

```tsx
import { InputOTP } from './ui/component/input-otp';

<InputOTP />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/input-otp.tsx) · [input-otp.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/input-otp.tsx#L15)

API contracts

```ts
export function InputOTPGroup({
  class: cls,
  className,
  children,
}: {
  class?: string;
  className?: string;
  children?: View;
})

export function InputOTPSeparator()

export function* InputOTP(
  props: {
    length?: number;
    maxLength?: number;
    name?: string;
    required?: boolean;
    value?: string;
    defaultValue?: string;
    label?: string;
    hint?: string;
    separatorAt?: number;
    disabled?: boolean;
    onChange?: (code: string) => void;
    onComplete?: (code: string) => void;
    class?: string;
    className?: string;
  },
  ctx: Ctx,
)
```

## item

Composable rows with media, content, links and actions.

Install with `npx blokd-ui add item`. Direct registry dependencies: theme, separator. Direct npm dependencies: none.

Exports from `./ui/component/item`: `Item`, `ItemGroup`, `ItemSeparator`, `ItemMedia`, `ItemContent`, `ItemTitle`, `ItemDescription`, `ItemActions`, `ItemHeader`, `ItemFooter`.

Minimal TSX usage

```tsx
import { Item } from './ui/component/item';

<Item />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/item.tsx) · [empty.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/empty.tsx#L29) · [item.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/item.tsx#L27) · [spinner.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/spinner.tsx#L12)

API contracts

```ts
export function Item({
  href,
  variant = 'default',
  size = 'default',
  class: extraClass,
  children,
  ...attributes
}: PartProps & {
  href?: string;
  variant?: 'default' | 'outline' | 'muted';
  size?: 'default' | 'sm';
})

export function ItemGroup({ class: extraClass, children, ...attributes }: PartProps)

export function ItemSeparator(props: Parameters<typeof Separator>[0])

export function ItemMedia({
  variant = 'default',
  children,
  ...attributes
}: PartProps & { variant?: 'default' | 'icon' | 'image' })

export function ItemContent({ children, ...attributes }: PartProps)

export function ItemTitle({ children, ...attributes }: PartProps)

export function ItemDescription({ children, ...attributes }: PartProps)

export function ItemActions({ children, ...attributes }: PartProps)

export function ItemHeader({ children, ...attributes }: PartProps)

export function ItemFooter({ children, ...attributes }: PartProps)
```

## json-viewer

Collapsible syntax-colored JSON tree inspector with configurable initial depth.

Install with `npx blokd-ui add json-viewer`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/json-viewer`: `JsonViewer`.

Minimal TSX usage

```tsx
import { JsonViewer } from './ui/component/json-viewer';

<JsonViewer data={null} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/json-viewer.tsx)

API contracts

```ts
export function* JsonViewer(
  props: {
    data: unknown;
    defaultExpandedDepth?: number;
    class?: string;
  },
  ctx: Ctx,
)
```

## kanban

Multi-column status board with card counters, status badges, and accessible move-column controls.

Install with `npx blokd-ui add kanban`. Direct registry dependencies: theme, icon, badge. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/kanban`: `KanbanCardItem`, `KanbanBoard`.

Minimal TSX usage

```tsx
import { KanbanBoard } from './ui/component/kanban';

(
    <KanbanBoard
      columns={[{ id: 'todo', title: 'To do' }]}
      cards={[{ id: 'a', columnId: 'todo', title: 'Review' }]}
    />
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/kanban.tsx)

API contracts

```ts
export interface KanbanCardItem {
  id: string;
  columnId: string;
  title: string;
  meta?: string;
  tag?: string;
  tagTone?: BadgeTone;
}

export function* KanbanBoard(
  props: {
    columns: readonly { id: string; title: string }[];
    cards: readonly KanbanCardItem[];
    onMove?: (cardId: string, toColumnId: string) => void;
    class?: string;
  },
  ctx: Ctx,
)
```

## kbd

Monospace keyboard shortcut keycap primitive with crisp border bevel.

Install with `npx blokd-ui add kbd`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/kbd`: `Kbd`, `KbdGroup`.

Minimal TSX usage

```tsx
import { Kbd } from './ui/component/kbd';

<Kbd />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/kbd.tsx) · [kbd.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/kbd.tsx#L9)

API contracts

```ts
export function Kbd(props: { class?: string; children?: View })

export function KbdGroup(props: { keys?: readonly string[]; children?: View; class?: string })
```

## label

Accessible form Label (with required marker) and Field wrapper for composing custom inputs.

Install with `npx blokd-ui add label`. Direct registry dependencies: theme, label-primitive. Direct npm dependencies: none.

Exports from `./ui/component/label`: `Label`, `Field`.

Minimal TSX usage

```tsx
import { Label } from './ui/component/label';

<Label />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/label.tsx) · [checkbox.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/checkbox.tsx#L19) · [field.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/field.tsx#L16) · [label.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/label.tsx#L11)

API contracts

```ts
export function Label({
  for: targetId,
  htmlFor,
  required = false,
  class: extraClass,
  children,
  ...attributes
}: {
  for?: string;
  htmlFor?: string;
  [attribute: string]: unknown;
  required?: boolean;
  class?: string;
  children?: View;
})

export function Field({
  label,
  for: htmlFor,
  required = false,
  hint,
  error,
  class: extraClass,
  children,
}: {
  label?: string;
  for?: string;
  required?: boolean;
  hint?: string;
  error?: string | null;
  class?: string;
  children?: View;
})
```

## label-primitive

Unstyled label with native accessibility semantics.

Install with `npx blokd-ui add label-primitive`. Direct registry dependencies: slot-primitive. Direct npm dependencies: none.

Exports from `./ui/primitive/label`: `LabelPrimitiveProps`, `LabelPrimitive`.

Minimal TSX usage

```tsx
import { LabelPrimitive } from './ui/primitive/label';

<LabelPrimitive>Title</LabelPrimitive>
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/primitive/label.tsx) · [label-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/label-primitive.tsx#L12)

API contracts

```ts
export interface LabelPrimitiveProps {
  htmlFor?: string;
  for?: string;
  asChild?: boolean;
  children?: View;
  class?: string;
  className?: string;
  onMouseDown?: (event: MouseEvent) => void;
  [attribute: string]: unknown;
}

export function LabelPrimitive({
  htmlFor,
  for: id,
  asChild,
  children,
  onMouseDown,
  ...attributes
}: LabelPrimitiveProps): View
```

## line-chart

Zero-dependency responsive SVG line and area charts with interactive data points.

Install with `npx blokd-ui add line-chart`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/line-chart`: `LineChart`, `AreaChart`.

Minimal TSX usage

```tsx
import { LineChart } from './ui/component/line-chart';

(
    <LineChart
      data={[
        { label: 'May', value: 24 },
        { label: 'June', value: 31 },
      ]}
    />
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/line-chart.tsx)

API contracts

```ts
export function* LineChart(
  props: {
    data: readonly { label: string; value: number }[];
    area?: boolean;
    height?: number;
    unit?: string;
    label?: string;
    class?: string;
  },
  ctx: Ctx,
)

export function AreaChart(props: {
  data: readonly { label: string; value: number }[];
  height?: number;
  unit?: string;
  label?: string;
  class?: string;
})
```

## mention-input

Textarea with live @mention trigger popover for tagging teammates or resources.

Install with `npx blokd-ui add mention-input`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/mention-input`: `MentionCandidate`, `MentionInput`.

Minimal TSX usage

```tsx
import { MentionInput } from './ui/component/mention-input';

<MentionInput candidates={[{ handle: 'ada', name: 'Ada' }]} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/mention-input.tsx)

API contracts

```ts
export interface MentionCandidate {
  handle: string;
  name: string;
}

export function* MentionInput(
  props: {
    label?: string;
    candidates: readonly MentionCandidate[];
    value?: string;
    defaultValue?: string;
    placeholder?: string;
    onChange?: (val: string) => void;
    class?: string;
  },
  ctx: Ctx,
)
```

## menubar

Desktop-style horizontal application menu bar with hover-switching, shortcuts, and ctx.signal dismissal.

Install with `npx blokd-ui add menubar`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/menubar`: `MenubarMenu`, `Menubar`.

Minimal TSX usage

```tsx
import { Menubar } from './ui/component/menubar';

(
    <Menubar
      menus={[
        {
          id: 'file',
          label: 'File',
          items: [{ id: 'print', label: 'Print', onSelect: () => window.print() }],
        },
      ]}
    />
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/menubar.tsx) · [menubar.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/menubar.tsx#L15)

API contracts

```ts
export interface MenubarMenu {
  id: string;
  label: string;
  items: readonly {
    id: string;
    label: string;
    shortcut?: string;
    disabled?: boolean;
    separatorBefore?: boolean;
    onSelect: () => void;
  }[];
}

export function* Menubar(
  props: {
    menus: readonly MenubarMenu[];
    label?: string;
    dir?: 'ltr' | 'rtl';
    class?: string;
    className?: string;
  },
  ctx: Ctx,
)
```

## meter

Semantic capacity and quota meter bar with automatic ok/warning/danger color thresholds.

Install with `npx blokd-ui add meter`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/meter`: `Meter`.

Minimal TSX usage

```tsx
import { Meter } from './ui/component/meter';

<Meter label="Quota" value={1} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/meter.tsx)

API contracts

```ts
export function Meter({
  label,
  value,
  max = 100,
  warnAt = 75,
  dangerAt = 90,
  valueLabel,
  class: extraClass,
}: {
  label: string;
  value: number;
  max?: number;
  warnAt?: number;
  dangerAt?: number;
  valueLabel?: string;
  class?: string;
})
```

## metric-list

Ranked horizontal progress bar list for top routes, sources, or error breakdowns.

Install with `npx blokd-ui add metric-list`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/metric-list`: `MetricList`.

Minimal TSX usage

```tsx
import { MetricList } from './ui/component/metric-list';

<MetricList items={[{ label: 'Completed', value: 8 }]} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/metric-list.tsx)

API contracts

```ts
export function MetricList({
  items,
  unit = '',
  class: extraClass,
}: {
  items: readonly { label: string; value: number }[];
  unit?: string;
  class?: string;
})
```

## multi-select

Searchable multi-option combobox displaying removable chips and a viewport-clamped opaque Popover list.

Install with `npx blokd-ui add multi-select`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/multi-select`: `MultiSelectOption`, `MultiSelect`.

Minimal TSX usage

```tsx
import { MultiSelect } from './ui/component/multi-select';

(
    <MultiSelect
      options={[
        { value: 'en', label: 'English' },
        { value: 'es', label: 'Spanish' },
      ]}
    />
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/multi-select.tsx)

API contracts

```ts
export interface MultiSelectOption {
  value: string;
  label: string;
}

export function* MultiSelect(
  props: {
    label?: string;
    options: readonly MultiSelectOption[];
    value?: readonly string[];
    defaultValue?: readonly string[];
    placeholder?: string;
    onChange?: (values: string[]) => void;
    class?: string;
  },
  ctx: Ctx,
)
```

## native-select

Native form select with option groups and a decorative Lucide chevron.

Install with `npx blokd-ui add native-select`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/native-select`: `NativeSelect`, `NativeSelectOption`, `NativeSelectOptGroup`.

Minimal TSX usage

```tsx
import { NativeSelect } from './ui/component/native-select';

<NativeSelect />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/native-select.tsx) · [field.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/field.tsx#L28) · [native-select.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/native-select.tsx#L7)

API contracts

```ts
export function NativeSelect({
  size = 'default',
  children,
  ...attributes
}: SelectAttributes & { size?: 'sm' | 'default' })

export function NativeSelectOption({ children, ...attributes }: SelectAttributes)

export function NativeSelectOptGroup({ children, ...attributes }: SelectAttributes)
```

## navbar

Responsive sticky top navigation bar with brand, links, action slot, and mobile Sheet drawer.

Install with `npx blokd-ui add navbar`. Direct registry dependencies: theme, icon, sheet. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/navbar`: `NavbarLink`, `Navbar`.

Minimal TSX usage

```tsx
import { Navbar } from './ui/component/navbar';

<Navbar brand="Brand" links={[]} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/navbar.tsx)

API contracts

```ts
export interface NavbarLink {
  label: string;
  href: string;
  active?: boolean;
}

export function* Navbar(
  props: {
    brand: View;
    links: readonly NavbarLink[];
    actions?: View;
    class?: string;
  },
  ctx: Ctx,
)
```

## navigation-menu

Top-level dropdown mega-menu with icon descriptions and keyboard Escape dismissal.

Install with `npx blokd-ui add navigation-menu`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/navigation-menu`: `NavMenuSection`, `NavigationMenu`.

Minimal TSX usage

```tsx
import { NavigationMenu } from './ui/component/navigation-menu';

(
    <NavigationMenu
      sections={[
        {
          id: 'help',
          label: 'Help',
          links: [{ title: 'Guide', description: 'Getting started', href: '/guide' }],
        },
      ]}
    />
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/navigation-menu.tsx) · [navigation-menu.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/navigation-menu.tsx#L11)

API contracts

```ts
export interface NavMenuSection {
  id: string;
  label: string;
  links: readonly { title: string; description: string; href: string; icon?: LucideIconInput }[];
}

export function* NavigationMenu(
  props: {
    sections: readonly NavMenuSection[];
    class?: string;
  },
  ctx: Ctx,
)
```

## number-input

Accessible stepper numeric input with +/- buttons, min/max/step clamping, unit adornment, and keyboard arrows.

Install with `npx blokd-ui add number-input`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/number-input`: `NumberInput`.

Minimal TSX usage

```tsx
import { NumberInput } from './ui/component/number-input';

<NumberInput />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/number-input.tsx)

API contracts

```ts
export function* NumberInput(
  props: {
    id?: string;
    label?: string;
    value?: number;
    defaultValue?: number;
    min?: number;
    max?: number;
    step?: number;
    unit?: string;
    hint?: string;
    disabled?: boolean;
    onChange?: (value: number) => void;
    class?: string;
  },
  ctx: Ctx,
)
```

## page-header

Classic Tailwind UI page title header with breadcrumb/eyebrow slot, description, metadata row, and actions.

Install with `npx blokd-ui add page-header`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/page-header`: `PageHeader`.

Minimal TSX usage

```tsx
import { PageHeader } from './ui/component/page-header';

<PageHeader title="Title" />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/page-header.tsx)

API contracts

```ts
export function PageHeader({
  title,
  description,
  eyebrow,
  breadcrumb,
  meta,
  actions,
  class: extraClass,
}: {
  title: string;
  description?: string;
  eyebrow?: string;
  breadcrumb?: View;
  meta?: View;
  actions?: View;
  class?: string;
})
```

## pagination

Mobile-first pagination showing compact Page X / Y on phones and full windowed ellipsis navigation on desktop.

Install with `npx blokd-ui add pagination`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/pagination`: `Pagination`.

Minimal TSX usage

```tsx
import { Pagination } from './ui/component/pagination';

<Pagination totalPages={5} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/pagination.tsx) · [pagination.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/pagination.tsx#L9)

API contracts

```ts
export function* Pagination(
  props: {
    page?: number;
    defaultPage?: number;
    totalPages: number;
    siblings?: number;
    getHref?: (page: number) => string;
    onChange?: (page: number) => void;
    class?: string;
    className?: string;
  },
  ctx: Ctx,
)
```

## password-input

Password input with show/hide eye toggle and optional 4-segment strength meter.

Install with `npx blokd-ui add password-input`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/password-input`: `PasswordInput`.

Minimal TSX usage

```tsx
import { PasswordInput } from './ui/component/password-input';

<PasswordInput />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/password-input.tsx)

API contracts

```ts
export function* PasswordInput(
  props: {
    id?: string;
    label?: string;
    value?: string;
    defaultValue?: string;
    placeholder?: string;
    showStrength?: boolean;
    error?: string | null;
    onChange?: (val: string) => void;
    class?: string;
  },
  ctx: Ctx,
)
```

## phone-input

International dial-code selector paired with a national telephone input.

Install with `npx blokd-ui add phone-input`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/phone-input`: `PhoneInput`.

Minimal TSX usage

```tsx
import { PhoneInput } from './ui/component/phone-input';

<PhoneInput />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/phone-input.tsx)

API contracts

```ts
export function* PhoneInput(
  props: {
    label?: string;
    value?: string;
    defaultCountry?: string;
    placeholder?: string;
    onChange?: (e164: string) => void;
    class?: string;
  },
  ctx: Ctx,
)
```

## popover

Viewport-clamped opaque overlays built on the native HTML Popover API with light-dismiss, shortcuts, and destructive items.

Install with `npx blokd-ui add popover`. Direct registry dependencies: theme, button, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/popover`: `Popover`, `MenuItem`, `DropdownMenu`.

Minimal TSX usage

```tsx
import { Popover } from './ui/component/popover';

<Popover id="test-popover" />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/popover.tsx) · [button-group.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/button-group.tsx#L58) · [dropdown-menu.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/dropdown-menu.tsx#L20) · [popover.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/popover.tsx#L19)

API contracts

```ts
export function Popover({
  id,
  mode = 'auto',
  align = 'start',
  onToggle,
  class: extraClass,
  children,
}: {
  id: string;
  mode?: 'auto' | 'manual';
  align?: 'start' | 'end';
  onToggle?: (e: any) => void;
  class?: string;
  children?: View;
})

export interface MenuItem {
  id: string;
  label: string;
  shortcut?: string;
  danger?: boolean;
  separatorBefore?: boolean;
  onSelect: () => void;
}

export function DropdownMenu({
  label,
  variant = 'outline',
  align = 'start',
  items,
}: {
  label: string;
  variant?: ButtonVariant;
  align?: 'start' | 'end';
  items: readonly MenuItem[];
})
```

## portal-primitive

Owner-document-aware DOM portal with SSR purity and zero-orphan unmount cleanup (PR-05).

Install with `npx blokd-ui add portal-primitive`. Direct registry dependencies: context-primitive. Direct npm dependencies: none.

Exports from `./ui/primitive/portal`: `PortalProps`, `Portal`.

Minimal TSX usage

```tsx
import { Portal } from './ui/primitive/portal';

(
    <Portal>
      <div>Portaled</div>
    </Portal>
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/primitive/portal.tsx) · [floating-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/floating-primitive.tsx#L59) · [portal-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/portal-primitive.tsx#L38)

API contracts

```ts
export interface PortalProps {
  /** Custom target container (defaults to `ownerDocument.body` on the client) */
  container?: Element | DocumentFragment | null;
  /** Render inline in place without portaling (useful for non-portaled modes or tests) */
  disabled?: boolean;
  /** Optional logical owner ID linking a portaled child overlay to its parent dismissable layer */
  ownerId?: string;
  children?: View;
}

export function* Portal(props: PortalProps, ctx: Ctx<PortalProps>)
```

## presence-primitive

Enter/exit CSS animation and transition coordination with reduced-motion and rapid-toggle cleanup (PR-04).

Install with `npx blokd-ui add presence-primitive`. Direct registry dependencies: none. Direct npm dependencies: none.

Exports from `./ui/primitive/presence`: `PresencePhase`, `observeExitAnimation`, `PresenceRenderState`, `PresenceProps`, `Presence`.

Minimal TSX usage

```tsx
import { Presence } from './ui/primitive/presence';

(
    <Presence present>{({ phase }) => <div data-phase={phase}>Present</div>}</Presence>
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/primitive/presence.tsx) · [presence-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/presence-primitive.tsx#L25)

API contracts

```ts
export type PresencePhase = 'mounted' | 'exiting' | 'unmounted';

export function observeExitAnimation(
  el: HTMLElement | null,
  onComplete: () => void,
  fallbackMs = 320,
): () => void

export interface PresenceRenderState {
  readonly phase: PresencePhase;
  readonly isPresent: boolean;
  readonly ref: (el: HTMLElement | null) => void;
}

export interface PresenceProps {
  present: boolean;
  forceMount?: boolean;
  exitTimeoutMs?: number;
  onExitComplete?: () => void;
  children: View | ((state: PresenceRenderState) => View);
}

export function* Presence(props: PresenceProps, ctx: Ctx<PresenceProps>)
```

## primitives

Complete barrel export of all headless Blokd UI primitives (PR-01 through PR-12).

Install with `npx blokd-ui add primitives`. Direct registry dependencies: slot-primitive, context-primitive, controllable-primitive, presence-primitive, portal-primitive, dismissable-layer-primitive, focus-scope-primitive, scroll-lock-primitive, roving-focus-primitive, floating-primitive, form-control-primitive, a11y-primitive, label-primitive, separator-primitive, toggle-primitive. Direct npm dependencies: none.

Exports from `./ui/primitive/index`: re-exported barrel.

Minimal TSX usage

```tsx
import { IdScopeProvider } from './ui/primitive/index';

(
    <IdScopeProvider prefix="all">
      <LabelPrimitive>All primitives</LabelPrimitive>
    </IdScopeProvider>
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/primitive/index.ts)

API contracts

```ts
export * from './slot';

export * from './context';

export * from './controllable';

export * from './presence';

export * from './portal';

export * from './dismissable-layer';

export * from './focus-scope';

export * from './scroll-lock';

export * from './roving-focus';

export * from './floating';

export * from './form-control';

export * from './a11y';

export * from './label';

export * from './separator';

export * from './toggle';
```

## progress

Determinate/indeterminate linear Progress bar, native SVG ProgressRing, and pulse Skeleton placeholders for async function*.

Install with `npx blokd-ui add progress`. Direct registry dependencies: theme, skeleton. Direct npm dependencies: none.

Exports from `./ui/component/progress`: `Progress`, `ProgressRing`, `Skeleton`.

Minimal TSX usage

```tsx
import { Progress } from './ui/component/progress';

<Progress value={64} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/progress.tsx) · [progress.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/progress.tsx#L12) · [skeleton.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/skeleton.tsx#L14)

API contracts

```ts
export function Progress({
  value,
  max = 100,
  label,
  showValue = false,
  class: extraClass,
}: {
  value?: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  class?: string;
})

export function ProgressRing({
  value,
  size = 52,
  strokeWidth = 5,
  showLabel = true,
  label = 'Progress',
  class: extraClass,
}: {
  value: number;
  size?: number;
  strokeWidth?: number;
  showLabel?: boolean;
  label?: string;
  class?: string;
})

export function Skeleton({
  width = '100%',
  height = '1rem',
  shape = 'rect',
  class: extraClass,
}: {
  width?: string;
  height?: string;
  shape?: 'rect' | 'pill' | 'circle';
  class?: string;
})
```

## prompt-input

Multi-line AI prompt composer with Enter-to-send, Shift+Enter newline, attachment slot, and stop button.

Install with `npx blokd-ui add prompt-input`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/prompt-input`: `PromptInput`.

Minimal TSX usage

```tsx
import { PromptInput } from './ui/component/prompt-input';

<PromptInput />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/prompt-input.tsx)

API contracts

```ts
export function* PromptInput(
  props: {
    value?: string;
    placeholder?: string;
    streaming?: boolean;
    disabled?: boolean;
    leading?: View;
    onAttach?: () => void;
    onChange?: (val: string) => void;
    onSubmit?: (prompt: string) => void;
    onStop?: () => void;
    class?: string;
  },
  ctx: Ctx,
)
```

## prose

Clean typographic rhythm for documentation, changelogs, and long-form content plus semantic Text helper.

Install with `npx blokd-ui add prose`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/prose`: `Prose`, `Text`.

Minimal TSX usage

```tsx
import { Prose } from './ui/component/prose';

<Prose />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/prose.tsx)

API contracts

```ts
export function Prose(props: { class?: string; children?: View })

export function Text({
  size = 'sm',
  tone = 'default',
  weight,
  class: extraClass,
  children,
}: {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  tone?: 'default' | 'muted' | 'subtle' | 'primary' | 'danger';
  weight?: 400 | 500 | 600 | 700;
  class?: string;
  children?: View;
})
```

## radio-group

Accessible single-choice radio group with roving arrow-key navigation and hidden native form input support.

Install with `npx blokd-ui add radio-group`. Direct registry dependencies: theme, context-primitive, controllable-primitive, form-control-primitive, roving-focus-primitive. Direct npm dependencies: none.

Exports from `./ui/component/radio-group`: `RadioGroupOption`, `RadioGroupProps`, `RadioGroup`, `RadioGroupItemProps`, `RadioGroupItem`.

Minimal TSX usage

```tsx
import { RadioGroup } from './ui/component/radio-group';

(
    <RadioGroup defaultValue="a">
      <RadioGroupItem value="a" label="Option A" />
      <RadioGroupItem value="b" label="Option B" />
    </RadioGroup>
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/radio-group.tsx) · [radio-group.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/radio-group.tsx#L15)

API contracts

```ts
export interface RadioGroupOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onChange?: (value: string) => void;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  orientation?: 'vertical' | 'horizontal';
  dir?: 'ltr' | 'rtl';
  loop?: boolean;
  options?: readonly RadioGroupOption[];
  class?: string;
  className?: string;
  children?: View;
  [attribute: string]: unknown;
}

export function* RadioGroup(props: RadioGroupProps, ctx: Ctx<RadioGroupProps>)

export interface RadioGroupItemProps {
  value: string;
  id?: string;
  label?: string;
  description?: string;
  disabled?: boolean;
  class?: string;
  className?: string;
  [attribute: string]: unknown;
}

export function RadioGroupItem(props: RadioGroupItemProps): View
```

## range-slider

Dual-thumb min/max range slider with live range badge and filled track.

Install with `npx blokd-ui add range-slider`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/range-slider`: `RangeSlider`.

Minimal TSX usage

```tsx
import { RangeSlider } from './ui/component/range-slider';

<RangeSlider />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/range-slider.tsx)

API contracts

```ts
export function* RangeSlider(
  props: {
    label?: string;
    value?: readonly [number, number];
    defaultValue?: readonly [number, number];
    min?: number;
    max?: number;
    step?: number;
    unit?: string;
    onChange?: (range: [number, number]) => void;
    class?: string;
  },
  ctx: Ctx,
)
```

## rating

Interactive and readonly star rating control with hover preview and keyboard arrow support.

Install with `npx blokd-ui add rating`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/rating`: `Rating`.

Minimal TSX usage

```tsx
import { Rating } from './ui/component/rating';

<Rating />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/rating.tsx)

API contracts

```ts
export function* Rating(
  props: {
    value?: number;
    defaultValue?: number;
    max?: number;
    size?: number;
    readOnly?: boolean;
    showValue?: boolean;
    label?: string;
    onChange?: (rating: number) => void;
    class?: string;
  },
  ctx: Ctx,
)
```

## reasoning-block

Collapsible chain-of-thought disclosure block with duration label.

Install with `npx blokd-ui add reasoning-block`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/reasoning-block`: `ReasoningBlock`.

Minimal TSX usage

```tsx
import { ReasoningBlock } from './ui/component/reasoning-block';

<ReasoningBlock />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/reasoning-block.tsx)

API contracts

```ts
export function ReasoningBlock({
  label = 'Thought process',
  durationLabel,
  defaultOpen = false,
  class: extraClass,
  children,
}: {
  label?: string;
  durationLabel?: string;
  defaultOpen?: boolean;
  class?: string;
  children?: View;
})
```

## resizable

Pointer- and keyboard-accessible split-pane layout (horizontal/vertical) with drag handle.

Install with `npx blokd-ui add resizable`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/resizable`: `ResizableSplit`, `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle`.

Minimal TSX usage

```tsx
import { ResizableSplit } from './ui/component/resizable';

<ResizableSplit first="Left" second="Right" />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/resizable.tsx) · [resizable.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/resizable.tsx#L21)

API contracts

```ts
export function* ResizableSplit(
  props: {
    direction?: 'horizontal' | 'vertical';
    defaultSplit?: number;
    min?: number;
    max?: number;
    height?: string;
    /** Optional client-only `localStorage` persistence key (read after hydration to prevent SSR shift). */
    storageKey?: string;
    /** Automatically stack horizontal panes vertically on mobile (< 640px). Default: true. */
    stackOnMobile?: boolean;
    first: View;
    second: View;
    onResize?: (pct: number) => void;
    class?: string;
    className?: string;
  },
  ctx: Ctx,
)

export const ResizablePanelGroup = ResizableSplit;

export function ResizablePanel({
  children,
  class: c,
  className,
}: {
  children?: View;
  class?: string;
  className?: string;
})

export function ResizableHandle()
```

## roving-focus-primitive

Single-tab-stop roving tabindex with disabled skip, RTL arrow mirroring, typeahead, and mutation recovery (PR-09).

Install with `npx blokd-ui add roving-focus-primitive`. Direct registry dependencies: focus-scope-primitive. Direct npm dependencies: none.

Exports from `./ui/primitive/roving-focus`: `RovingOrientation`, `RovingFocusOptions`, `rovingFocus`.

Minimal TSX usage

```tsx
import { rovingFocus } from './ui/primitive/roving-focus';

{
    const dispose = rovingFocus(() => null);
    dispose();
    return <div>Roving</div>;
  }
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/primitive/roving-focus.ts) · [roving-focus-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/roving-focus-primitive.tsx#L42)

API contracts

```ts
export type RovingOrientation = 'horizontal' | 'vertical' | 'both';

export interface RovingFocusOptions {
  /** Selector for candidate items inside `container` (default `'[data-roving-item]'`) */
  itemSelector?: string;
  /** Arrow navigation axis (default `'horizontal'`) */
  orientation?: RovingOrientation;
  /** Explicit reading direction or reactive getter (auto-detected from `dir` attribute when omitted) */
  dir?: 'ltr' | 'rtl' | (() => 'ltr' | 'rtl');
  /** Wrap around from last -> first and first -> last (default `true`) */
  loop?: boolean;
  /** Enable character typeahead focus jumping (default `true`) */
  typeahead?: boolean;
  /** Optional initial active element or selector/predicate */
  getInitialStop?: (items: HTMLElement[]) => HTMLElement | null | undefined;
  /** Invoked whenever the active tabbable stop changes */
  onTabStopChange?: (element: HTMLElement) => void;
}

export function rovingFocus(
  getContainer: () => HTMLElement | null,
  options: RovingFocusOptions = {},
): () => void
```

## scroll-area

Styled thin-scrollbar overflow container with vertical, horizontal, or 2D scrolling.

Install with `npx blokd-ui add scroll-area`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/scroll-area`: `ScrollArea`.

Minimal TSX usage

```tsx
import { ScrollArea } from './ui/component/scroll-area';

<ScrollArea />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/scroll-area.tsx) · [scroll-area.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/scroll-area.tsx#L18)

API contracts

```ts
export function ScrollArea({
  maxHeight = '260px',
  orientation = 'vertical',
  bordered = false,
  class: extraClass,
  children,
}: {
  maxHeight?: string;
  orientation?: 'vertical' | 'horizontal' | 'both';
  bordered?: boolean;
  class?: string;
  children?: View;
})
```

## scroll-lock-primitive

Reference-counted body scroll lock and background sibling inert/aria-hidden isolation (PR-08).

Install with `npx blokd-ui add scroll-lock-primitive`. Direct registry dependencies: none. Direct npm dependencies: none.

Exports from `./ui/primitive/scroll-lock`: `lockBodyScroll`, `getScrollLockCount`, `isolateModalOthers`, `getInertCount`.

Minimal TSX usage

```tsx
import { lockBodyScroll } from './ui/primitive/scroll-lock';

{
    const dispose = lockBodyScroll();
    dispose();
    return <div>Lock</div>;
  }
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/primitive/scroll-lock.ts) · [scroll-lock-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/scroll-lock-primitive.tsx#L23)

API contracts

```ts
export function lockBodyScroll(doc: Document | undefined = globalThis.document): () => void

export function getScrollLockCount(doc: Document | undefined = globalThis.document): number

export function isolateModalOthers(
  keepElements: readonly (Element | null | undefined)[],
  doc: Document | undefined = globalThis.document,
): () => void

export function getInertCount(el: Element): number
```

## search-input

Search input with leading magnifier, animated loading spinner, clear button, and shortcut hint.

Install with `npx blokd-ui add search-input`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/search-input`: `SearchInput`.

Minimal TSX usage

```tsx
import { SearchInput } from './ui/component/search-input';

<SearchInput />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/search-input.tsx)

API contracts

```ts
export function* SearchInput(
  props: {
    value?: string;
    defaultValue?: string;
    placeholder?: string;
    loading?: boolean;
    shortcutHint?: string;
    onChange?: (val: string) => void;
    onSubmit?: (val: string) => void;
    class?: string;
  },
  ctx: Ctx,
)
```

## section-header

Hairline-bordered section heading with title, description, and right-aligned action slot.

Install with `npx blokd-ui add section-header`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/section-header`: `SectionHeader`.

Minimal TSX usage

```tsx
import { SectionHeader } from './ui/component/section-header';

<SectionHeader title="Title" />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/section-header.tsx)

API contracts

```ts
export function SectionHeader({
  title,
  description,
  actions,
  class: extraClass,
}: {
  title: string;
  description?: string;
  actions?: View;
  class?: string;
})
```

## segmented-control

Compact radio segmented switcher (e.g., Day/Week/Month) with optional full-width layout.

Install with `npx blokd-ui add segmented-control`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/segmented-control`: `SegmentedControl`.

Minimal TSX usage

```tsx
import { SegmentedControl } from './ui/component/segmented-control';

(
    <SegmentedControl
      options={[
        { value: 'en', label: 'English' },
        { value: 'es', label: 'Spanish' },
      ]}
    />
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/segmented-control.tsx)

API contracts

```ts
export function* SegmentedControl(
  props: {
    options: readonly { value: string; label: string; disabled?: boolean }[];
    value?: string;
    defaultValue?: string;
    fullWidth?: boolean;
    label?: string;
    onChange?: (val: string) => void;
    class?: string;
  },
  ctx: Ctx,
)
```

## select

Mobile-friendly searchable Select / combobox with viewport-clamped opaque Popover dropdown, native FormData association, Lucide indicators, and keyboard nav.

Install with `npx blokd-ui add select`. Direct registry dependencies: theme, icon, form-control-primitive. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/select`: `SelectOption`, `Select`.

Minimal TSX usage

```tsx
import { Select } from './ui/component/select';

(
    <Select
      options={[
        { value: 'en', label: 'English' },
        { value: 'es', label: 'Spanish' },
      ]}
    />
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/select.tsx) · [select.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/select.tsx#L12)

API contracts

```ts
export interface SelectOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export function* Select(
  props: {
    options: readonly SelectOption[];
    value?: string;
    defaultValue?: string;
    name?: string;
    required?: boolean;
    form?: string;
    onChange?: (value: string) => void;
    label?: string;
    placeholder?: string;
    searchable?: boolean;
    searchPlaceholder?: string;
    hint?: string;
    error?: string | null;
    disabled?: boolean;
    class?: string;
    className?: string;
  },
  ctx: Ctx,
)
```

## separator

Horizontal or vertical 1px hairline divider with optional centered text label.

Install with `npx blokd-ui add separator`. Direct registry dependencies: theme, separator-primitive. Direct npm dependencies: none.

Exports from `./ui/component/separator`: `Separator`.

Minimal TSX usage

```tsx
import { Separator } from './ui/component/separator';

<Separator />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/separator.tsx) · [scroll-area.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/scroll-area.tsx#L22) · [separator.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/separator.tsx#L15)

API contracts

```ts
export function Separator({
  orientation = 'horizontal',
  label,
  decorative = true,
  class: extraClass,
}: {
  orientation?: 'horizontal' | 'vertical';
  label?: string;
  decorative?: boolean;
  class?: string;
})
```

## separator-primitive

Unstyled separator with native accessibility semantics.

Install with `npx blokd-ui add separator-primitive`. Direct registry dependencies: slot-primitive. Direct npm dependencies: none.

Exports from `./ui/primitive/separator`: `SeparatorPrimitiveProps`, `SeparatorPrimitive`.

Minimal TSX usage

```tsx
import { SeparatorPrimitive } from './ui/primitive/separator';

<SeparatorPrimitive />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/primitive/separator.tsx) · [separator-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/separator-primitive.tsx#L16)

API contracts

```ts
export interface SeparatorPrimitiveProps {
  orientation?: 'horizontal' | 'vertical';
  decorative?: boolean;
  asChild?: boolean;
  class?: string;
  className?: string;
  children?: View;
  [attribute: string]: unknown;
}

export function SeparatorPrimitive({
  orientation = 'horizontal',
  decorative = false,
  asChild,
  children,
  ...attributes
}: SeparatorPrimitiveProps): View
```

## sheet

Opaque slide-over Sheet & mobile bottom drawer built on native <dialog> with cross-browser backdrop dismiss and safe-area padding.

Install with `npx blokd-ui add sheet`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/sheet`: `SheetSide`, `Sheet`.

Minimal TSX usage

```tsx
import { Sheet } from './ui/component/sheet';

<Sheet />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/sheet.tsx) · [sheet.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/sheet.tsx#L15)

API contracts

```ts
export type SheetSide = 'top' | 'right' | 'bottom' | 'left';

export function Sheet({
  id,
  open,
  side = 'right',
  title,
  description,
  footer,
  onClose,
  class: extraClass,
  children,
}: {
  id?: string;
  open?: any;
  side?: SheetSide;
  title?: string;
  description?: string;
  footer?: View;
  onClose?: () => void;
  class?: string;
  children?: View;
})
```

## sidebar

Collapsible application sidebar layout with mobile Sheet drawer, keyboard shortcut (Ctrl/Cmd+B), and state persistence.

Install with `npx blokd-ui add sidebar`. Direct registry dependencies: theme, button, icon, sheet, sidebar-nav, context-primitive, controllable-primitive. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/sidebar`: `SidebarNav`, `SidebarNavGroup`, `SidebarContextValue`, `useSidebar`, `SidebarProvider`, `Sidebar`, `SidebarTrigger`, `SidebarInset`, `SidebarHeader`, `SidebarContent`, `SidebarFooter`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarMenu`, `SidebarMenuItem`, `SidebarMenuButton`.

Minimal TSX usage

```tsx
import { SidebarProvider } from './ui/component/sidebar';

(
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>Nav</SidebarContent>
      </Sidebar>
      <SidebarInset>Main</SidebarInset>
    </SidebarProvider>
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/sidebar.tsx) · [sidebar.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/sidebar.tsx#L36)

API contracts

```ts
export { SidebarNav, type SidebarNavGroup };

export interface SidebarContextValue {
  open: () => boolean;
  setOpen: (next: boolean) => void;
  openMobile: () => boolean;
  setOpenMobile: (next: boolean) => void;
  isMobile: () => boolean;
  toggleSidebar: () => void;
  state: () => 'expanded' | 'collapsed';
}

export { useSidebar };

export function* SidebarProvider(
  props: {
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Optional client-only persistence key (never read during SSR to prevent hydration mismatch). */
    storageKey?: string;
    class?: string;
    className?: string;
    children?: View;
  },
  ctx: Ctx,
)

export function Sidebar({
  side = 'left',
  class: cls,
  className,
  children,
}: {
  side?: 'left' | 'right';
  class?: string;
  className?: string;
  children?: View;
})

export function SidebarTrigger({
  class: cls,
  className,
  onClick,
}: {
  class?: string;
  className?: string;
  onClick?: (e: MouseEvent) => void;
})

export function SidebarInset({
  class: cls,
  className,
  children,
}: {
  class?: string;
  className?: string;
  children?: View;
})

export function SidebarHeader({ children }: { children?: View })

export function SidebarContent({ children }: { children?: View })

export function SidebarFooter({ children }: { children?: View })

export function SidebarGroup({ children }: { children?: View })

export function SidebarGroupLabel({ children }: { children?: View })

export function SidebarMenu({ children }: { children?: View })

export function SidebarMenuItem({ children }: { children?: View })

export function SidebarMenuButton({
  href,
  isActive = false,
  onClick,
  children,
}: {
  href?: string;
  isActive?: boolean;
  onClick?: (e: MouseEvent) => void;
  children?: View;
})
```

## sidebar-nav

Collapsible grouped sidebar navigation sections with active indicators and badge slots.

Install with `npx blokd-ui add sidebar-nav`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/sidebar-nav`: `SidebarNavGroup`, `SidebarNav`.

Minimal TSX usage

```tsx
import { SidebarNav } from './ui/component/sidebar-nav';

(
    <SidebarNav
      groups={[{ id: 'docs', label: 'Docs', items: [{ label: 'Guide', href: '/guide' }] }]}
    />
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/sidebar-nav.tsx)

API contracts

```ts
export interface SidebarNavGroup {
  id: string;
  label: string;
  defaultOpen?: boolean;
  items: readonly {
    label: string;
    href: string;
    icon?: LucideIconInput;
    badge?: View;
    active?: boolean;
  }[];
}

export function* SidebarNav(
  props: {
    groups: readonly SidebarNavGroup[];
    class?: string;
  },
  ctx: Ctx,
)
```

## site-menu

Compact navigation popover with native links, optional icons, a current-page marker, and a reduced-motion-aware trigger.

Install with `npx blokd-ui add site-menu`. Direct registry dependencies: theme, icon, popover. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/site-menu`: `SiteMenu`.

Minimal TSX usage

```tsx
import { SiteMenu } from './ui/component/site-menu';

<SiteMenu id="site-links" links={[{ label: 'Notes', href: '/notes/' }]} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/site-menu.tsx)

API contracts

```ts
export function SiteMenu({
  id,
  label = 'Site menu',
  links,
}: {
  id: string;
  label?: string;
  links: readonly { href: string; label: string; icon?: LucideIconInput; current?: boolean }[];
})
```

## skeleton

Animated loading placeholder that respects reduced motion.

Install with `npx blokd-ui add skeleton`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/skeleton`: `Skeleton`.

Minimal TSX usage

```tsx
import { Skeleton } from './ui/component/skeleton';

<Skeleton />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/skeleton.tsx) · [skeleton.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/skeleton.tsx#L14)

API contracts

```ts
export function Skeleton({
  class: extraClass,
  ...attributes
}: {
  class?: string;
  [attribute: string]: unknown;
})
```

## slider

Accessible tactile range slider with dynamic filled track, live value badge, adaptive thumb geometry, and optional marks.

Install with `npx blokd-ui add slider`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/slider`: `Slider`.

Minimal TSX usage

```tsx
import { Slider } from './ui/component/slider';

<Slider />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/slider.tsx) · [slider.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/slider.tsx#L12)

API contracts

```ts
export function* Slider(
  props: {
    id?: string;
    name?: string;
    label?: string;
    value?: number;
    defaultValue?: number;
    min?: number;
    max?: number;
    step?: number;
    unit?: string;
    orientation?: 'horizontal' | 'vertical';
    showMarks?: boolean;
    disabled?: boolean;
    onChange?: (value: number) => void;
    onValueChange?: (value: number[]) => void;
    class?: string;
    className?: string;
  },
  ctx: Ctx,
)
```

## slot-primitive

Headless event, class, style, ref, and single-child asChild composition helpers (PR-01).

Install with `npx blokd-ui add slot-primitive`. Direct registry dependencies: none. Direct npm dependencies: none.

Exports from `./ui/primitive/slot`: `ClassValue`, `cn`, `ComposeEventOptions`, `composeEventHandlers`, `RefCallback`, `composeRefs`, `mergeProps`, `SlotRenderFn`, `SlotProps`, `Slot`.

Minimal TSX usage

```tsx
import { Slot } from './ui/primitive/slot';

(
    <Slot data-slot="trigger">{(slotProps) => <button {...slotProps}>Open</button>}</Slot>
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/primitive/slot.tsx) · [slot-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/slot-primitive.tsx#L14)

API contracts

```ts
export type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | readonly ClassValue[]
  | Record<string, unknown>;

export function cn(...inputs: readonly ClassValue[]): string

export interface ComposeEventOptions {
  /** Skip internal handler when `event.defaultPrevented` is true (default: `true`) */
  checkForDefaultPrevented?: boolean;
}

export function composeEventHandlers<E extends Event = Event>(
  userHandler: ((event: E) => unknown) | undefined,
  internalHandler: ((event: E) => unknown) | undefined,
  options: ComposeEventOptions = {},
): (event: E) => unknown

export type RefCallback<T extends Element = Element> = ((el: T | null) => void) | undefined;

export function composeRefs<T extends Element = Element>(
  ...refs: readonly RefCallback<T>[]
): ((el: T | null) => void) | undefined

export function mergeProps(
  slotProps: Record<string, any>,
  childProps: Record<string, any>,
): Record<string, any>

export type SlotRenderFn = (slotProps: Record<string, any>) => View;

export interface SlotProps {
  children?: View | SlotRenderFn;
  class?: string;
  className?: string;
  style?: string | Record<string, string | number | undefined>;
  ref?: RefCallback<any>;
  [attribute: string]: any;
}

export function Slot(props: SlotProps): View
```

## sonner

Shadcn-compatible toast alias over blokd-ui's SSR-safe Toaster, toast() helper, and ToastAction.

Install with `npx blokd-ui add sonner`. Direct registry dependencies: theme, toast. Direct npm dependencies: none.

Exports from `./ui/component/sonner`: `Toaster`, `dismissToast`, `showToast`, `toast`, `ToastAction`, `ToastItem`, `ToastTone`.

Minimal TSX usage

```tsx
import { Toaster } from './ui/component/sonner';

<SonnerToaster />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/sonner.tsx) · [sonner.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/sonner.tsx#L13) · [toast.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/toast.tsx#L16)

API contracts

```ts
export {
  Toaster,
  dismissToast,
  showToast,
  toast,
  type ToastAction,
  type ToastItem,
  type ToastTone,
} from './toast';
```

## sparkline

Compact inline SVG trend sparkline for table cells and compact KPI badges.

Install with `npx blokd-ui add sparkline`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/sparkline`: `Sparkline`.

Minimal TSX usage

```tsx
import { Sparkline } from './ui/component/sparkline';

<Sparkline values={[3, 5, 4, 8]} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/sparkline.tsx)

API contracts

```ts
export function Sparkline({
  values,
  width = 88,
  height = 24,
  tone = 'primary',
  class: extraClass,
}: {
  values: readonly number[];
  width?: number;
  height?: number;
  tone?: 'primary' | 'success' | 'warning' | 'danger';
  class?: string;
})
```

## spinner

Accessible SVG Spinner (xs/sm/md/lg) and container-scoped LoadingOverlay scrim.

Install with `npx blokd-ui add spinner`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/spinner`: `Spinner`, `LoadingOverlay`.

Minimal TSX usage

```tsx
import { Spinner } from './ui/component/spinner';

<Spinner />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/spinner.tsx) · [spinner.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/spinner.tsx#L14)

API contracts

```ts
export function Spinner({
  size = 'sm',
  label,
  decorative = false,
  class: extraClass,
  className,
}: {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  label?: string;
  decorative?: boolean;
  class?: string;
  className?: string;
})

export function LoadingOverlay({
  loading,
  label = 'Loading…',
  class: extraClass,
  children,
}: {
  loading: boolean;
  label?: string;
  class?: string;
  children?: View;
})
```

## stat-card

KPI metric card with tabular numerals, trend delta badge, optional inline SVG sparkline, and responsive StatGrid.

Install with `npx blokd-ui add stat-card`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/stat-card`: `StatCard`, `StatGrid`.

Minimal TSX usage

```tsx
import { StatCard } from './ui/component/stat-card';

<StatCard label="Count" value={0} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/stat-card.tsx)

API contracts

```ts
export function StatCard({
  label,
  value,
  delta,
  trend = 'neutral',
  description,
  icon,
  sparkline,
  class: extraClass,
}: {
  label: string;
  value: string | number;
  delta?: string;
  trend?: 'up' | 'down' | 'neutral';
  description?: string;
  icon?: LucideIconInput;
  sparkline?: readonly number[];
  class?: string;
})

export function StatGrid(props: { class?: string; children?: View })
```

## status-dot

Pulsing live operational status dot and multi-day service uptime bar strip.

Install with `npx blokd-ui add status-dot`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/status-dot`: `StatusDot`, `UptimeBar`.

Minimal TSX usage

```tsx
import { StatusDot } from './ui/component/status-dot';

<StatusDot />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/status-dot.tsx)

API contracts

```ts
export function StatusDot({
  status = 'operational',
  label,
  pulse = true,
  class: extraClass,
}: {
  status?: 'operational' | 'degraded' | 'outage' | 'idle';
  label?: string;
  pulse?: boolean;
  class?: string;
})

export function UptimeBar({
  name,
  uptimePct = '99.98%',
  days,
  class: extraClass,
}: {
  name: string;
  uptimePct?: string;
  days: readonly { label: string; status: 'operational' | 'degraded' | 'outage' | 'empty' }[];
  class?: string;
})
```

## stepper

Responsive multi-step progress indicator plus Blokd-native yield* runWizard() generator flow.

Install with `npx blokd-ui add stepper`. Direct registry dependencies: theme, icon, button. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/stepper`: `StepItem`, `Stepper`, `WizardStepDef`, `runWizard`.

Minimal TSX usage

```tsx
import { Stepper } from './ui/component/stepper';

<Stepper steps={[{ id: 'review', title: 'Review' }]} currentStep={0} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/stepper.tsx)

API contracts

```ts
export interface StepItem {
  id: string;
  title: string;
  description?: string;
}

export function Stepper({
  steps,
  currentStep,
  onStepClick,
  class: extraClass,
}: {
  steps: readonly StepItem[];
  currentStep: number;
  onStepClick?: (index: number) => void;
  class?: string;
})

export interface WizardStepDef<TState> {
  id: string;
  title: string;
  description?: string;
  render: (state: TState, update: (patch: Partial<TState>) => void) => View;
  canProceed?: (state: TState) => boolean;
}

export function* runWizard<TState extends Record<string, any>>(
  steps: readonly WizardStepDef<TState>[],
  initial: TState,
  opts: { finishLabel?: string; cancelLabel?: string } = {},
): Generator<View, TState | null, any>
```

## sticky-bar

Bottom-pinned floating bar for unsaved-changes prompts or bulk-selection actions with safe-area padding.

Install with `npx blokd-ui add sticky-bar`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/sticky-bar`: `StickyActionBar`.

Minimal TSX usage

```tsx
import { StickyActionBar } from './ui/component/sticky-bar';

<StickyActionBar message="Saved" />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/sticky-bar.tsx)

API contracts

```ts
export function StickyActionBar({
  open = true,
  message,
  actions,
  class: extraClass,
}: {
  open?: boolean;
  message: View;
  actions?: View;
  class?: string;
})
```

## streaming-text

Progressive live token stream renderer with blinking cursor caret.

Install with `npx blokd-ui add streaming-text`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/streaming-text`: `StreamingText`.

Minimal TSX usage

```tsx
import { StreamingText } from './ui/component/streaming-text';

<StreamingText text="Text" />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/streaming-text.tsx)

API contracts

```ts
export function StreamingText({
  text,
  streaming = false,
  class: extraClass,
}: {
  text: string;
  streaming?: boolean;
  class?: string;
})
```

## suggestion-chips

Starter prompt and quick-reply pill chips for AI interfaces.

Install with `npx blokd-ui add suggestion-chips`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/suggestion-chips`: `SuggestionChips`.

Minimal TSX usage

```tsx
import { SuggestionChips } from './ui/component/suggestion-chips';

(
    <SuggestionChips prompts={['Summarize this']} onSelect={(prompt) => console.log(prompt)} />
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/suggestion-chips.tsx)

API contracts

```ts
export function SuggestionChips({
  prompts,
  onSelect,
  class: extraClass,
}: {
  prompts: readonly string[];
  onSelect: (prompt: string) => void;
  class?: string;
})
```

## switch

Clean pill toggle switch with smooth spring thumb slide, role='switch', native FormData association, and controlled/uncontrolled support.

Install with `npx blokd-ui add switch`. Direct registry dependencies: theme, controllable-primitive, form-control-primitive. Direct npm dependencies: none.

Exports from `./ui/component/switch`: `Switch`.

Minimal TSX usage

```tsx
import { Switch } from './ui/component/switch';

<Switch label="Email updates" />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/switch.tsx) · [switch.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/switch.tsx#L12)

API contracts

```ts
export function* Switch(
  props: {
    checked?: boolean;
    defaultChecked?: boolean;
    name?: string;
    value?: string;
    required?: boolean;
    form?: string;
    label?: string;
    description?: string;
    disabled?: boolean;
    onChange?: (checked: boolean) => void;
    class?: string;
    className?: string;
  },
  ctx: Ctx,
)
```

## table

Responsive native table with caption, header, body, footer, rows and numeric cells.

Install with `npx blokd-ui add table`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/table`: `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`.

Minimal TSX usage

```tsx
import { Table } from './ui/component/table';

<Table />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/table.tsx) · [table.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/table.tsx#L25)

API contracts

```ts
export function Table({ children, ...attributes }: Part)

export function TableHeader({ children, ...props }: Part)

export function TableBody({ children, ...props }: Part)

export function TableFooter({ children, ...props }: Part)

export function TableRow({ children, ...props }: Part)

export function TableHead({
  numeric,
  scope = 'col',
  children,
  class: cls,
  ...props
}: Part & { numeric?: boolean; scope?: 'col' | 'row' | 'colgroup' | 'rowgroup' })

export function TableCell({
  numeric,
  children,
  class: cls,
  ...props
}: Part & { numeric?: boolean })

export function TableCaption({ children, ...props }: Part)
```

## tabs

Accessible Tabs supporting both segmented pill and underline styles with ArrowLeft/ArrowRight/Home/End keyboard focus management.

Install with `npx blokd-ui add tabs`. Direct registry dependencies: theme, context-primitive, controllable-primitive, roving-focus-primitive. Direct npm dependencies: none.

Exports from `./ui/component/tabs`: `TabItem`, `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`.

Minimal TSX usage

```tsx
import { Tabs } from './ui/component/tabs';

<Tabs items={[{ id: 'summary', label: 'Summary', content: 'Monthly totals' }]} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/tabs.tsx) · [tabs.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/tabs.tsx#L14)

API contracts

```ts
export interface TabItem {
  id: string;
  label: string;
  disabled?: boolean;
  content: View | (() => View);
}

export function* Tabs(
  props: {
    items?: readonly TabItem[];
    variant?: 'segmented' | 'underline';
    orientation?: 'horizontal' | 'vertical';
    activationMode?: 'automatic' | 'manual';
    dir?: 'ltr' | 'rtl';
    value?: string;
    defaultValue?: string;
    label?: string;
    onChange?: (id: string) => void;
    onValueChange?: (id: string) => void;
    class?: string;
    className?: string;
    children?: View;
  },
  ctx: Ctx,
)

export function* TabsList(
  props: {
    label?: string;
    class?: string;
    className?: string;
    children?: View;
  },
  ctx: Ctx,
)

export function TabsTrigger(props: {
  value: string;
  disabled?: boolean;
  class?: string;
  className?: string;
  children?: View;
})

export function TabsContent(props: {
  value: string;
  forceMount?: boolean;
  class?: string;
  className?: string;
  children?: View;
})
```

## tag-input

Multi-chip tag entry field with Enter/comma creation, Backspace removal, and maxTags enforcement.

Install with `npx blokd-ui add tag-input`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/tag-input`: `TagInput`.

Minimal TSX usage

```tsx
import { TagInput } from './ui/component/tag-input';

<TagInput />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/tag-input.tsx)

API contracts

```ts
export function* TagInput(
  props: {
    label?: string;
    value?: readonly string[];
    defaultValue?: readonly string[];
    placeholder?: string;
    hint?: string;
    maxTags?: number;
    disabled?: boolean;
    onChange?: (tags: string[]) => void;
    class?: string;
  },
  ctx: Ctx,
)
```

## tailwind

Opt-in @theme inline bridge mapping Shadcn semantic tokens (--color-background, --color-primary, --radius-md) and 11-step OKLCH scales for Tailwind CSS v4.

Install with `npx blokd-ui add tailwind`. Direct registry dependencies: theme. Direct npm dependencies: none.

Stylesheet entry: `./ui/tailwind.css`.

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/tailwind.css)

Tailwind CSS v4 usage

```css
@import 'tailwindcss';
@import './ui/tailwind.css';
```

## textarea

Native multiline text field with content sizing and focus, invalid and disabled states.

Install with `npx blokd-ui add textarea`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/textarea`: `Textarea`.

Minimal TSX usage

```tsx
import { Textarea } from './ui/component/textarea';

<Textarea />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/textarea.tsx) · [textarea.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/textarea.tsx#L4)

API contracts

```ts
export function Textarea({
  class: extraClass,
  ...attributes
}: {
  class?: string;
  [key: string]: unknown;
})
```

## theme

Single-seed OKLCH token engine (zinc monochrome + 5 chromatic seeds), radius scale (none/sm/md/lg), cross-browser Light/Dark roles, and positionPopover() helper.

Install with `npx blokd-ui add theme`. Direct registry dependencies: none. Direct npm dependencies: none.

Exports from `./ui/theme`: `ThemeMode`, `ThemePreset`, `ThemeRadius`, `ThemeDensity`, `ThemeConfig`, `THEME_PRESETS`, `themeState`, `setTheme`, `initTheme`, `positionPopover`, `navigateMenu`.

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/theme.ts)

API contracts

```ts
export type ThemeMode = 'system' | 'light' | 'dark';

export type ThemePreset = 'zinc' | 'blue' | 'emerald' | 'violet' | 'rose' | 'amber';

export type ThemeRadius = 'none' | 'sm' | 'md' | 'lg';

export type ThemeDensity = 'compact' | 'comfortable';

export interface ThemeConfig {
  mode: ThemeMode;
  preset: ThemePreset;
  radius: ThemeRadius;
  density: ThemeDensity;
  customHue?: number;
  customChroma?: number;
}

export const THEME_PRESETS: readonly {
  id: ThemePreset;
  label: string;
  hue: number;
  swatch: string;
}[] = [
  { id: 'zinc', label: 'Zinc', hue: 285, swatch: '#18181b' },
  { id: 'blue', label: 'Blue', hue: 255, swatch: '#2563eb' },
  { id: 'emerald', label: 'Emerald', hue: 158, swatch: '#059669' },
  { id: 'violet', label: 'Violet', hue: 285, swatch: '#7c3aed' },
  { id: 'rose', label: 'Rose', hue: 16, swatch: '#e11d48' },
  { id: 'amber', label: 'Amber', hue: 55, swatch: '#d97706' },
];

export const themeState = signal<ThemeConfig>({
  mode: 'system',
  preset: 'blue',
  radius: 'md',
  density: 'comfortable',
});

export function setTheme(patch: Partial<ThemeConfig>, persist = true, target?: HTMLElement): void

export function initTheme(defaults: Partial<ThemeConfig> = {}, target?: HTMLElement): ThemeConfig

export function positionPopover(
  trigger: HTMLElement | null | undefined,
  pop: HTMLElement | null | undefined,
  opts: { align?: 'start' | 'end'; gap?: number; matchWidth?: boolean } = {},
): void

export function navigateMenu(event: KeyboardEvent): void
```

CSS tokens defined by the shared theme

- `--blokd-seed-hue`
- `--blokd-seed-chroma`
- `--blokd-neutral-tint`
- `--blokd-ink-tint`
- `--blokd-edge-tint`
- `--blokd-density`
- `--blokd-font-sans`
- `--blokd-font-display`
- `--blokd-font-mono`
- `--blokd-radius-xs`
- `--blokd-radius-sm`
- `--blokd-radius-md`
- `--blokd-radius-lg`
- `--blokd-radius-xl`
- `--blokd-radius-control`
- `--blokd-radius-badge`
- `--blokd-radius-full`
- `--blokd-ease-motion`
- `--blokd-ease-spring`
- `--blokd-ease-standard`
- `--blokd-dur-fast`
- `--blokd-dur-med`
- `--blokd-dur-slow`
- `--blokd-control-sm`
- `--blokd-control-md`
- `--blokd-control-lg`
- `--blokd-safe-bottom`
- `--blokd-safe-left`
- `--blokd-safe-right`
- `--blokd-primary`
- `--blokd-primary-hover`
- `--blokd-on-primary`
- `--blokd-primary-subtle`
- `--blokd-on-primary-subtle`
- `--blokd-primary-border`
- `--blokd-bg`
- `--blokd-surface`
- `--blokd-surface-muted`
- `--blokd-surface-accent`
- `--blokd-on-surface`
- `--blokd-on-surface-muted`
- `--blokd-on-surface-subtle`
- `--blokd-border`
- `--blokd-border-strong`
- `--blokd-input-border`
- `--blokd-inverted-bg`
- `--blokd-inverted-fg`
- `--blokd-success`
- `--blokd-success-subtle`
- `--blokd-on-success-subtle`
- `--blokd-success-border`
- `--blokd-warning`
- `--blokd-warning-subtle`
- `--blokd-on-warning-subtle`
- `--blokd-warning-border`
- `--blokd-danger`
- `--blokd-danger-hover`
- `--blokd-on-danger`
- `--blokd-danger-subtle`
- `--blokd-on-danger-subtle`
- `--blokd-danger-text`
- `--blokd-danger-action-surface`
- `--blokd-on-danger-action-surface`
- `--blokd-menu-surface`
- `--blokd-danger-border`
- `--blokd-shadow-xs`
- `--blokd-shadow-sm`
- `--blokd-shadow-md`
- `--blokd-shadow-lg`
- `--blokd-focus-color`
- `--blokd-focus-ring`
- `--blokd-scrim`
- `--blokd-invalid-focus-ring`
- `--blokd-on-primary-hover`
- `--blokd-on-danger-hover`
- `--blokd-primary-container`
- `--blokd-on-primary-container`
- `--blokd-surface-low`
- `--blokd-surface-high`
- `--blokd-on-surface-variant`
- `--blokd-outline`
- `--blokd-outline-variant`
- `--blokd-chart-1`
- `--blokd-chart-2`
- `--blokd-chart-3`
- `--blokd-chart-4`
- `--blokd-chart-5`
- `--radius`
- `--background`
- `--foreground`
- `--card`
- `--card-foreground`
- `--popover`
- `--popover-foreground`
- `--primary`
- `--primary-foreground`
- `--secondary`
- `--secondary-foreground`
- `--muted`
- `--muted-foreground`
- `--accent`
- `--accent-foreground`
- `--destructive`
- `--destructive-foreground`
- `--border`
- `--input`
- `--ring`
- `--chart-1`
- `--chart-2`
- `--chart-3`
- `--chart-4`
- `--chart-5`
- `--sidebar`
- `--sidebar-foreground`
- `--sidebar-primary`
- `--sidebar-primary-foreground`
- `--sidebar-accent`
- `--sidebar-accent-foreground`
- `--sidebar-border`
- `--sidebar-ring`

[Token values by mode, preset and media query](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/theme.css)

## time-picker

Accessible 12h/24h time selector with configurable minute step intervals.

Install with `npx blokd-ui add time-picker`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/time-picker`: `TimePicker`.

Minimal TSX usage

```tsx
import { TimePicker } from './ui/component/time-picker';

<TimePicker />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/time-picker.tsx)

API contracts

```ts
export function* TimePicker(
  props: {
    label?: string;
    value?: string;
    defaultValue?: string;
    stepMinutes?: number;
    use24h?: boolean;
    disabled?: boolean;
    onChange?: (hhmm: string) => void;
    class?: string;
  },
  ctx: Ctx,
)
```

## timeline

Chronological activity feed and audit trail with status markers, Lucide icons, and monospace timestamps.

Install with `npx blokd-ui add timeline`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/timeline`: `TimelineItem`, `Timeline`.

Minimal TSX usage

```tsx
import { Timeline } from './ui/component/timeline';

<Timeline items={[{ id: 'done', title: 'Published', tone: 'success' }]} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/timeline.tsx)

API contracts

```ts
export interface TimelineItem {
  id: string;
  title: string;
  timestamp?: string;
  description?: View;
  icon?: LucideIconInput;
  tone?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export function Timeline({
  items,
  class: extraClass,
}: {
  items: readonly TimelineItem[];
  class?: string;
})
```

## toast

signal()-driven crisp notification stack with mobile safe-area layout, auto-dismiss, and try/finally timer teardown.

Install with `npx blokd-ui add toast`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/toast`: `ToastTone`, `ToastAction`, `ToastItem`, `dismissToast`, `showToast`, `toast`, `Toaster`.

Minimal TSX usage

```tsx
import { Toaster } from './ui/component/toast';

<Toaster />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/toast.tsx) · [sonner.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/sonner.tsx#L13) · [toast.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/toast.tsx#L16)

API contracts

```ts
export type ToastTone = 'neutral' | 'success' | 'warning' | 'danger';

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  tone: ToastTone;
  duration: number;
  action?: ToastAction;
}

export function dismissToast(id: string): void

export function showToast(
  title: string,
  opts: { description?: string; tone?: ToastTone; duration?: number; action?: ToastAction } = {},
): string

export const toast = {
  show: (title: string, description?: string) => showToast(title, { description, tone: 'neutral' }),
  success: (title: string, description?: string) =>
    showToast(title, { description, tone: 'success' }),
  warning: (title: string, description?: string) =>
    showToast(title, { description, tone: 'warning' }),
  error: (title: string, description?: string) => showToast(title, { description, tone: 'danger' }),
  dismiss: dismissToast,
};

export function* Toaster()
```

## toggle

Toolbar pressed-state Toggle button and single/multiple selection ToggleGroup.

Install with `npx blokd-ui add toggle`. Direct registry dependencies: theme, toggle-primitive. Direct npm dependencies: none.

Exports from `./ui/component/toggle`: `Toggle`, `ToggleOption`, `ToggleGroup`.

Minimal TSX usage

```tsx
import { Toggle } from './ui/component/toggle';

<Toggle />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/toggle.tsx) · [toggle-group.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/toggle-group.tsx#L15) · [toggle.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/toggle.tsx#L13)

API contracts

```ts
export function Toggle({
  variant = 'default',
  size = 'default',
  label,
  class: extraClass,
  ...props
}: TogglePrimitiveProps & {
  variant?: 'default' | 'outline';
  size?: 'default' | 'md' | 'sm' | 'lg';
  label?: string;
})

export interface ToggleOption {
  value: string;
  label: string;
  content: View;
  disabled?: boolean;
}

export function* ToggleGroup(
  props: {
    type?: 'single' | 'multiple';
    options: readonly ToggleOption[];
    value?: string | readonly string[];
    defaultValue?: string | readonly string[];
    size?: 'sm' | 'md';
    label?: string;
    onChange?: (value: any) => void;
    class?: string;
  },
  ctx: Ctx,
)
```

## toggle-group

Single- or multi-select toggle group with roving keyboard focus and pressed state.

Install with `npx blokd-ui add toggle-group`. Direct registry dependencies: theme, toggle, context-primitive, controllable-primitive, roving-focus-primitive. Direct npm dependencies: none.

Exports from `./ui/component/toggle-group`: `ToggleGroupProps`, `ToggleGroup`, `ToggleGroupItemProps`, `ToggleGroupItem`.

Minimal TSX usage

```tsx
import { ToggleGroup } from './ui/component/toggle-group';

(
    <ToggleGroup type="single" defaultValue="left">
      <ToggleGroupItem value="left">Left</ToggleGroupItem>
      <ToggleGroupItem value="right">Right</ToggleGroupItem>
    </ToggleGroup>
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/toggle-group.tsx) · [toggle-group.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/toggle-group.tsx#L15)

API contracts

```ts
export interface ToggleGroupProps {
  type?: 'single' | 'multiple';
  value?: string | readonly string[];
  defaultValue?: string | readonly string[];
  onValueChange?: (value: any) => void;
  variant?: 'default' | 'outline';
  size?: 'default' | 'sm' | 'lg';
  disabled?: boolean;
  rovingFocus?: boolean;
  orientation?: 'horizontal' | 'vertical';
  dir?: 'ltr' | 'rtl';
  loop?: boolean;
  class?: string;
  className?: string;
  children?: View;
  [attribute: string]: unknown;
}

export function* ToggleGroup(props: ToggleGroupProps, ctx: Ctx<ToggleGroupProps>)

export interface ToggleGroupItemProps {
  value: string;
  variant?: 'default' | 'outline';
  size?: 'default' | 'sm' | 'lg';
  disabled?: boolean;
  class?: string;
  className?: string;
  children?: View;
  [attribute: string]: unknown;
}

export function ToggleGroupItem(props: ToggleGroupItemProps): View
```

## toggle-primitive

Unstyled toggle with native accessibility semantics.

Install with `npx blokd-ui add toggle-primitive`. Direct registry dependencies: slot-primitive, controllable-primitive. Direct npm dependencies: none.

Exports from `./ui/primitive/toggle`: `TogglePrimitiveProps`, `TogglePrimitive`.

Minimal TSX usage

```tsx
import { TogglePrimitive } from './ui/primitive/toggle';

<TogglePrimitive />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/primitive/toggle.tsx) · [toggle-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/toggle-primitive.tsx#L15)

API contracts

```ts
export interface TogglePrimitiveProps {
  pressed?: boolean;
  defaultPressed?: boolean;
  disabled?: boolean;
  asChild?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  onClick?: (event: MouseEvent) => void;
  class?: string;
  className?: string;
  children?: View;
  [attribute: string]: unknown;
}

export function* TogglePrimitive(props: TogglePrimitiveProps, ctx: Ctx<TogglePrimitiveProps>)
```

## token-usage

Context-window and input/cached/output token breakdown bar.

Install with `npx blokd-ui add token-usage`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/token-usage`: `TokenUsageBar`.

Minimal TSX usage

```tsx
import { TokenUsageBar } from './ui/component/token-usage';

<TokenUsageBar inputTokens={0} outputTokens={0} />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/token-usage.tsx)

API contracts

```ts
export function TokenUsageBar({
  inputTokens,
  cachedTokens = 0,
  outputTokens,
  limit = 128000,
  class: extraClass,
}: {
  inputTokens: number;
  cachedTokens?: number;
  outputTokens: number;
  limit?: number;
  class?: string;
})
```

## tool-call-card

Expandable AI agent tool-invocation card displaying status badge, latency, arguments, and output.

Install with `npx blokd-ui add tool-call-card`. Direct registry dependencies: theme, icon, badge. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/tool-call-card`: `ToolCallCard`.

Minimal TSX usage

```tsx
import { ToolCallCard } from './ui/component/tool-call-card';

<ToolCallCard toolName="Search" />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/tool-call-card.tsx)

API contracts

```ts
export function ToolCallCard({
  toolName,
  status = 'success',
  durationMs,
  args,
  result,
  defaultOpen = false,
  class: extraClass,
}: {
  toolName: string;
  status?: 'running' | 'waiting' | 'success' | 'error' | 'replayed';
  durationMs?: number;
  args?: unknown;
  result?: unknown;
  defaultOpen?: boolean;
  class?: string;
})
```

## tooltip

High-contrast inverted hover/focus Tooltip with configurable delay, alignment, Escape dismiss, and try/finally timer cleanup.

Install with `npx blokd-ui add tooltip`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/tooltip`: `TooltipProvider`, `Tooltip`.

Minimal TSX usage

```tsx
import { Tooltip } from './ui/component/tooltip';

<Tooltip content="Details" />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/tooltip.tsx) · [tooltip.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/tooltip.tsx#L10)

API contracts

```ts
export function TooltipProvider({
  delayDuration = 160,
  skipDelayDuration = 300,
  children,
}: {
  delayDuration?: number;
  skipDelayDuration?: number;
  children?: View;
})

export function* Tooltip(
  props: {
    content: string;
    side?: 'top' | 'bottom';
    align?: 'center' | 'start' | 'end';
    delay?: number;
    class?: string;
    className?: string;
    children?: View;
  },
  ctx: Ctx,
)
```

## tour

Multi-step product onboarding card plus Blokd-native yield* runTour() generator flow.

Install with `npx blokd-ui add tour`. Direct registry dependencies: theme, icon, button. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/tour`: `TourStep`, `TourCard`, `runTour`.

Minimal TSX usage

```tsx
import { TourCard } from './ui/component/tour';

(
    <TourCard step={{ id: 'intro', title: 'Welcome', description: 'Start' }} index={0} total={1} />
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/tour.tsx)

API contracts

```ts
export interface TourStep {
  id: string;
  title: string;
  description: string;
}

export function TourCard({
  step,
  index,
  total,
  onPrev,
  onNext,
  onClose,
  class: extraClass,
}: {
  step: TourStep;
  index: number;
  total: number;
  onPrev?: () => void;
  onNext?: () => void;
  onClose?: () => void;
  class?: string;
})

export function* runTour(steps: readonly TourStep[]): Generator<View, boolean, any>
```

## tree-view

Expandable hierarchical file/folder/org tree with Lucide folder and file indicators.

Install with `npx blokd-ui add tree-view`. Direct registry dependencies: theme, icon. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/tree-view`: `TreeNode`, `TreeView`.

Minimal TSX usage

```tsx
import { TreeView } from './ui/component/tree-view';

(
    <TreeView
      nodes={[{ id: 'docs', label: 'Docs', children: [{ id: 'guide', label: 'Guide' }] }]}
    />
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/tree-view.tsx)

API contracts

```ts
export interface TreeNode {
  id: string;
  label: string;
  children?: readonly TreeNode[];
}

export function* TreeView(
  props: {
    nodes: readonly TreeNode[];
    label?: string;
    defaultExpanded?: readonly string[];
    selectedId?: string;
    onSelect?: (node: TreeNode) => void;
    class?: string;
  },
  ctx: Ctx,
)
```

## typography

Canonical Shadcn typography scale (H1–H4, P, Blockquote, List, InlineCode, Lead, Large, Small, Muted) backed by Prose and Text.

Install with `npx blokd-ui add typography`. Direct registry dependencies: theme, prose. Direct npm dependencies: none.

Exports from `./ui/component/typography`: `Prose`, `Text`, `TypographyH1`, `TypographyH2`, `TypographyH3`, `TypographyH4`, `TypographyP`, `TypographyBlockquote`, `TypographyList`, `TypographyInlineCode`, `TypographyLead`, `TypographyLarge`, `TypographySmall`, `TypographyMuted`.

Minimal TSX usage

```tsx
import { TypographyH1 } from './ui/component/typography';

<TypographyH1>Heading</TypographyH1>
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/typography.tsx) · [typography.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/typography.tsx#L21)

API contracts

```ts
export { Prose, Text };

export function TypographyH1({ class: c, className, children, ...rest }: TypoProps)

export function TypographyH2({ class: c, className, children, ...rest }: TypoProps)

export function TypographyH3({ class: c, className, children, ...rest }: TypoProps)

export function TypographyH4({ class: c, className, children, ...rest }: TypoProps)

export function TypographyP({ class: c, className, children, ...rest }: TypoProps)

export function TypographyBlockquote({ class: c, className, children, ...rest }: TypoProps)

export function TypographyList({ class: c, className, children, ...rest }: TypoProps)

export function TypographyInlineCode({ class: c, className, children, ...rest }: TypoProps)

export function TypographyLead({ class: c, className, children, ...rest }: TypoProps)

export function TypographyLarge({ class: c, className, children, ...rest }: TypoProps)

export function TypographySmall({ class: c, className, children, ...rest }: TypoProps)

export function TypographyMuted({ class: c, className, children, ...rest }: TypoProps)
```

## visually-hidden

Accessible screen-reader-only text wrapper and keyboard SkipLink to main content.

Install with `npx blokd-ui add visually-hidden`. Direct registry dependencies: theme. Direct npm dependencies: none.

Exports from `./ui/component/visually-hidden`: `VisuallyHidden`, `SkipLink`.

Minimal TSX usage

```tsx
import { VisuallyHidden } from './ui/component/visually-hidden';

<VisuallyHidden />
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/visually-hidden.tsx) · [a11y-primitive.tsx example](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/catalog/examples/a11y-primitive.tsx#L33)

API contracts

```ts
export function VisuallyHidden(props: { children?: View })

export function SkipLink({
  href = '#main-content',
  label = 'Skip to main content',
}: {
  href?: string;
  label?: string;
})
```

## workflow-graph

Durable @fierst/flow execution step graph visualizing done, replayed, running, waiting, and failed nodes.

Install with `npx blokd-ui add workflow-graph`. Direct registry dependencies: theme, icon, badge. Direct npm dependencies: @lucide/icons.

Exports from `./ui/component/workflow-graph`: `WorkflowNode`, `WorkflowGraph`.

Minimal TSX usage

```tsx
import { WorkflowGraph } from './ui/component/workflow-graph';

(
    <WorkflowGraph nodes={[{ id: 'review', label: 'Human review', status: 'waiting' }]} />
  )
```

[Implementation](https://github.com/fierstdev/blokd-ui/blob/rework/component-library/src/ui/component/workflow-graph.tsx)

API contracts

```ts
export interface WorkflowNode {
  id: string;
  label: string;
  detail?: string;
  status: 'pending' | 'running' | 'waiting' | 'done' | 'replayed' | 'failed';
}

export function WorkflowGraph({
  nodes,
  class: extraClass,
}: {
  nodes: readonly WorkflowNode[];
  class?: string;
})
```
