import { expect, test } from '@playwright/test';
import axe from 'axe-core';

test.describe('Gate G2 Parity Harness (60-item behavioral & a11y coverage)', () => {
  test('passes axe-core audit with zero accessibility violations', async ({ page }) => {
    await page.goto('/?harness=g2-parity');
    await expect(page.getByRole('heading', { name: 'Gate G2 Parity Harness' })).toBeVisible();
    await page.addScriptTag({ content: axe.source });
    const violations = await page.evaluate(async () =>
      (await window.axe.run(document)).violations.map((v) => ({
        id: v.id,
        count: v.nodes.length,
        sample: v.nodes.slice(0, 2).map((n) => `${n.target.join(' ')} :: ${n.html.slice(0, 140)}`),
      })),
    );
    expect(violations).toEqual([]);
  });

  test('passes forms submission/reset, keyboard nav, overlays, RTL, persistence & SSR-safe widgets', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/?harness=g2-parity');
    await expect(page.getByRole('heading', { name: 'Gate G2 Parity Harness' })).toBeVisible();

    // 2. Foundation: Button asChild link + Compound Card + Decorative Spinner
    const linkBtn = page.getByTestId('button-aschild-link');
    await expect(linkBtn).toHaveAttribute('href', '#aschild-target');
    await expect(page.locator('[data-slot="spinner"][aria-hidden="true"]')).toHaveCount(1);

    // 3. Native form submission + reset across Checkbox, RadioGroup, Slider, InputOTP, Combobox, DatePicker, InputGroup
    await page.getByTestId('ig-addon').click();
    await expect(page.locator('#ig-domain')).toBeFocused();

    await page.getByRole('checkbox', { name: 'Accept Terms' }).check();
    await page.getByTestId('native-form-submit').click();
    const submittedText = await page.getByTestId('native-form-output').textContent();
    const submitted = JSON.parse(submittedText!);
    expect(submitted).toMatchObject({
      terms: 'on',
      tier: 'pro',
      volume: '40',
      pin: '1234',
      framework: 'Blokd',
      launch: '2028-02-29',
      domain: 'app.fierst.dev',
    });

    await page.getByTestId('native-form-reset').click();
    await expect(page.getByTestId('native-form-output')).toHaveText('reset');
    await expect(page.getByRole('checkbox', { name: 'Accept Terms' })).not.toBeChecked();

    // 4. Form + async StandardSchemaLike validation
    await page.getByTestId('schema-submit').click();
    await expect(page.getByTestId('g2-schema-form')).toHaveAttribute('aria-busy', 'false');
    await expect(page.getByRole('alert')).toContainText('email must contain @');
    await page.getByLabel('Schema Account Email').fill('ops@fierst.dev');
    await page.getByTestId('schema-submit').click();
    await expect(page.getByTestId('g2-schema-form')).toHaveAttribute('aria-busy', 'false');
    await expect(page.getByTestId('schema-status')).toHaveText('valid:ops@fierst.dev');

    // 5. ToggleGroup roving focus + Tabs manual activation skipping disabled + Collapsible forceMount
    const centerToggle = page.getByRole('button', { name: 'Center', exact: true });
    await centerToggle.focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('button', { name: 'Right', exact: true })).toBeFocused();

    const tabOne = page.getByRole('tab', { name: 'Tab One' });
    await tabOne.focus();
    await page.keyboard.press('ArrowRight');
    const tabThree = page.getByRole('tab', { name: 'Tab Three' });
    await expect(tabThree).toBeFocused();
    // Manual activation: focused tab did not switch panel yet until Space/Enter
    await expect(page.getByText('Panel One Content')).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page.getByText('Panel Three Content')).toBeVisible();

    await expect(page.getByTestId('force-mounted-inner')).toBeAttached();
    await expect(page.getByTestId('force-mounted-inner')).toBeHidden();

    // 6. Compound Dialog opens and restores trigger focus on close
    const dlgTrigger = page.getByTestId('compound-dlg-trigger');
    await dlgTrigger.click();
    const dlgTitle = page.locator('[data-slot="dialog-title"]', {
      hasText: 'Compound Dialog Title',
    });
    await expect(dlgTitle).toBeVisible();
    await page.getByTestId('compound-dlg-close').click();
    await expect(dlgTitle).toBeHidden();
    await expect(dlgTrigger).toBeFocused();

    // 7. AlertDialog resists backdrop click and focuses Cancel button first
    await page.getByTestId('open-alert-dlg').click();
    const alertDlg = page.getByRole('dialog', { name: 'Confirm permanent action' });
    await expect(alertDlg).toBeVisible();
    await expect(alertDlg.getByRole('button', { name: 'Cancel' })).toBeFocused();
    await alertDlg.click({ position: { x: 2, y: 2 } });
    await expect(alertDlg).toBeVisible();
    await alertDlg.getByRole('button', { name: 'Cancel' }).click();
    await expect(alertDlg).toBeHidden();

    // 8. Top Sheet opens & closes
    await page.getByTestId('open-top-sheet').click();
    const topSheet = page.getByRole('dialog', { name: 'Top Drawer Announcement' });
    await expect(topSheet).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(topSheet).toBeHidden();

    // 9. TooltipProvider warm skipDelay
    await page.getByTestId('tip-one').hover();
    await expect(
      page.locator('.tip-bubble.is-open', { hasText: 'First warm tooltip' }),
    ).toBeVisible();
    await page.getByTestId('tip-two').hover();
    await expect(
      page.locator('.tip-bubble.is-open', { hasText: 'Second warm tooltip' }),
    ).toBeVisible({ timeout: 250 });

    // 10. Menubar RTL arrow navigation
    const menubar = page.getByRole('menubar', { name: 'RTL Menubar' });
    const firstMenu = menubar.getByRole('menuitem', { name: 'First' });
    const secondMenu = menubar.getByRole('menuitem', { name: 'Second' });
    await firstMenu.focus();
    await page.keyboard.press('ArrowLeft');
    await expect(secondMenu).toBeFocused();

    // 11. Pagination getHref renders native <a> links
    await expect(page.locator('a[href="#page-3"] >> visible=true').first()).toBeVisible();

    // 12. Calendar leap year day focus/selection + Grid Keyboard nav
    const feb29 = page.locator('[data-slot="calendar"] [data-date="2028-02-29"]').last();
    await expect(feb29).toBeVisible();
    await feb29.click();
    await expect(page.getByTestId('calendar-val')).toHaveText('2028-02-29');

    // 13. DataTable sorting + pagination (handles responsive mobile sort vs desktop thead sort)
    const vw = page.viewportSize()?.width ?? 1280;
    if (vw >= 640) {
      await page.locator('thead .sort-btn', { hasText: 'Name' }).click();
    } else {
      await page
        .getByRole('group', { name: 'Sort table' })
        .getByRole('button', { name: 'Name' })
        .click();
    }
    await expect(page.locator('.table-shell tbody tr').first()).toContainText('Alice');

    // 14. Carousel keyboard navigation
    const carTrack = page.locator('[data-slot="carousel"] .car-track');
    await carTrack.focus();
    await page.keyboard.press('End');
    await expect(page.getByRole('button', { name: 'Go to slide 3' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    // 15. Sonner Toast action + Direction RTL + Chart SR table & empty fallback
    await page.getByTestId('fire-sonner-btn').click();
    const undoBtn = page.getByRole('button', { name: 'Undo' });
    await expect(undoBtn).toBeVisible();
    await undoBtn.click();
    await expect(page.getByTestId('toast-action-log')).toHaveText('undone');

    await expect(page.getByTestId('dir-probe')).toHaveAttribute('dir', 'rtl');
    await expect(page.getByText('No chart data available.')).toBeVisible();
    await expect(
      page.locator('table caption', { hasText: 'Monthly desktop chart' }),
    ).toBeAttached();

    // 16. SSR claim() revival first-click without duplication & Persistent Portal Navigate-Away Cleanup
    const claimedBtn = page.getByTestId('claimed-first-click-btn');
    await expect(claimedBtn).toHaveCount(1);
    await expect(claimedBtn).toHaveText('Claimed count: off');
    await claimedBtn.click();
    await expect(claimedBtn).toHaveText('Claimed count: on');
    await expect(claimedBtn).toHaveCount(1);

    await page.getByTestId('mount-nav-overlay').click();
    await expect(page.getByTestId('nav-portal-overlay')).toBeVisible();
    await expect(page.getByTestId('primitive-leak-counts')).not.toHaveText('0:0:0:0');
    await page.getByTestId('navigate-away-btn').click({ force: true });
    await expect(page.getByTestId('nav-portal-overlay')).toBeHidden();
    await expect(page.getByTestId('primitive-leak-counts')).toHaveText('0:0:0:0');

    expect(errors).toEqual([]);
  });

  test('narrow 320px viewport renders without horizontal page overflow', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 });
    await page.goto('/?harness=g2-parity');
    await expect(page.getByRole('heading', { name: 'Gate G2 Parity Harness' })).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1,
    );
    expect(overflow).toBe(false);
  });
});
