import { signal } from '@fierst/blokd';
import { setTheme, themeState } from '../ui/theme';

function updatePreview(patch: Parameters<typeof setTheme>[0]) {
  setTheme(patch, true, document.querySelector<HTMLElement>('#preview .specimen')!);
  if (patch.mode) document.documentElement.dataset.blokdMode = patch.mode;
}

export function* CatalogTheme() {
  const system = matchMedia('(prefers-color-scheme: dark)');
  const systemDark = signal(system.matches);
  const sync = () => systemDark.set(system.matches);
  system.addEventListener('change', sync);
  try {
    for (;;) {
      const config = themeState();
      const dark = config.mode === 'system' ? systemDark() : config.mode === 'dark';
      const hue = config.customHue ?? 219;
      const chroma = config.customChroma ?? 0;
      yield (
        <fieldset class="catalog-theme">
          <legend>Example theme</legend>
          <label>
            Hue <span aria-hidden="true">{hue}°</span>
            <input
              aria-label="Hue"
              type="range"
              min="0"
              max="360"
              step="1"
              value={hue}
              onInput={(e: Event) =>
                updatePreview({
                  preset: 'blue',
                  customHue: (e.currentTarget as HTMLInputElement).valueAsNumber,
                  customChroma: chroma,
                })
              }
            />
          </label>
          <label>
            Chroma <span aria-hidden="true">{chroma.toFixed(2)}</span>
            <input
              aria-label="Chroma"
              type="range"
              min="0"
              max=".24"
              step=".01"
              value={chroma}
              onInput={(e: Event) =>
                updatePreview({
                  preset: 'blue',
                  customHue: hue,
                  customChroma: (e.currentTarget as HTMLInputElement).valueAsNumber,
                })
              }
            />
          </label>
          <button
            type="button"
            aria-pressed={dark}
            onClick={() => updatePreview({ mode: dark ? 'light' : 'dark' })}
          >
            Dark mode
          </button>
        </fieldset>
      );
    }
  } finally {
    system.removeEventListener('change', sync);
  }
}
