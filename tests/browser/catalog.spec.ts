import { test, expect } from '@playwright/test';
import axe from 'axe-core';

declare global {
  interface Window {
    axe: typeof axe;
  }
}

for (const title of [
  'Accordion',
  'Alert',
  'Table',
  'Badge',
  'Button Group',
  'Dropdown Menu',
  'Button',
  'Checkbox',
  'Code Block',
  'Example Block',
  'Example Viewer',
  'Icon',
  'Label',
  'Separator',
  'Kbd',
  'Item',
  'Skeleton',
  'Textarea',
  'Field',
  'Native Select',
  'Empty',
  'Spinner',
  'Toggle',
]) {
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

test('keyboard theme settings persist across registry entries', async ({ page }) => {
  await page.goto('/');
  const hue = page.getByRole('slider', { name: 'Hue', exact: true });
  const chroma = page.getByRole('slider', { name: 'Chroma', exact: true });
  const toggle = page.getByRole('button', { name: 'Dark mode' });
  await expect(hue).toHaveValue('219');
  await expect(chroma).toHaveValue('0');
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  const active = page.locator('nav [aria-current]');
  const frame = page.locator('#preview > div > section');
  const toolbar = page.locator('#preview > div > details > summary');
  const surface = (el: Element) => getComputedStyle(el).backgroundColor;
  const frameColor = await frame.evaluate(surface);
  const toolbarColor = await toolbar.evaluate(surface);
  const shell = await active.evaluate((el) => getComputedStyle(el).backgroundColor);
  await hue.press('Home');
  await hue.press('ArrowRight');
  await chroma.press('End');
  await expect(active).toHaveCSS('background-color', shell);
  await expect(frame).toHaveCSS('background-color', frameColor);
  await expect(toolbar).toHaveCSS('background-color', toolbarColor);
  await expect(page.locator('#preview .specimen')).toHaveCSS('--blokd-seed-chroma', '0.24');
  await toggle.click();
  await page.getByRole('link', { name: 'Example Block', exact: true }).click();
  await expect(hue).toHaveValue('1');
  await expect(chroma).toHaveValue('0.24');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
});

test('catalog accent maintains text and control contrast across the seed range', async ({
  page,
}) => {
  test.setTimeout(120_000);
  await page.goto('/');
  await page.goto('/?component=empty');
  const minimum = await page.evaluate(() => {
    const root = document.querySelector<HTMLElement>('#preview .specimen')!;
    const current = root.querySelector<HTMLElement>('button')!;
    current.style.transition = 'none';
    const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
    const cache = new Map<string, number>();
    function luminance(color: string) {
      const hit = cache.get(color);
      if (hit !== undefined) return hit;
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 1, 1);
      const [r, g, b] = Array.from(ctx.getImageData(0, 0, 1, 1).data).map((byte) => {
        const s = byte / 255;
        return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      });
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      cache.set(color, lum);
      return lum;
    }
    const ratio = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    let text = Infinity,
      control = Infinity;
    for (const mode of ['dark', 'light']) {
      root.dataset.blokdMode = mode;
      document.documentElement.dataset.blokdMode = mode;
      const bodyLum = luminance(getComputedStyle(document.body).backgroundColor);
      for (let h = 0; h <= 360; h += 5) {
        root.style.setProperty('--blokd-seed-hue', String(h));
        for (let c = 0; c <= 24; c++) {
          root.style.setProperty('--blokd-seed-chroma', String(c / 100));
          const style = getComputedStyle(current);
          const accent = luminance(style.backgroundColor);
          text = Math.min(text, ratio(accent, luminance(style.color)));
          control = Math.min(control, ratio(accent, bodyLum));
        }
      }
    }
    return { text, control };
  });
  expect(minimum.text).toBeGreaterThanOrEqual(4.5);
  expect(minimum.control).toBeGreaterThanOrEqual(3);
});

test('Button example centers the two outline buttons and labels the icon action', async ({
  page,
}) => {
  await page.goto('/?component=button');
  const row = page.locator('.specimen');
  const button = row.getByRole('button', { name: 'Button', exact: true });
  const submit = row.getByRole('button', { name: 'Submit', exact: true });
  await expect(button).toHaveAttribute('data-variant', 'outline');
  await expect(submit).toHaveAttribute('data-size', 'icon');
  await expect(submit.locator('svg')).toHaveAttribute('aria-hidden', 'true');
  const left = await button.boundingBox(),
    right = await submit.boundingBox(),
    outer = await row.boundingBox();
  expect(right!.width).toBe(right!.height);
  expect(right!.x - left!.x - left!.width).toBeCloseTo(8);
  expect((left!.x + right!.x + right!.width) / 2).toBeCloseTo(outer!.x + outer!.width / 2, 0);
  await button.focus();
  await page.keyboard.press('Tab');
  await expect(submit).toBeFocused();
});

test('Button chooses its label from the actual preview fill, including hover', async ({ page }) => {
  await page.goto('/?component=empty');
  const preview = page.locator('#preview .specimen');
  const button = preview.getByRole('button', { name: 'Create project', exact: true });
  await preview.evaluate((el) => {
    el.style.setProperty('--blokd-primary', '#ffdd55');
    el.style.setProperty('--blokd-primary-hover', '#251048');
  });
  await expect(button).toHaveCSS('color', 'rgb(0, 0, 0)');
  await button.hover();
  await expect(button).toHaveCSS('color', 'rgb(255, 255, 255)');
});

for (const group of ['Components', 'Primitives']) {
  test(group + ' label follows the upstream activation example', async ({ page }) => {
    await page.goto('/');
    await page
      .getByRole('navigation', { name: group, exact: true })
      .getByRole('link', { name: 'Label', exact: true })
      .click();
    const demo = page.locator('.specimen');
    if (group === 'Primitives') {
      const field = demo.getByRole('textbox', { name: 'First name' });
      await expect(field).toHaveValue('River Park');
      await expect(field).toHaveAttribute('data-slot', 'input');

      await demo.getByText('First name').click();
      await expect(field).toBeFocused();
      await expect(
        demo.evaluate(
          (el) =>
            !el
              .querySelector('label')!
              .dispatchEvent(
                new MouseEvent('mousedown', { bubbles: true, cancelable: true, detail: 2 }),
              ),
        ),
      ).resolves.toBe(true);
    } else {
      const checkbox = demo.getByRole('checkbox', { name: 'Accept terms and conditions' });
      const box = await demo.locator('.box').boundingBox();
      const label = await demo.getByText('Accept terms and conditions').boundingBox();
      expect(Math.abs(box!.y + box!.height / 2 - label!.y - label!.height / 2)).toBeLessThanOrEqual(
        2,
      );
      await demo.getByText('Accept terms and conditions').click();
      await expect(checkbox).toBeChecked();
      await checkbox.press('Space');
      await expect(checkbox).not.toBeChecked();
    }
  });
  test(group + ' separator matches the upstream layout and semantics', async ({ page }) => {
    await page.goto('/');
    await page
      .getByRole('navigation', { name: group, exact: true })
      .getByRole('link', { name: 'Separator', exact: true })
      .click();
    const demo = page.locator('.specimen');
    await expect(demo.getByText('Blokd UI')).toBeVisible();
    await expect(demo.locator('[data-orientation=horizontal]')).toHaveCSS('height', '1px');
    const vertical = demo.locator('[data-orientation=vertical]');
    await expect(vertical).toHaveCount(2);
    await expect(vertical.first()).toHaveCSS('height', '20px');
    await expect(vertical.first()).toHaveCSS('width', '1px');
    await expect(demo.getByRole('separator')).toHaveCount(group === 'Primitives' ? 1 : 0);
  });
}

test('Icon shows one standalone Lucide glyph', async ({ page }) => {
  await page.goto('/?component=icon');
  const specimen = page.locator('.specimen');
  const icon = specimen.getByRole('img', { name: 'Compass' });
  await expect(icon).toBeVisible();
  await expect(icon).toHaveAttribute('stroke', 'currentColor');
  expect(await icon.boundingBox()).toMatchObject({ width: 24, height: 24 });
  await expect(specimen.getByRole('button')).toHaveCount(0);
});

test('each catalog example fills its centered specimen with source closed and open', async ({
  page,
}) => {
  test.setTimeout(240_000);
  await page.goto('/');
  const urls = await page
    .locator('aside nav a')
    .evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).href));
  for (const url of urls) {
    await page.goto(url);
    const frame = page.locator('main > div > [data-slot="example-block"]');
    const example = frame.locator('.specimen > *').first();
    const disclosure = page.locator('main > div > details > summary');
    for (const open of [false, true]) {
      if (open) await disclosure.click();
      const outer = await frame.boundingBox();
      const inner = await example.boundingBox();
      const specimen = await frame.locator('.specimen').boundingBox();
      expect(Math.abs(inner!.width - specimen!.width), url).toBeLessThanOrEqual(1.5);
      expect(
        Math.abs(inner!.x + inner!.width / 2 - outer!.x - outer!.width / 2),
        url,
      ).toBeLessThanOrEqual(1.5);
      expect(
        Math.abs(inner!.y + inner!.height / 2 - outer!.y - outer!.height / 2),
        url,
      ).toBeLessThanOrEqual(1.5);
    }
  }
});

test('Input shows one focus indicator around the complete field', async ({ page }) => {
  await page.goto('/?component=input');
  const input = page.getByLabel('API key', { exact: true });
  await expect(input).toHaveAccessibleDescription('Enter a test key for this example.');
  const frame = page.locator('.specimen .control-wrap');
  const resting = await frame.evaluate((el) => getComputedStyle(el).boxShadow);
  await input.click();
  await expect(input).toHaveCSS('outline-style', 'none');
  await expect(frame).not.toHaveCSS('box-shadow', resting);
  await input.press('Tab');
  await page.keyboard.press('Shift+Tab');
  await expect(input).toBeFocused();
  await expect(input).toHaveCSS('outline-style', 'none');
  await expect(frame).not.toHaveCSS('box-shadow', resting);
  await page.emulateMedia({ forcedColors: 'active' });
  await expect(frame).toHaveCSS('outline-style', 'solid');
  await expect(input).toHaveCSS('outline-style', 'none');
});

test('nested Example Viewer uses the full specimen width', async ({ page }) => {
  await page.goto('/?component=example-viewer');
  const specimen = page.locator('.specimen');
  const viewer = specimen.locator(':scope > div');
  for (const open of [false, true]) {
    if (open) await viewer.locator('summary').click();
    const container = await specimen.boundingBox();
    const nested = await viewer.boundingBox();
    expect(Math.abs(container!.width - nested!.width)).toBeLessThanOrEqual(1);
  }
});

for (const [slug, label] of [
  ['toggle', 'Toggle bookmark'],
  ['toggle-primitive', 'Toggle italic'],
]) {
  test(slug + ' supports keyboard and pointer activation', async ({ page }) => {
    await page.goto('/?component=' + slug);
    const button = page.getByRole('button', { name: label });
    await expect(button).toHaveAttribute('aria-pressed', 'false');
    await button.press('Space');
    await expect(button).toHaveAttribute('data-state', 'on');
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await button.press('Enter');
    await expect(button).toHaveAttribute('aria-pressed', 'false');
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
  });
}

test('Item pin updates its description and action label with source expanded', async ({ page }) => {
  await page.goto('/?component=item');
  await page.locator('main summary').first().click();
  const pin = page.getByRole('button', { name: 'Pin', exact: true });
  const description = page.locator('[data-slot="item-description"]');
  await pin.click();
  await expect(description).toHaveText('Pinned to your library.');
  const unpin = page.getByRole('button', { name: 'Unpin', exact: true });
  await unpin.press('Space');
  await expect(description).toHaveText('A collection of observations from the field.');
  await expect(pin).toBeVisible();
});
test('Empty actions replace the empty state and allow returning to it', async ({ page }) => {
  await page.goto('/?component=empty');
  for (const [action, title] of [
    ['Create project', 'Untitled project'],
    ['Open sample', 'Field journal'],
  ]) {
    await page.getByRole('button', { name: action }).click();
    await expect(page.locator('[data-slot="item-title"]')).toHaveText(title);
    await page.getByRole('button', { name: 'Remove' }).click();
    await expect(page.locator('[data-slot="empty-title"]')).toHaveText('No projects yet');
  }
});
test('Skeleton respects reduced motion and preserves the profile layout', async ({ page }) => {
  await page.goto('/?component=skeleton');
  const shapes = page
    .getByRole('status', { name: 'Loading profile' })
    .locator('[data-slot="skeleton"]');
  await expect(shapes).toHaveCount(3);
  await expect(shapes.first()).toHaveCSS('animation-name', 'none');
  await expect(shapes.first()).toHaveCSS('width', '48px');
  await expect(shapes.last()).toHaveCSS('height', '16px');
});

test('native fields support keyboard entry and selection', async ({ page }) => {
  await page.goto('/?component=textarea');
  const message = page.getByRole('textbox', { name: 'Message' });
  await message.fill('First line');
  await message.press('Enter');
  await message.press('A');
  await expect(message).toHaveValue('First line\nA');
  await page.goto('/?component=native-select');
  const select = page.getByRole('combobox', { name: 'Select a fruit' });
  await select.focus();
  await select.press('ArrowDown');
  await expect(select).toHaveValue('apple');
});
test('Field labels activate their controls and the optional description is associated', async ({
  page,
}) => {
  await page.goto('/?component=field');
  const group = page.getByRole('group', { name: 'Notification preferences' });
  await group.getByText('Email address', { exact: true }).click();
  const email = group.getByRole('textbox', { name: 'Email address' });
  await expect(email).toBeFocused();
  await expect(email).toHaveAccessibleDescription('Where should we send your updates?');
  const frequency = group.getByRole('combobox', { name: 'Frequency' });
  await expect(frequency).toHaveAccessibleDescription('');
  await frequency.selectOption('daily');
  await expect(frequency).toHaveValue('daily');
});
test('Shared checkbox indicator animates and respects reduced motion', async ({ page }) => {
  for (const [slug, label] of [
    ['label', 'Accept terms and conditions'],
    ['checkbox', 'Save to library'],
  ]) {
    await page.goto('/?component=' + slug);
    const control = page.getByRole('checkbox', { name: label, exact: true });
    const indicator = control.locator('..').locator('.check-indicator');
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await expect(indicator).toHaveCSS('opacity', '0');
    await expect(indicator).toHaveCSS('transition-property', /opacity/);
    await page.getByText(label, { exact: true }).click();
    await expect(control).toBeChecked();
    await expect(indicator).toHaveCSS('opacity', '1');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(indicator).toHaveCSS('transition-duration', '0s');
    await control.press('Space');
    await expect(indicator).toHaveCSS('opacity', '0');
  }
  await expect(page.getByRole('checkbox', { name: 'Email updates' })).toHaveAccessibleDescription(
    'Receive a summary when a new edition is ready.',
  );
  await expect(page.getByRole('checkbox', { name: 'Include archived editions' })).toBeDisabled();
});
test('outline Button surfaces follow the example sliders in both modes', async ({ page }) => {
  await page.goto('/?component=button');
  const button = page.locator('.specimen button').first();
  await button.evaluate((el) => (el.style.transition = 'none'));
  const hue = page.getByRole('slider', { name: 'Hue' });
  const chroma = page.getByRole('slider', { name: 'Chroma' });
  async function setSlider(slider: typeof hue, value: string) {
    await slider.fill(value);
    await slider.dispatchEvent('input');
  }
  for (const mode of ['light', 'dark']) {
    if (mode === 'dark') await page.getByRole('button', { name: 'Dark mode' }).click();
    await setSlider(chroma, '0');
    const neutral = await button.evaluate((el) => getComputedStyle(el).backgroundColor);
    await setSlider(chroma, '0.2');
    await expect(button).not.toHaveCSS('background-color', neutral);
    const initial = await button.evaluate((el) => getComputedStyle(el).backgroundColor);
    await setSlider(hue, '70');
    await expect(button).not.toHaveCSS('background-color', initial);
    await setSlider(hue, '219');
    await setSlider(chroma, '0');
    await expect(button).toHaveCSS('background-color', neutral);
  }
});

test('nested Email field uses restrained surface, ink and edge chroma', async ({ page }) => {
  await page.goto('/?component=example-block');
  const field = page.getByRole('region', { name: 'Email field', exact: true });
  await field.locator('.control-wrap').evaluate((el) => {
    el.style.transition = 'none';
  });
  const hue = page.getByRole('slider', { name: 'Hue' });
  const chroma = page.getByRole('slider', { name: 'Chroma' });
  for (const mode of ['light', 'dark']) {
    if (mode === 'dark') await page.getByRole('button', { name: 'Dark mode' }).click();
    for (const hueValue of ['126', '270']) {
      await hue.fill(hueValue);
      for (const strength of [0, 0.12, 0.24]) {
        await chroma.fill(String(strength));
        const colors = await field.evaluate((panel) => {
          const input = panel.querySelector('input')!;
          return [
            getComputedStyle(panel).backgroundColor,
            getComputedStyle(input, '::placeholder').color,
            getComputedStyle(input.closest('.control-wrap')!).borderTopColor,
          ];
        });
        const ratios = [0.05, 0.02, 0.075];
        for (const [index, color] of colors.entries()) {
          const parts = /^oklch\(\S+ ([\d.e-]+) ([\d.]+)/.exec(color);
          expect(parts, color).toBeTruthy();
          expect(Number(parts![1])).toBeCloseTo(strength * ratios[index], 5);
          if (strength) expect(Number(parts![2])).toBeCloseTo(Number(hueValue));
        }
      }
    }
  }
});

test('textarea focus follows the restrained specimen accent in both modes', async ({ page }) => {
  await page.goto('/?component=textarea');
  const control = page.getByRole('textbox', { name: 'Message' });
  await page.getByRole('slider', { name: 'Chroma' }).fill('0.12');
  for (const mode of ['light', 'dark']) {
    if (mode === 'dark') await page.getByRole('button', { name: 'Dark mode' }).click();
    const colors = [];
    for (const hue of ['214', '35']) {
      await page.getByRole('slider', { name: 'Hue' }).fill(hue);
      await control.focus();
      const outline = await control.evaluate((el) => getComputedStyle(el).outlineColor);
      const match = /^oklab\(\S+ (\S+) ([^ )]+)/.exec(outline);
      expect(match, outline).toBeTruthy();
      expect(Math.hypot(Number(match![1]), Number(match![2]))).toBeLessThan(0.035);
      colors.push(outline);
    }
    expect(colors[0]).not.toBe(colors[1]);
  }
});

test('standalone Code Block highlights its own TypeScript in both modes', async ({ page }) => {
  await page.goto('/?component=code-block');
  const listing = page.locator('.specimen [data-slot="code-block-content"]');
  for (const mode of ['light', 'dark']) {
    if (mode === 'dark') await page.getByRole('button', { name: 'Dark mode' }).click();
    const tokens = listing.locator('.blokd-code-token');
    await expect(tokens.first()).toBeVisible();
    await expect(listing).toHaveText('let meetingPlace = "North lawn";');
    expect(
      await tokens.evaluateAll(
        (nodes) => new Set(nodes.map((node) => getComputedStyle(node).color)).size,
      ),
    ).toBeGreaterThan(1);
  }
});

test('mail menu supports keyboard submenu selection and remembers the label', async ({ page }) => {
  await page.goto('/?component=button-group');
  const trigger = page.getByRole('button', { name: 'More options' });
  await trigger.focus();
  await trigger.press('ArrowDown');
  await expect(page.getByRole('menuitem', { name: 'Mark as Read' })).toBeFocused();
  await page.keyboard.press('l');
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('menuitemradio', { name: 'Personal' })).toBeChecked();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page.getByRole('menuitem', { name: 'Label As...' }).click();
  await expect(page.getByRole('menuitemradio', { name: 'Work' })).toBeChecked();
});
test('account dropdown dismisses one level at a time and skips disabled items', async ({
  page,
}) => {
  await page.goto('/?component=dropdown-menu');
  const trigger = page.getByRole('button', { name: 'Open', exact: true });
  await trigger.click();
  const invite = page.getByRole('menuitem', { name: 'Invite users' });
  await invite.focus();
  await invite.press('ArrowRight');
  await expect(page.getByRole('menuitem', { name: 'Email', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(invite).toBeFocused();
  await invite.press('End');
  await page.keyboard.press('ArrowUp');
  await expect(page.getByRole('menuitem', { name: 'Support' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
});

test('Table exposes the invoice headers, caption and total and contains narrow-screen overflow', async ({
  page,
}) => {
  await page.goto('/?component=table');
  const table = page.getByRole('table', { name: 'A list of your recent invoices.' });
  await expect(table.getByRole('columnheader')).toHaveText([
    'Invoice',
    'Status',
    'Method',
    'Amount',
  ]);
  await expect(table.locator('tbody tr')).toHaveCount(7);
  await expect(table.locator('tfoot td:first-child')).toHaveAttribute('colspan', '3');
  await expect(table.locator('tfoot td:last-child')).toHaveText('$2,250.00');
  await page.setViewportSize({ width: 320, height: 700 });
  const frame = table.locator('..');
  expect(await frame.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
test('Alert renders the two documented callout compositions', async ({ page }) => {
  await page.goto('/?component=alert');
  const alerts = page.locator('.specimen').getByRole('alert');
  await expect(alerts).toHaveCount(2);
  await expect(alerts.locator('[data-slot="alert-title"]')).toHaveText([
    'Payment successful',
    'New feature available',
  ]);
  await expect(alerts.locator('svg')).toHaveCount(2);
  await expect(alerts.locator('[data-slot="alert-description"]')).toHaveCount(2);
});

test('Primitives and G1/G2 Component catalog entries render live examples with zero axe violations', async ({
  page,
}) => {
  test.setTimeout(240_000);
  await page.goto('/');
  await page.addScriptTag({ content: axe.source });

  const primitiveNav = page.getByRole('navigation', { name: 'Primitives', exact: true });
  await expect(primitiveNav.getByRole('link')).toHaveCount(15);

  for (const [group, title] of [
    ['Primitives', 'Slot'],
    ['Primitives', 'Context & IDs'],
    ['Primitives', 'Controllable State'],
    ['Primitives', 'Presence'],
    ['Primitives', 'Portal'],
    ['Primitives', 'Dismissable Layer'],
    ['Primitives', 'Focus Scope'],
    ['Primitives', 'Scroll Lock'],
    ['Primitives', 'Roving Focus'],
    ['Primitives', 'Floating Position'],
    ['Primitives', 'Form Control'],
    ['Primitives', 'A11y & Announcer'],
    ['Components', 'Dialog'],
    ['Components', 'Alert Dialog'],
    ['Components', 'Popover'],
    ['Components', 'Select'],
    ['Components', 'Tabs'],
    ['Components', 'Switch'],
    ['Components', 'Card'],
    ['Components', 'Toast'],
    ['Components', 'Typography'],
    ['Components', 'Radio Group'],
    ['Components', 'Toggle Group'],
    ['Components', 'Input Group'],
    ['Components', 'Input OTP'],
    ['Components', 'Form'],
    ['Components', 'Calendar'],
    ['Components', 'Date Picker'],
    ['Components', 'Data Table'],
    ['Components', 'Menubar'],
    ['Components', 'Resizable'],
    ['Components', 'Carousel'],
    ['Components', 'Sidebar'],
    ['Components', 'Sonner'],
    ['Components', 'Chart'],
    ['Components', 'Direction'],
  ] as const) {
    const link = page
      .getByRole('navigation', { name: group, exact: true })
      .getByRole('link', { name: title, exact: true });
    await link.click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
    if (!(await page.evaluate(() => Boolean(window.axe)))) {
      await page.addScriptTag({ content: axe.source });
    }
    const violations = await page.evaluate(async () =>
      (await window.axe.run(document)).violations.map((issue) => issue.id),
    );
    expect(violations, `${group} -> ${title}`).toEqual([]);
  }
});
