import { test, expect } from '@playwright/test';

const route = (language, file) => `${language === 'en' ? '/en/' : '/'}${file}`;

for (const language of ['zh', 'en']) {
  test(`${language}: dated checkpoints are visible without searching and keep their own scores`, async ({ page }) => {
    await page.goto(route(language, 'index.html'));
    const ada = page.locator('#release-gpt-ada');
    await expect(ada).toHaveAttribute('data-date', '2026-12-21');
    await expect(ada.locator('.paper-link')).toHaveAttribute('href', 'https://deploymentsafety.openai.com/gpt-ada/');
    await expect(ada.locator('[data-detail-section="scores"]')).toHaveCount(0);
    const latest = page.locator('#release-deepseek-v4-1-flash-1214');
    await expect(latest).toHaveAttribute('data-date', '2026-12-14');
    await expect(latest.locator('.card-title')).toHaveText('DeepSeek-V4.1-Flash-1214');
    await expect(latest.locator('[data-detail-section="scores"]')).toContainText('40');
    await latest.locator('.card-title button').click();
    const dialog = page.locator('#detail-dialog');
    await expect(dialog.locator('.detail-specs')).toContainText('384K');
    await expect(dialog.locator('.detail-pricing')).toContainText('$0.15');
    await dialog.locator('[data-open-entry="models:deepseek-v4-1-flash-1017"]').click();
    await expect(dialog.locator('.dialog-meta time')).toHaveAttribute('datetime', '2026-10-17');
    await expect(dialog.locator('.benchmark-model')).toHaveText(['DeepSeek V4.1 Flash 1017 (max)', 'DeepSeek-V4.1-Flash-20261017 (Max)']);
    await dialog.locator('[data-open-entry="models:deepseek-v4-1-flash"]').click();
    await expect(dialog.locator('.benchmark-model')).toHaveText('DeepSeek-V4.1-Flash-20260910 (Max)');
    await expect(dialog.locator('.detail-pricing')).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(latest.locator('.card-title button')).toBeFocused();
    await page.goto(route(language, 'explore.html'));
    await expect(page.locator('[data-entry-key="models:gpt-ada"]')).toHaveCount(1);
    await expect(page.locator('[data-entry-key="models:deepseek-v4-1-flash-1214"]')).toHaveCount(1);
  });

  test(`${language}: paper links are independent of detail, compact view and release history`, { tag: '@papers' }, async ({ page, context, isMobile }) => {
    const transformer = 'https://arxiv.org/abs/1706.03762';
    const flash4 = 'https://arxiv.org/abs/2603.05451';
    await context.route(transformer, route => route.fulfill({ contentType: 'text/plain', body: 'Paper' }));
    if (isMobile) await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(route(language, 'technology.html') + '?year=2017');
    const card = page.locator('#release-transformer');
    const title = card.locator('.card-title button');
    const paper = card.locator('.paper-link');
    await expect(paper).toHaveAttribute('href', transformer);
    await expect(paper).toHaveAccessibleName(language === 'en' ? 'Read the paper for Transformer' : '阅读 Transformer 的论文');
    const headingBox = await title.boundingBox();
    const iconBox = await paper.boundingBox();
    const gap = iconBox.x - (headingBox.x + headingBox.width);
    expect(gap).toBeGreaterThanOrEqual(0);
    expect(gap).toBeLessThanOrEqual(6);
    expect(iconBox.width).toBeGreaterThanOrEqual(24);
    expect(iconBox.height).toBeGreaterThanOrEqual(24);
    expect(iconBox.x + iconBox.width).toBeLessThanOrEqual(page.viewportSize().width);
    await title.focus();
    await page.keyboard.press('Tab');
    await expect(paper).toBeFocused();
    const popupPromise = page.waitForEvent('popup');
    await page.keyboard.press('Enter');
    const popup = await popupPromise;
    await expect(popup).toHaveURL(transformer);
    await popup.close();
    await expect(page.locator('#detail-dialog')).toBeHidden();

    await page.locator('[data-view="compact"]').click();
    await expect(card.locator('.paper-link')).toHaveCount(0);
    await card.getByRole('button', { name: /Transformer/ }).click();
    await expect(page.locator('.dialog-title-row .paper-link')).toHaveAttribute('href', transformer);
    await page.keyboard.press('Escape');
    await expect(page.locator('#detail-dialog')).toBeHidden();
    await expect(page).toHaveURL(url => url.searchParams.get('year') === '2017' && !url.hash);
    await page.goto(route(language, 'explore.html') + '?at=technology%3Aflashattention-4');
    const fourth = page.locator('[data-entry-key="technology:flashattention-4"]');
    await expect(fourth.locator('h3 + .paper-link')).toHaveAttribute('href', flash4);
    await fourth.locator('h3 button').click();
    const paperInDialog = page.locator('#detail-dialog .paper-link');
    await expect(paperInDialog).toHaveAttribute('href', flash4);
    await expect(paperInDialog).toBeVisible();
    await page.locator('.detail-relations [data-open-entry="technology:flashattention"]').click();
    await expect(paperInDialog).toHaveAttribute('href', 'https://arxiv.org/abs/2205.14135');
    if (isMobile) {
      await page.goto(route(language, 'technology.html') + '?year=2022');
      await page.locator('[data-view="detail"]').click();
      const group = page.locator('#release-chinchilla .entry-title-group').first();
      const dimensions = await group.evaluate(element => {
        const title = element.querySelector('.card-title').getBoundingClientRect();
        const paper = element.querySelector('.paper-link').getBoundingClientRect();
        return { gap: paper.left - title.right, paperRight: paper.right, titleHeight: title.height };
      });
      expect(dimensions.gap).toBeGreaterThanOrEqual(0);
      expect(dimensions.gap).toBeLessThanOrEqual(6);
      expect(dimensions.paperRight).toBeLessThanOrEqual(320);
      expect(dimensions.titleHeight).toBeGreaterThan(30);
    }
  });

  test(`${language}: Transformer appears only in Technology and old model links stay usable`, async ({ page }) => {
    await page.goto(route(language, 'index.html') + '?year=2018');
    await expect(page.locator('#release-gpt-1')).toBeVisible();
    await expect(page.locator('#annual-chart [data-chart-year="2017"], #release-transformer')).toHaveCount(0);
    await page.goto(route(language, 'index.html') + '?year=2017#release-transformer');
    await expect(page.locator('#dialog-title')).toHaveText('Transformer');
    const file = route(language, 'technology.html');
    await page.goto(`${file}?lang=${language}&year=2017`);
    const paper = page.locator('#year-2017 #release-transformer');
    await expect(paper.locator('time')).toHaveAttribute('datetime', '2017-06-12');
    await expect(paper.locator('.event-kind')).toHaveText(language === 'en' ? 'Research paper' : '研究论文');
    await expect(paper.locator('.access-tag, .fact-chip')).toHaveCount(0);
    await expect(paper).not.toContainText('undefined');
    await paper.getByRole('button', { name: /Transformer/ }).click();
    await expect(page).toHaveURL(url => url.pathname === file && url.searchParams.get('year') === '2017' && url.hash === '#release-transformer');
    await expect(page.locator('#dialog-title')).toHaveText('Transformer');
    await expect(page.locator('#dialog-content a[href="https://arxiv.org/abs/1706.03762"]').first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(paper.getByRole('button', { name: /Transformer/ })).toBeFocused();
  });

  test(`${language}: old model links, copy actions and grouped cards retain their exact configuration`, async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', { value: { writeText: async text => { window.copiedEntry = text; } } });
    });
    const path = route(language, 'index.html');
    await page.goto(`${path}?lang=${language}#release-gpt-6-2-sol`);
    const child = page.locator('#history-gpt-6-2-sol');
    await expect(page.locator('#dialog-title')).toHaveText('GPT-6.2 Astra');
    await expect(child.locator('summary')).toBeFocused();
    await expect(child.locator('summary')).toBeInViewport();
    await expect(child.locator('.detail-pricing')).toContainText('gpt-6.2-sol');
    for (const id of ['gpt-6-2-sol', 'gpt-6-2-astra']) {
      await page.locator(`[data-copy="${id}"]`).click();
      const copied = new URL(await page.evaluate(() => window.copiedEntry));
      expect(copied.pathname + copied.search + copied.hash).toBe(`${path}?lang=${language}#release-${id}`);
    }
    await page.keyboard.press('Escape');
    const card = page.locator('#release-gpt-6-2-astra');
    await expect(card.locator('.card-title')).toHaveText('GPT-6.2 Astra / Sol');
    await expect(page.locator('.release-card#release-gpt-6-2-sol')).toHaveCount(0);
    const scopes = await card.locator('.fact-chip').evaluateAll(chips => chips.map(chip => chip.querySelector('.fact-model')?.textContent));
    expect(scopes.length).toBeGreaterThan(0);
    expect(scopes.every(scope => /astra/i.test(scope))).toBe(true);
    await card.locator('[data-detail-section="history"]').click();
    await expect(page.locator('#history-title')).toBeFocused();
    await expect(child).not.toHaveAttribute('open');
    await page.goto(`${path}#release-transformer`);
    await expect(page.locator('#dialog-title')).toContainText('Transformer');
    await page.locator('[data-copy="transformer"]').click();
    expect(await page.evaluate(() => new URL(window.copiedEntry).pathname)).toBe(route(language, 'technology.html'));
  });

  test(`${language}: historical search results and saved Explore positions open the matching release`, { tag: '@smoke' }, async ({ page }) => {
    await page.goto(route(language, 'about.html'));
    await page.locator('#search-toggle').click();
    await page.locator('#search').fill('FlashAttention‑4');
    const childKey = 'technology:flashattention-4';
    const result = page.locator(`#search-results [data-open-entry="${childKey}"]`);
    await expect(result).toContainText('FlashAttention-4');
    await result.click();
    await expect(page.locator('#dialog-title')).toHaveText('FlashAttention-4');
    await page.keyboard.press('Escape');
    await page.locator('#search-toggle').click();
    await page.locator('#search').press('Enter');
    const explore = route(language, 'explore.html');
    await expect(page).toHaveURL(url => url.pathname === explore && url.searchParams.get('at') === childKey);
    const card = page.locator(`[data-entry-key="${childKey}"]`);
    await expect(card).toHaveClass(/is-match/);
    await expect(card).toBeInViewport();
    await expect(card).toHaveCount(1);
    await page.goto(`${explore}?at=${encodeURIComponent(childKey)}`);
    await expect(card).toBeInViewport();
    await card.locator('h3 button').click();
    await expect(page.locator('#dialog-title')).toHaveText('FlashAttention-4');
    await page.goBack();
    await expect(page.locator('#detail-dialog')).not.toBeVisible();
    await page.goForward();
    await expect(page.locator('#dialog-title')).toHaveText('FlashAttention-4');
    await page.goto(`${explore}?at=models%3Atransformer`);
    await expect(page.locator('[data-entry-key="technology:transformer"]')).toBeInViewport();
  });

  test(`${language}: a saved organization filter and its search alias lead to the original entry`, async ({ page }) => {
    const file = route(language, 'agents.html');
    await page.goto(`${file}?companies=kilo`);
    await expect(page.locator('[data-company-filter="kilo"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-remove-filter="company:kilo"]')).toContainText('Kilo');
    await expect(page.locator('.release-card')).toHaveCount(1);
    await page.locator('#release-kilo-code .card-title button').click();
    await expect(page.locator('#dialog-title')).toHaveText('Kilo Code');
    await expect(page.locator('.detail-relations a')).toContainText('Roo Code');
    await page.keyboard.press('Escape');
    await page.locator('#search-toggle').click();
    await page.locator('#search').fill('Anaconda');
    await page.locator('#search-results [data-open-entry="agents:kilo-code"]').click();
    await expect(page.locator('#detail-dialog .detail-overview')).toBeVisible();
  });
}

test('model rankings, board-specific search and shareable filters @smoke', async ({ page, isMobile }) => {
  await page.goto('/index.html');
  const sort = page.locator('#sort-button');
  const rows = page.locator('.score-table tbody tr');
  const search = page.locator('#rank-search');
  await sort.selectOption('aa');
  await expect(rows).toHaveCount(43);
  await expect(page.locator('#activity')).toBeHidden();
  await search.fill('Mistral 5');
  await expect(rows).toHaveCount(2);
  await expect(rows.first()).toContainText('Flash');
  await expect(rows.last()).toContainText('Nano');
  await expect(rows.first().locator('.rank-rate')).toContainText('$0.21');
  await expect(rows.last().locator('.rank-rate')).toContainText('$0.105');
  await search.fill('Mistral 5 Nano');
  await expect(rows).toHaveCount(1);
  await rows.locator('.rank-value button').click();
  await expect(page.locator('#detail-dialog .benchmark-record')).toHaveCount(6);
  await expect(page.locator('#detail-dialog .benchmark-identity:focus')).toContainText('Nano');
  await page.keyboard.press('Escape');
  await expect(page.locator('#detail-dialog')).toBeHidden();
  await search.fill('1214');
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toHaveAttribute('data-score', '40');
  await rows.locator('.rank-value button').click();
  await expect(page.locator('#detail-dialog .detail-scores')).toContainText('1214');
  await page.keyboard.press('Escape');
  await expect(page.locator('#detail-dialog')).toBeHidden();
  expect(new URL(page.url()).hash).toBe('');
  await sort.selectOption('arena');
  await expect(page).toHaveURL(/sort=arena/);
  await expect(rows).toHaveCount(0);
  await page.locator('[data-board="aa"]').click();
  await expect(rows).toHaveCount(1);
  await search.fill('');
  await sort.selectOption('arena');
  await expect(rows).toHaveCount(67);
  await expect(rows.first().locator('.rank-value')).toContainText('±');
  await expect(rows.first().locator('.rank-value')).toContainText('票');
  if (!isMobile) {
    const layout = await rows.evaluateAll(list => {
      const middle = element => {
        const box = element.getBoundingClientRect();
        return box.y + box.height / 2;
      };
      const edges = list.map(row => row.querySelector('.rank-value strong').getBoundingClientRect().right);
      const inline = list.every(row => {
        const org = document.createRange();
        org.selectNodeContents(row.cells[1].firstChild);
        return Math.abs(middle(org) - middle(row.cells[1].querySelector('small'))) < 5 &&
          Math.abs(middle(row.querySelector('.rank-value strong')) - middle(row.querySelector('.rank-result > small'))) < 5;
      });
      return { inline, shift: Math.max(...edges) - Math.min(...edges) };
    });
    expect(layout.inline).toBe(true);
    expect(layout.shift).toBeLessThan(1);
  }
  if (isMobile) await page.locator('#filter-toggle').click();
  await expect(page.locator('#region-select')).toBeVisible();
  await page.locator('#region-select').selectOption('cn');
  const chip = await page.locator('[data-remove-filter="region"]').boundingBox();
  const reset = await page.locator('#reset-filters').boundingBox();
  expect(reset.y).toBeCloseTo(chip.y, 0);
  expect(reset.height).toBeCloseTo(chip.height, 0);
  if (!isMobile) await page.locator('#more-toggle').click();
  await page.locator('#context-select').selectOption('1M');
  await page.locator('#best-only').check();
  await expect(page).toHaveURL(/best=1/);
  const count = await rows.count();
  expect(count).toBeGreaterThan(0);
  await page.reload();
  await expect(rows).toHaveCount(count);
  await expect(page.locator('#best-only')).toBeChecked();
  await expect(page.locator('#region-select')).toHaveValue('cn');
  await expect(page.locator('#context-select')).toHaveValue('1M');
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThan(2);
  await page.locator('#reset-filters').click();
  await expect(rows).toHaveCount(67);
  await sort.selectOption('desc');
  await expect(page.locator('#activity')).toBeVisible();
  await expect(page.locator('.view-switch')).toBeVisible();
  await expect(rows).toHaveCount(0);
});

test('video, agent model and coding rankings keep configurations distinct @smoke', async ({ page, isMobile }) => {
  const sort = page.locator('#sort-button');
  const rows = page.locator('.score-table tbody tr');
  const search = page.locator('#rank-search');
  const checkWidth = async () => {
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThan(2);
  };
  await page.goto('/index.html?lang=zh&sort=agent&context=128K&input=30');
  await expect(sort.locator('option[value="arena"]')).toHaveText('Arena 对话榜');
  await expect(sort.locator('optgroup')).toHaveCount(2);
  await page.locator('#reset-filters').click();
  await expect(rows).toHaveCount(74);
  await search.fill('DeepSeek 1214');
  await expect(rows).toHaveCount(1);
  await expect(rows.first().locator('.rank-value')).toContainText('1154');
  await rows.first().locator('.rank-value button').click();
  await expect(page.locator('#detail-dialog .benchmark-identity:focus')).toContainText('Agent Arena');
  // Move straight to search after the history change, before the queued close event.
  const nextFocus = await page.evaluate(() => new Promise(resolve => {
    window.addEventListener('popstate', () => document.querySelector('#rank-search').focus(), { once: true });
    document.querySelector('#detail-dialog').addEventListener('close', () => resolve(document.activeElement.id), { once: true });
    document.querySelector('#close-dialog').click();
  }));
  expect(nextFocus).toBe('rank-search');
  await search.fill('');
  await expect(rows).toHaveCount(74);
  await sort.selectOption('t2v');
  await expect(rows).toHaveCount(21);
  await expect(rows.first()).toContainText('Kling 4.5 Preview');
  await expect(rows.first()).toContainText('$14.76');
  await expect(page.locator('#rank-info')).toContainText('有声视频');
  await expect(page.locator('.score-table .rank-rate')).toHaveCount(0);
  await checkWidth();
  await sort.selectOption('i2v');
  await expect(rows.first()).toContainText('Kling 4.5 Preview');
  await search.fill('Seedance 2.5');
  await expect(rows).toHaveCount(2);
  await expect(rows.last()).toContainText('1127');
  await page.reload();
  await expect(rows.last()).toContainText('Flash');
  await rows.last().locator('.rank-value button').click();
  await expect(page.locator('#detail-dialog .benchmark-identity:focus')).toContainText('AA-Video-I2V');
  await page.keyboard.press('Escape');
  await expect(page.locator('#detail-dialog')).toBeHidden();
  await page.goto('/en/agents.html?sort=coding');
  await expect(sort.locator('optgroup').last()).toHaveAttribute('label', 'Rankings');
  await expect(rows).toHaveCount(91);
  await expect(rows.first()).toContainText('Perplexity CLI');
  await expect(rows.first()).toContainText('$10.92');
  await checkWidth();
  await search.fill('Muse Glimmer 1.5');
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText('Muse Code');
  await expect(rows.first()).not.toContainText('$0.00');
  await rows.first().locator('.rank-value button').click();
  await expect(page.locator('#detail-dialog .detail-scores')).toContainText('$2.25');
  await page.keyboard.press('Escape');
  await expect(page.locator('#detail-dialog')).toBeHidden();
  await search.fill('');
  if (isMobile) await page.locator('#filter-toggle').click();
  await page.locator('#region-select').selectOption('cn');
  await search.fill('DeepSeek 1214');
  await expect(rows).toHaveCount(2);
  await rows.last().locator('.rank-value button').click();
  await expect(page.locator('#detail-dialog .benchmark-identity:focus')).toContainText('1214 (High)');
  await page.keyboard.press('Escape');
  await expect(page.locator('#detail-dialog')).toBeHidden();
  await page.locator('#best-only').check();
  await expect(rows).toHaveCount(1);
  await expect(rows.first()).toContainText('$0.43');
  await sort.selectOption('asc');
  await expect(page.locator('#region-select')).toBeHidden();
  await expect(page.locator('#activity')).toBeVisible();
  await page.goBack();
  await expect(sort).toHaveValue('coding');
  await expect(rows).toHaveCount(1);
  await checkWidth();
});

test('planned weights stay separate across languages, ranking rows and details', async ({ page, isMobile }) => {
  await page.goto('/index.html');
  const access = page.locator('#openness-select');
  if (isMobile) await page.locator('#filter-toggle').click();
  await access.selectOption('planned');
  await expect(page.locator('[data-remove-filter="openness"]')).toContainText('计划开放权重');
  const kimi = page.locator('#release-kimi-k3-2-flash');
  await expect(kimi.locator('.access-tag')).toHaveText('计划开放权重');
  await expect(kimi).toContainText('公布价');
  await expect(page.locator('#release-step-5-preview')).toHaveCount(0);
  await kimi.locator('.card-title button').click();
  await expect(page.locator('#detail-dialog')).toContainText('计划开放权重');
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL(/openness=planned/);
  await page.goto('/en/index.html?openness=planned&sort=aa');
  await expect(access).toHaveValue('planned');
  await expect(kimi.locator(isMobile ? '.rank-mobile' : 'td > small')).toContainText('Weights planned');
  await expect(kimi.locator('.rank-value')).toContainText('44');
  await expect(page.locator('#release-claude-opus-5-6')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThan(2);
});
