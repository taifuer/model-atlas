const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const context = { window: {} };
for (const name of ['data.js', 'data-specs.js']) vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'src', name), 'utf8'), context);
const { MODEL_ATLAS: models, MODEL_ATLAS_SPECS: specs } = context.window;
const tokenFields = ['contextTokens', 'extendedContextTokens', 'inputTokens', 'outputTokens', 'trainingTokens'];
const allowedFields = new Set(['name', 'basis', 'sources', ...tokenFields, 'parameters', 'activeParameters', 'input', 'output', 'video', 'audio', 'note', 'noteEn']);
const types = new Set(['text', 'image', 'audio', 'video', '3d', 'pdf', 'document']);

test('specifications identify existing entries, exact variants, and first-party evidence', () => {
  const hosts = new Set(['www.kimi.com', 'docs.subq.ai', 'subq.ai', 'thinkingmachines.ai', 'tinker-docs.thinkingmachines.ai', 'microsoft.ai', 'ideogram.ai', 'developer.ideogram.ai', 'dev.runway.com', 'platform.kimi.ai', 'www.canva.com', 'fal.ai', 'research.nvidia.com', 'docs.inceptionlabs.ai', 'platform.minimax.io', 'stability.ai', 'docs.midjourney.com', 'imagen.research.google', 'qwenlm.github.io', 'docs.bfl.ai', 'docs.liquid.ai', 'seed.bytedance.com', 'www.alibabacloud.com', 'openai.com', 'blog.google', 'cloud.google.com', 'docs.cloud.google.com', 'deepmind.google', 'ir.kuaishou.com', 'runway.com', 'help.runwayml.com', 'www.minimax.io', 'dev.meta.ai', 'research.meta.ai', 'developer.ant-ling.com', 'docs.mistral.ai', 'artificialanalysis.ai', 'developers.openai.com', 'cdn.openai.com', 'platform.claude.com', 'ai.google.dev', 'api-docs.deepseek.com', 'huggingface.co', 'docs.x.ai', 'docs.z.ai', 'docs.qwencloud.com', 'www.qwencloud.com', 'arxiv.org', 'github.com', 'aws.amazon.com']);
  const hfOrganizations = new Set(['Pika-Labs', 'inclusionAI', 'CompVis', 'stabilityai', 'black-forest-labs', 'LiquidAI', 'EleutherAI', 'allenai', 'JetBrains', 'deepseek-ai', 'Qwen', 'zai-org', 'MiniMaxAI', 'moonshotai', 'XiaomiMiMo', 'microsoft', 'nvidia', 'stepfun-ai', 'tencent', 'mistralai', 'meta-llama', 'meta-models', 'reflection', 'google']);
  const reviewedSources = new Set([
    'https://github.com/Tencent-Hunyuan/Hy4.1-flash',
    'https://github.com/OpenBMB/MiniCPM-o',
    'https://kling.ai/feature/kling-4-5-preview',
    'https://deploymentsafety.openai.com/gpt-ada/overview',
    'https://deploymentsafety.openai.com/sound/',
    'https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/',
    'https://aistudio.google.com/docs/changelog#12-18-2026',
    'https://deepmind.google/models/model-cards/gemini-live-1/',
    'https://deepmind.google/models/model-cards/gemini-live-duplex-1/',
    'https://docs.perplexity.ai/docs/agent-api/models',
    'https://huggingface.co/perplexity-ai/hydra-1-flash',
    'https://aistudio.google.com/docs/models/gemini-transcribe-1',
    'https://aistudio.google.com/docs/models/gemini-transcribe-live-1',
    'https://www.ithome.com/1/042/676.htm',
    'https://docs.volcengine.com/docs/ark/model-list?lang=zh',
    'https://console.volcengine.com/ark/region%3Acn-beijing/docs/model-release-announcement',
    'https://pixverse.ai/en/blog/pixverse-unveils-v7',
    'https://platform.qianwenai.com/docs/changelog/models',
    'https://huggingface.co/zai-org/GLM-4.7-Flash',
    'https://aistudio.google.com/docs/models/gemini-nano-banana-3',
    'https://aistudio.google.com/docs/models/gemini-2.5-flash-image',
    'https://deploymentsafety.openai.com/gpt-live',
    'https://deploymentsafety.openai.com/gpt-live-1-1/change-log',
    'https://deploymentsafety.openai.com/gpt-live-1-2',
    'https://artificialanalysis.ai/models/muse-ember-1-1',
    'https://dev.meta.ai/resources/blog/build-with-muse-ember-1-1',
    'https://github.com/AlibabaCloud-Official/HappyWan',
    'https://console.volcengine.com/ark/region%3Acn-beijing/docs/seed-audio-1-5',
    'https://docs.volcengine.com/docs/doubao-voice/product-overview-13?lang=zh',
    'https://docs.volcengine.com/docs/doubao-voice/seed-tts-3-0-intro?lang=zh',
    'https://bfl.ai/blog/flux-3-1',
    'https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html',
    'https://huggingface.co/Amazon-FMR/Ergo',
    'https://huggingface.co/google/medgemma-2-E4B-it',
    'https://huggingface.co/google/medgemma-2-26B-A4B-it',
    'https://console.volcengine.com/ark/region%3Acn-beijing/docs/model-list',
    'https://platform.stepfun.ai/docs/en/guides/models/step-5',
    'https://x.com/StepFun_ai/status/2127593712020799889',
    'https://help.aliyun.com/zh/model-studio/qwen-audio-3-1-live',
    'https://github.com/openai/whisper',
    'https://github.com/Tencent-Hunyuan/Hunyuan3D-2',
    'https://cloud.tencent.com/document/product/1823/141364',
    'https://sand.ai/blog/magi-2',
    'https://zcode.z.ai/en/docs/qa',
    'https://zcode.z.ai/en/changelog',
    'https://huggingface.co/thinkingmachines/Inkling-2-Mini',
    'https://huggingface.co/thinkingmachines/Inkling-2-Mini/blob/main/config.json',
    'https://help.aliyun.com/zh/model-studio/token-plan-product-updates',
    'https://aistudio.google.com/docs/models/gemini-4-neon',
    'https://docs.volcengine.com/docs/doubao-voice/seedrealtime?lang=zh',
    'https://github.com/Tencent-Hunyuan/Hy4',
    'https://kling.ai/quickstart/kling-image-4-user-guide',
    'https://longcat.ai/platform/docs/api/model-params',
    'https://huggingface.co/meituan-longcat/LongCat-2.5',

    'https://aistudio.google.com/docs/models/gemini-4-hydrogen',
    'https://help.aliyun.com/zh/model-studio/qwen4-max-preview',
    'https://cloud.tencent.com/document/product/1823/130051',
    'https://www.krea.ai/blog/introducing-krea-3',
    'https://www.krea.ai/blog/krea-3-technical-report',
    'https://console.volcengine.com/ark/region%3Acn-beijing/docs/seedance-2-5',
    'https://console.volcengine.com/ark/region%3Acn-beijing/docs/create-video-generation-task-api',
    'https://aistudio.google.com/docs/genie',
    'https://aistudio.google.com/docs/models/gemini-4-carbon',
    'https://huggingface.co/docs/diffusers/main/en/using-diffusers/sdxl',
    "https://github.com/CompVis/stable-diffusion",
    "https://github.com/openai/dalle-2-preview/blob/main/system-card.md",
    'https://developers.reflection.ai/models',
    'https://kling.ai/blog/kling40-kling-visual-realism-creative-control-introducing-storytelling',
  ]);
  const ids = new Set(models.releases.map(model => model.id));
  assert.equal(new Date(specs.checkedAt + 'T00:00:00Z').toISOString().slice(0, 10), specs.checkedAt);
  assert.ok(specs.checkedAt <= models.updatedAt);
  for (const [id, entry] of Object.entries(specs.entries)) {
    assert.ok(ids.has(id), `Orphaned specification: ${id}`);
    assert.ok(entry.variants.length > 0, id);
    assert.equal(entry.variants.length, new Set(entry.variants.map(variant => variant.name)).size, id);
    if (entry.note) {
      assert.ok(entry.noteEn, id);
      assert.doesNotMatch(entry.noteEn, /[\u3400-\u9fff]/, id);
    }
    for (const variant of entry.variants) {
      assert.ok(variant.name && ['api', 'weights', 'paper', 'benchmark', 'release', 'service'].includes(variant.basis), id);
      assert.doesNotMatch(variant.name, /[\u3400-\u9fff]/, id);
      assert.ok(variant.sources.length > 0, id);
      for (const field of Object.keys(variant)) assert.ok(allowedFields.has(field), `${id}: unknown field ${field}`);
      assert.ok([...tokenFields, 'parameters', 'input', 'output'].some(field => variant[field]), `${id}: empty specification`);
      if (variant.note) {
        assert.ok(variant.noteEn, id);
        assert.doesNotMatch(variant.noteEn, /[\u3400-\u9fff]/, id);
      }
      for (const source of variant.sources) {
        const url = new URL(source);
        assert.equal(url.protocol, 'https:', id);
        assert.ok(hosts.has(url.hostname) || reviewedSources.has(source), source);
        if (url.hostname === 'huggingface.co' && !reviewedSources.has(source)) assert.ok(hfOrganizations.has(url.pathname.split('/')[1]) || (id === 'starcoder' && url.pathname === '/blog/starcoder'), source);
        if (url.hostname === 'github.com' && !reviewedSources.has(source)) assert.ok(/^\/google-research\/bert/.test(url.pathname) || (id === 'chatglm-6b' && url.pathname === '/zai-org/ChatGLM-6B') || (/^wan-2-[12]$/.test(id) && /^\/Wan-Video\/Wan2\.[12]$/.test(url.pathname)) || (/^hunyuan-video(?:-1-5)?$/.test(id) && /^\/Tencent-Hunyuan\/HunyuanVideo(?:-1\.5)?$/.test(url.pathname)), source);
      }
    }
  }
});

test('limits and parameter counts retain valid units and coherent ranges', () => {
  const size = value => Number(value.replace('≈', '').slice(0, -1)) * { M: 1e6, B: 1e9, T: 1e12 }[value.at(-1)];
  for (const [id, entry] of Object.entries(specs.entries)) {
    for (const variant of entry.variants) {
      for (const field of tokenFields) {
        if (variant[field] === undefined) continue;
        const value = variant[field];
        if (typeof value === 'number') assert.ok(Number.isSafeInteger(value) && value > 0, `${id}: ${field}`);
        else assert.match(value, /^[1-9]\d*(?:\.\d+)?[KM]$/, `${id}: ${field}`);
      }
      if (variant.extendedContextTokens) {
        assert.ok(typeof variant.contextTokens === 'number' && variant.extendedContextTokens > variant.contextTokens, id);
        assert.ok(entry.note && entry.noteEn, `${id}: extension requires scope notes`);
      }
      for (const field of ['parameters', 'activeParameters']) if (variant[field]) assert.match(variant[field], /^≈?[1-9]\d*(?:\.\d+)?[MBT]$/, id);
      if (variant.activeParameters) assert.ok(variant.parameters && size(variant.activeParameters) <= size(variant.parameters), id);
      for (const field of ['input', 'output']) if (variant[field]) {
        assert.ok(variant[field].length > 0 && new Set(variant[field]).size === variant[field].length, id);
        variant[field].forEach(type => assert.ok(types.has(type), `${id}: ${type}`));
      }
      if (variant.audio) {
        assert.ok(variant.output.includes('audio'), id);
        assert.deepEqual(Object.keys(variant.audio), ['maxDurationMinutes'], id);
        assert.ok(Number.isFinite(variant.audio.maxDurationMinutes) && variant.audio.maxDurationMinutes > 0, id);
      }
      if (variant.video) {
        assert.ok(variant.output.includes('video'), id);
        const video = variant.video;
        for (const key of Object.keys(video)) assert.ok(['maxDurationSeconds', 'resolutions', 'upscaledResolutions', 'frameRates', 'audio'].includes(key), `${id}: ${key}`);
        if (video.maxDurationSeconds !== undefined) assert.ok(Number.isFinite(video.maxDurationSeconds) && video.maxDurationSeconds > 0, id);
        for (const resolution of [...(video.resolutions || []), ...(video.upscaledResolutions || [])]) assert.match(resolution, /^(?:[1-9]\d*p|[1-9]\d*K|[1-9]\d*×[1-9]\d*)$/, id);
        if (video.frameRates) for (const fps of video.frameRates) assert.ok(Number.isFinite(fps) && fps > 0, id);
        if (video.audio) {
          assert.ok(['native', 'silent'].includes(video.audio), id);
          assert.equal(variant.output.includes('audio'), video.audio === 'native', id);
        }
      }
    }
  }
});

test('research configurations, API versions, family variants, and extensions stay distinct', () => {
  const variants = id => specs.entries[id].variants;
  const doubao = [...variants('seed-2-1'), ...variants('seed-2-1-pro-0915')];
  assert.equal(variants('seed-2-1').length, 2);
  assert.deepEqual(Array.from(doubao, variant => [variant.name, variant.contextTokens]), [
    ['doubao-seed-2-1-pro-260628', '256K'], ['doubao-seed-2-1-turbo-260628', '256K'],
    ['doubao-seed-2-1-pro-260915', '1024K'], ['doubao-seed-2-1-lite-260915', '1024K'],
  ]);
  assert.deepEqual(Array.from(doubao.filter(variant => variant.input.includes('audio')), variant => variant.name), ['doubao-seed-2-1-lite-260915']);
  assert.equal(variants('gemini-4-argon')[0].contextTokens, 1048576);
  assert.equal(variants('gemini-4-argon')[0].inputTokens, undefined, 'Unified context is not a separate input allowance');
  assert.equal(variants('gemini-4-argon')[0].outputTokens, 65536, 'Do not replace the default synchronous limit with conditional long-decode capacity');
  assert.match(specs.entries['gemini-4-argon'].noteEn, /thinking and output together/);
  assert.equal(variants('muse-wonder')[0].basis, 'api');
  assert.equal(variants('muse-wonder')[1].basis, 'paper', 'Full has a model card, not public API documentation');
  assert.equal(variants('muse-wonder')[1].outputTokens, undefined);
  assert.equal(variants('gpt-4o')[0].name, 'gpt-4o-2024-08-06');
  assert.equal(variants('gpt-4o')[0].parameters, undefined);
  assert.equal(variants('gpt-1')[0].trainingTokens, 512);
  assert.equal(specs.entries.transformer, undefined, 'The architecture paper has no model context-window specification');
  assert.equal(variants('gemini-3-8-flash')[0].contextTokens, undefined);
  assert.equal(variants('gemini-3-8-flash')[0].inputTokens, 1048576);
  assert.equal(variants('qwen-3')[0].contextTokens, 32768);
  assert.equal(variants('qwen-3')[0].extendedContextTokens, 131072);
  assert.deepEqual(Array.from(variants('llama-4'), variant => variant.contextTokens), ['10M', '1M']);
  assert.deepEqual(Array.from(variants('qwen-3-8')[0].input), ['text']);
  assert.deepEqual(Array.from(variants('deepseek-v4-pro-0813')[0].input), ['text']);
  assert.equal(specs.entries['deepseek-v4'], undefined, 'Current API limits must not silently backfill the original preview');
  assert.equal(variants('nemotron-3-nano')[0].activeParameters, '3.5B');
  assert.deepEqual(Array.from(variants('nemotron-3-5-vl-bolt'), variant => variant.contextTokens), ['1M', '256K', '64K']);
  assert.equal(specs.entries['nemotron-3-5-vl-bolt'].cardScope, 'variant', 'Family specifications must identify their individual model');
  assert.equal(variants('reflection-beam-1')[0].basis, 'api');
  assert.equal(variants('reflection-beam-1')[0].outputTokens, '128K');
  for (const id of ['deepseek-v4-flash-0731', 'deepseek-v4-1-flash']) {
    assert.equal(variants(id)[0].basis, 'weights');
    assert.equal(variants(id)[0].contextTokens, 1048576);
    assert.equal(variants(id)[0].outputTokens, undefined);
  }
  assert.match(variants('deepseek-v4-1-flash-1017')[0].name, /1017/);
  assert.equal(variants('kling-4')[0].video.maxDurationSeconds, 30, 'Single-generation duration excludes announced extensions');
  assert.equal(variants('kling-4')[0].video.resolutions, undefined, 'Announced 4K is not silently treated as generally available');
  assert.equal(variants('kling-4')[0].contextTokens, undefined, 'Prompt input size is not a multimodal context window');
});
