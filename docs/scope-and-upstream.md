# `UI-001` — Frozen Scope, Pinned Upstream & Consumer Migration Plan

**Status:** Signed Off (`G1` / `UI-001`) · **Date:** 2026-11-30

---

## 1. Pinned Upstream Baseline

Because `shadcn/ui` switched its default component base to Base UI in July 2026, Blokd UI pins the explicit **Radix variant** at an immutable upstream commit:

- **`shadcn-ui/ui` Commit:** `c1ead5c92572ce6e95dc7bb3221feaf2b3aa59a7` (`2026-11-30T12:42:40Z`)
- **Upstream Registry Path:** `apps/v4/registry/bases/radix/ui/*` (visual preset: `new-york-v4`)
- **Radix Primitives Reference:** `radix-ui@1.8.1` (`MIT` license)
- **Icons:** `@lucide/icons` (`ISC` / `MIT` license)
- **Machine-Readable Inventory:** [`parity.json`](../parity.json) (generated deterministically by [`scripts/generate-parity.mjs`](../scripts/generate-parity.mjs))

### Explicit Exclusions from Unqualified "1:1 Parity" Claims

Seven experimental AI-chat blocks recently added to `shadcn-ui/ui`'s `bases/radix/ui` (`message`, `message-scroller`, `attachment`, `bubble`, `marker`, `questionnaire`, `trace`) are explicitly marked `excluded-ai-experimental` in `parity.json`. Public documentation will describe Blokd UI as matching the **60 core Radix/shadcn UI & recipe items (`UI-C01`–`UI-C60a`)** rather than making an unqualified blanket claim.

---

## 2. Compatibility Contract

1. **Authoring Model:** Pure Blokd `1.3.0` functions (`function`) for stateless derived views and generators (`function*`) with ordinary `let` / `signal()` state and `return () => <JSX />` or `for (props of ctx)` loops. Zero React hooks, `forwardRef`, or React runtime shims.
2. **JSX Ergonomics:** Styled components accept both `class` and `className` (`cn(props.class, props.className)`), callback `ref={(el) => ...}`, `data-slot` / `data-state` / `data-orientation` / `data-disabled` attributes matching shadcn/Radix CSS selectors, and `asChild` via `<Slot>`.
3. **Package & Source Distribution:**
   - **Headless Primitives (`src/ui/primitive/*`):** Published both as typed subpath exports (`@fierst/blokd-ui/primitives` and `@fierst/blokd-ui/primitives/*`) and as `registry:primitive` items in `public/r/` for code-owned installs.
   - **Styled Components (`src/ui/component/*`):** Distributed via `blokd-ui` CLI (`list`, `info`, `add`, `add --dry-run`, `diff`, `sync`) with `blokd-ui.lock.json` SHA-256 integrity tracking.
4. **Styling & Tailwind v4 Bridge:** Plain semantic CSS (`src/ui/theme.css` + scoped component styles) works with zero Tailwind dependency while exposing primary Shadcn CSS custom properties (`--background`, `--foreground`, `--primary`, `--ring`, etc.), backwards-compatible `--blokd-*` aliases, and a 1:1 Tailwind CSS v4 `@theme inline` custom palette (`src/ui/tailwind.css`).

---

## 3. Existing Consumer Audit & Migration Plan

| Consumer                        | Current Pins                                    | Current UI Surface Used                                                                                                                                                               | Migration & Isolation Plan                                                                                                                                                                                                                               |
| :------------------------------ | :---------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`note/starter`**              | `@fierst/blokd@1.2.3`, `@fierst/blokd-ui@1.1.0` | Copied `./ui/button.tsx`, `./ui/icon.tsx`, `./ui/theme.css`                                                                                                                           | **Isolated during G1–G5.** Do not overwrite or force-upgrade until `G6` (`NOTE-007`), where `button`, `icon`, `input`, `field`, `dialog`, `alert-dialog`, `dropdown-menu`, `switch`, and `toast` upgrade together with full DO/passkey regression tests. |
| **`flow`**                      | `@fierst/blokd@1.2.3`, `@fierst/blokd-ui@1.1.0` | Copied `embed/ui/button.tsx`, `embed/ui/icon.tsx` inside `<fierst-flow>`                                                                                                              | **Isolated during G1–G7.** Verify standalone custom-element compatibility in `UI-006` fixture first; migrate `flow` in `G8B` / `G9`.                                                                                                                     |
| **`registry-work` (`3` sites)** | `@fierst/blokd@1.3.0`, `@fierst/c7t@1.0.3`      | `@fierst/brand-registry@0.2.0` (`Controls.tsx`, `Shell.tsx`, `DocsLayout.tsx`)                                                                                                        | Zero runtime `@fierst/blokd-ui` dependency today; `blokd-site` `/ui` route will consume generated `parity.json` & `registry.json` metadata in `G5` (`WEB-003`).                                                                                          |
| **Fierst Accounts (`G7`)**      | `@fierst/blokd@1.3.0`, `@fierst/c7t@1.0.3`      | Planned consumer (`button`, `input`, `label`, `checkbox`, `switch`, `field`, `card`, `badge`, `alert`, `dialog`, `alert-dialog`, `dropdown-menu`, `select`, `tabs`, `table`, `toast`) | Qualified upfront in **`UI-006` (`G1` consumer subset)** before full 60-item `G2` matrix.                                                                                                                                                                |
