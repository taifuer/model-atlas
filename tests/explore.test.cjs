const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const sourceRoot = path.join(__dirname, '..', 'src');
const scripts = [
  'data.js', 'data-en.js', 'data-agents.js', 'data-hardware.js', 'data-technology.js',
  'data-access.js', 'data-specs.js', 'data-prices.js', 'data-scores.js', 'data-model-types.js',
  'data-history.js', 'data-papers.js', 'icons.js', 'filters.js', 'catalog.js', 'details.js',
];
const escape = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const definitions = {
  models: ['MODEL_ATLAS', 'index.html', ['大模型时间线', 'Large Model Timeline']],
  agents: ['AGENT_ATLAS', 'agents.html', ['智能体工具时间线', 'Agent tool timeline']],
  hardware: ['HARDWARE_ATLAS', 'hardware.html', ['算力硬件时间线', 'AI hardware timeline']],
  technology: ['TECHNOLOGY_ATLAS', 'technology.html', ['AI 技术演进', 'AI technology timeline']],
};

function loadAtlas(language = 'zh') {
  const context = { window: {}, URL, URLSearchParams };
  for (const file of scripts) vm.runInNewContext(fs.readFileSync(path.join(sourceRoot, file), 'utf8'), context, { filename: file });
  const globals = context.window;
  const english = language === 'en';
  const names = { qwen: 'Alibaba', moonshot: 'Moonshot AI', zhipu: 'Z.ai', xiaomi: 'Xiaomi', stepfun: 'StepFun', tencent: 'Tencent', bytedance: 'ByteDance' };
  globals.ATLAS_UI = {
    language, english,
    L: (zh, en) => english ? en : zh,
    escape,
    formattedDate: date => date.replaceAll('-', '.'),
    companyName: company => english ? company.nameEn || names[company.id] || company.name : company.name,
    releaseText: release => english ? { ...release, ...(release.en || globals.MODEL_ATLAS_EN?.[release.id]) } : release,
    pages: Object.fromEntries(Object.entries(definitions).map(([section, [, file, title]]) => [section, { file, title }])),
  };
  return globals;
}

const localized = { zh: loadAtlas('zh'), en: loadAtlas('en') };
const renderedDetails = { zh: new Map(), en: new Map() };
const globals = localized.zh;
const catalog = globals.ATLAS_CATALOG;
const datasets = Object.fromEntries(Object.entries(definitions).map(([section, [global]]) => [section, globals[global]]));

test('preview and audio models remain searchable without inheriting benchmark or API details', () => {
  for (const query of ['GPT-Ada', 'GPT‑Ada', 'GPT Ada', 'Ada', 'Voyager']) {
    assert.equal(catalog.search(query)[0].key, 'models:gpt-ada', query);
  }
  const ada = catalog.get('models:gpt-ada').release;
  assert.equal(ada.kind, 'preview');
  assert.equal(ada.date, '2026-12-21');
  assert.equal(globals.MODEL_ATLAS_PRICES.entries[ada.id], undefined);
  assert.equal(globals.MODEL_ATLAS_SPECS.entries[ada.id].variants[0].contextTokens, undefined);
  const sound = catalog.get('models:openai-sound').release;
  assert.equal(sound.category, 'text');
  assert.deepEqual(Array.from(sound.tasks), ['audio-generation']);
  assert.equal(catalog.search('可灵 4.5')[0].key, 'models:kling-4-5-preview');
});

test('cross-timeline search shares punctuation rules and both language titles', () => {
  const keys = (query, language) => Array.from(catalog.search(query, language), entry => entry.key);
  for (const language of ['zh', 'en']) {
    assert.deepEqual(keys('FlashAttention‑4', language), ['technology:flashattention-4']);
    assert.deepEqual(keys('FlashAttention—4', language), keys('FlashAttention-4', language));
    assert.deepEqual(keys('Qwen3.8 open-weight family', language), ['models:qwen-3-8']);
    assert.deepEqual(keys('DeepSeek-V4-Pro (GA)', language), ['models:deepseek-v4-pro-0813']);
    assert.deepEqual(keys('---', language), []);
    assert.deepEqual(keys('no-such-model-atlas-record', language), []);
    const matches = catalog.search('Transformer', language);
    assert.equal(matches.filter(entry => entry.release.id === 'transformer').length, 1);
    assert.equal(matches[0].key, 'technology:transformer');
  }
});


test('search prioritizes exact identities and model variants without promoting sibling products', () => {
  for (const language of ['zh', 'en']) {
    const keys = query => Array.from(catalog.search(query, language), entry => entry.key);
    assert.equal(keys('BERT')[0], 'models:bert');
    assert.equal(keys('Transformer')[0], 'technology:transformer');
    assert.equal(keys('GPT 4')[0], 'models:gpt-4');
    assert.equal(keys('Qwen 3.8')[0], 'models:qwen-3-8');
    assert.deepEqual(keys('gpt-4o-2024-08-06'), ['models:gpt-4o']);
    assert.deepEqual(keys('H100'), ['hardware:nvidia-h100']);
    assert.ok(!keys('BERT').includes('models:gemini-4-argon'));
    assert.ok(!keys('Kiro').includes('models:amazon-nova'));
    assert.ok(!keys('Qwen').includes('agents:qoder'));
    assert.ok(keys('通义千问').includes('models:qwen-3-8'));
    assert.ok(!keys('通义千问').includes('agents:qoder'));
    assert.ok(keys('克劳德').includes('agents:claude-code'));
    const family = catalog.search('FlashAttention', language).slice(1).filter(entry => entry.release.name.startsWith('FlashAttention'));
    assert.ok(family.every((entry, index) => !index || family[index - 1].release.date >= entry.release.date), 'Equally relevant family entries remain newest first');
  }
});

test('organization names remain bilingual across sections and filters use the same matching fields', () => {
  for (const [company, queries] of [['google', ['Google', '谷歌', 'DeepMind']], ['qwen', ['Alibaba', '阿里巴巴']], ['zhipu', ['Z.ai', '智谱']]]) {
    for (const query of queries) {
      const found = new Set(catalog.search(query).map(entry => entry.key));
      for (const entry of catalog.events.filter(entry => entry.release.company === company)) assert.ok(found.has(entry.key), `${query}: ${entry.key}`);
    }
  }
  for (const query of ['BERT', 'Transformer', 'Qwen 3.8', '通义千问', 'Google', '谷歌', 'H100', 'gpt-4o-2024-08-06', 'FlashAttention‑4', 'models:transformer', 'technology:flashattention-4', 'flashattention-3 2023-07-17', 'flashattention-3 2024-07-11']) {
    const results = catalog.search(query);
    for (const [section, { data: raw }] of Object.entries(catalog.sections)) {
      const filters = globals.ATLAS_FILTERS.create(raw, catalog.searchIndex(section), catalog.get);
      const state = filters.read(new URLSearchParams({ q: query }).toString());
      const selected = Array.from(filters.select(state), entry => entry.id).sort();
      const expected = [...new Set(results.filter(entry => entry.sections.includes(section)).map(entry => entry.release.id))].sort();
      assert.deepEqual(selected, expected, `${section}: ${query}`);
    }
  }
});

test('detail corrections prefill the existing issue template with a stable bilingual node link', () => {
  const template = fs.readFileSync(path.join(sourceRoot, '..', '.github', 'ISSUE_TEMPLATE', 'entry.md'), 'utf8');
  const headings = template.match(/^\*\*.+\*\*$/gm);
  for (const language of ['zh', 'en']) {
    const current = localized[language];
    for (const key of ['models:bert', 'agents:claude-code', 'hardware:nvidia-h100', 'technology:transformer', 'models:transformer']) {
      const record = current.ATLAS_CATALOG.get(key);
      const html = fixtureDetail(record, language);
      const markup = /<p class="detail-correction">([\s\S]*?)<\/p>/.exec(html)?.[1];
      assert.ok(markup, key);
      assert.ok(markup.includes(language === 'en' ? 'Report a correction' : '纠错'));
      const url = new URL(/href="([^"]+)"/.exec(markup)[1].replaceAll('&amp;', '&'));
      assert.equal(url.origin + url.pathname, 'https://github.com/taifuer/model-atlas/issues/new');
      assert.equal(url.searchParams.get('template'), 'entry.md');
      assert.ok(url.searchParams.get('title').endsWith(current.ATLAS_CATALOG.text(record, language).name));
      const body = url.searchParams.get('body');
      assert.ok(body.includes(record.key));
      assert.ok(body.includes(record.release.date));
      assert.ok(body.includes(new URL(current.ATLAS_CATALOG.timelineUrl(record, language), 'https://ai.taifua.com/').href));
      for (const heading of headings) assert.ok(body.includes(heading));
      assert.match(markup, /target="_blank" rel="noopener noreferrer"/);
    }
  }
});

// Several assertions inspect the same immutable bilingual release page.
function fixtureDetail(record, language) {
  const pages = renderedDetails[language];
  if (!pages.has(record.key)) {
    pages.set(record.key, localized[language].ATLAS_DETAILS.render(record.section, record.raw, record.release.id, language));
  }
  return pages.get(record.key);
}

function section(html, className) {
  return new RegExp(`<section class="${className}"[^>]*>[\\s\\S]*?<\\/section>`).exec(html)?.[0] || '';
}

test('the chronology contains primary releases and the catalog resolves each historical identity', () => {
  const expectedCount = Object.values(datasets).reduce((total, dataset) => total + dataset.releases.length, 0);
  assert.equal(catalog.entries.length, expectedCount);
  assert.equal(new Set(catalog.entries.map(record => record.key)).size, expectedCount);
  for (const [section, raw] of Object.entries(datasets)) {
    for (const release of raw.releases) {
      const key = `${section}:${release.id}`;
      const record = catalog.get(key);
      assert.ok(record, key);
      assert.equal(record.key, key);
      assert.equal(record.parentKey, key);
      assert.equal(record.section, section);
      assert.equal(record.raw, raw, key);
      assert.equal(record.release, release, key);
      assert.equal(record.company, raw.companies.find(company => company.id === release.company), key);
      assert.ok(record.company, `${key}: organization is available to search and details`);
      assert.ok(catalog.entries.includes(record), key);
      for (const child of release.history || []) {
        const childKey = `${section}:${child.id}`;
        const saved = catalog.get(childKey);
        assert.equal(saved.release, child, childKey);
        assert.equal(saved.parentKey, key, childKey);
        assert.equal(saved.company, raw.allCompanies.find(company => company.id === child.company), childKey);
        assert.ok(saved.company, childKey);
        assert.ok(!catalog.events.includes(saved), childKey);
        assert.equal(catalog.search(childKey)[0], saved, childKey);
        assert.equal(catalog.search(child.id).find(entry => entry.key === childKey), saved, childKey);
        for (const lang of ['zh', 'en']) assert.ok(catalog.timelineUrl(saved, lang).endsWith(`${definitions[section][1]}?lang=${lang}#release-${child.id}`));
      }
    }
  }
  assert.equal(catalog.get('models:not-a-release'), undefined);
  assert.equal(catalog.get('transformer'), undefined, 'Bare IDs must not silently choose a timeline');
});

test('Transformer belongs only to Technology and legacy model keys resolve to it', () => {
  const model = catalog.get('models:transformer');
  const technology = catalog.get('technology:transformer');
  assert.ok(model && technology);
  assert.equal(model, technology);
  assert.equal(technology.release.category, 'methods');
  const shared = catalog.events.filter(record => record.release.id === 'transformer');
  assert.equal(shared.length, 1);
  assert.equal(shared[0].key, 'technology:transformer');
  assert.deepEqual(Array.from(shared[0].sections), ['technology']);
  assert.equal(catalog.searchIndex('models').has('transformer'), false);
  for (const [section, dataset] of Object.entries(datasets)) {
    const listed = catalog.sections[section].data.releases;
    assert.equal(listed.length, dataset.releases.length);
    const paper = Array.from(listed).filter(release => release.id === 'transformer');
    assert.deepEqual(paper, technology.sections.includes(section) ? [technology.release] : []);
  }
  assert.deepEqual(Array.from(catalog.search('models:transformer')), [technology]);
  assert.deepEqual(catalog.events, catalog.entries);
});

test('family titles and old organization filters keep exact models addressable', () => {
  const astra = catalog.get('models:gpt-6-2-astra'), sol = catalog.get('models:gpt-6-2-sol');
  for (const language of ['zh', 'en']) {
    assert.equal(catalog.title(astra, language), 'GPT-6.2 Astra / Sol');
    assert.equal(catalog.title(sol, language), catalog.text(sol, language).name);
    assert.equal(catalog.search(catalog.title(astra, language))[0], astra);
    assert.equal(catalog.search(catalog.title(sol, language))[0], sol);
  }
  for (const [section, company, childId, parentId] of [
    ['agents', 'kilo', 'kilo-code', 'roo-code-3-2'],
    ['technology', 'cloud-hypervisor', 'cloud-hypervisor', 'kata-containers'],
  ]) {
    const child = catalog.get(`${section}:${childId}`), raw = datasets[section];
    assert.ok(raw.companies.includes(child.company));
    assert.equal(child.key, child.parentKey);
    assert.notEqual(child.release.id, parentId);
    for (const name of [child.company.name, child.company.nameEn].filter(Boolean)) assert.ok(catalog.search(name).includes(child));
    const filters = globals.ATLAS_FILTERS.create(raw, catalog.searchIndex(section));
    const state = filters.read(`?companies=${company}`);
    assert.ok(state.companies.has(company));
    assert.deepEqual(Array.from(filters.select(state), release => release.id), [childId]);
    assert.deepEqual(Array.from(filters.matchingReleases(catalog.get(child.parentKey).release, state), release => release.id), [childId]);
    assert.equal(filters.annualCounts(state).reduce((sum, row) => sum + row.count, 0), 1);
  }
});

test('catalog text translates descriptive fields without changing dates, identities or source data', () => {
  for (const record of catalog.entries) {
    const original = record.release;
    const snapshot = JSON.stringify(original);
    const en = original.en || globals.MODEL_ATLAS_EN?.[original.id];
    assert.ok(en, `${record.key}: an English translation exists`);
    assert.equal(catalog.text(record, 'zh'), original);
    const translated = catalog.text(record, 'en');
    for (const field of ['name', 'summary', 'details', 'dateNote']) {
      assert.equal(translated[field], en[field] ?? original[field], `${record.key}: ${field}`);
    }
    for (const field of ['id', 'date', 'company', 'kind', 'category', 'sources']) {
      assert.equal(translated[field], original[field], `${record.key}: keep ${field}`);
    }
    assert.equal(JSON.stringify(original), snapshot, `${record.key}: translation must not mutate the source`);
  }
});

test('timeline links target the original page and release, retaining the requested language', () => {
  for (const record of catalog.entries) {
    for (const [requested, expected] of [['zh', 'zh'], ['en', 'en'], [undefined, 'zh'], ['invalid', 'zh']]) {
      const link = new URL(catalog.timelineUrl(record, requested), 'https://atlas.example/');
      assert.equal(link.pathname, `/${expected === 'en' ? 'en/' : ''}${definitions[record.section][1]}`, record.key);
      assert.equal(link.searchParams.get('lang'), expected, record.key);
      assert.equal(link.hash, `#release-${record.release.id}`, record.key);
    }
  }
  assert.equal(catalog.timelineUrl(catalog.get('models:transformer'), 'en'), catalog.timelineUrl(catalog.get('technology:transformer'), 'en'));
});

for (const language of ['zh', 'en']) {
  test(`shared details render every ${language} entry with its title, date, description and original sources`, () => {
    const current = localized[language];
    for (const record of current.ATLAS_CATALOG.entries) {
      const expected = language === 'en' ? { ...record.release, ...(record.release.en || current.MODEL_ATLAS_EN?.[record.release.id]) } : record.release;
      const html = fixtureDetail(record, language);
      assert.doesNotMatch(html, /\bundefined\b|\bNaN\b|\[object Object\]/, record.key);
      assert.ok(html.includes(`<h2 id="dialog-title">${escape(expected.name)}</h2>`), `${record.key}: title`);
      assert.ok(html.includes(`<p class="dialog-summary">${escape(expected.summary)}</p>`), `${record.key}: summary`);
      if (expected.details) assert.ok(html.includes(escape(expected.details)), `${record.key}: details`);
      if (expected.dateNote) assert.ok(html.includes(escape(expected.dateNote)), `${record.key}: date scope`);
      if (expected.date.length === 4) {
        assert.ok(html.includes(`<span>${expected.date}</span>`), `${record.key}: year-only date`);
        assert.ok(!html.includes(`datetime="${expected.date}-01-01"`), `${record.key}: no fabricated day`);
      } else assert.ok(html.includes(`<time datetime="${expected.date}">${expected.date.replaceAll('-', '.')}</time>`), `${record.key}: date`);
      const references = section(html, 'detail-references');
      assert.ok(references, `${record.key}: source section`);
      assert.doesNotMatch(references, /<a\b[^>]*>\s*<\/a>/, `${record.key}: sources have readable labels`);
      const access = record.raw.accessFilter !== false && record.release.openness;
      const separateAccessSource = access?.source && !(access.licenses?.length || access.note || access.noteEn) && !record.release.sources.some(source => source.url === access.source);
      assert.equal((references.match(/<li>/g) || []).length, record.release.sources.length + Number(Boolean(separateAccessSource)), record.key);
      for (const source of record.release.sources) {
        assert.ok(references.includes(`href="${escape(source.url)}"`), `${record.key}: ${source.url}`);
        if (language === 'zh' || source.titleEn) assert.ok(references.includes(escape(language === 'zh' ? source.title : source.titleEn)), `${record.key}: source label`);
      }
      assert.ok(html.includes(`href="${escape(record.release.sources[0].url)}"`), `${record.key}: primary source action`);
    }
    assert.equal(current.ATLAS_DETAILS.render('models', current.MODEL_ATLAS, 'not-a-release', language), '');
  });

  test(`model details retain documented specifications, price tiers and benchmark configurations in ${language}`, () => {
    const current = localized[language];
    for (const record of current.ATLAS_CATALOG.entries.filter(record => record.section === 'models')) {
      const html = fixtureDetail(record, language);
      const id = record.release.id;
      const specs = current.MODEL_ATLAS_SPECS.entries[id];
      const prices = current.MODEL_ATLAS_PRICES.entries[id];
      const scores = current.MODEL_ATLAS_SCORES.entries[id];
      const specHtml = section(html, 'detail-specs');
      const priceHtml = section(html, 'detail-pricing');
      const scoreHtml = section(html, 'detail-scores');
      assert.equal(Boolean(specHtml), Boolean(specs), `${id}: specifications presence`);
      assert.equal(Boolean(priceHtml), Boolean(prices || current.MODEL_ATLAS_PRICES.usageRates[id]), `${id}: pricing presence`);
      assert.equal(Boolean(scoreHtml), Boolean(scores), `${id}: scores presence`);
      for (const variant of specs?.variants || []) {
        assert.ok(specHtml.includes(`<h4>${escape(variant.name)}</h4>`), `${id}: specification variant`);
        for (const field of ['contextTokens', 'extendedContextTokens', 'inputTokens', 'outputTokens', 'trainingTokens']) {
          if (variant[field]) assert.ok(specHtml.includes(escape(typeof variant[field] === 'number' ? variant[field].toLocaleString('en-US') : variant[field])), `${id}: ${field}`);
        }
        for (const field of ['parameters', 'activeParameters']) if (variant[field]) assert.ok(specHtml.includes(escape(variant[field])), `${id}: ${field}`);
        for (const source of variant.sources) assert.ok(specHtml.includes(`href="${escape(source)}"`), `${id}: specification evidence`);
      }
      for (const variant of prices?.variants || []) {
        assert.ok(priceHtml.includes(`<h4>${escape(variant.name)}</h4>`), `${id}: priced variant`);
        assert.ok(priceHtml.includes(`${variant.currency} / `), `${id}: pricing currency`);
        for (const tier of variant.tiers) {
          assert.ok(priceHtml.includes(escape(language === 'en' ? tier.labelEn : tier.label)), `${id}: pricing tier`);
          for (const field of ['input', 'output']) {
            const symbol = variant.currency === 'USD' ? '$' : '¥';
            assert.ok(priceHtml.includes(`<dd>${symbol}${tier[field].toLocaleString('en-US', { maximumFractionDigits: 6 })}</dd>`), `${id}: ${field} rate`);
          }
        }
        for (const source of variant.sources) assert.ok(priceHtml.includes(`href="${escape(source)}"`), `${id}: pricing evidence`);
      }
      for (const [benchmark, score] of Object.entries(scores || {})) {
        const note = language === 'en' ? score.noteEn : score.note;
        if (note) assert.ok(scoreHtml.includes(escape(note)), `${id}: checkpoint scope note in ${language}`);
        assert.ok(scoreHtml.includes(escape(current.MODEL_ATLAS_SCORES.benchmarks[benchmark].name)), `${id}: metric name`);
        assert.ok(scoreHtml.includes(escape(score.model)), `${id}: evaluated configuration`);
        assert.ok(scoreHtml.includes(`<strong>${score.score}`), `${id}: benchmark score`);
        if (score.confidenceInterval) assert.ok(scoreHtml.includes(`±${score.confidenceInterval}`), `${id}: score uncertainty`);
        if (score.votes) assert.ok(scoreHtml.includes(score.votes.toLocaleString('en-US')), `${id}: votes`);
        assert.ok(scoreHtml.includes(`href="${escape(score.source)}"`), `${id}: benchmark evidence`);
      }
    }
  });

  test(`licensing stays near the overview with its own evidence date in ${language}`, () => {
    const current = localized[language];
    for (const record of current.ATLAS_CATALOG.entries) {
      const html = fixtureDetail(record, language);
      const access = record.raw.accessFilter !== false && record.release.openness;
      const accessHtml = section(html, 'detail-access-summary');
      const substantive = access && (access.licenses?.length || access.note || access.noteEn);
      assert.equal(Boolean(accessHtml), Boolean(substantive), `${record.key}: no empty licensing section`);
      if (!substantive) continue;
      assert.ok(accessHtml.includes(`datetime="${access.checkedAt}"`), `${record.key}: access-specific verification date`);
      for (const next of ['detail-specs', 'detail-pricing', 'detail-scores', 'detail-classification', 'detail-references']) {
        const position = html.indexOf(`class="${next}"`);
        if (position >= 0) assert.ok(html.indexOf('class="detail-access-summary"') < position, `${record.key}: access before ${next}`);
      }
      for (const license of access.licenses || []) {
        assert.ok(accessHtml.includes(`<dt>${escape(language === 'en' ? license.objectEn : license.object)}</dt>`), `${record.key}: opened object`);
        assert.ok(accessHtml.includes(escape(license.name)), `${record.key}: named license`);
        assert.ok(accessHtml.includes(`href="${escape(license.source)}"`), `${record.key}: license source`);
      }
      if (access.note) assert.ok(accessHtml.includes(escape(language === 'en' ? access.noteEn : access.note)), `${record.key}: restrictions retained`);
    }
  });

  test(`a separate access source remains reachable without an empty licensing section in ${language}`, () => {
    const current = localized[language];
    const record = current.ATLAS_CATALOG.get('models:gpt-1');
    const access = record.release.openness;
    assert.ok(access.source && !access.note && !access.licenses);
    assert.ok(!record.release.sources.some(source => source.url === access.source), 'Fixture has a separate code repository as access evidence');
    const html = fixtureDetail(record, language);
    assert.equal(section(html, 'detail-access-summary'), '');
    const references = section(html, 'detail-references');
    assert.ok(references.includes(`href="${escape(access.source)}"`));
    assert.ok(references.includes(language === 'en' ? 'Access evidence' : '开放依据'));
    assert.ok(references.includes(`datetime="${access.checkedAt}"`));
  });

  test(`verification dates and leaderboard dates remain distinct in ${language}`, () => {
    const current = localized[language];
    for (const record of current.ATLAS_CATALOG.entries) {
      const html = fixtureDetail(record, language);
      for (const [className, data] of [['detail-specs', current.MODEL_ATLAS_SPECS], ['detail-pricing', current.MODEL_ATLAS_PRICES]]) {
        const content = section(html, className);
        if (!content) continue;
        const entry = record.section === 'hardware' ? record.release.hardware : data.entries[record.release.id] || data.usageRates?.[record.release.id];
        const expected = entry.checkedAt || data.checkedAt;
        const heading = /<div class="detail-section-title">[\s\S]*?<\/div>/.exec(content)?.[0];
        assert.ok(heading?.includes(`datetime="${expected}"`), `${record.key}: ${className} check date next to heading`);
        assert.ok(heading.includes(language === 'en' ? 'Checked' : '核对日期'), `${record.key}: a check date is not called a snapshot date`);
        assert.doesNotMatch(content, /评测快照|Benchmark snapshot|规格核对于|价格核对于/);
      }
      const scores = record.section === 'models' && current.MODEL_ATLAS_SCORES.entries[record.release.id];
      if (!scores) continue;
      const scoreHtml = section(html, 'detail-scores');
      const checkedRecords = Array.from(scoreHtml.matchAll(/<div class="benchmark-record">[\s\S]*?<\/a><\/div>/g), match => match[0]);
      const results = Object.entries(scores).flatMap(([key, primary]) =>
        [primary, ...(primary.additionalResults || [])].map(score => ({ key, score })));
      assert.equal(checkedRecords.length, results.length);
      for (const { key, score } of results) {
        const expected = score.checkedAt || current.MODEL_ATLAS_SCORES.benchmarks[key].checkedAt || current.MODEL_ATLAS_SCORES.checkedAt;
        const content = checkedRecords.find(record => record.includes(escape(score.model)) && record.includes(`href="${escape(score.source)}"`));
        assert.ok(content?.includes(`datetime="${expected}"`), `${record.key}: ${key} keeps its own check date`);
        if (score.archived) {
          assert.ok(content.includes(language === 'en' ? 'Archived' : '历史成绩'));
          if (key === 'aa') assert.ok(content.includes('v' + score.version));
        }
      }
      const headings = Array.from(scoreHtml.matchAll(/<div class="benchmark-heading">[\s\S]*?<\/strong><\/div>/g), match => match[0]);
      for (const { score } of results) assert.ok(headings.some(heading => heading.includes(escape(score.model)) && heading.includes(`<strong>${score.score}`)), `${record.key}: exact model configuration adjacent to score`);
      if (scores.arena) {
        assert.ok(scoreHtml.includes(`${language === 'en' ? 'Leaderboard date' : '榜单日期'} ${(scores.arena.publishedAt || current.MODEL_ATLAS_SCORES.benchmarks.arena.publishedAt).replaceAll('-', '.')}`), `${record.key}: actual Arena publication date`);
      }
    }
  });

  test(`hardware and other timelines retain their own detail fields in ${language}`, () => {
    const current = localized[language];
    for (const record of current.ATLAS_CATALOG.entries.filter(record => record.section !== 'models')) {
      const html = fixtureDetail(record, language);
      assert.equal(section(html, 'detail-pricing'), '', `${record.key}: no model pricing`);
      const agent = record.section === 'agents' && current.MODEL_ATLAS_SCORES.agentEntries?.[record.release.id];
      const result = section(html, 'detail-scores');
      if (agent) {
        for (const value of [agent.name, agent.model, agent.source, '<strong>' + agent.score + '</strong>', agent.checkedAt.replaceAll('-', '.')]) {
          assert.ok(result.includes(value), record.key + ': agent-specific score');
        }
        assert.doesNotMatch(result, /Intelligence Index|Arena Text/);
      } else assert.equal(result, '', record.key + ': no model scores');
      const specs = section(html, 'detail-specs');
      const hardware = record.section === 'hardware' && record.release.hardware;
      assert.equal(Boolean(specs), Boolean(hardware), `${record.key}: only documented hardware specs`);
      if (!hardware) continue;
      assert.ok(specs.includes(language === 'en' ? 'Hardware specifications' : '硬件规格'), record.key);
      assert.ok(specs.includes(escape(language === 'en' ? hardware.variantEn || hardware.variant : hardware.variant)), record.key);
      for (const fact of hardware.facts) {
        const label = language === 'en' ? fact.labelEn : fact.label;
        const value = language === 'en' ? fact.valueEn || fact.value : fact.value;
        assert.ok(specs.includes(`<dt>${escape(label)}</dt><dd>${escape(value)}</dd>`), `${record.key}: ${label}`);
      }
      for (const source of hardware.sources) assert.ok(specs.includes(`href="${escape(source)}"`), `${record.key}: hardware evidence`);
      assert.ok(specs.includes(`datetime="${hardware.checkedAt}"`), `${record.key}: hardware verification date`);
    }
  });
}


test('benchmark check dates prefer the individual record, then its source, then the legacy default', () => {
  for (const language of ['zh', 'en']) {
    const current = loadAtlas(language), original = current.MODEL_ATLAS_SCORES;
    const key = 'claude-opus-5-5', entry = original.entries[key];
    for (const [recordDate, sourceDate, expected] of [
      ['2026-10-15', '2026-10-14', '2026-10-15'],
      [undefined, '2026-10-14', '2026-10-14'],
      [undefined, undefined, '2026-10-10'],
    ]) {
      current.MODEL_ATLAS_SCORES = {
        ...original, checkedAt: '2026-10-10',
        benchmarks: { ...original.benchmarks, aa: { ...original.benchmarks.aa, checkedAt: sourceDate }, arena: { ...original.benchmarks.arena, checkedAt: '2026-10-11' } },
        entries: { ...original.entries, [key]: { aa: { ...entry.aa, checkedAt: recordDate }, arena: { ...entry.arena, checkedAt: undefined } } },
      };
      const html = section(current.ATLAS_DETAILS.render('models', current.MODEL_ATLAS, key, language), 'detail-scores');
      const records = Array.from(html.matchAll(/<div class="benchmark-record">[\s\S]*?<\/a><\/div>/g), match => match[0]);
      assert.ok(records[0].includes(`datetime="${expected}"`));
      assert.ok(records[1].includes('datetime="2026-10-11"'));
      assert.ok(records[1].includes(`${language === 'en' ? 'Leaderboard date' : '榜单日期'} ${original.benchmarks.arena.publishedAt.replaceAll('-', '.')}`));
      assert.doesNotMatch(/<div class="detail-section-title">[\s\S]*?<\/div>/.exec(html)[0], /<time/, 'The section must not imply that different boards were checked on one date');
    }
  }
});

test('a hardware ID collision cannot import model specifications, prices or scores', () => {
  const current = loadAtlas('en');
  const hardware = current.ATLAS_CATALOG.entries.find(record => record.section === 'hardware' && record.release.hardware);
  assert.ok(hardware);
  for (const key of ['MODEL_ATLAS_SPECS', 'MODEL_ATLAS_PRICES', 'MODEL_ATLAS_SCORES']) {
    const data = current[key];
    const modelEntry = Object.values(data.entries)[0];
    const replacement = modelEntry.variants
      ? { ...modelEntry, variants: modelEntry.variants.map(variant => ({ ...variant, name: 'MODEL-ONLY-COLLISION' })) }
      : Object.fromEntries(Object.entries(modelEntry).map(([metric, score]) => [metric, { ...score, model: 'MODEL-ONLY-COLLISION' }]));
    current[key] = { ...data, entries: { ...data.entries, [hardware.release.id]: replacement } };
  }
  const html = current.ATLAS_DETAILS.render('hardware', hardware.raw, hardware.release.id, 'en');
  assert.doesNotMatch(html, /MODEL-ONLY-COLLISION/);
  assert.equal(section(html, 'detail-pricing'), '');
  assert.equal(section(html, 'detail-scores'), '');
  assert.match(section(html, 'detail-specs'), /Hardware specifications/);
});

test('the unfiltered timeline and Explore show every dated DeepSeek release exactly once', () => {
  const { data } = catalog.sections.models;
  const filters = globals.ATLAS_FILTERS.create(data, catalog.searchIndex('models'), catalog.get);
  const select = query => filters.select(filters.read(query));
  const overview = select('');
  for (const [id, date] of [
    ['deepseek-v3-2', '2025-12-01'], ['deepseek-v4', '2026-04-24'],
    ['deepseek-v4-flash-0731', '2026-07-31'], ['deepseek-v4-pro-0813', '2026-08-13'],
    ['deepseek-v4-1-flash', '2026-09-10'], ['deepseek-v4-1-flash-1017', '2026-10-17'],
    ['deepseek-v4-1-flash-1214', '2026-12-14'],
  ]) {
    const record = catalog.get('models:' + id);
    assert.equal(record.release.date, date);
    assert.equal(record.parentKey, record.key);
    assert.equal(catalog.events.filter(e => e.key === record.key).length, 1);
    assert.equal(overview.filter(r => r.id === id).length, 1);
    const query = '?companies=deepseek&year=' + date.slice(0, 4) + '&month=' + date.slice(5, 7);
    assert.ok(select(query).includes(record.release), id);
  }
  for (const suffix of ['1017', '1214']) {
    const id = 'deepseek-v4-1-flash-' + suffix;
    assert.deepEqual(Array.from(select('?q=DeepSeek+' + suffix), r => r.id), [id]);
    for (const data of [globals.MODEL_ATLAS_SPECS, globals.MODEL_ATLAS_PRICES]) {
      assert.ok(data.entries[id].variants[0].name.includes(suffix));
    }
  }
  assert.equal(globals.MODEL_ATLAS_PRICES.entries['deepseek-v4-1-flash'], undefined);
  assert.equal(globals.MODEL_ATLAS_SCORES.entries['deepseek-v4-1-flash-1214'].aa.score, 40);
});

test('each related release matches its own attributes and contributes exactly once to filtered counts', () => {
  for (const [section, { data }] of Object.entries(catalog.sections)) {
    const filters = globals.ATLAS_FILTERS.create(data, catalog.searchIndex(section), catalog.get);
    assert.equal(filters.select(filters.read('')).length, data.releases.length);
    const versions = data.releases.flatMap(row => [row, ...(row.history || [])]);
    for (const item of versions) {
      const params = new URLSearchParams({ year: item.date.slice(0, 4), companies: item.company, q: section + ':' + item.id });
      if (item.date.length >= 7) params.set('month', item.date.slice(5, 7));
      if (item.openness) params.set('openness', item.openness.status);
      if (item.category) params.set('category', item.category);
      if (item.milestone) params.set('milestones', '1');
      const s = filters.read(params.toString());
      assert.deepEqual(Array.from(filters.select(s), row => row.id), [item.id], item.id);
    }
    for (const [id, count] of Object.entries(filters.companyCounts(filters.read('')))) {
      assert.equal(filters.select(filters.read('?companies=' + id)).length, count, id);
    }
    for (const year of filters.years) {
      const state = filters.read('?year=' + year);
      const rows = filters.select(state);
      assert.equal(rows.length, data.releases.filter(item => item.date.startsWith(year)).length);
      assert.equal(rows.length, filters.annualCounts(filters.read('')).find(t => t.year === year).count);
      assert.equal(rows.length, filters.annualCounts(state).find(t => t.year === year).count);
      assert.equal(rows.filter(row => row.date.length >= 7).length, filters.monthlyCounts(state).reduce((n, t) => n + t.count, 0));
      assert.equal(rows.length, Object.values(filters.companyCounts(state)).reduce((a, b) => a + b, 0));
    }
  }
});

test('family members cannot borrow dates, milestones or access status from siblings', () => {
  function ids(section, query) {
    const filters = globals.ATLAS_FILTERS.create(catalog.sections[section].data, catalog.searchIndex(section), catalog.get);
    return Array.from(filters.select(filters.read(query)), row => row.id);
  }
  assert.deepEqual(ids('hardware', '?q=RTX+5090&year=2025&milestones=1'), ['rtx-5090']);
  assert.deepEqual(ids('hardware', '?q=RTX+5090&year=2022'), []);
  assert.deepEqual(ids('models', '?q=FLUX+3.1&openness=closed&year=2026&month=12'), ['flux-3-1-image']);
  assert.deepEqual(ids('models', '?q=FLUX+3.1&openness=open'), []);
  assert.deepEqual(ids('models', '?q=Ling-3.2-flash&category=multimodal'), ['ling-3-2-flash']);
  assert.deepEqual(ids('technology', '?q=FlashAttention-4&year=2026'), ['flashattention-4']);
  assert.deepEqual(ids('technology', '?q=AA'), []);
  for (const [key, links] of Object.entries(catalog.relations)) {
    assert.ok(catalog.get(key), key);
    for (const [target] of links) assert.ok(catalog.get(target), target);
  }
});

test('benchmarks have navigable anchors and whole aliases outrank incidental substrings', () => {
  const markup = fs.readFileSync(path.join(sourceRoot, 'benchmarks.html'), 'utf8');
  const ids = Array.from(markup.matchAll(/<article class="benchmark-card" id="([^"]+)"/g), match => match[1]);
  const terms = ['AA','Arena','LiveBench','Epoch','HLE','Terminal-Bench','AA Coding','OSWorld','Agent Arena Index','AA Image','AA Video','MLPerf','AA Safety'];
  assert.deepEqual(terms.map(term => catalog.searchBenchmarks(term)[0].id).sort(), ids.sort());
  assert.equal(catalog.search('Fusion')[0].key, 'agents:copilot-coding-agent');
  assert.equal(catalog.search('AA').length, 0);
});

test('model and agent launches keep their event dates in search, filters and Explore', () => {
  const cases = [
    ['models', 'gemini-helium', '2026-12-18', 'google', 'task=language', 'Gemini Helium'],
    ['models', 'muse-glimmer-1-5', '2026-12-18', 'meta', 'task=language', 'Muse Glimmer 1.5'],
    ['models', 'mistral-5', '2026-12-17', 'mistral', 'task=language', 'Mistral 5 Nano'],
    ['models', 'muse-realtime-voice', '2026-12-17', 'meta', 'task=language', 'Muse Realtime Voice'],
    ['models', 'inkling-interaction', '2026-12-17', 'thinking-machines', 'task=language', 'Inkling Interaction'],
    ['models', 'muse-glimmer', '2026-08-10', 'meta', 'task=language', 'Muse Glimmer 1.0'],
    ['models', 'hunyuan-image-3-5', '2026-12-16', 'tencent', 'task=image-generation', 'hy-image-v3.5'],
    ['models', 'gemini-live-1', '2026-12-16', 'google', 'task=language', 'Gemini Live Duplex 1'],
    ['models', 'gemini-titanium', '2026-12-16', 'google', 'task=language', 'Gemini Titanium'],
    ['models', 'hydra-1-flash', '2026-12-16', 'perplexity', 'task=language', 'Hydra 1 Flash'],
    ['models', 'gemini-transcribe-1', '2026-12-10', 'google', 'task=speech-recognition', 'Gemini Transcribe Live 1'],
    ['models', 'seedance-2-6', '2026-12-16', 'bytedance', 'task=video-generation', 'Seedance 2.6'],
    ['models', 'seed-2-2-turbo', '2026-12-16', 'bytedance', 'task=language', 'Seed 2.2 Turbo'],
    ['models', 'seed-world-1-0-preview', '2026-12-16', 'bytedance', 'task=world-simulation', 'Seed World'],
    ['models', 'lyria-4', '2026-12-15', 'google', 'task=audio-generation', 'Lyria 4'],
    ['models', 'gemini-decision-2', '2026-12-15', 'google', 'task=decision', 'Gemini Decision 2'],
    ['agents', 'skydive', '2026-12-14', 'openai', 'category=general', 'Skydive'],
    ['models', 'pixverse-v7', '2026-12-15', 'aisphere', 'task=video-generation', 'PixVerse V7'],
    ['models', 'seed3d-3-0', '2026-12-14', 'bytedance', 'task=3d-generation', 'Seed3D 3.0'],
    ['agents', 'gemini-agent-personal', '2026-12-14', 'google', 'category=general', 'Gemini agent'],
    ['agents', 'gemini-agent', '2026-10-09', 'google', 'category=general', 'Gemini agent'],
    ['agents', 'chatgpt-work', '2026-07-09', 'openai', 'category=general', 'ChatGPT Work'],
    ['agents', 'microsoft-agent-framework', '2026-04-03', 'microsoft', 'category=framework', 'Microsoft Agent Framework'],
  ];
  for (const [section, id, date, company, filter, query] of cases) {
    const key = section + ':' + id;
    const record = catalog.get(key);
    assert.equal(record.release.date, date, key);
    assert.equal(record.parentKey, key);
    assert.equal(catalog.events.filter(event => event.key === key).length, 1, key);
    assert.ok(catalog.search(query).some(entry => entry.key === key), key);
    const filters = globals.ATLAS_FILTERS.create(catalog.sections[section].data, catalog.searchIndex(section), catalog.get);
    const state = filters.read('?year=2026&month=' + date.slice(5, 7) + '&companies=' + company + '&' + filter);
    assert.ok(filters.select(state).includes(record.release), key);
  }
});

test('joint audio releases, restricted access and hosted rates retain their model scope', () => {
  const { entries: specs } = globals.MODEL_ATLAS_SPECS;
  const { entries: prices, usageRates } = globals.MODEL_ATLAS_PRICES;
  const access = globals.ATLAS_ACCESS.models;
  assert.deepEqual(Array.from(specs['gemini-live-1'].variants, v => v.contextTokens), ['128K', '64K']);
  assert.deepEqual(Array.from(specs['gemini-transcribe-1'].variants, v => v.inputTokens), [1048576, 32768]);
  assert.equal(usageRates['gemini-live-1'].name, 'Gemini Live 1');
  assert.match(usageRates['gemini-live-1'].noteEn, /Duplex 1.*per minute/);
  assert.equal(usageRates['hunyuan-image-3-5'].name, 'hy-image-v3.5');
  assert.equal(access['gemini-titanium'].status, 'closed');
  assert.equal(access['hydra-1-flash'].licenses[0].name, 'MIT');
  assert.equal(prices['hydra-1-flash'].variants[0].name, specs['hydra-1-flash'].variants[0].name);
  assert.equal(globals.ATLAS_PAPERS.models['hydra-1-flash'].type, 'report');
});

test('benchmark subsets and draft media limits retain their scope in both languages', () => {
  const flash = catalog.get('models:deepseek-v4-1-flash-1214');
  const pixverse = catalog.get('models:pixverse-v7');
  assert.match(catalog.text(flash, 'zh').details, /无网子集.*82.*83\.3/);
  assert.match(catalog.text(flash, 'en').details, /83\.3.*82-task offline subset/);
  assert.match(catalog.text(pixverse, 'zh').details, /测试.*60 秒/);
  assert.match(catalog.text(pixverse, 'en').details, /beta.*60 seconds/);
  assert.equal(globals.MODEL_ATLAS_SPECS.entries['pixverse-v7'].variants[0].video.maxDurationSeconds, undefined);
});

test('Ling weight settings and the hosted context window remain separate', () => {
  const { variants } = globals.MODEL_ATLAS_SPECS.entries['ling-3-2-air'];
  assert.equal(variants.find(v => v.basis === 'weights').contextTokens, 262144);
  assert.equal(variants.find(v => v.basis === 'api').contextTokens, '1M');
});

function modelFilters(scores = globals.MODEL_ATLAS_SCORES.entries) {
  return globals.ATLAS_FILTERS.create(catalog.sections.models.data, catalog.searchIndex('models'), catalog.get, {
    scores, prices: globals.MODEL_ATLAS_PRICES.entries, specs: globals.MODEL_ATLAS_SPECS.entries,
  });
}

test('model rankings keep independently tested versions, with no crossover between leaderboards', () => {
  const f = modelFilters();
  const ids = query => Array.from(f.ordered(f.read(query)), item => item.id);
  const aa = ids('sort=aa');
  const arena = ids('sort=arena');
  assert.deepEqual([aa.length, arena.length, new Set([...aa, ...arena]).size], [43, 67, 85]);
  assert.ok(aa.includes('gpt-6-2-sol') || arena.includes('gpt-6-2-sol'));
  assert.ok(!arena.includes('deepseek-v4-1-flash') && !arena.includes('deepseek-v4-1-flash-1214'));
  assert.deepEqual(ids('sort=aa&q=deepseek+1214+max'), ['deepseek-v4-1-flash-1214']);
  assert.ok(!aa.includes('step-5-preview'));
  assert.deepEqual(ids('q=Mistral-5'), ['mistral-5']);
  const resultRows = query => {
    const state = f.read('sort=aa&q=Mistral+5' + query);
    return Array.from(f.ordered(state), release => [f.score(release, 'aa').score, f.pricing(release, state).name]);
  };
  assert.deepEqual(resultRows(''), [[37, 'mistral-5-flash'], [34, 'mistral-5-nano']]);
  assert.deepEqual(resultRows('+nano'), [[34, 'mistral-5-nano']]);
  assert.deepEqual(resultRows('&best=1'), [[37, 'mistral-5-flash']]);
  assert.deepEqual(ids('sort=aa&best=1&companies=deepseek'), ['deepseek-v4-1-flash-1214']);
  assert.deepEqual(ids('sort=aa&best=1&region=cn&openness=open').slice(0, 2), ['kimi-k3-1-pro', 'deepseek-v4-1-flash-1214']);
  for (const board of ['aa', 'arena']) {
    const state = f.read('sort=' + board);
    const all = f.ordered(state);
    assert.equal(Object.values(f.companyCounts(state)).reduce((x, y) => x + y), all.length);
    for (const [i, release] of all.entries()) {
      const result = f.score(release, board);
      assert.ok(!result.archived && (!i || f.score(all[i - 1], board).score >= result.score));
      if (result.priceVariant !== undefined) assert.equal(f.pricing(release, state)?.name ?? null, result.priceVariant);
      if (result.contextVariant) assert.ok(f.contextLimit(release, state) > 0);
    }
  }
  const tie = modelFilters(Object.fromEntries(['1017', '1214'].map(id => ['deepseek-v4-1-flash-' + id, { aa: { score: 42 } }])));
  assert.equal(tie.ordered(tie.read('sort=aa&best=1')).length, 2);
  assert.deepEqual(ids('sort=aa&best=1&companies=deepseek&month=10&year=2026'), ['deepseek-v4-1-flash-1017']);
});

test('country, release window, context and price filters use known values and round-trip in URLs', () => {
  const f = modelFilters();
  const raw = catalog.sections.models.data;
  const companies = Array.from(raw.allCompanies || raw.companies, row => row.id);
  assert.deepEqual(Object.keys(raw.organizationRegions).sort(), companies.sort());
  for (const region of Object.values(raw.organizationRegions)) assert.ok(Object.hasOwn(raw.regions, region));
  const query = 'sort=aa&region=cn&context=1M&recent=30&input=1&output=5&best=1';
  const state = f.read(query);
  assert.deepEqual(f.read(f.serialize(state, 'en')), state);
  assert.ok(f.ordered(state).some(item => item.id === 'deepseek-v4-1-flash-1214'));
  const ids = query => Array.from(f.ordered(f.read(query)), row => row.id);
  assert.ok(ids('sort=aa&openness=planned').includes('kimi-k3-2-flash'));
  assert.ok(!ids('sort=aa&input=1&output=5').includes('kimi-k3-2-flash'), 'Announced rates are not active prices');
  assert.ok(ids('input=3&output=15&currency=CNY').includes('seed-2-2-turbo'));
  assert.ok(!ids('input=3&output=15').includes('seed-2-2-turbo'));
  const wonder = query => Array.from(f.ordered(f.read('sort=aa&q=Muse+Wonder' + query)), row => f.score(row, 'aa').model);
  assert.deepEqual(wonder(''), ['Muse Wonder Full (max)', 'Muse Wonder (Max)']);
  assert.deepEqual(wonder('&input=30'), ['Muse Wonder (Max)'], 'Full does not have a token price');
  assert.deepEqual(wonder('&input=3'), []);
  assert.ok(ids('sort=arena&input=30').includes('muse-wonder'));
  assert.ok(!ids('context=1M&sort=aa').includes('lfm-3'));
  assert.ok(!ids('context=128K&sort=arena').includes('deepseek-v3-2'));
  assert.ok(!ids('recent=7').includes('deepseek-v4-1-flash-1017'));
  assert.equal(f.read('sort=bogus&best=1').best, false);
  const agents = globals.ATLAS_FILTERS.create(catalog.sections.agents.data, catalog.searchIndex('agents'), catalog.get);
  assert.deepEqual(agents.read(query), agents.read(''));
});
