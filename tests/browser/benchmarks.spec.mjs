import { test, expect } from '@playwright/test';

const route = (language, file = 'benchmarks.html') => `${language === 'en' ? '/en/' : '/'}${file}`;
const noOverflow = async page => expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
const ready = async (page, path) => {
  await page.goto(path);
  await expect(page.locator('#page-title')).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
};

// Navigation and anchors exercise actual destinations, including English <base> handling.
test('the benchmark directory is reachable at phone, tablet and desktop widths and preserves its language and anchor', async ({ page, isMobile }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const language of ['zh', 'en']) {
    const widths = isMobile ? [320, 390] : [900, 1024, 1165, 1440];
    const label = language === 'en' ? 'Benchmarks' : '评测';
    const menu = page.locator('#menu-toggle');
    const link = page.locator('.header-nav a').filter({ hasText: label });
    await page.setViewportSize({ width: widths[0], height: 900 });
    await ready(page, route(language, 'about.html'));
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      await noOverflow(page);
      if (await menu.isVisible()) {
        await menu.click();
        await expect(menu).toHaveAttribute('aria-expanded', 'true');
      }
      await expect(link).toBeVisible();
      if (width !== widths.at(-1) && await menu.isVisible()) await menu.click();
    }
    await link.click();
    await expect(page).toHaveURL(url => url.pathname === route(language));
    await expect(page.locator('.header-nav a[aria-current="page"]')).toHaveText(label);
    const cards = page.locator('article.benchmark-card');
    const ids = await cards.evaluateAll(elements => elements.map(element => element.id));
    expect(ids.length).toBeGreaterThan(0);
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      await noOverflow(page);
    }
    await page.locator('#page-title').focus();
    const visited = new Set();
    for (let step = 0; step < ids.length * 6 && visited.size < ids.length; step += 1) {
      await page.keyboard.press('Tab');
      const id = await page.evaluate(() => document.activeElement.matches('article.benchmark-card h3 a') ? document.activeElement.closest('article').id : null);
      if (id) visited.add(id);
    }
    expect([...visited].sort(), 'Each official leaderboard title is reachable with Tab').toEqual(ids.sort());
    await ready(page, route(language) + '#agent-benchmarks');
    await expect(page).toHaveURL(url => url.pathname === route(language) && url.hash === '#agent-benchmarks');
    const next = language === 'en' ? 'zh' : 'en';
    if (await menu.isVisible()) {
      await menu.click();
      await page.locator(`.mobile-language [data-language="${next}"]`).click();
    } else {
      await page.locator('#language-toggle').click();
      await page.locator(`#language-options [data-language="${next}"]`).click();
    }
    await expect(page).toHaveURL(url => url.pathname === route(next) && url.hash === '#agent-benchmarks');
    await expect(page.locator('html')).toHaveAttribute('lang', next === 'en' ? 'en' : 'zh-CN');
    await expect(page.locator('#agent-benchmarks')).toBeInViewport();
    await noOverflow(page);
  }
  expect(errors).toEqual([]);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('benchmark titles and group anchors are reachable in both static editions', async ({ page }) => {
    for (const language of ['zh', 'en']) {
      await ready(page, route(language, 'about.html') + '#historical-evaluations');
      await expect(page.locator('#historical-evaluations')).toBeInViewport();
      const legacy = page.getByRole('link', { name: /GDPval-AA v2\.1/ });
      await expect(legacy).toHaveAttribute('href', 'https://artificialanalysis.ai/evaluations/gdpval-aa');
      await expect(legacy).toContainText(/Legacy.*v5\.0/);
      await ready(page, route(language));
      await expect(page.locator('article.benchmark-card h3 a').first()).toBeVisible();
      const groups = await page.locator('section.benchmark-group').evaluateAll(elements => elements.map(element => element.id));
      expect(groups.length).toBeGreaterThan(0);
      for (const id of groups) {
        await ready(page, route(language) + `#${id}`);
        await expect(page).toHaveURL(url => url.pathname === route(language) && url.hash === `#${id}`);
        await expect(page.locator(`#${id}`)).toBeInViewport();
        await noOverflow(page);
      }
    }
  });
});

test('the lightweight directory loads timelines only on demand and finds benchmark aliases', async ({ page, isMobile }) => {
  await ready(page, '/benchmarks.html');
  expect(await page.evaluate(() => performance.getEntriesByType('resource').filter(item => /\/data[-.]/.test(item.name)))).toEqual([]);
  const board = page.locator('#benchmark-aa-image');
  const facts = board.locator('.benchmark-facts');
  if (isMobile) {
    await expect(facts).toBeHidden();
    await board.locator('.benchmark-toggle').click();
    await expect(facts).toBeVisible();
  } else await expect(facts).toBeVisible();
  await page.locator('#search-toggle').click();
  await page.locator('#search').fill('AA');
  await expect(page.locator('.search-result').first()).toHaveText(/Artificial Analysis/);
  await page.locator('#search').fill('Terminal-Bench');
  await page.locator('.search-board').first().click();
  await expect(page).toHaveURL(/#benchmark-terminal-bench$/);
  await expect(page.locator('#benchmark-terminal-bench')).toBeInViewport();
});
