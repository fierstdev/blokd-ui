# Themes

## Choose a starting theme

Call `initTheme()` once in the browser entry before mounting. Its defaults are system mode, blue preset, medium radius and comfortable density. CSS works before JavaScript runs. For a specific first paint, render the corresponding attributes on the document root, for example `<html data-blokd-mode="dark" data-blokd-preset="violet">`. If your server knows the user's preferences, use the same values on both sides. The controller stores state in a module-level signal, so keep per-request preferences in the rendered HTML during SSR.

| Preset  | Seed hue | Seed chroma |
| ------- | -------: | ----------: |
| zinc    |      285 |       0.006 |
| blue    |      255 |        0.20 |
| emerald |      158 |        0.16 |
| violet  |      285 |        0.20 |
| rose    |       16 |        0.20 |
| amber   |       55 |        0.18 |

`THEME_PRESETS` supplies each preset's id, display label, hue and swatch for a picker. The zinc preset has explicit monochrome primary roles. An explicit custom seed also works with zinc.

## Switch and remember preferences

```tsx
import { THEME_PRESETS, initTheme, setTheme, themeState } from './ui/theme';

initTheme({ preset: 'emerald' }); // A saved preference takes precedence.

export function* ThemePicker() {
  for (;;) {
    const current = themeState();
    yield (
      <fieldset>
        <legend>Appearance</legend>
        {(['system', 'light', 'dark'] as const).map((mode) => (
          <button
            type="button"
            aria-pressed={current.mode === mode}
            onClick={() => setTheme({ mode })}
          >
            {mode}
          </button>
        ))}
        {THEME_PRESETS.map(({ id, label }) => (
          <button
            type="button"
            aria-pressed={current.preset === id && current.customHue === undefined}
            onClick={() => setTheme({ preset: id, customHue: undefined })}
          >
            {label}
          </button>
        ))}
      </fieldset>
    );
  }
}
```

`system` follows the OS via `prefers-color-scheme`, including later OS changes. Explicit light and dark modes override it. `setTheme(patch)` merges fields, updates the signal and root attributes, and writes the entire configuration to local storage under `blokd-ui-theme`. `setTheme(patch, false)` applies a temporary change. The next persisted change saves the then-current configuration. Use `themeState()` for reactive reads and `themeState.peek()` for snapshots. Apply changes through `setTheme` so the DOM and storage stay in sync.

`initTheme(defaults)` merges current state, supplied defaults, then saved values and returns the result. Storage access and JSON parse failures are tolerated. To restore factory settings and remember them, call `setTheme({ mode: 'system', preset: 'blue', radius: 'md', density: 'comfortable', customHue: undefined })`.

## Build a custom theme

For a user-selected accent, supply a numeric hue in degrees. Clearing `customHue` restores the preset seed. Radius options are `none`, `sm`, `md`, and `lg` (control radii 0, 6, 8 and 12 px). Density options are `compact` (0.9) and `comfortable` (1). Coarse pointers use dedicated control sizes.

```ts
setTheme({ preset: 'blue', customHue: 205, radius: 'lg', density: 'compact' });
```

For a named brand, add an application stylesheet after the theme import. The library defines its defaults in CSS cascade layers. Keep your brand rules unlayered. Put the seed on the root where the derived tokens are computed. Give your brand its own attribute, leaving the typed preset field available to the controller.

```css
:root[data-brand='lagoon'] {
  --blokd-seed-hue: 205;
  --blokd-seed-chroma: 0.14;
  --blokd-font-sans: system-ui, sans-serif;
}
```

```ts
setTheme({ preset: 'blue', customHue: undefined });
document.documentElement.dataset.brand = 'lagoon';
// Return to the selected built-in preset:
delete document.documentElement.dataset.brand;
```

Persist the application-owned brand separately if users can select it. A controller-set custom hue is an inline CSS property and takes precedence over stylesheet seeds. To add a preset to your owned copy itself, extend `ThemePreset`, add its id/label/hue/swatch to `THEME_PRESETS`, and add its `:root[data-blokd-preset='…']` seed rules in `theme.css`.

Use semantic roles in app CSS, for example `background: var(--blokd-surface)` and `color: var(--blokd-on-surface)`. The seed drives OKLCH-derived roles where supported. The stylesheet also defines static sRGB fallbacks. For an exact brand color across browsers override the semantic roles directly, including hover, foreground, subtle fill/ink, border and focus ring. Provide dark values for both explicit dark mode and system dark mode. Verify contrast, focus, disabled controls and chart labels under each mode. Use the component authoring standard below when adding or updating registry items.

The shared stylesheet defines global box sizing, body colors and typography, modal scroll locking and popover surfaces. It adjusts borders for increased contrast, transition durations for reduced motion, and touch control sizes for coarse pointers. The component reference includes the full token inventory.

## Component authoring standard

Use the same color roles in registry components, primitives, examples and custom elements. The theme root owns hue, chroma and mode. Components inherit the resulting CSS properties. This keeps a button installed from the registry in step with the same button in the catalog.

| What you are painting                        | Roles to use                                                                                                                                      |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Page, panel, inset area, neutral hover       | `--blokd-bg`, `--blokd-surface`, `--blokd-surface-muted`, `--blokd-surface-accent`                                                                |
| Body text, supporting text, decorative icons | `--blokd-on-surface`, `--blokd-on-surface-muted`, or `currentColor` for icons that accompany text                                                 |
| Primary action and hover                     | Pair `--blokd-primary` with `--blokd-on-primary`. Switch both to their `-hover` roles on hover.                                                   |
| Tinted selection                             | Pair `--blokd-primary-subtle` with `--blokd-on-primary-subtle`. Expose selection semantically as well.                                            |
| Dividers, field boundaries, keyboard focus   | Use `--blokd-border`, `--blokd-input-border` or `--blokd-border-strong` according to emphasis. Use the shared focus ring with a visible boundary. |
| Errors, warnings and success                 | Use the corresponding status roles. For a subtle status fill use its matching on-color. Use `--blokd-invalid-focus-ring` for invalid fields.      |
| Tooltips, modal backdrops and shadows        | Pair the inverted background and foreground. Use `--blokd-scrim` for a backdrop and the shared shadow scale for elevation.                        |

Hue sets the accent direction. Chroma sets its strength. Surfaces take 5% of seed chroma, capped at 0.012 OKLCH chroma. Body and supporting text take 40% of the surface tint, and neutral borders take 150%. These small differences keep large panels quiet and give edges a little definition. Selected fills take 16% of seed chroma in both modes. Primary actions carry the strongest accent. For keyboard focus use the shared focus color or ring. Its four parts muted text to one part primary accent give the indicator a restrained hue and enough lightness contrast to locate the active control. At zero chroma the seed-driven colors become gray. Keep this calculation in `src/ui/theme.css`. If a new visual state needs a color, first look for an existing role. Define a new role centrally with light, dark and system behavior when the existing roles cannot express it.

For a destructive text action such as Trash, use `--blokd-danger-text` for the label and let the icon inherit it. This role is fixed at `#E7000B` in light mode and `#FF6467` in dark mode across all seed settings. Pair `--blokd-danger-action-surface` with `--blokd-on-danger-action-surface` on hover and keyboard focus. The light-mode foreground deepens slightly on the pink fill to keep small text legible.

Preserve colors that convey their own information, such as a user-selected swatch, syntax tokens or a status indicator. Theme the surrounding frame and controls. For gradients such as the collapsed source preview, fade a theme surface into transparency and keep the interactive label opaque.

The catalog starts in light mode at 219° hue and 0.00 chroma. The sliders theme the demonstrated component and its children. The catalog frame, source toolbar, listing and navigation use the neutral catalog palette. When Example Viewer itself is the specimen, its inner frame responds to the sliders. A popover or portal must inherit the same theme as its trigger. Custom elements should inherit the same properties from their host.

Before adding a component, check default, hover, focus, selected, invalid and disabled states where applicable. Try both modes with zero chroma and a saturated seed. Check normal text against its actual fill (at least 4.5:1) and essential control boundaries or focus indicators against adjacent colors (at least 3:1). Run the unit suite and catalog browser tests. The source audit scans new component, primitive and example styles automatically.
