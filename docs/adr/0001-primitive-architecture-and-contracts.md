# ADR 0001: Headless Primitive Architecture & Behavioral Contracts (`UI-002`)

- **Status:** Accepted (`Gate G1` / `UI-002`)
- **Date:** 2026-11-30
- **Runtime Target:** `@fierst/blokd >= 1.3.0` (compatible with standalone Blokd, `@fierst/c7t >= 1.0.3`, Astro islands, and `defineElement()` Web Components)

---

## Context

`01-blokd-ui.md` (`UI-002` & `UI-003`) requires reusable, server-safe headless UI primitives (`PR-01`–`PR-12`) built natively on Blokd `1.3.0`'s function and generator component model without emulating React hooks, without accessing `document`/`window` at module evaluation time, and without leaking mutable module-global state across concurrent SSR requests.

---

## Decisions

### 1. Component Authoring & Lifecycle Ownership

- **Stateless derived views (`function`):** Used when markup is purely a function of `props` and tree `Context` (`LabelPrimitive`, `SeparatorPrimitive`, `VisuallyHidden`, `DirectionProvider`).
- **Stateful & lifecycle-managed primitives (`function*`):** Retain local state in plain `let` variables or `signal()`, return a live closure `return () => <JSX />` (leveraging Blokd `1.3.0`'s live read-through `props` Proxy) or iterate `for (props of ctx) { yield <JSX />; }`.
- **DOM behaviors (`rovingFocus`, `dismissableLayer`, `focusScope`, `lockBodyScroll`, `floatingPosition`):** Implemented as plain functions returning deterministic `() => void` disposers registered via `ctx.onCleanup(stop)` inside `ctx.afterRender(...)` (or torn down in generator `finally` blocks). No DOM listeners or `MutationObserver`/`ResizeObserver` instances are created during SSR.

### 2. Controlled State Precedence (`PR-03` — `createControllableState`)

- Controlled props (`value`, `open`, `checked`, `pressed`) are **never** mirrored into stale local variables.
- `state.get()` reads `getControlled()` on every evaluation; when `!== undefined`, the controlled prop is authoritative. Internal `signal(defaultValue)` is read and mutated _only_ when `getControlled() === undefined`.
- `state.set(next)` skips no-op updates (`Object.is(prev, next)`), updates internal fallback state if uncontrolled, and invokes `onChange?.(next)` exactly once. Switching between controlled and uncontrolled modes logs a clear development diagnostic.

### 3. Deterministic SSR/Client IDs & Scoped Contexts (`PR-02` — `useId` & `createIdScope`)

- Random IDs (`Math.random()`, `crypto.randomUUID()`) break SSR `claim()` determinism.
- `IdScopeProvider` (or automatic per-tree root counter stored on a WeakMap/scoped context object, never a process-wide unreset counter on SSR) generates deterministic `blokd-ui-<scope>-<n>` IDs when `props.id` is omitted, while always honoring explicit `props.id`.
- Compound roots (`Dialog.Root`, `Tabs.Root`, `RadioGroup.Root`, `Accordion.Root`) isolate state via `provide(Context, value)`. Calling a sub-part outside its Root throws an actionable error: `[Blokd UI] <ComponentPart> must be used within <ComponentRoot>.`

### 4. Prop Merging, Event Cancellation & `asChild` (`PR-01` — `Slot`, `mergeProps`, `composeEventHandlers`)

- **Event ordering & cancellation:** `composeEventHandlers(userHandler, primitiveHandler, { checkForDefaultPrevented = true })` invokes the consumer's handler **first**. If `event.defaultPrevented` becomes `true`, the primitive's default action is skipped.
- **Class & style composition:** `cn(...inputs)` joins class tokens cleanly; `mergeProps` concatenates `class` and `className`, merges `style` objects/strings, composes `ref` callbacks (`composeRefs`), and chains `on*` / `on:*` listeners.
- **`Slot` (`asChild`):**
  1. When given a single `CompView` child (`<Button />`), `Slot` clones it via `_comp(child[COMP], mergeProps(slotProps, child.p), child.k)` so merged ARIA attributes, `data-state`, refs, and handlers flow into the target component on both SSR and client `claim()`.
  2. When given a render callback `{(slotProps) => <a {...slotProps} href="/docs">Docs</a>}`, `Slot` invokes it directly—enabling zero-wrapper `asChild` on native intrinsic HTML elements (`<a>`, `<button>`).
  3. Passing multiple non-empty children to `Slot` throws `[Blokd UI] <Slot> expected a single child component or render function.`

### 5. Portals & Shadow DOM Boundaries (`PR-05`, `PR-06`, `PR-07`)

- **`Portal` (`PR-05`):** During SSR (or when `disabled`), renders nothing (or optional inline fallback when `ssrInline: true`) without touching `document`. After client mount (`ctx.afterRender`), mounts a reactive Blokd root (`render(() => props.children, targetContainer)`) into `props.container ?? ownerDocument.body` while inheriting the parent's `Direction` and theme attributes, and disposes the portaled root deterministically via `ctx.onCleanup` on close, unmount, or route navigation—leaving zero orphan nodes.
- **Shadow DOM awareness:** `getDeepActiveElement(doc)` recursively walks `activeElement.shadowRoot`, and outside-pointer detection in `dismissableLayer` inspects `event.composedPath()` plus logical portal ownership (`data-blokd-portal-owner`) so clicking inside a portaled submenu or Shadow DOM `<ui-*>` element never falsely dismisses its parent overlay.

### 6. Presence & Interrupted Animations (`PR-04`)

- `Presence` tracks `'mounted' | 'exiting' | 'unmounted'`. When `present` transitions `true -> false`, it stays mounted while CSS animations/transitions complete (`animationend` / `transitionend` on the target node, with a bounded fallback timeout so detached/unanimated nodes never hang), immediately short-circuiting under `prefers-reduced-motion: reduce` or when interrupted by re-opening (`false -> true`).

### 7. Dismissable Layer, Focus Scope & Reference-Counted Scroll/Inert Lock (`PR-06`, `PR-07`, `PR-08`)

- `dismissableLayer` maintains a `WeakMap<Document, LayerEntry[]>` stack (zero cross-document or SSR leakage). `Escape` and outside `pointerdown`/`focusin` dispatch **only** to the topmost active layer and honor `event.preventDefault()` on `onEscapeKeyDown` / `onPointerDownOutside`.
- `focusScope` handles initial `autoFocus` (skipping hidden/inert nodes), modal `Tab` / `Shift+Tab` wrapping, and focus restoration to the pre-open trigger (falling back safely if the trigger was removed).
- `lockBodyScroll` and `modalInert` use per-`Document` reference counts so nested modals (`AlertDialog` inside `Dialog`) restore original `body.style.overflow`, `paddingRight`, and sibling `inert` state **only** when the last modal closes.

### 8. Roving Tabindex & Viewport Collision Positioning (`PR-09`, `PR-10`)

- `rovingFocus` ensures exactly one enabled item has `tabIndex = 0` (`-1` on peers), skips `:disabled` / `[aria-disabled="true"]` / `[data-disabled]` items, mirrors `ArrowLeft`/`ArrowRight` under `dir="rtl"`, and supports `Home`, `End`, `loop`, and character typeahead.
- `floatingPosition` computes anchor + floating rects, flips across `top`/`bottom`/`left`/`right` on viewport collision, shifts along the cross-axis with configurable padding, exposes `--blokd-floating-transform-origin` and arrow offsets, and tracks `ResizeObserver` + ancestor `scroll`/`resize` events with guaranteed teardown.

### 9. Native Form Association (`PR-11`) & Live Announcements / Direction (`PR-12`)

- Custom form controls (`Checkbox`, `Switch`, `RadioGroup`, `Select`, `Slider`) render `HiddenFormInput` ONLY when inside a `<form>` or when `name` is supplied, synchronizing `value`, `checked`, `required`, and `disabled`, and listening to the owning `<form>`'s `reset` event to restore `defaultValue` / `defaultChecked`.
- `DirectionProvider` cascades `'ltr' | 'rtl'` through tree context; `VisuallyHidden` provides non-focus-stealing screen-reader text; `announce()` writes deduplicated polite/assertive status messages to a per-document `aria-live` region cleaned up on idle.
