import { expect, test } from '@playwright/test';

test.describe('UI-003 Headless Primitives Browser Suite (PR-01 through PR-12)', () => {
  test('PR-01 & PR-02: Slot event/ref/class composition and DOM-ordered Collection', async ({
    page,
  }) => {
    await page.goto('/?harness=primitives');
    const composedBtn = page.getByTestId('slot-composed-btn');
    await expect(composedBtn).toHaveClass('from-slot from-user');
    await expect(composedBtn).toHaveAttribute('data-slot-active', 'yes');
    await expect(page.getByTestId('slot-refs')).toHaveText('true');

    await composedBtn.click();
    await expect(page.getByTestId('slot-log')).toHaveText('user,primitive');

    // Enable preventDefault in user handler -> primitive handler must not fire
    await page.getByTestId('toggle-cancel-slot').click();
    await composedBtn.click();
    await expect(page.getByTestId('slot-log')).toHaveText('user,primitive,user');

    // PR-02 Collection DOM order
    await page.getByTestId('read-collection').click();
    await expect(page.getByTestId('collection-order')).toHaveText('One,Two');

    await page.getByTestId('prepend-collection-item').click();
    await page.getByTestId('read-collection').click();
    await expect(page.getByTestId('collection-order')).toHaveText('Zero,One,Two');

    await page.getByTestId('prepend-collection-item').click();
    await page.getByTestId('read-collection').click();
    await expect(page.getByTestId('collection-order')).toHaveText('One,Two');
  });

  test('PR-04: Presence handles enter/exit transitions and rapid close-reopen interruption without stale timers', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto('/?harness=primitives');

    const toggle = page.getByTestId('toggle-presence');
    const box = page.getByTestId('presence-box');
    await expect(box).toHaveCount(0);

    // Open
    await toggle.click();
    await expect(box).toHaveAttribute('data-phase', 'mounted');

    // Rapid close -> immediate reopen before 120ms transition finishes
    await toggle.click();
    await expect(box).toHaveAttribute('data-phase', 'exiting');
    await toggle.click();
    await expect(box).toHaveAttribute('data-phase', 'mounted');
    await page.waitForTimeout(280);
    await expect(box).toBeVisible();
    await expect(page.getByTestId('presence-exits')).toHaveText('0');

    // Clean close -> waits for exit transition then unmounts
    await toggle.click();
    await expect(box).toHaveCount(0);
    await expect(page.getByTestId('presence-exits')).toHaveText('1');
  });

  test('PR-05, PR-06, PR-07, PR-08 & PR-12: Nested Portal + DismissableLayer + Shadow-DOM FocusScope + ScrollLock/Inert + Zero Leak', async ({
    page,
  }) => {
    await page.goto('/?harness=primitives');
    const openOuter = page.getByTestId('open-outer-modal');
    await openOuter.focus();
    await openOuter.click();

    const outer = page.getByTestId('outer-modal');
    await expect(outer).toBeVisible();

    // First tabbable inside outer modal receives initial focus
    const outerFirst = page.getByTestId('outer-modal-first');
    await expect(outerFirst).toBeFocused();

    // Verify Tab traverses into Shadow DOM custom element and wraps around
    await page.keyboard.press('Tab');
    const shadowFocused = await page.evaluate(() => {
      let cur: Element | null = document.activeElement;
      while (cur?.shadowRoot?.activeElement) cur = cur.shadowRoot.activeElement;
      return cur?.textContent;
    });
    expect(shadowFocused).toBe('Shadow Inner Action');

    await page.keyboard.press('Tab');
    await expect(page.getByTestId('outer-modal-close')).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(page.getByTestId('open-inner-modal')).toBeFocused();
    // Next Tab wraps back to first button inside outer modal!
    await page.keyboard.press('Tab');
    await expect(outerFirst).toBeFocused();
    // Shift+Tab wraps backward to last button inside outer modal!
    await page.keyboard.press('Shift+Tab');
    await expect(page.getByTestId('open-inner-modal')).toBeFocused();

    // Verify background app root is marked inert & body scroll is locked
    const appInert = await page.evaluate(() => ({
      appAriaHidden: document.getElementById('app')?.getAttribute('aria-hidden'),
      bodyOverflow: document.body.style.overflow,
    }));
    expect(appInert).toEqual({ appAriaHidden: 'true', bodyOverflow: 'hidden' });

    // Open nested inner modal
    await page.getByTestId('open-inner-modal').click();
    const inner = page.getByTestId('inner-modal');
    await expect(inner).toBeVisible();
    await expect(page.getByTestId('inner-modal-first')).toBeFocused();

    // Clicking inside portaled inner modal MUST NOT dismiss outer modal!
    await page.getByTestId('inner-modal-first').click();
    await expect(outer).toBeVisible();
    await expect(inner).toBeVisible();

    // Escape closes ONLY top (inner) modal, keeping outer modal open & body scroll locked!
    await page.keyboard.press('Escape');
    await expect(inner).toHaveCount(0);
    await expect(outer).toBeVisible();
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('hidden');

    // Second Escape closes outer modal, restores focus to trigger, unlocks scroll & removes inert!
    await page.keyboard.press('Escape');
    await expect(outer).toHaveCount(0);
    await expect(openOuter).toBeFocused();

    await page.getByTestId('refresh-diagnostics').click();
    expect(JSON.parse(await page.getByTestId('diag-json').innerText())).toEqual({
      layers: 0,
      scopes: 0,
      locks: 0,
      floating: 0,
      portals: 0,
      liveRegions: 0,
    });
    expect(
      await page.evaluate(() => document.getElementById('app')?.getAttribute('aria-hidden')),
    ).toBeNull();
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('');

    // Disconnected trigger fallback: opening from ephemeral button that unmounts itself
    await page.getByTestId('open-ephemeral-modal').click();
    await expect(page.getByTestId('ephemeral-modal')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('ephemeral-modal')).toHaveCount(0);

    await page.getByTestId('refresh-diagnostics').click();
    expect(JSON.parse(await page.getByTestId('diag-json').innerText())).toEqual({
      layers: 0,
      scopes: 0,
      locks: 0,
      floating: 0,
      portals: 0,
      liveRegions: 0,
    });
  });

  test('PR-09: RovingFocus single tab stop, disabled skip, RTL arrows, typeahead & dynamic mutation recovery', async ({
    page,
  }) => {
    await page.goto('/?harness=primitives');
    const alpha = page.getByTestId('stop-alpha');
    const beta = page.getByTestId('stop-beta');
    const gamma = page.getByTestId('stop-gamma');
    const delta = page.getByTestId('stop-delta');

    // Exactly one tabbable stop
    await expect(alpha).toHaveAttribute('tabindex', '0');
    await expect(beta).toHaveAttribute('tabindex', '-1');
    await expect(gamma).toHaveAttribute('tabindex', '-1');
    await expect(delta).toHaveAttribute('tabindex', '-1');

    // Disable Beta and arrow-navigate from Alpha -> skips Beta and lands on Gamma
    await page.getByTestId('disable-second-stop').click();
    await alpha.focus();
    await page.keyboard.press('ArrowRight');
    await expect(gamma).toBeFocused();
    await expect(gamma).toHaveAttribute('tabindex', '0');
    await expect(alpha).toHaveAttribute('tabindex', '-1');

    // Typeahead 'd' jumps to Delta; Home jumps to Alpha; End jumps to Delta
    await page.keyboard.press('d');
    await expect(delta).toBeFocused();
    await page.keyboard.press('Home');
    await expect(alpha).toBeFocused();
    await page.keyboard.press('End');
    await expect(delta).toBeFocused();

    // RTL arrow reversal: ArrowLeft moves forward (Delta -> wrap -> Alpha -> Gamma), ArrowRight moves backward
    await page.getByTestId('toggle-roving-rtl').click();
    await alpha.focus();
    await page.keyboard.press('ArrowLeft');
    await expect(gamma).toBeFocused();

    // Dynamic DOM removal of active stop recovers tabIndex=0 onto an enabled stop
    await page.getByTestId('remove-third-stop').click();
    await expect(gamma).toHaveCount(0);
    const tabZeroCount = await page.getByTestId('roving-toolbar').locator('[tabindex="0"]').count();
    expect(tabZeroCount).toBe(1);
  });

  test('PR-10, PR-11 & PR-12: Viewport-edge Floating flip/cleanup, FormData/validity/reset & twin LiveRegions', async ({
    page,
  }) => {
    await page.goto('/?harness=primitives');

    // PR-10 Floating: bottom-right anchor flips to top and cleans up observers on close
    await page.getByTestId('edge-anchor').click();
    const popup = page.getByTestId('floating-popup');
    await expect(popup).toBeVisible();
    await expect(popup).toHaveAttribute('data-side', 'top');
    const box = (await popup.boundingBox())!;
    const vp = page.viewportSize()!;
    expect(box.x + box.width).toBeLessThanOrEqual(vp.width - 11);

    await page.getByTestId('edge-anchor').click();
    await expect(popup).toHaveCount(0);
    await page.getByTestId('refresh-diagnostics').click();
    expect(JSON.parse(await page.getByTestId('diag-json').innerText()).floating).toBe(0);

    // PR-11 Form association: required validation, FormData submission, disabled exclusion, and reset
    await page.getByTestId('toggle-form-required').click();
    await page.getByTestId('check-form-validity').click();
    await expect(page.getByTestId('form-valid')).toHaveText('false');

    await page.getByTestId('custom-checkbox').click();
    await page.getByTestId('check-form-validity').click();
    await expect(page.getByTestId('form-valid')).toHaveText('true');

    await page.getByTestId('submit-form').click();
    await expect(page.getByTestId('form-data')).toHaveText('{"terms":"accepted"}');

    // Disabled excludes field from FormData
    await page.getByTestId('toggle-form-disabled').click();
    await page.getByTestId('submit-form').click();
    await expect(page.getByTestId('form-data')).toHaveText('{}');
    await page.getByTestId('toggle-form-disabled').click();

    // Native form reset restores custom controllable state back to default (false)
    await page.getByTestId('reset-form').click();
    await expect(page.getByTestId('custom-checkbox')).toHaveAttribute('aria-checked', 'false');

    // PR-12 Live region announcements alternate twin regions and stay exempt from modal inertness
    await page.getByTestId('announce-polite').click();
    const firstSlots = await page.evaluate(() =>
      Array.from(document.querySelectorAll('[data-blokd-live-region="polite"] [aria-live]')).map(
        (el) => el.textContent,
      ),
    );
    expect(firstSlots).toEqual(['Changes saved', '']);

    await page.getByTestId('announce-polite').click();
    const secondSlots = await page.evaluate(() =>
      Array.from(document.querySelectorAll('[data-blokd-live-region="polite"] [aria-live]')).map(
        (el) => el.textContent,
      ),
    );
    expect(secondSlots).toEqual(['', 'Changes saved']);

    await page.getByTestId('clear-live').click();
    await page.getByTestId('refresh-diagnostics').click();
    expect(JSON.parse(await page.getByTestId('diag-json').innerText()).liveRegions).toBe(0);
  });
});
