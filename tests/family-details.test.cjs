const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

async function loadDetails(language) {
  const { loadCatalog } = await import('../scripts/prerender.mjs');
  const window = await loadCatalog();
  const L = (zh, en) => language === 'en' ? en : zh;
  window.ATLAS_UI = {
    language, L, escape,
    formattedDate: date => date.replaceAll('-', '.'),
    companyName: company => L(company.name, company.nameEn || company.name),
    releaseText: release => window.ATLAS_CATALOG.text({ release }, language),
  };
  const context = vm.createContext({ window, URL });
  for (const file of ['data-specs.js', 'data-prices.js', 'data-scores.js', 'filters.js', 'details.js']) {
    vm.runInContext(readFileSync(path.join(__dirname, '..', 'src', file), 'utf8'), context, { filename: file });
  }
  return window;
}

test('grouping represents every original release exactly once and keeps its date', async () => {
  const original = {};
  const context = vm.createContext({ window: original, URL });
  for (const file of ['data.js', 'data-agents.js', 'data-hardware.js', 'data-technology.js']) {
    vm.runInContext(readFileSync(path.join(__dirname, '..', 'src', file), 'utf8'), context, { filename: file });
  }
  const { loadCatalog } = await import('../scripts/prerender.mjs');
  const { ATLAS_CATALOG: catalog } = await loadCatalog();
  const sections = { models: 'MODEL_ATLAS', agents: 'AGENT_ATLAS', hardware: 'HARDWARE_ATLAS', technology: 'TECHNOLOGY_ATLAS' };
  for (const [section, name] of Object.entries(sections)) {
    const originals = new Map(original[name].releases.map(record => [record.id, record.date]));
    const published = catalog.entries.filter(entry => entry.section === section)
      .flatMap(({ release }) => [release, ...(release.history || [])]);
    assert.equal(published.length, originals.size, section);
    for (const record of published) {
      assert.equal(record.date, originals.get(record.id), record.id);
      originals.delete(record.id);
    }
    assert.equal(originals.size, 0, section);
  }
});

test('derived releases retain their publisher, access terms and searchable identity', async () => {
  const window = await loadDetails('en');
  window.ATLAS_FILTERS = require('../src/filters.js');
  const catalog = window.ATLAS_CATALOG;
  const cases = [
    ['models:seed-audio-1-0', 'models:seed-audio-1-5', 'bytedance', 'closed'],
    ['models:pika-h3-flex', 'models:minimax-h3', 'pika', 'open'],
    ['models:sora-turbo', 'models:sora', 'openai', 'closed'],
    ['models:hunyuan3d-2', 'models:hunyuan3d', 'tencent', 'open'],
    ['models:hy3d-3-6', 'models:hunyuan3d', 'tencent', 'closed'],
    ['agents:manus-1-5', 'agents:manus', 'manus', 'closed'],
    ['agents:manus-2', 'agents:manus', 'manus', 'closed'],
  ];
  for (const [key, parent, publisher, status] of cases) {
    const entry = catalog.get(key);
    assert.equal(entry.parentKey, key);
    assert.ok(catalog.events.includes(entry));
    assert.ok(entry.release.relatedIds?.includes(catalog.get(parent).release.id) ||
      catalog.relations[key]?.some(([target]) => target === parent));
    assert.equal(entry.company.id, publisher);
    assert.equal(entry.release.openness.status, status);
    assert.equal(catalog.search(entry.release.name)[0].key, key);
    assert.ok(catalog.timelineUrl(entry, 'en').endsWith('#release-' + entry.release.id));
  }
  for (const id of ['seed-audio-1-0', 'seed-audio-1-5', 'whisper', 'hunyuan3d', 'hunyuan3d-2', 'hy3d-3-6']) {
    assert.equal(window.MODEL_ATLAS_PRICES.entries[id], undefined, 'Audio minutes and 3D jobs do not use token rates');
    assert.equal(window.MODEL_ATLAS_SCORES.entries[id], undefined, 'Text benchmark scores do not apply');
  }
});

test('dated releases link to their peers without hiding them or duplicating them in history', async () => {
  const { ATLAS_CATALOG: catalog, ATLAS_DETAILS: details } = await loadDetails('en');
  const combined = [];
  for (const entry of catalog.events) {
    const { section, release, raw } = entry;
    for (const child of release.history || []) combined.push(child.id);
    if (!release.relatedIds) continue;
    const html = details.render(section, raw, release.id, 'en');
    assert.equal(new Set(release.relatedIds).size, release.relatedIds.length);
    for (const id of release.relatedIds) {
      const other = catalog.get(section + ':' + id);
      assert.notEqual(other, entry);
      assert.equal(other.key, other.parentKey);
      assert.ok(other.release.relatedIds.includes(release.id), entry.key);
      assert.ok(html.includes('data-open-entry="' + other.key + '"'), other.key);
    }
  }
  // Any new exception to independent display needs an explicit editorial decision.
  assert.deepEqual(combined.sort(), ['cowork-unified', 'gpt-6-2-sol', 'gpt-6-sol-luna-chatgpt-october', 'gpt-live-1-1']);
});

function expand(window, section, id) {
  const content = { innerHTML: '' };
  const disclosure = {
    open: false,
    dataset: { historyId: id },
    closest: selector => selector === '[data-history-section]' && { dataset: { historySection: section } },
    querySelector: selector => selector === '.history-content' && content,
  };
  window.ATLAS_DETAILS.expandHistory(disclosure);
  assert.equal(disclosure.open, true);
  return content.innerHTML;
}

for (const language of ['zh', 'en']) {
  test(`every ${language} release history preserves individual identities, evidence and scoped facts`, async () => {
    const window = await loadDetails(language);
    const { ATLAS_CATALOG: catalog, ATLAS_UI: ui } = window;
    const parents = catalog.entries.filter(entry => entry.release.history?.length);
    assert.ok(parents.length > 0);
    for (const parent of parents) {
      const { section, raw, release } = parent;
      const html = window.ATLAS_DETAILS.render(section, raw, release.id, language);
      const parts = [html];
      assert.ok(html.includes(`<h2 id="dialog-title">${escape(ui.releaseText(release).name)}</h2>`), parent.key);
      assert.ok(html.includes(`id="history-title" tabindex="-1">${ui.L('相关发布', 'Release history')}`), parent.key);
      assert.equal((html.match(/<details\b/g) || []).length, release.history.length, parent.key);
      for (const child of release.history) {
        const { id } = child;
        const key = `${section}:${id}`;
        const summary = new RegExp(`id="history-${id}"[^>]*>\\s*<summary>([\\s\\S]*?)</summary>`).exec(html)?.[1];
        assert.ok(summary?.includes(escape(ui.releaseText(child).name)), key);
        assert.ok(summary.includes(ui.formattedDate(child.date)), key);
        const body = expand(window, section, id);
        const paperLinks = [...body.matchAll(/<a class="paper-link" href="([^"]+)"/g)];
        assert.deepEqual(paperLinks.map(match => match[1]), child.publication ? [escape(child.publication.url)] : [], key);
        parts.push(body);
        assert.ok(body.includes(escape(ui.companyName(catalog.get(key).company))), key);
        for (const field of ['summary', 'details', 'dateNote']) {
          const value = ui.releaseText(child)[field];
          if (value) assert.ok(body.includes(escape(value)), `${key} ${field}`);
        }
        for (const source of child.sources) assert.ok(body.includes(`href="${escape(source.url)}"`), key);
        assert.ok(body.includes(`data-copy="${id}"`), key);
        const correction = /class="detail-correction"><a href="([^"]+)"/.exec(body)[1];
        const issueBody = new URL(correction.replaceAll('&amp;', '&')).searchParams.get('body');
        assert.ok(issueBody.includes(key) && issueBody.includes(`#release-${id}`), key);

        const model = section === 'models';
        const specs = model ? window.MODEL_ATLAS_SPECS.entries[id] : child.hardware;
        const prices = model && window.MODEL_ATLAS_PRICES.entries[id];
        const usage = model && window.MODEL_ATLAS_PRICES.usageRates[id];
        const scores = model && window.MODEL_ATLAS_SCORES.entries[id];
        for (const [name, data] of Object.entries({ specs, pricing: prices || usage, scores })) {
          assert.equal(body.includes(`id="history-${id}-${name}-title"`), Boolean(data), `${key} ${name}`);
        }
        for (const variant of [...(specs?.variants || []), ...(prices?.variants || [])]) {
          assert.ok(body.includes(escape(variant.name)), key);
          for (const url of variant.sources) assert.ok(body.includes(`href="${escape(url)}"`), key);
        }
        for (const variant of specs?.variants || []) {
          for (const field of ['contextTokens', 'extendedContextTokens', 'outputTokens', 'parameters', 'activeParameters']) {
            const value = variant[field];
            if (value) assert.ok(body.includes(escape(typeof value === 'number' ? value.toLocaleString('en-US') : value)), `${key} ${field}`);
          }
        }
        for (const variant of prices?.variants || []) {
          const symbol = { USD: '$', CNY: '¥' }[variant.currency] || `${variant.currency} `;
          for (const tier of variant.tiers) {
            for (const rate of [tier.input, tier.output]) {
              assert.ok(body.includes(`<dd>${symbol}${rate.toLocaleString('en-US', { maximumFractionDigits: 6 })}</dd>`), key);
            }
          }
        }
        if (usage) {
          assert.ok(body.includes(escape(ui.L(usage.unit, usage.unitEn))), key);
          for (const rate of usage.rates) assert.ok(body.includes(escape(ui.L(rate.label, rate.labelEn))), key);
          for (const url of usage.sources) assert.ok(body.includes(escape(url)), key);
        }
        for (const fact of child.hardware?.facts || []) {
          assert.ok(body.includes(`<dt>${escape(ui.L(fact.label, fact.labelEn))}</dt><dd>${escape(ui.L(fact.value, fact.valueEn || fact.value))}</dd>`), key);
        }
        for (const score of Object.values(scores || {})) {
          assert.ok(body.includes(`<p class="benchmark-model">${escape(score.model)}</p></div><strong>${score.score}`), key);
          assert.ok(body.includes(`href="${escape(score.source)}"`), key);
        }
        for (const license of child.openness?.licenses || []) {
          assert.ok(body.includes(escape(license.name)) && body.includes(`href="${escape(license.source)}"`), key);
        }
      }
      const expanded = parts.join('');
      const ids = Array.from(expanded.matchAll(/\sid="([^"]+)"/g), match => match[1]);
      assert.equal(new Set(ids).size, ids.length, `${parent.key} unique IDs`);
      for (const [, target] of expanded.matchAll(/\saria-labelledby="([^"]+)"/g)) {
        assert.ok(ids.includes(target), `${parent.key} heading ${target}`);
      }
    }
  });
}
