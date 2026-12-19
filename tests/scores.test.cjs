const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..', 'src');
const context = { window: {} };
for (const name of ['data.js', 'data-scores.js']) vm.runInNewContext(fs.readFileSync(path.join(root, name), 'utf8'), context);
const { MODEL_ATLAS: models, MODEL_ATLAS_SCORES: scores } = context.window;

test('published scores exactly match dated public source snapshots and known releases', () => {
  assert.equal(scores.benchmarks.aa.version, models.companyRanking.version);
  assert.equal(scores.benchmarks.arena.category, 'text-overall');
  assert.equal(scores.benchmarks.arena.adjustments, 'style-control');
  const ids = new Set(models.releases.map(r => r.id));
  for (const key of ['aa', 'arena']) {
    const snapshot = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'scores', scores.benchmarks[key].checkedAt || scores.checkedAt, `${key}-scores.json`)));
    assert.deepEqual(JSON.parse(JSON.stringify(scores.benchmarks[key])), snapshot.metric);
    const published = Object.entries(scores.entries).flatMap(([releaseId, entry]) => {
      const primary = entry[key];
      if (!primary) return [];
      return [primary, ...(primary.additionalResults || [])].map(({ note, noteEn, additionalResults, ...record }) => {
        if (note) assert.ok(noteEn, 'Editorial score notes need both languages');
        return { releaseId, ...record };
      });
    });
    assert.deepEqual(JSON.parse(JSON.stringify(published)), snapshot.records);
    for (const { releaseId, ...record } of snapshot.records) {
      assert.ok(ids.has(releaseId), releaseId);
      assert.ok(record.model && Number.isFinite(record.score));
      assert.equal(new URL(record.source).protocol, 'https:');
      if (key === 'arena') assert.ok(record.confidenceInterval > 0 && record.votes > 0);
    }
  }
  assert.equal(scores.entries['gemini-4-carbon'].arena.preliminary, undefined, 'The December 18 text dataset does not publish a preliminary label');
  assert.equal(scores.benchmarks.aa.version, '5.1');
  assert.equal(scores.entries['claude-haiku-5-5'].aa.score, 34);
  assert.equal(scores.entries['step-5'].aa.score, 36);
  assert.equal(scores.entries['step-5-preview'].aa.score, 29);
  assert.deepEqual(Array.from(models.companyRanking.entries.slice(4, 10), row => row.company), ['moonshot', 'minimax', 'qwen', 'deepseek', 'zhipu', 'mistral']);
  assert.deepEqual([scores.entries['qwen-4-35b-a3b'].aa.score, scores.entries['glm-5-4'].aa.score, scores.entries['hunyuan-hy4-flash'].aa.score], [24, 37, 22]);
  assert.equal(scores.entries['qwen-4-max'].aa.score, 39);
  assert.equal(scores.entries['minimax-m4'].aa.model, 'MiniMax-M4 (Max)');
  assert.equal(scores.entries['minimax-m4'].aa.score, 43);
  assert.equal(scores.entries['qwen-4-max-preview'], undefined, 'Formal-release scores must not be assigned to the preview');
  const archivedAA = Object.values(scores.entries).map(entry => entry.aa).filter(score => score?.archived);
  assert.equal(archivedAA.length, 18);
  const previous = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures/scores/2026-12-16/aa-scores.json')));
  for (const result of archivedAA) {
    const saved = previous.records.find(row => row.model === result.model);
    assert.equal(result.version, previous.metric.version);
    for (const field of ['score', 'checkedAt', 'source']) assert.equal(result[field], saved[field]);
  }
  assert.equal(scores.entries['gemini-helium'].arena.score, 1496);
  assert.equal(scores.entries['gemini-helium'].aa.score, 55);
  assert.equal(scores.entries['muse-ember'].arena.model, 'Muse Ember 1.0 (Max)');
  assert.equal(scores.entries['muse-glimmer'].arena.score, 1425);
  assert.equal(scores.entries['muse-glimmer-1-5'].arena, undefined);
  assert.equal(scores.entries['muse-glimmer-1-5'].aa.score, 31);
  assert.equal(scores.entries['muse-realtime-voice'], undefined);
  assert.equal(scores.entries['inkling-interaction'], undefined);
  assert.equal(scores.benchmarks.aa.checkedAt, '2026-12-19');
  assert.equal(scores.checkedAt, '2026-12-19');
  assert.equal(models.companyRanking.checkedAt, scores.benchmarks.aa.checkedAt);
  assert.equal(scores.entries['gemini-4-neon'].aa.model, 'Gemini 4 Neon (xhigh)');
  assert.equal(scores.entries['gemini-4-neon'].aa.score, 59);
  assert.equal(scores.entries['gemini-4-neon'].arena.model, 'Gemini 4 Neon (xHigh)');
  assert.equal(scores.entries['gemini-4-neon'].arena.score, 1514);
  assert.equal(scores.entries['gpt-6-2-astra'].aa.score, 62);
  assert.equal(scores.entries['gpt-6-2-sol'].aa.score, 54);
  assert.equal(scores.entries['glm-5-3-flash'].aa.model, 'GLM-5.3-Flash (Max)');
  assert.equal(scores.entries['glm-5-3-flash'].aa.score, 26);
  assert.equal(scores.entries['glm-5-3-flash'].arena.model, 'GLM-5.3-Flash', 'Arena does not specify reasoning effort for this result');
  assert.equal(scores.entries['inkling-2-mini'].aa.score, 19);
  const mini = scores.entries['inkling-2-mini'].arena;
  assert.deepEqual([mini.model, mini.score, mini.confidenceInterval, mini.votes], ['Inkling 2 Mini', 1369, 8, 10023]);
  assert.equal(scores.entries['ling-3-2-air'].aa.score, 23);
  assert.equal(scores.entries['ling-3-2-air'].arena, undefined);
  assert.equal(scores.entries['gpt-6-2-astra'].arena.model, 'GPT-6.2 Astra (Max)');
  assert.equal(scores.entries['gpt-6-2-sol'].arena.model, 'GPT-6.2 Sol (Max)');
  assert.equal(scores.entries['claude-fable-5-2'].arena.model, 'Claude Fable 5.2 (Max)');
  assert.equal(scores.entries['lfm-3'].aa.model, 'LFM3-1.7B');
  assert.equal(scores.cardScopes['lfm-3'], 'variant');
  assert.equal(scores.benchmarks.arena.checkedAt, '2026-12-19');
  assert.equal(scores.benchmarks.arena.publishedAt, '2026-12-18', 'Dataset retrieval date is not the leaderboard publication date');
  assert.equal(scores.entries['muse-wonder'].aa.model, 'Muse Wonder Full (max)');
  assert.equal(scores.cardScopes['muse-wonder'], 'variant');
  assert.equal(scores.entries['muse-wonder'].arena.model, 'Muse Wonder (Max)', 'Keep the Arena variant distinct from Wonder Full on AA');
  assert.equal(scores.entries['gpt-6-1-sol'].arena.model, 'GPT-6.1 Sol (Max)', 'Use the exact newly evaluated configuration');
  assert.equal(scores.entries['claude-sonnet-5-5'].arena.model, 'Claude Sonnet 5.5 (xHigh)');
  assert.equal(scores.entries['gpt-6-sol-luna-chatgpt-october'], undefined, 'Do not transfer September API scores to the ChatGPT October versions');
  assert.equal(scores.entries['qwen-3-8-max-0902'].arena, undefined, 'An undated Max alias must not be assigned to the 0902 snapshot');
  for (const id of ['gpt-6-sol-luna', 'kimi-k3', 'hunyuan-hy3', 'mistral-medium-3-5']) assert.equal(scores.entries[id]?.aa, undefined, 'Do not carry v4 scores into the v5 snapshot');
  assert.equal(scores.entries['gpt-6-sol-luna'].arena.model, 'GPT-6 Sol (Max)');
  assert.equal(scores.entries['deepseek-v4-1-flash-1017'].aa.model, 'DeepSeek V4.1 Flash 1017 (max)');
  assert.equal(scores.entries['deepseek-v4-1-flash-1017'].aa.score, 31);
  assert.equal(models.companyRanking.entries.find(entry => entry.company === 'deepseek').model, scores.entries['deepseek-v4-1-flash-1214'].aa.model);
  assert.equal(scores.entries['deepseek-v4-1-flash-1214'].aa.score, 38);
  assert.equal(scores.entries['deepseek-v4-1-flash-1214'].arena, undefined);
  assert.equal(scores.agentEntries['deepseek-harness'].score, 49);
  assert.match(scores.agentEntries['deepseek-harness'].model, /1214/);
  assert.equal(scores.entries['gpt-6-3-astra'].arena.score, 1550);
  assert.equal(scores.entries['deepseek-v4-1-flash'].aa, undefined);
  assert.equal(scores.entries['deepseek-v4-1-flash'].arena.model, 'DeepSeek-V4.1-Flash-20260910 (Max)');
  assert.equal(scores.entries['deepseek-v4-1-flash-1017'].arena, undefined);
  const archived = scores.entries['deepseek-v4-1-flash'].arena;
  assert.equal(archived.archived, true);
  assert.equal(archived.publishedAt, '2026-11-22');
  assert.equal(archived.score, 1474);
  assert.equal(scores.cardScopes['deepseek-v4-1-flash'], 'snapshot');
  assert.equal(scores.entries['nemotron-3-5-vl-bolt'].aa.model, 'Nemotron 3.5 Super VL', 'The family score must identify Super VL, not imply a Bolt result');
  assert.equal(scores.cardScopes['nemotron-3-5-vl-bolt'], 'variant');
});

test('new releases retain availability and independently dated specifications', () => {
  for (const f of ['data-agents.js','data-access.js','data-specs.js','data-prices.js']) vm.runInNewContext(fs.readFileSync(path.join(root,f),'utf8'),context);
  const gemini = context.window.MODEL_ATLAS.releases.find(r => r.id === 'gemini-4-argon');
  assert.equal(gemini.kind, 'announcement');
  assert.equal(gemini.openness.status, 'closed');
  const prices = context.window.MODEL_ATLAS_PRICES;
  assert.equal(gemini.date, '2026-09-30', 'General availability must not rewrite the first announcement');
  assert.equal(prices.entries['gemini-4-argon'].variants[0].announced, undefined);
  assert.equal(prices.entries['gemini-4-argon'].variants[0].tiers[0].validUntil, undefined);
  assert.equal(prices.entries['gpt-6-1-sol'].variants[0].tiers[1].output, 15);
  for (const entry of Object.values(prices.entries)) {
    const reviewed = entry.checkedAt || prices.checkedAt;
    assert.equal(new Date(reviewed + 'T00:00:00Z').toISOString().slice(0, 10), reviewed);
    assert.ok(reviewed <= models.updatedAt, 'A price review cannot postdate the site update');
  }
  assert.equal(context.window.MODEL_ATLAS.updatedAt, models.updatedAt, 'Access metadata must not overwrite the newer site update date');
  const october = 'gpt-6-sol-luna-chatgpt-october';
  assert.equal(context.window.MODEL_ATLAS_SPECS.entries[october], undefined, 'ChatGPT versions must not inherit an API context limit');
  assert.equal(prices.entries[october], undefined, 'ChatGPT access must not inherit API token pricing');
  const preview = models.releases.find(r => r.id === 'mistral-large-4-preview');
  assert.equal(preview.kind, 'preview');
  assert.equal(context.window.MODEL_ATLAS.releases.find(r => r.id === preview.id).openness.status, 'open', 'Verify actual published weights before updating access');
  assert.equal(prices.entries[preview.id].variants[0].promotional, undefined, 'A completed launch discount must not remain marked as active');
  assert.equal(prices.entries[preview.id].variants[0].tiers[0].input, 0.7);
  assert.equal(prices.entries[preview.id].variants[0].tiers[0].output, 2.1);
  assert.ok(prices.entries[preview.id].variants[0].tiers.every(tier => !tier.validUntil), 'The current standard price has no promotional deadline');
  assert.equal(context.window.MODEL_ATLAS_SPECS.entries[preview.id].variants[0].parameters, undefined, 'API limits and released weight specifications retain separate named variants');
});


test('later weight releases and serving variants preserve their own licenses and scores', () => {
  const releases = context.window.MODEL_ATLAS.releases;
  const access = id => releases.find(entry => entry.id === id).openness;
  const specifications = context.window.MODEL_ATLAS_SPECS.entries;
  assert.equal(access('minimax-m3-1-flash').status, 'open');
  assert.ok(access('minimax-m3-1-flash').licenses.some(license => license.name === 'MiniMax Community License'));
  assert.equal(access('ling-3-1-flash').status, 'open');
  assert.equal(access('ling-3-1-flash-1019').status, 'open');
  assert.equal(releases.find(entry => entry.id === 'ling-3-1-flash-1019').date, '2026-10-27');
  assert.equal(scores.entries['ling-3-1-flash']?.aa, undefined);
  assert.equal(scores.entries['ling-3-1-flash-1019'].aa.model, 'Ling 3.1 Flash 1019');
  assert.equal(scores.cardScopes['ling-3-1-flash-1019'], 'snapshot');
  assert.equal(specifications['ling-3-1-flash-1019'].variants[0].name, 'Ling-3.1-flash-1019 (weights)');
  assert.doesNotMatch(scores.entries['ling-3-1-flash-1019'].aa.noteEn, /41|44/, 'Earlier index versions are not current scores');
  assert.equal(scores.entries['ling-3-1-flash-1019'].aa.score, 30, 'The historical score belongs to the 1019 checkpoint');
  assert.equal(releases.find(entry => entry.id === 'ling-3-1-flash').date, '2026-09-30', 'A later weight release does not rewrite the original event');
  assert.equal(scores.entries['gpt-6-1-terra'].arena.model, 'GPT-6.1 Terra (Max)', 'Only the exact Terra configuration supplies its Arena score');
  assert.deepEqual(Array.from(specifications['gpt-6-1-terra'].variants[0].output), ['text']);
  assert.equal(context.window.MODEL_ATLAS_PRICES.entries['ideogram-vector-1'], undefined, 'Per-file SVG pricing is not per-token language pricing');
  assert.equal(models.companyRanking.entries.find(entry => entry.company === 'inclusionai').model, 'Ling 3.2 Flash');
  assert.equal(access('kimi-k3-1-pro').status, 'open', 'Public official weights update access without moving the launch date');
  assert.ok(access('kimi-k3-1-pro').licenses.some(license => license.name === 'Kimi K3.1-Pro License'));
  assert.equal(releases.find(entry => entry.id === 'kimi-k3-1-pro').date, '2026-10-23');
  assert.equal(scores.entries['kimi-k3-1-pro'].arena.model, 'Kimi K3.1 Pro (Max)', 'Use the independently evaluated K3.1 configuration, not a K3 result');
  assert.doesNotMatch(access('nemotron-3-5-vl-bolt').noteEn, /unreleased/, 'Later weights must not retain an obsolete availability warning');
  const e4b = specifications['nemotron-3-5-vl-bolt'].variants.find(variant => variant.name.includes('E4B'));
  assert.deepEqual(Array.from(e4b.input), ['text']);
  assert.equal(e4b.parameters, '8B');
  assert.equal(e4b.activeParameters, undefined, 'Effective parameters are not an MoE active count');
  assert.equal(e4b.contextTokens, '64K', 'Do not add separate input/output limits into an invented context window');
  assert.deepEqual(Array.from(specifications['canva-craft'].variants[0].input), ['text'], 'Planned reference-image input is not yet available');
  assert.deepEqual(Array.from(specifications['flux-3-max'].variants[0].video.upscaledResolutions), ['1080p']);
  assert.equal(specifications['flux-3-max'].variants[0].video.audio, undefined, 'Optional API audio does not establish native model audio');
});
