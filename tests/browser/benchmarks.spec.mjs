import { test, expect } from '@playwright/test';

const route = (language, file = 'benchmarks.html') => `${language === 'en' ? '/en/' : '/'}${file}`;
const noOverflow = async page => expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
const destinations = {
  'benchmark-artificial-analysis': 'https://artificialanalysis.ai/leaderboards/models',
  'benchmark-arena-text': 'https://arena.ai/leaderboard/chat/text',
  'benchmark-livebench': 'https://livebench.ai/',
  'benchmark-epoch-ai': 'https://epoch.ai/benchmarks',
  'benchmark-hle': 'https://www.lastexam.ai/',
  'benchmark-terminal-bench': 'https://www.tbench.ai/',
  'benchmark-osworld': 'https://osworld-v2.xlang.ai/',
  'benchmark-aa-safety': 'https://artificialanalysis.ai/evaluations/artificial-analysis-safety-index',
  'benchmark-arena-agent': 'https://arena.ai/leaderboard/agent',
};
const entryCount = Object.keys(destinations).length;
const groups = ['model-benchmarks', 'reasoning-benchmarks', 'coding-benchmarks', 'agent-benchmarks', 'safety-benchmarks'];
const checkTitleLinks = async page => {
  await expect(page.locator('article.benchmark-card h3 a[href]')).toHaveCount(entryCount);
  for (const [id, href] of Object.entries(destinations)) {
    const title = page.locator(`#${id} h3 a`);
    await expect(title).toHaveAttribute('href', href);
    await expect(title).toHaveAttribute('target', '_blank');
    expect((await title.getAttribute('rel')).split(/\s+/)).toEqual(expect.arrayContaining(['noopener', 'noreferrer']));
  }
  const hle = page.locator('#benchmark-hle');
  await expect(hle.locator('.benchmark-summary')).toHaveText(/2,500.*HLE-Rolling.*HLE-Diamond.*1,000/);
  const methods = await hle.locator('.benchmark-links a').evaluateAll(links => links.map(link => link.href));
  expect(methods).toEqual(expect.arrayContaining([
    'https://arxiv.org/abs/2501.14249',
    'https://github.com/centerforaisafety/hle/blob/main/hle-rolling-changes.txt',
    'https://www.lastexam.ai/blog/hle-diamond',
  ]));
  await expect(page.locator('#benchmark-artificial-analysis .benchmark-version')).toHaveText('Index v5.0.2');
  const livebench = page.locator('#benchmark-livebench');
  await expect(livebench.locator('.benchmark-scope')).toContainText(/长程智能体任务权重为 2，编程和设计各为 1\.5，其余各为 1|2 for Long Agentic, 1\.5 each for Coding and Design, and 1 for all other suites/);
  await expect(livebench.getByRole('link', { name: /分项权重|Suite weights/ })).toHaveAttribute('href', 'https://livebench.ai/data/20261106/categories.json');
  const terminal = page.locator('#benchmark-terminal-bench');
  await expect(terminal.locator('.benchmark-version')).toHaveText('4.1');
  const scope = terminal.locator('.benchmark-scope');
  await expect(scope).toContainText(/v5\.0\.2/);
  await expect(scope).toContainText('4.1');
  await expect(scope).toContainText('66');
  const agent = page.locator('#benchmark-arena-agent');
  await expect(agent.locator('h3 a')).toHaveText('Agent Arena Index');
  await expect(agent.locator('.benchmark-facts')).toContainText(/锚点|anchored/);
  await expect(agent.locator('.benchmark-scope')).toContainText(/指数点.*六个分项|index points.*Six subindices/);
  await expect(agent.locator('.benchmark-links a')).toHaveAttribute('href', 'https://arena.ai/blog/introducing-the-agent-arena-index');
};

const checkCategories = async (page, language) => {
  await expect(page.locator('.benchmark-intro .intro-meta')).toHaveText(`${entryCount} ${language === 'en' ? 'evaluations' : '项评测'}`);
  const kinds = page.locator('article.benchmark-card .benchmark-kind');
  await expect(kinds).toHaveCount(entryCount);
  const labels = (await kinds.allTextContents()).map(label => label.trim());
  expect([...new Set(labels)].sort()).toEqual((language === 'en'
    ? ['Evaluation platform', 'Benchmark']
    : ['评测平台', '基准测试']).sort());
  await expect(page.locator('section.benchmark-group')).toHaveCount(groups.length);
  for (const id of groups) {
    await expect(page.locator(`#${id} h2`)).toBeVisible();
    expect(await page.locator(`#${id} article.benchmark-card`).count()).toBeGreaterThan(0);
  }
};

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
    for (const width of isMobile ? [320, 390] : [900, 1024, 1165, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await ready(page, route(language, 'about.html'));
      await noOverflow(page);
      const menu = page.locator('#menu-toggle');
      if (await menu.isVisible()) {
        await menu.click();
        await expect(menu).toHaveAttribute('aria-expanded', 'true');
      }
      const link = page.locator('.header-nav a').filter({ hasText: language === 'en' ? 'Benchmarks' : '评测' });
      await expect(link).toBeVisible();
      await link.click();
      await expect(page).toHaveURL(url => url.pathname === route(language));
      await expect(page.locator('.header-nav a[aria-current="page"]')).toHaveText(language === 'en' ? 'Benchmarks' : '评测');
      await expect(page.locator('article.benchmark-card')).toHaveCount(entryCount);
      await noOverflow(page);
    }
    await checkTitleLinks(page);
    await checkCategories(page, language);
    await page.locator('#page-title').focus();
    const visited = new Set();
    for (let step = 0; step < entryCount * 4 && visited.size < entryCount; step += 1) {
      await page.keyboard.press('Tab');
      const id = await page.evaluate(() => document.activeElement.matches('article.benchmark-card h3 a') ? document.activeElement.closest('article').id : null);
      if (id) visited.add(id);
    }
    expect([...visited].sort(), 'Each official leaderboard title is reachable with Tab').toEqual(Object.keys(destinations).sort());
    await ready(page, route(language) + '#agent-benchmarks');
    await expect(page).toHaveURL(url => url.pathname === route(language) && url.hash === '#agent-benchmarks');
    const next = language === 'en' ? 'zh' : 'en';
    const menu = page.locator('#menu-toggle');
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
  test('benchmark titles, sources and group links remain accessible in both static editions', async ({ page }) => {
    for (const language of ['zh', 'en']) {
      await ready(page, route(language, 'about.html') + '#historical-evaluations');
      await expect(page.locator('#historical-evaluations')).toBeInViewport();
      const legacy = page.getByRole('link', { name: /GDPval-AA v2\.1/ });
      await expect(legacy).toHaveAttribute('href', 'https://artificialanalysis.ai/evaluations/gdpval-aa');
      await expect(legacy).toContainText(/Legacy.*v5\.0/);
      await ready(page, route(language));
      const cards = page.locator('article.benchmark-card');
      await expect(cards).toHaveCount(entryCount);
      await checkTitleLinks(page);
      await checkCategories(page, language);
      const links = await cards.locator('a[href]').evaluateAll(elements => elements.map(link => ({ href: link.href, target: link.target, rel: link.rel })));
      expect(links.length).toBeGreaterThanOrEqual(entryCount);
      for (const link of links) {
        expect(new URL(link.href).protocol).toBe('https:');
        expect(link.target).toBe('_blank');
        expect(link.rel.split(/\s+/)).toEqual(expect.arrayContaining(['noopener', 'noreferrer']));
      }
      if (language === 'en') {
        const copy = await page.locator('main').evaluate(element => {
          const content = element.cloneNode(true);
          content.querySelectorAll('a[lang="zh-CN"]').forEach(link => link.remove());
          return content.textContent;
        });
        expect(copy).not.toMatch(/[\u3400-\u9fff]/);
      }
      for (const id of groups) {
        await ready(page, route(language) + `#${id}`);
        await expect(page).toHaveURL(url => url.pathname === route(language) && url.hash === `#${id}`);
        await expect(page.locator(`#${id}`)).toBeInViewport();
        await noOverflow(page);
      }
    }
  });
});
