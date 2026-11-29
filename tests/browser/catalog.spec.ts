import { test, expect } from '@playwright/test';
import axe from 'axe-core';

declare global {
  interface Window {
    axe: typeof axe;
  }
}

for (const title of ['Accordion', 'Code Block', 'Example Block', 'Example Viewer']) {
  test(title + ' catalog navigation and accessibility', async ({ page }) => {
    await page.goto('/');
    const link = page
      .getByRole('navigation', { name: 'Components' })
      .getByRole('link', { name: title, exact: true });
    await link.click();
    await expect(link).toHaveAttribute('aria-current', 'page');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
    await expect(page.locator('main summary').first()).toBeVisible();
    await page.addScriptTag({ content: axe.source });
    const violations = await page.evaluate(async () =>
      (await window.axe.run(document)).violations.map((issue) => issue.id),
    );
    expect(violations).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  });
}
