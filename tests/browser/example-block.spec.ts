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
  const outer = page.locator('main > div > details');
  await expect(outer).toHaveCount(1);
  await toggle.focus();
  await toggle.press('Enter');
  await expect(page.getByText('title-field.tsx', { exact: true }).first()).toBeVisible();
  await expect(outer).not.toHaveAttribute('open', '');
  await outer.locator('summary').press('Enter');
  await expect(page.getByText('example-viewer.tsx', { exact: true })).toBeVisible();
  await toggle.press('Space');
  await expect(field).toHaveValue('My title');
});
test('viewer matches the reference dimensions and highlights both source states', async ({
  page,
}) => {
  await page.goto('/?component=label');
  const frame = page.getByRole('region', { name: 'Label preview' });
  const viewer = frame.locator('..');
  await expect(viewer).toHaveCSS('border-radius', '16px');
  await expect(frame).toHaveCSS('height', '288px');
  expect((await viewer.boundingBox())!.width).toBeLessThanOrEqual(640);
  const teaser = viewer.locator(':scope > .teaser');
  await expect(teaser.locator('.blokd-code-token').first()).toBeAttached();
  await expect(teaser).toHaveCSS('height', '108px');
  const disclosure = viewer.locator(':scope > details');
  await expect(disclosure).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(
    teaser.evaluate((el) => getComputedStyle(el, '::after').backgroundImage),
  ).resolves.toMatch(/linear-gradient/);
  await viewer.locator('summary').click();
  const source = viewer.locator('.source pre');
  await expect(source.locator('.blokd-code-token').first()).toBeVisible();
  const colors = await source
    .locator('.blokd-code-token')
    .evaluateAll((tokens) => new Set(tokens.map((t) => getComputedStyle(t).color)).size);
  expect(colors).toBeGreaterThan(1);
  await expect(source).toHaveCSS('height', '288px');
  expect(await source.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
  await expect(viewer.getByRole('button', { name: 'Copy to clipboard' })).toBeVisible();
});

test('collapsed code paints through the fade in both catalog modes', async ({ page }) => {
  await page.goto('/?component=code-block');
  const viewer = page.locator('#preview > div');
  const snippet = viewer.locator(':scope > .teaser pre');
  const strip = viewer.locator(':scope > .teaser');
  await expect(snippet.locator('.blokd-code-token').first()).toBeAttached();
  for (const mode of ['light', 'dark']) {
    if (mode === 'dark') await page.getByRole('button', { name: 'Dark mode' }).click();
    const visible = await strip.screenshot();
    await snippet.evaluate((el) => {
      el.style.visibility = 'hidden';
    });
    const covered = await strip.screenshot();
    await snippet.evaluate((el) => {
      el.style.removeProperty('visibility');
    });
    expect(visible.equals(covered)).toBe(false);
  }
});

test('source controls stay clear of each other and the scrollport', async ({ page }) => {
  await page.goto('/?component=code-block');
  const panel = page.locator('#preview > div > details');
  const summary = panel.locator('summary');
  const copy = panel.locator('..').locator(':scope > .first-copy button');
  await summary.scrollIntoViewIfNeeded();
  const show = (await summary.locator('.show').boundingBox())!;
  const bar = (await summary.boundingBox())!;
  expect(Math.abs(show.x + show.width / 2 - bar.x - bar.width / 2)).toBeLessThanOrEqual(1.5);
  const closedButton = await copy.boundingBox();
  const closedSummary = await summary.boundingBox();
  await summary.click();
  expect(await copy.boundingBox()).toEqual(closedButton);
  expect(await summary.boundingBox()).toEqual(closedSummary);
  const pre = panel.locator('pre');
  for (const scrollTop of [0, 180]) {
    await pre.evaluate((el, y) => {
      el.scrollTop = y;
    }, scrollTop);
    const hideBox = (await summary.locator('.hide').boundingBox())!;
    expect(Math.abs(hideBox.x + hideBox.width / 2 - bar.x - bar.width / 2)).toBeLessThanOrEqual(
      1.5,
    );
    const copyBox = (await copy.boundingBox())!;
    const codeBox = (await pre.boundingBox())!;
    expect(copyBox.x - (hideBox.x + hideBox.width)).toBeGreaterThanOrEqual(8);
    expect(Math.max(hideBox.y + hideBox.height, copyBox.y + copyBox.height)).toBeLessThanOrEqual(
      codeBox.y,
    );
    await copy.click({ trial: true });
  }
  await summary.press('Enter');
  await expect(panel).not.toHaveAttribute('open', '');
});
