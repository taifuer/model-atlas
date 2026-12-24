const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const context = { window: {} };
for (const file of ['data.js', 'data-prices.js']) vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'src', file), 'utf8'), context);
const { MODEL_ATLAS: models, MODEL_ATLAS_PRICES: prices } = context.window;

// A date is inclusive. For an exact local cutoff, require the UTC offset and
// review the offer before publishing a snapshot that covers its expiry day.
function activeThrough(expiry, day) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(expiry)) {
    assert.equal(new Date(expiry + 'T00:00:00Z').toISOString().slice(0, 10), expiry);
    return expiry >= day;
  }
  assert.match(expiry, /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:Z|[+-]\d\d:\d\d)$/);
  return Date.parse(expiry) > Date.parse(day + 'T23:59:59+08:00');
}

test('documented rates retain currency, units, exact versions, and first-party evidence', () => {
  const ids = new Set(models.releases.map(model => model.id));
  const hosts = new Set(['www.kimi.com', 'docs.subq.ai', 'subq.ai', 'docs.perplexity.ai', 'docs.aws.amazon.com', 'developer.ant-ling.com', 'console.volcengine.com', 'platform.stepfun.ai', 'longcat.ai', 'thinkingmachines.ai', 'tinker-docs.thinkingmachines.ai', 'cloud.tencent.com', 'platform.kimi.ai', 'docs.inceptionlabs.ai', 'www.inceptionlabs.ai', 'www.minimax.io', 'www.liquid.ai', 'dev.meta.ai', 'docs.mistral.ai', 'www.anthropic.com', 'blog.google', 'aistudio.google.com', 'developers.openai.com', 'platform.claude.com', 'ai.google.dev', 'api-docs.deepseek.com', 'docs.x.ai', 'docs.z.ai', 'www.qwencloud.com', 'docs.qwencloud.com', 'platform.minimax.io', 'mimo.mi.com']);
  assert.equal(prices.unitTokens, 1000000);
  assert.equal(prices.inputType, 'uncached-text');
  assert.equal(prices.outputType, 'text');
  assert.equal(new Date(prices.checkedAt + 'T00:00:00Z').toISOString().slice(0, 10), prices.checkedAt);
  assert.ok(prices.checkedAt <= models.updatedAt);
  for (const [id, entry] of Object.entries(prices.entries)) {
    assert.ok(ids.has(id), `Orphaned price: ${id}`);
    assert.ok(entry.variants.length > 0, id);
    assert.equal(new Set(entry.variants.map(variant => variant.name)).size, entry.variants.length, id);
    if (entry.note) assert.ok(entry.noteEn, id);
    for (const variant of entry.variants) {
      assert.ok(variant.name && ['USD', 'CNY'].includes(variant.currency), id);
      assert.ok(variant.sources.length > 0 && variant.tiers.length > 0, id);
      if (variant.note) assert.ok(variant.noteEn, id);
      if (variant.archived) assert.ok(variant.note && variant.noteEn, id);
      for (const source of variant.sources) {
        const url = new URL(source);
        assert.equal(url.protocol, 'https:');
        assert.ok(hosts.has(url.hostname)
          || (id === 'hunyuan-hy4-1-flash' && source === 'https://hunyuan.tencent.com/model/hy-model/update-log')
          || (id === 'gemini-titanium' && source === 'https://cloud.google.com/vertex-ai/generative-ai/pricing'), source);
      }
      for (const tier of variant.tiers) {
        for (const key of ['input', 'output']) assert.ok(Number.isFinite(tier[key]) && tier[key] >= 0, `${id}: ${key}`);
        assert.ok(tier.label && tier.labelEn, id);
        if (tier.input === 0 || tier.output === 0) {
          assert.equal(id, 'glm-4-7-flash', 'Zero prices require explicit free-API evidence');
          assert.match(entry.note, /免费 API/);
        }
        if (tier.validUntil) {
          assert.ok(activeThrough(tier.validUntil, models.asOf) && variant.note && variant.noteEn, id);
        }
      }
    }
    const first = entry.variants[0];
    for (const variant of entry.variants) for (const tier of variant.tiers) {
      // A "from" chip must be a real pair with neither dimension higher.
      assert.equal(variant.currency, first.currency, id);
      assert.ok(first.tiers[0].input <= tier.input && first.tiers[0].output <= tier.output, id);
    }
  }
});

test('pricing distinguishes context tiers, promotions, retired models, and hosted aliases', () => {
  const variants = id => prices.entries[id].variants;
  const rates = id => Array.from(variants(id), variant => [variant.name, variant.currency, variant.tiers[0].input, variant.tiers[0].output]);
  assert.deepEqual(rates('seed-2-1'), [['Doubao Seed 2.1 Turbo', 'CNY', 3, 15]]);
  assert.deepEqual(rates('seed-2-1-pro-0915'), [
    ['Doubao Seed 2.1 Lite', 'CNY', 0.8, 2.7], ['Doubao Seed 2.1 Pro', 'CNY', 6, 30],
  ]);
  assert.equal(variants('gpt-6-sol-luna')[0].name, 'gpt-6-luna');
  assert.equal(variants('gpt-6-sol-luna')[0].tiers[0].input, 0.1);
  assert.equal(variants('gpt-6-sol-luna')[0].tiers[0].output, 0.5);
  assert.equal(variants('gpt-6-astra')[0].tiers[1].input, 20);
  assert.equal(variants('gpt-6-astra')[0].tiers[1].output, 75);
  assert.equal(variants('o3-o4-mini').find(variant => variant.name === 'o3-2025-04-16').tiers[0].input, 2, 'Do not use Flex rate');
  assert.equal(variants('gemini-3-8-flash')[0].tiers[0].validUntil, '2026-12-31');
  assert.equal(variants('gemini-3-1')[0].tiers[1].output, 18);
  assert.equal(variants('gpt-4-5')[0].archived, true);
  assert.equal(variants('deepseek-v4-1-flash-1017')[0].tiers[0].input, 0.15, 'Do not use cache-hit rate');
  assert.equal(variants('deepseek-v4-1-flash-1017')[0].tiers[1].input, 0.3);
  assert.equal(prices.entries['deepseek-v4'], undefined, 'A current alias must not backfill preview pricing');
  assert.equal(prices.entries['qwen-3-8-max'], undefined, 'Current Max rates follow the 0902 update');
  assert.equal(variants('minimax-m3')[0].tiers[0].input, 0.3, 'Use effective Standard price, not crossed-out or Priority rate');
  assert.equal(variants('mimo-v2-6')[0].currency, 'USD');
  assert.equal(variants('mimo-v2-6')[0].tiers[0].input, 0.14, 'Do not mix domestic CNY or Batch prices');
});


test('new availability and API replacements preserve variant and historical price scope', () => {
  const wonder = prices.entries['muse-wonder'];
  assert.equal(wonder.variants.length, 1, 'Wonder Full has no public per-token API price');
  assert.equal(wonder.variants[0].name, 'muse-wonder-1.0');
  assert.equal(wonder.cardScope, 'variant');
  assert.equal(wonder.variants[0].tiers[0].input, 4);
  assert.equal(wonder.variants[0].tiers[0].output, 20);
  const argon = prices.entries['gemini-4-argon'].variants[0];
  for (const variant of [argon, prices.entries['gemini-4-carbon'].variants[0]]) {
    assert.deepEqual(Array.from(variant.tiers, tier => [tier.input, tier.output]), [[4, 20]]);
    assert.equal(variant.tiers[0].validUntil, undefined);
    assert.equal(variant.promotional, undefined);
    assert.match(variant.noteEn, /December 1/);
  }
  assert.match(argon.noteEn, /December 15/);
  for (const id of ['gemini-3-5-flash', 'gemini-3-7-flash', 'mimo-v2-5']) {
    for (const variant of prices.entries[id].variants) {
      assert.equal(variant.archived, true, id);
      assert.match(variant.noteEn, /routes?(?: requests)? to/, id);
      assert.ok(variant.sources.some(url => /changelog|deprecate/.test(url)), id);
    }
  }
  assert.equal(prices.entries['gemini-3-5-flash'].variants[0].tiers[0].input, 1.5, 'Retain historical price, not replacement-model price');
  assert.match(prices.entries['mimo-v2-5'].variants[0].noteEn, /October 14.*18:00.*October 21.*10:00/);
});

test('media rates preserve their billing units and source in both languages', () => {
  const modelIds = new Set(models.releases.map(release => release.id));
  for (const [id, entry] of Object.entries(prices.usageRates)) {
    assert.ok(modelIds.has(id) && !prices.entries[id], id);
    assert.ok(entry.unit && entry.unitEn && entry.name && entry.note && entry.noteEn, id);
    assert.ok(entry.rates.length && entry.sources.length, id);
    assert.ok(entry.checkedAt <= models.updatedAt, id);
    for (const rate of entry.rates) {
      assert.ok(Number.isFinite(rate.amount) && rate.amount > 0 && rate.label && rate.labelEn, id);
    }
  }
  const audio = prices.usageRates['seed-audio-1-5'];
  assert.equal(audio.unitEn, 'output min');
  assert.deepEqual(Array.from(audio.rates, rate => rate.amount), [1, 6, 4, 0.35]);
  assert.equal(prices.usageRates['mai-transcribe-2-5'].unitEn, 'audio hour');
  assert.equal(prices.usageRates['flux-3-1-image'].unitEn, 'image (1 MP)');
  const happywan = prices.usageRates.happywan;
  assert.equal(happywan.unitEn, 'video second');
  assert.equal(happywan.rates.find(rate => rate.labelEn === 'Prime 1080p input').amount, 0.168);
  assert.equal(happywan.rates.find(rate => rate.labelEn === 'Prime 1080p output').amount, 0.28);
});

test('Hy4 flash has reverted to standard billing independently of Hy4', () => {
  assert.ok(activeThrough('2026-11-30T12:00:00+08:00', '2026-11-29'));
  assert.ok(!activeThrough('2026-11-30T12:00:00+08:00', '2026-11-30'));
  const flash = prices.entries['hunyuan-hy4-flash'].variants[0];
  assert.deepEqual([flash.currency, flash.tiers[0].input, flash.tiers[0].output], ['CNY', 0.5, 2]);
  assert.ok(!flash.promotional);
  assert.equal(prices.entries['hunyuan-hy4'].variants[0].tiers[0].validUntil, '2026-12-31');
});
