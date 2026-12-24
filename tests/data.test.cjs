const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname, '../src/data.js'), 'utf8'), context);
const data = context.window.MODEL_ATLAS;

test('release dates are real, sorted, unique events within the research cutoff', () => {
  const ids = new Set();
  let previousDate = '2017-06-12';
  for (const release of data.releases) {
    assert.match(release.id, /^[a-z0-9-]+$/);
    assert.ok(!ids.has(release.id), `Duplicate id: ${release.id}`);
    ids.add(release.id);
    assert.match(release.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(`${release.date}T00:00:00Z`).toISOString().slice(0,10), release.date);
    assert.ok(release.date >= previousDate, `Out of order: ${release.name}`);
    assert.ok(release.date <= data.asOf, `Future event: ${release.name}`);
    previousDate = release.date;
  }
  assert.equal(data.releases[0].id, 'gpt-1');
  assert.equal(data.releases[0].date, '2018-06-11');
});

test('every event has valid metadata and a primary source; supporting reports are explicit', () => {
  const companyIds = new Set(data.companies.map(company => company.id));
  const primaryHosts = new Set(['microsoft.ai', 'pika.art', 'dev.pika.art', 'ideogram.ai', 'developer.ideogram.ai', 'dev.runway.com', 'www.canva.com', 'fal.ai', 'docs.inceptionlabs.ai', 'www.inceptionlabs.ai', 'platform.minimax.io', 'stability.ai', 'docs.midjourney.com', 'imagen.research.google', 'artificialanalysis.ai', 'bfl.ai', 'docs.bfl.ai', 'www.liquid.ai', 'docs.liquid.ai', 'www.alibabacloud.com', 'help.openai.com', 'cloud.google.com', 'docs.cloud.google.com', 'help.runwayml.com', 'ir.kuaishou.com', 'runway.com', 'openai.com', 'developers.openai.com', 'deploymentsafety.openai.com', 'docs.mistral.ai', 'deepmind.google', 'arxiv.org', 'www.anthropic.com', 'platform.claude.com', 'research.google', 'blog.google', 'dev.meta.ai', 'ai.google.dev', 'ai.meta.com', 'research.meta.ai', 'about.fb.com', 'api-docs.deepseek.com', 'github.com', 'huggingface.co', 'qwenlm.github.io', 'qwen.ai', 'docs.qwencloud.com', 'mistral.ai', 'x.ai', 'platform.kimi.ai', 'www.kimi.com', 'z.ai', 'docs.z.ai', 'www.minimax.io', 'mimo.xiaomi.com', 'mimo.mi.com', 'static.stepfun.com', 'www.stepfun.com', 'news.microsoft.com', 'techcommunity.microsoft.com', 'aws.amazon.com', 'nvidianews.nvidia.com', 'blogs.nvidia.com', 'cloud.tencent.com', 'www.tencent.com', 'seed.bytedance.com']);
  // These additional official/project/author pages were reviewed for the named event.
  // Keep community-hosted articles and personal author archives URL-specific.
  const reviewedPrimarySources = new Map([
    ['https://hunyuan.tencent.com/model/hy-model/update-log', 'hunyuan-hy4-1-flash'],
    ['https://kling.ai/release-note/release-history?r=203', 'kling-4-5-preview'],
    ['https://kling.ai/feature/kling-4-5-preview', 'kling-4-5-preview'],
    ['https://subq.ai/subq-savant-1-5', 'subq-savant-1-5'],
    ['https://docs.subq.ai/using-the-api/models/', 'subq-savant-1-5'],
    ['https://vercel.com/changelog/subq-savant-1-5-now-available-on-ai-gateway', 'subq-savant-1-5'],
    ['https://aistudio.google.com/docs/changelog#12-18-2026', 'gemini-helium'],
    ['https://thinkingmachines.ai/news/inkling-interaction/', 'inkling-interaction'],
    ['https://hunyuan.tencent.com/blog', 'hunyuan-image-3-5'],
    ['https://aistudio.google.com/docs/changelog#12-16-2026', 'gemini-live-1'],
    ['https://docs.perplexity.ai/docs/agent-api/models', 'hydra-1-flash'],
    ['https://www.cnfin.com/gs-lb/detail/20261216/4509979_1.html', ['seedance-2-6', 'seed-2-2-turbo', 'seed-world-1-0-preview']],
    ['https://artificialanalysis.ai/decision-models/gemini-decision-2', 'gemini-decision-2'],
    ['https://pixverse.ai/en/blog/pixverse-unveils-v7', 'pixverse-v7'],
    // IT Home reproduces the original Doubao Work announcement and model selector.
    ['https://www.ithome.com/1/041/678.htm', 'seed-2-2-preview'],
    ['https://aistudio.google.com/docs/models/gemini-nano-banana-3', 'nano-banana-3'],
    ['https://aistudio.google.com/docs/models/gemini-2.5-flash-image', 'nano-banana'],
    ['https://deploymentsafety.openai.com/gpt-live', 'gpt-live-1'],
    ['https://deploymentsafety.openai.com/gpt-6-3-astra', 'gpt-6-3-astra'],
    ['https://artificialanalysis.ai/models/muse-ember-1-1', 'muse-ember-1-1'],
    ['https://www.aboutamazon.com/amazon-ergo', 'amazon-ergo'],
    ['https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html', 'amazon-ergo'],
    ['https://docs.bigmodel.cn/cn/update/new-releases', 'glm-5-4'],
    ['https://docs.volcengine.com/docs/doubao-voice/product-overview-13?lang=zh', 'seed-tts-3-0'],
    ['https://docs.volcengine.com/docs/doubao-voice/seed-tts-3-0-intro?lang=zh', 'seed-tts-3-0'],
    ['https://console.volcengine.com/ark/region%3Acn-beijing/docs/seed-audio-1-5', 'seed-audio-1-5'],
    ['https://console.volcengine.com/ark/region%3Acn-beijing/docs/model-pricing', 'seed-audio-1-5'],
    ['https://www.ant-ling.com/zh/blog', 'ling-3-2-flash'],
    ['https://developer.ant-ling.com/en/docs/models/ling', 'ling-3-2-flash'],
    ['https://docs.volcengine.com/docs/doubao-voice/audio1-5marketingplan?lang=zh', 'seed-audio-1-5'],
    ['https://console.volcengine.com/ark/region%3Acn-beijing/docs/latest-model', 'seed-2-1-pro-0915'],
    ['https://console.volcengine.com/ark/region%3Acn-beijing/docs/model-release-announcement', ['seed-2-1-pro-0915', 'seed-2-2-turbo', 'seed-world-1-0-preview']],
    ['https://platform.stepfun.ai/docs/en/guides/models/step-5', 'step-5'],
    ['https://x.com/StepFun_ai/status/2127593712020799889', 'step-5'],
    ['https://platform.qianwenai.com/docs/changelog/models', ['qwen-audio-3-1-live', 'ling-3-2-air']],
    ['https://help.aliyun.com/zh/model-studio/qwen-audio-3-1-live', 'qwen-audio-3-1-live'],
    ['https://x.com/Alibaba_Qwen/status/2127335657353969688', 'qwen-audio-3-1-live'],
    ['https://sand.ai/blog/magi-2', 'magi-2'],
    ['https://higgsfield.ai/announcing-magi-2', 'magi-2'],
    ['https://platform.sand.ai/docs/model-pricing/', 'magi-2'],
    ['https://zcode.z.ai/en/changelog', 'glm-5-4'],
    ['https://zcode.z.ai/en/docs/qa', 'glm-5-4'],
    ['https://thinkingmachines.ai/news/inkling-2-mini/', 'inkling-2-mini'],
    ['https://arena.ai/company/leaderboard-changelog', ['inkling-2-mini', 'seedream-5-5', 'kling-4', 'seed-2-1', 'nano-banana-3']],
    ['https://help.aliyun.com/zh/model-studio/token-plan-product-updates', ['qwen-4-max', 'qwen-4-max-preview']],
    ['https://aistudio.google.com/docs/pricing#genie-4', 'genie-4'],
    ['https://console.volcengine.com/ark/region%3Acn-beijing/docs/seedance-2-5', 'seedance-2-5'],
    ['https://blogs.windows.com/msedgedev/2026/11/19/hybrid-intelligence-on-the-web-introducing-aion-instruct-and-prompt-api-in-microsoft-edge/', 'aion-instruct'],
    ['https://aistudio.google.com/docs/models/gemini-4-neon', 'gemini-4-neon'],
    ['https://docs.volcengine.com/docs/doubao-voice/seedrealtime?lang=zh', 'seedrealtime'],
    ['https://docs.volcengine.com/docs/doubao-voice/billing-instructions?lang=zh', ['seedrealtime', 'seed-audio-1-0']],
    ['https://kling.ai/document-api/updates/api', 'kling-image-4'],
    ['https://kling.ai/blog/kling-image-4-stunningly-realistic-sharp-precise?tab=all', 'kling-image-4'],
    ['https://github.blog/changelog/2026-11-17-mai-code-2-and-mai-code-2-flash-in-github-copilot/', 'mai-code-2'],
    ['https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing', 'mai-code-2'],
    ['https://www.qwencloud.com/models/qwen4-max', 'qwen-4-max'],
    ['https://longcat.ai/platform/docs/ChangeLog.html', 'longcat-2-5'],
    ['https://vercel.com/changelog/longcat-2-5-now-available-on-ai-gateway', 'longcat-2-5'],

    ['https://aistudio.google.com/docs/models/gemini-4-hydrogen', 'gemini-4-hydrogen'],
    ['https://help.aliyun.com/zh/model-studio/qwen4-max-preview', 'qwen-4-max-preview'],
    ['https://help.aliyun.com/zh/model-studio/newly-released-models', 'qwen-4-max-preview'],
    ['https://research.nvidia.com/labs/gear/gr00t-2/', 'groot-2'],
    ['https://thinkingmachines.ai/news/inkling-2-small/', 'inkling-2-small'],
    ['https://thinkingmachines.ai/model-card/inkling-2-small/', 'inkling-2-small'],
    ['https://tinker-docs.thinkingmachines.ai/tinker/models/models_and_pricing/', ['inkling-2-small', 'inkling-2-mini']],
    ['https://www.krea.ai/press', 'krea-3'],
    ['https://www.krea.ai/blog/introducing-krea-3', 'krea-3'],
    ['https://www.krea.ai/blog/krea-3-technical-report', 'krea-3'],
    ['https://research.nvidia.com/labs/nemotron/NVIDIA-Nemotron-3.5-Transcribe/', 'nemotron-3-5-transcribe'],
    ['https://docs.nvidia.com/nemotron/nightly/nemotron/transcribe35/README.html', 'nemotron-3-5-transcribe'],
    ['https://www.byteplus.com/en/blog/seedance%202.5', 'seedance-2-5'],
    ['https://x.com/ideogram_ai/status/2113300317584720259', 'ideogram-vector-1'],
    ['https://community.canva.dev/t/connect-api-canva-craft-is-now-available-for-image-generation/8999', 'canva-craft'],
    ['https://www.prnewswire.com/news-releases/fal-launches-flux-3-max-delivering-1-tier-image-to-video-quality-at-industry-leading-speeds-302913033.html', 'flux-3-max'],
    ['https://research.nvidia.com/labs/nemotron/NVIDIA-Nemotron-3.5-Bolt-E4B-4GB/', 'nemotron-3-5-vl-bolt'],
    ['https://community.openai.com/t/dall-e-3-announcement-coming-soon/385170', 'dall-e-3'],
    ['https://storage.googleapis.com/deepmind-media/Model-Cards/Imagen-4-Model-Card.pdf', 'imagen-4'],
    ['https://reflection.ai/blog/introducing-beam', 'reflection-beam-1'],
    ['https://reflection.ai/blog/beam-is-available', 'reflection-beam-1'],
    ['https://kling.ai/blog/kling40-kling-visual-realism-creative-control-introducing-storytelling', 'kling-4'],
    ['https://www.youtube.com/watch?v=trXPfpV5iRQ', 'runway-gen-2'],
    ['https://www.ant-ling.com/', 'ling-3-1-flash'],
    ['https://developer.ant-ling.com/zh-CN/docs/models/ling/', 'ling-3-1-flash'],
    ['https://vercel.com/changelog/ling-3-1-flash-is-now-available-on-ai-gateway', 'ling-3-1-flash'],
    ['https://x.com/Zai_org/status/2065704919299235870', 'glm-5-2'],
    ['https://arankomatsuzaki.wordpress.com/2021/06/04/gpt-j/', 'gpt-j-6b'],
    ['https://university.chatglm.cn/blog', 'chatglm-6b'],
    ['https://allenai.org/blog/hello-olmo-a-truly-open-llm-43f7e7359222', 'olmo'],
    ['https://aclanthology.org/2024.acl-long.841/', 'olmo'],
    ['https://proceedings.neurips.cc/paper_files/paper/2023/file/43e9d647ccd3e4b7b5baab53f0368686-Paper-Conference.pdf', 'starcoder'],
    ['https://crfm.stanford.edu/2023/03/13/alpaca.html', 'stanford-alpaca'],
    ['https://llava-vl.github.io/', 'llava'],
    ['https://ai.google.dev/gemma/docs/get_started', 'gemma-3'],
    ['https://developer.cloud.tencent.com/article/2508216', 'hunyuan-t1'],
    ['https://www.kimi.ai/blog/kimi-k3', 'kimi-k3'],
    ['https://docs.x.ai/developers/release-notes', 'grok-4-6'],
    ['https://shital.com/blog/tweets/thread/202501082332-phi-4-official-release/', 'phi-4'],
    ['https://platform.stepfun.ai/docs/en/guides/models/step-5-preview', 'step-5-preview'],
  ]);
  const reviewedHuggingFacePaths = new Map([
    ['/tencent/Hy4.1-flash', 'hunyuan-hy4-1-flash'],
    ['/zai-org/GLM-5.4', 'glm-5-4'],
    ['/meta-models/Muse-Glimmer-1.5-30B', 'muse-glimmer-1-5'],
    ['/perplexity-ai/hydra-1-flash', 'hydra-1-flash'],
    ['/XiaomiMiMo/MiMo-V2-Flash', 'mimo-v2-flash'],
    ['/moonshotai/Kimi-K3', 'kimi-k3'],
    ['/stepfun-ai/Step-3.7-Flash', 'step-3-7-flash'],
    ['/zai-org/GLM-4.7', 'glm-4-7'],
    ['/zai-org/GLM-4.7-Flash', 'glm-4-7-flash'],
    ['/zai-org/GLM-4.7-Flash/commits/main', 'glm-4-7-flash'],
    ['/inclusionAI/Ling-3.2-flash', 'ling-3-2-flash'],
    ['/Qwen/Qwen4-35B-A3B', 'qwen-4-35b-a3b'],
    ['/google/medgemma-2-E4B-it', 'medgemma-2'],
    ['/google/medgemma-2-26B-A4B-it', 'medgemma-2'],
    ['/Amazon-FMR/Ergo', 'amazon-ergo'],
    ['/tencent/Hunyuan3D-1', 'hunyuan3d'],
    ['/tencent/Hunyuan3D-2', 'hunyuan3d-2'],
    ['/thinkingmachines/Inkling-2-Mini', 'inkling-2-mini'],
    ['/inclusionAI/Ling-3.2-air', 'ling-3-2-air'],
    ['/microsoft/Aion-1.0-Instruct-2.3B', 'aion-instruct'],
    ['/meituan-longcat/LongCat-2.5', 'longcat-2-5'],
    ['/MiniMaxAI/MiniMax-H3-Image', 'minimax-h3-image'],
    ['/moonshotai/Kimi-K3.1-Pro', 'kimi-k3-1-pro'],
    ['/moonshotai/Kimi-K3.1-Pro/blob/main/LICENSE', 'kimi-k3-1-pro'],
    ['/nvidia/NVIDIA-Nemotron-3.5-Transcribe-30B-A4B', 'nemotron-3-5-transcribe'],
    ['/LiquidAI/LFM3-1.7B', 'lfm-3'],
    ['/LiquidAI/LFM3-Omni-2B', 'lfm-3'],
    ['/mistralai/Mistral-Large-4-1T-A52B', 'mistral-large-4-preview'],
    ['/Pika-Labs/Pika-H3-Flex', 'pika-h3-flex'],
    ['/Pika-Labs/Pika-H3-Flex/raw/main/LICENSE', 'pika-h3-flex'],
    ['/inclusionAI/Ling-3.1-flash-1019', 'ling-3-1-flash-1019'],
    ['/inclusionAI/Ling-3.1-flash-1019/commits/main', 'ling-3-1-flash-1019'],
    ['/MiniMaxAI/MiniMax-M3.1-Flash', 'minimax-m3-1-flash'],
    ['/inclusionAI/Ling-3.1-flash', 'ling-3-1-flash'],
    ["/CompVis/stable-diffusion-v1-4", "stable-diffusion-1"],
    ["/stabilityai/stable-diffusion-xl-base-1.0", "sdxl-1"],
    ["/black-forest-labs/FLUX.1-dev", "flux-1-open"],
    ["/black-forest-labs/FLUX.1-schnell", "flux-1-open"],
    ["/black-forest-labs/FLUX.1-Kontext-dev", "flux-1-kontext-dev"],
    ["/Qwen/Qwen-Image", "qwen-image"],
    ['/black-forest-labs/flux-3-image-klein', 'flux-3-image-klein'],
    ['/LiquidAI/LFM2.5-24B-A2B', 'lfm-2-5-24b-a2b'],
    ['/deepseek-ai/DeepSeek-V4-Flash-0731', 'deepseek-v4-flash-0731'],
    ['/deepseek-ai/DeepSeek-V4.1-Flash', 'deepseek-v4-1-flash'],
    ['/deepseek-ai/DeepSeek-V4.1-Flash-1017', 'deepseek-v4-1-flash-1017'],
    ['/deepseek-ai/DeepSeek-V4.1-Flash-1214', 'deepseek-v4-1-flash-1214'],
    ['/stepfun-ai/Step-5-Preview-NVFP4', 'step-5-preview'],
    ['/stepfun-ai/Step-5-Preview/blob/main/LICENSE.txt', 'step-5-preview'],
    ['/reflection/Beam-1.0-501B-A23B', 'reflection-beam-1'],
    ['/meta-models/Muse-Spark-Open-816B-A42B', 'muse-spark-open'],
    ['/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-NVFP4', 'nemotron-3-5-vl-bolt'],
    ['/nvidia/NVIDIA-Nemotron-3.5-Bolt-74B-A9B-24GB', 'nemotron-3-5-vl-bolt'],
    ['/tencent/HunyuanVideo-1.5', 'hunyuan-video-1-5'],
    ['/MiniMaxAI/MiniMax-H3', 'minimax-h3'],
    ['/MiniMaxAI/MiniMax-H3/raw/main/LICENSE', 'minimax-h3'],
    ['/EleutherAI/gpt-j-6b', 'gpt-j-6b'],
    ['/blog/starcoder', 'starcoder'],
    ['/allenai/OLMo-7B', 'olmo'],
    ['/nomic-ai/gpt4all-j', 'gpt-j-6b'],
    ['/datasets/open-llm-leaderboard/allenai__OLMo-7B-hf-details', 'olmo'],
    ['/thinkingmachines/Inkling-2-Small', 'inkling-2-small'],
    ['/blog/bloom', 'bloom'],
    ['/Qwen/Qwen3-Next-80B-A3B-Instruct', 'qwen-3-next'],
    ['/zai-org/GLM-4.5', 'glm-4-5'],
    ['/stepfun-ai/Step-3.5-Flash', 'step-3-5-flash'],
  ]);
  const reviewedRepositories = new Map([
    ['/Tencent-Hunyuan/Hy4.1-flash', 'hunyuan-hy4-1-flash'],
    ['/OpenBMB/MiniCPM-o', 'minicpm-o-5-5'],
    ['/AlibabaCloud-Official/HappyWan', 'happywan'],
    ['/MiniMax-AI/MiniMax-M4', 'minimax-m4'],
    ['/openai/whisper', 'whisper'],
    ['/ggml-org/whisper.cpp', 'whisper'],
    ['/Tencent-Hunyuan/Hunyuan3D-1', 'hunyuan3d'],
    ['/Tencent-Hunyuan/Hunyuan3D-2', 'hunyuan3d-2'],
    ['/kijai/ComfyUI-Hunyuan3DWrapper', 'hunyuan3d-2'],
    ['/Tencent-Hunyuan/Hunyuan3D-2.1', 'hunyuan3d-2'],
    ["/Tencent-Hunyuan/Hy-MT3", "hy-mt3"],
    ["/Tencent/TiMiHOKGameTranslator", "hy-mt3"],
    ["/Tencent-Hunyuan/Hy4", "hunyuan-hy4"], ["/Tencent-Hunyuan/Hy4-flash", "hunyuan-hy4-flash"], ["/MiniMax-AI/MiniMax-H3-Image/blob/main/LICENSE", "minimax-h3-image"], ["/openai/DALL-E", "dall-e"], ["/openai/dalle-2-preview/blob/main/system-card.md", "dall-e-2"], ["/CompVis/stable-diffusion", "stable-diffusion-1"], ["/Stability-AI/generative-models", "sdxl-1"], ["/QwenLM/Qwen-Image", "qwen-image"]]);
  const isPrimary = source => primaryHosts.has(new URL(source.url).hostname) || reviewedPrimarySources.has(source.url);
  const supportingReports = new Map([
    ['https://www.ithome.com/1/046/442.htm', 'minicpm-o-5-5'],
    ['https://www.bjnews.com.cn/detail/1797907032129153.html', 'kimi-k3-2-flash'],
    ['https://www.infoq.cn/news/FtvUuyMoHeWqicIqL840', 'hunyuan-image-3-5'],
    ['https://www.vals.ai/models/perplexity_hydra-1-flash', 'hydra-1-flash'],
    ['https://artificialanalysis.ai/speech-to-text/non-streaming/', 'gemini-transcribe-1'],
    ['https://www.ithome.com/1/042/676.htm', 'seedance-2-6'],
    ['https://www.yicai.com/brief/103483302.html', 'pixverse-v7'],
    ['https://www.ithome.com/1/034/953.htm', 'seed-tts-3-0'],
    ['https://www.donews.com/news/detail/8/6799788.html', 'seed-2-2-preview'],
    ['https://kw.beijing.gov.cn/xwdt/kcyx/xwdtyqqy/202609/t20260917_4867742.html', 'seed-2-1-pro-0915'],
    ['https://www.jwview.com/jingwei/html/11-27/698693.shtml', 'hy3d-3-6'],
    ['https://www.ithome.com/1/004/705.htm', 'step-5-preview'],
    ['https://www.ithome.com/1/027/736.htm', 'seedance-2-5'],
    ['https://www.ithome.com/1/029/406.htm', 'seedrealtime'],
    ['https://www.ithome.com/1/029/841.htm', 'hunyuan-hy4'],
  ]);
  for (const release of data.releases) {
    assert.ok(companyIds.has(release.company), release.name);
    assert.ok(data.kinds[release.kind], release.name);
    assert.ok(data.themes[release.date.slice(0,4)], release.name);
    assert.ok(release.name && release.summary && release.details && release.tags.length, release.name);
    assert.equal(typeof release.milestone, 'boolean');
    assert.ok(release.sources.length, `Missing source: ${release.name}`);
    assert.ok(isPrimary(release.sources[0]), `First source must be primary: ${release.name}`);
    for (const source of release.sources) {
      const url = new URL(source.url);
      assert.equal(url.protocol, 'https:');
      if (reviewedPrimarySources.has(source.url)) {
        const events = [reviewedPrimarySources.get(source.url)].flat();
        assert.ok(events.includes(release.id), `Source does not identify this event: ${source.url}`);
        if (url.hostname === 'shital.com') assert.match(source.title, /Phi.*作者/);
      }
      if (!isPrimary(source)) {
        assert.equal(supportingReports.get(source.url), release.id, `Unreviewed supporting source for ${release.id}: ${source.url}`);
        assert.match(source.title, /交叉核验/);
        assert.ok(release.dateNote, 'Supporting reports must explain their date role');
      }
      assert.ok(source.title);
      if (url.hostname === 'github.com') {
        if (reviewedRepositories.has(url.pathname)) assert.equal(release.id, reviewedRepositories.get(url.pathname));
        else if (url.pathname === '/zai-org/ChatGLM-6B') assert.equal(release.id, 'chatglm-6b');
        else if (url.pathname.startsWith('/Wan-Video/')) assert.ok(new RegExp('^/Wan-Video/Wan2\\.[12](?:/|$)').test(url.pathname) && /^wan-2-[12]$/.test(release.id), source.url);
        else if (url.pathname.startsWith('/Tencent-Hunyuan/')) assert.ok(/^\/Tencent-Hunyuan\/HunyuanVideo(?:-1\.5)?(?:\/|$)/.test(url.pathname) && /^hunyuan-video(?:-1-5)?$/.test(release.id), source.url);
        else assert.match(url.pathname, /^\/(QwenLM|deepseek-ai|MoonshotAI|stepfun-ai)\//);
      }
      if (url.hostname === 'huggingface.co' && !/^\/meta-llama\//.test(url.pathname)) {
        assert.equal(reviewedHuggingFacePaths.get(url.pathname), release.id, `Unreviewed publisher or model version: ${source.url}`);
      }
    }
  }
});

test('research, product launches, and previews retain their distinct date meanings', () => {
  const find = id => data.releases.find(release => release.id === id);
  assert.equal(find('gpt-1').kind, 'paper');
  assert.ok(find('gpt-1').dateNote && find('gpt-1').milestone);
  assert.equal(find('gpt-3').date, '2020-05-28');
  assert.equal(find('gpt-3').kind, 'paper');
  assert.equal(find('chatgpt').kind, 'product');
  assert.equal(find('o1-preview').kind, 'preview');
  assert.equal(find('claude-3-5').date, '2024-06-20');
  assert.ok(find('claude-3-5').dateNote && find('claude-3-5').sources.length > 1);
  assert.ok(find('gpt-6-astra').sources.length > 1);
  assert.equal(find('claude-opus-4-5').date, '2025-11-24');
  assert.equal(find('glm-5-3').date, '2026-08-18');
  assert.equal(find('step-5-preview').kind, 'preview');
  assert.ok(find('step-5-preview').dateNote && find('step-5-preview').sources.length >= 2);
  assert.equal(find('deepseek-v4').kind, 'preview');
  assert.equal(find('deepseek-v4-pro-0813').kind, 'release');
  assert.equal(find('deepseek-v4-pro-0813').date, '2026-08-13');
  assert.equal(find('step-5-preview').date, '2026-09-20', 'Later public weights do not move the original preview date');
  assert.equal(find('deepseek-v4-1-flash').date, '2026-09-10', 'The 1017 checkpoint remains a follow-up to the original model release');
  assert.equal(find('reflection-beam-1').date, '2026-10-05', 'Beam was announced before the October 16 weight release');
  assert.equal(find('reflection-beam-1').kind, 'announcement');
  assert.equal(find('kling-4').date, '2026-09-30', 'The main model preview predates October general availability');
  assert.equal(find('kling-4').kind, 'preview');
});

test('company coverage and research metadata are complete', () => {
  assert.equal(data.companies.length, new Set(data.companies.map(company => company.id)).size);
  for (const company of data.companies) {
    assert.ok(data.releases.some(release => release.company === company.id), `Empty company: ${company.id}`);
  }
  for (const id of ['minimax', 'xiaomi', 'stepfun', 'microsoft', 'amazon', 'nvidia', 'tencent', 'bytedance']) {
    assert.ok(data.companies.some(company => company.id === id), `Missing provider: ${id}`);
  }
  assert.equal(data.coverage.checkedAt, data.asOf);
  assert.deepEqual([...new Set(Array.from(data.coverage.references, reference => new URL(reference.url).hostname))].sort(), ['arena.ai', 'artificialanalysis.ai', 'crfm.stanford.edu', 'livebench.ai', 'rank.opencompass.org.cn', 'www.tbench.ai']);
});

test('organization ranking records a dated, comparable AA snapshot without scores from earlier index versions', () => {
  const ranking = data.companyRanking;
  assert.equal(ranking.selection, 'highest-listed-score');
  assert.equal(ranking.metric, 'Artificial Analysis Intelligence Index');
  assert.match(ranking.version, /^\d+\.\d+(?:\.\d+)?$/);
  assert.equal(new URL(ranking.source).hostname, 'artificialanalysis.ai');
  assert.equal(new Date(ranking.checkedAt + 'T00:00:00Z').toISOString().slice(0, 10), ranking.checkedAt);
  assert.ok(ranking.checkedAt <= data.updatedAt);
  const ids = new Set();
  let previousScore = Infinity;
  for (const entry of ranking.entries) {
    assert.ok(data.companies.some(company => company.id === entry.company), entry.company);
    assert.ok(!ids.has(entry.company), `Duplicate ranking representative: ${entry.company}`);
    ids.add(entry.company);
    assert.ok(entry.model && Number.isFinite(entry.score));
    assert.ok(entry.score >= 0 && entry.score <= 100 && entry.score <= previousScore, entry.model);
    if (entry.estimated !== undefined) assert.equal(typeof entry.estimated, 'boolean');
    previousScore = entry.score;
  }
  const find = company => ranking.entries.find(entry => entry.company === company);
  assert.equal(find('openai').model, 'GPT-6.3 Astra (max)');
  assert.equal(find('openai').score, 61);
  assert.equal(find('reflection').model, 'Beam 1.0');
  assert.equal(find('reflection').score, 15);
  assert.equal(find('liquid'), undefined, 'A v5.0.2 score cannot stand in for a missing v5.1 score');
  assert.equal(find('mistral').model, 'Mistral 5 Flash (Max)');
  assert.equal(find('mistral').score, 37);
  assert.equal(find('anthropic').model, 'Claude Opus 5.6 (max with fallback)');
  assert.equal(find('anthropic').score, 65);
  assert.equal(find('subquadratic').score, 38);
  assert.equal(ranking.entries[0].company, 'anthropic');
  assert.equal(find('tencent').model, 'Tencent Hy4');
  assert.equal(find('amazon').model, 'Amazon Ergo');
  assert.equal(find('amazon').score, 35);
  for (const company of ['bytedance', 'microsoft']) assert.equal(find(company), undefined, 'Earlier-version scores cannot fill missing v5 results');
  assert.equal(find('google').model, 'Gemini 4 Neon (xhigh)');
  assert.equal(find('google').score, 59);
  assert.equal(find('moonshot').score, 44);
  assert.equal(find('deepseek').score, 40);
  assert.ok(ranking.entries.indexOf(find('zhipu')) < ranking.entries.indexOf(find('mistral')), 'Preserve the Current leaderboard order when displayed scores tie');
});

test('English content covers every model and retains date clarifications', () => {
  vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname, '../src/data-en.js'), 'utf8'), context);
  for (const release of data.releases) {
    const translated = context.window.MODEL_ATLAS_EN[release.id];
    assert.ok(translated?.summary && translated.details, `Missing English copy: ${release.id}`);
    assert.doesNotMatch(translated.summary + translated.details + translated.dateNote, /[\u3400-\u9fff]/);
    if (release.dateNote) assert.ok(translated.dateNote, `Missing English date note: ${release.id}`);
    for (const tag of release.tags) if (/[\u3400-\u9fff]/.test(tag)) assert.ok(context.window.ATLAS_TAGS_EN[tag], `Missing tag: ${tag}`);
  }
  assert.equal(data.companies.some(company => ['baidu', 'cohere'].includes(company.id)), false);
  assert.equal(data.releases.some(release => ['baidu', 'cohere'].includes(release.company)), false);
});

test('agent entries have distinct categories, bilingual descriptions, and primary sources with explicit corroboration', () => {
  vm.runInNewContext(fs.readFileSync(require('node:path').join(__dirname, '../src/data-agents.js'), 'utf8'), context);
  const agents = context.window.AGENT_ATLAS;
  const hosts = new Set(['zcode.z.ai', 'lkml.rescloud.iu.edu', 'cloud.google.com', 'jules.google', 'docs.replit.com', 'x.ai', 'devin.ai', 'docs.devin.ai', 'registry.npmjs.org', 'developer.cloud.tencent.com', 'docs.factory.com', 'open-vsx.org', 'blog.jetbrains.com', 'blog.kilo.ai', 'www.augmentcode.com', 'zed.dev', 'ampcode.com', 'factory.com', 'earendil.com', 'about.fb.com', 'www.microsoft.com', 'www.langchain.com', 'cognition.com', 'arxiv.org', 'replit.com', 'windsurf.com', 'cursor.com', 'www.anthropic.com', 'openai.com', 'github.blog', 'blog.google', 'antigravity.google', 'claude.com', 'support.claude.com', 'mariozechner.at', 'openclaw.ai', 'nousresearch.com', 'hermes-agent.nousresearch.com', 'www.deepseek.com', 'www.codebuddy.cn', 'cloud.tencent.com', 'qoder.com', 'qwenlm.github.io', 'kiro.dev', 'www.trae.ai', 'aider.chat', 'github.com', 'opencode.ai', 'manus.im', 'huggingface.co', 'goose-docs.ai', 'developers.googleblog.com', 'aws.amazon.com', 'blog.crewai.com', 'www.warp.dev']);
  const reviewedAgentSources = new Map([
    ['https://mistral.ai/news/devstral-2-vibe-cli', ['mistral-vibe']],
    ['https://dev.meta.ai/resources/blog/build-with-muse-code', ['muse-code']],
    ['https://artificialanalysis.ai/agents/coding-agents/muse-code', ['muse-code']],
    ['https://www.perplexity.ai/help-center/en/articles/2026121102-use-computer-from-your-terminal-with-the-perplexity-cli', ['perplexity-cli']],
    ['https://artificialanalysis.ai/articles/perplexity-cli-ties-github-copilot-fusion-to-lead-the-coding-agent-index/', ['perplexity-cli']],
    ['https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/', ['autogen', 'microsoft-agent-framework']],
    ['https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals', ['gemini-cli']],
    ['https://cloud.google.com/blog/products/ai-machine-learning/welcome-to-gemini-at-work-2026', ['gemini-agent']],
    ['https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent', ['gemini-agent']],
    ['https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/', ['copilot-coding-agent']],
    ['https://artificialanalysis.ai/agents/coding-agents', ['copilot-coding-agent']],
    ['https://www.bytedance.com/newsroom/introducing-doubao-work?locale=zh', ['doubao-work']],
    ['https://aily.feishu.cn/hc/1u7kleqg_3d5z9ttt?_lang=zh', ['doubao-work']],
    ['https://forum.cursor.com/t/cursor-is-now-grok-build/179623', ['grok-build', 'cursor-agent']],
    ['https://grok.com/product/build/changelog', ['grok-build']],
    ['https://grok.com/news/grok-build-open-source', ['grok-build']],
    ['https://www.bilibili.com/video/BV1zZ9RYcEpL/', ['manus']],
    ['https://www.youtube.com/watch?v=K27diMbCsuw', ['manus']],
  ]);
  const isPrimary = (source, id) => hosts.has(new URL(source.url).hostname) || reviewedAgentSources.get(source.url)?.includes(id);
  const supportingReports = new Map([
    ['https://www.xinhuanet.com/tech/20260915/5aa852a293b049778a4d08609e4f2710/c.html', 'doubao-work'],
    ['https://www.ithome.com/1/036/224.htm', 'doubao-work'],
    ['https://www.ithome.com/1/041/678.htm', 'doubao-work'],
    ['https://www.ithome.com/1/005/046.htm', 'zcode-open-source'],
    ['https://www.wuhan.gov.cn/sy/whyw/202503/t20250307_2548285.shtml', 'manus'],
  ]);
  const ids = new Set();
  let previous = '';
  for (const entry of agents.releases) {
    assert.ok(!ids.has(entry.id)); ids.add(entry.id);
    assert.equal(new Date(entry.date + 'T00:00:00Z').toISOString().slice(0, 10), entry.date);
    assert.ok(entry.date >= previous && entry.date <= agents.asOf); previous = entry.date;
    assert.ok(agents.companies.some(company => company.id === entry.company));
    assert.ok(agents.categories[entry.category] && agents.categoriesEn[entry.category]);
    assert.ok(agents.kinds[entry.kind] && agents.themes[entry.date.slice(0, 4)]);
    assert.ok(entry.summary && entry.details && entry.en.summary && entry.en.details);
    if (entry.dateNote) assert.ok(entry.en.dateNote);
    assert.ok(isPrimary(entry.sources[0], entry.id), `First source must be primary: ${entry.id}`);
    for (const source of entry.sources) {
      const url = new URL(source.url);
      assert.equal(url.protocol, 'https:');
      if (!isPrimary(source, entry.id)) {
        assert.equal(supportingReports.get(source.url), entry.id, source.url);
        assert.ok(entry.dateNote && entry.en.dateNote, 'Corroborating reports retain the event date scope');
      }
    }
  }
  for (const id of ['hermes-agent', 'workbuddy', 'deepseek-harness', 'aider', 'cline-2', 'opencode-1', 'qwen-code', 'kimi-cli-1', 'goose', 'kiro', 'qoder', 'zcode-open-source', 'google-antigravity']) assert.ok(ids.has(id), `Missing agent: ${id}`);
  assert.equal(agents.releases.find(entry => entry.id === 'workbuddy').date, '2026-03-04');
  assert.equal(agents.releases.find(entry => entry.id === 'deepseek-harness').kind, 'preview');
  for (const category of Object.keys(agents.categories)) assert.ok(agents.releases.some(entry => entry.category === category));
  assert.equal(agents.releases.find(entry => entry.id === 'pi-agent').kind, 'announcement');
  assert.equal(agents.releases.find(entry => entry.id === 'openclaw').kind, 'announcement');
  assert.equal(agents.releases.find(entry => entry.id === 'claude-code').date, '2025-02-24');
  assert.equal(agents.releases.find(entry => entry.id === 'codex-cli').date, '2025-04-16');
  const kimi = agents.releases.find(entry => entry.id === 'kimi-cli-1');
  assert.equal(kimi.name, 'Kimi CLI', 'Keep existing links while selecting the representative public release');
  assert.equal(kimi.date, '2025-10-21', 'Use the published Release date, not the earlier changelog date');
  assert.ok(kimi.sources.some(source => source.url === 'https://github.com/MoonshotAI/kimi-cli/releases/tag/0.33'));
  assert.equal(kimi.milestone, false);
});
