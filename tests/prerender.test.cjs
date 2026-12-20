const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { createHash } = require('node:crypto');

const root = path.join(__dirname, '..');
const sourceRoot = path.join(root, 'src');
const seo = require(path.join(sourceRoot, 'seo.js'));
const escape = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const modules = Promise.all(['seo.mjs', 'prerender.mjs'].map(file => import(pathToFileURL(path.join(root, 'scripts', file)).href)));
const sharedCatalog = modules.then(([, { loadCatalog }]) => loadCatalog());

function checkPaper(markup, entry, language) {
  const links = [...markup.matchAll(/<a class="paper-link" href="([^"]+)"[^>]*>/g)];
  assert.deepEqual(links.map(match => match[1]), entry.publication ? [escape(entry.publication.url)] : [], entry.id);
  if (links.length) {
    const tag = links[0][0];
    assert.ok(tag.includes(`target="_blank" rel="noopener noreferrer"`), entry.id);
    assert.match(tag, language === 'en' ? /aria-label="Read the (paper|technical report) for / : /aria-label="阅读 /);
  }
}

test('publications belong to exact catalogue entries and shared events retain their original source', async () => {
  const { ATLAS_PAPERS: papers, ATLAS_CATALOG: catalog } = await sharedCatalog;
  for (const [section, entries] of Object.entries(papers)) {
    for (const [id, publication] of Object.entries(entries)) {
      const key = `${section}:${id}`;
      assert.equal(catalog.get(key)?.release.publication, publication, key);
      assert.ok(['paper', 'report'].includes(publication.type), key);
      assert.equal(new URL(publication.url).protocol, 'https:', key);
    }
  }
  assert.equal(catalog.get('models:transformer').release.publication, papers.technology.transformer);
  assert.notEqual(catalog.get('models:gpt-j-6b').release.publication?.url, 'https://arxiv.org/pdf/2211.09110');
  assert.ok(!papers.hardware['nvidia-h100'].url.includes('2407.21783'));
  assert.notEqual(papers.technology.flashattention.url, papers.technology['flashattention-4'].url);
  assert.notEqual(catalog.get('models:deepseek-r1-0528').release.publication?.url, papers.models['deepseek-r1'].url);
  assert.equal(papers.models['nemotron-3-5-vl-bolt'].subject, 'Nemotron 3.5 Super VL');
});

for (const language of ['zh', 'en']) {
  test(`${language} static timelines expose every record, precise date and public source without JavaScript`, async () => {
    const [{ renderPage, PAGE_FILES }, { prerenderPage }] = await modules;
    const window = await sharedCatalog;
    for (const page of ['models', 'agents', 'hardware', 'technology']) {
      const source = fs.readFileSync(path.join(sourceRoot, PAGE_FILES[page]), 'utf8');
      const html = prerenderPage(renderPage(source, { page, language, seo }), { page, language, window });
      const raw = window.ATLAS_CATALOG.sections[page].data;
      const articles = [...html.matchAll(/<article\b[^>]*id="release-([^"]+)"[^>]*>[\s\S]*?<\/article>/g)];
      assert.equal(articles.length, raw.releases.length, page);
      assert.equal(new Set(articles.map(match => match[1])).size, raw.releases.length, `${page}: no duplicate records`);
      assert.match(html, new RegExp(`id="release-total">${raw.releases.length}<`), page);
      assert.match(html, new RegExp(`id="company-total">${raw.companies.length}<`), page);
      const originals = new Map(raw.releases.map(entry => [entry.id, entry]));
      const dates = [];
      for (const [article, id] of articles) {
        const original = originals.get(id);
        const entry = language === 'en' ? { ...original, ...(original.en || window.MODEL_ATLAS_EN?.[id]) } : original;
        checkPaper(article.split('<div class="card-meta">')[0], entry, language);
        assert.ok(article.includes(escape(entry.name)), `${page}/${id}: name`);
        assert.ok(article.includes(escape(entry.summary)), `${page}/${id}: readable summary`);
        assert.ok(article.includes(`datetime="${original.date}"`), `${page}/${id}: exact date precision`);
        assert.ok(article.includes(`href="${escape(entry.sources[0].url)}"`), `${page}/${id}: usable source`);
        assert.doesNotMatch(article, /<button\b/, `${page}/${id}: links work without scripts`);
        for (const related of original.history || []) {
          const item = language === 'en' ? { ...related, ...(related.en || window.MODEL_ATLAS_EN?.[related.id]) } : related;
          const row = article.match(new RegExp(`<li id="release-${item.id}">([\\s\\S]*?)</li>`))?.[1];
          assert.ok(row, `${page}/${id}: anchor for ${item.id}`);
          checkPaper(row, item, language);
          assert.ok(row.includes(`datetime="${item.date}"`), item.id);
          assert.ok(row.includes(`>${escape(item.name)}</a>`), item.id);
          assert.ok(row.includes(`href="${escape(item.sources[0].url)}"`), item.id);
        }
        dates.push(original.date);
      }
      if (page === 'models') {
        assert.doesNotMatch(html, /id="release-transformer"|#year-2017|id="year-2017"/);
        assert.ok(html.includes('id="release-gpt-1"'));
      }
      if (page === 'technology') {
        const year = html.match(/<section class="year-section" id="year-2017"[^>]*>([\s\S]*?)<\/section>/)?.[1];
        assert.match(year, /<article id="release-transformer"[^>]*data-date="2017-06-12"/);
        assert.match(html, /class="year-jump" href="[^"]*#year-2017"/);
        assert.ok(!html.includes('model-origin'));
      }
      assert.deepEqual(dates, [...dates].sort().reverse(), `${page}: latest first`);
      assert.doesNotMatch(html, /请启用 JavaScript|Enable JavaScript to (?:browse|explore)/);
    }
  });

  test(`${language} static Explore keeps every unique event with its category and source`, async () => {
    const [{ renderPage }, { prerenderPage }] = await modules;
    const window = await sharedCatalog;
    const source = fs.readFileSync(path.join(sourceRoot, 'explore.html'), 'utf8');
    const html = prerenderPage(renderPage(source, { page: 'explore', language, seo }), { page: 'explore', language, window });
    const articles = [...html.matchAll(/<article\b[^>]*data-entry-key="([^"]+)"[^>]*>[\s\S]*?<\/article>/g)];
    assert.equal(articles.length, window.ATLAS_CATALOG.events.length);
    assert.deepEqual(new Set(articles.map(match => match[1])), new Set(window.ATLAS_CATALOG.events.map(entry => entry.key)));
    for (const [article, key] of articles) {
      const entry = window.ATLAS_CATALOG.get(key);
      const text = window.ATLAS_CATALOG.text(entry, language);
      checkPaper(article, text, language);
      assert.ok(article.includes(escape(text.name)), `${key}: name`);
      assert.ok(article.includes(escape(text.summary)), `${key}: summary`);
      assert.ok(article.includes(`href="${escape(text.sources[0].url)}"`), `${key}: source`);
      for (const section of entry.sections) assert.ok(article.includes(`data-category="${section}"`), `${key}: ${section}`);
    }
    assert.ok(!articles.some(match => match[1] === 'models:transformer'), 'Transformer is counted only once');
    assert.ok(articles.some(match => match[1] === 'technology:transformer'));
    assert.doesNotMatch(html, /请启用 JavaScript|Enable JavaScript to (?:browse|explore)/);
  });
}

test('About groups matching dates, distinguishes coverage and renders both languages without scripts', async () => {
  const [{ renderPage }, { loadCatalog, prerenderPage }] = await modules;
  const window = await loadCatalog();
  const { models, agents, hardware, technology } = window.ATLAS_CATALOG.sections;
  models.data = agents.data = { updatedAt: '2026-01-02', asOf: '2026-01-02' };
  hardware.data = { updatedAt: '2026-01-02', asOf: '2025-12-31' };
  technology.data = { asOf: '2026-01-01' };
  const source = fs.readFileSync(path.join(sourceRoot, 'about.html'), 'utf8');
  for (const language of ['zh', 'en']) {
    const options = { page: 'about', language, seo, window };
    const html = prerenderPage(renderPage(source, options), options);
    const updates = html.match(/<dl [^>]*id="timeline-updates">([\s\S]*?)<\/dl>/)[1];
    assert.equal(updates.match(/<dt>/g).length, 3);
    assert.equal(updates.match(/<time /g).length, 4);
    assert.ok(updates.includes(language === 'zh' ? '>大模型、智能体<' : '>Models, Agent<'));
    assert.ok(updates.includes(language === 'zh' ? '>资料截至<' : '>Coverage through<'));
    assert.ok(updates.includes('datetime="2025-12-31">2025.12.31</time>'));
    assert.ok(updates.includes('datetime="2026-01-01">2026.01.01</time>'));
  }
});

test('static About pages get their ranking date from the independently dated leaderboard', async () => {
  const [{ renderPage }, { loadCatalog, prerenderPage }] = await modules;
  const window = await loadCatalog();
  window.MODEL_ATLAS.companyRanking.checkedAt = '2026-01-02';
  const source = fs.readFileSync(path.join(sourceRoot, 'about.html'), 'utf8');
  for (const language of ['zh', 'en']) {
    const html = prerenderPage(renderPage(source, { page: 'about', language, seo }), { page: 'about', language, window });
    assert.ok(html.includes('<time data-ranking-date datetime="2026-01-02">2026.01.02</time>'));
  }
});

test('prerendered content escapes source text and preserves the script enhancement containers', async () => {
  const [{ renderPage }, { loadCatalog, prerenderPage }] = await modules;
  const window = await loadCatalog();
  const entry = window.MODEL_ATLAS.releases[0];
  entry.summary = '<img src=x onerror=alert(1)> & "quoted"';
  const source = fs.readFileSync(path.join(sourceRoot, 'index.html'), 'utf8');
  const html = prerenderPage(renderPage(source, { page: 'models', language: 'zh', seo }), { page: 'models', language: 'zh', window });
  assert.ok(html.includes(escape(entry.summary)));
  assert.ok(!html.includes(entry.summary));
  for (const id of ['timeline', 'year-nav', 'results-count', 'detail-dialog']) assert.equal((html.match(new RegExp(`id="${id}"`, 'g')) || []).length, 1);
  assert.match(html, /<script src="app\.js" defer>/);
});

test('local font faces use small CSS, separate unicode ranges and content-versioned WOFF2 files', () => {
  const css = fs.readFileSync(path.join(sourceRoot, 'assets/noto-sans-sc.css'), 'utf8');
  assert.ok(Buffer.byteLength(css) < 20000, 'Font CSS remains small and non-blocking');
  assert.doesNotMatch(css, /data:|https?:/, 'No embedded font or external font service');
  const faces = [...css.matchAll(/@font-face\s*\{([\s\S]*?)\}/g)].map(match => match[1]);
  assert.equal(faces.length, 2);
  const sets = faces.map(face => {
    const [, filename, version] = /url\("([^"?]+)\?v=([a-f0-9]{12})"\)/.exec(face);
    const body = fs.readFileSync(path.join(sourceRoot, 'assets', filename));
    assert.equal(body.subarray(0, 4).toString(), 'wOF2');
    assert.equal(createHash('sha256').update(body).digest('hex').slice(0, 12), version, `${filename}: cache invalidation`);
    assert.match(face, /font-display:\s*swap/);
    assert.match(face, /font-weight:\s*100 900/);
    const points = new Set();
    for (const [, first, last] of face.matchAll(/U\+([\dA-F]+)(?:-([\dA-F]+))?/g)) {
      for (let point = parseInt(first, 16); point <= parseInt(last || first, 16); point++) points.add(point);
    }
    assert.ok(points.size > 0);
    return points;
  });
  assert.ok(sets[0].has('A'.codePointAt(0)));
  for (const symbol of ['✓', '≈', '≤', '≥']) assert.ok(sets[0].has(symbol.codePointAt(0)), `${symbol}: English interface symbols use the small font`);
  assert.ok(!sets[0].has('中'.codePointAt(0)));
  assert.ok(sets[1].has('中'.codePointAt(0)));
  assert.ok(![...sets[0]].some(point => sets[1].has(point)), 'Unicode ranges never overlap');
});
