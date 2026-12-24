const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { create, scoreResults } = require('../src/filters.js');
const context = { window: {} };
for (const name of ['data', 'data-en', 'data-agents', 'data-technology', 'data-hardware', 'data-access', 'data-model-types',
  'data-specs', 'data-prices', 'data-scores', 'data-history', 'filters', 'catalog']) {
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../src', name + '.js'), 'utf8'), context);
}
const { MODEL_ATLAS_SCORES: data, ATLAS_CATALOG: catalog, MODEL_ATLAS_SPECS, MODEL_ATLAS_PRICES } = context.window;
function rankings(page) {
  const filters = create(catalog.sections[page].data, catalog.searchIndex(page), catalog.get, {
    scores: data.entries, agentEntries: data.agentEntries, specs: MODEL_ATLAS_SPECS.entries, prices: MODEL_ATLAS_PRICES.entries,
  });
  const results = query => {
    const state = filters.read('sort=' + query);
    return Array.from(filters.ordered(state), row => ({ id: row.id, ...filters.score(row, state.sort) }));
  };
  return { ...filters, results };
}
const models = rankings('models'), agents = rankings('agents');

test('new model and coding results retain the measured configuration and billing unit', () => {
  assert.deepEqual(agents.results('coding&region=fr').map(r => r.id), Array(6).fill('mistral-vibe'));
  const muse = agents.results('coding&q=Muse+Code');
  assert.equal(muse.length, 7);
  assert.ok(muse.every(row => row.id === 'muse-code'));
  assert.deepEqual(agents.results('coding&q=Gemini+Helium').slice(0, 2).map(r => [r.cost, r.seconds]), [[1.72, 942], [1.27, 829]]);
  assert.equal(models.results('agent&q=Muse+Spark+1.2')[0].score, 984);
  assert.equal(models.results('arena&q=Muse+Spark+1.2')[0].score, 1494);
  const { usageRates } = MODEL_ATLAS_PRICES;
  assert.deepEqual(Array.from(usageRates['gpt-live-1-2'].rates, r => r.amount), [0.05, 0.07]);
  assert.equal(usageRates['muse-image-2'].rates[0].amount, 0.01);
  assert.deepEqual(Array.from(usageRates['muse-video-2'].rates, r => r.amount), [0.08, 0.08]);
  assert.equal(catalog.get('models:muse-video-2').release.date, '2026-12-15');
  assert.equal(catalog.get('models:gpt-live-1-1').parentKey, 'models:gpt-live-1-2');
  assert.deepEqual(Array.from(MODEL_ATLAS_SPECS.entries['gpt-live-1-2'].variants, v => v.input.includes('video')), [true, false]);
});

test('each ranked configuration belongs to one dated entry on the correct timeline', () => {
  for (const [key, count] of Object.entries({ agent: 74, coding: 91, t2v: 21, i2v: 21 })) {
    const f = key === 'coding' ? agents : models;
    const rows = f.results(key);
    assert.equal(rows.length, count);
    assert.equal(new Set(rows.map(row => row.model)).size, count);
    const primary = key === 'coding' ? Object.values(data.agentEntries) : Object.values(data.entries).map(entry => entry[key]);
    assert.equal(primary.flatMap(scoreResults).length, count, 'no orphan scores');
    assert.deepEqual(rows.map(row => row.score), rows.map(row => row.score).sort((a, b) => b - a));
    const state = f.read('sort=' + key + '&region=cn&best=1');
    assert.deepEqual(f.read(f.serialize(state, 'en')), state);
    assert.equal(Object.values(f.companyCounts(state)).reduce((a, b) => a + b), f.select(state).length);
    for (const row of rows) {
      const metric = data.benchmarks[key];
      assert.ok(row.source.startsWith(metric.source));
      assert.ok(Number.isFinite(row.score));
      if (key === 'coding') {
        assert.ok(row.toolVersion && row.seconds > 0);
        if (row.model === 'Muse Code · Muse Glimmer 1.5 (Xhigh)') assert.equal(row.cost, 2.25);
        else assert.ok(row.cost > 0);
        assert.ok(catalog.sections.agents.data.codingRegions[catalog.get('agents:' + row.id).release.company]);
      } else {
        assert.ok(Number.isInteger(row.sourceRank) && row.sourceRank > 0 && row.confidenceInterval >= 0);
        if (key === 'agent') {
          assert.ok(row.sessions > 0);
          if (row.contextVariant) assert.ok(MODEL_ATLAS_SPECS.entries[row.id].variants.some(v => v.name === row.contextVariant));
          if (row.priceVariant) assert.ok(MODEL_ATLAS_PRICES.entries[row.id].variants.some(v => v.name === row.priceVariant));
        } else {
          assert.ok(metric.audio && row.samples > 0 && row.perMinute > 0);
          assert.ok(catalog.get('models:' + row.id).release.tasks.includes('video-generation'));
        }
      }
    }
  }
});

test('capability index uses its own points, sessions and dated configurations', () => {
  const results = models.results('agent&companies=deepseek');
  assert.deepEqual(results.map(r => [r.id, r.score, r.sessions]), [
    ['deepseek-v4-1-flash-1214', 1154, 16508], ['deepseek-v4-1-flash-1017', 1103, 160731],
  ]);
  assert.equal(models.results('agent&q=deepseek+1214')[0].sourceRank, 30);
  assert.equal(models.results('agent&q=GPT+6.3').length, 2);
  assert.equal(models.results('agent&q=GPT+6.3+medium')[0].score, 1311);
  assert.equal(models.results('agent&q=GPT+5.6+Terra&input=30').length, 0);
  assert.equal(models.results('agent&q=MiMo+Flash&context=128K').length, 0);
  assert.equal(models.read('sort=coding').sort, 'desc');
  assert.equal(agents.read('sort=agent').sort, 'desc');
});

test('video boards stay separate and cannot inherit token budgets or neighboring checkpoints', () => {
  const state = models.read('sort=i2v&task=language&category=text&context=1M&input=3&output=5&currency=CNY');
  assert.equal(models.hasFilters(state), false);
  assert.equal(models.ordered(state)[0].id, 'kling-4-5-preview');
  assert.equal(models.results('t2v')[0].id, 'kling-4-5-preview');
  assert.deepEqual(models.results('t2v&q=Seedance+2.5').map(r => r.score), [1152, 1117]);
  assert.deepEqual(models.results('i2v&q=Seedance+2.5').map(r => r.score), [1158, 1127]);
  assert.deepEqual(models.results('i2v&q=Seedance+2.6').map(r => r.score), [1217]);
  assert.deepEqual(models.results('t2v&q=Seedance+2.6').map(r => r.score), [1238]);
  for (const board of ['t2v', 'i2v']) {
    assert.equal(models.results(board + '&q=Seedance+2.6+Flash').length, 0);
    assert.equal(models.results(board + '&q=豆包视频生成+2.6')[0].id, 'seedance-2-6');
    assert.equal(models.results(board + '&q=可灵+4.5')[0].id, 'kling-4-5-preview');
  }
});

test('coding rankings identify each tool, model and effort and retain top-score ties', () => {
  assert.deepEqual(agents.results('coding&q=DeepSeek+1214').map(r => [r.score, r.cost]), [[49, 0.43], [47, 0.36]]);
  assert.equal(agents.results('coding&q=DeepSeek+1214&best=1').length, 1);
  assert.ok(agents.results('coding&q=Claude+Code').every(r => r.id === 'claude-code'));
  assert.ok(agents.results('coding&companies=anthropic&best=1').length > 1);
  assert.equal(agents.results('coding&q=ZCode&region=cn').length, 2);
  assert.equal(agents.results('coding&q=ZCode&region=us').length, 0);
  assert.equal(agents.results('coding&q=Fusion')[0].id, 'copilot-cli');
  assert.equal(agents.read('sort=desc&region=us').region, 'all');
});
