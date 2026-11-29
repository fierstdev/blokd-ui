import { expect, test } from '@playwright/test';

test('one downloaded module upgrades plain HTML and preserves slotted controls', async ({
  page,
}) => {
  await page.route('**/element-fixture.html', (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: '<!doctype html><title>Plain HTML</title><script type="module" src="/downloads/example-block.js"></script><blokd-example label="Preview"><input aria-label="Draft"></blokd-example>',
    }),
  );
  await page.goto('/element-fixture.html');
  const host = page.locator('blokd-example');
  const region = host.getByRole('region', { name: 'Preview' });
  await expect(region).toHaveCSS('display', 'grid');
  await page.getByRole('textbox').fill('Keep this draft');
  await host.evaluate((el) => {
    el.setAttribute('label', 'Renamed');
    el.style.setProperty('--blokd-surface', 'rgb(10, 20, 30)');
    el.remove();
    document.body.append(el);
  });
  await expect(host.getByRole('region', { name: 'Renamed' })).toHaveCSS(
    'background-color',
    'rgb(10, 20, 30)',
  );
  await expect(page.getByRole('textbox')).toHaveValue('Keep this draft');
});

test('example state survives opening and closing its source with the keyboard', async ({
  page,
}) => {
  await page.goto('/?component=example-viewer');
  const field = page.getByPlaceholder('Untitled draft');
  await field.fill('My title');
  const toggle = page
    .getByRole('region', { name: 'Working title', exact: true })
    .locator('..')
    .locator('summary')
    .filter({ hasText: 'View code' })
    .first();
  await toggle.focus();
  await toggle.press('Enter');
  await expect(page.getByText('example-viewer.tsx', { exact: true }).first()).toBeVisible();
  await toggle.press('Space');
  await expect(field).toHaveValue('My title');
});
