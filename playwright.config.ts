import { defineConfig } from '@playwright/test';

const port = Number(process.env.BLOKD_TEST_PORT ?? 4187);
const baseURL = 'http://127.0.0.1:' + port;

const crossBrowser = process.env.BLOKD_CROSS_BROWSER === '1';

export default defineConfig({
  testDir: './tests/browser',
  timeout: 60_000,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? [['list'], ['github']] : 'list',
  use: { baseURL, reducedMotion: 'reduce' },
  projects: [
    { name: 'desktop', use: { browserName: 'chromium', viewport: { width: 1280, height: 900 } } },
    {
      name: 'mobile-dark',
      use: { browserName: 'chromium', viewport: { width: 390, height: 844 }, colorScheme: 'dark' },
    },
    ...(crossBrowser
      ? [
          {
            name: 'firefox',
            use: { browserName: 'firefox' as const, viewport: { width: 1280, height: 900 } },
          },
          {
            name: 'webkit',
            use: { browserName: 'webkit' as const, viewport: { width: 1280, height: 900 } },
          },
        ]
      : []),
  ],
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port ' + port + ' --strictPort',
    url: baseURL,
  },
});
