import { test as base, expect } from '@playwright/test';

const test = base.extend({
  clientErrors: [async ({ page }, use) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => {
      if (response.status() >= 400 && new URL(response.url()).origin === new URL(page.url()).origin) {
        errors.push(`${response.status()} ${new URL(response.url()).pathname}`);
      }
    });
    await use(errors);
    expect(errors, 'No uncaught application errors or missing local assets').toEqual([]);
  }, { auto: true }],
});

const pages = ['index.html', 'agents.html', 'hardware.html', 'technology.html', 'explore.html', 'benchmarks.html', 'about.html'];
const route = (language, file = 'index.html') => `${language === 'en' ? '/en/' : '/'}${file}`;
const noOverflow = async page => {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 'Page must not scroll sideways').toBeLessThanOrEqual(1);
};
const ready = async (page, url) => {
  await page.goto(url);
  await expect(page.locator('#page-title')).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
};
const searchFor = async (page, query) => {
  if (!(await page.locator('#search-dialog').isVisible())) await page.locator('#search-toggle').click();
  await page.locator('#search').fill(query);
};

for (const language of ['zh', 'en']) {
  test.describe(language, () => {
    test('filters, detail history, milestones and compact view preserve the reading state', { tag: '@smoke' }, async ({ page }) => {
      await ready(page, route(language));
      const organization = page.locator('[data-company-filter="openai"]');
      if (!(await organization.isVisible())) await page.locator('#company-disclosure').click();
      await organization.click();
      await page.locator('#year-select').selectOption('2024');
      const filteredURL = page.url();
      const filteredIDs = await page.locator('.release-card').evaluateAll(cards => cards.map(card => card.id));
      expect(filteredIDs).toContain('release-gpt-4o');
      expect(await page.locator('.release-card').evaluateAll(cards => cards.every(card => card.dataset.company === 'openai' && card.dataset.date.startsWith('2024')))).toBe(true);

      await page.locator('#release-gpt-4o .card-title button').click();
      await expect(page.locator('#detail-dialog')).toBeVisible();
      await expect(page.locator('#dialog-title')).toHaveText('GPT-4o');
      const detailURL = page.url();
      expect(detailURL).not.toBe(filteredURL);
      await page.goBack();
      await expect(page.locator('#detail-dialog')).not.toBeVisible();
      await expect(page).toHaveURL(filteredURL);
      await expect(page.locator('#year-select')).toHaveValue('2024');
      await page.goForward();
      await expect(page.locator('#detail-dialog')).toBeVisible();
      await expect(page).toHaveURL(detailURL);
      await page.locator('#close-dialog').click();
      await expect(page.locator('#detail-dialog')).not.toBeVisible();
      await expect(page).toHaveURL(filteredURL);
      expect(await page.locator('.release-card').evaluateAll(cards => cards.map(card => card.id))).toEqual(filteredIDs);
      await page.goBack();
      await expect(page.locator('#year-select')).toHaveValue('all');
      await expect(page.locator('[data-company-filter="openai"]')).toHaveAttribute('aria-pressed', 'true');
      await page.goForward();
      await expect(page.locator('#year-select')).toHaveValue('2024');
      await expect(page).toHaveURL(filteredURL);

      if (await page.locator('#filter-toggle').isVisible()) await page.locator('#filter-toggle').click();
      await page.locator('#milestone-only').check();
      await expect(page.locator('.release-card:not(.is-milestone)')).toHaveCount(0);
      await page.locator('[data-view="compact"]').click();
      await expect(page.locator('.compact-card').first()).toBeVisible();
      await expect(page.locator('.card-facts')).toHaveCount(0);
      await page.locator('#reset-filters').click();
      await expect(page.locator('#year-select')).toHaveValue('all');
      await expect(page.locator('#milestone-only')).not.toBeChecked();
      await expect(page.locator('#active-filter-row')).not.toBeVisible();
      await noOverflow(page);
    });

    test('shared detail links close locally and Escape restores focus', async ({ page }) => {
      await ready(page, route(language) + '#release-gpt-4o');
      await expect(page.locator('#detail-dialog')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator('#detail-dialog')).not.toBeVisible();
      expect(new URL(page.url()).pathname).toBe(route(language));
      expect(new URL(page.url()).hash).toBe('');
      await page.locator('#release-gpt-4o .card-title button').click();
      await expect(page.locator('#detail-dialog')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator('#detail-dialog')).not.toBeVisible();
      await expect(page.locator('#release-gpt-4o .card-title button')).toBeFocused();
    });

    test('fact chips identify the model, snapshot and promotional price, then open the right section', async ({ page }) => {
      await ready(page, route(language));
      await page.locator('[data-show-all]').click();
      const sol = page.locator('#release-gpt-5-6');
      const solSpecs = sol.locator('[data-detail-section="specs"]');
      const solPrice = sol.locator('[data-detail-section="pricing"]');
      await expect(solSpecs).toContainText('gpt-5.6-sol');
      await expect(solPrice).toContainText('gpt-5.6-sol');
      await expect(solPrice).toContainText(language === 'en' ? 'Promo' : '优惠');
      await solPrice.click();
      await expect(page.locator('#pricing-title')).toBeFocused();
      await expect(page.locator('#pricing-title')).toBeInViewport();
      await expect(page.locator('.detail-pricing')).toContainText('gpt-5.6-sol');
      await page.locator('#close-dialog').click();
      await expect(page.locator('#detail-dialog')).not.toBeVisible();

      const gpt4o = page.locator('#release-gpt-4o');
      await expect(gpt4o.locator('[data-detail-section="specs"]')).toContainText('gpt-4o-2024-08-06');
      await expect(gpt4o.locator('[data-detail-section="pricing"]')).toContainText('gpt-4o-2024-08-06');
      await gpt4o.locator('[data-detail-section="specs"]').click();
      await expect(page.locator('#specs-title')).toBeFocused();
      await expect(page.locator('#specs-title')).toBeInViewport();
      await expect(page.locator('.detail-specs')).toContainText('gpt-4o-2024-08-06');
      await page.keyboard.press('Escape');
      await expect(page.locator('#detail-dialog')).not.toBeVisible();

      const snapshot = await page.evaluate(() => {
        const scores = window.MODEL_ATLAS_SCORES;
        return (scores.entries['claude-opus-5-5'].aa.checkedAt || scores.benchmarks.aa.checkedAt || scores.checkedAt).replaceAll('-', '.');
      });
      const score = page.locator('#release-claude-opus-5-5 [data-detail-section="scores"]').first();
      await expect(score).toHaveAttribute('title', new RegExp(snapshot.replaceAll('.', '\\.')));
      await page.locator('[data-view="compact"]').click();
      await expect(page.locator('.compact-card').first()).toBeVisible();
      await expect(page.locator('.fact-chip')).toHaveCount(0);
      await noOverflow(page);
    });

    test('new releases keep their price tiers, preview status and product boundaries', async ({ page }) => {
      await ready(page, route(language));
      await page.locator('[data-show-all]').click();
      const haiku = page.locator('#release-claude-haiku-5-5');
      await expect(haiku.locator('[data-detail-section="specs"]')).toContainText('1M');
      const haikuScore = await page.evaluate(() => window.MODEL_ATLAS_SCORES.entries['claude-haiku-5-5'].aa.score);
      await expect(haiku.locator('[data-detail-section="scores"]')).toContainText(String(haikuScore));
      await haiku.locator('[data-detail-section="pricing"]').click();
      await expect(page.locator('.detail-pricing .price-tier')).toHaveCount(2);
      await expect(page.locator('.price-condition').first()).toContainText('≤ 100K');
      await expect(page.locator('.price-condition').last()).toContainText('> 100K');
      await page.keyboard.press('Escape');
      const mistral = page.locator('#release-mistral-large-4-preview');
      await expect(mistral.locator('[data-detail-section="pricing"]')).not.toContainText(language === 'en' ? 'Promo' : '优惠');
      await expect(mistral.locator('[data-detail-section="pricing"]')).toContainText('0.7');
      await mistral.locator('.card-title button').click();
      await expect(page.locator('.dialog-meta')).toContainText(language === 'en' ? 'Preview' : '预览');
      await expect(page.locator('.dialog-meta')).toContainText(language === 'en' ? 'Open source' : '开源');
      await page.keyboard.press('Escape');
      await expect(page.locator('#release-gpt-6-sol-luna-chatgpt-october')).toHaveCount(0);
      await page.locator('#release-gpt-6-sol-luna [data-detail-section="history"]').click();
      await expect(page.locator('#dialog-title')).toHaveText('GPT-6 Sol / Luna');
      await expect(page.locator('#dialog-content > .detail-pricing')).toBeAttached();
      const chatgpt = page.locator('#history-gpt-6-sol-luna-chatgpt-october');
      await chatgpt.locator('summary').click();
      await expect(chatgpt.locator('.history-name')).toContainText('ChatGPT');
      await expect(chatgpt.locator('.history-date time')).toHaveAttribute('datetime', '2026-10-07');
      await expect(chatgpt.locator('.detail-sources a').first()).toHaveAttribute('href', 'https://deploymentsafety.openai.com/gpt-6-october');
      await expect(chatgpt.locator('.detail-specs, .detail-pricing, .detail-scores')).toHaveCount(0);
      await page.keyboard.press('Escape');
      await noOverflow(page);

      for (const [file, id, icon, date] of [
        ['agents.html', 'meta-muse', 'meta-color.svg', '2026-09-08'],
        ['agents.html', 'openai-dots', 'openai.svg', '2026-09-29'],
        ['hardware.html', 'atlas-950-superpod', 'huawei.svg', '2026-07-17'],
        ['technology.html', 'microsoft-execution-containers', 'microsoft-color.svg', '2026-10-07'],
      ]) {
        await ready(page, route(language, file) + '#release-' + id);
        await expect(page.locator('.dialog-title-row .brand-icon')).toHaveAttribute('src', 'assets/icons/' + icon);
        await expect(page.locator('.dialog-meta time')).toHaveAttribute('datetime', date);
        if (id === 'atlas-950-superpod') {
          await expect(page.locator('.detail-overview')).toContainText(language === 'en' ? 'commercial deployment' : '规模商用');
          await expect(page.locator('.detail-specs .spec-grid')).toContainText('1024');
        }
        await noOverflow(page);
      }
    });

    test('every header searches all timelines and understands typographic hyphens', async ({ page }) => {
      for (const file of pages) {
        await ready(page, route(language, file));
        const footer = page.locator('.site-footer');
        await expect(footer.locator('.footer-home')).toHaveAttribute('href', await page.locator('header .brand').getAttribute('href'));
        const github = footer.locator('.footer-github');
        await expect(github).toHaveAccessibleName(language === 'en' ? 'Model Atlas on GitHub' : 'Model Atlas 的 GitHub 仓库');
        await expect(github).toHaveAttribute('href', 'https://github.com/taifuer/model-atlas');
        expect(await github.locator('img').evaluate(icon => icon.naturalWidth)).toBeGreaterThan(0);
        await expect(footer.locator('time')).toHaveCount(0);
        await expect(footer).not.toContainText('©');
        await expect(footer.locator('.footer-home')).toHaveText('Model Atlas');
        await expect(footer.locator('.brand-mark')).toHaveCount(1);
        const layout = await footer.evaluate(el => {
          const bounds = el.querySelector('.footer-bottom').getBoundingClientRect();
          const brand = el.querySelector('.footer-home').getBoundingClientRect();
          const github = el.querySelector('.footer-github').getBoundingClientRect();
          return [brand.left - bounds.left, bounds.right - github.right, brand.y - github.y];
        });
        for (const offset of layout) expect(Math.abs(offset)).toBeLessThanOrEqual(1);
        if (file === 'about.html') await expect(page.locator('#updates .timeline-updates time').first()).toBeVisible();
        if (['about.html', 'benchmarks.html'].includes(file)) {
          expect(await page.evaluate(() => Boolean(window.MODEL_ATLAS))).toBe(false);
        }
        await noOverflow(page);
        const hit = await page.locator('.explore-launch').boundingBox();
        expect(hit.width, `${file}: Explore hit target width`).toBeGreaterThanOrEqual(44);
        expect(hit.height, `${file}: Explore hit target height`).toBeGreaterThanOrEqual(44);
        const beforeSearch = page.url();
        await searchFor(page, 'FlashAttention‑4');
        const result = page.locator('#search-results .search-result').filter({ hasText: 'FlashAttention-4' });
        await expect(result).toHaveCount(1);
        expect(page.url(), 'Typing in global search must not filter the current timeline').toBe(beforeSearch);
        await result.click();
        await expect(page.locator('#dialog-title')).toHaveText('FlashAttention-4');
        const fourth = page.locator('#detail-dialog[open]');
        await expect(fourth.locator('.dialog-meta time')).toHaveAttribute('datetime', '2026-03-05');
        await expect(fourth.locator('.detail-sources a').first()).toHaveAttribute('href', 'https://arxiv.org/abs/2603.05451');
        if (file === 'index.html') {
          await page.goBack();
          await expect(page.locator('#detail-dialog')).not.toBeVisible();
          await expect(page).toHaveURL(beforeSearch);
          await page.goForward();
          await expect(page.locator('#detail-dialog')).toBeVisible();
          await expect(page.locator('#dialog-title')).toHaveText('FlashAttention-4');
          await expect(fourth.locator('.detail-header')).toBeInViewport();
          await expect(fourth.locator('.detail-overview')).toBeVisible();
        }
        const underlyingPage = new URL(page.url());
        underlyingPage.hash = '';
        await page.keyboard.press('Escape');
        await expect(page.locator('#detail-dialog')).not.toBeVisible();
        await expect(page).toHaveURL(underlyingPage.href);
      }
      await searchFor(page, 'H100');
      await expect(page.locator('#search-results')).toContainText('H100');
      await page.locator('#search').press('Enter');
      await expect(page).toHaveURL(url => url.pathname === route(language, 'explore.html') && url.searchParams.get('q') === 'H100');
      await expect(page.locator('#journey-search')).toBeVisible();
      await expect(page.locator('.journey-event.is-match').first()).toContainText('H100');
      const completeCount = await page.locator('.journey-event').count();
      expect(completeCount, 'Search highlights matches without hiding the chronology').toBeGreaterThan(100);
      await searchFor(page, 'atlas-nonexistent-model-000000');
      await expect(page.locator('#search-results .search-result')).toHaveCount(0);
      await page.locator('#search').press('Enter');
      await expect(page.locator('#search-dialog')).not.toBeVisible();
      await expect(page.locator('#journey-search-status')).toContainText(/0/);
      await expect(page.locator('.journey-event.is-match')).toHaveCount(0);
      await expect(page.locator('.journey-event')).toHaveCount(completeCount);
      await noOverflow(page);
    });

    test('a short landscape viewport keeps search input, results and help reachable', async ({ page }) => {
      await page.setViewportSize({ width: 568, height: 320 });
      await ready(page, route(language));
      await searchFor(page, 'GPT');
      await expect(page.locator('#search-results .search-result')).toHaveCount(8);
      const geometry = await page.evaluate(() => {
        const bounds = selector => {
          const rect = document.querySelector(selector).getBoundingClientRect();
          return { top: rect.top, bottom: rect.bottom, height: rect.height };
        };
        const results = document.querySelector('#search-results');
        return { height: innerHeight, dialog: bounds('#search-dialog'), input: bounds('#search-form'), help: bounds('#search-help'), results: bounds('#search-results'), scrollHeight: results.scrollHeight };
      });
      expect(geometry.dialog.top).toBeGreaterThanOrEqual(8);
      expect(geometry.dialog.bottom).toBeLessThanOrEqual(geometry.height - 8);
      expect(geometry.input.height).toBeGreaterThanOrEqual(44);
      expect(geometry.help.bottom).toBeLessThanOrEqual(geometry.dialog.bottom);
      expect(geometry.results.height).toBeGreaterThan(30);
      expect(geometry.scrollHeight).toBeGreaterThan(geometry.results.height);
      await page.locator('#search-results .search-result').last().scrollIntoViewIfNeeded();
      await expect(page.locator('#search-help')).toBeInViewport();
      await expect(page.locator('#search')).toBeInViewport();
      await page.locator('#search-dismiss').click();
      await expect(page.locator('#search-dialog')).not.toBeVisible();
      await noOverflow(page);
    });

    test('font resources load successfully without a Chinese download on an English first view', async ({ page }) => {
      const fonts = [];
      page.on('response', response => {
        if (new URL(response.url()).pathname.endsWith('.woff2')) fonts.push({ url: response.url(), status: response.status() });
      });
      await ready(page, route(language));
      expect(fonts.length).toBeGreaterThan(0);
      expect(fonts.every(font => font.status === 200)).toBe(true);
      expect(fonts.some(font => font.url.includes('atlas-sans-latin.woff2'))).toBe(true);
      expect(fonts.some(font => font.url.includes('atlas-sans-cjk.woff2'))).toBe(language === 'zh');
      expect(await page.evaluate(() => document.fonts.check('16px "Atlas Sans"', 'Model Atlas'))).toBe(true);
      await noOverflow(page);
    });

    test.describe('without JavaScript', () => {
      test.use({ javaScriptEnabled: false });
      test('all static editions retain readable events and working source links', async ({ page }) => {
        for (const file of pages) {
          await ready(page, route(language, file));
          await expect(page.locator('html')).toHaveAttribute('lang', language === 'en' ? 'en' : 'zh-CN');
          if (file === 'about.html') {
            await expect(page.locator('#criteria')).toContainText(language === 'en' ? 'Selection criteria' : '收录标准');
          } else if (file === 'benchmarks.html') {
            const total = Number.parseInt(await page.locator('.benchmark-intro .intro-meta').innerText(), 10);
            expect(total).toBeGreaterThan(0);
            await expect(page.locator('article.benchmark-card')).toHaveCount(total);
            await expect(page.locator('article.benchmark-card h3 a[href]')).toHaveCount(total);
          } else {
            const entrySelector = file === 'explore.html' ? '#explore-root .journey-event' : '#timeline .release-card';
            const entries = page.locator(entrySelector);
            expect(await entries.count(), file).toBeGreaterThan(20);
            const entry = entries.first();
            await expect(entry.locator('h3')).not.toBeEmpty();
            await expect(entry.locator('.card-summary, .journey-summary')).not.toBeEmpty();
            await expect(entry.locator('a.source-link')).toHaveAttribute('href', /^https:\/\//);
            await expect(entry.locator('button')).toHaveCount(0);
          }
          await noOverflow(page);
        }
      });
    });
  });
}
