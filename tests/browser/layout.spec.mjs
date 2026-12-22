import { test, expect } from '@playwright/test';

const timelines = ['index.html', 'agents.html', 'hardware.html', 'technology.html'];
const rowCount = page => page.locator('#company-filters > :not([hidden])').evaluateAll(elements => new Set(elements.map(element => Math.round(element.getBoundingClientRect().top))).size);
const ready = async (page, route) => {
  await page.goto(route);
  await expect(page.locator('.release-card').first()).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
};

for (const language of ['zh', 'en']) {
  test(`${language}: first-screen content and organization filters fit desktop and phone widths`, async ({ page, isMobile }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const widths = isMobile ? [320, 390, 430] : [1165, 1440];
    const height = isMobile ? 844 : 747;
    for (const file of timelines) {
      await page.setViewportSize({ width: widths[0], height });
      await ready(page, `${language === 'en' ? '/en/' : '/'}${file}`);
      for (const width of widths) {
        if (width !== widths[0]) await page.setViewportSize({ width, height });
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
        if (isMobile) {
          await expect.poll(() => rowCount(page), { message: `${width}px ${file}: collapsed organizations occupy at most two rows, including More` }).toBeLessThanOrEqual(2);
          await expect(page.locator('#company-disclosure')).toHaveAttribute('aria-expanded', 'false');
          expect(await page.locator('.filter-options select:visible').evaluateAll(elements => elements.every(element => element.getBoundingClientRect().height >= 44))).toBe(true);
        } else {
          await expect(page.locator('[data-company-filter][hidden]:not(:disabled.is-empty)')).toHaveCount(0);
          await expect(page.locator('[data-company-filter]:disabled:not([hidden])')).toHaveCount(0);
          const total = Number(await page.locator('#company-total').textContent());
          await expect(page.locator('[data-company-filter]:not([hidden])')).toHaveCount(total + 1);
          await expect(page.locator('#company-disclosure')).toBeHidden();
        }
        await expect.poll(() => page.locator('.card-title').first().evaluate(title => title.getBoundingClientRect().bottom), {
          message: `${width}px ${file}: first entry title is visible without scrolling`,
        }).toBeLessThanOrEqual(height);
      }
    }
    if (isMobile) {
      await ready(page, `${language === 'en' ? '/en/' : '/'}agents.html`);
      const disclosure = page.locator('#company-disclosure');
      await disclosure.focus();
      await page.keyboard.press('Enter');
      await expect(disclosure).toHaveAttribute('aria-expanded', 'true');
      await page.locator('[data-company-filter="factory"]').click();
      await disclosure.focus();
      await page.keyboard.press('Enter');
      await expect(disclosure).toHaveAttribute('aria-expanded', 'false');
      await expect(disclosure).toBeFocused();
      for (const width of [320, 430, 390]) {
        await page.setViewportSize({ width, height: 844 });
        await expect(page.locator('[data-company-filter="factory"]')).toBeVisible();
        await expect(page.locator('[data-company-filter="factory"]')).toHaveAttribute('aria-pressed', 'true');
        await expect.poll(() => rowCount(page)).toBeLessThanOrEqual(2);
        await expect(page.locator('#results-count')).toBeVisible();
      }
      await disclosure.focus();
      await page.keyboard.press('Enter');
      await page.setViewportSize({ width: 1165, height: 844 });
      await expect(disclosure).toBeHidden();
      await expect(page.locator('[data-company-filter][hidden]')).toHaveCount(0);
      await page.setViewportSize({ width: 390, height: 844 });
      await expect(disclosure).toHaveAttribute('aria-expanded', 'true');
      await expect(page.locator('[data-company-filter][hidden]')).toHaveCount(0);
      await expect(page.locator('.release-card:not([data-company="factory"])')).toHaveCount(0);
    }
    expect(errors).toEqual([]);
  });
}

test('region and ranking pickers keep native selection and keyboard navigation', async ({ page, isMobile }) => {
  await ready(page, '/index.html');
  if (isMobile) await page.locator('#filter-toggle').click();
  const region = page.locator('#region-select');
  const customPicker = await page.evaluate(() =>
    matchMedia('(hover: hover) and (pointer: fine)').matches &&
    CSS.supports('appearance: base-select') && CSS.supports('selector(::picker(select))'));
  if (customPicker) {
    await region.click();
    await expect(region.locator('option:checked')).toBeInViewport();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
  } else {
    await region.selectOption('cn');
  }
  await expect(region).toHaveValue('cn');
  await expect(page).toHaveURL(/region=cn/);
  const sort = page.locator('#sort-button');
  if (customPicker) {
    await sort.click();
    await expect(sort.locator('option[value="aa"]')).toBeInViewport();
    await page.keyboard.press('Escape');
    await expect(sort).toHaveValue('desc');
  }
  await sort.selectOption('aa');
  await expect(region).toHaveValue('cn');
  await expect(page.locator('.score-table tbody tr').first()).toBeVisible();
});

test('explore bars share a baseline and expose counts even in sparse years', async ({ page, isMobile }) => {
  await page.goto('/explore.html');
  const years = page.locator('.journey-years [data-year]');
  await expect(years.first()).toBeVisible();
  const bars = await years.evaluateAll(buttons => buttons.map(button => {
    const bar = button.querySelector('.journey-year-bar').getBoundingClientRect();
    const count = button.querySelector('.journey-year-count');
    const box = count.getBoundingClientRect();
    return { count: Number(count.textContent), height: bar.height, bottom: bar.bottom,
      labelGap: bar.top - box.bottom, offset: Math.abs(bar.x + bar.width / 2 - box.x - box.width / 2) };
  }));
  const peak = Math.max(...bars.map(bar => bar.count));
  const tallest = Math.max(...bars.map(bar => bar.height));
  for (const bar of bars) {
    expect(bar.height).toBeCloseTo(Math.max(2, tallest * bar.count / peak), 1);
    expect(bar.bottom).toBeCloseTo(bars[0].bottom, 1);
    expect(bar.labelGap).toBeGreaterThanOrEqual(3);
    expect(bar.offset).toBeLessThan(1);
  }
  if (!isMobile) {
    const detail = page.locator('.journey-breakdown');
    await years.first().hover();
    await expect(detail).toBeInViewport({ ratio: 1 });
    const total = await detail.locator('strong').evaluateAll(items => items.reduce((sum, n) => sum + Number(n.textContent), 0));
    expect(total).toEqual(bars[0].count);
    await page.keyboard.press('Escape');
    await expect(detail).toBeHidden();
    await years.last().focus();
    await expect(detail).toBeInViewport({ ratio: 1 });
  }
  await years.nth(1).click();
  await expect(years.nth(1)).toHaveAttribute('aria-current', 'date');
  await expect(page.locator('.journey-breakdown')).toBeHidden();
  if (isMobile) {
    await page.setViewportSize({ width: 320, height: 740 });
    await page.goto('/en/explore.html');
    const legend = page.locator('.journey-legend > span');
    await expect(legend).toHaveCount(4);
    const rows = await legend.evaluateAll(items => items.map(item => item.offsetTop));
    expect(rows[0]).toBe(rows[1]);
    expect(rows[1]).toBeLessThan(rows[2]);
    expect(rows[2]).toBe(rows[3]);
  }
});
