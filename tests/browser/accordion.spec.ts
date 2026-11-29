import { expect, test } from '@playwright/test';

test('accordion exposes the active panel and supports keyboard navigation', async ({ page }) => {
  await page.goto('/?component=accordion');
  const root = page.locator('[data-slot="accordion"]').first();
  const triggers = root.getByRole('button');
  const first = triggers.first();
  const second = triggers.nth(1);
  await expect(first).toHaveAttribute('aria-expanded', 'true');
  await first.focus();
  await first.press('ArrowDown');
  await expect(second).toBeFocused();
  await second.press('Enter');
  await expect(second).toHaveAttribute('aria-expanded', 'true');
  await expect(first).toHaveAttribute('aria-expanded', 'false');
  await expect(root.getByRole('region')).toHaveCount(1);
  await expect(root.getByRole('region')).toHaveAccessibleName(await second.innerText());
  await second.press('Home');
  await expect(first).toBeFocused();
  await first.press('ArrowDown');
  await expect(second).toBeFocused();
});
