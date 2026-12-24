/* Curated release history. Dates refer to the event described, not training cutoffs.
 * Primary sources establish releases; explicitly labeled reports resolve date gaps.
 * See README.md for date conventions, leaderboard discovery, and scope.
 * A classic script keeps the complete site usable from file://, without a server.
 */
window.MODEL_ATLAS = (() => {
  const companies = [
    {"id": "perplexity", "name": "Perplexity", "nameEn": "Perplexity", "aliases": "Perplexity AI", "color": "#20808d"},
    {"id": "aisphere", "name": "爱诗科技", "nameEn": "AIsphere", "aliases": "PixVerse 爱诗 AIsphere", "color": "#7958a6"},
    {"id": "sand-ai", "name": "Sand.ai", "nameEn": "Sand.ai", "aliases": "Sand AI SandAI MAGI", "color": "#947e75"},
    {"id": "meituan", "name": "美团", "nameEn": "Meituan", "aliases": "LongCat 龙猫 美团", "color": "#9d8b52"},
    {"id": "thinking-machines", "name": "Thinking Machines", "nameEn": "Thinking Machines", "aliases": "Thinking Machines Lab Inkling Tinker", "color": "#8b7968"},
    {"id": "krea", "name": "Krea", "nameEn": "Krea", "aliases": "Krea AI 图像编辑", "color": "#727b73"},
    {"id": "pika", "name": "Pika", "nameEn": "Pika", "aliases": "Pika Labs H3 Flex 视频生成", "color": "#85816d"},
    {"id": "ideogram", "name": "Ideogram", "nameEn": "Ideogram", "aliases": "Ideogram Vector SVG 矢量图形", "color": "#767b98"},
    {"id": "fal", "name": "fal", "nameEn": "fal", "aliases": "fal.ai fal Research", "color": "#73826c"},
    {"id": "canva", "name": "Canva", "nameEn": "Canva", "aliases": "Canva Research 可画 Craft", "color": "#719f9c"},
    {"id": "inception", "name": "Inception", "nameEn": "Inception", "aliases": "Inception Labs Mercury 扩散语言模型", "color": "#698b9b"},
    {"id": "stability", "name": "Stability AI", "nameEn": "Stability AI", "aliases": "Stable Diffusion SDXL 稳定扩散 CompVis", "color": "#887b9e"},
    {"id": "midjourney", "name": "Midjourney", "nameEn": "Midjourney", "aliases": "Midjourney MJ 图像生成", "color": "#758879"},
    {"id": "liquid", "name": "Liquid AI", "nameEn": "Liquid AI", "aliases": "LiquidAI LFM 液态人工智能", "color": "#65879a"},
    {"id": "bfl", "name": "Black Forest Labs", "nameEn": "Black Forest Labs", "aliases": "BFL FLUX 黑森林实验室", "color": "#6b7468"},
    { id: 'subquadratic', name: 'Subquadratic', nameEn: 'Subquadratic', aliases: 'SubQ Savant', color: '#3f7d31' },
    { id: 'reflection', name: 'Reflection', nameEn: 'Reflection', aliases: 'Reflection AI Beam', color: '#788f78' },
    { id: 'modelbest', name: '面壁智能', nameEn: 'ModelBest', aliases: '面壁 ModelBest OpenBMB MiniCPM', color: '#454bbe' },
    { id: 'kuaishou', name: '快手', nameEn: 'Kuaishou', aliases: 'Kling 可灵', color: '#a87e61' },
    { id: 'runway', name: 'Runway', nameEn: 'Runway', aliases: 'Gen-1 Gen-2 Gen-3 Gen-4', color: '#798078' },
    {"id": "inclusionai", "name": "蚂蚁百灵", "nameEn": "InclusionAI", "aliases": "Ant Group AntLing 百灵 蚂蚁集团 Ling Ring", "color": "#709d8d"},
    {"id": "eleutherai", "name": "EleutherAI", "aliases": "GPT-J GPT Neo GPT-NeoX Pythia", "color": "#9b746d"},
    {"id": "bigcode", "name": "BigCode", "aliases": "StarCoder Hugging Face ServiceNow", "color": "#b39a56"},
    {"id": "allenai", "name": "Ai2", "aliases": "Allen Institute for AI AllenAI OLMo", "color": "#7d8e77"},
    { id: 'openai', name: 'OpenAI', aliases: 'GPT ChatGPT o1 o3', color: '#4e755c' },
    { id: 'google', name: 'Google', aliases: 'Google DeepMind 谷歌 Gemini Gemma BERT PaLM', color: '#587db0' },
    { id: 'anthropic', name: 'Anthropic', aliases: 'Claude 克劳德', color: '#b47d60' },
    { id: 'meta', name: 'Meta', aliases: 'Facebook Llama Muse Spark', color: '#647faf' },
    { id: 'deepseek', name: 'DeepSeek', aliases: '深度求索 深求', color: '#567fa9' },
    { id: 'qwen', name: '阿里巴巴', aliases: 'Alibaba Qwen 阿里巴巴 阿里云 通义 千问 通义千问', color: '#8c76ae' },
    { id: 'mistral', name: 'Mistral', aliases: 'Mistral AI Mixtral', color: '#bd8a46' },
    { id: 'xai', name: 'xAI', aliases: 'Grok SpaceXAI', color: '#64685f' },
    { id: 'moonshot', name: '月之暗面', aliases: 'Moonshot AI Kimi', color: '#73759e' },
    { id: 'zhipu', name: '智谱', aliases: '智谱华章 Zhipu Z.ai GLM ChatGLM', color: '#548d89' },
    { id: 'minimax', name: 'MiniMax', aliases: '稀宇科技 海螺 M1 M2 M3', color: '#847891' },
    { id: 'xiaomi', name: '小米', aliases: 'Xiaomi MiMo 小米大模型', color: '#b38462' },
    { id: 'stepfun', name: '阶跃星辰', aliases: 'StepFun Step 阶跃', color: '#688399' },
    { id: 'microsoft', name: 'Microsoft', aliases: '微软 Phi', color: '#65889a' },
    { id: 'amazon', name: 'Amazon', aliases: '亚马逊 AWS Nova', color: '#9f8963' },
    { id: 'nvidia', name: 'NVIDIA', aliases: '英伟达 Nemotron', color: '#7e9063' },
    { id: 'tencent', name: '腾讯', aliases: 'Tencent 混元 Hunyuan Hy3 Hy4 T1', color: '#678998' },
    { id: 'bigscience', name: 'BigScience', nameEn: 'BigScience', aliases: 'BLOOM 多语言研究协作 Hugging Face', color: '#95825f' },
    { id: 'stanford', name: '斯坦福大学', nameEn: 'Stanford', aliases: 'Stanford CRFM Alpaca 斯坦福', color: '#a66a67' },
    { id: 'llava', name: 'LLaVA 团队', nameEn: 'LLaVA Team', aliases: 'LLaVA Visual Instruction Tuning 视觉指令微调', color: '#7f8c70' },
    { id: 'bytedance', name: '字节跳动', aliases: 'ByteDance Seed 字节跳动 豆包 Doubao Dola', color: '#748e92' },
  ];
  // Principal base of the publishing organization. Community projects have a separate group.
  const regions = {
    cn: ['中国', 'China'], us: ['美国', 'United States'], fr: ['法国', 'France'],
    de: ['德国', 'Germany'], gb: ['英国', 'United Kingdom'], ca: ['加拿大', 'Canada'],
    au: ['澳大利亚', 'Australia'], intl: ['协作项目', 'Collaborations'],
  };
  const organizationRegions = {
    perplexity: 'us', aisphere: 'cn', 'sand-ai': 'cn', meituan: 'cn', 'thinking-machines': 'us',
    krea: 'us', pika: 'us', ideogram: 'ca', fal: 'us', canva: 'au', inception: 'us',
    stability: 'gb', midjourney: 'us', liquid: 'us', bfl: 'de', reflection: 'us', subquadratic: 'us',
    modelbest: 'cn', kuaishou: 'cn', runway: 'us', inclusionai: 'cn', eleutherai: 'intl', bigcode: 'intl',
    allenai: 'us', openai: 'us', google: 'us', anthropic: 'us', meta: 'us', deepseek: 'cn',
    qwen: 'cn', mistral: 'fr', xai: 'us', moonshot: 'cn', zhipu: 'cn', minimax: 'cn',
    xiaomi: 'cn', stepfun: 'cn', microsoft: 'us', amazon: 'us', nvidia: 'us', tencent: 'cn',
    bigscience: 'intl', stanford: 'us', llava: 'intl', bytedance: 'cn',
  };
  // Highest listed score per organization in the AA "Current" leaderboard.
  // Entry order preserves the source's order when displayed scores are tied.
  const companyRanking = {
    "checkedAt": "2026-12-24",
    "source": "https://artificialanalysis.ai/leaderboards/models",
    "methodology": "https://artificialanalysis.ai/methodology/intelligence-benchmarking",
    "metric": "Artificial Analysis Intelligence Index",
    "version": "5.1",
    "selection": "highest-listed-score",
    "entries": [
      {
        "company": "anthropic",
        "model": "Claude Opus 5.6 (max with fallback)",
        "score": 65
      },
      {
        "company": "openai",
        "model": "GPT-6.3 Astra (max)",
        "score": 61
      },
      {
        "company": "google",
        "model": "Gemini 4 Neon (xhigh)",
        "score": 59
      },
      {
        "company": "meta",
        "model": "Muse Wonder Full (max)",
        "score": 46
      },
      {
        "company": "moonshot",
        "model": "Kimi K3.2 Flash (Max)",
        "score": 44
      },
      {
        "company": "minimax",
        "model": "MiniMax-M4 (Max)",
        "score": 43
      },
      {
        "company": "deepseek",
        "model": "DeepSeek V4.1 Flash 1214 (Max)",
        "score": 40
      },
      {
        "company": "qwen",
        "model": "Qwen4 Max",
        "score": 39
      },
      {
        "company": "subquadratic",
        "model": "SubQ Savant 1.5",
        "score": 38
      },
      {
        "company": "zhipu",
        "model": "GLM-5.4 (max)",
        "score": 37
      },
      {
        "company": "mistral",
        "model": "Mistral 5 Flash (Max)",
        "score": 37
      },
      {
        "company": "stepfun",
        "model": "Step 5",
        "score": 37
      },
      {
        "company": "amazon",
        "model": "Amazon Ergo",
        "score": 35
      },
      {
        "company": "xai",
        "model": "Grok 4.7 (xhigh)",
        "score": 34
      },
      {
        "company": "tencent",
        "model": "Tencent Hy4",
        "score": 32
      },
      {
        "company": "inclusionai",
        "model": "Ling 3.2 Flash",
        "score": 30
      },
      {
        "company": "thinking-machines",
        "model": "Inkling 2 Small",
        "score": 28
      },
      {
        "company": "xiaomi",
        "model": "MiMo-V2.6-Pro",
        "score": 27
      },
      {
        "company": "reflection",
        "model": "Beam 1.0",
        "score": 15
      },
      {
        "company": "nvidia",
        "model": "Nemotron 3.5 Super VL",
        "score": 13
      }
    ]
  };
  const kinds = { paper: '论文公开', release: '模型发布', preview: '预览发布', product: '产品上线', weights: '权重开放', announcement: '官方公告' };
  const themes = {
    '2018': '预训练研究', '2019': '规模与迁移学习', '2020': '少样本学习',
    '2021': '代码与图像生成', '2022': '对话产品与扩散模型', '2023': '主流模型系列',
    '2024': '多模态、开放权重与推理', '2025': '推理模型与工具调用', '2026': '多模态与智能体',
  };
  const source = (title, url) => ({ title, url });
  const oa = slug => source('OpenAI · 官方发布', `https://openai.com/index/${slug}/`);
  const an = slug => source('Anthropic · 官方发布', `https://www.anthropic.com/news/${slug}`);
  const ds = slug => source('DeepSeek · 官方发布日志', `https://api-docs.deepseek.com/news/${slug}/`);
  const qw = slug => source('Qwen · 官方博客', `https://qwenlm.github.io/blog/${slug}/`);
  const paper = id => source('原始论文 · arXiv', `https://arxiv.org/abs/${id}`);
  function event(id, date, name, company, kind, summary, tags, sources, milestone = false, details = '', dateNote = '') {
    return { id, date, name, company, kind, summary, tags, sources: Array.isArray(sources) ? sources : [sources], milestone, details, dateNote };
  }
  const releases = [
    {
      "id": "hunyuan-hy4-1-flash",
      "date": "2026-12-24",
      "name": "混元 Hy4.1 flash",
      "company": "tencent",
      "kind": "release",
      "summary": "混元 Hy4.1 flash 支持图文输入和 100 万 token 上下文，重点改进了文档处理、前端开发和电脑操作。",
      "details": "模型约有 2200 亿参数，每个 token 激活约 120 亿参数。腾讯同步开放了标准版和 INT4 量化版的权重，并在 WorkBuddy 中接入了电脑操作功能。",
      "dateNote": "按腾讯正式发布模型并开放权重的日期记录。",
      "tags": [
        "多模态",
        "编程",
        "开放权重"
      ],
      "milestone": false,
      "searchAliases": [
        "HY4.1-Flash",
        "Hunyuan 4.1 Flash",
        "混元 4.1 flash"
      ],
      "sources": [
        {
          "title": "腾讯混元 · 更新日志",
          "titleEn": "Tencent Hunyuan · Changelog",
          "url": "https://hunyuan.tencent.com/model/hy-model/update-log"
        },
        {
          "title": "腾讯 · 模型架构与评测",
          "titleEn": "Tencent · Architecture and evaluations",
          "url": "https://github.com/Tencent-Hunyuan/Hy4.1-flash"
        },
        {
          "title": "腾讯 · 模型权重",
          "titleEn": "Tencent · Model weights",
          "url": "https://huggingface.co/tencent/Hy4.1-flash"
        }
      ]
    },
    {
      "id": "minicpm-o-5-5",
      "date": "2026-12-23",
      "name": "MiniCPM-o 5.5",
      "company": "modelbest",
      "kind": "release",
      "summary": "对话时，MiniCPM-o 5.5 能一边听用户说话、观察画面，一边回答问题或调用工具。",
      "details": "这款全双工模型采用混合专家架构，总参数量为 350 亿，每个 token 激活约 30 亿参数。开发者可指定模型关注哪些画面变化，以及何时出声提醒。",
      "dateNote": "12 月 23 日发布模型并开放 API，权重计划另行发布。",
      "tags": [
        "实时语音",
        "多模态",
        "智能体"
      ],
      "milestone": false,
      "searchAliases": [
        "MiniCPM-o-5.5",
        "MiniCPM o 5.5"
      ],
      "sources": [
        {
          "title": "OpenBMB · 模型与 API",
          "titleEn": "OpenBMB · Model and API",
          "url": "https://github.com/OpenBMB/MiniCPM-o"
        },
        {
          "title": "IT之家 · 发布与权重计划交叉核验",
          "titleEn": "IT Home · Launch and weight release plans",
          "url": "https://www.ithome.com/1/046/442.htm"
        }
      ]
    },
    {
      "id": "openai-sound",
      "date": "2026-12-23",
      "name": "OpenAI Sound",
      "company": "openai",
      "kind": "release",
      "summary": "在 ChatGPT 和 Codex 中用文字描述场景和时间安排，生成音效、环境声、器乐或对白。",
      "details": "模型可按脚本生成多角色对白，并控制不同声音出现的时间。输入仅限文本，暂不支持编辑已有音频。",
      "dateNote": "采用 OpenAI 发布 Sound 系统卡的日期。",
      "tags": [
        "音频生成"
      ],
      "milestone": false,
      "searchAliases": [
        "ChatGPT Sound",
        "Codex Sound",
        "Sound"
      ],
      "sources": [
        {
          "title": "OpenAI · 系统卡",
          "titleEn": "OpenAI · System card",
          "url": "https://deploymentsafety.openai.com/sound/"
        },
        {
          "title": "OpenAI · 功能说明",
          "titleEn": "OpenAI · Usage guide",
          "url": "https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex"
        }
      ]
    },
    {
      "id": "gpt-ada",
      "date": "2026-12-21",
      "name": "GPT-Ada",
      "company": "openai",
      "kind": "preview",
      "summary": "GPT-Ada 是 OpenAI 通过 Voyager 计划向受邀企业开放的首个模型，已用于软件性能优化和芯片设计。",
      "details": "模型可接收文本、图像和音频，输出文本。首批合作伙伴用它优化已有程序，并验证芯片设计方案。",
      "dateNote": "按 OpenAI 公布 Voyager 计划和 GPT-Ada 系统卡补充说明的日期记录。首批预览仅限获邀企业。",
      "tags": [
        "多模态",
        "编程",
        "推理"
      ],
      "milestone": false,
      "searchAliases": [
        "GPT Ada",
        "Ada",
        "OpenAI Voyager",
        "Voyager"
      ],
      "sources": [
        {
          "title": "OpenAI · Voyager 计划",
          "titleEn": "OpenAI · Voyager program",
          "url": "https://openai.com/index/voyager/"
        },
        {
          "title": "OpenAI · GPT-Ada 系统卡补充说明",
          "titleEn": "OpenAI · GPT-Ada system card addendum",
          "url": "https://deploymentsafety.openai.com/gpt-ada/"
        }
      ]
    },
    {
      "id": "kling-4-5-preview",
      "date": "2026-12-14",
      "name": "Kling 4.5 Preview",
      "company": "kuaishou",
      "kind": "preview",
      "summary": "可灵 4.5 预览版可根据文字或图片一次生成最长 45 秒的视频，画面、对白、音乐和音效同步生成。",
      "details": "提示词可以指定镜头移动、人物动作、视角变化和对白出现的时间。订阅用户可优先体验。",
      "dateNote": "采用可灵版本记录中向订阅用户开放预览的日期。",
      "tags": [
        "视频生成",
        "原生音频"
      ],
      "milestone": false,
      "searchAliases": [
        "可灵 4.5",
        "可灵4.5预览版",
        "Kling 4.5"
      ],
      "sources": [
        {
          "title": "可灵 · 版本记录",
          "titleEn": "Kling · Release history",
          "url": "https://kling.ai/release-note/release-history?r=203"
        },
        {
          "title": "可灵 · 生成能力与时长",
          "titleEn": "Kling · Features and duration",
          "url": "https://kling.ai/feature/kling-4-5-preview"
        }
      ]
    },
    {
      "id": "kimi-k3-2-flash",
      "date": "2026-12-22",
      "name": "Kimi K3.2 Flash",
      "company": "moonshot",
      "kind": "release",
      "summary": "月之暗面首款 Flash 模型，支持 100 万 token 上下文，可结合图片和视频处理文档、编程和多步任务。",
      "details": "首批上线 Kimi Work、Kimi Code、网页版和移动端。国内 API 公布价为每百万 token 输入 2 元、输出 8 元，缓存命中输入 0.04 元。",
      "dateNote": "按北京时间记录产品上线日期。月之暗面计划在随后数周开放 API 和模型权重。",
      "tags": [
        "多模态",
        "长上下文",
        "智能体"
      ],
      "milestone": false,
      "searchAliases": [
        "Kimi K3.2-Flash",
        "Kimi-K3.2-Flash"
      ],
      "sources": [
        {
          "title": "Kimi · 模型与定价",
          "titleEn": "Kimi · Model and pricing",
          "url": "https://www.kimi.com/en/blog/kimi-k3-2-flash"
        },
        {
          "title": "新京报 · 上线与定价交叉核验",
          "titleEn": "The Beijing News · Rollout and pricing in China",
          "url": "https://www.bjnews.com.cn/detail/1797907032129153.html"
        }
      ]
    },
    {
      "id": "claude-opus-5-6",
      "date": "2026-12-21",
      "name": "Claude Opus 5.6",
      "company": "anthropic",
      "kind": "release",
      "summary": "Opus 5.6 改进了复杂编程和空间推理，可结合工程图、三维场景和长文档核对实现细节。",
      "details": "在跨文件修改代码时，模型会更深入地查阅资料并检查结果。支持 100 万 token 上下文，标准 API 费率与 Opus 5.5 相同。",
      "dateNote": "采用 Anthropic 联合发布公告的日期。",
      "tags": [
        "编程",
        "视觉理解",
        "推理"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Anthropic · 发布公告",
          "titleEn": "Anthropic · Announcement",
          "url": "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
        },
        {
          "title": "Claude · 型号规格",
          "titleEn": "Claude · Model specifications",
          "url": "https://platform.claude.com/docs/en/models/opus-5-6/overview"
        },
        {
          "title": "Anthropic · 系统卡",
          "titleEn": "Anthropic · System card",
          "url": "https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card"
        }
      ]
    },
    {
      "id": "claude-sonnet-5-6",
      "date": "2026-12-21",
      "name": "Claude Sonnet 5.6",
      "company": "anthropic",
      "kind": "release",
      "summary": "Sonnet 5.6 成为 Claude 免费版的默认模型，面向批量编程、文档处理和日常问答。",
      "details": "适合并行处理范围明确的任务，例如逐项修复缺陷、整理资料和起草文档。标准 API 每百万 token 输入 2 美元、输出 10 美元。",
      "dateNote": "采用 Anthropic 联合发布公告的日期。",
      "tags": [
        "编程",
        "知识工作"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Anthropic · 发布公告",
          "titleEn": "Anthropic · Announcement",
          "url": "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
        },
        {
          "title": "Claude · 型号规格",
          "titleEn": "Claude · Model specifications",
          "url": "https://platform.claude.com/docs/en/models/sonnet-5-6/overview"
        },
        {
          "title": "Anthropic · 系统卡",
          "titleEn": "Anthropic · System card",
          "url": "https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card"
        }
      ]
    },
    {
      "id": "subq-savant-1-5",
      "date": "2026-12-21",
      "name": "SubQ Savant 1.5",
      "company": "subquadratic",
      "kind": "preview",
      "summary": "SubQ Savant 1.5 保留 400 万 token 上下文，改进了跨文件编程和长任务中的工具调用。",
      "details": "可在同一请求中处理代码库、文档和图片，支持函数调用与结构化输出。开发者可通过 Subquadratic API 和 Vercel AI Gateway 使用。",
      "dateNote": "12 月 2 日推出初代 Savant。这里记录 1.5 版的发布，官方文档列为早期访问。",
      "tags": [
        "长上下文",
        "编程",
        "智能体"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Subquadratic · 版本说明",
          "titleEn": "Subquadratic · Release notes",
          "url": "https://subq.ai/subq-savant-1-5"
        },
        {
          "title": "Subquadratic · 规格与定价",
          "titleEn": "Subquadratic · Models and pricing",
          "url": "https://docs.subq.ai/using-the-api/models/"
        },
        {
          "title": "Vercel · AI Gateway 上线",
          "titleEn": "Vercel · AI Gateway availability",
          "url": "https://vercel.com/changelog/subq-savant-1-5-now-available-on-ai-gateway"
        }
      ]
    },
    {
      "id": "gpt-live-1-2",
      "date": "2026-12-18",
      "name": "GPT-Live-1.2",
      "company": "openai",
      "kind": "release",
      "summary": "在语音对话中实时理解摄像头画面，用户可以边操作边提问。",
      "details": "GPT-Live-1.2 在说话时仍能听到用户的声音，并根据画面变化调整回答。ChatGPT 的 iOS 和 Android 应用支持共享摄像头或屏幕。开发者可通过同一条 WebRTC 连接传输音频和视频。",
      "dateNote": "OpenAI 同日公布 ChatGPT 和 API 的视频输入功能。",
      "tags": [
        "实时语音",
        "多模态"
      ],
      "milestone": false,
      "searchAliases": [
        "GPT-Live-1.2 Quip",
        "ChatGPT Voice",
        "全双工视频",
        "full-duplex video"
      ],
      "sources": [
        {
          "title": "OpenAI · 发布公告",
          "titleEn": "OpenAI · Announcement",
          "url": "https://openai.com/index/introducing-gpt-live-1-2/"
        },
        {
          "title": "OpenAI · API 规格与价格",
          "titleEn": "OpenAI · API specifications and rates",
          "url": "https://developers.openai.com/api/docs/models/gpt-live-1.2"
        }
      ]
    },
    {
      "id": "gemini-helium",
      "date": "2026-12-18",
      "name": "Gemini Helium",
      "company": "google",
      "kind": "release",
      "summary": "面向高并发请求和并行智能体任务，可结合文档、图像、音频和视频生成文本。",
      "details": "Google 在 Gemini 4 Hydrogen 的基础上开发了 Helium。开发者可选择五档推理强度，让多个子智能体同时处理代码检查、资料整理等任务。",
      "dateNote": "以 Google AI Studio 和 Gemini API 正式开放的日期为准。",
      "tags": [
        "多模态",
        "智能体"
      ],
      "milestone": false,
      "searchAliases": [
        "gemini-helium",
        "谷歌 Helium"
      ],
      "sources": [
        {
          "title": "Google · Gemini Helium 发布",
          "titleEn": "Google · Introducing Gemini Helium",
          "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/"
        },
        {
          "title": "Google AI Studio · 正式开放记录",
          "titleEn": "Google AI Studio · General availability",
          "url": "https://aistudio.google.com/docs/changelog#12-18-2026"
        }
      ]
    },
    {
      "id": "muse-glimmer-1-5",
      "date": "2026-12-18",
      "name": "Muse Glimmer 1.5",
      "company": "meta",
      "kind": "weights",
      "summary": "Meta 为本地编程和智能体任务更新了 300 亿参数模型，加入视频输入，上下文扩展至约 100 万 token。",
      "details": "1.5 延续初代的文本解码器架构，更换视觉编码器和模型权重。Meta 同时提供全精度权重、两种量化版本和本地推理工具，可在个人电脑上运行。",
      "dateNote": "按 Meta 公布 1.5 版并开放权重的日期记录。",
      "tags": [
        "端侧部署",
        "编程",
        "智能体"
      ],
      "milestone": false,
      "searchAliases": [
        "Muse Glimmer 1.5 30B",
        "Muse-Glimmer-1.5-30B"
      ],
      "sources": [
        {
          "title": "Meta · Muse Glimmer 1.5 发布",
          "titleEn": "Meta · Muse Glimmer 1.5 release",
          "url": "https://research.meta.ai/blog/muse-glimmer-1-5"
        },
        {
          "title": "Meta · 1.5 版模型权重",
          "titleEn": "Meta · Version 1.5 weights",
          "url": "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B"
        }
      ]
    },
    {
      "id": "mistral-5",
      "date": "2026-12-17",
      "name": "Mistral 5 Nano / Flash",
      "company": "mistral",
      "kind": "preview",
      "summary": "Mistral 与 NVIDIA 联合预训练的两款混合专家模型，支持图文输入、工具调用和长文档处理。",
      "details": "Nano 面向高频、低延迟的推理请求，Flash 侧重编程和多步智能体任务。两款模型均由 Mistral 完成后训练，可通过 API 调用或下载权重自行部署。",
      "dateNote": "两款模型同日进入公开预览并开放权重。评测结果和 API 价格按型号分别列出。",
      "tags": [
        "编程",
        "智能体"
      ],
      "milestone": false,
      "searchAliases": [
        "Mistral 5 Nano",
        "Mistral 5 Flash",
        "mistral-5-0-nano",
        "mistral-5-0-flash",
        "NemoChonks"
      ],
      "sources": [
        {
          "title": "Mistral · 公开预览与模型规格",
          "titleEn": "Mistral · Public preview and specifications",
          "url": "https://docs.mistral.ai/resources/release-notes/2026-12-17-mistral-5-nano-and-flash-public-preview"
        },
        {
          "title": "Mistral · Nano 与 Flash",
          "titleEn": "Mistral · Nano and Flash",
          "url": "https://mistral.ai/news/mistral-5/"
        }
      ]
    },
    {
      "id": "muse-realtime-voice",
      "date": "2026-12-17",
      "name": "Muse Realtime Voice",
      "company": "meta",
      "kind": "release",
      "summary": "智能体可以一边与用户语音交谈，一边把需要较长时间的任务交给后台处理。",
      "details": "用户可在对话中随时插话。语音模型接收音频，返回语音和文字转录。后台的 Muse 文本模型或开发者自己的智能体负责执行任务，再把结果交回对话。",
      "dateNote": "按 Meta 对开发者开放语音 API 的日期记录。该模型此前已用于 Muse。",
      "tags": [
        "实时语音",
        "智能体"
      ],
      "milestone": false,
      "searchAliases": [
        "muse-realtime-voice-1.0",
        "语音对话",
        "speech to speech"
      ],
      "sources": [
        {
          "title": "Meta · 实时语音模型发布",
          "titleEn": "Meta · Introducing Muse Realtime Voice",
          "url": "https://research.meta.ai/blog/muse-realtime-voice"
        },
        {
          "title": "Meta · 语音 API",
          "titleEn": "Meta · Speech API",
          "url": "https://dev.meta.ai/docs/muse-realtime-voice"
        }
      ]
    },
    {
      "id": "inkling-interaction",
      "date": "2026-12-17",
      "name": "Inkling Interaction",
      "company": "thinking-machines",
      "kind": "release",
      "summary": "实时交互模型能在对话中观察视频、听取用户的补充说明，并调用工具完成操作。",
      "details": "模型以 200 毫秒为一个交互单元，持续决定何时聆听、回应或使用工具。用户可以一边展示屏幕，一边口头引导模型调整操作。",
      "dateNote": "在线演示于当天向公众开放。首批 API 仅面向合作伙伴，其他开发者可申请候补。",
      "tags": [
        "实时语音",
        "多模态",
        "智能体"
      ],
      "milestone": false,
      "searchAliases": [
        "Inkling 2 Interaction",
        "实时交互",
        "Thinking Machines Lab"
      ],
      "sources": [
        {
          "title": "Thinking Machines · 实时交互模型",
          "titleEn": "Thinking Machines · Introducing Inkling Interaction",
          "url": "https://thinkingmachines.ai/news/inkling-interaction/"
        }
      ]
    },
    {
      "id": "muse-glimmer",
      "date": "2026-08-10",
      "name": "Muse Glimmer",
      "company": "meta",
      "kind": "weights",
      "summary": "Meta 开放了面向个人电脑的 300 亿参数多模态模型，可在本地处理图文和调用工具。",
      "details": "初代 Glimmer 由 Muse Spark 蒸馏而来，支持在 Mac 或配备单张消费级显卡的电脑上运行。模型可结合截图和文字指令执行本地任务。",
      "dateNote": "首发名称为 Muse Glimmer，后续文档称为 Muse Glimmer 1.0。",
      "tags": [
        "端侧部署",
        "智能体"
      ],
      "milestone": false,
      "searchAliases": [
        "Muse Glimmer 1.0",
        "Muse Glimmer 30B"
      ],
      "sources": [
        {
          "title": "Meta · 初代 Muse Glimmer",
          "titleEn": "Meta · Introducing Muse Glimmer",
          "url": "https://research.meta.ai/blog/introducing-muse-glimmer-open-agentic-model"
        },
        {
          "title": "Meta · 两代 Glimmer 规格",
          "titleEn": "Meta · Glimmer version comparison",
          "url": "https://dev.meta.ai/docs/muse-glimmer"
        }
      ]
    },
    {
      "id": "hunyuan-image-3-5",
      "date": "2026-12-16",
      "name": "混元 Hy Image 3.5",
      "company": "tencent",
      "kind": "release",
      "summary": "可根据参考图生成成套图片，分多轮修改局部细节，保留主体和画面风格。",
      "details": "腾讯云提供文生图、参考图生图和多轮编辑。设计师可以从同一组素材制作不同尺寸的海报，也可以单独调整画面中的文字、构图和背景。",
      "dateNote": "混元博客将正式版发布日期标为 12 月 16 日，腾讯云当天已分别列出正式版和预览版。12 月 17 日媒体报道了对外发布的消息。",
      "tags": [
        "图像生成",
        "图像编辑"
      ],
      "milestone": false,
      "searchAliases": [
        "腾讯混元图像 3.5",
        "混元图像3.5",
        "Hy Image3.5",
        "Hunyuan Image 3.5",
        "hy-image-v3.5"
      ],
      "sources": [
        {
          "title": "腾讯云 · 混元图像正式版与预览版",
          "titleEn": "Tencent Cloud · Production and preview models",
          "url": "https://cloud.tencent.com/document/product/1823/130051"
        },
        {
          "title": "腾讯混元 · Hy Image3.5 正式版发布",
          "titleEn": "Tencent Hunyuan · Hy Image 3.5 release",
          "url": "https://hunyuan.tencent.com/blog"
        },
        {
          "title": "InfoQ · 发布日期交叉核验",
          "titleEn": "InfoQ · Public announcement date",
          "url": "https://www.infoq.cn/news/FtvUuyMoHeWqicIqL840"
        }
      ]
    },
    {
      "id": "gemini-live-1",
      "date": "2026-12-16",
      "name": "Gemini Live 1 / Live Duplex 1",
      "company": "google",
      "kind": "release",
      "summary": "Live 1 支持多语言实时语音对话。Duplex 1 能在说话时继续听用户讲话、看实时画面，随时回应插话。",
      "details": "Live 1 支持 70 多种语言和 2,000 多种预设声音，可在调用工具时口头说明进展。Duplex 1 是 Google 首款全双工音视频对话模型，能同时处理说话声和摄像头或屏幕画面，首发主要针对英语优化。",
      "dateNote": "两款模型同日在 Google AI Studio 开放。Live 1 正式可用，Duplex 1 通过 Live Interactions API 的 v1beta 版本提供。",
      "tags": [
        "实时语音",
        "多模态"
      ],
      "milestone": false,
      "searchAliases": [
        "Gemini Live Duplex 1",
        "gemini-live-duplex-1",
        "全双工",
        "full duplex"
      ],
      "sources": [
        {
          "title": "Google · 实时音视频对话模型",
          "titleEn": "Google · Real-time audio and video models",
          "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/"
        },
        {
          "title": "Google AI Studio · 发布状态",
          "titleEn": "Google AI Studio · Release status",
          "url": "https://aistudio.google.com/docs/changelog#12-16-2026"
        }
      ]
    },
    {
      "id": "gemini-titanium",
      "date": "2026-12-16",
      "name": "Gemini Titanium",
      "company": "google",
      "kind": "release",
      "summary": "面向网络防御的专用模型，帮助安全团队分析告警、调查事件和评估风险。",
      "details": "Google 将 Titanium 纳入 Fairwind 计划的 Beacon 级别，供通过额外审核的合作伙伴使用。Google 内部部分团队也开始使用该模型保护线上服务。",
      "dateNote": "按 Google 公布模型并向合资格伙伴开放的日期记录。首发仅限获批用户。",
      "tags": [
        "网络安全"
      ],
      "milestone": false,
      "searchAliases": [
        "谷歌 Titanium",
        "Fairwind Beacon",
        "cyber defense"
      ],
      "sources": [
        {
          "title": "Google · Gemini Titanium 与有限开放范围",
          "titleEn": "Google · Gemini Titanium and restricted access",
          "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/"
        }
      ]
    },
    {
      "id": "hydra-1-flash",
      "date": "2026-12-16",
      "name": "Perplexity Hydra 1 Flash",
      "company": "perplexity",
      "kind": "weights",
      "summary": "面向网络资料研究的开放权重模型，可由多个智能体分头检索、共享线索并核对证据。",
      "details": "Perplexity 在 GLM-5.3-Flash 基础上进行强化学习后训练。多个智能体使用相同的模型权重，通过共享消息板交换中间结果。Vals AI 另行评测了单智能体配置。",
      "dateNote": "按 Perplexity 发布技术报告和模型权重的日期记录。许可证为 MIT。",
      "tags": [
        "多智能体",
        "推理"
      ],
      "milestone": false,
      "searchAliases": [
        "Hydra 1 Flash",
        "perplexity/hydra-1-flash",
        "深度研究",
        "multi-agent research"
      ],
      "sources": [
        {
          "title": "Perplexity · 模型卡与开放权重",
          "titleEn": "Perplexity · Model card and weights",
          "url": "https://huggingface.co/perplexity-ai/hydra-1-flash"
        },
        {
          "title": "Perplexity · Agent API 型号与费率",
          "titleEn": "Perplexity · Agent API models and pricing",
          "url": "https://docs.perplexity.ai/docs/agent-api/models"
        },
        {
          "title": "Vals AI · 独立评测与发布日期交叉核验",
          "titleEn": "Vals AI · Independent evaluation and release date",
          "url": "https://www.vals.ai/models/perplexity_hydra-1-flash"
        }
      ]
    },
    {
      "id": "gemini-transcribe-1",
      "date": "2026-12-10",
      "name": "Gemini Transcribe 1 / Transcribe Live 1",
      "company": "google",
      "kind": "release",
      "summary": "Transcribe 1 可为长录音生成带时间戳的文字，Transcribe Live 1 可在通话过程中实时转写。",
      "details": "批量版单次可转写最长 8 小时的录音，提供逐词时间戳。录音短于 15 分钟时可区分最多 8 位说话人。两款模型均可添加自定义词汇，帮助识别人名和专业术语。",
      "dateNote": "两款语音识别模型同日在 Google AI Studio 和 Gemini API 开放。",
      "tags": [
        "语音识别"
      ],
      "milestone": false,
      "searchAliases": [
        "Gemini Transcribe Live 1",
        "gemini-transcribe-live-1",
        "批量转写",
        "实时转写",
        "streaming transcription"
      ],
      "sources": [
        {
          "title": "Google · 批量和流式语音识别",
          "titleEn": "Google · Batch and streaming transcription",
          "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/"
        },
        {
          "title": "Artificial Analysis · 非流式转写评测交叉核验",
          "titleEn": "Artificial Analysis · Non-streaming speech recognition",
          "url": "https://artificialanalysis.ai/speech-to-text/non-streaming/"
        }
      ]
    },
    {
      "id": "seedance-2-6",
      "date": "2026-12-16",
      "name": "Seedance 2.6",
      "company": "bytedance",
      "kind": "announcement",
      "summary": "支持按参考素材生成、编辑和续写视频，改善快速运动时的画面稳定性和镜头之间的连贯性。",
      "details": "字节跳动在火山引擎 FORCE 大会上公布旗舰版和 Flash 版，演示了武打场景中的人物动作、镜头调度与特效衔接。",
      "dateNote": "采用大会公布日期。会上预告了后续 API 开放计划。",
      "tags": [
        "视频生成",
        "多模态"
      ],
      "milestone": false,
      "searchAliases": [
        "Seedance 2.6 Flash",
        "豆包视频生成 2.6"
      ],
      "rankingAliases": [
        "豆包视频生成 2.6"
      ],
      "sources": [
        {
          "title": "新华财经 · 火山引擎 FORCE 大会",
          "titleEn": "Xinhua Finance · Volcengine FORCE conference",
          "url": "https://www.cnfin.com/gs-lb/detail/20261216/4509979_1.html"
        },
        {
          "title": "IT之家 · 版本与开放计划交叉核验",
          "titleEn": "IT Home · Editions and API rollout",
          "url": "https://www.ithome.com/1/042/676.htm"
        }
      ]
    },
    {
      "id": "seed-world-1-0-preview",
      "date": "2026-12-16",
      "name": "Seed-World 1.0 Preview",
      "company": "bytedance",
      "kind": "preview",
      "summary": "从图片构建可交互的世界，用户可用键鼠探索场景，也可以输入指令或拖动物体改变环境。",
      "details": "模型实时生成画面与声音，并记住用户对物体位置、场景布局等状态的修改。火山方舟向获邀客户提供预览接口。",
      "dateNote": "采用大会公开展示日期。火山方舟的 261215 快照为邀请测试版。",
      "tags": [
        "世界模型",
        "实时交互"
      ],
      "milestone": false,
      "searchAliases": [
        "Doubao-Seed-World-1-0-preview-261215",
        "豆包世界模型",
        "Seed World"
      ],
      "sources": [
        {
          "title": "火山方舟 · 模型发布公告",
          "titleEn": "Volcengine · Model release notes",
          "url": "https://console.volcengine.com/ark/region%3Acn-beijing/docs/model-release-announcement"
        },
        {
          "title": "新华财经 · 火山引擎 FORCE 大会",
          "titleEn": "Xinhua Finance · Volcengine FORCE conference",
          "url": "https://www.cnfin.com/gs-lb/detail/20261216/4509979_1.html"
        }
      ]
    },
    {
      "id": "seed-2-2-turbo",
      "date": "2026-12-16",
      "name": "豆包 Seed 2.2 Turbo",
      "company": "bytedance",
      "kind": "release",
      "summary": "支持音频、视频、图像和文字输入，可规划任务、调用工具，完成资料检索、数据分析和长文档写作。",
      "details": "火山方舟提供独立的 Turbo 接口，支持结构化输出和分档调节推理强度。处理长文档时，模型回答与思维链共用输出额度。",
      "dateNote": "12 月 14 日豆包工作推出 2.2 预览版。Turbo 的接口快照标为 261215，12 月 16 日在 FORCE 大会发布。",
      "tags": [
        "多模态",
        "工具使用"
      ],
      "milestone": false,
      "searchAliases": [
        "doubao-seed-2-2-turbo-261215",
        "Doubao Seed 2.2 Turbo"
      ],
      "sources": [
        {
          "title": "火山方舟 · 模型发布公告",
          "titleEn": "Volcengine · Model release notes",
          "url": "https://console.volcengine.com/ark/region%3Acn-beijing/docs/model-release-announcement"
        },
        {
          "title": "新华财经 · 火山引擎 FORCE 大会",
          "titleEn": "Xinhua Finance · Volcengine FORCE conference",
          "url": "https://www.cnfin.com/gs-lb/detail/20261216/4509979_1.html"
        }
      ]
    },
    {
      "id": "lyria-4",
      "date": "2026-12-15",
      "name": "Lyria 4",
      "company": "google",
      "kind": "release",
      "summary": "可从哼唱、鼓点或已有录音开始创作歌曲，单独重写某一段或替换一件乐器。",
      "details": "模型先规划曲目结构，再生成音乐。创作者可以保留满意的人声与编曲，只修改选中的部分。首批入口包括 Google Flow Music、Google AI Studio 和 Gemini API。",
      "dateNote": "采用 Google 公布模型并开始分批开放的日期。",
      "tags": [
        "音频生成"
      ],
      "milestone": false,
      "searchAliases": [
        "Google Lyria 4",
        "音乐生成"
      ],
      "sources": [
        {
          "title": "Google DeepMind · Lyria 4",
          "titleEn": "Google DeepMind · Lyria 4",
          "url": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/"
        },
        {
          "title": "Google · Flow Music",
          "titleEn": "Google · Flow Music",
          "url": "https://blog.google/innovation-and-ai/models-and-research/google-labs/introducing-lyria-4/"
        }
      ]
    },
    {
      "id": "gemini-decision-2",
      "date": "2026-12-15",
      "name": "Gemini Decision 2",
      "company": "google",
      "kind": "release",
      "summary": "一次处理多道选择题，直接返回各选项的概率，适合批量分类、内容审核与信息筛选。",
      "details": "同一份文字、图像、音频、视频或 PDF 可以搭配多组预设问题。Gemini Decisions API 按输入计费，每百万输入 token 为 0.10 美元，选项概率不收输出费用。",
      "dateNote": "采用 Google 宣布开放 Gemini Decisions API 的日期。企业版同期进入公开预览。",
      "tags": [
        "决策",
        "多模态"
      ],
      "milestone": false,
      "searchAliases": [
        "Gemini Decisions API",
        "决策模型"
      ],
      "sources": [
        {
          "title": "Google · Gemini Decision 2",
          "titleEn": "Google · Gemini Decision 2",
          "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/"
        },
        {
          "title": "Artificial Analysis · 决策专项评测",
          "titleEn": "Artificial Analysis · Decision Index",
          "url": "https://artificialanalysis.ai/decision-models/gemini-decision-2"
        }
      ]
    },
    {
      "id": "muse-image-2",
      "date": "2026-12-15",
      "name": "Muse Image 2",
      "company": "meta",
      "kind": "release",
      "summary": "可结合多张参考图生成图片，也能按文字指令局部修改画面。",
      "details": "用户可以分别指定人物、构图和风格的参考图。多轮编辑时可把上一次的结果作为输入，只调整选定的细节。",
      "dateNote": "12 月 15 日向 Meta Model API 和 Muse Code 开放。Meta 于次日公布消费端应用的更新。",
      "tags": [
        "图像生成",
        "图像编辑"
      ],
      "milestone": false,
      "searchAliases": [
        "muse-image-2.0"
      ],
      "sources": [
        {
          "title": "Meta · 开发者公告",
          "titleEn": "Meta · Developer announcement",
          "url": "https://dev.meta.ai/resources/blog/build-with-muse-image-2-and-muse-video-2"
        },
        {
          "title": "Meta · 图像模型卡",
          "titleEn": "Meta · Image model card",
          "url": "https://dev.meta.ai/models/muse-image"
        },
        {
          "title": "Meta · 应用更新",
          "titleEn": "Meta · App updates",
          "url": "https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/"
        }
      ]
    },
    {
      "id": "muse-video-2",
      "date": "2026-12-15",
      "name": "Muse Video 2",
      "company": "meta",
      "kind": "release",
      "summary": "根据文字、图片、视频和音频参考素材生成 4 至 30 秒的 720p 有声视频。",
      "details": "创作者可以沿用参考素材中的人物、产品或风格，在多轮编辑中调整动作、镜头和声音。",
      "dateNote": "12 月 15 日向 Meta Model API 和 Muse Code 开放。12 月 16 日，Meta 公布 Instagram、Edits 和 WhatsApp 等应用的更新。",
      "tags": [
        "视频生成",
        "多模态"
      ],
      "milestone": false,
      "searchAliases": [
        "Muse Video 2.0",
        "Meta Muse Video"
      ],
      "sources": [
        {
          "title": "Meta · 开发者公告",
          "titleEn": "Meta · Developer announcement",
          "url": "https://dev.meta.ai/resources/blog/build-with-muse-image-2-and-muse-video-2"
        },
        {
          "title": "Meta · 视频模型卡",
          "titleEn": "Meta · Video model card",
          "url": "https://dev.meta.ai/models/muse-video"
        },
        {
          "title": "Meta · 应用更新",
          "titleEn": "Meta · App updates",
          "url": "https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/"
        }
      ]
    },
    {
      "id": "pixverse-v7",
      "date": "2026-12-15",
      "name": "PixVerse V7",
      "company": "aisphere",
      "kind": "release",
      "summary": "可组合图片、视频和音频生成有声视频，按 0.1 秒的精度安排转场、动作和对白。",
      "details": "创作者可以在提示词里用时间戳指定何时切换镜头或播放音乐。发布时开放测试的长视频模式可一次生成最长 60 秒的有声视频，最多包含 40 个镜头。",
      "dateNote": "12 月 15 日发布当天，V7 在 Artificial Analysis 文生视频和图生视频盲评中的排名区间均为第 1 至第 2 名。",
      "tags": [
        "视频生成",
        "多模态"
      ],
      "milestone": false,
      "searchAliases": [
        "PixVerse 7",
        "PixVerseV7",
        "爱诗 V7"
      ],
      "sources": [
        {
          "title": "PixVerse · V7 发布公告",
          "titleEn": "PixVerse · V7 launch",
          "url": "https://pixverse.ai/en/blog/pixverse-unveils-v7"
        },
        {
          "title": "第一财经 · 长视频测试交叉核验",
          "titleEn": "Yicai · Long video beta",
          "url": "https://www.yicai.com/brief/103483302.html"
        },
        {
          "title": "Artificial Analysis · 文生视频",
          "titleEn": "Artificial Analysis · Text to video",
          "url": "https://artificialanalysis.ai/video/leaderboard/text-to-video"
        },
        {
          "title": "Artificial Analysis · 图生视频",
          "titleEn": "Artificial Analysis · Image to video",
          "url": "https://artificialanalysis.ai/video/leaderboard/image-to-video"
        }
      ]
    },
    {
      "id": "seed3d-3-0",
      "date": "2026-12-14",
      "name": "Seed3D 3.0",
      "company": "bytedance",
      "kind": "release",
      "summary": "根据 1 至 6 张不同视角的参考图生成三维模型，支持单独精修部件。",
      "details": "侧面和背面的照片可补充正面图看不到的结构。五档几何精度适用于快速预览和精细建模，最高可达 4K。纹理贴图可选 4K 或 8K。",
      "dateNote": "采用字节跳动 Seed 团队发布 3.0 的日期。",
      "tags": [
        "3D 生成"
      ],
      "milestone": false,
      "searchAliases": [
        "Seed 3D 3.0",
        "Seed3D 3",
        "字节 3D"
      ],
      "sources": [
        {
          "title": "字节跳动 Seed · Seed3D 3.0 发布",
          "titleEn": "ByteDance Seed · Seed3D 3.0 release",
          "url": "https://seed.bytedance.com/zh/blog/introducing-seed3d-3-0-finer-detail-more-control"
        },
        {
          "title": "字节跳动 Seed · 多视角生成示例",
          "titleEn": "ByteDance Seed · Multi-view examples",
          "url": "https://seed.bytedance.com/zh/seed3d_3_0"
        }
      ]
    },
    {
      "id": "deepseek-v4-1-flash-1214",
      "date": "2026-12-14",
      "name": "DeepSeek-V4.1-Flash-1214",
      "company": "deepseek",
      "kind": "release",
      "summary": "1214 版支持并行调用工具，缩短多步任务中的等待时间，也能在授权后持续操作电脑。",
      "details": "DeepSeek 使用 NVIDIA GPU 和昇腾 950DT 联合训练这一版本。据 DeepSeek 报告，1214 版在 OSWorld v2.1 官方无网子集（82 题）上得分为 83.3。网页、App 和 deepseek-flash API 同步切换至 1214 版，API 价格不变。",
      "dateNote": "采用 DeepSeek 公布 1214 版权重和更新服务的日期。V4.1 Flash 首次发布于 9 月 10 日。",
      "tags": [
        "智能体",
        "编程"
      ],
      "milestone": false,
      "searchAliases": [
        "DeepSeek V4.1 Flash 1214",
        "deepseek-flash"
      ],
      "sources": [
        {
          "title": "DeepSeek · 1214 版更新与测试结果",
          "titleEn": "DeepSeek · 1214 release and evaluations",
          "url": "https://api-docs.deepseek.com/zh-cn/updates/"
        },
        {
          "title": "DeepSeek · 模型卡与权重",
          "titleEn": "DeepSeek · Model card and weights",
          "url": "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214"
        }
      ]
    },
    {
      "id": "seed-2-2-preview",
      "date": "2026-12-14",
      "name": "豆包 Seed 2.2 Preview",
      "company": "bytedance",
      "kind": "preview",
      "summary": "豆包工作上线 Seed 2.2 预览版，新增音频输入，支持结合多种素材完成编程和多步任务。",
      "details": "用户可在豆包工作的模型菜单中选择「豆包 2.2 Preview」。本次更新涉及游戏开发、用代码制作视频和 3D 建模。",
      "dateNote": "按豆包工作上线预览版的日期记录。",
      "tags": [
        "多模态",
        "智能体",
        "编程"
      ],
      "milestone": false,
      "searchAliases": [
        "Doubao Seed 2.2 Preview",
        "豆包 2.2 Preview",
        "豆包2.2",
        "Seed2.2"
      ],
      "sources": [
        {
          "title": "豆包工作 · 预览版公告（IT之家转载）",
          "titleEn": "Doubao Work · Preview announcement via IT Home",
          "url": "https://www.ithome.com/1/041/678.htm"
        },
        {
          "title": "DoNews · 上线日期交叉核验",
          "titleEn": "DoNews · Release date cross-check",
          "url": "https://www.donews.com/news/detail/8/6799788.html"
        }
      ]
    },
    {
      "id": "gpt-6-3-astra",
      "date": "2026-12-11",
      "name": "GPT-6.3 Astra",
      "company": "openai",
      "kind": "release",
      "summary": "GPT-6.3 Astra 可直接接收音频，也能调用视频理解工具，结合录屏、文档和代码完成多步任务。",
      "details": "在 Responses API 中，模型可以在多次工具调用之间延续推理。上下文共 1,050,000 token，单次输入最多 922,000 token，输出最多 128,000 token。视频通过工具读取。",
      "dateNote": "采用 OpenAI 发布公告与系统卡的日期。",
      "tags": [
        "多模态",
        "推理"
      ],
      "milestone": false,
      "searchAliases": [
        "GPT 6.3",
        "gpt-6.3-astra"
      ],
      "sources": [
        {
          "title": "OpenAI · 发布公告",
          "titleEn": "OpenAI · Announcement",
          "url": "https://openai.com/index/introducing-gpt-6-3-astra/"
        },
        {
          "title": "OpenAI · 系统卡",
          "titleEn": "OpenAI · System card",
          "url": "https://deploymentsafety.openai.com/gpt-6-3-astra"
        },
        {
          "title": "接口规格与定价",
          "titleEn": "API specifications and pricing",
          "url": "https://developers.openai.com/api/docs/models/gpt-6.3-astra"
        }
      ]
    },
    {
      "id": "nano-banana-3",
      "date": "2026-12-08",
      "name": "Nano Banana 3",
      "company": "google",
      "kind": "release",
      "summary": "Google 推出支持对象级编辑的图像模型，可拆分图层、生成透明背景，并在多轮修改中保留画面其他部分。",
      "details": "用户可以指定需要修改的物体，逐层调整画面。模型上线 Gemini 和 Google AI Studio，API 支持文字、图像和视频输入，输出图像与文本。",
      "dateNote": "采用 Google 首次公布第三代模型的日期。",
      "tags": [
        "图像生成",
        "图像编辑"
      ],
      "milestone": false,
      "searchAliases": [
        "Gemini Nano Banana 3",
        "gemini-nano-banana-3",
        "纳米香蕉 3"
      ],
      "sources": [
        {
          "title": "Google · 发布公告",
          "titleEn": "Google · Announcement",
          "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/"
        },
        {
          "title": "接口规格与定价",
          "titleEn": "API specifications and pricing",
          "url": "https://aistudio.google.com/docs/models/gemini-nano-banana-3"
        },
        {
          "title": "Arena · 图像评测更新",
          "titleEn": "Arena · Image evaluation updates",
          "url": "https://arena.ai/company/leaderboard-changelog"
        }
      ]
    },
    {
      "id": "muse-ember-1-1",
      "date": "2026-12-07",
      "name": "Muse Ember 1.1",
      "company": "meta",
      "kind": "release",
      "summary": "Meta 更新轻量多模态模型，用于编程、长文档处理和连续调用工具的任务。",
      "details": "模型通过稀疏注意力处理长输入，常规价格较 1.0 下调 30%，长上下文沿用同一费率。Meta Model API 与 Muse Code 提供该版本。",
      "dateNote": "采用 Meta 开发者公告日期，12 月 8 日开始的免费试用另计。",
      "tags": [
        "多模态",
        "智能体"
      ],
      "milestone": false,
      "searchAliases": [
        "muse-ember-1.1"
      ],
      "sources": [
        {
          "title": "Meta · 发布与定价",
          "titleEn": "Meta · Release and pricing",
          "url": "https://dev.meta.ai/resources/blog/build-with-muse-ember-1-1"
        },
        {
          "title": "Artificial Analysis · 型号与评测",
          "titleEn": "Artificial Analysis · Model evaluation",
          "url": "https://artificialanalysis.ai/models/muse-ember-1-1"
        }
      ]
    },
    {
      "id": "gpt-live-1-1",
      "date": "2026-10-15",
      "name": "GPT-Live-1.1 / Quip",
      "company": "openai",
      "kind": "release",
      "summary": "OpenAI 更新 ChatGPT 语音模型，改善多语言发音和指令遵循。",
      "details": "GPT-Live-1.1 和 GPT-Live-1.1 Quip 分别接替 GPT-Live-1 和 mini。API 版本也改进了语音还原和多语言对话。",
      "dateNote": "采用 OpenAI 系统卡的发布日期。",
      "tags": [
        "实时语音",
        "多模态"
      ],
      "milestone": false,
      "searchAliases": [
        "GPT-Live-1.1 Quip"
      ],
      "sources": [
        {
          "title": "OpenAI · 1.1 系统卡",
          "titleEn": "OpenAI · 1.1 system card",
          "url": "https://deploymentsafety.openai.com/gpt-live-1-1/change-log"
        }
      ]
    },
    {
      "id": "gpt-live-1",
      "date": "2026-07-08",
      "name": "GPT-Live-1 / mini",
      "company": "openai",
      "kind": "release",
      "summary": "OpenAI 推出面向 ChatGPT 实时对话的语音模型，分别为付费和免费用户提供默认语音体验。",
      "details": "GPT-Live-1 面向付费用户，GPT-Live-1 mini 面向免费用户。模型在对话中直接处理语音输入与输出，支持自然的轮流发言。",
      "dateNote": "记录 ChatGPT 语音模型的发布，日期取自系统卡。",
      "tags": [
        "多模态",
        "实时语音"
      ],
      "milestone": false,
      "searchAliases": [
        "GPT-Live-1 mini",
        "ChatGPT Voice",
        "ChatGPT 语音"
      ],
      "sources": [
        {
          "title": "OpenAI · 系统卡",
          "titleEn": "OpenAI · System card",
          "url": "https://deploymentsafety.openai.com/gpt-live"
        }
      ]
    },
    {
      "id": "nano-banana",
      "date": "2025-08-26",
      "name": "Gemini 2.5 Flash Image（Nano Banana）",
      "company": "google",
      "kind": "release",
      "summary": "Google 在 Gemini 中推出 Nano Banana，能融合多张参考图，并在连续编辑中保留人物和物体的外观。",
      "details": "用户可以通过对话替换背景、调整造型或组合场景。Google 后来披露，用户在 Gemini 中用该模型生成了超过 50 亿张图像，并将编辑能力扩展至搜索与相册等产品。",
      "dateNote": "以 Gemini 应用首次发布该图像编辑模型的日期为准。",
      "tags": [
        "图像生成",
        "图像编辑"
      ],
      "milestone": true,
      "searchAliases": [
        "Nano Banana",
        "gemini-2.5-flash-image",
        "纳米香蕉"
      ],
      "sources": [
        {
          "title": "Google · 发布公告",
          "titleEn": "Google · Announcement",
          "url": "https://blog.google/products-and-platforms/products/gemini/updated-image-editing-model/"
        },
        {
          "title": "Google · 产品接入与使用量",
          "titleEn": "Google · Adoption and integrations",
          "url": "https://blog.google/innovation-and-ai/products/nano-banana-google-products/"
        },
        {
          "title": "接口规格与定价",
          "titleEn": "API specifications and pricing",
          "url": "https://aistudio.google.com/docs/models/gemini-2.5-flash-image"
        }
      ]
    },
    {
      "id": "happywan",
      "date": "2026-12-07",
      "name": "HappyWan",
      "company": "qwen",
      "kind": "release",
      "summary": "阿里巴巴推出视频生成模型 HappyWan，一次可生成最长 45 秒的视频，最多可参考 70 份图像、视频和音频素材。",
      "details": "标准版和速度更快的 Prime 均支持文生视频、首尾帧控制、局部编辑和视频续写。输出分辨率最高为 1080p，可生成对白和配乐。",
      "dateNote": "采用阿里云国际站记录的 12 月 7 日 API 发布日期。标准版与 Prime 同日上线。",
      "tags": [
        "视频生成",
        "多模态"
      ],
      "milestone": false,
      "searchAliases": [
        "HappyWan Prime",
        "Happy Wan",
        "阿里万相"
      ],
      "sources": [
        {
          "title": "阿里云 · 模型发布记录",
          "titleEn": "Alibaba Cloud · Model releases",
          "url": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models"
        },
        {
          "title": "阿里巴巴 · HappyWan 项目",
          "titleEn": "Alibaba · HappyWan project",
          "url": "https://github.com/AlibabaCloud-Official/HappyWan"
        },
        {
          "title": "千问云 · 标准版",
          "titleEn": "QwenCloud · Standard model",
          "url": "https://docs.qwencloud.com/models/happywan"
        },
        {
          "title": "千问云 · Prime",
          "titleEn": "QwenCloud · Prime model",
          "url": "https://docs.qwencloud.com/models/happywan-prime"
        }
      ]
    },
    {
      "id": "qwen-4-35b-a3b",
      "date": "2026-12-04",
      "name": "Qwen4-35B-A3B",
      "company": "qwen",
      "kind": "weights",
      "summary": "Qwen4 系列首次开放权重。模型可在本地处理文本、图像和视频，原生上下文为 1,048,576 个 token。",
      "details": "语言模型主体为 350 亿参数，每个 token 激活约 30 亿参数。模型卡另列出 200 亿参数的 n-gram 嵌入和 20 亿参数的多 token 预测模块。发布时已支持 Transformers、llama.cpp、vLLM 和 SGLang。",
      "dateNote": "12 月 4 日，千问团队公布模型并以 Apache 2.0 许可发布权重。",
      "tags": [
        "多模态",
        "混合专家"
      ],
      "milestone": false,
      "searchAliases": [
        "Qwen 4 35B A3B",
        "千问4",
        "Qwen4 35B"
      ],
      "sources": [
        {
          "title": "千问 · 发布记录",
          "titleEn": "Qwen · Release history",
          "url": "https://github.com/QwenLM/Qwen4"
        },
        {
          "title": "千问 · 模型卡及权重",
          "titleEn": "Qwen · Model card and weights",
          "url": "https://huggingface.co/Qwen/Qwen4-35B-A3B"
        },
        {
          "title": "千问云 · API 规格与价格",
          "titleEn": "QwenCloud · API specifications and rates",
          "url": "https://docs.qwencloud.com/models/qwen4-35b-a3b"
        }
      ]
    },
    {
      "id": "minimax-m4",
      "date": "2026-12-03",
      "name": "MiniMax M4",
      "company": "minimax",
      "kind": "release",
      "summary": "MiniMax 发布原生多模态推理模型 M4，用于跨文档分析、编程和需要多步工具调用的任务。",
      "details": "M4 采用混合专家架构，共 2.74 万亿参数，每个 token 激活 660 亿参数，上下文为 100 万 token。训练团队随后发表 Forge V2.0 的技术说明，介绍用于 M4 的大规模强化学习系统。",
      "dateNote": "按 12 月 3 日 API 开放时间记录。团队计划另行发布权重。",
      "tags": [
        "多模态",
        "推理",
        "编程"
      ],
      "milestone": false,
      "searchAliases": [
        "MiniMax-M4",
        "稀宇 M4"
      ],
      "sources": [
        {
          "title": "MiniMax · 发布公告",
          "titleEn": "MiniMax · Launch",
          "url": "https://www.minimax.io/blog/m4"
        },
        {
          "title": "MiniMax · 官方仓库与权重计划",
          "titleEn": "MiniMax · Repository and weight availability",
          "url": "https://github.com/MiniMax-AI/MiniMax-M4"
        },
        {
          "title": "MiniMax · Forge V2.0 训练系统",
          "titleEn": "MiniMax · Forge V2.0 training system",
          "url": "https://www.minimax.io/blog/forge-v2"
        },
        {
          "title": "MiniMax · M4 技术报告",
          "titleEn": "MiniMax · M4 technical report",
          "url": "https://arxiv.org/abs/2612.11484"
        }
      ]
    },
    {
      "id": "medgemma-2",
      "date": "2026-12-03",
      "name": "MedGemma 2",
      "company": "google",
      "kind": "weights",
      "summary": "Google 开放两款面向医疗研发的多模态模型，可在本地分析医学图像和长病历，并调用外部工具。",
      "details": "E4B 可直接处理语音，适用于端侧部署。26B-A4B 采用混合专家架构，面向本地服务器。Google 在两个型号上均验证了 128K 上下文，26B 的架构上限为 256K。",
      "dateNote": "采用 Google Research 公布 MedGemma 2 并提供模型权重的日期。",
      "tags": [
        "多模态",
        "工具使用"
      ],
      "milestone": false,
      "searchAliases": [
        "MedGemma 2 E4B",
        "MedGemma 2 26B-A4B",
        "医疗模型"
      ],
      "sources": [
        {
          "title": "Google Research · MedGemma 2 发布",
          "titleEn": "Google Research · MedGemma 2 launch",
          "url": "https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/"
        },
        {
          "title": "Google · E4B 模型卡",
          "titleEn": "Google · E4B model card",
          "url": "https://huggingface.co/google/medgemma-2-E4B-it"
        },
        {
          "title": "Google · 26B-A4B 模型卡",
          "titleEn": "Google · 26B-A4B model card",
          "url": "https://huggingface.co/google/medgemma-2-26B-A4B-it"
        }
      ]
    },
    {
      "id": "mai-transcribe-2-5",
      "date": "2026-12-03",
      "name": "MAI-Transcribe-2.5",
      "company": "microsoft",
      "kind": "preview",
      "summary": "微软开放 65 种语言的语音转写模型，可区分说话人、标记逐词时间，并按用户提供的词表识别专有名词。",
      "details": "单次请求可指定最多 1 万个关键词。截至 12 月 6 日，Artificial Analysis 非流式转写榜记录的词错误率为 1.95%，与同表的 Scribe v3 相同。",
      "dateNote": "12 月 3 日进入 Microsoft Foundry 公共预览。",
      "tags": [
        "语音识别",
        "多语言"
      ],
      "milestone": false,
      "searchAliases": [
        "MAI Transcribe 2.5",
        "Microsoft ASR",
        "微软语音转写"
      ],
      "sources": [
        {
          "title": "Microsoft AI · 模型发布",
          "titleEn": "Microsoft AI · Model launch",
          "url": "https://microsoft.ai/news/mai-transcribe-2-5/"
        },
        {
          "title": "Microsoft Foundry · 公共预览与定价",
          "titleEn": "Microsoft Foundry · Public preview and pricing",
          "url": "https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/mai-transcribe-2-5-1-on-multilingual-accuracy-and-speed-at-0-10-per-hour-of-audi/4578746"
        },
        {
          "title": "Artificial Analysis · 非流式语音转写",
          "titleEn": "Artificial Analysis · Non-streaming speech recognition",
          "url": "https://artificialanalysis.ai/speech-to-text/non-streaming"
        }
      ]
    },
    {
      "id": "gemini-4-live",
      "date": "2026-12-02",
      "name": "Gemini 4 Live / Live Translate",
      "company": "google",
      "kind": "release",
      "summary": "Google 同日推出实时语音对话和语音翻译两款模型，分别面向 Gemini Live 对话和跨语言交流。",
      "details": "Live 可同时理解语音、文字与画面，Live Translate 面向 70 多种语言的口语翻译。两款模型均支持 128K 输入，Google 分别公布了其能力与输入方式。",
      "dateNote": "按 Google 同时发布两个型号的日期合并记录。",
      "tags": [
        "实时语音",
        "多语言"
      ],
      "milestone": false,
      "searchAliases": [
        "Gemini 4 Live Translate",
        "Google Translate",
        "Gemini Live"
      ],
      "sources": [
        {
          "title": "Google · 发布与产品接入",
          "titleEn": "Google · Launch and product rollout",
          "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/"
        },
        {
          "title": "Google DeepMind · 模型卡",
          "titleEn": "Google DeepMind · Model cards",
          "url": "https://deepmind.google/models/model-cards/gemini-4-audio/"
        }
      ]
    },
    {
      "id": "seed-tts-3-0",
      "date": "2026-12-01",
      "name": "Seed TTS 3.0",
      "company": "bytedance",
      "kind": "release",
      "summary": "字节跳动推出可控制音色和语气的语音合成模型，支持 100 多种语言和方言，已接入剪映与即梦。",
      "details": "创作者可用参考录音复现音色，并通过文字指令调整表达。12 月 6 日，Artificial Analysis 在指定音色的听感盲评中给出 1216 Elo，名次区间为第 1 至第 3。",
      "dateNote": "采用 12 月 1 日对外发布的日期，由当日报道和火山引擎产品资料交叉核验。",
      "tags": [
        "音频生成",
        "多语言"
      ],
      "milestone": false,
      "searchAliases": [
        "豆包语音合成3.0",
        "Seed-TTS 3.0",
        "豆包语音3.0"
      ],
      "sources": [
        {
          "title": "火山引擎 · 语音合成产品说明",
          "titleEn": "Volcengine · Speech synthesis",
          "url": "https://docs.volcengine.com/docs/doubao-voice/product-overview-13?lang=zh"
        },
        {
          "title": "火山引擎 · Seed TTS 3.0",
          "titleEn": "Volcengine · Seed TTS 3.0",
          "url": "https://docs.volcengine.com/docs/doubao-voice/seed-tts-3-0-intro?lang=zh"
        },
        {
          "title": "IT之家 · 发布日期交叉核验",
          "titleEn": "IT Home · Launch date corroboration",
          "url": "https://www.ithome.com/1/034/953.htm"
        },
        {
          "title": "Artificial Analysis · 指定音色语音合成榜",
          "titleEn": "Artificial Analysis · Controlled Voice leaderboard",
          "url": "https://artificialanalysis.ai/text-to-speech/leaderboard/controlled-voice"
        }
      ]
    },
    {
      "id": "amazon-ergo",
      "date": "2026-12-01",
      "name": "Amazon Ergo",
      "company": "amazon",
      "kind": "weights",
      "summary": "亚马逊发布面向编程和长程任务的推理模型，同时在 Bedrock 提供 API 并开放权重。",
      "details": "Ergo 采用混合专家架构，共 1.1 万亿参数，每个 token 激活 550 亿参数。Bedrock 提供 100 万 token 的上下文，单次最多输出 131,072 个 token。下载的权重适用 Amazon Ergo 专用许可。",
      "dateNote": "日期采用 AWS 模型卡所列的 12 月 1 日首发日。",
      "tags": [
        "混合专家",
        "推理",
        "编程"
      ],
      "milestone": false,
      "searchAliases": [
        "Ergo 1.0",
        "Amazon Frontier Model Research",
        "amazon.ergo-1.0"
      ],
      "sources": [
        {
          "title": "Amazon · Ergo 发布",
          "titleEn": "Amazon · Ergo launch",
          "url": "https://www.aboutamazon.com/amazon-ergo"
        },
        {
          "title": "AWS · Bedrock 模型卡",
          "titleEn": "AWS · Bedrock model card",
          "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html"
        },
        {
          "title": "Amazon FMR · 权重及许可",
          "titleEn": "Amazon FMR · Weights and license",
          "url": "https://huggingface.co/Amazon-FMR/Ergo"
        }
      ]
    },
    {
      "id": "flux-3-1-image",
      "date": "2026-12-03",
      "name": "FLUX 3.1 Image",
      "company": "bfl",
      "kind": "release",
      "summary": "Black Forest Labs 推出 Quality 和 Fast 两档图像生成与编辑模型，支持同时引用多张图片。",
      "details": "12 月 6 日，Artificial Analysis 文生图盲评将 Quality 与 Fast 分别列为第 7、8，两者的名次区间均为第 6 至第 10。BFL 提供托管 API 和商业本地部署许可。",
      "dateNote": "采用 BFL 公布 FLUX 3.1 Image 的日期。",
      "tags": [
        "图像生成",
        "图像编辑"
      ],
      "milestone": false,
      "searchAliases": [
        "FLUX.3.1",
        "FLUX 3.1 Image Fast",
        "FLUX 3.1 Image Quality"
      ],
      "sources": [
        {
          "title": "Black Forest Labs · FLUX 3.1 Image",
          "titleEn": "Black Forest Labs · FLUX 3.1 Image",
          "url": "https://bfl.ai/blog/flux-3-1"
        },
        {
          "title": "Artificial Analysis · 文生图偏好榜",
          "titleEn": "Artificial Analysis · Text-to-image preferences",
          "url": "https://artificialanalysis.ai/embed/text-to-image-leaderboard/leaderboard/text-to-image"
        }
      ]
    },
    {
      "id": "ling-3-2-flash",
      "date": "2026-11-05",
      "name": "Ling-3.2-flash",
      "company": "inclusionai",
      "kind": "release",
      "summary": "蚂蚁百灵通过 API 推出原生多模态 Flash 型号，可在百万 token 上下文内分析文字、图像与视频。",
      "details": "Flash 共 5600 亿参数，每个 token 激活 250 亿参数。12 月 7 日，百灵以 MIT 许可公开权重。Ling-3.2-air 是同系列的另一型号，有独立的权重、上下文规格与评测成绩。",
      "dateNote": "11 月 5 日为 Flash 的 API 发布日。官方模型库在 12 月 7 日首次提供完整权重。",
      "tags": [
        "多模态",
        "推理"
      ],
      "milestone": false,
      "searchAliases": [
        "Ling 3.2 Flash",
        "百灵 3.2 Flash"
      ],
      "sources": [
        {
          "title": "蚂蚁百灵 · 发布记录",
          "titleEn": "Ant Ling · Release history",
          "url": "https://www.ant-ling.com/zh/blog"
        },
        {
          "title": "百灵开放平台 · 型号与规格",
          "titleEn": "Ant Ling platform · Models and specifications",
          "url": "https://developer.ant-ling.com/en/docs/models/ling"
        },
        {
          "title": "百灵 · 模型权重与 MIT 许可",
          "titleEn": "InclusionAI · Model weights and MIT license",
          "url": "https://huggingface.co/inclusionAI/Ling-3.2-flash"
        }
      ]
    },
    {
      "id": "seed-audio-1-5",
      "date": "2026-11-30",
      "name": "Seed Audio 1.5",
      "company": "bytedance",
      "kind": "release",
      "summary": "为视频生成与画面同步的对白、配乐和音效，可按角色或声音类别分轨输出。",
      "details": "即梦和剪映首批接入。模型可组合文字、视频和最多 6 段参考音频，单次最长生成 6 分钟，支持 30 多种语言的视频翻配。 国内 API 型号为 doubao-seed-audio-1-5-261128，可生成完整音频、视频配音或独立音轨。",
      "dateNote": "11 月 30 日在即梦与剪映发布。截至 12 月 6 日，国内 API 已开放。",
      "tags": [
        "音频生成",
        "视频配声"
      ],
      "milestone": false,
      "searchAliases": [
        "豆包音频创作模型 1.5",
        "豆包音频生成模型1.5",
        "SeedAudio 1.5",
        "视频配音",
        "Dreamina",
        "剪映",
        "doubao-seed-audio-1-5-261128"
      ],
      "sources": [
        {
          "title": "字节跳动 Seed · 模型发布",
          "titleEn": "ByteDance Seed · Model announcement",
          "url": "https://seed.bytedance.com/zh/blog/introducing-seed-audio-1-5-audio-creation-for-professional-production"
        },
        {
          "title": "火山引擎 · 国内 API 上线计划",
          "titleEn": "Volcengine · Planned domestic API availability",
          "url": "https://docs.volcengine.com/docs/doubao-voice/audio1-5marketingplan?lang=zh"
        },
        {
          "title": "火山方舟 · API 使用说明",
          "titleEn": "Volcengine Ark · API guide",
          "url": "https://console.volcengine.com/ark/region%3Acn-beijing/docs/seed-audio-1-5"
        },
        {
          "title": "火山方舟 · 中国区价格",
          "titleEn": "Volcengine Ark · Mainland China rates",
          "url": "https://console.volcengine.com/ark/region%3Acn-beijing/docs/model-pricing"
        }
      ]
    },
    {
      "id": "seed-audio-1-0",
      "date": "2026-07-20",
      "name": "Seed Audio 1.0",
      "company": "bytedance",
      "kind": "release",
      "summary": "根据文字描述和参考声音，在同一段音频中生成对白、音效与环境声。",
      "details": "创作者可以用文字或参考录音指定角色音色，再用时间戳安排对白。单次最长生成 2 分钟，生成结果可以续写。火山引擎公布的国内 API 后付费价格为每分钟 1 元，按生成音频的原始时长计费。",
      "dateNote": "采用字节跳动 Seed 团队公布首版的日期。",
      "tags": [
        "音频生成"
      ],
      "milestone": false,
      "searchAliases": [
        "豆包音频生成模型1.0",
        "SeedAudio 1.0"
      ],
      "sources": [
        {
          "title": "字节跳动 Seed · 首版公告",
          "titleEn": "ByteDance Seed · First release",
          "url": "https://seed.bytedance.com/en/blog/from-speech-to-audio-creation-introducing-the-seed-audio-1-0-audio-creation-model"
        },
        {
          "title": "火山引擎 · 音频生成 1.0 计费",
          "titleEn": "Volcengine · Audio 1.0 billing",
          "url": "https://docs.volcengine.com/docs/doubao-voice/billing-instructions?lang=zh"
        }
      ]
    },
    {
      "id": "seed-2-1-pro-0915",
      "date": "2026-09-16",
      "name": "豆包 Seed 2.1 Pro 0915",
      "company": "bytedance",
      "kind": "release",
      "summary": "豆包 Seed 2.1 Pro 的 0915 版将上下文扩展到 1024K，改进了跨文件编程、图文理解和多步任务执行。",
      "details": "火山方舟全量上线 Pro 0915，豆包工作和 TRAE 同步接入。火山方舟同月还发布了 Lite 0915。持续更新的 Seed-Evolving 接口随 Pro 一同升级，11 月 5 日进一步改进任务规划和工具调用。",
      "dateNote": "采用火山引擎公布 Pro 全量上线的日期。0915 是版本标识，Lite 仅确认同月上线。",
      "tags": [
        "多模态",
        "智能体",
        "编程"
      ],
      "milestone": false,
      "searchAliases": [
        "Doubao Seed 2.1 Pro 0915",
        "豆包 2.1 Pro 0915",
        "doubao-seed-2.1-lite",
        "Seed-Evolving"
      ],
      "sources": [
        {
          "title": "火山方舟 · 模型发布公告",
          "titleEn": "Volcengine Ark · Model releases",
          "url": "https://console.volcengine.com/ark/region%3Acn-beijing/docs/model-release-announcement"
        },
        {
          "title": "北京市科委 · 发布日期交叉核验",
          "titleEn": "Beijing Municipal Science and Technology Commission · Date cross-check",
          "url": "https://kw.beijing.gov.cn/xwdt/kcyx/xwdtyqqy/202609/t20260917_4867742.html"
        },
        {
          "title": "火山方舟 · 模型更新",
          "titleEn": "Volcengine Ark · Model updates",
          "url": "https://console.volcengine.com/ark/region%3Acn-beijing/docs/latest-model"
        }
      ]
    },
    {
      "id": "seed-2-1",
      "date": "2026-06-23",
      "name": "豆包 Seed 2.1",
      "company": "bytedance",
      "kind": "release",
      "summary": "Pro 和 Turbo 上线豆包、TRAE 与火山方舟，可结合文档和画面调用工具，完成多步办公与编程任务。",
      "details": "6 月 21 日，Pro 预览版进入 Arena 编程榜。6 月 23 日发布的 Pro 和 Turbo 提供不同的推理速度和成本选择。",
      "dateNote": "按 Pro、Turbo 正式发布日记录。Arena 收录的是更早的 Pro 预览配置。",
      "tags": [
        "多模态",
        "智能体",
        "编程"
      ],
      "milestone": false,
      "searchAliases": [
        "Seed 2.1",
        "Doubao Seed 2.1",
        "豆包大模型2.1",
        "豆包2.1",
        "Seed2.1",
        "doubao-seed-2.1-pro",
        "doubao-seed-2.1-turbo",
        "seed-2.1-pro-preview"
      ],
      "sources": [
        {
          "title": "字节跳动 Seed · 2.1 系列发布",
          "titleEn": "ByteDance Seed · Seed 2.1 launch",
          "url": "https://seed.bytedance.com/zh/blog/seed2-1-officially-released-advancing-ai-productivity"
        },
        {
          "title": "Arena · 编程榜更新",
          "titleEn": "Arena · Code leaderboard changelog",
          "url": "https://arena.ai/company/leaderboard-changelog"
        }
      ]
    },
    {
      "id": "step-5",
      "date": "2026-12-01",
      "name": "Step 5",
      "company": "stepfun",
      "kind": "release",
      "summary": "阶跃星辰推出 Step 5 正式版，面向长程编程与知识工作，支持文本、图像和视频输入。",
      "details": "Step 5 采用混合专家架构，总参数为 6000 亿，每个 token 激活 270 亿参数。API 提供五档推理强度和 100 万 token 上下文。Artificial Analysis 综合能力指数 v5.0.2 实测为 40 分，9 月发布的预览版为 29 分。",
      "dateNote": "12 月 1 日，团队宣布正式版 API 可用，并表示将另行公开权重。",
      "tags": [
        "多模态",
        "智能体"
      ],
      "searchAliases": [
        "阶跃星辰 Step 5",
        "Step5",
        "HungerG"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "阶跃星辰 · Step 5 模型文档",
          "titleEn": "StepFun · Step 5 model documentation",
          "url": "https://platform.stepfun.ai/docs/en/guides/models/step-5"
        },
        {
          "title": "阶跃星辰 · 正式版发布公告",
          "titleEn": "StepFun · Full release announcement",
          "url": "https://x.com/StepFun_ai/status/2127593712020799889"
        },
        {
          "title": "Artificial Analysis · Step 5 综合能力指数",
          "titleEn": "Artificial Analysis · Step 5 Intelligence Index",
          "url": "https://artificialanalysis.ai/models/step-5"
        }
      ]
    },
    {
      "id": "qwen-audio-3-1-live",
      "date": "2026-11-23",
      "name": "Qwen-Audio-3.1-Live",
      "company": "qwen",
      "kind": "release",
      "summary": "实时语音对话模型能边听边说，在调用工具期间继续与用户交谈。",
      "details": "模型可在用户打断或补充信息时调整回应，也可把任务交给后台模型或应用。阿里云百炼按会话时长计费，北京地域每秒 0.003330 元，新加坡地域每秒 0.005177 元，每次连接至少计 3 秒。后台模型调用另按其实际用量计费。",
      "dateNote": "千问平台在 11 月 23 日的更新日志中列出该 API。团队于 11 月 30 日正式公布模型。",
      "tags": [
        "实时语音",
        "工具使用"
      ],
      "searchAliases": [
        "千问实时语音",
        "Qwen Audio 3.1 Live",
        "qwen-audio-3.1-live",
        "全双工语音"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "千问 · 模型上架日志",
          "titleEn": "Qwen · Model availability log",
          "url": "https://platform.qianwenai.com/docs/changelog/models"
        },
        {
          "title": "阿里云 · 实时语音 API 与计费",
          "titleEn": "Alibaba Cloud · Realtime speech API and pricing",
          "url": "https://help.aliyun.com/zh/model-studio/qwen-audio-3-1-live"
        },
        {
          "title": "千问 · 模型公告",
          "titleEn": "Qwen · Model announcement",
          "url": "https://x.com/Alibaba_Qwen/status/2127335657353969688"
        }
      ]
    },
    {
      "id": "whisper",
      "date": "2022-09-21",
      "name": "Whisper",
      "company": "openai",
      "kind": "weights",
      "summary": "将多种语言的语音转写为原文，也可直接译成英文。OpenAI 同日公开模型权重和推理代码。",
      "details": "Whisper 在 68 万小时的多语种、多任务音频上训练。首批模型从 3900 万到 15.5 亿参数，涵盖五种规模。独立项目 whisper.cpp 将模型移植到 C/C++，WhisperX 则为长音频转写增加了词级时间对齐。2023 年 3 月，OpenAI 推出基于 large-v2 的 whisper-1 托管 API，首发价为每分钟 0.006 美元。",
      "dateNote": "日期采用 OpenAI 公开模型与推理代码的公告日。",
      "tags": [
        "语音识别",
        "多语言"
      ],
      "searchAliases": [
        "OpenAI Whisper",
        "Whisper ASR",
        "Whisper large-v1"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "OpenAI · Whisper 首次发布",
          "titleEn": "OpenAI · Original Whisper release",
          "url": "https://openai.com/index/whisper/"
        },
        {
          "title": "OpenAI · 模型权重与推理代码",
          "titleEn": "OpenAI · Model weights and inference code",
          "url": "https://github.com/openai/whisper"
        },
        {
          "title": "whisper.cpp · C/C++ 实现",
          "titleEn": "whisper.cpp · C/C++ implementation",
          "url": "https://github.com/ggml-org/whisper.cpp"
        },
        {
          "title": "WhisperX · 长音频词级时间对齐",
          "titleEn": "WhisperX · Word-level alignment for long-form audio",
          "url": "https://arxiv.org/abs/2303.00747"
        },
        {
          "title": "OpenAI · Whisper API 发布与计价",
          "titleEn": "OpenAI · Whisper API launch and pricing",
          "url": "https://openai.com/index/introducing-chatgpt-and-whisper-apis/"
        }
      ]
    },
    {
      "id": "hunyuan3d",
      "date": "2024-11-05",
      "name": "混元 3D",
      "company": "tencent",
      "kind": "release",
      "summary": "腾讯公开 Hunyuan3D 1.0，可从文字描述或单张参考图生成带纹理的三维资产。",
      "details": "首版提供标准和轻量两套模型。系统先生成物体的多个视图，再从这些视图重建三维几何和纹理。使用文字描述时，Hunyuan-DiT 先生成参考图。腾讯公开了推理代码和两套模型的权重。",
      "dateNote": "论文于 11 月 4 日提交至 arXiv。模型许可和项目发布日志将首发日期记为 11 月 5 日。",
      "tags": [
        "3D 生成",
        "开放权重"
      ],
      "searchAliases": [
        "腾讯混元 3D",
        "混元生3D",
        "Tencent Hunyuan3D",
        "Hunyuan3D 1.0",
        "Hunyuan3D-1",
        "Hy3D"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "腾讯 · Hunyuan3D 1.0 发布日志",
          "titleEn": "Tencent · Hunyuan3D 1.0 release history",
          "url": "https://github.com/Tencent-Hunyuan/Hunyuan3D-1"
        },
        {
          "title": "腾讯 · Hunyuan3D 1.0 模型卡",
          "titleEn": "Tencent · Hunyuan3D 1.0 model card",
          "url": "https://huggingface.co/tencent/Hunyuan3D-1"
        },
        {
          "title": "原始论文 · Hunyuan3D 1.0",
          "titleEn": "Research paper · Hunyuan3D 1.0",
          "url": "https://arxiv.org/abs/2411.02293"
        }
      ]
    },
    {
      "id": "hunyuan3d-2",
      "date": "2025-01-21",
      "name": "混元 3D 2.0",
      "company": "tencent",
      "kind": "weights",
      "summary": "将三维形状生成与纹理合成分为两个可单独使用的模型，并公开权重与推理代码。",
      "details": "Hunyuan3D-DiT 从参考图生成网格，Hunyuan3D-Paint 可为生成的网格或美术师制作的模型添加纹理。第三方 ComfyUI-Hunyuan3DWrapper 将两步流程接入 ComfyUI。6 月 13 日发布的 2.1 版进一步支持基于物理的渲染（PBR）材质。",
      "dateNote": "1 月 21 日是 2.0 推理代码和预训练权重的公开日期。",
      "tags": [
        "3D 生成",
        "开放权重"
      ],
      "searchAliases": [
        "Hunyuan3D 2.0",
        "Hunyuan3D-2",
        "Hunyuan3D 2.1",
        "Hunyuan3D-Paint",
        "Hunyuan3D-DiT"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "腾讯 · Hunyuan3D 2.0 发布与模型清单",
          "titleEn": "Tencent · Hunyuan3D 2.0 release and checkpoints",
          "url": "https://github.com/Tencent-Hunyuan/Hunyuan3D-2"
        },
        {
          "title": "腾讯 · Hunyuan3D 2.0 模型卡",
          "titleEn": "Tencent · Hunyuan3D 2.0 model card",
          "url": "https://huggingface.co/tencent/Hunyuan3D-2"
        },
        {
          "title": "ComfyUI-Hunyuan3DWrapper · 第三方工作流",
          "titleEn": "ComfyUI-Hunyuan3DWrapper · Community workflow",
          "url": "https://github.com/kijai/ComfyUI-Hunyuan3DWrapper"
        },
        {
          "title": "腾讯 · Hunyuan3D 2.1 与 PBR 材质",
          "titleEn": "Tencent · Hunyuan3D 2.1 and PBR materials",
          "url": "https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1"
        }
      ]
    },
    {
      "id": "hy3d-3-6",
      "date": "2026-11-27",
      "name": "Hy3D 3.6",
      "company": "tencent",
      "kind": "release",
      "summary": "腾讯云开放专业三维资产生成 API，支持最高 200 万面的目标网格和可选的 8K 材质贴图。",
      "details": "TokenHub 接口可从单张参考图或多个视角生成几何模型，带纹理模式下可选 PBR 材质。腾讯创意工具 Miora、腾讯游戏资产平台 LAP 和影视制作平台 WorkRally 已接入。腾讯云按生成任务计费，按配置每次消耗 25 至 75 积分，目录价每积分 0.12 元。",
      "dateNote": "调用文档于 11 月 26 日更新，11 月 27 日的公开报道确认正式发布并开放 API。",
      "tags": [
        "3D 生成"
      ],
      "searchAliases": [
        "HY-3D-3.6",
        "Hunyuan3D 3.6",
        "混元 3D 3.6",
        "混元生3D 3.6"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "腾讯云 · Hy3D 3.6 产品说明",
          "titleEn": "Tencent Cloud · Hy3D 3.6 product overview",
          "url": "https://cloud.tencent.com/act/pro/hy3d-3.6"
        },
        {
          "title": "腾讯云 · Hy3D 3.6 API 文档",
          "titleEn": "Tencent Cloud · Hy3D 3.6 API reference",
          "url": "https://cloud.tencent.com/document/product/1823/141364"
        },
        {
          "title": "腾讯云 · 3D 生成计费",
          "titleEn": "Tencent Cloud · 3D generation pricing",
          "url": "https://cloud.tencent.com/document/product/1823/130055"
        },
        {
          "title": "中新经纬 · 发布日期与接入平台交叉核验",
          "titleEn": "Sino-Singapore Jingwei · Launch date and integrations",
          "url": "https://www.jwview.com/jingwei/html/11-27/698693.shtml",
          "type": "reporting"
        }
      ]
    },
    {
      "id": "hy-mt3",
      "date": "2026-11-24",
      "name": "Hy-MT3",
      "company": "tencent",
      "kind": "weights",
      "summary": "腾讯混元将翻译模型的覆盖范围从 38 种语言扩展至 102 种，并开放三种规模的权重。",
      "details": "1.8B 与 7B 采用稠密架构，30B-A3B 为混合专家模型，每个 token 激活约 3B 参数。三款模型都处理文本。腾讯天美《王者荣耀》团队已将其适配到游戏本地化工具，用于处理术语、占位符与多种语言版本。",
      "dateNote": "技术报告于 11 月 20 日提交至 arXiv，11 月 24 日腾讯公开三种型号的权重。时间线采用权重发布日期。",
      "tags": [
        "多语言",
        "开放权重"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "腾讯混元 · 权重发布与模型说明",
          "titleEn": "Tencent Hunyuan · Release and model documentation",
          "url": "https://github.com/Tencent-Hunyuan/Hy-MT3"
        },
        {
          "title": "腾讯天美 · 游戏本地化工具",
          "titleEn": "Tencent TiMi · Game localization toolkit",
          "url": "https://github.com/Tencent/TiMiHOKGameTranslator"
        },
        {
          "title": "腾讯混元 · 技术报告",
          "titleEn": "Tencent Hunyuan · Technical report",
          "url": "https://arxiv.org/abs/2611.27673"
        }
      ],
      "searchAliases": [
        "Hy-MT3-1.8B",
        "Hy-MT3-7B",
        "Hy-MT3-30B-A3B",
        "Hunyuan Machine Translation",
        "混元翻译",
        "机器翻译"
      ]
    },
    {
      "id": "magi-2",
      "date": "2026-11-24",
      "name": "MAGI-2",
      "company": "sand-ai",
      "kind": "release",
      "summary": "可参考图像、视频和声音，生成最长 30 秒、每秒 25 帧的音画同步视频，输出分辨率可达 1080p。",
      "details": "MAGI-2 正式版有 480B 参数，每个 token 激活约 28B，支持时间轴控制和视频编辑。11 月 25 日，Artificial Analysis 有声图生视频榜记录了 5,943 票，点估计排名第一，可能名次为第 1 至 3。Sand.ai 公布的 1080p 服务定价为每秒 0.08 美元，定价页注明暂未开放充值。",
      "dateNote": "Sand.ai 于 11 月 24 日发布正式版，Higgsfield 提供在线使用。8 月发布的 MAGI-2 Preview 使用单独的研究权重。",
      "tags": [
        "视频生成",
        "视频编辑"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Sand.ai · MAGI-2 发布说明",
          "titleEn": "Sand.ai · MAGI-2 release",
          "url": "https://sand.ai/blog/magi-2"
        },
        {
          "title": "Higgsfield · 正式版上线",
          "titleEn": "Higgsfield · Hosted model release",
          "url": "https://higgsfield.ai/announcing-magi-2"
        },
        {
          "title": "Sand.ai · 1080p 服务定价",
          "titleEn": "Sand.ai · 1080p service pricing",
          "url": "https://platform.sand.ai/docs/model-pricing/"
        },
        {
          "title": "Artificial Analysis · 有声图生视频榜",
          "titleEn": "Artificial Analysis · Image-to-video leaderboard with audio",
          "url": "https://artificialanalysis.ai/video/leaderboard/image-to-video/"
        }
      ],
      "searchAliases": [
        "MAGI 2",
        "MAGI-2 full",
        "Sand.ai MAGI",
        "视频生成"
      ]
    },
    {
      "id": "glm-5-4",
      "date": "2026-11-23",
      "name": "GLM-5.4",
      "company": "zhipu",
      "kind": "release",
      "summary": "智谱首次在旗舰模型中采用循环 Transformer，让共享参数的中间层执行两次，用于长程编程任务与视觉理解。",
      "details": "GLM-5.4 在 GLM-5 系列的基础上复用 28 个中间层。首发入口包括 GLM Coding Plan、ZCode 和 Z.ai Chat。12 月 2 日开放按量 API，提供 1M 上下文和最多 128K 输出。12 月 23 日，智谱开放模型权重。",
      "dateNote": "11 月 23 日，智谱发布模型，ZCode 4.0.0 同日向 Coding Plan 用户提供 GLM-5.4。",
      "tags": [
        "编程",
        "视觉理解",
        "推理"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "智谱 · 模型发布与架构",
          "titleEn": "Z.ai · Model release and architecture",
          "url": "https://z.ai/blog/glm-5.4"
        },
        {
          "title": "ZCode · 4.0.0 发布记录",
          "titleEn": "ZCode · Version 4.0.0 release notes",
          "url": "https://zcode.z.ai/en/changelog"
        },
        {
          "title": "ZCode · Coding Plan 与上下文窗口",
          "titleEn": "ZCode · Coding Plan and context window",
          "url": "https://zcode.z.ai/en/docs/qa"
        },
        {
          "title": "智谱 · 按量 API 上线记录",
          "titleEn": "Z.ai · Metered API rollout",
          "url": "https://docs.bigmodel.cn/cn/update/new-releases"
        },
        {
          "title": "Z.ai · API 型号与规格",
          "titleEn": "Z.ai · API specifications",
          "url": "https://docs.z.ai/guides/llm/glm-5.4"
        },
        {
          "title": "智谱 · 模型权重",
          "titleEn": "Z.ai · Model weights",
          "url": "https://huggingface.co/zai-org/GLM-5.4"
        }
      ],
      "searchAliases": [
        "GLM 5.4",
        "GLM5.4",
        "Loop Transformer",
        "智谱 GLM"
      ]
    },
    {
      "id": "ling-3-2-air",
      "date": "2026-11-23",
      "name": "Ling-3.2-air",
      "company": "inclusionai",
      "kind": "weights",
      "summary": "蚂蚁百灵开放多模态混合专家模型，可使用文本、图片与视频完成文档理解和多步任务。",
      "details": "模型总参数为 124B，每个 token 激活 5.5B。MIT 许可下的公开权重默认配置为 262,144 token。12 月 10 日，千问 AI 平台上线蚂蚁数科直供的 API，支持图文输入，上下文上限为 1M。",
      "dateNote": "11 月 23 日公开模型权重，Artificial Analysis 也将该日列为模型发布日期。",
      "tags": [
        "多模态",
        "混合专家",
        "开放权重"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "蚂蚁百灵 · 模型卡与权重",
          "titleEn": "InclusionAI · Model card and weights",
          "url": "https://huggingface.co/inclusionAI/Ling-3.2-air"
        },
        {
          "title": "Artificial Analysis · 评测与发布日期",
          "titleEn": "Artificial Analysis · Evaluation and release date",
          "url": "https://artificialanalysis.ai/models/ling-3-2-air"
        },
        {
          "title": "千问 AI 平台 · 蚂蚁数科 API 上架记录",
          "titleEn": "Qwen · Ant Digital API listing",
          "url": "https://platform.qianwenai.com/docs/changelog/models"
        }
      ],
      "searchAliases": [
        "Ling 3.2 Air",
        "Ling3.2-air",
        "百灵 3.2 Air"
      ]
    },
    {
      "id": "inkling-2-mini",
      "date": "2026-11-20",
      "name": "Inkling 2 Mini",
      "company": "thinking-machines",
      "kind": "weights",
      "summary": "Thinking Machines 发布可读取图文的轻量模型，将原生量化权重压缩到约 20 GB，同时开放本地权重与 Tinker 推理服务。",
      "details": "模型共有 26.4B 参数。每个 token 使用 3.4B 个不同的参数，中间层重复运行三次，有效计算量相当于激活 5.4B 参数。权重采用 Apache 2.0 许可，可在 Tinker 微调。11 月 22 日，Arena 将其列入文本、网页编程与智能体榜。",
      "dateNote": "采用 Thinking Machines 发布模型与权重的 11 月 20 日。",
      "tags": [
        "视觉理解",
        "轻量模型",
        "开放权重"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Thinking Machines · 模型发布",
          "titleEn": "Thinking Machines · Release announcement",
          "url": "https://thinkingmachines.ai/news/inkling-2-mini/"
        },
        {
          "title": "Thinking Machines · 模型卡与权重",
          "titleEn": "Thinking Machines · Model card and weights",
          "url": "https://huggingface.co/thinkingmachines/Inkling-2-Mini"
        },
        {
          "title": "Tinker · 服务规格与定价",
          "titleEn": "Tinker · Service limits and pricing",
          "url": "https://tinker-docs.thinkingmachines.ai/tinker/models/models_and_pricing/"
        },
        {
          "title": "Arena · 上榜记录",
          "titleEn": "Arena · Leaderboard changelog",
          "url": "https://arena.ai/company/leaderboard-changelog"
        }
      ],
      "searchAliases": [
        "Inkling-2-Mini",
        "Inkling2 Mini",
        "Tinker Mini"
      ]
    },
    {
      "id": "aion-instruct",
      "date": "2026-11-19",
      "name": "Aion Instruct",
      "company": "microsoft",
      "kind": "release",
      "summary": "微软将 Aion Instruct 设为 Edge 的内置语言模型，可在设备上完成文本摘要、改写和结构化提取。",
      "details": "Aion-1.0-Instruct-2.3B 约有 23 亿参数，上下文为 32,768 token，采用 MIT 许可证。它接替了 Edge 内置的 Phi-4-mini。网站可参加同期开放的 Prompt API 试用计划，让符合条件的设备在本地运行模型。",
      "dateNote": "模型此前已向开发者预览，11 月 19 日在 Edge 正式发布。",
      "tags": [
        "端侧部署",
        "开放权重"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Microsoft Edge · 正式发布",
          "titleEn": "Microsoft Edge · General availability",
          "url": "https://blogs.windows.com/msedgedev/2026/11/19/hybrid-intelligence-on-the-web-introducing-aion-instruct-and-prompt-api-in-microsoft-edge/"
        },
        {
          "title": "Microsoft · 模型卡与权重",
          "titleEn": "Microsoft · Model card and weights",
          "url": "https://huggingface.co/microsoft/Aion-1.0-Instruct-2.3B"
        }
      ],
      "searchAliases": [
        "Aion-1.0-Instruct-2.3B",
        "Aion 1.0 Instruct",
        "Microsoft Aion Instruct",
        "微软 Aion"
      ]
    },
    {
      "id": "gemini-4-neon",
      "date": "2026-11-18",
      "name": "Gemini 4 Neon",
      "company": "google",
      "kind": "release",
      "summary": "Google 推出面向软件工程、科学推理和知识工作的多模态模型，输入、推理和回答共享百万 token 窗口。",
      "details": "Gemini API 接受文本、图像、视频、音频和 PDF，输出文本。默认同步输出上限为 65,536 token，长输出模式可用剩余上下文继续生成。Google 同日开始在 AI Studio、Gemini 应用和 Antigravity 推出 Neon。",
      "dateNote": "采用 Google 发布公告标注的 11 月 18 日。",
      "tags": [
        "推理",
        "多模态",
        "编程"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Google · Neon 发布公告",
          "titleEn": "Google · Neon announcement",
          "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/"
        },
        {
          "title": "Google · 模型规格",
          "titleEn": "Google · Model specifications",
          "url": "https://aistudio.google.com/docs/models/gemini-4-neon"
        },
        {
          "title": "Artificial Analysis · Neon 评测",
          "titleEn": "Artificial Analysis · Neon evaluation",
          "url": "https://artificialanalysis.ai/models/gemini-4-neon"
        }
      ],
      "searchAliases": [
        "gemini-4-neon",
        "谷歌 Gemini 4 Neon"
      ]
    },
    {
      "id": "gpt-6-2-astra",
      "familyName": "GPT-6.2 Astra / Sol",
      "familyNameEn": "GPT-6.2 Astra / Sol",
      "date": "2026-11-17",
      "name": "GPT-6.2 Astra",
      "company": "openai",
      "kind": "release",
      "summary": "同日推出 Astra 和 Sol。Astra 面向复杂推理与专业工作，Sol 侧重日常编程和低延迟工具调用。",
      "details": "Astra 接受文本和图像，输出文本。它可在同一任务中分析资料、编写并验证代码、制作工作文档，发布当天开放 API，并接入 ChatGPT Work 和 Codex。同日公布的 Astra for Law 6.2 是面向法律工作的配置，配有专用指令和法律检索索引。",
      "dateNote": "采用 OpenAI 公布 GPT-6.2 Astra 和 Sol 的日期。",
      "tags": [
        "推理",
        "多模态",
        "编程"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "OpenAI · 发布公告",
          "titleEn": "OpenAI · Release announcement",
          "url": "https://openai.com/index/introducing-gpt-6-2-astra-sol/"
        },
        {
          "title": "OpenAI · 模型与价格",
          "titleEn": "OpenAI · Model and pricing",
          "url": "https://developers.openai.com/api/docs/models/gpt-6.2-astra"
        },
        {
          "title": "OpenAI · Astra for Law 6.2",
          "titleEn": "OpenAI · Astra for Law 6.2",
          "url": "https://openai.com/index/astra-law-6-2/"
        }
      ],
      "searchAliases": [
        "GPT 6.2 Astra",
        "gpt-6.2-astra"
      ]
    },
    {
      "id": "gpt-6-2-sol",
      "date": "2026-11-17",
      "name": "GPT-6.2 Sol",
      "company": "openai",
      "kind": "release",
      "summary": "面向日常编程与工具调用，侧重缩短完成任务的时间、降低推理成本。",
      "details": "Sol 支持图文输入与文本输出，11 月 17 日接入 API、ChatGPT Work 和 Codex，标准 API 单价沿用 GPT-6.1 Sol。11 月 23 日，面向日常对话调优的版本开始在 ChatGPT 的 Plus、Pro、Business 和 Enterprise 套餐中推出，企业用户的访问由管理员控制。11 月 24 日，API 的滚动别名 chat-latest 更新到此次对话版本。",
      "dateNote": "采用 OpenAI 同日开放 Sol 和 Astra 的日期。",
      "tags": [
        "编程",
        "多模态",
        "智能体"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "OpenAI · 发布公告",
          "titleEn": "OpenAI · Release announcement",
          "url": "https://openai.com/index/introducing-gpt-6-2-astra-sol/"
        },
        {
          "title": "OpenAI · 模型与价格",
          "titleEn": "OpenAI · Model and pricing",
          "url": "https://developers.openai.com/api/docs/models/gpt-6.2-sol"
        },
        {
          "title": "OpenAI · ChatGPT 更新记录",
          "titleEn": "OpenAI · ChatGPT release notes",
          "url": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"
        },
        {
          "title": "OpenAI · API 更新记录",
          "titleEn": "OpenAI · API changelog",
          "url": "https://developers.openai.com/api/docs/changelog"
        }
      ],
      "searchAliases": [
        "GPT 6.2 Sol",
        "gpt-6.2-sol",
        "GPT-6.2 Sol Chat",
        "chat-latest"
      ]
    },
    {
      "id": "kling-image-4",
      "date": "2026-11-17",
      "name": "可灵 Image 4.0",
      "company": "kuaishou",
      "kind": "release",
      "summary": "支持原生 8K 图像生成，可通过文字和参考图控制排版、编辑画面或生成系列图。",
      "details": "可灵创意工作室和开发者 API 均已提供文生图与图像编辑。11 月 18 日核对时，Artificial Analysis 文生图与图像编辑偏好榜的点估计排名分别为第 7 和第 6。",
      "dateNote": "采用可灵 API 更新日志中的 11 月 17 日上线日期。英文发布文章发表于 11 月 18 日。",
      "tags": [
        "图像生成",
        "图像编辑",
        "文字渲染"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "可灵 · API 更新日志",
          "titleEn": "Kling · API changelog",
          "url": "https://kling.ai/document-api/updates/api"
        },
        {
          "title": "可灵 · 模型发布说明",
          "titleEn": "Kling · Release announcement",
          "url": "https://kling.ai/blog/kling-image-4-stunningly-realistic-sharp-precise?tab=all"
        },
        {
          "title": "Artificial Analysis · 文生图偏好榜",
          "titleEn": "Artificial Analysis · Text-to-image leaderboard",
          "url": "https://artificialanalysis.ai/image/leaderboard/text-to-image"
        },
        {
          "title": "Artificial Analysis · 图像编辑偏好榜",
          "titleEn": "Artificial Analysis · Image editing leaderboard",
          "url": "https://artificialanalysis.ai/image/leaderboard/editing"
        }
      ],
      "searchAliases": [
        "Kling Image 4.0",
        "可灵图像 4.0",
        "Kling Image 4"
      ]
    },
    {
      "id": "mai-code-2",
      "date": "2026-11-17",
      "name": "MAI Code 2 / Code 2 Flash",
      "company": "microsoft",
      "kind": "release",
      "summary": "微软的新一代编程模型接入 GitHub Copilot，分别面向跨文件开发和低延迟代码修改。",
      "details": "两个型号都接受文本和图像。在 GitHub Copilot 可选用 Code 2 或 Flash，Flash 也进入 Microsoft Foundry 限量预览。按 GitHub 公布的 Copilot 用量优惠价，每百万 token 的输入和输出分别为 Code 2 的 $0.50 / $2.50、Flash 的 $0.05 / $0.25，2027 年 5 月 17 日起恢复常规价。",
      "dateNote": "采用微软发布公告及 GitHub Copilot 上线记录的 11 月 17 日，同日推出的两个型号合并记录。",
      "tags": [
        "编程",
        "多模态",
        "智能体"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Microsoft AI · 模型发布",
          "titleEn": "Microsoft AI · Model announcement",
          "url": "https://microsoft.ai/news/introducing-mai-code-2-and-mai-code-2-flash/"
        },
        {
          "title": "Microsoft AI · 模型卡",
          "titleEn": "Microsoft AI · Model card",
          "url": "https://microsoft.ai/pdf/MAI-Code-2-And-MAI-Code-2-Flash-Model-Card.pdf"
        },
        {
          "title": "GitHub · Copilot 上线记录",
          "titleEn": "GitHub · Copilot release",
          "url": "https://github.blog/changelog/2026-11-17-mai-code-2-and-mai-code-2-flash-in-github-copilot/"
        },
        {
          "title": "GitHub · Copilot 用量价格",
          "titleEn": "GitHub · Copilot usage pricing",
          "url": "https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing"
        }
      ],
      "searchAliases": [
        "MAI Code 2 Flash",
        "MAI-Code-2",
        "MAI-Code-2-Flash",
        "微软编程模型"
      ]
    },
    {
      "id": "hunyuan-hy4-flash",
      "date": "2026-11-16",
      "name": "混元 Hy4 flash",
      "company": "tencent",
      "kind": "release",
      "summary": "腾讯混元的低成本多模态型号，提供百万 token 上下文，已接入元宝、WorkBuddy 和腾讯云。",
      "details": "Hy4 flash 每个 token 约激活 120 亿参数，支持图像理解和工具调用。腾讯公开了基础版与后训练模型权重，并提供 FP8 版本。腾讯云 TokenHub 按未缓存输入与输出分别计费。",
      "dateNote": "采用腾讯 11 月 16 日的 Hy4 flash 发布公告。旗舰型号 Hy4 于 11 月 4 日发布。",
      "tags": [
        "多模态",
        "开放权重"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "腾讯 · Hy4 flash 正式发布",
          "titleEn": "Tencent · Hy4 flash announcement",
          "url": "https://www.tencent.com/zh-cn/tencent-launches-hy4-flash-to-power-high-speed-cost-efficient-ai-deployment-for-everyday-workflows/"
        },
        {
          "title": "腾讯混元 · 权重与模型卡",
          "titleEn": "Tencent Hy · Weights and model card",
          "url": "https://github.com/Tencent-Hunyuan/Hy4-flash"
        },
        {
          "title": "腾讯云 · 接口规格",
          "titleEn": "Tencent Cloud · API limits",
          "url": "https://cloud.tencent.com/document/product/1823/130051"
        }
      ],
      "searchAliases": [
        "Hunyuan Hy4 flash",
        "腾讯混元 Hy4 flash",
        "hy4-flash"
      ]
    },
    {
      "id": "qwen-4-max",
      "date": "2026-11-16",
      "name": "Qwen4-Max",
      "company": "qwen",
      "kind": "release",
      "summary": "千问旗舰正式开放 API，结合原生视觉理解、百万 token 上下文与多步工具执行。",
      "details": "Qwen4-Max 采用 2.4T 总参数、每 token 激活约 71B 参数的专家混合架构，支持文本、图像与视频输入，输出文本。正式版于 11 月 16 日接入 QwenCloud API、Token Plan、QwenWork 和 Qwen Studio。正式 API 支持按量计费，Token Plan 为订阅入口。11 月 25 日北京时间 10:00 起，Token Plan 的旧预览 ID 也转至该正式版，按正式版标准费率计费。",
      "dateNote": "阿里云于 11 月 11 日向 Token Plan 用户开放 Qwen4-Max-Preview，11 月 16 日发布 Qwen4-Max 正式版。",
      "tags": [
        "推理",
        "多模态"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "阿里云 · Qwen4-Max 正式发布",
          "titleEn": "Alibaba Cloud: Qwen4-Max release",
          "url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-qwen4-max?_p_lc=1"
        },
        {
          "title": "QwenCloud · 模型与价格",
          "titleEn": "QwenCloud: Model and pricing",
          "url": "https://www.qwencloud.com/models/qwen4-max"
        },
        {
          "title": "阿里云 · 模型规格",
          "titleEn": "Alibaba Cloud: Model specifications",
          "url": "https://www.alibabacloud.com/help/en/model-studio/qwen4-max"
        },
        {
          "title": "阿里云 · Token Plan 更新记录",
          "titleEn": "Alibaba Cloud · Token Plan updates",
          "url": "https://help.aliyun.com/zh/model-studio/token-plan-product-updates"
        }
      ],
      "searchAliases": [
        "Qwen 4 Max",
        "千问4",
        "通义千问4"
      ]
    },
    {
      "id": "longcat-2-5",
      "date": "2026-11-02",
      "name": "LongCat 2.5",
      "company": "meituan",
      "kind": "release",
      "summary": "美团原生多模态 MoE 模型，将视觉理解与长流程编程、工具调用结合。",
      "details": "LongCat 2.5 的正式 API 于 11 月 2 日上线，并接入 Vercel AI Gateway。模型具有 1.6T 总参数，每 token 激活约 48B 参数；视觉信息经离散化后与文本共同建模，用于代码库开发、视觉编程和多步任务。截至 11 月 16 日，官方已以 MIT 许可开放模型权重。",
      "dateNote": "采用官方变更记录中的 11 月 2 日正式 API 上线日期；预览版于 9 月 25 日开放，权重开放状态另按核对日期记录。",
      "tags": [
        "多模态",
        "编程",
        "开放权重"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "LongCat · API 发布记录",
          "titleEn": "LongCat: API release history",
          "url": "https://longcat.ai/platform/docs/ChangeLog.html"
        },
        {
          "title": "LongCat · 官方模型卡与权重",
          "titleEn": "LongCat: Official model card and weights",
          "url": "https://huggingface.co/meituan-longcat/LongCat-2.5"
        },
        {
          "title": "Vercel · AI Gateway 接入",
          "titleEn": "Vercel: AI Gateway integration",
          "url": "https://vercel.com/changelog/longcat-2-5-now-available-on-ai-gateway"
        }
      ],
      "searchAliases": [
        "LongCat-2.5",
        "美团龙猫",
        "Meituan LongCat"
      ]
    },
    {
      "id": "gemini-4-hydrogen",
      "date": "2026-11-12",
      "name": "Gemini 4 Hydrogen",
      "company": "google",
      "kind": "release",
      "summary": "面向日常编程与工具执行，提供四档推理力度和统一百万 token 上下文。",
      "details": "Gemini 4 Hydrogen 支持文本、图像、音频、视频及 PDF 输入，输出文本。Google 于 11 月 12 日开始向 Gemini API、AI Studio、Gemini 应用等入口推出；开发者可选择 low、medium、high 或 xhigh 推理力度。输入、思考和输出共享 1,048,576 token 窗口，默认同步输出上限为 65,536。",
      "dateNote": "采用 Google 正式发布公告日期；各产品入口逐步开放。",
      "tags": [
        "推理",
        "多模态"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Google · Hydrogen 发布",
          "titleEn": "Google: Hydrogen release",
          "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/"
        },
        {
          "title": "Google · 模型规格",
          "titleEn": "Google: Model specifications",
          "url": "https://aistudio.google.com/docs/models/gemini-4-hydrogen"
        },
        {
          "title": "Artificial Analysis · Hydrogen 评测",
          "titleEn": "Artificial Analysis: Hydrogen evaluation",
          "url": "https://artificialanalysis.ai/models/gemini-4-hydrogen"
        }
      ]
    },
    {
      "id": "qwen-4-max-preview",
      "date": "2026-11-11",
      "name": "Qwen4-Max-Preview",
      "company": "qwen",
      "kind": "preview",
      "summary": "千问新一代旗舰多模态预览，支持图像、视频理解和复杂工具调用。",
      "details": "预览版于北京时间 11 月 11 日 10:00 向 Token Plan 用户开放，当时仅支持订阅套餐。上下文为 1M token，思考与回答共享 393,216 token 输出预算。11 月 25 日 10:00 预览结束。原模型 ID 此后自动转至正式版 qwen4-max，按正式版标准费率抵扣 Credits，预览优惠同时结束。",
      "dateNote": "时间线采用 11 月 11 日的预览开放日期。阿里云 Token Plan 更新记录给出了实际下线时间。",
      "tags": [
        "推理",
        "多模态"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "阿里云 · Qwen4-Max-Preview 规格与期限",
          "titleEn": "Alibaba Cloud: Qwen4-Max-Preview specifications and availability",
          "url": "https://help.aliyun.com/zh/model-studio/qwen4-max-preview"
        },
        {
          "title": "阿里云 · 模型更新记录",
          "titleEn": "Alibaba Cloud: Model changelog",
          "url": "https://help.aliyun.com/zh/model-studio/newly-released-models"
        },
        {
          "title": "阿里云 · Token Plan 更新记录",
          "titleEn": "Alibaba Cloud · Token Plan updates",
          "url": "https://help.aliyun.com/zh/model-studio/token-plan-product-updates"
        },
        {
          "title": "阿里云 · Token Plan 英文更新记录",
          "titleEn": "Alibaba Cloud · Token Plan updates in English",
          "url": "https://www.alibabacloud.com/help/en/model-studio/token-plan-product-updates"
        }
      ],
      "searchAliases": [
        "Qwen 4",
        "千问4"
      ]
    },
    {
      "id": "minimax-h3-image",
      "date": "2026-11-11",
      "name": "MiniMax H3-Image",
      "company": "minimax",
      "kind": "release",
      "summary": "开放权重的图像生成与编辑模型，支持约 1600 万像素输出及最多 16 张参考图。",
      "details": "H3-Image 将文本生成和多图编辑统一在同一检查点中，直接生成约 1600 万像素图像，包括 4096 × 4096 的方形输出。官方提供模型权重、部署说明和托管 API；Standard 与 Highspeed 为服务模式，合并记录。权重采用 MiniMax-H3-Image 社区许可，包含地区及商业授权条件。",
      "dateNote": "采用官方发布文章的 11 月 11 日；许可证标注日期为 11 月 10 日。",
      "tags": [
        "图像生成",
        "图像编辑",
        "开放权重"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "MiniMax · H3-Image 发布",
          "titleEn": "MiniMax: H3-Image release",
          "url": "https://www.minimax.io/blog/minimax-h3-image"
        },
        {
          "title": "MiniMax · 官方模型卡与权重",
          "titleEn": "MiniMax: Official model card and weights",
          "url": "https://huggingface.co/MiniMaxAI/MiniMax-H3-Image"
        },
        {
          "title": "MiniMax · H3-Image 社区许可",
          "titleEn": "MiniMax: H3-Image Community License",
          "url": "https://github.com/MiniMax-AI/MiniMax-H3-Image/blob/main/LICENSE"
        },
        {
          "title": "Artificial Analysis · 文生图评测",
          "titleEn": "Artificial Analysis: Text-to-image evaluation",
          "url": "https://artificialanalysis.ai/image/leaderboard/text-to-image"
        }
      ],
      "searchAliases": [
        "H3 Image",
        "海螺图像"
      ]
    },
    {
      "id": "seedream-5-5",
      "date": "2026-11-09",
      "name": "Seedream 5.5",
      "company": "bytedance",
      "kind": "release",
      "summary": "加强连续图像编辑，支持直接生成带透明或半透明背景的 RGBA 图像。",
      "details": "Seedream 5.5 支持多轮编辑和原生 RGBA 输出，可在 Dreamina 中使用。Artificial Analysis 收录了其文生图成绩。11 月 30 日，Arena 将它列入文生图、单图编辑和多图编辑三个榜单。",
      "dateNote": "采用 ByteDance Seed 官方发布文章的 11 月 9 日。",
      "tags": [
        "图像生成",
        "图像编辑"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "ByteDance Seed · Seedream 5.5 发布",
          "titleEn": "ByteDance Seed: Seedream 5.5 release",
          "url": "https://seed.bytedance.com/en/blog/more-realistic-images-more-stable-editing-across-100-rounds-introducing-seedream-5-5"
        },
        {
          "title": "ByteDance Seed · 模型介绍",
          "titleEn": "ByteDance Seed: Model overview",
          "url": "https://seed.bytedance.com/en/seedream5_5"
        },
        {
          "title": "Artificial Analysis · 文生图评测",
          "titleEn": "Artificial Analysis: Text-to-image evaluation",
          "url": "https://artificialanalysis.ai/image/leaderboard/text-to-image"
        },
        {
          "title": "Arena · 图像榜单更新",
          "titleEn": "Arena · Image leaderboard updates",
          "url": "https://arena.ai/company/leaderboard-changelog"
        }
      ],
      "searchAliases": [
        "豆包图像5.5",
        "即梦5.5"
      ]
    },
    {
      "id": "claude-fable-5-2",
      "date": "2026-11-09",
      "name": "Claude Fable 5.2 / Mythos 5.2",
      "company": "anthropic",
      "kind": "release",
      "milestone": false,
      "summary": "发布新版 Fable 与受限提供的 Mythos，面向编码、推理和研究任务。",
      "tags": [
        "推理",
        "智能体"
      ],
      "details": "Fable 与 Mythos 使用同一底层模型，通过不同的安全措施和准入范围提供服务。Fable 5.2 面向常规用户和开发者；Mythos 5.2 面向通过网络安全或生命科学验证计划的机构。标准 API 输入、输出价格分别为每百万 token 8 和 40 美元，快速模式另行计费。",
      "dateNote": "采用官方 11 月 9 日发布公告；两种服务版本合并记录。下列上下文和输出上限仅对应 Fable API，不推定为 Mythos 的服务规格。",
      "sources": [
        {
          "title": "Anthropic · Fable 与 Mythos 5.2",
          "titleEn": "Anthropic: Fable and Mythos 5.2",
          "url": "https://www.anthropic.com/claude-fable-and-mythos-5-2"
        },
        {
          "title": "Claude · 模型规格",
          "titleEn": "Claude: Model specifications",
          "url": "https://platform.claude.com/docs/en/models/overview"
        }
      ]
    },
    {
      "id": "muse-ember",
      "date": "2026-11-09",
      "name": "Muse Ember",
      "company": "meta",
      "kind": "release",
      "milestone": false,
      "summary": "面向工具调用、编码子任务和文档处理的低成本多模态模型。",
      "tags": [
        "多模态",
        "智能体"
      ],
      "details": "通过 Muse Code 与 Meta Model API 提供，模型标识为 muse-ember-1.0。原生支持文本、图像、音频和视频输入，可与 Muse Wonder、Muse Spark 配合执行多步骤任务。官方标注 1M token 上下文和最多 512K token 输出；输入超过 200K token 时采用更高价格。",
      "dateNote": "采用 Meta 官方研究博客的 11 月 9 日发布日期；不同推理力度合并记录，不以聚合站的上架日期替代首发日期。",
      "sources": [
        {
          "title": "Meta · Muse Ember 发布",
          "titleEn": "Meta: Muse Ember announcement",
          "url": "https://research.meta.ai/blog/muse-ember"
        },
        {
          "title": "Meta · Muse Ember 开发指南",
          "titleEn": "Meta: Building with Muse Ember",
          "url": "https://dev.meta.ai/resources/blog/build-with-muse-ember"
        }
      ]
    },
    {
      "id": "groot-2",
      "date": "2026-11-09",
      "name": "GR00T 2",
      "company": "nvidia",
      "kind": "announcement",
      "milestone": false,
      "summary": "联合预测未来视频与机器人动作，支持机械臂、灵巧手和人形机器人。",
      "tags": [
        "具身智能",
        "机器人动作"
      ],
      "details": "GR00T 2 基于 Cosmos，结合人类视频与机器人示范学习物理交互，通过 WAM API 接受上层智能体的任务调度。同系列 Turbo 面向机器人本地实时控制。12 月 1 日，NVIDIA 披露富士康将模型用于服务器工厂自动化，Nexuni 正测试衣物处理，西门子正在评估工业用途。公开代码仍在计划中。",
      "dateNote": "采用 NVIDIA 11 月 9 日 CoRL 公告。计划公开不等于已经公开；不将机器人实验成功率作为语言模型的综合评分。",
      "sources": [
        {
          "title": "NVIDIA · CoRL 机器人模型与仿真进展",
          "titleEn": "NVIDIA: Robotics models and simulation at CoRL",
          "url": "https://blogs.nvidia.com/blog/robotics-simulation-advancements-corl/"
        },
        {
          "title": "NVIDIA Research · GR00T 2",
          "titleEn": "NVIDIA Research: GR00T 2",
          "url": "https://research.nvidia.com/labs/gear/gr00t-2/"
        },
        {
          "title": "NVIDIA · 工业试用进展",
          "titleEn": "NVIDIA · Industrial trials",
          "url": "https://nvidianews.nvidia.com/news/nvidia-open-models-advance-frontier-for-enterprises-and-industries"
        }
      ]
    },
    {
      "id": "gpt-image-2-6",
      "date": "2026-11-04",
      "name": "GPT Image 2.6 Sunburst / Flare",
      "company": "openai",
      "kind": "release",
      "milestone": false,
      "summary": "图像生成与编辑加入复杂度控制，支持 SVG、动画 GIF 和标注引导编辑。",
      "details": "Sunburst 面向精细构图与编辑，Flare 面向交互式生成。两个型号均接受文本和图像输入；标准 API 的未缓存文本输入为 $5 / 百万 tokens，图像输入和输出分别为 $8 / $30 / 百万图像 tokens，单张费用随尺寸与质量变化。",
      "dateNote": "采用 OpenAI API 更新日志的 11 月 4 日；同日发布的两个型号合并为一个家族节点。",
      "tags": [
        "图像生成",
        "图像编辑"
      ],
      "sources": [
        {
          "title": "OpenAI · API 发布记录",
          "titleEn": "OpenAI: API release log",
          "url": "https://developers.openai.com/api/docs/changelog"
        },
        {
          "title": "OpenAI · Sunburst 模型规格",
          "titleEn": "OpenAI: Sunburst specifications",
          "url": "https://developers.openai.com/api/docs/models/gpt-image-2.6-sunburst"
        },
        {
          "title": "OpenAI · Flare 模型规格",
          "titleEn": "OpenAI: Flare specifications",
          "url": "https://developers.openai.com/api/docs/models/gpt-image-2.6-flare"
        },
        {
          "title": "Artificial Analysis · 文生图评测",
          "titleEn": "Artificial Analysis: Text-to-image evaluation",
          "url": "https://artificialanalysis.ai/image/leaderboard/text-to-image"
        }
      ]
    },
    {
      "id": "gemini-omni-1-2-flash",
      "date": "2026-11-05",
      "name": "Gemini Omni 1.2 Flash",
      "company": "google",
      "kind": "release",
      "milestone": false,
      "summary": "原生视频生成延长至 15 秒，改进多轮编辑与参考一致性，并正式开放生产服务。",
      "details": "单次生成时长为 3–15 秒，提供 360p 草稿和 720p 输出，1080p 与 4K 为升采样。720p 生成价格为 $0.07 / 秒，比 1.1 降低 30%；已面向 Gemini API 与 Google Cloud 正式开放。",
      "dateNote": "采用 11 月 5 日的版本发布与正式开放公告，记录 1.2 的实质能力更新。",
      "tags": [
        "视频生成",
        "对话编辑",
        "原生音频"
      ],
      "sources": [
        {
          "title": "Google · Omni 1.2 发布与规格",
          "titleEn": "Google: Omni 1.2 release and specifications",
          "url": "https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemini-omni-1-2-flash/"
        }
      ]
    },
    {
      "id": "inkling-2-small",
      "date": "2026-11-05",
      "name": "Inkling 2 Small",
      "company": "thinking-machines",
      "kind": "release",
      "milestone": false,
      "summary": "Inkling 2 Small 可读取图文、编写代码并执行长程任务，开发者可以通过 Tinker 微调模型。",
      "details": "模型有 594B 总参数，每个 token 激活 17B 参数，可接受文本与图像并输出文本。Tinker 两个付费档的推理窗口均为 1M token，微调序列长度分别为 64K 和 256K。官方已在 Hugging Face 按 Apache 2.0 许可发布权重。",
      "dateNote": "11 月 5 日，Tinker 首次提供推理与微调。11 月 12 日，Thinking Machines 开放模型权重。时间线采用首次服务日期。",
      "tags": [
        "多模态",
        "MoE",
        "智能体"
      ],
      "sources": [
        {
          "title": "Thinking Machines · 发布公告",
          "titleEn": "Thinking Machines: Release announcement",
          "url": "https://thinkingmachines.ai/news/inkling-2-small/"
        },
        {
          "title": "Thinking Machines · 模型卡",
          "titleEn": "Thinking Machines: Model card",
          "url": "https://thinkingmachines.ai/model-card/inkling-2-small/"
        },
        {
          "title": "Thinking Machines · 模型权重与许可",
          "titleEn": "Thinking Machines · Model weights and license",
          "url": "https://huggingface.co/thinkingmachines/Inkling-2-Small"
        },
        {
          "title": "Tinker · 服务规格与价格",
          "titleEn": "Tinker: Service specifications and pricing",
          "url": "https://tinker-docs.thinkingmachines.ai/tinker/models/models_and_pricing/"
        },
        {
          "title": "Artificial Analysis · 独立评测",
          "titleEn": "Artificial Analysis: Independent evaluation",
          "url": "https://artificialanalysis.ai/models/inkling-2-small"
        }
      ]
    },
    {
      "id": "gpt-6-cyber",
      "date": "2026-11-05",
      "name": "GPT-6 Cyber",
      "company": "openai",
      "kind": "release",
      "milestone": false,
      "summary": "面向安全研究的专用模型，用于发现漏洞、在授权环境中复现问题及验证修复。",
      "details": "支持文本与图像输入、文本输出，提供 1,050,000 token 上下文和最多 128,000 token 输出。已向获批的 Daybreak Red 用户提供 API 与 Codex 访问。",
      "dateNote": "采用官方 11 月 5 日公告，记录面向获批客户的模型发布。",
      "tags": [
        "网络安全",
        "漏洞研究"
      ],
      "sources": [
        {
          "title": "OpenAI · GPT-6 Cyber 发布",
          "titleEn": "OpenAI: GPT-6 Cyber release",
          "url": "https://openai.com/index/introducing-gpt-6-cyber/"
        },
        {
          "title": "OpenAI · 模型规格与访问条件",
          "titleEn": "OpenAI: Model specifications and access requirements",
          "url": "https://developers.openai.com/api/docs/models/gpt-6-cyber"
        }
      ]
    },
    {
      "id": "hunyuan-hy4",
      "date": "2026-11-04",
      "name": "混元 Hy4",
      "company": "tencent",
      "kind": "release",
      "milestone": false,
      "summary": "正式版新增视觉理解与电脑操作，支持命令行和图形界面的多步骤任务。",
      "details": "Hy4 已接入腾讯云 TokenHub、WorkBuddy 和 CodeBuddy，支持图表分析和跨应用操作。11 月 20 日，腾讯按 Tencent Hy License 1.0 公开指令模型、FP8 量化版和基础模型权重。语言骨干约 7700 亿参数，每个 token 激活约 490 亿参数。",
      "dateNote": "Hy4 正式版于 11 月 4 日发布，11 月 20 日开放权重。8 月 28 日推出的 Hy4 Preview 单独收录。",
      "tags": [
        "视觉理解",
        "计算机操作",
        "开放权重"
      ],
      "searchAliases": [
        "HY4",
        "Hunyuan HY4",
        "混元 HY4 正式版",
        "Hy4 GA"
      ],
      "sources": [
        {
          "title": "腾讯 · Hy4 正式发布",
          "titleEn": "Tencent: Hy4 release announcement",
          "url": "https://www.tencent.com/zh-cn/tencent-launches-hy4-joining-the-ranks-of-the-worlds-leading-open-source-ai-models/"
        },
        {
          "title": "腾讯云 · TokenHub 模型规格",
          "titleEn": "Tencent Cloud: TokenHub model specifications",
          "url": "https://cloud.tencent.com/document/product/1823/130051"
        },
        {
          "title": "腾讯混元 · 权重与架构",
          "titleEn": "Tencent Hunyuan · Weights and architecture",
          "url": "https://github.com/Tencent-Hunyuan/Hy4"
        },
        {
          "title": "IT之家 · 权重开放日期交叉核验",
          "titleEn": "IT Home · Weight release date",
          "url": "https://www.ithome.com/1/029/841.htm"
        }
      ]
    },
    {
      "id": "nemotron-3-5-transcribe",
      "date": "2026-10-28",
      "name": "Nemotron 3.5 Transcribe",
      "company": "nvidia",
      "kind": "weights",
      "milestone": false,
      "summary": "以自然语言指令控制转写方式，将多语言转写、说话人标注与语音翻译整合到开放权重模型。",
      "details": "面向离线录音处理，支持 40 种语言转写、最长一小时录音与词级时间戳。结合语音编码器、说话人编码器和 Nemotron 3.5 Lightning 混合专家骨干，总参数约 34B、激活约 4.3B。公开 BF16、FP8、NVFP4 权重和微调工具；音频问答目前仅在英语上评测。",
      "dateNote": "采用 NVIDIA 研究页明确的 10 月 28 日发布日期；不采用更早的仓库创建或上传日期，11 月 2 日的 NeMo Voice Agent 接入也不另计为模型首发。",
      "tags": [
        "语音识别",
        "音频理解",
        "多语言"
      ],
      "searchAliases": [
        "NVIDIA-Nemotron-3.5-Transcribe-30B-A4B",
        "Nemotron Transcribe",
        "SALM"
      ],
      "sources": [
        {
          "title": "NVIDIA · 模型发布与技术报告",
          "titleEn": "NVIDIA · Model announcement and technical report",
          "url": "https://research.nvidia.com/labs/nemotron/NVIDIA-Nemotron-3.5-Transcribe/"
        },
        {
          "title": "NVIDIA · 模型卡与开放权重",
          "titleEn": "NVIDIA · Model card and weights",
          "url": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Transcribe-30B-A4B"
        },
        {
          "title": "NVIDIA · NeMo 训练与部署支持",
          "titleEn": "NVIDIA · NeMo training and deployment support",
          "url": "https://docs.nvidia.com/nemotron/nightly/nemotron/transcribe35/README.html"
        }
      ]
    },
    {
      "id": "krea-3",
      "date": "2026-10-12",
      "name": "Krea 3",
      "company": "krea",
      "kind": "release",
      "milestone": false,
      "summary": "以原生 2K 图像编辑与多图参考，保持人物、产品和文字在修改中的一致性。",
      "details": "Krea 的图像编辑模型提供 Fast 与 Ultra 等配置，可结合参考图和文字指令修改场景、材质与构图。11 月 3 日的技术报告披露了模型架构、多参考图训练、强化学习与推理优化。Ultra 已进入 AA 与 Arena 图像编辑榜单；各档位的速度、价格与参考图限制分别计算。",
      "dateNote": "采用官方新闻资料明确列出的 10 月 12 日首发日期。产品介绍文章标注 10 月 15 日并使用发布措辞，技术报告发表于 11 月 3 日；这三个日期分别保留。",
      "tags": [
        "图像编辑",
        "多图参考"
      ],
      "sources": [
        {
          "title": "Krea · 官方新闻资料与首发日期",
          "titleEn": "Krea · Official press kit and launch date",
          "url": "https://www.krea.ai/press"
        },
        {
          "title": "Krea · 产品介绍",
          "titleEn": "Krea · Product introduction",
          "url": "https://www.krea.ai/blog/introducing-krea-3"
        },
        {
          "title": "Krea · 技术报告",
          "titleEn": "Krea · Technical report",
          "url": "https://www.krea.ai/blog/krea-3-technical-report"
        },
        {
          "title": "Artificial Analysis · 图像编辑评测",
          "titleEn": "Artificial Analysis · Image editing evaluation",
          "url": "https://artificialanalysis.ai/image/leaderboard/editing"
        }
      ],
      "searchAliases": [
        "Krea 3 Ultra",
        "Krea 3 Fast"
      ]
    },
    {
      "id": "genie-4",
      "date": "2026-10-27",
      "name": "Genie 4",
      "company": "google",
      "kind": "preview",
      "milestone": false,
      "summary": "将实时可交互世界模拟与原生音频结合，支持键盘操作和文字指令改变场景。",
      "details": "Google DeepMind 的世界模型，结合 Gemini 系列能力维持场景外观、行为与连续性，同时生成环境音、音乐和对话。用户可在模拟过程中导航、调整镜头并改变场景。11 月 18 日，Project Genie 向符合条件的 Google AI Ultra 订阅者开放。11 月 19 日，开发者可通过 Gemini Interactions API 和 AI Studio 生成 720p、24 帧/秒的交互世界。视频输出含同步音频，标准费率约为每分钟 6.05 美元。",
      "dateNote": "10 月 27 日首次公布研究预览。产品与开发者接口分别于 11 月 18 日和 19 日开放。",
      "tags": [
        "世界模型",
        "实时交互",
        "原生音频"
      ],
      "sources": [
        {
          "title": "Google DeepMind · Genie 4 研究预览",
          "titleEn": "Google DeepMind · Genie 4 research preview",
          "url": "https://deepmind.google/blog/genie-4-a-new-generation-of-world-simulation/"
        },
        {
          "title": "Google · Project Genie",
          "titleEn": "Google · Project Genie",
          "url": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/genie-4-now-available-project-genie/"
        },
        {
          "title": "Google · Genie 4 开发者访问",
          "titleEn": "Google · Genie 4 developer access",
          "url": "https://blog.google/innovation-and-ai/technology/developers-tools/genie-4-in-gemini-api/"
        },
        {
          "title": "Google · 视频输出计费",
          "titleEn": "Google · Video output pricing",
          "url": "https://aistudio.google.com/docs/pricing#genie-4"
        }
      ]
    },
    {
      "id": "pika-h3-flex",
      "date": "2026-10-29",
      "name": "Pika H3 Flex",
      "company": "pika",
      "kind": "release",
      "milestone": false,
      "summary": "在 MiniMax H3 上后训练，以六步采样生成带音频的视频，并开放参考条件适配器。",
      "details": "支持文本、首尾帧和图像、视频、音频参考，面向镜头控制与视频编辑。开放包由 MiniMax H3 基础组件和 Pika LoRA 适配器组成，本地生成原生 480p / 768p 视频与混合立体声音频。1080p 至 4K 放大和独立音轨是 Pika 托管 API 的扩展功能；权重适用带地域与商业使用限制的 MiniMax H3 社区许可证。",
      "dateNote": "采用 Pika 技术公告的 10 月 29 日；这是 H3 的后训练模型版本，基础模型的发布时间另列。",
      "tags": [
        "视频生成",
        "六步采样",
        "开放权重"
      ],
      "sources": [
        {
          "title": "Pika · 技术公告",
          "titleEn": "Pika · Technical announcement",
          "url": "https://pika.art/blog/pika-h3-flex-research"
        },
        {
          "title": "Pika · 模型卡与权重",
          "titleEn": "Pika · Model card and weights",
          "url": "https://huggingface.co/Pika-Labs/Pika-H3-Flex"
        },
        {
          "title": "Pika · 权重许可证",
          "titleEn": "Pika · Weight license",
          "url": "https://huggingface.co/Pika-Labs/Pika-H3-Flex/raw/main/LICENSE"
        },
        {
          "title": "Pika · 参考视频 API",
          "titleEn": "Pika · Reference-to-video API",
          "url": "https://dev.pika.art/models/pika/pika-h3-flex/reference-to-video"
        }
      ]
    },
    {
      "id": "mai-image-2-7",
      "date": "2026-10-27",
      "name": "MAI Image 2.7",
      "company": "microsoft",
      "kind": "preview",
      "milestone": false,
      "summary": "从图像编辑预览扩展到文生图，提供标准版与 Flash 版。",
      "details": "10 月 27 日首先开放图像编辑。11 月 17 日，标准版与 Flash 版在 Microsoft Foundry 公开预览，均支持文生图和编辑。11 月 18 日核对的 Artificial Analysis 图像编辑偏好榜中，标准版获 1215 Elo，基于 5478 次投票。",
      "dateNote": "时间线保留 10 月 27 日首次公开预览的日期。Foundry 上线和新增文生图功能记于 11 月 17 日。",
      "tags": [
        "图像生成",
        "图像编辑",
        "预览"
      ],
      "sources": [
        {
          "title": "Microsoft AI · 图像编辑预览",
          "titleEn": "Microsoft AI · Image-editing preview",
          "url": "https://microsoft.ai/news/mai-image-2-7-debut/"
        },
        {
          "title": "Microsoft AI · Foundry 公开预览",
          "titleEn": "Microsoft AI · Foundry public preview",
          "url": "https://microsoft.ai/news/introducing-mai-image-2-7/"
        },
        {
          "title": "Artificial Analysis · 图像编辑偏好榜",
          "titleEn": "Artificial Analysis · Image editing leaderboard",
          "url": "https://artificialanalysis.ai/image/leaderboard/editing"
        }
      ],
      "searchAliases": [
        "MAI Image 2.7 Flash",
        "MAI-Image-2.7"
      ]
    },
    {
      "id": "lfm-3",
      "date": "2026-10-27",
      "name": "LFM3",
      "company": "liquid",
      "kind": "weights",
      "milestone": false,
      "summary": "面向端侧部署的约 2B 参数模型家族，以同一混合架构覆盖文本、视觉、音频与决策任务。",
      "details": "结合门控短卷积、滑动窗口注意力与全局注意力，开放基础模型及六个后训练型号。文本型号 LFM3-1.7B 提供 256K 上下文；VL 为 128K，Audio 和 Omni 为 32K。Omni 可理解带音轨的视频并输出文本或语音，d1 型号输出结构化决策。各型号采用 LFM Open License v1.0，商用受营收门槛约束。",
      "dateNote": "采用官方 10 月 27 日家族发布公告；各模态与决策分支合并为本次家族节点，不按权重格式重复计数。",
      "tags": [
        "端侧模型",
        "多模态",
        "混合架构"
      ],
      "sources": [
        {
          "title": "Liquid AI · LFM3 发布",
          "titleEn": "Liquid AI · LFM3 announcement",
          "url": "https://www.liquid.ai/blog/lfm3"
        },
        {
          "title": "Liquid AI · 文本模型卡",
          "titleEn": "Liquid AI · Text model card",
          "url": "https://huggingface.co/LiquidAI/LFM3-1.7B"
        },
        {
          "title": "Liquid AI · 多模态模型卡",
          "titleEn": "Liquid AI · Omni model card",
          "url": "https://huggingface.co/LiquidAI/LFM3-Omni-2B"
        }
      ]
    },
    {
      "id": "gemini-4-carbon",
      "date": "2026-10-28",
      "name": "Gemini 4 Carbon",
      "company": "google",
      "kind": "announcement",
      "milestone": false,
      "summary": "面向复杂编程、长程智能体任务与网络防御的多模态模型，先向受信合作伙伴开放。",
      "details": "在 Gemini 4 Argon 之后继续改进软件工程、科学任务和多模态理解。10 月先向部分网络防御团队开放。11 月 10 日起，付费开发者和企业可通过 API 使用，Google AI Ultra 订阅者也开始在 Gemini 应用等产品中获得访问权限。",
      "dateNote": "10 月 28 日公布模型并开始受限访问，11 月 10 日向付费开发者开放 API。",
      "tags": [
        "多模态",
        "长程任务",
        "网络防御"
      ],
      "sources": [
        {
          "title": "Google · Carbon 发布公告",
          "titleEn": "Google · Carbon announcement",
          "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/"
        },
        {
          "title": "Google · API 与产品开放",
          "titleEn": "Google · API and product rollout",
          "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/"
        }
      ]
    },
    {
      "id": "gpt-6-1-terra",
      "date": "2026-10-26",
      "name": "GPT-6.1 Terra",
      "company": "openai",
      "kind": "release",
      "summary": "面向视觉推理、计算机操作与日常编程任务，以较低价格提供百万级上下文。",
      "details": "支持文本与图像输入、文本输出，通过 OpenAI API、ChatGPT Work 和 Codex 提供。上下文为 1,050,000 tokens，最大输出 128,000 tokens；可调节推理深度，工具调用需使用 Responses API。标准 API 每百万输入、输出 tokens 分别为 1 美元和 5 美元，长上下文另有费率。",
      "dateNote": "采用 OpenAI API 发布日志的 2026 年 10 月 26 日；产品分批开放与推理档位不另列为模型节点。",
      "tags": [
        "多模态",
        "计算机操作",
        "推理"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "OpenAI · 正式发布",
          "titleEn": "OpenAI · Release announcement",
          "url": "https://openai.com/index/introducing-gpt-6-1-terra/"
        },
        {
          "title": "OpenAI · API 发布日志",
          "titleEn": "OpenAI · API changelog",
          "url": "https://developers.openai.com/api/docs/changelog"
        },
        {
          "title": "OpenAI · 模型规格",
          "titleEn": "OpenAI · Model specifications",
          "url": "https://developers.openai.com/api/docs/models/gpt-6.1-terra"
        }
      ]
    },
    {
      "id": "ideogram-vector-1",
      "date": "2026-10-22",
      "name": "Ideogram Vector",
      "company": "ideogram",
      "kind": "release",
      "summary": "将文字描述或已有图像转为可编辑 SVG，面向标志、字体图形与插画设计。",
      "details": "Ideogram 的首个专用矢量模型，可根据提示词和可选参考图生成 SVG，也可将已有位图转换为矢量。输出由可缩放、可分别编辑的形状组成，可在 Figma、Illustrator 等工具中调整。通过 Ideogram 产品与 API 提供，API 依质量按每个 SVG 文件计费。",
      "dateNote": "采用 Ideogram 官方公告的 2026 年 10 月 22 日；后续合作平台的接入日期不作为模型首发日期。",
      "tags": [
        "图像生成",
        "矢量图形",
        "SVG"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Ideogram · 模型介绍",
          "titleEn": "Ideogram · Model introduction",
          "url": "https://ideogram.ai/models/vector/"
        },
        {
          "title": "Ideogram · 发布公告",
          "titleEn": "Ideogram · Release announcement",
          "url": "https://x.com/ideogram_ai/status/2113300317584720259"
        },
        {
          "title": "Ideogram · SVG 生成 API",
          "titleEn": "Ideogram · SVG generation API",
          "url": "https://developer.ideogram.ai/v2/api-reference/vectors/generate-svg"
        }
      ]
    },
    {
      "id": "flux-3-max",
      "date": "2026-10-19",
      "name": "FLUX 3 Max",
      "company": "fal",
      "kind": "release",
      "milestone": false,
      "summary": "在 FLUX 3 基础上进行后训练与推理优化，提供文本、图像和关键帧驱动的视频生成。",
      "details": "由 fal Research 与 Black Forest Labs 合作开发，结合强化学习与模型推理优化，面向需要反复迭代的视频制作。通过 fal API 提供，支持 5–20 秒片段、默认 720p 输出、1080p 放大及可选生成音频；这是模型后训练版本。",
      "dateNote": "采用 fal 署名发布稿明确的 10 月 19 日开放日期。该版本在 FLUX 3 基础上继续训练，与基础模型首次发布分开记录。",
      "tags": [
        "视频生成"
      ],
      "sources": [
        {
          "title": "fal · FLUX 3 Max",
          "titleEn": "fal · FLUX 3 Max",
          "url": "https://fal.ai/flux-3-max"
        },
        {
          "title": "fal · API 规格",
          "titleEn": "fal · API specifications",
          "url": "https://fal.ai/models/blackforestlabs/flux-3-max/text-to-video"
        },
        {
          "title": "fal · 署名发布稿（PR Newswire）",
          "titleEn": "fal · Issuer-authored release (PR Newswire)",
          "url": "https://www.prnewswire.com/news-releases/fal-launches-flux-3-max-delivering-1-tier-image-to-video-quality-at-industry-leading-speeds-302913033.html"
        }
      ]
    },
    {
      "id": "canva-craft",
      "date": "2026-10-22",
      "name": "Canva Craft",
      "company": "canva",
      "kind": "release",
      "milestone": false,
      "summary": "将构图规划与图像渲染分为两阶段，面向设计中的文字、布局和视觉层次生成图像。",
      "details": "通过 Canva Dream Lab 与公共 API 提供，支持最高 2K 输出和 30 多种宽高比。输出图像可交由 Magic Layers 转为可编辑元素；参考图输入、更深入的编辑以及 fast、ultrafast 版本仍属后续计划。",
      "dateNote": "采用 Canva 官方新闻稿的 10 月 22 日发布时间；节点记录已经开放的文生图模型，不将后续规划视为已提供能力。",
      "tags": [
        "图像生成"
      ],
      "sources": [
        {
          "title": "Canva · 模型发布",
          "titleEn": "Canva · Model announcement",
          "url": "https://www.canva.com/newsroom/news/canva-craft/"
        },
        {
          "title": "Canva · 图像生成 API 公告",
          "titleEn": "Canva · Image-generation API announcement",
          "url": "https://community.canva.dev/t/connect-api-canva-craft-is-now-available-for-image-generation/8999"
        },
        {
          "title": "Artificial Analysis · 文生图",
          "titleEn": "Artificial Analysis · Text-to-image",
          "url": "https://artificialanalysis.ai/image/leaderboard/text-to-image"
        }
      ]
    },
    {
      "id": "kimi-k3-1-pro",
      "date": "2026-10-23",
      "name": "Kimi K3.1 Pro",
      "company": "moonshot",
      "kind": "release",
      "milestone": false,
      "summary": "强化编程、空间推理和长程任务能力，提供百万级上下文与标准、高速两种服务版本。",
      "details": "支持文本、图像与视频输入，输出文本，通过 Kimi Code 与 API 提供。始终启用思考，提供 low、high、max 三档推理深度；Highspeed 为同等能力的高速服务版本。完整权重现已公开，采用 Kimi K3.1-Pro 自定义许可，部分商业使用需遵守附加条件。",
      "dateNote": "保留 Kimi Code 日志记录的 10 月 23 日首次可用日期；后续权重公开更新于本条目，不改写首发日期。",
      "tags": [
        "多模态",
        "推理",
        "长上下文"
      ],
      "sources": [
        {
          "title": "Kimi · 产品可用日期",
          "titleEn": "Kimi · Availability announcement",
          "url": "https://www.kimi.com/code/docs/en/kimi-code/whats-new.html"
        },
        {
          "title": "Kimi · 研究介绍",
          "titleEn": "Kimi · Research introduction",
          "url": "https://www.kimi.com/en/blog/kimi-k3-1-pro"
        },
        {
          "title": "Kimi · 模型与调用说明",
          "titleEn": "Kimi · Model and API guide",
          "url": "https://platform.kimi.ai/docs/guide/kimi-k3-1-pro-quickstart"
        },
        {
          "title": "Kimi · 官方开放权重",
          "titleEn": "Kimi: Official model weights",
          "url": "https://huggingface.co/moonshotai/Kimi-K3.1-Pro"
        },
        {
          "title": "Kimi · 权重许可证",
          "titleEn": "Kimi: Model license",
          "url": "https://huggingface.co/moonshotai/Kimi-K3.1-Pro/blob/main/LICENSE"
        }
      ]
    },
    {
      "id": "minimax-m3-1-flash",
      "date": "2026-10-19",
      "name": "MiniMax M3.1 Flash",
      "company": "minimax",
      "kind": "release",
      "milestone": false,
      "summary": "面向编程、电脑操作和多步骤任务的多模态推理模型，提供百万级上下文与可调思考深度。",
      "details": "支持文本、图像和视频输入，输出文本，可通过 MiniMax API、M Plan 和 MiniMax Code 使用，提供五档思考深度。随后公开完整权重，支持本地部署。权重采用 MiniMax Community License，商用涉及署名、通知与特定营收条件下的额外授权。",
      "dateNote": "采用 10 月 19 日正式版发布日期；后续权重开放合入本条，不另建首发节点。",
      "tags": [
        "多模态",
        "智能体",
        "长上下文"
      ],
      "sources": [
        {
          "title": "MiniMax · 官方发布",
          "titleEn": "MiniMax: Official announcement",
          "url": "https://www.minimax.io/blog/minimax-m31f"
        },
        {
          "title": "MiniMax · 发布日志",
          "titleEn": "MiniMax: Release notes",
          "url": "https://platform.minimax.io/docs/release-notes/models"
        },
        {
          "title": "MiniMax · 模型文档",
          "titleEn": "MiniMax: Model documentation",
          "url": "https://platform.minimax.io/docs/guides/text-generation"
        },
        {
          "title": "MiniMax · 权重与许可",
          "titleEn": "MiniMax · Weights and license",
          "url": "https://huggingface.co/MiniMaxAI/MiniMax-M3.1-Flash"
        }
      ],
      "searchAliases": [
        "MiniMax-M3.1-Flash",
        "MiniMax M3.1 Flash Preview",
        "Space Bunny"
      ]
    },
    {
      "id": "mercury-3",
      "date": "2026-10-19",
      "name": "Mercury 3",
      "company": "inception",
      "kind": "release",
      "milestone": false,
      "summary": "以扩散方式生成文本的语言模型，将上下文扩展至百万级，并支持推理、工具调用和结构化输出。",
      "details": "通过并行去噪逐步生成文本，用于低延迟对话、编程和智能体任务。提供 OpenAI 兼容 API，支持四档推理深度，最大输出 131,072 tokens。发布时可通过 Inception、OpenRouter、Baseten 和 Vercel 使用；该型号仅接受和输出文本。",
      "dateNote": "采用 Inception 官方公告的 2026 年 10 月 19 日；当日开放 API，区别于此前的 Mercury、Mercury 2 和 2.5。",
      "tags": [
        "扩散模型",
        "推理",
        "长上下文"
      ],
      "sources": [
        {
          "title": "Inception · 官方发布",
          "titleEn": "Inception: Official announcement",
          "url": "https://www.inceptionlabs.ai/blog/introducing-mercury-3"
        },
        {
          "title": "Inception · 模型与价格",
          "titleEn": "Inception: Models and pricing",
          "url": "https://docs.inceptionlabs.ai/get-started/models"
        },
        {
          "title": "Inception · 扩散生成说明",
          "titleEn": "Inception: Streaming and diffusion",
          "url": "https://docs.inceptionlabs.ai/capabilities/streaming"
        }
      ],
      "searchAliases": [
        "mercury-3",
        "Mercury3"
      ]
    },

    {
      "id": "dall-e",
      "date": "2021-01-05",
      "name": "DALL·E",
      "company": "openai",
      "kind": "announcement",
      "summary": "以 120 亿参数的自回归模型根据自然语言生成图像，展示组合概念与图像补全能力。",
      "details": "将文本和图像离散编码放进同一序列，用 Transformer 逐步生成图像。2021 年 1 月首次公开研究结果，论文随后于 2 月提交；完整生成模型未开放，后续公开的仓库仅包含离散 VAE。",
      "dateNote": "采用首次研究公告的 2021 年 1 月 5 日；论文于 2 月 24 日提交 arXiv。本节点不表示 API 上线或完整模型权重开放。",
      "tags": [
        "图像生成",
        "自回归"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "OpenAI · 首次研究公告",
          "titleEn": "OpenAI: First research announcement",
          "url": "https://openai.com/index/dall-e/"
        },
        {
          "title": "原始论文 · arXiv",
          "titleEn": "Original paper: arXiv",
          "url": "https://arxiv.org/abs/2102.12092"
        },
        {
          "title": "OpenAI · 公开代码范围",
          "titleEn": "OpenAI: Scope of the public code",
          "url": "https://github.com/openai/DALL-E"
        }
      ],
      "searchAliases": [
        "DALL-E",
        "DALL E",
        "DALL-E 1"
      ]
    },
    {
      "id": "dall-e-2",
      "date": "2022-04-06",
      "name": "DALL·E 2",
      "company": "openai",
      "kind": "preview",
      "summary": "将 CLIP 图像表示与扩散生成结合，支持文本生成、局部重绘和图像变体。",
      "details": "由先验模型预测 CLIP 图像表示，再由扩散解码器生成图像。首次以限量研究预览提供，随后扩大至公开服务；截至 2022 年 9 月，官方报告已有 150 多万用户每天创建超过 200 万张图像。模型权重未公开。",
      "dateNote": "采用官方系统卡明确记录的 2022 年 4 月 6 日研究预览日期；4 月 13 日论文提交、9 月取消候补名单及后续 API 开放不另计为模型首发。",
      "tags": [
        "图像生成",
        "图像编辑",
        "扩散模型"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "OpenAI · 模型介绍",
          "titleEn": "OpenAI: Model introduction",
          "url": "https://openai.com/index/dall-e-2/"
        },
        {
          "title": "OpenAI · 研究预览系统卡",
          "titleEn": "OpenAI: Research preview system card",
          "url": "https://github.com/openai/dalle-2-preview/blob/main/system-card.md"
        },
        {
          "title": "原始论文 · arXiv",
          "titleEn": "Original paper: arXiv",
          "url": "https://arxiv.org/abs/2204.06125"
        },
        {
          "title": "OpenAI · 公开服务与使用情况",
          "titleEn": "OpenAI: Public access and adoption",
          "url": "https://openai.com/index/dall-e-now-available-without-waitlist/"
        }
      ],
      "searchAliases": [
        "DALL-E 2",
        "DALL E 2"
      ]
    },
    {
      "id": "imagen",
      "date": "2022-05-23",
      "name": "Imagen",
      "company": "google",
      "kind": "paper",
      "summary": "将冻结的大型文本编码器与级联扩散模型结合，研究语言理解对图像生成的作用。",
      "details": "使用 T5-XXL 编码文本，再通过级联扩散逐步生成 1024×1024 图像。论文显示扩大文本编码器可改善提示词对齐，并提出 DrawBench 评测。首次公开为研究论文及示例，当时未提供公开试用、代码或模型权重。",
      "dateNote": "采用论文于 2022 年 5 月 23 日提交 arXiv 的日期；此为研究公开，后续商业 Imagen 服务的接入日期不作为该研究模型的首发日期。",
      "tags": [
        "图像生成",
        "扩散模型"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "Google Research · 项目主页",
          "titleEn": "Google Research: Project page",
          "url": "https://imagen.research.google/"
        },
        {
          "title": "原始论文 · arXiv",
          "titleEn": "Original paper: arXiv",
          "url": "https://arxiv.org/abs/2205.11487"
        }
      ]
    },
    {
      "id": "stable-diffusion-1",
      "date": "2022-08-22",
      "name": "Stable Diffusion",
      "company": "stability",
      "kind": "weights",
      "summary": "公开文生图模型权重与推理代码，使潜空间扩散模型能够在本地运行和定制。",
      "details": "由 CompVis、Stability AI 与 Runway 合作推出，首批面向公众的推荐权重为 v1.4。以 CLIP 文本编码器控制潜空间去噪，提供文生图和文本引导的图生图流程；训练分辨率为 512 × 512。权重采用 CreativeML OpenRAIL-M 许可，允许商用并附使用范围限制。",
      "dateNote": "采用 2022 年 8 月 22 日公众权重发布日；此前面向研究人员的访问和潜空间扩散论文不作为此节点日期。",
      "tags": [
        "图像生成",
        "潜空间扩散",
        "开放权重"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "Stability AI · 公开发布",
          "titleEn": "Stability AI: Public release",
          "url": "https://stability.ai/news-updates/stable-diffusion-public-release"
        },
        {
          "title": "CompVis · 模型卡与权重",
          "titleEn": "CompVis: Model card and weights",
          "url": "https://huggingface.co/CompVis/stable-diffusion-v1-4"
        },
        {
          "title": "CompVis · 官方实现",
          "titleEn": "CompVis: Reference implementation",
          "url": "https://github.com/CompVis/stable-diffusion"
        }
      ],
      "searchAliases": [
        "Stable Diffusion 1.4",
        "SD 1.4",
        "SD1",
        "稳定扩散"
      ]
    },
    {
      "id": "sdxl-1",
      "date": "2023-07-26",
      "name": "SDXL 1.0",
      "company": "stability",
      "kind": "weights",
      "summary": "开放面向 1024 像素图像生成的基础模型与精修模型，支持多种宽高比和定制训练。",
      "details": "在潜空间扩散架构中加入第二个文本编码器，并扩大去噪网络。基础模型可独立生成图像，也可交由可选的 refiner 完成最后的去噪步骤；首发同步提供权重、推理代码及云端服务。权重采用 CreativeML OpenRAIL++-M 许可。",
      "dateNote": "采用 SDXL 1.0 权重正式发布日 2023 年 7 月 26 日；不使用 0.9 研究版或 7 月 4 日技术报告的日期。",
      "tags": [
        "图像生成",
        "潜空间扩散",
        "开放权重"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Stability AI · SDXL 1.0 发布",
          "titleEn": "Stability AI: SDXL 1.0 announcement",
          "url": "https://stability.ai/news-updates/stable-diffusion-sdxl-1-announcement"
        },
        {
          "title": "Stability AI · 模型卡与权重",
          "titleEn": "Stability AI: Model card and weights",
          "url": "https://huggingface.co/stabilityai/stable-diffusion-xl-base-1.0"
        },
        {
          "title": "Stability AI · 发布记录",
          "titleEn": "Stability AI: Release history",
          "url": "https://github.com/Stability-AI/generative-models"
        }
      ],
      "searchAliases": [
        "Stable Diffusion XL",
        "SDXL"
      ]
    },
    {
      "id": "dall-e-3",
      "date": "2023-09-20",
      "name": "DALL·E 3",
      "company": "openai",
      "kind": "preview",
      "summary": "通过更完整的训练图像描述改善提示词遵循，并接入 ChatGPT 的对话式图像创作。",
      "details": "针对长提示词、物体细节和图中文字改进生成效果，ChatGPT 可协助整理图像描述。2023 年 9 月公布研究预览，10 月向 ChatGPT Plus 与 Enterprise 提供；模型本身接受文本并输出图像，权重未公开。",
      "dateNote": "采用 2023 年 9 月 20 日研究预览公告；10 月 19 日的 ChatGPT 扩大开放属于后续接入，不替换首次公开日期。",
      "tags": [
        "图像生成",
        "提示词遵循"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "OpenAI · 模型介绍",
          "titleEn": "OpenAI: Model introduction",
          "url": "https://openai.com/index/dall-e-3/"
        },
        {
          "title": "OpenAI 账号公告 · 论坛嵌入存档",
          "titleEn": "OpenAI account announcement: Forum embed archive",
          "url": "https://community.openai.com/t/dall-e-3-announcement-coming-soon/385170"
        },
        {
          "title": "OpenAI · ChatGPT 开放说明",
          "titleEn": "OpenAI: ChatGPT availability",
          "url": "https://openai.com/index/dall-e-3-is-now-available-in-chatgpt-plus-and-enterprise/"
        }
      ],
      "searchAliases": [
        "DALL-E 3",
        "DALL E 3"
      ]
    },
    {
      "id": "midjourney-v6",
      "date": "2023-12-20",
      "name": "Midjourney V6",
      "company": "midjourney",
      "kind": "preview",
      "summary": "增强长提示词理解、画面一致性与图像参考能力，扩展 Midjourney 的图像创作控制。",
      "details": "V6 首次向用户开放时为 Alpha 版本，支持文本与参考图像生成图片。官方版本史记录其于 2024 年 2 月 14 日成为默认版本；该日期不作为首次发布。模型通过 Midjourney 服务提供，权重未公开。",
      "dateNote": "采用 Midjourney 官方版本文档明确标注的 2023 年 12 月 20 日。部分媒体使用 12 月 21 日，不替代官方日历日期；2024 年 2 月 14 日是默认版本切换。",
      "tags": [
        "图像生成",
        "图像参考"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Midjourney · 历代版本与发布日期",
          "titleEn": "Midjourney · Version history",
          "url": "https://docs.midjourney.com/hc/en-us/articles/33329788681101-Legacy-Features"
        },
        {
          "title": "Artificial Analysis · 2025 年第三季度报告",
          "titleEn": "Artificial Analysis: Q3 2025 report",
          "url": "https://artificialanalysis.ai/downloads/state-of-ai/2025/Q3-2025-Artificial-Analysis-State-of-AI-Highlights-Report.pdf"
        }
      ]
    },
    {
      "id": "imagen-3",
      "date": "2024-05-14",
      "name": "Imagen 3",
      "company": "google",
      "kind": "preview",
      "summary": "改进图像细节、长提示词遵循和文字渲染，通过 ImageFX 提供早期创作体验。",
      "details": "Google I/O 2024 公布的新一代文本生成图像模型，首先向选定创作者提供 ImageFX 私有预览，并开放候补名单。随后进入 Google 的图像创作与云端服务；完整模型权重未公开。",
      "dateNote": "采用 2024 年 5 月 14 日首次公告及私有预览日期；8 月论文、后续 ImageFX 扩大开放和 Vertex AI 接入不替换该日期。",
      "tags": [
        "图像生成",
        "提示词遵循"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Google · I/O 2024 官方发布",
          "titleEn": "Google: I/O 2024 announcement",
          "url": "https://blog.google/innovation-and-ai/products/google-generative-ai-veo-imagen-3/"
        },
        {
          "title": "Google · Imagen 3 论文",
          "titleEn": "Google: Imagen 3 paper",
          "url": "https://arxiv.org/abs/2408.07009"
        },
        {
          "title": "Google Cloud · 模型文档",
          "titleEn": "Google Cloud: Model documentation",
          "url": "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models/imagen/3-0-generate"
        }
      ]
    },
    {
      "id": "flux-1-open",
      "date": "2024-08-01",
      "name": "FLUX.1 dev / schnell",
      "company": "bfl",
      "kind": "weights",
      "summary": "FLUX.1 dev / schnell 同日开放文生图权重。两款模型均有 120 亿参数，dev 面向高质量生成，schnell 可少步生成。",
      "details": "采用整流流 Transformer 架构：dev 使用引导蒸馏，schnell 可在 1–4 步生成图像，并接入 ComfyUI 与 Diffusers。dev 权重采用非商业许可，schnell 采用 Apache 2.0；同日推出的 pro 通过 API 提供，不属于本节点的开放权重范围。",
      "dateNote": "采用 Black Forest Labs 于 2024 年 8 月 1 日发布 FLUX.1 的官方公告；同日开放的 dev 与 schnell 合并记录。",
      "tags": [
        "图像生成",
        "流匹配",
        "开放权重"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Black Forest Labs · FLUX.1 发布",
          "titleEn": "Black Forest Labs: FLUX.1 announcement",
          "url": "https://bfl.ai/blog/24-08-01-bfl"
        },
        {
          "title": "FLUX.1 dev · 模型卡与权重",
          "titleEn": "FLUX.1 dev: Model card and weights",
          "url": "https://huggingface.co/black-forest-labs/FLUX.1-dev"
        },
        {
          "title": "FLUX.1 schnell · 模型卡与权重",
          "titleEn": "FLUX.1 schnell: Model card and weights",
          "url": "https://huggingface.co/black-forest-labs/FLUX.1-schnell"
        }
      ]
    },
    {
      "id": "gpt-4o-image",
      "date": "2025-03-25",
      "name": "GPT-4o 图像生成",
      "company": "openai",
      "kind": "release",
      "summary": "将原生图像生成带入 ChatGPT，支持图中文字、多轮修改和参考图编辑。",
      "details": "结合文本与图像输入，在多轮对话中生成和修改图像。2025 年 3 月开始向 ChatGPT 用户推出；4 月 23 日同一图像生成能力以 gpt-image-1 接入 API。官方报告首周已有超过 1.3 亿用户生成逾 7 亿张图像。此节点独立记录图像生成开放，不改变 2024 年 GPT-4o 的原始发布日期。",
      "dateNote": "采用 2025 年 3 月 25 日 ChatGPT 原生图像生成公告；4 月 23 日的 gpt-image-1 API 开放合并记在详情，不重复建立同能力节点。",
      "tags": [
        "图像生成",
        "图像编辑",
        "多模态"
      ],
      "milestone": true,
      "sources": [
        {
          "title": "OpenAI · 原生图像生成发布",
          "titleEn": "OpenAI: Native image generation launch",
          "url": "https://openai.com/index/introducing-4o-image-generation/"
        },
        {
          "title": "OpenAI · gpt-image-1 API 开放",
          "titleEn": "OpenAI: gpt-image-1 API launch",
          "url": "https://openai.com/index/image-generation-api/"
        },
        {
          "title": "OpenAI · gpt-image-1 模型文档",
          "titleEn": "OpenAI: gpt-image-1 model documentation",
          "url": "https://developers.openai.com/api/docs/models/gpt-image-1"
        }
      ],
      "searchAliases": [
        "gpt-image-1",
        "4o image generation",
        "GPT Image 1"
      ]
    },
    {
      "id": "imagen-4",
      "date": "2025-05-20",
      "name": "Imagen 4",
      "company": "google",
      "kind": "release",
      "summary": "改善图像细节与文字排版，支持最高 2K 输出并进入 Gemini 与创作工具。",
      "details": "采用潜在扩散架构，重点改善材质细节、拼写和布局。发布时进入 Gemini，并配合 Flow 等创作工具；Vertex AI 同日公布预览端点。公开生成接口接受文本输入，不支持图像编辑。",
      "dateNote": "采用 2025 年 5 月 20 日 Google I/O 公布及产品接入日期；后续 API 正式版和 Fast、Ultra 变体不在此拆分为独立首发。",
      "tags": [
        "图像生成",
        "文字渲染"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Google · I/O 2025 官方发布",
          "titleEn": "Google: I/O 2025 announcement",
          "url": "https://blog.google/innovation-and-ai/products/generative-media-models-io-2025/"
        },
        {
          "title": "Google DeepMind · 模型卡",
          "titleEn": "Google DeepMind: Model card",
          "url": "https://storage.googleapis.com/deepmind-media/Model-Cards/Imagen-4-Model-Card.pdf"
        },
        {
          "title": "Google Cloud · Vertex AI 预览说明",
          "titleEn": "Google Cloud: Vertex AI preview announcement",
          "url": "https://cloud.google.com/blog/products/ai-machine-learning/announcing-veo-3-imagen-4-and-lyria-2-on-vertex-ai"
        }
      ]
    },
    {
      "id": "flux-1-kontext-dev",
      "date": "2025-06-26",
      "name": "FLUX.1 Kontext dev",
      "company": "bfl",
      "kind": "weights",
      "summary": "开放基于文字指令的图像编辑模型，支持连续修改与主体一致性保持。",
      "details": "以 12B 整流流 Transformer 接收图像和编辑指令，可调整局部内容或整体场景。dev 权重专注图像编辑，并与现有 FLUX 推理代码、ComfyUI 和 Diffusers 配合使用；采用 FLUX.1 非商业许可。",
      "dateNote": "采用 2025 年 6 月 26 日 dev 权重公开日；5 月 29 日发布的是 pro / max API，dev 当时仍为私测。",
      "tags": [
        "图像生成",
        "图像编辑",
        "流匹配",
        "开放权重"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Black Forest Labs · Kontext dev 权重发布",
          "titleEn": "Black Forest Labs: Kontext dev weight release",
          "url": "https://bfl.ai/blog/flux-1-kontext-dev"
        },
        {
          "title": "Black Forest Labs · 模型卡与权重",
          "titleEn": "Black Forest Labs: Model card and weights",
          "url": "https://huggingface.co/black-forest-labs/FLUX.1-Kontext-dev"
        },
        {
          "title": "Black Forest Labs · 首次预览与访问范围",
          "titleEn": "Black Forest Labs: Initial preview and access scope",
          "url": "https://bfl.ai/blog/flux-1-kontext"
        }
      ]
    },
    {
      "id": "qwen-image",
      "date": "2025-08-04",
      "name": "Qwen-Image",
      "company": "qwen",
      "kind": "weights",
      "summary": "开放 20B 图像生成模型，面向中英文文字渲染、复杂排版和多种视觉风格。",
      "details": "采用多模态扩散 Transformer（MMDiT）架构，首批开放权重用于文本生成图像，并以 Apache 2.0 许可提供。模型支持通过 Diffusers 部署，ComfyUI 于次日提供原生支持；图像编辑权重 Qwen-Image-Edit 于 8 月 18 日另行发布。",
      "dateNote": "采用官方发布文章、模型卡与仓库发布日志共同确认的 2025 年 8 月 4 日权重发布日期，不将后续编辑模型合并为首日能力。",
      "tags": [
        "图像生成",
        "文字渲染",
        "开放权重"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Qwen · 官方发布",
          "titleEn": "Qwen: Official announcement",
          "url": "https://qwenlm.github.io/blog/qwen-image/"
        },
        {
          "title": "Qwen · 模型卡与权重",
          "titleEn": "Qwen: Model card and weights",
          "url": "https://huggingface.co/Qwen/Qwen-Image"
        },
        {
          "title": "Qwen · 官方仓库",
          "titleEn": "Qwen: Official repository",
          "url": "https://github.com/QwenLM/Qwen-Image"
        }
      ]
    },
    {
      "id": "seedream-4",
      "date": "2025-09-09",
      "name": "Seedream 4.0",
      "company": "bytedance",
      "kind": "release",
      "summary": "将图像生成与编辑统一在同一模型中，支持多图参考、组图生成和最高 4K 输出。",
      "details": "接受文本、图像或组合输入，可完成文生图、单图与多图编辑及图像组合。发布当日上线即梦、豆包和火山方舟，后续接入第三方推理平台。模型以托管服务提供，权重未公开。",
      "dateNote": "采用 Seed 官方公告的 2025 年 9 月 9 日；技术报告的 9 月 24 日与第三方平台接入日期不作为首次发布。",
      "tags": [
        "图像生成",
        "图像编辑",
        "多图参考"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "ByteDance Seed · 官方发布",
          "titleEn": "ByteDance Seed: Official announcement",
          "url": "https://seed.bytedance.com/en/blog/seedream-4-0-officially-released-beyond-drawing-into-imagination"
        },
        {
          "title": "Seedream 4.0 · 技术报告",
          "titleEn": "Seedream 4.0: Technical report",
          "url": "https://arxiv.org/abs/2509.20427"
        },
        {
          "title": "Artificial Analysis · 2025 年第三季度报告",
          "titleEn": "Artificial Analysis: Q3 2025 report",
          "url": "https://artificialanalysis.ai/downloads/state-of-ai/2025/Q3-2025-Artificial-Analysis-State-of-AI-Highlights-Report.pdf"
        }
      ],
      "searchAliases": [
        "即梦",
        "Seedream 4"
      ]
    },
    event("lfm-2-5-24b-a2b", "2026-10-13", "LFM2.5-24B-A2B", "liquid", "weights",
      "面向端侧智能体的开放推理模型，以混合架构和稀疏专家支持本地工具调用。", ["端侧模型", "推理", "混合架构"],
      [{"title": "Liquid AI · 官方发布", "titleEn": "Liquid AI: Official announcement", "url": "https://www.liquid.ai/blog/lfm2-5-24b-a2b"}, {"title": "Liquid AI · 模型卡与权重", "titleEn": "Liquid AI: Model card and weights", "url": "https://huggingface.co/LiquidAI/LFM2.5-24B-A2B"}, {"title": "Liquid AI · 模型文档", "titleEn": "Liquid AI: Model documentation", "url": "https://docs.liquid.ai/lfm/models/lfm25-24b-a2b"}], false,
      "总参数 24.0B、每个 token 激活约 2.45B，将短卷积与分组查询注意力结合，支持 131,072 tokens 上下文。提供基础版与面向多步骤任务的后训练版，并支持 llama.cpp、MLX、vLLM 等运行环境。仅接受和生成文本，权重采用附带商业收入门槛的 LFM Open License v1.0。",
      "采用 Liquid AI 官方发布文章的 2026 年 10 月 13 日；基础版与后训练版合并记录，GGUF、MLX 和量化格式不单列。"),
    event("flux-3-image-klein", "2026-10-15", "FLUX 3 Image Klein", "bfl", "weights",
      "开放图像生成与编辑模型，支持多图参考、边界框布局控制和本地部署。", ["图像生成", "图像编辑", "开放权重"],
      [{"title": "Black Forest Labs · 官方发布", "titleEn": "Black Forest Labs: Official announcement", "url": "https://bfl.ai/blog/flux-3-image-klein"}, {"title": "Black Forest Labs · 模型卡与权重", "titleEn": "Black Forest Labs: Model card and weights", "url": "https://huggingface.co/black-forest-labs/flux-3-image-klein"}, {"title": "Black Forest Labs · 发布日志", "titleEn": "Black Forest Labs: Release notes", "url": "https://docs.bfl.ai/release-notes"},
        {"title": "Artificial Analysis · 文生图", "titleEn": "Artificial Analysis · Text-to-image", "url": "https://artificialanalysis.ai/image/leaderboard/text-to-image"},
        {"title": "Artificial Analysis · 图像编辑", "titleEn": "Artificial Analysis · Image editing", "url": "https://artificialanalysis.ai/image/leaderboard/editing"}], false,
      "图像生成部分为 5.6B 参数，另配 Qwen3-VL 文本编码器；同日提供基础版与蒸馏版。支持最多 10 张参考图和最高 4K 输出，并接入 Diffusers、ComfyUI 等工具。权重采用 FLUX Kommunity License v.1.0，商业使用附带条件。",
      "采用官方公告与 API 发布日志共同标注的 2026 年 10 月 15 日；基础版、蒸馏版和量化文件合并记录。"),
    {
      "id": "ling-3-1-flash-1019",
      "date": "2026-10-27",
      "name": "Ling-3.1-flash-1019",
      "company": "inclusionai",
      "kind": "weights",
      "summary": "蚂蚁百灵开放 1019 版权重，针对推理和智能体任务进行了新一轮后训练。",
      "details": "模型沿用 560B 总参数、每个 token 激活 25B 的架构。官方模型卡标注 1M 上下文，权重按 MIT 许可发布。",
      "dateNote": "按官方仓库公开权重的日期记录。1019 是模型版本标识。",
      "tags": [
        "开放权重",
        "推理",
        "智能体"
      ],
      "milestone": false,
      "searchAliases": [
        "百灵 3.1 Flash 1019"
      ],
      "sources": [
        {
          "title": "官方模型卡与权重",
          "titleEn": "Model card and weights",
          "url": "https://huggingface.co/inclusionAI/Ling-3.1-flash-1019"
        },
        {
          "title": "InclusionAI · 权重提交记录",
          "titleEn": "InclusionAI · Weight publication history",
          "url": "https://huggingface.co/inclusionAI/Ling-3.1-flash-1019/commits/main"
        }
      ]
    },
    {
      "id": "ling-3-1-flash",
      "date": "2026-09-30",
      "name": "Ling-3.1-flash",
      "company": "inclusionai",
      "kind": "release",
      "summary": "Ling-3.1-flash 支持编程、工具调用与多步骤智能体任务，可根据任务切换推理模式。",
      "tags": [
        "推理",
        "智能体"
      ],
      "sources": [
        {
          "title": "蚂蚁百灵 · 官方发布动态",
          "url": "https://www.ant-ling.com/"
        },
        {
          "title": "蚂蚁百灵 · 模型文档",
          "url": "https://developer.ant-ling.com/zh-CN/docs/models/ling/"
        },
        {
          "title": "Vercel · AI Gateway 发布日志",
          "url": "https://vercel.com/changelog/ling-3-1-flash-is-now-available-on-ai-gateway"
        },
        {
          "title": "InclusionAI · 原版权重与许可",
          "titleEn": "InclusionAI · Original weights and license",
          "url": "https://huggingface.co/inclusionAI/Ling-3.1-flash"
        }
      ],
      "milestone": false,
      "details": "模型采用混合线性注意力与 MoE 架构，总参数约 560B，每个 token 激活 25B。原版 API 上下文为 256K，开放权重支持 1M。",
      "dateNote": "采用蚂蚁百灵公布首发消息的日期。"
    },
    event("gpt-j-6b", "2021-06-04", "GPT-J-6B", "eleutherai", "weights",
      "开放 60 亿参数的自回归语言模型，为早期可本地运行的通用语言模型提供研究基础。", ["预训练", "开放权重"],
      [source("GPT-J · 作者发布公告", "https://arankomatsuzaki.wordpress.com/2021/06/04/gpt-j/"), source("EleutherAI · 官方模型卡", "https://huggingface.co/EleutherAI/gpt-j-6b"),
        {"title": "HELM · 历史评测", "titleEn": "HELM · Historical evaluation", "url": "https://arxiv.org/pdf/2211.09110"},
        {"title": "Nomic · GPT4All-J 模型卡", "titleEn": "Nomic · GPT4All-J model card", "url": "https://huggingface.co/nomic-ai/gpt4all-j"}], false,
      "Ben Wang 与 Aran Komatsuzaki 使用 Mesh Transformer JAX 训练 GPT-J，并通过 EleutherAI 发布模型权重。模型采用 The Pile 数据与旋转位置编码，属于基础文本生成模型，尚未进行对话指令微调。",
      "采用作者于 2021 年 6 月 4 日发布的模型公告，区别于仓库引用信息中仅精确到月份的日期。"),
    event("chatglm-6b", "2023-03-14", "ChatGLM-6B", "zhipu", "weights",
      "清华 KEG 与智谱开放中英双语对话模型，支持量化后在消费级显卡上本地运行。", ["多语言", "开放权重"],
      [source("ChatGLM · 官方历史公告", "https://university.chatglm.cn/blog"), source("智谱 / 清华 KEG · ChatGLM-6B", "https://github.com/zai-org/ChatGLM-6B")], false,
      "62 亿参数的 ChatGLM-6B 将 GLM 预训练与指令微调结合，是早期中文开放对话模型的代表。",
      "采用官方历史公告的 2023 年 3 月 14 日；此节点记录 ChatGLM-6B 权重开放，区别于同期千亿参数 ChatGLM 的内测。"),
    event("starcoder", "2023-05-04", "StarCoder", "bigcode", "weights",
      "BigCode 开放面向代码生成的模型、训练资料和评测工具，覆盖 80 多种编程语言。", ["编程", "开放权重"],
      [source("BigCode / Hugging Face · StarCoder 发布", "https://huggingface.co/blog/starcoder"),
        {"title": "EvalPlus · 原始评测", "titleEn": "EvalPlus · Original evaluation", "url": "https://proceedings.neurips.cc/paper_files/paper/2023/file/43e9d647ccd3e4b7b5baab53f0368686-Paper-Conference.pdf"},
        {"title": "WizardCoder · 后续研究", "titleEn": "WizardCoder · Follow-on research", "url": "https://arxiv.org/html/2306.08568"}], false,
      "由 Hugging Face 与 ServiceNow 共同牵头的 BigCode 发布约 150 亿参数的 StarCoder 系列，基于 The Stack 训练，支持代码补全与中间填充。",
      "采用官方发布文章的 2023 年 5 月 4 日；同日的 StarCoderBase 与 StarCoder 合并记录。"),
    event("olmo", "2024-02-01", "OLMo", "allenai", "weights",
      "Ai2 开放语言模型权重、训练代码、数据与检查点，使模型训练和评估过程可供复现研究。", ["预训练", "研究"],
      [source("Ai2 · OLMo 发布公告", "https://allenai.org/blog/hello-olmo-a-truly-open-llm-43f7e7359222"), source("Ai2 · OLMo-7B 模型卡", "https://huggingface.co/allenai/OLMo-7B"),
        {"title": "ACL · 原始论文", "titleEn": "ACL · Research paper", "url": "https://aclanthology.org/2024.acl-long.841/"},
        {"title": "Open LLM Leaderboard · OLMo-7B", "titleEn": "Open LLM Leaderboard · OLMo-7B", "url": "https://huggingface.co/datasets/open-llm-leaderboard/allenai__OLMo-7B-hf-details"}], false,
      "首代 OLMo 提供 1B 与 7B 基础模型，并公开 Dolma 数据集、训练过程与评测工具。它将开放范围延伸到模型训练所需的材料，成为透明、可复现语言模型研究的代表。模型与代码采用 Apache 2.0。",
      "采用 Ai2 首次公开发布公告的 2024 年 2 月 1 日；不与后续检查点或 OLMo 2 混合。"),
    event('gpt-1', '2018-06-11', 'GPT-1', 'openai', 'paper',
      '将无监督语言预训练与任务微调结合，研究预训练模型的跨任务迁移。', ['预训练', '文本'], oa('language-unsupervised'), true,
      'OpenAI 将 Transformer 与无监督预训练结合：先从无标注文本中学习，再对具体任务进行微调。最初的研究名为 GPT，后来通常被称为 GPT-1。', '记录论文与研究公告公开的日期，不是聊天产品上线日期。'),
    event("bert", "2018-10-11", "BERT", "google", "paper",
      "通过双向上下文学习语言表示，推动预训练模型在阅读理解等任务中的应用。", ["双向编码","语言理解"], [source("原始论文 · arXiv", "https://arxiv.org/abs/1810.04805"), { title: "Google · BERT 在搜索中的应用", titleEn: "Google · BERT in Search", url: "https://blog.google/products-and-platforms/products/search/search-language-understanding-bert/" }], true,
      "BERT 遮盖部分输入词，让 Transformer 编码器结合左右文预测原词，再通过微调适配问答、文本分类等任务，减少为每项任务设计专用架构的需要。Google 于 2019 年将 BERT 用于搜索排序与精选摘要，处理查询中词语之间的关系。", "使用 arXiv 第一版提交日期；不是后续代码发布或论文修订日期。"),
    event('gpt-2', '2019-02-14', 'GPT-2', 'openai', 'release',
      '更大规模的语言模型展现出连贯文本生成与零样本任务能力。', ['文本生成', '零样本'], oa('better-language-models'), true,
      'GPT-2 采用分阶段发布策略。此次公告介绍模型并开放较小版本；最大的 1.5B 版本权重于同年 11 月 5 日开放。', '记录首次公告与阶段性发布，非完整权重开放日。'),
    event("t5", "2019-10-23", "T5", "google", "paper",
      "将不同语言任务统一成「文本到文本」，探索迁移学习的共同框架。", ["Text-to-Text","迁移学习"], [source("原始论文 · arXiv", "https://arxiv.org/abs/1910.10683")], true,
      "分类、翻译、摘要与问答都可以用输入文本、输出文本来表达。这种统一形式让不同任务得以在同一模型框架下研究。", "使用 arXiv 第一版提交日期。"),
    event('gpt-3', '2020-05-28', 'GPT-3', 'openai', 'paper',
      '1750 亿参数与少样本学习，让模型通过提示中的少量示例完成多种任务。', ['规模化', '少样本学习'], paper('2005.14165'), true,
      '论文比较零样本、单样本与少样本设置：把任务描述和示例放入提示，直接完成翻译、问答等任务，不为每项任务更新模型参数。实验显示，扩大模型规模能改善这种上下文学习能力，同时仍存在表现较弱的任务及训练数据与评测集重叠的问题。', '记录论文首次公开；API 测试版于 2020 年 6 月另行推出。'),
    event('codex', '2021-08-10', 'Codex', 'openai', 'preview',
      '把自然语言转化为代码，语言模型开始成为开发者的编程助手。', ['代码生成', '自然语言编程'], oa('openai-codex'), true,
      '这一代 Codex 是基于 GPT-3 的代码模型，支持将自然语言指令转成程序，并以私有 API 测试版形式提供。', '这里指 2021 年的 Codex 模型，与 2025 年推出的同名编程智能体产品区分。'),
    event("instructgpt", "2022-01-27", "InstructGPT", "openai", "announcement",
      "通过人类反馈强化学习改进指令遵循，使语言模型更好地响应用户意图。", ["RLHF","指令遵循"], [source("OpenAI · 官方发布", "https://openai.com/index/instruction-following/")], true,
      "结合人类示范、偏好比较与强化学习，训练模型更好地遵循指令。", "记录研究公告与 API 默认模型切换；InstructGPT 此前已在 API 测试版中提供。"),
    event('palm', '2022-04-04', 'PaLM', 'google', 'announcement',
      'Google 展示大规模 Pathways 语言模型，研究规模扩展下的推理与语言能力。', ['规模化', '推理'],
      source('Google Research · PaLM 研究公告', 'https://research.google/blog/pathways-language-model-palm-scaling-to-540-billion-parameters-for-breakthrough-performance/'), false,
      'PaLM 以 5400 亿参数展示语言、代码与推理任务上的研究进展。这是研究公告，不代表模型当时已向公众开放使用。'),
    event('chatgpt', '2022-11-30', 'ChatGPT', 'openai', 'product',
      '基于 GPT-3.5 系列的对话产品开放研究预览，支持多轮问答。', ['对话', 'GPT-3.5'], oa('chatgpt'), true,
      '通过多轮对话，用户可以追问、要求修改，或让模型解释回答。这个节点记录的是 ChatGPT 的产品上线，而不是一个独立基础模型的发布。'),
    event('llama-1', '2023-02-24', 'LLaMA', 'meta', 'announcement',
      'Meta 发布基础语言模型研究，向研究社区提供申请访问的模型权重。', ['基础模型', '研究访问'],
      source('Meta AI · LLaMA 官方公告', 'https://ai.meta.com/blog/large-language-model-llama-meta-ai/'), true,
      '第一代 LLaMA 包括多个参数规模，帮助研究者在更可控的计算条件下研究语言模型。', '初代权重采用申请式研究访问与非商业研究许可。'),
    event('claude-1', '2023-03-14', 'Claude', 'anthropic', 'release',
      'Anthropic 推出 Claude 与 Claude Instant，强调有帮助、诚实和安全的对话体验。', ['对话', '安全对齐'], an('introducing-claude'), true,
      '首批发布包含性能更强的 Claude 与更轻量的 Claude Instant，通过合作伙伴和 API 提供服务。'),
    event('gpt-4', '2023-03-14', 'GPT-4', 'openai', 'release',
      '改进文本任务表现，首次展示 GPT 系列的图像输入能力。', ['多模态', '复杂推理'], oa('gpt-4-research'), true,
      'GPT-4 支持文本和图像输入、文本输出。发布初期不同能力采用不同开放节奏，图像输入没有同时全面开放。'),
    event('claude-2', '2023-07-11', 'Claude 2', 'anthropic', 'release',
      '增强编程与推理，支持长文档处理，并推出面向公众的 claude.ai 测试版。', ['长上下文', '对话'], an('claude-2'), false,
      'Claude 2 与新的网站测试版同步推出。长上下文处理能力使整篇文档分析成为重要使用场景。'),
    event('llama-2', '2023-07-18', 'Llama 2', 'meta', 'weights',
      '开放预训练与对话模型权重，并在专用许可下支持研究和商业使用。', ['开放权重', '对话模型'],
      source('Meta · Llama 2 发布公告', 'https://about.fb.com/news/2023/07/llama-2/'), true,
      'Llama 2 提供基础模型和经过对话微调的版本，可用于研究和商业应用。', '开放权重不代表没有许可限制；具体使用条件以 Llama 2 许可为准。'),
    event('qwen-7b', '2023-08-03', 'Qwen-7B', 'qwen', 'weights',
      '开放 7B 基础与对话模型权重，支持中文和英文任务。', ['开放权重', '中英双语'],
      source('Qwen · 官方仓库发布日期表', 'https://github.com/QwenLM/Qwen'), true,
      '官方仓库提供模型权重，以及推理和微调示例。', '记录 Qwen-7B 权重开放日，不是通义千问品牌首次亮相日期。'),
    event('mistral-7b', '2023-09-27', 'Mistral 7B', 'mistral', 'weights',
      '高效的 7B 模型以 Apache 2.0 许可发布，展示小型模型的实用潜力。', ['开放权重', '高效模型'],
      source('Mistral AI · Mistral 7B', 'https://mistral.ai/news/announcing-mistral-7b/'), true,
      'Mistral 7B 采用分组查询注意力与滑动窗口注意力，减少推理时的内存使用。'),
    event("grok-1", "2023-11-03", "Grok", "xai", "preview",
      "xAI 公布 Grok，结合 X 平台信息，向部分用户开放早期体验。", ["对话","实时信息"], [source("xAI · Announcing Grok", "https://x.ai/news/grok"), source("xAI · Grok-1 权重开放", "https://x.ai/news/grok-os")], false,
      "这一节点是产品与模型的早期公告，并非后来 Grok-1 基础模型权重开放的日期。", "采用官方公告所标注的 11 月 3 日。"),
    event('gemini-1', '2023-12-06', 'Gemini 1.0', 'google', 'release',
      'Google 推出原生多模态模型家族，以 Ultra、Pro、Nano 覆盖不同场景。', ['原生多模态', '模型家族'],
      source('Google · Introducing Gemini', 'https://blog.google/innovation-and-ai/technology/ai/google-gemini-ai/'), true,
      'Gemini 从训练阶段结合多种模态。不同型号分批开放，不能将全家族公告理解为所有型号当天均可使用。'),
    event('gemini-1-5', '2024-02-15', 'Gemini 1.5', 'google', 'preview',
      '长上下文成为焦点，Gemini 1.5 Pro 展示百万 token 级上下文处理。', ['长上下文', '多模态'],
      source('Google · Gemini 1.5 发布公告', 'https://blog.google/innovation-and-ai/products/google-gemini-next-generation-model-february-2024/'), true,
      '首次发布提供有限预览，展示对长文档、代码、音频和视频的理解能力。', '此日期为预览公告日，不是全面可用日期。'),
    event('claude-3', '2024-03-04', 'Claude 3', 'anthropic', 'release',
      'Opus、Sonnet、Haiku 组成新模型家族，并加入视觉理解能力。', ['视觉理解', '模型家族'], an('claude-3-family'), true,
      '三个型号分别面向不同能力、速度和成本需求。发布当日首先提供 Opus 与 Sonnet，Haiku 随后推出。'),
    event('llama-3', '2024-04-18', 'Llama 3', 'meta', 'weights',
      '8B 与 70B 模型开放权重，继续提升开放模型的通用能力。', ['开放权重', '指令遵循'],
      source('Meta AI · Llama 3 官方公告', 'https://ai.meta.com/blog/meta-llama-3/'), true,
      'Llama 3 首批版本聚焦文本任务，提供预训练和指令微调版本；后续版本继续扩展规模、上下文和模态。'),
    event('deepseek-v2', '2024-05-06', 'DeepSeek-V2', 'deepseek', 'weights',
      '结合混合专家与 MLA 注意力架构，围绕训练和推理效率推进模型设计。', ['MoE', '高效推理'],
      source('DeepSeek · V2 官方仓库发布日志', 'https://github.com/deepseek-ai/DeepSeek-V2'), true,
      'V2 在每个 token 上只激活部分专家参数，并通过多头潜在注意力减少缓存开销。', '按官方仓库 News 中的 2024.05.06 记录。'),
    event('gpt-4o', '2024-05-13', 'GPT-4o', 'openai', 'release',
      '「o」代表 omni。文本、视觉和音频能力走向统一，交互开始更加自然。', ['多模态', '实时交互'], oa('hello-gpt-4o'), true,
      'GPT-4o 采用面向多种模态的端到端模型。不同产品中的语音和视觉功能分阶段开放。'),
    event('qwen-2', '2024-06-07', 'Qwen2', 'qwen', 'weights',
      '覆盖多种参数规模，提升多语言、代码、数学和长上下文能力。', ['开放权重', '多语言'], qw('qwen2'), false,
      'Qwen2 同时包含稠密模型与混合专家模型，提供不同资源条件下的部署选择。'),
    event('claude-3-5', '2024-06-20', 'Claude 3.5 Sonnet', 'anthropic', 'release',
      '提升编程和视觉理解能力，同期的 Artifacts 让内容生成变成可交互的工作空间。', ['编程', '视觉理解'],
      [source('Claude · API 发布日志（2024-06-20）', 'https://platform.claude.com/docs/en/release-notes/overview#june-20th-2024'), an('claude-3-5-sonnet')], true,
      'Claude 3.5 Sonnet 兼顾能力与响应速度，在代码修改、图表理解等场景中进一步提升实用性。', '采用 API 发布日志的 6 月 20 日；当前官方博客页面标注为 6 月 21 日。'),
    event("llama-3-1", "2024-07-23", "Llama 3.1", "meta", "weights",
      "加入 405B 大型版本，将开放模型拓展到更长上下文、多语言与工具使用。", ["开放权重","长上下文"], [source("Meta AI · The Llama 3 Herd of Models", "https://ai.meta.com/research/publications/the-llama-3-herd-of-models"), source("Meta · Llama 3.1 模型卡", "https://huggingface.co/meta-llama/Llama-3.1-8B-Instruct")], true,
      "这一代模型包含 8B、70B 和 405B 版本，提供预训练及后训练权重，并在专用许可下开放使用。"),
    event('o1-preview', '2024-09-12', 'OpenAI o1-preview', 'openai', 'preview',
      '在给出答案前花更多时间思考，推理时计算成为新的能力增长方向。', ['推理模型', '数学与代码'], oa('introducing-openai-o1-preview'), true,
      'o1-preview 与 o1-mini 首次公开。模型通过强化学习训练更长的推理过程，面向科学、数学和编程问题。', '记录 o1 预览版发布；不是 12 月正式版发布。'),
    event('qwen-2-5', '2024-09-19', 'Qwen2.5', 'qwen', 'weights',
      '通用、代码与数学模型共同迭代，进一步改善知识、指令遵循和结构化输出。', ['开放权重', '代码与数学'], qw('qwen2.5'), false,
      'Qwen2.5 家族覆盖多种参数规模，并为编码和数学任务提供专门系列。各型号许可并不完全相同。'),
    event('gemini-2', '2024-12-11', 'Gemini 2.0 Flash', 'google', 'preview',
      '发布实验版本，将多模态能力与原生工具使用结合，面向智能体场景。', ['多模态', '工具使用'],
      source('Google · Gemini 2.0 发布公告', 'https://blog.google/innovation-and-ai/models-and-research/google-deepmind/google-gemini-ai-update-december-2024/'), true,
      'Gemini 2.0 Flash 以实验版本首先推出。原生图像生成和语音输出等能力当时仅向部分测试者开放。'),
    event('deepseek-v3', '2024-12-26', 'DeepSeek-V3', 'deepseek', 'weights',
      '671B 参数的混合专家模型开放权重，以每次激活部分参数提高计算效率。', ['MoE', '开放权重'], ds('news1226'), true,
      'DeepSeek-V3 每个 token 激活约 37B 参数，推动大规模混合专家架构在开放模型中的应用。'),
    event('deepseek-r1', '2025-01-20', 'DeepSeek-R1', 'deepseek', 'weights',
      '发布推理模型与多个蒸馏版本，并提供可下载的模型权重。', ['推理模型', '开放权重'], ds('news250120'), true,
      'R1 将强化学习用于推理能力训练，同时发布多个较小的蒸馏模型。代码与 R1 模型采用 MIT 许可，蒸馏版本还需注意其基础模型许可。'),
    event('grok-3', '2025-02-19', 'Grok 3 Beta', 'xai', 'announcement',
      'xAI 发布技术介绍，将思考能力与 DeepSearch 等搜索体验结合。', ['推理', '搜索'],
      source('xAI · Grok 3 Beta 技术公告', 'https://x.ai/news/grok-3'), false,
      '官方技术文章介绍 Grok 3 系列与推理、搜索功能的结合。', '本节点采用官方技术文章标注的 2 月 19 日，不作为直播首发日期。'),
    event('claude-3-7', '2025-02-24', 'Claude 3.7 Sonnet', 'anthropic', 'release',
      '在同一模型中结合快速回答与延伸思考，并同步预览 Claude Code。', ['混合推理', '编程'], an('claude-3-7-sonnet'), true,
      '用户可以选择普通响应或延伸思考模式，开发者也可以控制思考预算。Claude Code 是同期推出的工具产品。'),
    event('gpt-4-5', '2025-02-27', 'GPT-4.5', 'openai', 'preview',
      '继续探索预训练规模带来的收益，强调知识、自然对话与创造性任务。', ['预训练', '自然对话'], oa('introducing-gpt-4-5'), false,
      'GPT-4.5 以研究预览形式推出，与在回答前延长思考的 o 系列代表不同的能力扩展路线。'),
    event('gemini-2-5', '2025-03-25', 'Gemini 2.5 Pro', 'google', 'preview',
      '将思考能力融入模型，推进复杂推理、编程和多模态理解。', ['推理', '多模态'],
      source('Google · Gemini 2.5 发布公告', 'https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-model-thinking-updates-march-2025/'), true,
      'Gemini 2.5 Pro Experimental 是该系列首个发布版本，面向需要多步分析的复杂任务。', '这里记录实验版首次公开日。'),
    event('llama-4', '2025-04-05', 'Llama 4', 'meta', 'weights',
      'Scout 与 Maverick 开放权重，采用混合专家架构并支持原生多模态。', ['MoE', '多模态'],
      source('Meta AI · Llama 4 官方公告', 'https://ai.meta.com/blog/llama-4-multimodal-intelligence/'), true,
      'Llama 4 Scout 和 Maverick 是此次实际推出的模型，公告同时预览更大型的 Behemoth。', '此节点不表示 Behemoth 同日开放。'),
    event('gpt-4-1', '2025-04-14', 'GPT-4.1', 'openai', 'release',
      '面向 API 推出模型家族，着重改善编程、指令遵循与长上下文处理。', ['编程', '长上下文'], oa('gpt-4-1'), false,
      '系列包含 GPT-4.1、mini 和 nano，为不同延迟、成本与能力需求提供选择。', '记录 API 首次发布日。'),
    event('o3-o4-mini', '2025-04-16', 'OpenAI o3 / o4-mini', 'openai', 'release',
      '将推理与工具调用连接起来，模型可以在思考过程中使用搜索、代码和图像。', ['推理', '工具使用'], oa('introducing-o3-and-o4-mini'), true,
      'o3 和 o4-mini 在 ChatGPT 中可组合使用多种工具，进一步拓展推理模型的任务完成能力。', '此处为正式开放使用节点，不是 o3 的早期预告。'),
    event('qwen-3', '2025-04-29', 'Qwen3', 'qwen', 'weights',
      '在一个模型内切换思考与非思考模式，兼顾复杂推理和日常响应。', ['混合推理', '开放权重'], qw('qwen3'), true,
      'Qwen3 包括稠密与混合专家版本，进一步扩展多语言支持，并围绕工具调用与智能体工作流优化。', '采用 Qwen 官方博客标注的 4 月 29 日。'),
    event('claude-4', '2025-05-22', 'Claude Opus 4 / Sonnet 4', 'anthropic', 'release',
      '强化编程、复杂推理和持续执行任务的能力，Claude Code 同期正式可用。', ['编程', '长任务'], an('claude-4'), true,
      'Opus 4 面向复杂任务，Sonnet 4 兼顾能力和效率；两个型号均提供普通与延伸思考模式。'),
    event('grok-4', '2025-07-09', 'Grok 4', 'xai', 'release',
      '推出新一代推理模型，将工具使用与实时信息接入结合。', ['推理', '工具使用'],
      source('xAI · Grok 4 官方公告', 'https://x.ai/news/grok-4'), false,
      '此次发布包含 Grok 4 与面向高难度任务的 Heavy 版本。'),
    event('kimi-k2', '2025-07-11', 'Kimi K2', 'moonshot', 'weights',
      '月之暗面推出 K2，将编码与工具调用作为智能体能力的重要方向。', ['MoE', '工具使用'],
      [source('Kimi · 官方发布日志', 'https://platform.kimi.ai/blog/posts/changelog'), source('Moonshot AI · Kimi K2 官方仓库', 'https://github.com/MoonshotAI/Kimi-K2')], true,
      'Kimi K2 同时提供可下载权重和在线 API，面向代码、工具使用与多步骤任务。'),
    event("glm-4-5", "2025-07-28", "GLM-4.5", "zhipu", "weights",
      "智谱将推理、编码与智能体能力整合进混合推理模型。", ["混合推理","开放权重"], [source("Z.ai · GLM-4.5 官方博客", "https://z.ai/blog/glm-4.5"), source("Z.ai · GLM-4.5 模型卡", "https://huggingface.co/zai-org/GLM-4.5")], true,
      "GLM-4.5 与更轻量的 GLM-4.5-Air 同时发布，支持思考和非思考两种工作模式。"),
    event('gpt-5', '2025-08-07', 'GPT-5', 'openai', 'release',
      '将快速回答与深入推理组织为统一体验，推进编程和复杂问题解决。', ['推理', '编程'], oa('introducing-gpt-5'), true,
      '在 ChatGPT 中，GPT-5 通过路由机制为不同请求选择合适的处理方式；API 提供相应的开发者模型。'),
    event("deepseek-v3-1", "2025-08-21", "DeepSeek-V3.1", "deepseek", "release",
      "统一思考与非思考模式，并优化代码、搜索和工具调用任务。", ["混合推理","工具使用"], [source("DeepSeek · 官方更新日志", "https://api-docs.deepseek.com/updates/#date-2025-08-21"), source("DeepSeek · V3.1 首发公告", "https://api-docs.deepseek.com/news/news250821/")], false,
      "DeepSeek-V3.1 将两种响应模式集成到同一模型中，继续改善推理效率与智能体任务表现。"),
    event('claude-sonnet-4-5', '2025-09-29', 'Claude Sonnet 4.5', 'anthropic', 'release',
      '进一步强化编程与长任务执行，面向真实软件工程工作流。', ['编程', '智能体'], an('claude-sonnet-4-5'), false,
      '该版本围绕编码、计算机使用与复杂工作任务优化，并与 Claude Code 等产品配合使用。'),
    event('kimi-k2-thinking', '2025-11-06', 'Kimi K2 Thinking', 'moonshot', 'weights',
      '边思考、边使用工具，推进长链路搜索、编码与复杂问题求解。', ['推理', '工具使用'],
      [source('Kimi · K2 Thinking 技术介绍', 'https://www.kimi.com/en/blog/kimi-k2-thinking'), source('Kimi · 官方发布日志', 'https://platform.kimi.ai/blog/posts/changelog')], false,
      'K2 Thinking 将推理与连续工具调用交织，面向需要多轮规划和执行的任务。'),
    event('gemini-3', '2025-11-18', 'Gemini 3 Pro', 'google', 'preview',
      '新一代 Gemini 聚焦推理、多模态理解与智能体开发。', ['推理', '多模态'],
      source('Google · Gemini 3 官方公告', 'https://blog.google/products-and-platforms/products/gemini/gemini-3/'), true,
      'Gemini 3 Pro 在 Gemini 应用及开发者平台推出，并与 Antigravity 开发环境同步亮相。', '记录 Pro 预览版，Deep Think 等能力采用不同开放节奏。'),
    event('deepseek-v3-2', '2025-12-01', 'DeepSeek-V3.2', 'deepseek', 'release',
      '继续迭代思考和非思考模式，同时提供侧重高强度推理的 Speciale 版本。', ['推理', '工具使用'],
      source('DeepSeek · 官方更新日志', 'https://api-docs.deepseek.com/updates/#date-2025-12-01'), false,
      '通用 V3.2 与 Speciale 的服务方式和工具能力不同，应分别理解。', '此节点为正式 V3.2 发布，区别于 9 月的 V3.2-Exp。'),
    event('mistral-3', '2025-12-02', 'Mistral 3', 'mistral', 'weights',
      '发布 Mistral Large 3 和多种小型模型，扩大开放多模态模型选择。', ['开放权重', '多模态'],
      source('Mistral AI · Introducing Mistral 3', 'https://mistral.ai/news/mistral-3/'), false,
      '模型家族包含混合专家架构的 Large 3，以及 3B、8B、14B 等较小规模的稠密模型。'),
    event('gpt-5-2', '2025-12-11', 'GPT-5.2', 'openai', 'release',
      '围绕专业知识工作、长上下文理解、编码和工具使用持续改进。', ['知识工作', '长上下文'], oa('introducing-gpt-5-2'), false,
      'GPT-5.2 聚焦更完整的专业任务处理，包括文档、表格、代码和多步骤分析。'),
    event('kimi-k2-5', '2026-01-27', 'Kimi K2.5', 'moonshot', 'weights',
      '将视觉、编码与智能体协作结合，探索更复杂的多模态任务。', ['多模态', '智能体协作'],
      [source('Kimi · K2.5 技术介绍', 'https://www.kimi.com/en/blog/kimi-k2-5'), source('Kimi · 官方产品发布记录', 'https://www.kimi.com/en/help/agent/agent-overview')], true,
      'K2.5 在视觉与文本混合数据上继续预训练，并引入由模型协调多个智能体处理任务的工作方式。'),
    event('glm-5', '2026-02-12', 'GLM-5', 'zhipu', 'announcement',
      '面向复杂系统工程和长时间智能体任务，继续扩展模型规模与训练。', ['智能体工程', '开放权重'],
      source('Z.ai · GLM-5 官方博客', 'https://z.ai/blog/glm-5'), true,
      'GLM-5 将模型目标从单次代码生成扩展到更复杂的软件与系统工程任务，官方同时提供开放权重。', '使用官方技术博客标注的 2 月 12 日，非其他渠道的提前上线日期。'),
    event("qwen-3-5", "2026-02-15", "Qwen3.5", "qwen", "announcement",
      "原生多模态与智能体能力进一步融合，开放首个大型混合专家版本。", ["多模态","MoE"], [source("Qwen · Qwen3.5 官方博客", "https://qwen.ai/blog?id=qwen3.5")], true,
      "Qwen3.5 首次公告介绍 Qwen3.5-397B-A17B，推进视觉理解、编码和工具使用的融合。", "按官方博客的 2026 年 2 月 15 日 20:00 UTC 计日，对应北京时间 2 月 16 日 04:00；页面日期随浏览器时区显示。"),
    event('gemini-3-1', '2026-02-19', 'Gemini 3.1 Pro', 'google', 'preview',
      '升级核心推理能力，面向需要深入分析的科学、工程与复杂任务。', ['推理', '多模态'],
      source('Google · Gemini 3.1 Pro 官方公告', 'https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-pro/'), false,
      '该版本通过 Gemini 应用及开发者平台逐步提供，继续推进复杂推理与多模态任务。'),
    event('deepseek-v4', '2026-04-24', 'DeepSeek-V4 Preview', 'deepseek', 'preview',
      '推出 Pro 与 Flash 两条路线，支持百万 token 上下文并开放模型权重。', ['长上下文', '开放权重'], ds('news260424'), true,
      'V4 的预览发布聚焦长上下文效率、推理与智能体编程，提供面向不同计算需求的两个型号。', '按 Pro 与 Flash 预览版的共同发布日期记录。'),
    event("gemini-3-5-flash", "2026-05-19", "Gemini 3.5 Flash", "google", "release",
      "在 Google I/O 推出，将响应速度与智能体任务能力作为重点。", ["高效推理","智能体"], [source("Google · I/O 2026 Gemini 公告", "https://blog.google/innovation-and-ai/products/gemini-app/next-evolution-gemini-app/"), source("Google · API 发布日志", "https://ai.google.dev/gemini-api/docs/changelog")], false,
      "随 Google I/O 的 Gemini 应用更新介绍，侧重快速响应与任务执行。2026 年 10 月 8 日起，gemini-3.5-flash API 名称已弃用，请求自动路由至 Gemini 3.6 Flash。"),
    event('claude-fable-5', '2026-06-09', 'Claude Fable 5 / Mythos 5', 'anthropic', 'release',
      '推出面向高难度编码和知识工作的模型，两个型号采取不同访问范围。', ['复杂任务', '研究'], an('claude-fable-5-mythos-5'), true,
      'Fable 5 面向更广泛使用，Mythos 5 采用受限访问。该节点记录初次发布，而不表示两者均向所有用户开放。', '官方后续记录了 6 月的访问暂停以及 7 月 1 日恢复；这里保留初次发布日期。'),
    event('gpt-5-6', '2026-07-09', 'GPT-5.6', 'openai', 'release',
      '以 Sol、Terra、Luna 等型号覆盖不同任务，聚焦知识工作、设计与编码。', ['模型家族', '复杂任务'], oa('gpt-5-6'), false,
      '该系列围绕不同计算预算下的能力和效率进行设计，并在 ChatGPT、Codex 与 API 中提供。', '记录正式发布，区别于此前的 Sol 预览公告。'),
    event('grok-4-5', '2026-07-16', 'Grok 4.5', 'xai', 'announcement',
      '官方介绍面向编码、智能体任务和知识工作的新版 Grok。', ['编程', '智能体'],
      source('xAI · Grok 4.5 官方公告', 'https://x.ai/news/grok-4-5'), false,
      '该公告重点介绍真实工程任务和专业知识工作中的模型改进。', '采用当前官方文章标注的 7 月 16 日；不将其等同于媒体报道或提前开放日期。'),
    event("claude-fable-5-1", "2026-09-01", "Claude Fable 5.1 / Mythos 5.1", "anthropic", "release",
      "继续强化编码、知识工作和研究能力，Fable 与 Mythos 保持不同开放范围。", ["复杂任务","研究"], [source("Anthropic · Fable 与 Mythos 5.1", "https://www.anthropic.com/claude-fable-and-mythos-5-1"), source("Claude · API 发布日志（2026-09-01）", "https://platform.claude.com/docs/en/release-notes/overview#september-1-2026")], false,
      "Fable 5.1 面向一般可用场景，Mythos 5.1 仍主要面向通过审核的合作伙伴。"),
    {
      "id": "gpt-6-astra",
      "date": "2026-09-03",
      "name": "GPT-6 Astra",
      "company": "openai",
      "kind": "release",
      "summary": "将推理、计算机使用和专业工作能力结合，面向更完整的复杂任务。",
      "tags": [
        "计算机使用",
        "专业工作"
      ],
      "sources": [
        {
          "title": "OpenAI · 官方发布",
          "url": "https://openai.com/index/gpt-6-astra/"
        },
        {
          "title": "OpenAI · 发布当日安全概述",
          "url": "https://openai.com/index/safety-overview-gpt-6-astra/"
        },
        {
          "title": "OpenAI · GPT-Rosalind-6 系统卡增补",
          "titleEn": "OpenAI · GPT-Rosalind-6 system-card addendum",
          "url": "https://deploymentsafety.openai.com/gpt-rosalind-6"
        }
      ],
      "milestone": true,
      "details": "GPT-6 Astra 的官方发布介绍聚焦浏览器与计算机操作、软件工程和多步骤专业工作。 10 月 30 日公布的 GPT-Rosalind-6 Research 面向获准的生命科学研究者，使用与 Astra 相同的权重，未新增训练数据或额外后训练。",
      "dateNote": "发布日期由 9 月 3 日的官方安全概述交叉确认；模型分阶段开放。",
      "searchAliases": [
        "GPT-Rosalind-6",
        "GPT-Rosalind-6 Research"
      ]
    },
    event('deepseek-v4-1-flash', '2026-09-10', 'DeepSeek-V4.1-Flash', 'deepseek', 'release',
      'V4.1 Flash 采用非对称编码器与解码器设计，支持原生视觉理解和工具调用。', ['视觉理解', '高效推理'],
      [ds('news260910'), source('DeepSeek · 模型权重', 'https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash')], false,
      'Flash 是新架构系列中最小的型号，可结合图像与文本完成推理和编程任务。官方同时公开了模型权重和技术报告。', '采用 V4.1 Flash 首次公开发布的日期。'),
    {
      "id": "deepseek-v4-1-flash-1017",
      "date": "2026-10-17",
      "name": "DeepSeek-V4.1-Flash-1017",
      "company": "deepseek",
      "kind": "release",
      "summary": "1017 版面向编程和智能体任务，缩短了完成任务所需的时间和输出长度。",
      "details": "网页端、App 和 deepseek-flash API 同步切换至 1017 版。DeepSeek 还在 11 月 13 日开放文件与网页读取等接口，11 月 18 日起，模型调用搜索与抓取工具仅按返回内容的 token 计费。",
      "dateNote": "采用 1017 版正式上线并开放权重的日期。",
      "tags": [
        "编程",
        "智能体"
      ],
      "milestone": false,
      "searchAliases": [
        "DeepSeek V4.1 Flash 1017"
      ],
      "sources": [
        {
          "title": "DeepSeek · 1017 版本更新",
          "titleEn": "DeepSeek: 1017 checkpoint update",
          "url": "https://api-docs.deepseek.com/zh-cn/news/news261017/"
        },
        {
          "title": "官方模型卡与权重",
          "titleEn": "Model card and weights",
          "url": "https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017"
        },
        {
          "title": "DeepSeek · 服务更新",
          "titleEn": "DeepSeek · Service updates",
          "url": "https://api-docs.deepseek.com/zh-cn/updates/"
        },
        {
          "title": "DeepSeek · 工具计费",
          "titleEn": "DeepSeek · Tool pricing",
          "url": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing/"
        }
      ]
    },
    event('claude-opus-5-5', '2026-09-22', 'Claude Opus 5.5', 'anthropic', 'release',
      '新一代 Opus 面向复杂知识工作、编程与需要审慎判断的任务。', ['编程', '知识工作'],
      source('Anthropic · Claude Opus 5.5', 'https://www.anthropic.com/claude-opus-5-5'), false,
      'Opus 5.5 是 Claude 5.5 家族首个发布型号，官方重点介绍复杂任务处理与运行效率的改进。'),
    event('gpt-6-sol-luna', '2026-09-22', 'GPT-6 Sol / Luna', 'openai', 'release',
      'GPT-6 系列的两个型号，分别面向不同速度与成本需求。', ['高效模型', '知识工作'],
      [oa('introducing-gpt-6-sol-and-luna'), oa('gpt-6-astra')], false,
      'Sol 与 Luna 延续 Astra 的技术进展，面向不同速度和成本需求，在产品和 API 中提供。', '日期由 GPT-6 Astra 官方页面的 9 月 22 日更新交叉确认。'),
    event('claude-sonnet-5-5', '2026-09-28', 'Claude Sonnet 5.5', 'anthropic', 'release',
      'Claude 5.5 家族的第二个型号，面向编程、文档处理和办公任务。', ['编程', '知识工作'],
      source('Anthropic · Claude Sonnet 5.5', 'https://www.anthropic.com/claude-sonnet-5-5'), false,
      'Sonnet 5.5 是 Claude 5.5 家族的第二个型号，与面向复杂任务的 Opus 形成互补。'),
    // Additional major releases cross-checked against Artificial Analysis and Arena.
    event("gpt-4-turbo", "2023-11-06", "GPT-4 Turbo", "openai", "preview",
      "扩展至 128K 上下文，并以开发者预览推进视觉与工具能力。", ["长上下文","多模态"], source("OpenAI · 官方发布", "https://openai.com/index/new-models-and-developer-products-announced-at-devday/"), false,
      "记录首次 DevDay 预览，区别于之后的正式可用版本。同期产品和开发者工具不各自算作新模型。"),
    event("mixtral-8x7b", "2023-12-11", "Mixtral 8×7B", "mistral", "announcement",
      "Mistral 正式介绍稀疏混合专家模型，推动开放模型的效率与能力。", ["混合专家","开放权重"], [source("Mistral · 官方发布", "https://mistral.ai/news/mixtral-of-experts/")], false,
      "采用 Mistral 12 月 11 日的技术公告。模型采用稀疏混合专家架构，每个 token 仅激活部分专家参数，并按 Apache 2.0 许可提供权重。"),
    event("gemma-1", "2024-02-21", "Gemma", "google", "weights",
      "Google 发布轻量开放权重模型，拓展研究者与本地开发者的选择。", ["开放权重","轻量模型"], source("Google · 官方博客", "https://blog.google/innovation-and-ai/technology/developers-tools/gemma-open-models/"), true,
      "首批包括 2B 与 7B。Gemma 使用独立模型许可，不能与 Gemini 的托管 API 型号混为一谈。"),
    event("phi-3", "2024-04-23", "Phi-3", "microsoft", "release",
      "微软推出适合本地部署的小型语言模型，强调数据质量与模型效率。", ["轻量模型","端侧部署"], source("Microsoft · 官方发布", "https://news.microsoft.com/source/features/ai/the-phi-3-small-language-models-with-big-potential/"), false,
      "Phi-3 Mini 首先提供，后续扩展不同规模的型号；小参数模型作为主流模型生态的重要分支收录。"),
    event("gemma-2", "2024-06-27", "Gemma 2", "google", "weights",
      "重设模型架构与推理效率，开放 9B 和 27B 两种规模。", ["开放权重","高效推理"], [source("Google · 官方博客", "https://blog.google/innovation-and-ai/technology/developers-tools/google-gemma-2/"), source("Google · 2024 年 5 月 Gemma 预告", "https://blog.google/technology/developers/gemini-gemma-developer-updates-may-2024/")], false,
      "采用模型实际向开发者开放的日期，区别于此前的大会预告。使用遵循 Gemma 许可。"),
    event("gpt-4o-mini", "2024-07-18", "GPT-4o mini", "openai", "release",
      "提供成本更低的文本与视觉模型，扩展轻量应用的能力。", ["轻量模型","多模态"], source("OpenAI · 官方发布", "https://openai.com/index/gpt-4o-mini-advancing-cost-efficient-intelligence/"), false,
      "GPT-4o mini 与 GPT-4o 属于不同型号，因此单独收录，而非作为同一模型的推理配置。"),
    event("mistral-large-2", "2024-07-24", "Mistral Large 2", "mistral", "weights",
      "扩展编程、多语言与长上下文能力，提供大规模模型权重。", ["开放权重","多语言"], source("Mistral · 官方发布", "https://mistral.ai/news/mistral-large-2407/"), false,
      "模型为 123B 参数。权重的研究许可与商业使用条件不同，开放权重不代表无限制商用。"),
    event("llama-3-2", "2024-09-25", "Llama 3.2", "meta", "weights",
      "同时扩展视觉语言模型和适合手机、边缘设备的小型文本模型。", ["开放权重","多模态"], source("Meta · 官方发布", "https://ai.meta.com/blog/llama-3-2-connect-2024-vision-edge-mobile-devices/"), false,
      "1B、3B 文本模型与 11B、90B 视觉模型同日发布，按同一家族节点合并。"),
    event("amazon-nova", "2024-12-03", "Amazon Nova", "amazon", "release",
      "亚马逊发布 Nova 家族，覆盖文本与多模态理解的不同成本档位。", ["多模态","云端模型"], source("AWS · 官方发布", "https://aws.amazon.com/about-aws/whats-new/2024/12/amazon-nova-foundation-models-bedrock/"), false,
      "Micro、Lite、Pro 按同日家族发布合并；以语言和多模态理解模型为主，不单列图像与视频生成产品。"),
    event("o1", "2024-12-05", "OpenAI o1", "openai", "release",
      "o1 正式版随 ChatGPT Pro 上线，加强推理并支持图像理解。", ["推理","视觉理解"], source("OpenAI · 官方发布", "https://openai.com/index/introducing-chatgpt-pro/"), false,
      "正式模型取代此前的 o1-preview；这里采用 ChatGPT 产品中的发布日，API 开放时间另有安排。"),
    event("llama-3-3", "2024-12-06", "Llama 3.3", "meta", "weights",
      "更新 70B 指令模型，提高多语言对话和部署效率。", ["开放权重","多语言"], source("Meta · 官方模型卡", "https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct"), false,
      "采用 Meta 官方模型卡标注的发布日期。这是文本模型，不能因前代支持视觉而推断其也支持图像输入。"),
    event("phi-4", "2024-12-12", "Phi-4", "microsoft", "release",
      "通过合成数据与训练改进，加强小型模型的数学和复杂推理能力。", ["轻量模型","推理"], [source("Microsoft · 官方发布", "https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/introducing-phi-4-microsoft%E2%80%99s-newest-small-language-model-specializing-in-comple/4357090"), source("Phi 团队作者 · Hugging Face 发布说明", "https://shital.com/blog/tweets/thread/202501082332-phi-4-official-release/")], false,
      "Phi-4 为 14B 参数模型。这里记录 Azure AI Foundry 首发；官方随后于 2025 年 1 月 8 日在 Hugging Face 按 MIT 许可发布。"),
    event("o3-mini", "2025-01-31", "OpenAI o3-mini", "openai", "release",
      "推出面向数学、科学和编程的高效推理模型，支持可调思考力度。", ["推理","轻量模型"], source("OpenAI · 官方发布", "https://openai.com/index/openai-o3-mini/"), false,
      "low、medium、high 为同一模型的推理配置。此日是 ChatGPT 与 API 发布，不用此前的预告日期代替。"),
    event("gemma-3", "2025-03-12", "Gemma 3", "google", "weights",
      "将开放权重家族扩展到图像理解、多语言与更长上下文。", ["开放权重","多模态"], [source("Google · 官方博客", "https://blog.google/innovation-and-ai/technology/developers-tools/gemma-3/"), source("Google · Gemma 型号与输入输出", "https://ai.google.dev/gemma/docs/get_started")], false,
      "多个参数规模按同一家族发布合并；不同规模支持的模态和部署需求有所不同。"),
    event("hunyuan-t1", "2025-03-21", "混元 T1", "tencent", "release",
      "腾讯发布深度推理模型，结合混合架构与强化学习。", ["推理","混合架构"], [source("腾讯 · 官方发布", "https://cloud.tencent.com/product/events/detail/6702"), source("腾讯云 AI · T1 正式版发布", "https://developer.cloud.tencent.com/article/2508216")], false,
      "T1 基于 Turbo S 的混合 Transformer-Mamba 架构训练，记录腾讯云发布页对应的正式版本。"),
    event("mistral-medium-3", "2025-05-07", "Mistral Medium 3", "mistral", "release",
      "面向企业多模态和编程应用，兼顾能力、成本与部署选择。", ["多模态","企业应用"], source("Mistral · 官方发布", "https://mistral.ai/news/mistral-medium-3/"), false,
      "记录 Medium 3 官方发布，与 Le Chat、企业服务等产品更新区分。"),
    event("deepseek-r1-0528", "2025-05-28", "DeepSeek-R1-0528", "deepseek", "release",
      "更新 R1 的推理能力，改进前端编程并支持结构化输出与工具调用。", ["推理","工具使用"], source("DeepSeek · 官方发布日志", "https://api-docs.deepseek.com/news/news250528/"), false,
      "DeepSeek 于 1 月 20 日推出 R1，5 月 28 日发布 R1-0528 更新。"),
    event("minimax-m1", "2025-06-16", "MiniMax-M1", "minimax", "paper",
      "以混合注意力探索高效推理与长上下文，公开 M1 技术研究。", ["混合注意力","推理"], [source("原始论文 · arXiv", "https://arxiv.org/abs/2506.13585"), source("MiniMax · M1 模型公告", "https://www.minimax.io/news/minimaxm1"), source("MiniMax · Agent 产品公告", "https://www.minimax.io/news/minimax-agent")], true,
      "MiniMax-M1 将混合专家与 Lightning Attention 结合，以减少长上下文推理的计算开销。", "采用原始论文的首次提交日；另行发布的 MiniMax Agent 属于产品节点。"),
    event("qwen-3-coder", "2025-07-22", "Qwen3-Coder", "qwen", "weights",
      "开放面向智能体编程的混合专家模型，强化工具调用与长程任务。", ["开放权重","编程"], source("Qwen · 官方发布", "https://qwenlm.github.io/blog/qwen3-coder/"), false,
      "首发重点型号为 480B-A35B-Instruct；同期 Qwen Code 是开发工具，不作为独立模型节点。"),
    event("claude-opus-4-1", "2025-08-05", "Claude Opus 4.1", "anthropic", "release",
      "改进编程、真实任务中的推理与智能体表现。", ["编程","智能体"], source("Anthropic · 官方发布", "https://www.anthropic.com/news/claude-opus-4-1"), false,
      "Anthropic 在 Opus 4 之后、Opus 4.5 之前推出了这次更新。"),
    event("gpt-oss", "2025-08-05", "gpt-oss-120b / 20b", "openai", "weights",
      "OpenAI 开放两种规模的推理模型权重，支持本地部署与工具使用。", ["开放权重","推理"], source("OpenAI · 官方发布", "https://openai.com/index/introducing-gpt-oss/"), true,
      "120b 与 20b 同日以 Apache 2.0 许可发布，按一次模型家族发布记录。"),
    event("qwen-3-next", "2025-09-10", "Qwen3-Next", "qwen", "announcement",
      "采用混合注意力和高稀疏度设计，探索更高效的长上下文推理。", ["混合注意力","高效推理"], [source("Qwen · 官方发布", "https://qwen.ai/blog?from=res&id=4074cca80393150c248e508aa62983f9cb7d27cd"), source("Qwen · 官方模型卡", "https://huggingface.co/Qwen/Qwen3-Next-80B-A3B-Instruct")], false,
      "Qwen3-Next 结合 Gated DeltaNet、门控注意力与高稀疏度混合专家架构，并使用多 token 预测提高推理效率。", "按官方博客的 2025 年 9 月 10 日 20:00 UTC 计日，对应北京时间 9 月 11 日 04:00；页面日期随浏览器时区显示。"),
    event("glm-4-6", "2025-09-30", "GLM-4.6", "zhipu", "release",
      "GLM-4.6 将上下文窗口从 128K 扩展到 200K，支持在推理过程中调用工具。", ["编程","智能体"], [source("Z.ai · 官方发布日志", "https://docs.z.ai/release-notes/new-released"), source("Z.ai · GLM-4.6 模型文档", "https://docs.z.ai/guides/llm/glm-4.6")], false,
      "处理大型代码库时，模型可以在同一轮任务里检索项目资料、阅读相关文件，并根据工具返回的结果调整修改方案。"),
    event("claude-haiku-4-5", "2025-10-15", "Claude Haiku 4.5", "anthropic", "release",
      "面向低延迟场景的小型模型，加强编程与计算机操作能力。", ["轻量模型","编程"], source("Anthropic · 官方发布", "https://www.anthropic.com/news/claude-haiku-4-5"), false,
      "Haiku 系列作为与 Sonnet、Opus 不同的速度和成本档位单独收录。"),
    event("minimax-m2", "2025-10-27", "MiniMax-M2", "minimax", "weights",
      "开放面向编程与智能体的模型，重点优化工具调用和长链任务。", ["开放权重","编程"], source("MiniMax · 官方发布", "https://www.minimax.io/news/minimax-m2"), false,
      "模型与 Agent 产品同步更新；该节点记录 M2 权重和官方模型公告。"),
    event("gpt-5-1", "2025-11-12", "GPT-5.1", "openai", "release",
      "更新 Instant 与 Thinking，改善指令遵循、回答风格与自适应推理。", ["推理","指令遵循"], source("OpenAI · 官方发布", "https://openai.com/index/gpt-5-1/"), false,
      "采用 ChatGPT 首发公告 11 月 12 日；开发者 API 的介绍文章为次日。两个同日型号合并记录。"),
    event("claude-opus-4-5", "2025-11-24", "Claude Opus 4.5", "anthropic", "release",
      "强化编程、计算机操作和长程任务，扩展 Opus 的日常工作能力。", ["编程","工具使用"], source("Anthropic · 官方发布", "https://www.anthropic.com/news/claude-opus-4-5"), false,
      "模型在 Claude 产品、API 和云平台提供。模型标识中的 20251101 是快照名，正式发布公告日期为 11 月 24 日。", "日期为官方首发公告日 2025-11-24，不是模型标识中的快照日期 20251101。"),
    event("nova-2-lite", "2025-12-02", "Amazon Nova 2 Lite", "amazon", "release",
      "引入可调节的扩展思考，面向日常推理、代码和智能体任务。", ["推理","智能体"], source("AWS · 官方发布", "https://aws.amazon.com/blogs/aws/introducing-amazon-nova-2-lite-a-fast-cost-effective-reasoning-model/"), false,
      "Nova 2 Lite 通过 Amazon Bedrock 提供；同一模型的思考预算属于配置，不重复计为发布。"),
    event("nemotron-3-nano", "2025-12-15", "Nemotron 3 Nano", "nvidia", "weights",
      "NVIDIA 发布 Nemotron 3 家族，并率先开放 Nano 模型。", ["开放权重","智能体"], source("NVIDIA · 官方发布", "https://nvidianews.nvidia.com/news/nvidia-debuts-nemotron-3-family-of-open-models"), false,
      "家族包含 Nano、Super、Ultra。此日可获取的是 Nano，后两者的路线公告不等于权重已同时开放。"),
    event("mimo-v2-flash", "2025-12-16", "MiMo-V2-Flash", "xiaomi", "weights",
      "小米开放 MiMo-V2-Flash 的基础版和指令版权重，支持 256K 上下文。", ["开放权重","高效推理"], [source("小米 MiMo · 官方发布", "https://mimo.xiaomi.com/blog"), {"title": "小米 · 架构与模型权重", "titleEn": "Xiaomi · Architecture and weights", "url": "https://huggingface.co/XiaomiMiMo/MiMo-V2-Flash"}], false,
      "模型采用混合专家架构，总参数为 309B，每个 token 激活 15B。它交替使用滑动窗口注意力和全局注意力，降低长序列的计算开销。"),
    event("gemini-3-flash", "2025-12-17", "Gemini 3 Flash", "google", "release",
      "Google 将 Gemini 3 Flash 设为 Gemini 应用和搜索 AI 模式的默认模型。", ["多模态","高效推理"], source("Google · 官方博客", "https://blog.google/products-and-platforms/products/gemini/gemini-3-flash/"), false,
      "模型能结合画面和文字回答问题，也可分析视频片段、提取结构化数据。开发者可通过 Gemini API 和 Vertex AI 调用。"),
    event("glm-4-7", "2025-12-22", "GLM-4.7", "zhipu", "release",
      "GLM-4.7 能在多轮编程任务中保留先前的推理过程。", ["编程","长上下文"], [source("Z.ai · 官方发布日志", "https://docs.z.ai/release-notes/new-released"), {"title": "智谱 · GLM-4.7 模型卡", "titleEn": "Z.ai · GLM-4.7 model card", "url": "https://huggingface.co/zai-org/GLM-4.7"}], false,
      "开发者可以逐轮控制是否启用思考。处理连续的工具调用时，模型可以沿用前一步的分析，减少重复推理。"),
    event("minimax-m2-1", "2025-12-23", "MiniMax-M2.1", "minimax", "release",
      "MiniMax-M2.1 扩展了跨语言编程能力，覆盖系统开发、前端和移动应用。", ["编程","知识工作"], [source("MiniMax · 官方发布", "https://www.minimax.io/blog/minimax-m21")], false,
      "本次训练加强了 Rust、Go、Java、Kotlin、Objective-C 和 TypeScript 等语言。处理跨平台项目时，模型可以同时修改底层模块和应用界面。"),
    event("glm-4-7-flash", "2026-01-19", "GLM-4.7-Flash", "zhipu", "release",
      "智谱开放 GLM-4.7-Flash 权重，面向本地部署和编程任务。", ["轻量模型","编程"], [{"title": "智谱 · 模型卡与权重", "titleEn": "Z.ai · Model card and weights", "url": "https://huggingface.co/zai-org/GLM-4.7-Flash"}, {"title": "智谱 · 权重发布记录", "titleEn": "Z.ai · Publication history", "url": "https://huggingface.co/zai-org/GLM-4.7-Flash/commits/main"}], false,
      "这款混合专家模型有 30B 参数，每个 token 约激活 3B。开发者可按任务选择是否启用思考，并通过 vLLM 或 SGLang 部署。", "1 月 19 日，智谱在 Hugging Face 公开模型卡与权重。"),
    event("step-3-5-flash", "2026-02-02", "Step 3.5 Flash", "stepfun", "weights",
      "以稀疏混合专家架构兼顾推理速度与智能体能力。", ["开放权重","高效推理"], [source("阶跃星辰 · 官方仓库", "https://github.com/stepfun-ai/StepDeepResearch"), source("阶跃星辰 · Step 3.5 Flash 模型卡", "https://huggingface.co/stepfun-ai/Step-3.5-Flash")], false,
      "模型面向推理与智能体任务，并提供可下载的权重。", "采用官方仓库 News 记载的 2 月 2 日发布记录。"),
    event("claude-opus-4-6", "2026-02-05", "Claude Opus 4.6", "anthropic", "release",
      "加强复杂代码库分析与长程智能体任务，预览百万 token 上下文。", ["长上下文","智能体"], source("Anthropic · 官方发布", "https://www.anthropic.com/news/claude-opus-4-6"), false,
      "此次更新引入自适应思考和推理力度控制，面向编程、研究和文档工作。"),
    event("gpt-5-3-codex", "2026-02-05", "GPT-5.3-Codex", "openai", "release",
      "将编程和通用推理进一步结合，处理研究、工具调用与复杂执行任务。", ["编程","智能体"], source("OpenAI · 官方发布", "https://openai.com/index/introducing-gpt-5-3-codex/"), false,
      "记录新模型在 Codex 中的发布，区别于早期 Codex 产品及 GPT-5.2-Codex。"),
    event("gpt-5-3-codex-spark", "2026-02-12", "GPT-5.3-Codex-Spark", "openai", "preview",
      "面向快速交互编程的小型模型，以研究预览形式提供。", ["编程","低延迟"], source("OpenAI · 官方发布", "https://openai.com/index/introducing-gpt-5-3-codex-spark/"), false,
      "最初向 ChatGPT Pro 用户提供研究预览，使用 Cerebras 推理硬件；不是全面开放的通用 API 发布。"),
    event("minimax-m2-5", "2026-02-12", "MiniMax-M2.5", "minimax", "release",
      "围绕实际编程、搜索、办公与工具调用任务加强强化学习。", ["编程","工具使用"], source("MiniMax · 官方发布", "https://www.minimax.io/news/minimax-m25"), false,
      "M2.5 着重改进真实环境中的多步骤执行与推理效率。"),
    event("seed-2", "2026-02-14", "Seed 2.0", "bytedance", "release",
      "字节跳动发布 Seed 2.0 系列，面向多模态理解与真实世界任务。", ["多模态","智能体"], source("ByteDance Seed · 官方发布", "https://seed.bytedance.com/en/blog/seed-2-0-official-launch"), true,
      "Pro、Lite、Mini 按同日家族发布合并。榜单上使用的测试别名及之后的收录日期不改变首发日。"),
    event("claude-sonnet-4-6", "2026-02-17", "Claude Sonnet 4.6", "anthropic", "release",
      "升级编程、视觉交互、规划与知识工作，扩展 Sonnet 的上下文能力。", ["编程","计算机操作"], source("Anthropic · 官方发布", "https://www.anthropic.com/news/claude-sonnet-4-6"), false,
      "该版本同时面向 Claude 产品与开发者 API，百万 token 上下文以测试形式提供。"),
    event("gpt-5-4", "2026-03-05", "GPT-5.4", "openai", "release",
      "融合推理、编程与原生计算机操作，面向复杂专业工作。", ["计算机操作","长上下文"], [source("OpenAI · 官方发布", "https://openai.com/index/introducing-gpt-5-4/")], false,
      "GPT-5.4 在 ChatGPT、API 和 Codex 推出；同日发布的 GPT-5.4 Pro 通过 ChatGPT 与 API 提供。"),
    event("nemotron-3-super", "2026-03-11", "Nemotron 3 Super", "nvidia", "weights",
      "采用混合专家架构与长上下文，面向多智能体协作和复杂任务。", ["开放权重","长上下文"], source("NVIDIA · 官方发布", "https://blogs.nvidia.com/blog/nemotron-3-super-agentic-ai/"), false,
      "Super 为 120B 总参数、约 12B 激活参数模型，扩展 Nemotron 3 家族的能力与部署选择。"),
    event("mistral-small-4", "2026-03-16", "Mistral Small 4", "mistral", "weights",
      "在同一模型中整合推理、视觉和编程，并允许调节思考力度。", ["开放权重","多模态"], source("Mistral · 官方发布", "https://mistral.ai/news/mistral-small-4/"), false,
      "以 Apache 2.0 许可提供。不同推理力度不拆分为多个时间线节点。"),
    event("mimo-v2-pro", "2026-03-18", "MiMo-V2-Pro / Omni", "xiaomi", "release",
      "MiMo 家族扩展旗舰推理和全模态能力。", ["推理","多模态"], source("小米 MiMo · 官方发布", "https://mimo.mi.com/docs/en-US/updates/model"), false,
      "同日的 Pro 与 Omni 按家族发布合并；不将仅语音生成的 TTS 另计为通用大模型。"),
    event("minimax-m2-7", "2026-03-18", "MiniMax-M2.7", "minimax", "release",
      "MiniMax-M2.7 支持多个智能体分工协作，并能按任务查找所需工具。", ["软件工程","智能体"], source("MiniMax · 官方发布", "https://www.minimax.io/blog/minimax-m27"), false,
      "MiniMax 在强化学习实验中让模型记录以往尝试、整理可复用的操作步骤，供后续实验调用。"),
    event("gemma-4", "2026-04-02", "Gemma 4", "google", "weights",
      "Google 以 Apache 2.0 许可发布四款 Gemma 4 模型，覆盖移动设备和工作站。", ["开放权重","智能体"], source("Google · 官方博客", "https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/"), false,
      "E2B 和 E4B 面向设备端，可直接处理音频。较大的两个版本分别采用 26B 混合专家架构和 31B 稠密架构。四款模型都能理解图像和视频。"),
    event("glm-5-1", "2026-04-07", "GLM-5.1", "zhipu", "release",
      "GLM-5.1 可以在长时间编程任务中多轮运行、检查和修改代码。", ["软件工程","智能体"], [source("Z.ai · 官方发布日志", "https://docs.z.ai/release-notes/new-released"), {"title": "智谱 · 长程任务实验", "titleEn": "Z.ai · Long-horizon experiments", "url": "https://z.ai/blog/glm-5.1"}], false,
      "在智谱的网页开发示例中，模型每轮都检查运行结果，找出缺失的功能、样式问题或失效的交互，再安排下一轮修改。"),
    event("muse-spark", "2026-04-08", "Muse Spark", "meta", "release",
      "Meta 推出 Muse 家族首个模型，结合原生多模态、推理与工具使用。", ["多模态","推理"], source("Meta · 官方发布", "https://ai.meta.com/blog/introducing-muse-spark-msl/"), true,
      "Muse Spark 首先用于 Meta AI 产品，代表 Meta 在 Llama 系列之外的新模型路线。"),
    event("claude-opus-4-7", "2026-04-16", "Claude Opus 4.7", "anthropic", "release",
      "改善高难度软件工程与视觉理解，加强长任务中的自我检查。", ["软件工程","视觉理解"], source("Anthropic · 官方发布", "https://www.anthropic.com/news/claude-opus-4-7"), false,
      "Opus 4.7 是正式可用的 Opus 更新，记录模型发布而非同期其他研究预览。"),
    event("gpt-5-5", "2026-04-23", "GPT-5.5", "openai", "release",
      "增强跨软件、跨工具的任务完成能力，围绕编程和知识工作迭代。", ["智能体","知识工作"], source("OpenAI · 官方发布", "https://openai.com/index/introducing-gpt-5-5/"), false,
      "采用 4 月 23 日产品首发公告；GPT-5.5 与 Pro 的 API 开放为次日 4 月 24 日。", "ChatGPT 与 Codex 首发为 4 月 23 日，API 开放为 4 月 24 日。"),
    event("mimo-v2-5", "2026-04-23", "MiMo-V2.5 / Pro", "xiaomi", "release",
      "升级复杂任务处理，兼顾智能体能力与推理效率。", ["智能体","多模态"], [source("小米 MiMo · 官方发布", "https://mimo.mi.com/docs/en-US/updates/model"), source("小米 MiMo · API 下线计划", "https://mimo.mi.com/docs/zh-CN/updates/deprecate")], false,
      "采用官方模型日志中两种型号同日发布的日期，区别于后续权重开放。2026 年 10 月 14 日 18:00（UTC+8）起，V2.5 / Pro API 请求分别自动路由至 V2.6 Flash / Pro 并按新版计价；旧名称于 10 月 21 日 10:00（UTC+8）失效。已开放的模型权重不受此次 API 下线影响。"),
    event("qwen-3-7-max", "2026-05-20", "Qwen3.7-Max", "qwen", "announcement",
      "阿里巴巴在云峰会上公布 Qwen3.7-Max，面向编程和长程办公任务。", ["编程","知识工作"], [source("Qwen · 官方发布", "https://qwen.ai/blog?id=qwen3.7&locale=en"), {"title": "阿里云 · 峰会新闻稿", "titleEn": "Alibaba Cloud · Summit announcement", "url": "https://www.alibabacloud.com/en/press-room/alibaba-announces-comprehensive-full-stack-ai"}], false,
      "模型可以协调多个智能体，分头处理项目代码、办公文档和工具调用，再汇总结果。", "5 月 20 日为阿里云正式公布模型的日期。"),
    event("mistral-medium-3-5", "2026-05-22", "Mistral Medium 3.5", "mistral", "preview",
      "推出面向长程编程和远程智能体任务的模型公开预览。", ["编程","智能体"], source("Mistral · 官方发布", "https://mistral.ai/news/vibe-remote-agents-mistral-medium-3-5/"), false,
      "128B 模型与 Vibe 远程智能体一起介绍，以公开预览和开放权重形式提供。"),
    event("claude-opus-4-8", "2026-05-28", "Claude Opus 4.8", "anthropic", "release",
      "继续改进工具使用、复杂任务判断和协作体验。", ["智能体","协作"], source("Anthropic · 官方发布", "https://www.anthropic.com/news/claude-opus-4-8"), false,
      "在 Opus 4.7 基础上迭代，并与 Claude Code 的长程工作流程更新同步推出。"),
    event("step-3-7-flash", "2026-05-29", "Step 3.7 Flash", "stepfun", "release",
      "Step 3.7 Flash 将图像理解与网页搜索结合，支持根据截图查找资料和操作界面。", ["高效推理","智能体"], [source("阶跃星辰 · 官方发布", "https://static.stepfun.com/blog/step-3.7-flash/"), {"title": "阶跃星辰 · 模型卡", "titleEn": "StepFun · Model card", "url": "https://huggingface.co/stepfun-ai/Step-3.7-Flash"}], false,
      "模型接受文本和图像输入，支持 256K 上下文。智能体可以在同一任务里对照网页截图、搜索结果和项目代码。"),
    event("minimax-m3", "2026-06-01", "MiniMax-M3", "minimax", "weights",
      "引入稀疏注意力与原生图像、视频理解，扩展长上下文任务。", ["多模态","长上下文"], source("MiniMax · 官方发布", "https://www.minimax.io/blog/minimax-m3"), false,
      "MiniMax Sparse Attention 与原生多模态结合，面向软件工程和知识工作；使用条件以模型许可为准。"),
    event("kimi-k2-7-code", "2026-06-12", "Kimi K2.7 Code", "moonshot", "release",
      "专注长程编程、工具调用与更高效的思考。", ["编程","工具使用"], source("Kimi · 官方发布日志", "https://www.kimi.com/code/docs/en/kimi-code/whats-new.html"), false,
      "采用官方 Kimi Code 日志的模型发布时间，区别于客户端版本更新。"),
    event("glm-5-2", "2026-06-13", "GLM-5.2", "zhipu", "release",
      "面向 Coding Plan 用户开放，增强长程编程与项目级任务能力。", ["智能体","长上下文"],
      [source("Z.ai · Coding Plan 发布公告", "https://x.com/Zai_org/status/2065704919299235870"), source("Z.ai · GLM-5.2 发布", "https://z.ai/blog/glm-5.2"), source("Z.ai · 平台发布日志", "https://docs.z.ai/release-notes/new-released")], false,
      "6 月 13 日先向所有 Coding Plan 订阅档位开放，后续提供 API、聊天服务与开放权重。模型面向长程编程、复杂工程和项目上下文处理；服务开放与权重发布属于不同阶段。",
      "记录 6 月 13 日 Coding Plan 首次公开可用；官方平台日志的 6 月 16 日对应后续 API 与聊天服务发布，不作为最早可用日期。"),
    event("claude-sonnet-5", "2026-06-30", "Claude Sonnet 5", "anthropic", "release",
      "让 Sonnet 更完整地规划任务、使用浏览器和终端，并持续执行。", ["智能体","工具使用"], source("Anthropic · 官方发布", "https://www.anthropic.com/news/claude-sonnet-5"), false,
      "面向编程和知识工作；不同推理力度属于同一模型配置，不重复记为独立发布。"),
    event("hunyuan-hy3", "2026-07-06", "混元 Hy3", "tencent", "release",
      "升级长程智能体任务与工具使用，并融入腾讯产品生态。", ["智能体","长上下文"], source("腾讯 · 官方发布", "https://www.tencent.com/tencent-hunyuan-officially-releases-hy3-advancing-agent-capabilities-and-deeper-product-integration/"), false,
      "采用腾讯官方英文发布文章日期；该节点记录 Hy3 正式版，区别于此前的预览版。"),
    event("muse-spark-1-1", "2026-07-09", "Muse Spark 1.1", "meta", "announcement",
      "加强编程、计算机操作和多模态理解，并配合 Meta Model API 预览。", ["多模态","工具使用"], [source("Meta · 官方发布", "https://ai.meta.com/blog/introducing-muse-spark-meta-model-api/")], false,
      "模型公告同步介绍 Meta Model API 公开预览。", "采用 Meta AI 模型公告标注的 7 月 9 日。"),
    event("kimi-k3", "2026-07-16", "Kimi K3", "moonshot", "release",
      "Kimi K3 结合原生视觉与长上下文，可对照界面截图和代码完成编程任务。", ["多模态","长上下文"], [source("Kimi · 官方发布日志", "https://www.kimi.com/code/docs/en/kimi-code/whats-new.html"), source("Kimi · K3 技术公告", "https://www.kimi.ai/blog/kimi-k3"), {"title": "月之暗面 · Kimi K3 权重", "titleEn": "Moonshot AI · Kimi K3 weights", "url": "https://huggingface.co/moonshotai/Kimi-K3"}], false,
      "首发渠道包括 Kimi、Kimi Work、Kimi Code 和 Kimi API。月之暗面随后以 Kimi K3 许可协议公开完整权重。"),
    event("gemini-3-6-flash", "2026-07-21", "Gemini 3.6 Flash / 3.5 Flash-Lite", "google", "release",
      "Flash 系列继续提升推理效率，并补充更轻量的 Flash-Lite。", ["多模态","高效推理"], source("Google · 官方博客", "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-6-flash-3-5-flash-lite-3-5-flash-cyber/"), false,
      "同日发布 3.6 Flash、3.5 Flash-Lite，并介绍用于受限安全场景的 3.5 Flash Cyber；按一次家族公告合并记录。"),
    event("claude-opus-5", "2026-07-24", "Claude Opus 5", "anthropic", "release",
      "Claude Opus 5 支持跨代码库修改、文档分析和电脑操作。", ["软件工程","知识工作"], [source("Anthropic · 官方发布", "https://www.anthropic.com/news/claude-opus-5"), {"title": "Anthropic · 模型规格", "titleEn": "Anthropic · Model specifications", "url": "https://platform.claude.com/docs/en/models/opus-5/overview"}], false,
      "模型可在 1M 上下文中结合文本与图像处理任务。Anthropic 在发布时分别用 Frontier-Bench 评估软件工程任务，用 OSWorld 2.0 评估电脑操作。"),
    event("qwen-3-8-max", "2026-08-03", "Qwen3.8-Max", "qwen", "release",
      "推出原生视觉语言旗舰，支持百万 token 上下文。", ["多模态","智能体"], [source("Qwen · 官方发布", "https://docs.qwencloud.com/changelog/models")], false,
      "QwenCloud 模型日志记载，Qwen3.8-Max 于 8 月 3 日首次开放，9 月 2 日发布更新快照。"),
    {
      "id": "seedrealtime",
      "date": "2026-08-05",
      "name": "SeedRealtime",
      "company": "bytedance",
      "kind": "release",
      "summary": "字节跳动在豆包 App 上线原生全双工音视频模型。它能一边回答，一边听取用户补充并跟随画面变化。",
      "details": "模型联合处理音频、视频和文本，可结合镜头或屏幕画面与用户实时对话。11 月 19 日，火山引擎开放 Doubao-Seed-Realtime-1.0 API，支持语音和文本回复。按量后付费的语音通话为 ¥0.20/分钟，视频通话为 ¥0.40/分钟，视频费率已含语音。",
      "dateNote": "采用 Seed 团队 8 月 5 日公布模型并确认豆包 App 全量上线的日期。11 月 19 日为开发者 API 上线日。",
      "tags": [
        "原生多模态",
        "实时交互"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "字节跳动 Seed · 首次发布",
          "titleEn": "ByteDance Seed · Original release",
          "url": "https://seed.bytedance.com/zh/blog/seedrealtime-audio-visual-full-duplex-llm-released-toward-omni-modal-natural-interaction"
        },
        {
          "title": "火山引擎 · 实时通话 API",
          "titleEn": "Volcengine · Realtime calling API",
          "url": "https://docs.volcengine.com/docs/doubao-voice/seedrealtime?lang=zh"
        },
        {
          "title": "火山引擎 · 通话计费",
          "titleEn": "Volcengine · Call pricing",
          "url": "https://docs.volcengine.com/docs/doubao-voice/billing-instructions?lang=zh"
        },
        {
          "title": "IT之家 · API 上线日期交叉核验",
          "titleEn": "IT Home · API launch date",
          "url": "https://www.ithome.com/1/029/406.htm"
        }
      ],
      "searchAliases": [
        "Seed Realtime",
        "Doubao-Seed-Realtime-1.0",
        "豆包实时音视频通话模型",
        "豆包实时音视频模型"
      ]
    },
    event("grok-4-6", "2026-08-12", "Grok 4.6", "xai", "announcement",
      "Grok 4.6 接入 Cursor 和 Grok Build，支持跨文件编程和交互式应用开发。", ["智能体","视觉理解"], [source("xAI · 官方发布", "https://x.ai/news/grok-4-6"), source("xAI · API 发布日志", "https://docs.x.ai/developers/release-notes")], false,
      "模型能在连续任务中收集资料、分析代码库并搭建应用界面。开发者也可通过 API 调用。", "官方技术文章与 API 发布日志均记为 8 月 12 日。"),
    event("qwen-3-8", "2026-08-12", "Qwen3.8 开放权重系列", "qwen", "weights",
      "开放 2.4T-A95B 模型，并随后补充 27B 版本。", ["开放权重","多模态"], source("Qwen · 模型仓库", "https://github.com/QwenLM/Qwen3.8"), false,
      "官方仓库记录 2.4T-A95B 于 8 月 12 日开放，27B 于 8 月 14 日开放；家族首个节点采用前者。", "首批 2.4T-A95B 权重于 8 月 12 日开放；27B 权重于 8 月 14 日开放。"),
    {
      "id": "deepseek-v4-flash-0731",
      "date": "2026-07-31",
      "name": "DeepSeek-V4-Flash-0731",
      "company": "deepseek",
      "kind": "release",
      "summary": "V4 Flash 正式版 API 开放公测，原生支持 Responses API，改进了代码编写和多步工具调用。",
      "details": "0731 版沿用预览版的架构和参数规模，重新进行了后训练。8 月 21 日，DeepSeek 推出视觉理解实验版 V4-Flash-Vision-Exp。两款模型于 9 月 10 日下线，旧接口名保留兼容，调用会转至新版 Flash。",
      "dateNote": "采用 DeepSeek 公布 Flash 正式版 API 公测的日期。",
      "tags": [
        "编程",
        "智能体"
      ],
      "milestone": false,
      "searchAliases": [
        "DeepSeek-V4-Flash 正式版",
        "DeepSeek V4 Flash (GA)",
        "deepseek-v4-flash"
      ],
      "sources": [
        {
          "title": "DeepSeek · 7 月 31 日更新",
          "titleEn": "DeepSeek · July 31 update",
          "url": "https://api-docs.deepseek.com/zh-cn/updates/"
        },
        {
          "title": "官方模型卡与权重",
          "titleEn": "Model card and weights",
          "url": "https://huggingface.co/deepseek-ai/DeepSeek-V4-Flash-0731"
        },
        {
          "title": "DeepSeek · 旧接口兼容说明",
          "titleEn": "DeepSeek · Legacy API names",
          "url": "https://api-docs.deepseek.com/zh-cn/quick_start/pricing/"
        }
      ]
    },
    event("deepseek-v4-pro-0813", "2026-08-13", "DeepSeek-V4-Pro 正式版", "deepseek", "release",
      "V4 Pro 转为正式版本，强化智能体任务并原生支持 Responses API。", ["智能体","工具使用"], source("DeepSeek · 官方发布日志", "https://api-docs.deepseek.com/zh-cn/news/news260813/"), false,
      "DeepSeek 于 4 月推出 V4 预览版。官方发布日志记载，V4-Pro 的 0813 快照于 8 月 13 日正式发布。"),
    event("gemini-3-7-flash", "2026-08-13", "Gemini 3.7 Flash", "google", "release",
      "继续增强编程、知识工作与网页开发中的多步骤任务处理。", ["编程","智能体"], [source("Google · 官方博客", "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-3-7-flash/"), source("Google · API 发布日志", "https://ai.google.dev/gemini-api/docs/changelog")], false,
      "这是 Flash 系列在 3.6 之后的模型迭代，开发者、企业和消费者端分渠道提供。2026 年 10 月 8 日起，gemini-3.7-flash API 名称已弃用，请求自动路由至 Gemini 3.8 Flash。"),
    event("glm-5-3", "2026-08-18", "GLM-5.3", "zhipu", "release",
      "强化复杂编程与长期任务执行。", ["编程","智能体"], [source("Z.ai · 官方发布日志", "https://docs.z.ai/release-notes/new-released"), source("Z.ai · GLM-5.3 模型文档", "https://docs.z.ai/guides/llm/glm-5.3")], false,
      "模型面向复杂编程与长程工程任务。", "采用 Z.ai 官方平台 8 月 18 日的发布记录。"),
    event("glm-5-3-flash", "2026-08-26", "GLM-5.3-Flash", "zhipu", "release",
      "结合原生视觉与线性、稀疏注意力，面向代码、浏览器和图形界面任务。", ["视觉理解","混合注意力"], [source("Z.ai · 官方发布日志", "https://docs.z.ai/release-notes/new-released")], false,
      "模型可读取界面、渲染结果和交互反馈，并支持办公文档与金融研究中的工具调用。"),
    event("qwen-3-8-flash", "2026-08-26", "Qwen3.8-Flash", "qwen", "release",
      "Qwen3.8-Flash 支持 1M 上下文，可同时处理长文档、图片和视频。", ["多模态","高效推理"], source("Qwen · 官方发布", "https://docs.qwencloud.com/changelog/models"), false,
      "模型能在一次请求里读取整个代码库或多轮对话记录。开发者可切换思考模式，单次输入上限随配置变化。"),
    event("hunyuan-hy4-preview", "2026-08-28", "混元 Hy4 Preview", "tencent", "preview",
      "开放新一代旗舰预览模型，扩展长上下文与复杂工作任务能力。", ["开放权重","智能体"], source("腾讯 · 官方发布", "https://www.tencent.com/tencent-releases-and-open-sources-tencent-hy4-preview/"), false,
      "模型以 Preview 名称发布并提供权重和 API；保持预览类型，不将其标成正式版。"),
    event("gemini-3-8-flash", "2026-09-02", "Gemini 3.8 Flash", "google", "release",
      "提升长程编程与专业推理，同期发布受限提供的 Cyber 版本。", ["推理","智能体"], source("Google · 官方博客", "https://blog.google/innovation-and-ai/models-and-research/gemini-models/3-8-flash-and-3-8-flash-cyber/"), false,
      "Flash 面向常规开发与产品使用；Flash Cyber 通过特定计划向获准用户提供，不能理解为全量开放。"),
    {
      "id": "muse-spark-1-2",
      "date": "2026-08-05",
      "name": "Muse Spark 1.2",
      "company": "meta",
      "kind": "release",
      "summary": "Meta 将百万 token 上下文用于跨文件编程，支持智能体规划并执行长时间任务。",
      "details": "模型在完整代码库生成等任务上接受训练，能在一次会话中跟踪依赖关系、调用工具并根据执行结果修改代码。它是 Muse Code 首个测试版使用的模型。",
      "dateNote": "与 Muse Code 测试版同日发布。",
      "tags": [
        "编程",
        "智能体"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Meta · Muse Spark 1.2 和 Muse Code",
          "titleEn": "Meta · Muse Spark 1.2 and Muse Code",
          "url": "https://dev.meta.ai/resources/blog/build-with-muse-code"
        },
        {
          "title": "Meta · 模型卡",
          "titleEn": "Meta · Model card",
          "url": "https://dev.meta.ai/models/muse-spark-1-2"
        }
      ]
    },
    event("muse-spark-1-3", "2026-09-02", "Muse Spark 1.3", "meta", "release",
      "改善长程智能体任务与编程，增强同一会话中的持续协作。", ["智能体","编程"], source("Meta · 官方发布", "https://research.meta.ai/blog/introducing-muse-spark-1-3"), false,
      "通过 Muse Code 和 Meta Model API 提供；max 等推理配置合并到这一发布节点。"),
    event("qwen-3-8-max-0902", "2026-09-02", "Qwen3.8-Max-0902", "qwen", "release",
      "改进工程项目开发、多工具编排，以及图表推理和文档解析。", ["编程","视觉理解"], [source("Qwen · 官方发布", "https://docs.qwencloud.com/changelog/model-updates/qwen3.8-max-upgrade")], false,
      "这一快照侧重长程自主开发与端到端任务交付，保留百万 token 上下文和思考模式。", "9 月 2 日快照可用，9 月 5 日默认端点切换；不以端点切换日代替模型发布日。"),
    event("kimi-k2-8-preview", "2026-09-11", "Kimi K2.8 Preview", "moonshot", "preview",
      "升级 Kimi Code 中的编程与智能体能力，支持长上下文。", ["编程","预览模型"], source("Kimi · 官方发布日志", "https://www.kimi.com/code/docs/en/kimi-code/whats-new.html"), false,
      "节点对应该预览模型在 Kimi Code 的全量推出，不等于独立权重已开放。"),
    event("qwen-3-8-omni-flash", "2026-09-18", "Qwen3.8-Omni-Flash", "qwen", "release",
      "统一处理文本、图像、音频和视频，扩展多模态工作流程。", ["全模态","工具使用"], source("Qwen · 官方发布", "https://docs.qwencloud.com/changelog/models"), false,
      "记录 Omni 模型发布；9 月 21 日的 Realtime 接口是后续实时交互扩展。"),
    event("step-5-preview", "2026-09-20", "Step 5 Preview", "stepfun", "preview",
      "面向长程软件工程、知识工作与金融研究的旗舰预览模型。", ["多模态","智能体"], [source("阶跃星辰 · 官方发布", "https://www.stepfun.com/step-5-preview"), source("IT之家 · 首发日期交叉核验", "https://www.ithome.com/1/004/705.htm"), {"title": "阶跃星辰 · 开放权重与模型卡", "titleEn": "StepFun: Open weights and model card", "url": "https://huggingface.co/stepfun-ai/Step-5-Preview-NVFP4"}, {"title": "阶跃星辰 · 模型许可证", "titleEn": "StepFun: Model license", "url": "https://huggingface.co/stepfun-ai/Step-5-Preview/blob/main/LICENSE.txt"}], false,
      "预览模型现已提供 BF16、FP8 与 NVFP4 权重，采用 StepFun Model License 1.0。总参数 600B、激活参数 27B，支持多模态理解与百万 token 上下文。", "保留 9 月 20 日预览发布日期，由首发报道交叉核验。10 月 17 日已核实权重与许可证公开；不将仓库准备阶段的提交日期当作公开日期。"),
    event("grok-4-7", "2026-09-21", "Grok 4.7", "xai", "release",
      "Grok 4.7 在较长的编程任务中能检查自己的修改，并管理不断增长的上下文。", ["编程","知识工作"], source("xAI · 官方发布", "https://x.ai/news/grok-4-7"), false,
      "相比 4.6，新版采用更大的基础模型，强化学习训练增加了需要数小时完成的任务。模型也针对 Grok Bot 的工具环境做了专门训练。"),
    event("mimo-v2-6", "2026-09-22", "MiMo-V2.6 Pro / Flash", "xiaomi", "release",
      "小米发布 MiMo-V2.6 Pro 和 Flash，均可理解文字、图像、音频和视频。", ["全模态","智能体"], source("小米 MiMo · 官方发布", "https://mimo.mi.com/docs/en-US/updates/model"), false,
      "Pro 面向需要持续推理和多步执行的复杂项目，Flash 侧重高频调用和批量处理。对延迟敏感的应用还可选择 Pro 的 Ultraspeed 服务。"),
    {"id": "gpt-6-1-sol", "date": "2026-09-29", "name": "GPT-6.1 Sol", "company": "openai", "kind": "release", "summary": "升级编程、计算机操作与专业任务能力，并支持在单次请求中分派子任务。", "details": "GPT-6.1 Sol 延续 Sol 的价格定位，提供 1,050,000 tokens 上下文和图像输入，改进长程工具使用。Multi-agent 以测试功能提供；推理档位与产品接入方式合并在同一节点记录。", "dateNote": "采用 OpenAI API 更新日志的 9 月 29 日。ChatGPT Work 与 Codex 的分批开放不另作模型发布时间。", "tags": ["推理", "多模态", "智能体"], "milestone": false, "sources": [{"title": "OpenAI · API 发布日志", "url": "https://developers.openai.com/api/docs/changelog"}, {"title": "OpenAI · 模型文档", "url": "https://developers.openai.com/api/docs/models/gpt-6.1-sol"}]},
    {"id": "gemini-4-argon", "date": "2026-09-30", "name": "Gemini 4 Argon", "company": "google", "kind": "announcement", "summary": "面向复杂编程、知识工作与网络防御的新一代多模态模型，支持长程推理与工具任务。", "details": "9 月 30 日先通过 Fairwind 计划向受邀网络防御团队开放，10 月 13 日转为 Gemini API 正式可用。开发者可使用付费 API；Google AI Ultra 可在 AI Studio 和 Antigravity 使用，Gemini 应用则向 Pro 与 Ultra 订阅用户开放。", "dateNote": "保留 9 月 30 日首次公告日期；10 月 13 日的 API 正式开放与应用上线作为后续进展记录。", "tags": ["多模态", "推理", "智能体"], "milestone": false, "sources": [{"title": "Google · 模型公告", "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/"}, {"title": "Google · API 发布日志", "url": "https://ai.google.dev/gemini-api/docs/changelog"}, {"title": "Google · 开发者开放公告", "url": "https://blog.google/innovation-and-ai/technology/developers-tools/build-with-gemini-4-argon/"}, {"title": "Google · Gemini 应用开放公告", "url": "https://blog.google/innovation-and-ai/products/gemini-app/gemini-4-argon-availability/"}]},
    {
      "id": "mistral-large-4-preview",
      "date": "2026-10-06",
      "name": "Mistral Large 4",
      "company": "mistral",
      "kind": "preview",
      "summary": "多模态旗舰结合指令遵循、推理与智能体任务能力，后续开放百万 token 上下文权重。",
      "tags": [
        "多模态",
        "推理",
        "开放权重"
      ],
      "sources": [
        {
          "title": "Mistral · 模型发布",
          "url": "https://mistral.ai/news/mistral-large-4/"
        },
        {
          "title": "Mistral · 官方发布日志",
          "url": "https://docs.mistral.ai/resources/changelogs"
        },
        {
          "title": "Mistral · 权重发布",
          "titleEn": "Mistral · Weight release",
          "url": "https://mistral.ai/news/mistral-large-4-oss/"
        },
        {
          "title": "Mistral · 正式模型卡与权重",
          "titleEn": "Mistral · Released model card and weights",
          "url": "https://huggingface.co/mistralai/Mistral-Large-4-1T-A52B"
        }
      ],
      "milestone": false,
      "details": "10 月 6 日先提供公开 API 预览，10 月 29 日发布继续后训练的 FP8 与 NVFP4 权重。模型支持文本、图像输入与文本输出，约 1T 总参数、52B 激活参数，提供三档推理深度。采用 Mistral Ecosystem Open-Weight License；经营模型即服务业务的企业商用需另行获得许可。",
      "dateNote": "保留 10 月 6 日首次公开预览日期；10 月 29 日的权重发布与后训练改进合并记录，当前规格、价格和评分对应后续版本。",
      "searchAliases": [
        "Mistral Large 4 Preview",
        "Le Chonk"
      ]
    },
    event("claude-haiku-5-5", "2026-10-07", "Claude Haiku 5.5", "anthropic", "release",
      "Haiku 系列首次支持可调推理力度，面向高频任务、编程及子智能体调用。", ["多模态", "高效推理", "智能体"],
      [source("Anthropic · 模型发布", "https://www.anthropic.com/claude-haiku-5-5"), source("Anthropic · 模型文档", "https://platform.claude.com/docs/en/models/overview")], false,
      "支持百万 token 上下文与最高 128K tokens 输出。API 标准输入与输出按提示长度分档计费；可调 effort 配置合并在同一发布节点，不作为独立模型重复计数。",
      "采用 Anthropic 官方公告的 10 月 7 日。"),
    event("gpt-6-sol-luna-chatgpt-october", "2026-10-07", "GPT-6 Sol / Luna（ChatGPT）", "openai", "product",
      "GPT-6 Sol 与 Luna 推出面向 ChatGPT 的十月版本，覆盖免费及付费用户。", ["多模态", "对话产品"],
      source("OpenAI · 十月版本系统卡", "https://deploymentsafety.openai.com/gpt-6-october"), false,
      "此次版本在 ChatGPT 中替代 GPT-5.6 Sol 与 Luna，并更新安全训练。官方明确将其与 Codex、ChatGPT Work 当时使用的九月版本区分；十月版本的上线范围为 ChatGPT。",
      "Sol 和 Luna 于 9 月 22 日首发。OpenAI 的系统卡记载，ChatGPT 十月版本于 10 月 7 日上线。"),
    event("muse-wonder", "2026-10-12", "Muse Wonder / Wonder Full", "meta", "preview",
      "Meta 新一代多模态模型面向长程编程、计算机操作与专业任务，支持跨会话记忆和子任务分派。", ["多模态", "编程", "智能体"],
      [source("Meta · 模型发布", "https://research.meta.ai/blog/muse-wonder"), source("Meta · 模型卡", "https://research.meta.ai/static/muse-wonder-model-card"), source("Meta · 型号与访问范围", "https://dev.meta.ai/models/muse-wonder")], false,
      "Wonder 通过 Meta Model API 预览和 Muse Code 提供，Full 仅向 Muse Code 的 Power Usage 与 Maximum Usage 订阅用户开放。两款均支持文本、图像、音频与视频输入及文本输出；API 价格仅适用于 Wonder。Muse 应用中的后续接入仍为计划。",
      "采用 Meta 公告与模型卡共同标注的 10 月 12 日；同日两款模型合并为一个家族节点，保留各自的访问范围。"),
    event("bloom", "2022-07-12", "BLOOM", "bigscience", "weights",
      "BigScience 协作发布 176B 多语言模型，开放权重与训练过程资料。", ["多语言","开放权重"], [source("BigScience / Hugging Face · BLOOM 发布", "https://huggingface.co/blog/bloom"),
        {"title": "BigScience · 技术报告", "titleEn": "BigScience · Technical report", "url": "https://arxiv.org/abs/2211.05100"},
        {"title": "HELM · 历史评测", "titleEn": "HELM · Historical evaluation", "url": "https://arxiv.org/pdf/2211.09110"}], true,
      "BLOOM 可生成 46 种自然语言和 13 种编程语言，由跨机构研究协作训练。模型按 BigScience RAIL 许可提供，可下载并在本地研究使用。", "采用公开发布公告日期，区别于训练完成和后续 BLOOMZ 发布。"),
    event("stanford-alpaca", "2023-03-13", "Stanford Alpaca", "stanford", "announcement",
      "以合成指令数据微调 LLaMA，公开小型指令模型的训练方法。", ["指令遵循","研究"], [source("Stanford CRFM · Alpaca 研究公告", "https://crfm.stanford.edu/2023/03/13/alpaca.html")], true,
      "Alpaca 7B 使用 52,000 条由 text-davinci-003 生成的指令示例微调 LLaMA 7B。首发公开数据、生成与训练代码及研究演示，模型权重当时尚未同时发布。", "采用 Stanford CRFM 研究公告日期；这是受非商业研究条件约束的模型研究。"),
    event("llava", "2023-04-17", "LLaVA", "llava", "paper",
      "通过视觉指令微调连接图像编码器与语言模型，构建图文对话助手。", ["视觉理解","指令遵循"], [source("原始论文 · Visual Instruction Tuning", "https://arxiv.org/abs/2304.08485"), source("LLaVA · 研究项目", "https://llava-vl.github.io/")], true,
      "《Visual Instruction Tuning》使用 GPT-4 生成图文指令数据，将视觉编码器的图像特征接入语言模型，研究通用图像理解与多模态对话。", "采用 arXiv 第一版提交日期；后续 LLaVA 1.5、1.6 属于其他版本。"),
    // Representative video-generation releases.
    event("runway-gen-1", "2023-02-06", "Runway Gen-1", "runway", "paper",
      "Runway Gen-1 以原始视频结构为约束，通过文字或图像参考改变视频外观。", ["视频生成", "视频编辑"], [{"title": "Runway：Gen-1", "titleEn": "Runway: Gen-1", "url": "https://runway.com/research/gen-1"}, {"title": "Gen-1：结构与内容引导的视频合成论文", "titleEn": "Gen-1: Structure and Content-Guided Video Synthesis", "url": "https://arxiv.org/abs/2302.03011"}], false,
      "扩散模型分离结构与内容控制，可用于视频风格化、分镜可视化和局部内容变换。",
      "采用对应研究论文的 arXiv 首次提交日；官方产品研究页只标注 2023 年 2 月。"),
    event("runway-gen-2", "2023-03-20", "Runway Gen-2", "runway", "announcement",
      "Runway Gen-2 增加纯文本生成视频，延续图像与视频参考控制。", ["视频生成", "文生视频"], [{"title": "Runway：Gen-2 模型说明", "titleEn": "Runway: Gen-2 model overview", "url": "https://runway.com/research/gen-2"}, {"title": "Runway：Gen-2 官方发布视频", "titleEn": "Runway: Official Gen-2 announcement video", "url": "https://www.youtube.com/watch?v=trXPfpV5iRQ"}], true,
      "相较 Gen-1 依赖现有视频结构，Gen-2 可直接从文字生成新视频，并支持图像参考、风格化和分镜输入。",
      "采用 Runway 官方发布视频的 3 月 20 日日期；公开网页产品随后推出。研究页当前月份字段与该发布记录不一致。"),
    event("sora", "2024-02-15", "Sora", "openai", "preview",
      "OpenAI 首次公开 Sora 研究模型，可依据文本、图像或已有视频生成视频。", ["视频生成", "扩散 Transformer"], [{"title": "Sora 技术报告", "titleEn": "Sora technical report", "url": "https://openai.com/index/video-generation-models-as-world-simulators/"}, {"title": "Sora 停服说明", "titleEn": "Sora discontinuation", "url": "https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation"}], true,
      "研究团队用扩散 Transformer 处理时空补丁，展示了最长约一分钟的生成视频。2024 年 12 月 9 日，OpenAI 向 ChatGPT Plus 和 Pro 订阅用户开放 Sora Turbo。Sora 网页与 App 于 2026 年 4 月 26 日停止服务。",
      "日期为研究模型及技术报告公开时间，不代表公众产品上线。"),
    event("veo", "2024-05-14", "Veo", "google", "preview",
      "Google DeepMind 发布首代 Veo，展示 1080p 视频生成，并向部分创作者开放 VideoFX 预览。", ["视频生成", "VideoFX"], [{"title": "Veo 首次发布", "titleEn": "Introducing Veo", "url": "https://blog.google/innovation-and-ai/products/google-generative-ai-veo-imagen-3/"}, {"title": "Veo 的 Vertex AI 预览", "titleEn": "Veo on Vertex AI", "url": "https://cloud.google.com/blog/products/ai-machine-learning/introducing-veo-and-imagen-3-on-vertex-ai"}], false,
      "首发重点是文本提示的镜头与场景控制，展示超过一分钟的视频能力。同代模型在 2024 年 12 月的 Vertex AI 预览中明确支持文本与图像输入。",
      "日期为 Google I/O 公告及创作者私有预览开始时间，不是 Vertex AI 上线日期。"),
    event("kling-1", "2024-06-06", "Kling（可灵）", "kuaishou", "preview",
      "快手首次开放可灵视频生成模型测试，以 DiT 架构建模时空运动。", ["视频生成", "DiT"], [{"title": "快手：可灵视频生成模型", "titleEn": "Kuaishou: Introducing Kling", "url": "https://ir.kuaishou.com/news-releases/news-release-details/kuaishou-unveils-proprietary-video-generation-model-kling"}, {"title": "快手：可灵全球公测及首发日期回顾", "titleEn": "Kuaishou: Global Kling beta and original testing date", "url": "https://ir.kuaishou.com/news-releases/news-release-details/kuaishou-launches-full-beta-testing-kling-ai-global-users-0"}], false,
      "初代可灵结合自研 3D VAE 与时空注意力，将文字描述转为视频，随后扩展图生视频与视频续写。",
      "采用官方回顾确认的 6 月 6 日测试申请开放日期；首篇英文公告发布于 6 月 10 日，全球公测于 7 月 25 日开放。"),
    event("runway-gen-3-alpha", "2024-06-17", "Runway Gen-3 Alpha", "runway", "announcement",
      "Runway Gen-3 Alpha 采用新一代训练基础设施，强化视频运动、细节与时间控制。", ["视频生成", "时间控制"], [{"title": "Runway：Gen-3 Alpha", "titleEn": "Runway: Introducing Gen-3 Alpha", "url": "https://runway.com/research/introducing-gen-3-alpha"}], false,
      "联合图像与视频训练，利用时间密集标注描述片段内的动作变化，改善复杂场景与人物表现。",
      "采用官方模型公告日期；公开可用范围随后扩展。"),
    event("hailuo-01", "2024-08-31", "Hailuo-01（Video-01）", "minimax", "release",
      "MiniMax 首次发布视频生成模型 Video-01，构成海螺视频模型的第一代。", ["视频生成", "文生视频"], [{"title": "MiniMax：Video-01 正式发布", "titleEn": "MiniMax: Official Video-01 release", "url": "https://www.minimax.io/news/Video-01"}, {"title": "MiniMax：Hailuo 02 与首代回顾", "titleEn": "MiniMax: Hailuo 02 and the first-generation history", "url": "https://www.minimax.io/news/minimax-hailuo-02"}], false,
      "以文字描述生成短视频，首代系列随后支持图像参考；官方说明给出 720p、25fps 和最长 6 秒。",
      "采用 MiniMax 原始 Video-01 公告的 8 月 31 日；后续 Hailuo-01 命名与图生视频能力并入本代节点。"),
    event("hunyuan-video", "2024-12-03", "HunyuanVideo", "tencent", "weights",
      "腾讯开放视频生成模型及推理代码，提供文本条件的视频生成。", ["视频生成"], [{"title": "HunyuanVideo 官方仓库", "titleEn": "HunyuanVideo official repository", "url": "https://github.com/Tencent-Hunyuan/HunyuanVideo"}, {"title": "HunyuanVideo 模型许可", "titleEn": "HunyuanVideo model license", "url": "https://github.com/Tencent-Hunyuan/HunyuanVideo/blob/main/LICENSE.txt"}], false,
      "首批公开模型为文生视频配置，官方仓库提供 540p 与 720p 推理设置。图生视频分支于 2025 年 3 月另行发布，不能计入 2024 年 12 月首发输入能力。",
      "采用官方仓库记录与许可证一致的权重、推理代码公开日期。"),
    event("sora-turbo", "2024-12-09", "Sora Turbo", "openai", "release",
      "Sora Turbo 作为更快的新版本上线 Sora.com，开始向 ChatGPT Plus 与 Pro 用户提供视频生成。", ["视频生成", "分镜"], [{"title": "Sora Turbo 发布", "titleEn": "Sora is here", "url": "https://openai.com/index/sora-is-here/"}, {"title": "Sora 停服说明", "titleEn": "Sora discontinuation", "url": "https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation"}], false,
      "支持文本、图像与视频输入，以及分镜、重混和延展等创作操作；产品最高支持 1080p、20 秒视频，具体额度随订阅方案而异。Sora 网页与 App 已于 2026 年 4 月 26 日停止服务。",
      "2 月 15 日为研究模型首次展示，12 月 9 日为 Sora Turbo 向订阅用户开放。"),
    event("veo-2", "2024-12-16", "Veo 2", "google", "preview",
      "Veo 2 更新运动、物理与镜头控制能力，通过 VideoFX 扩大受邀试用。", ["视频生成", "镜头控制"], [{"title": "Veo 2 发布", "titleEn": "Introducing Veo 2", "url": "https://blog.google/innovation-and-ai/models-and-research/google-labs/video-image-generation-update-december-2024/"}, {"title": "Veo 2 在 Gemini 与 Whisk 中上线", "titleEn": "Veo 2 in Gemini and Whisk", "url": "https://blog.google/products-and-platforms/products/gemini/video-generation/"}], false,
      "随后进入 Gemini 与 Whisk 的视频生成功能：Gemini 根据文本生成 8 秒 720p 视频，Whisk 可将图像转为 8 秒视频。首发演示能力与后续产品限制分别记录。",
      "日期为 Veo 2 公告与 VideoFX 试用扩展；Gemini、Whisk 接入发生在 2025 年 4 月。"),
    event("wan-2-1", "2025-02-25", "Wan 2.1", "qwen", "weights",
      "开放视频生成权重与推理代码，提供 1.3B 和 14B 型号及文生、图生视频能力。", ["视频生成"], [{"title": "Wan 2.1 官方仓库", "titleEn": "Wan 2.1 official repository", "url": "https://github.com/Wan-Video/Wan2.1"}], true,
      "首批开放型号覆盖 T2V-1.3B、T2V-14B 与 I2V-14B。14B 支持 480p 和 720p 配置，1.3B 推荐使用 480p；首尾帧与 VACE 编辑模型为后续发布。",
      "采用官方仓库记录的推理代码与权重公开日期；技术报告在 3 月另行发布。"),
    event("runway-gen-4", "2025-03-31", "Runway Gen-4", "runway", "release",
      "Runway Gen-4 以参考图像维持角色、物体与场景的一致性，支持跨镜头创作。", ["视频生成", "主体一致性"], [{"title": "Runway：Gen-4", "titleEn": "Runway: Introducing Gen-4", "url": "https://runway.com/research/introducing-runway-gen-4"}, {"title": "Runway：官方研究发布索引", "titleEn": "Runway: Official research index", "url": "https://runway.com/news/research"}, {"title": "Runway：Gen-4 视频使用说明", "titleEn": "Runway: Creating with Gen-4 Video", "url": "https://help.runwayml.com/hc/en-us/articles/37327109429011-Creating-with-Gen-4-Video"}], false,
      "视频模型结合输入图像与文字描述生成片段，强调视角变化和场景切换中的视觉连续性。",
      "采用 Runway 官方研究索引记录的 3 月 31 日发布日期。"),
    event("kling-2", "2025-04-15", "Kling 2.0", "kuaishou", "release",
      "可灵第二代引入多模态视觉语言，将参考图像、视频片段与文字用于生成和编辑。", ["视频生成", "视频编辑"], [{"title": "快手：可灵进入 2.0 时代", "titleEn": "Kuaishou: Kling AI advances to 2.0", "url": "https://ir.kuaishou.com/news-releases/news-release-details/kling-ai-advances-20-era-empowering-everyone-tell-great-stories"}], false,
      "2.0 Master 强化运动表现和指令遵循，并提供基于文字与图像的片段内容增删、替换。",
      "采用快手公布的 2.0 全球发布会日期。"),
    event("veo-3", "2025-05-20", "Veo 3", "google", "release",
      "Veo 3 在生成视频的同时原生生成对白、音效与环境声，进入 Gemini、Flow 与 Vertex AI。", ["视频生成", "原生音频"], [{"title": "Veo 3 发布", "titleEn": "Introducing Veo 3", "url": "https://blog.google/innovation-and-ai/products/generative-media-models-io-2025/"}, {"title": "Veo 3 模型规格", "titleEn": "Veo 3 model specifications", "url": "https://docs.cloud.google.com/vertex-ai/generative-ai/docs/models/veo/3-0-generate"}, {"title": "Veo API 型号与状态", "titleEn": "Veo API models and status", "url": "https://ai.google.dev/gemini-api/docs/veo?hl=en"}], true,
      "支持文本与图像提示，将音画共同生成作为本代主要变化。首发面向美国 Google AI Ultra 用户及企业渠道；后续 API 型号与消费产品开放范围另有更新，Veo 3.0 API 文档现已标记弃用。",
      "日期为 Google I/O 模型发布及首批开放，不表示所有地区或 API 型号同时正式可用。"),
    event("seedance-1-0", "2025-06-11", "Seedance 1.0", "bytedance", "release",
      "支持文生视频与图生视频，能够在一次生成中组织多个镜头并输出 1080p 视频。", ["视频生成"], [{"title": "Seedance 1.0 官方发布说明", "titleEn": "Seedance 1.0 official release report", "url": "https://seed.bytedance.com/en/blog/tech-report-of-seedance-1-0-is-now-publicly-available"}, {"title": "Seedance 1.0 技术报告", "titleEn": "Seedance 1.0 technical report", "url": "https://arxiv.org/abs/2506.09113"}], false,
      "首代 Seedance 视频生成模型支持文本与图像条件输入。发布说明展示了 10 秒片段内的多镜头切换；本节点不包含后来加入的原生音频能力。",
      "采用官方发布说明日期；技术论文于 2025 年 6 月 10 日提交至 arXiv。"),
    event("hailuo-02", "2025-06-18", "Hailuo 02", "minimax", "release",
      "海螺 02 引入噪声感知计算分配，提升物理运动、指令遵循与视频清晰度。", ["视频生成", "NCR"], [{"title": "MiniMax：Hailuo 02", "titleEn": "MiniMax: Introducing Hailuo 02", "url": "https://www.minimax.io/news/minimax-hailuo-02"}], false,
      "支持文生视频与图生视频，并将原生 1080p 输出纳入服务；不同分辨率对应不同片段时长。",
      "采用 MiniMax 官方 Hailuo 02 发布日期。"),
    event("wan-2-2", "2025-07-28", "Wan 2.2", "qwen", "weights",
      "将专家混合架构用于视频生成，并开放可在消费级显卡运行的 5B 文图生视频模型。", ["视频生成"], [{"title": "Wan 2.2 官方仓库", "titleEn": "Wan 2.2 official repository", "url": "https://github.com/Wan-Video/Wan2.2"}], false,
      "首批模型包括 T2V-A14B、I2V-A14B 和 TI2V-5B。5B 型号统一文生与图生视频，支持 720p、24 fps；语音驱动 S2V 和角色动画 Animate 在此后另行开放。",
      "采用官方仓库记录的代码与权重公开日期。"),
    event("wan-2-5-preview", "2025-09-24", "Wan 2.5 Preview", "qwen", "preview",
      "在万相视频模型中引入原生音画同步，并将生成片段延长至 10 秒。", ["视频生成", "音视频生成"], [{"title": "云栖大会 Wan 2.5 Preview 公告", "titleEn": "Wan 2.5 Preview announcement at Apsara Conference", "url": "https://www.alibabacloud.com/en/press-room/alibabacloudunveilsstrategicroadmaps"}], false,
      "云栖大会展示了新版文生视频与图生视频模型，通过联合训练生成同步声音与画面。本节点仅收录视频型号，不把同日发布的图像生成和编辑型号算入。",
      "采用云栖大会官方预览公告日期，不等同于后续各区域 API 商用日期。"),
    event("sora-2", "2025-09-30", "Sora 2", "openai", "release",
      "Sora 2 增加同步对白与音效生成，并改进动作、物理一致性及镜头控制。", ["视频生成", "原生音频"], [{"title": "Sora 2 发布", "titleEn": "Introducing Sora 2", "url": "https://openai.com/index/sora-2/"}, {"title": "Sora 停服说明", "titleEn": "Sora discontinuation", "url": "https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation"}, {"title": "Sora 2 API 下线记录", "titleEn": "Sora 2 API retirement", "url": "https://developers.openai.com/api/docs/deprecations"}], false,
      "首批通过邀请制 Sora App 与网页向美国、加拿大用户开放，同日介绍更高质量的 Sora 2 Pro。Sora 网页与 App 于 2026 年 4 月 26 日停服，Sora 2 / Pro 与 Videos API 于 9 月 24 日下线。",
      "日期为模型及邀请制产品发布；当日 API 仍处于后续开放计划中。"),
    event("veo-3-1", "2025-10-15", "Veo 3.1", "google", "preview",
      "Veo 3.1 更新音画生成与提示遵循，并加强参考图、首尾帧和视频延展控制。", ["视频生成", "原生音频", "参考图"], [{"title": "Veo 3.1 发布", "titleEn": "Introducing Veo 3.1", "url": "https://blog.google/innovation-and-ai/products/veo-updates-flow/"}, {"title": "Veo 3.1 API 规格", "titleEn": "Veo 3.1 API specifications", "url": "https://ai.google.dev/gemini-api/docs/veo?hl=en"}, {"title": "2026 年 1 月功能更新", "titleEn": "January 2026 update", "url": "https://blog.google/innovation-and-ai/technology/ai/veo-3-1-ingredients-to-video/"}], false,
      "模型通过 Flow、Gemini 及开发者渠道开放，不同编辑功能按渠道分步上线。2026 年 1 月后续更新加入竖屏参考图生成与 1080p、4K 增强输出；Fast、Lite 属于同代速度与成本档。",
      "日期为 Veo 3.1 首次公告和预览开放；2026 年新增能力不作为本日期的首发规格。"),
    event("hunyuan-video-1-5", "2025-11-20", "HunyuanVideo 1.5", "tencent", "weights",
      "以 8.3B 参数提供文生与图生视频，降低本地运行门槛。", ["视频生成"], [{"title": "HunyuanVideo 1.5 官方仓库", "titleEn": "HunyuanVideo 1.5 official repository", "url": "https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5"}, {"title": "HunyuanVideo 1.5 官方模型卡", "titleEn": "HunyuanVideo 1.5 official model card", "url": "https://huggingface.co/tencent/HunyuanVideo-1.5"}, {"title": "HunyuanVideo 1.5 模型许可", "titleEn": "HunyuanVideo 1.5 model license", "url": "https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5/blob/main/LICENSE"}], false,
      "统一文生与图生视频，提供原生 480p、720p 模型，并配套超分辨率网络提升至 1080p。1080p 属于超分输出，不写作基础生成分辨率；训练代码在 12 月另行公开。",
      "采用本模型仓库和模型卡标注的 11 月 20 日代码与权重开放日期；许可证及上游仓库公告写作 11 月 21 日。"),
    event("kling-o1", "2025-12-01", "Kling O1", "kuaishou", "release",
      "可灵 O1 将视频生成与编辑纳入统一多模态模型，支持参考素材与自然语言控制。", ["视频生成", "统一多模态"], [{"title": "快手：Kling O1 统一多模态视频模型", "titleEn": "Kuaishou: Kling O1 unified multimodal video model", "url": "https://ir.kuaishou.com/news-releases/news-release-details/kling-o1-launches-worlds-first-unified-multimodal-video-model-0/"}], false,
      "统一处理文字、图像、视频及主体参考，覆盖生成、局部编辑、风格转换和镜头延展。",
      "公告发布于 12 月 2 日，正文明确模型于 12 月 1 日推出。"),
    event("runway-gen-4-5", "2025-12-01", "Runway Gen-4.5", "runway", "release",
      "Runway Gen-4.5 改进复杂运动、物理一致性与提示遵循。", ["视频生成", "运动建模"], [{"title": "Runway：Gen-4.5", "titleEn": "Runway: Introducing Gen-4.5", "url": "https://runway.com/research/introducing-runway-gen-4.5"}, {"title": "Runway：Gen-4.5 视频使用说明", "titleEn": "Runway: Creating with Gen-4.5", "url": "https://help.runwayml.com/hc/en-us/articles/46974685288467-Creating-with-Gen-4-5"}], false,
      "首发文生视频，后续支持图生视频；通过预训练与后训练改进，强化物理运动和跨帧稳定性。",
      "采用模型公告正文的 12 月 1 日；研究索引将其列为 11 月 1 日，与正文及 11 月 30 日评测日期冲突。"),
    event("seedance-1-5-pro", "2025-12-16", "Seedance 1.5 Pro", "bytedance", "release",
      "引入原生音视频联合生成，支持对白、音乐、音效与画面同步。", ["视频生成", "音视频生成"], [{"title": "Seedance 1.5 Pro 官方发布", "titleEn": "Seedance 1.5 Pro official release", "url": "https://seed.bytedance.com/en/blog/sound-and-vision-all-in-one-take-the-official-release-of-seedance-1-5-pro"}], false,
      "模型通过统一音视频架构处理文生视频与图像驱动生成，并支持多语言和方言口型同步。这是 Seedance 从无声视频转向原生音视频的主要版本。",
      "官方于当日宣布发布并开放体验；技术报告于前一日提交。"),
    event("wan-2-6", "2025-12-16", "Wan 2.6", "qwen", "release",
      "加入参考视频生成，以人物外观与声音为条件组织多镜头内容。", ["视频生成", "音视频生成"], [{"title": "Wan 2.6 官方发布", "titleEn": "Wan 2.6 official release", "url": "https://www.alibabacloud.com/en/press-room/alibaba-unveils-wan2-6-series-enabling-everyone"}], false,
      "系列包含文生视频、图生视频与参考视频生成型号，支持多镜头叙事及最长 15 秒音视频输出。参考视频可同时提供人物外观和声音；本节点不含同系列图像模型。",
      "当日官方宣布发布，并提供 Model Studio 与 wan.video 访问。"),
    event("kling-3", "2026-02-05", "Kling 3.0 / 3.0 Omni", "kuaishou", "preview",
      "可灵 3.0 将原生音画生成、多镜头叙事和主体一致性纳入同一代视频模型。", ["视频生成", "原生音频"], [{"title": "快手：可灵 3.0 模型发布", "titleEn": "Kuaishou: Kling AI 3.0 launch", "url": "https://ir.kuaishou.com/news-releases/news-release-details/kling-ai-launches-30-model-ushering-era-where-everyone-can-be"}], false,
      "视频可延长至 15 秒；Omni 支持参考视频中的角色与声音特征，以及逐镜头分镜控制。",
      "采用官方发布日；当时先向 Ultra 订阅用户开放提前体验。"),
    event("seedance-2-0", "2026-02-12", "Seedance 2.0", "bytedance", "announcement",
      "支持文字、图片、视频和音频参考，将多模态输入用于视频生成与编辑。", ["视频生成", "音视频生成"], [{"title": "Seedance 2.0 官方发布说明", "titleEn": "Seedance 2.0 official launch announcement", "url": "https://seed.bytedance.com/en/blog/seedance-2-0-official-launch"}], false,
      "Seedance 2.0 使用统一音视频联合生成架构，支持 15 秒多镜头音视频输出。发布说明列明最多 9 张图像、3 段视频和 3 段音频参考；这些限制不沿用至 2.5。",
      "采用 2 月 12 日官方发布说明日期；此前已有中国区测试，此日期不表示全球 API 全面开放。"),
    event("wan-2-7-video", "2026-04-03", "Wan 2.7 Video", "qwen", "release",
      "整合视频生成、参考和自然语言编辑，支持多模态素材与多镜头一致性。", ["视频生成", "音视频生成"], [{"title": "阿里云官方模型更新记录", "titleEn": "Alibaba Cloud official model changelog", "url": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models"}, {"title": "Wan 2.7 Video 官方说明", "titleEn": "Wan 2.7 Video official announcement", "url": "https://www.alibabacloud.com/blog/alibaba-unveils-wan2-7-video-to-elevate-creators-from-executors-to-directors_603009"}], false,
      "官方视频系列包括 T2V、I2V、R2V 和 VideoEdit 四个型号，覆盖生成、续写、参考与编辑。发布说明列明 2–15 秒、720p 和 1080p 输出；这是视频系列，区别于 4 月 1 日发布的 Wan 2.7 Image。",
      "采用官方模型更新记录中的 4 月 3 日上线日期；英文发布文章发表于 4 月 7 日。"),
    event("gemini-omni-flash", "2026-05-19", "Gemini Omni Flash", "google", "release",
      "Gemini Omni 首个型号结合多模态输入与视频生成，支持通过连续对话修改视频。", ["视频生成", "对话编辑", "原生音频"], [{"title": "Gemini Omni 首次发布", "titleEn": "Introducing Gemini Omni", "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni/"}, {"title": "Gemini Omni 型号说明", "titleEn": "Gemini Omni model card", "url": "https://deepmind.google/models/model-cards/gemini-omni-flash/"}], false,
      "首批进入 Gemini、Google Flow 与 YouTube 创作工具，可结合文本、图像、视频和受限的声音参考生成带音频的视频。首发的音频参考限定为声音身份；独立图像、音频输出仍属后续计划。",
      "日期为 Google I/O 公告与消费者产品开始推送；开发者 API 在公告中列为后续开放。"),
    event("minimax-h3", "2026-07-31", "MiniMax H3", "minimax", "release",
      "MiniMax H3 统一多模态参考与原生音画生成，并随后开放模型权重。", ["视频生成", "原生音频", "开放权重"], [{"title": "MiniMax：H3 发布", "titleEn": "MiniMax: Introducing H3", "url": "https://www.minimax.io/blog/minimax-h3"}, {"title": "MiniMax：H3 开放权重", "titleEn": "MiniMax: H3 open-weight release", "url": "https://www.minimax.io/news/minimax-h3-open-source"}, {"title": "MiniMax H3 官方模型卡", "titleEn": "MiniMax H3 official model card", "url": "https://huggingface.co/MiniMaxAI/MiniMax-H3"}, {"title": "MiniMax H3 社区许可证", "titleEn": "MiniMax H3 Community License", "url": "https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/LICENSE"}], false,
      "33B 参数单流 Transformer 接受文字、图像、视频和音频参考。开放的基础模型生成 768p 音画片段，托管完整工作流可输出 2K。10 月 29 日，Pika 发布基于 H3 后训练的 Pika H3 Flex，以六步采样生成同步音画。",
      "模型于 7 月 31 日发布，8 月 3 日官方宣布开放权重；许可证标注的 8 月 2 日不作为首次发布日期。"),
    event("seedance-2-5", "2026-07-31", "Seedance 2.5", "bytedance", "release",
      "单次生成延长至 30 秒，并加强多素材参考、视频续写与定点编辑。", ["视频生成", "音视频生成"], [{"title": "Seedance 2.5 官方发布", "titleEn": "Seedance 2.5 official release", "url": "https://seed.bytedance.com/en/blog/one-take-creation-flexible-referencing-introducing-seedance-2-5"}, {"title": "BytePlus · Seedance 2.5 4K 企业试用", "titleEn": "BytePlus · Seedance 2.5 4K enterprise trials", "url": "https://www.byteplus.com/en/blog/seedance%202.5"}, {"title": "火山方舟 · Seedance 2.5 型号与规格", "titleEn": "Volcengine Ark · Seedance 2.5 models and specifications", "url": "https://console.volcengine.com/ark/region%3Acn-beijing/docs/seedance-2-5"}, {"title": "IT之家 · 4K 开放日期交叉核验", "titleEn": "IT Home · 4K rollout date", "url": "https://www.ithome.com/1/027/736.htm"}], false,
      "支持最多 30 张图像、10 段视频和 10 段音频作为参考，并可按时间戳编辑音视频。10 月 27 日，BytePlus 介绍了面向企业的 4K 试用。火山方舟于 11 月 16 日开放标准版的 4K 输出，沿用原 API 型号。标准版最高输出 4K，Flash 支持 480p 和 720p。",
      "当日开始在即梦、豆包 Pro 等产品上线；发布时 BytePlus ModelArk API 仍注明即将开放。"),
    event("wan-3-0-video", "2026-08-06", "Wan 3.0", "qwen", "preview",
      "统一视频生成与编辑，单次生成最长 30 秒，并可引用文档和网页内容。", ["视频生成", "音视频生成"], [{"title": "阿里云官方模型更新记录", "titleEn": "Alibaba Cloud official model changelog", "url": "https://www.alibabacloud.com/help/en/model-studio/newly-released-models"}, {"title": "Wan 3.0 测试公告", "titleEn": "Wan 3.0 beta announcement", "url": "https://www.alibabacloud.com/blog/alibaba-unveils-wan3-0-with-twice-as-long-video-outputs-from-a-richer-variety-of-inputs_603439"}, {"title": "Wan 3.0 正式上线公告", "titleEn": "Wan 3.0 general launch announcement", "url": "https://www.alibabacloud.com/en/news/product/video-generation-model-wan30-officially-launched-nsb"}, {"title": "Wan 3.0 官方规格", "titleEn": "Wan 3.0 official model information", "url": "https://www.alibabacloud.com/help/en/model-studio/wan3-0-video"}], false,
      "模型支持文字、图像、音频、视频以及文档和网页参考，覆盖文生、图生、首尾帧及参考视频生成。标准版支持 480p、720p、1080p；Prime 为同代速度优化版本，未另设节点。",
      "8 月 6 日进入测试，8 月 7 日官方文章说明需申请体验；8 月 24 日正式上线。时间线保留首次测试日期。"),
    event("gemini-omni-1-1-flash", "2026-08-27", "Gemini Omni 1.1 Flash", "google", "release",
      "Omni 1.1 Flash 加入场景延展、首尾帧控制与 360p 草稿生成，并支持最高 4K 升采样输出。", ["视频生成", "对话编辑", "原生音频"], [{"title": "Gemini Omni 1.1 Flash 发布", "titleEn": "Introducing Gemini Omni 1.1 Flash", "url": "https://blog.google/innovation-and-ai/technology/developers-tools/build-with-gemini-omni-1-1-flash/"}, {"title": "Gemini Omni API 规格", "titleEn": "Gemini Omni API specifications", "url": "https://ai.google.dev/gemini-api/docs/omni"}, {"title": "Gemini Omni 型号说明", "titleEn": "Gemini Omni model card", "url": "https://deepmind.google/models/model-cards/gemini-omni-flash/"}], false,
      "可按 10 秒增量延展到累计 40 秒，延展时参考最多 10 秒前文；这不等于单次生成 40 秒。同期面向 Gemini API、企业 API 与 Flow 开放，官方列出 Adobe Firefly、Figma Weave 和 Runway 的集成应用。",
      "日期为 1.1 型号及新增控制能力发布；不是首代 Omni 的 API 重复收录。"),
    // End video-generation releases.
    {
      "id": "reflection-beam-1",
      "date": "2026-10-05",
      "name": "Beam 1.0",
      "company": "reflection",
      "kind": "announcement",
      "summary": "Reflection 首款模型面向编程、推理与长程智能体任务，随后以 Apache 2.0 开放权重。",
      "details": "采用 501B 总参数、23B 激活参数的稀疏 MoE，支持百万 token 上下文与文本输入输出。权重提供 BF16、FP8、NVFP4 格式，并支持主流推理框架与编程工具。",
      "dateNote": "10 月 5 日首次公告并接受提前体验申请；10 月 16 日正式开放权重与公开服务。不同精度和推测解码辅助模型合并记录。",
      "tags": [
        "开放权重",
        "编程",
        "智能体"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Reflection · 首次公告",
          "titleEn": "Reflection: Initial announcement",
          "url": "https://reflection.ai/blog/introducing-beam"
        },
        {
          "title": "Reflection · 权重开放",
          "titleEn": "Reflection: Weight release",
          "url": "https://reflection.ai/blog/beam-is-available"
        },
        {
          "title": "Reflection · 官方模型卡",
          "titleEn": "Reflection: Official model card",
          "url": "https://huggingface.co/reflection/Beam-1.0-501B-A23B"
        }
      ]
    },
    {
      "id": "muse-spark-open",
      "date": "2026-10-15",
      "name": "Muse Spark Open",
      "company": "meta",
      "kind": "weights",
      "summary": "Meta 开放 Muse Spark 的独立权重版本，支持多模态理解、编程与长程工具任务。",
      "details": "模型总参数 816B、激活参数 42B，支持百万 token 上下文，接收文本、图像、音频和视频并输出文本。开放版本额外进行了安全后训练，适用 Muse Model License；支持本地部署和第三方推理服务。",
      "dateNote": "采用官方公告与模型卡共同标注的 10 月 15 日；这是独立开放型号，不将其他 Muse 模型一并标为开放权重。",
      "tags": [
        "开放权重",
        "多模态",
        "智能体"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "Meta · 模型发布",
          "titleEn": "Meta: Model release",
          "url": "https://research.meta.ai/blog/muse-spark-open"
        },
        {
          "title": "Meta · 官方模型卡",
          "titleEn": "Meta: Official model card",
          "url": "https://huggingface.co/meta-models/Muse-Spark-Open-816B-A42B"
        }
      ]
    },
    {
      "id": "nemotron-3-5-vl-bolt",
      "date": "2026-10-15",
      "name": "Nemotron 3.5 Super VL / Bolt",
      "company": "nvidia",
      "kind": "weights",
      "summary": "NVIDIA 同日开放服务器与本地部署两类多模态智能体模型，提供权重、训练资料与推理支持。",
      "details": "Super VL 120B-A12B 采用 MoE 与 Mamba-Transformer 混合架构，接受文本、图像和视频输入；Bolt 74B-A9B 24GB 面向低显存部署。10 月 23 日追加基于 Gemma 4 E4B 后训练的 Bolt E4B，提供 BF16 与 4GB 量化版本，用于本地对话和工具调用；E4B 仅接受与输出文本。",
      "dateNote": "采用 Super VL 与 Bolt 74B-A9B 同日公开的 10 月 15 日；10 月 23 日追加开放的 Bolt E4B 合并记录为家族后续更新。",
      "tags": [
        "开放权重",
        "多模态",
        "高效推理"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "NVIDIA · 模型发布",
          "titleEn": "NVIDIA: Model release",
          "url": "https://blogs.nvidia.com/blog/nemotron-3-5-super-vl/"
        },
        {
          "title": "NVIDIA · Super VL 模型卡",
          "titleEn": "NVIDIA: Super VL model card",
          "url": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-NVFP4"
        },
        {
          "title": "NVIDIA · Bolt 模型卡",
          "titleEn": "NVIDIA: Bolt model card",
          "url": "https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Bolt-74B-A9B-24GB"
        },
        {
          "title": "NVIDIA · E4B 公开发布",
          "titleEn": "NVIDIA · E4B release",
          "url": "https://research.nvidia.com/labs/nemotron/NVIDIA-Nemotron-3.5-Bolt-E4B-4GB/"
        }
      ]
    },
    {
      "id": "kling-4",
      "date": "2026-09-30",
      "name": "Kling 4.0",
      "company": "kuaishou",
      "kind": "preview",
      "summary": "可灵 4.0 将单次视频生成延长至 30 秒，加强多素材参考、关键帧控制与音画一致性。",
      "details": "支持最多 15 项参考素材和 10 张关键帧，覆盖图像、视频与主体声音参考。10 月 15 日全面上线；现已通过 Runway 等合作平台提供 API，已核实的 Runway 接口支持 720p 与 1080p、最长 30 秒并生成声音。两分钟续写、4K 和 HDR 的公布规格不视为已全面开放。 Arena 在 11 月 30 日的日志中将 kling-4.0-20261103 列入文生视频榜。",
      "dateNote": "采用 9 月 30 日主模型的官方预览公告。Flash 于 9 月 28 日先向 Ultra 年付用户开放；10 月 15 日全面上线日期由快手公告确认，不以文章发布日期替代。",
      "tags": [
        "视频生成",
        "原生音频",
        "视频编辑"
      ],
      "milestone": false,
      "sources": [
        {
          "title": "可灵 · 4.0 预览公告",
          "titleEn": "Kling: 4.0 preview announcement",
          "url": "https://kling.ai/blog/kling40-kling-visual-realism-creative-control-introducing-storytelling"
        },
        {
          "title": "快手 · 4.0 全面上线",
          "titleEn": "Kuaishou: Kling 4.0 general launch",
          "url": "https://ir.kuaishou.com/news-releases/news-release-details/kling-ai-officially-launches-next-generation-kling-40-raising"
        },
        {
          "title": "Runway · Kling 4.0 API",
          "titleEn": "Runway · Kling 4.0 API",
          "url": "https://dev.runway.com/learn/kling-4-0-api"
        },
        {
          "title": "Arena · 文生视频榜更新",
          "titleEn": "Arena · Text-to-video leaderboard update",
          "url": "https://arena.ai/company/leaderboard-changelog"
        }
      ],
      "searchAliases": [
        "kling-4.0-20261103"
      ]
    },
  ].sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
  const coverage = {
    checkedAt: '2026-12-24',
    scope: '语言与多模态模型，涵盖决策、语音识别、音频、图像、视频与 3D 生成、世界模拟和机器人动作，兼收具有历史影响的架构研究与产品发布。',
    method: '参考公开榜单、公告、论文与权威报道，记录证据和核对日期；推理档位与同日家族型号合并收录。',
    criteria: ['具有前沿表现、明确技术代表性或重要历史影响。', '收录首发、主要代际与实质能力更新；推理档位和平台副本合并记录，版本号大小不决定收录。', '必须有可核验的公开日期与可信来源；厂商知名度或出现在榜单上不自动构成收录理由。'],
    references: [
      source('Artificial Analysis · Intelligence', 'https://artificialanalysis.ai/leaderboards/models'),
      source('Arena · Text leaderboard', 'https://arena.ai/leaderboard/chat/text'),
      source('Artificial Analysis · Image', 'https://artificialanalysis.ai/image/leaderboard/text-to-image'),
      source('Arena · Text-to-Image', 'https://arena.ai/leaderboard/image/text-to-image'),
      source('Artificial Analysis · Video', 'https://artificialanalysis.ai/video/leaderboard/text-to-video'),
      source('Arena · Text-to-Video', 'https://arena.ai/leaderboard/video/text-to-video'),
      source('LiveBench', 'https://livebench.ai/'),
      source('HELM Capabilities', 'https://crfm.stanford.edu/helm/capabilities/latest/'),
      source('OpenCompass', 'https://rank.opencompass.org.cn/'),
      source('Terminal-Bench', 'https://www.tbench.ai/'),
    ],
  };
  return Object.freeze({ asOf: '2026-12-24', updatedAt: '2026-12-24', companies, regions, organizationRegions, companyRanking, kinds, themes, releases, coverage });
})();
