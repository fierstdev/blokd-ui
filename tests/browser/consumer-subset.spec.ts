import { expect, test } from '@playwright/test';
import axe from 'axe-core';

test.describe('UI-006 Consumer Subset & Flow Custom Element Fixtures', () => {
  test('Reference App: validates forms, invites via Dialog, revokes via DropdownMenu + AlertDialog, and passes axe', async ({
    page,
  }) => {
    await page.goto('/?harness=consumer-reference');
    const root = page.getByTestId('consumer-reference');
    await expect(root.getByRole('heading', { name: 'Workspace Administration' })).toBeVisible();

    await page.addScriptTag({ content: axe.source });
    const initialViolations = await page.evaluate(async () =>
      (await window.axe.run(document)).violations.map((v) => v.id),
    );
    expect(initialViolations).toEqual([]);

    // 1. Invite a new member via Dialog and verify Table updates
    const table = page.getByRole('table', { name: 'Team members' });
    await expect(table.locator('tbody tr')).toHaveCount(2);

    await page.getByTestId('open-invite-dialog').click();
    const dialog = page.getByRole('dialog', { name: 'Invite team member' });
    await expect(dialog).toBeVisible();
    await dialog.getByLabel('Full name').fill('Margaret Hamilton');
    await dialog.getByLabel('Work email').fill('margaret@fierst.dev');
    await page.getByTestId('confirm-invite-btn').click();
    await expect(dialog).toBeHidden();
    await expect(table.locator('tbody tr')).toHaveCount(3);
    await expect(table).toContainText('Margaret Hamilton');

    // 2. Open row DropdownMenu -> Revoke access via AlertDialog
    await page.getByRole('button', { name: 'Manage Grace Hopper' }).click();
    await page.getByRole('menuitem', { name: 'Revoke access' }).click();
    const alertDlg = page.getByRole('dialog', { name: 'Revoke member access?' });
    await expect(alertDlg).toBeVisible();
    await alertDlg.getByRole('button', { name: 'Revoke Access' }).click();
    await expect(alertDlg).toBeHidden();
    await expect(table.locator('tbody tr')).toHaveCount(2);
    await expect(table).not.toContainText('Grace Hopper');

    // 3. Switch to Account Form tab and verify validation + FormData submission across Input, Select, Switch, Checkbox, Textarea
    await page.getByRole('tab', { name: 'Account Form' }).click();
    const form = page.getByTestId('account-form');
    await expect(form).toBeVisible();

    // Submit empty -> validation error
    await page.getByTestId('save-account-btn').click();
    await expect(page.getByTestId('form-error')).toContainText('valid billing email');

    await form.getByLabel('Billing email').fill('ops@fierst.dev');
    await page.getByTestId('save-account-btn').click();
    await expect(page.getByTestId('form-error')).toContainText('accept the workspace terms');

    // Select "Enterprise" option in custom Select
    await form.getByRole('combobox', { name: 'Subscription tier' }).click();
    await page.getByRole('option', { name: 'Enterprise' }).click();

    // Toggle custom Switch off, fill Textarea, check Checkbox, and submit
    await form.getByRole('switch', { name: 'Security audit alerts' }).click();
    await form.getByPlaceholder('Optional rollout window...').fill('Sunday 02:00 UTC');
    await form.getByText('I confirm these organization billing settings').click();
    await page.getByTestId('save-account-btn').click();

    await expect(page.getByTestId('form-error')).toHaveCount(0);
    expect(JSON.parse(await page.getByTestId('saved-payload').innerText())).toEqual({
      billingEmail: 'ops@fierst.dev',
      plan: 'enterprise',
      auditAlerts: false,
      notes: 'Sunday 02:00 UTC',
    });
  });

  test('Standalone Flow Custom Element (<blokd-approval-widget>) embeds in plain HTML with Shadow DOM focus and custom events', async ({
    page,
  }) => {
    await page.route('**/flow-embed-host.html', (route) =>
      route.fulfill({
        contentType: 'text/html',
        body: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>External Flow Host</title>
    <script type="module" src="/downloads/flow-approval-widget.js"></script>
  </head>
  <body>
    <blokd-approval-widget
      id="approval-card"
      title="Deploy Production Release"
      run-id="flow-run-42"
      style="--blokd-primary: rgb(12, 120, 80);"
    ></blokd-approval-widget>
    <output id="host-event-log">pending</output>
    <script>
      document.getElementById('approval-card').addEventListener('blokd-decision', (e) => {
        document.getElementById('host-event-log').textContent = JSON.stringify(e.detail);
      });
    </script>
  </body>
</html>`,
      }),
    );

    await page.goto('/flow-embed-host.html');
    const host = page.locator('blokd-approval-widget');
    const region = host.getByRole('region', { name: 'Deploy Production Release' });
    await expect(region).toBeVisible();
    await expect(host.getByText('flow-run-42')).toBeVisible();

    const approveBtn = host.getByRole('button', { name: 'Approve' });
    await expect(approveBtn).toHaveCSS('background-color', 'rgb(12, 120, 80)');

    await host.getByLabel('Reviewer note').fill('Verified in staging');
    await approveBtn.click();

    await expect(host.getByRole('status')).toHaveText('Decision recorded: approved');
    expect(JSON.parse(await page.locator('#host-event-log').innerText())).toEqual({
      runId: 'flow-run-42',
      status: 'approved',
      note: 'Verified in staging',
      tabbableCount: 3,
    });
  });
});
