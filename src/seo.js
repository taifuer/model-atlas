/* Shared page metadata for browser navigation and static language editions. */
(() => {
  'use strict';
  const seo = {
    models: {
      zh: {
        title: '大模型时间线 · Model Atlas',
        description: '查阅语言与多模态模型的代表性发布，涵盖语音识别、音频、图像、视频与 3D 生成、世界模型和机器人动作。按机构、年份或任务浏览发布日期、模型规格及原始资料。',
        keywords: ['大模型时间线', '语言模型', '多模态模型', '图像生成模型', '视频生成模型', '世界模型', '上下文长度', 'API 价格'],
      },
      en: {
        title: 'Large Model Timeline · Model Atlas',
        description: 'Explore language and multimodal models, speech recognition, audio, image, video and 3D generation, world models and robot actions. Browse by task, organization or year to find release dates, specifications and sources.',
        keywords: ['large model timeline', 'language models', 'multimodal models', 'image generation models', 'video generation models', 'world models', 'context window', 'API pricing'],
      },
    },
    agents: {
      zh: {
        title: '智能体工具时间线 · Model Atlas',
        description: '回顾编程智能体、通用助手与智能体开发工具的代表性发布，涵盖 IDE、命令行、云端任务与执行框架。按机构、年份和类型筛选，查阅事件日期、开放状态和公开来源。',
        keywords: ['智能体时间线', '编程智能体', 'Claude Code', 'Codex', 'Cursor', '智能体框架'],
      },
      en: {
        title: 'AI Agent Tools Timeline · Model Atlas',
        description: 'Follow key releases of coding agents, general assistants and agent frameworks across IDEs, terminals and cloud services, with event dates and public sources.',
        keywords: ['AI agent timeline', 'coding agents', 'Claude Code', 'Codex', 'Cursor', 'agent frameworks'],
      },
    },
    hardware: {
      zh: {
        title: 'AI 算力硬件时间线 · Model Atlas',
        description: '浏览数据中心 GPU、专用加速器、算力系统及本地与边缘设备的代表性节点。区分产品公布、公开展示、正式供应与商用记录，并查阅已核实的硬件规格、配置和来源。',
        keywords: ['AI 硬件时间线', 'GPU', 'TPU', '昇腾', 'AI 加速器', '算力系统'],
      },
      en: {
        title: 'AI Hardware Timeline · Model Atlas',
        description: 'Browse GPUs, AI accelerators, compute systems and edge devices. Distinguish announcements from availability and deployment, with documented hardware specifications.',
        keywords: ['AI hardware timeline', 'GPU releases', 'TPU', 'Ascend', 'AI accelerators', 'compute systems'],
      },
    },
    technology: {
      zh: {
        title: 'AI 技术发展时间线 · Model Atlas',
        description: '梳理 AI 基础方法、训练框架、推理部署与智能体基础设施的代表性进展，涵盖 Transformer、CUDA、PyTorch 等论文与项目。按时间查阅技术摘要、日期说明和原始资料。',
        keywords: ['AI 技术时间线', 'Transformer', '深度学习', '训练框架', '推理部署', '智能体基础设施'],
      },
      en: {
        title: 'AI Technology Timeline · Model Atlas',
        description: 'Trace notable AI methods, training frameworks, inference systems and agent infrastructure through papers and project releases, with dates and original sources.',
        keywords: ['AI technology timeline', 'Transformer', 'deep learning', 'training frameworks', 'inference deployment', 'agent infrastructure'],
      },
    },
    explore: {
      zh: {
        title: '探索 AI 发布与技术进展 · Model Atlas',
        description: '从最新进展开始，按年月浏览大模型、智能体、算力硬件与关键技术。同日事件集中展示，通过横向年月导航和搜索定位记录，查阅事件摘要、详情与公开来源。',
        keywords: ['AI 时间线探索', 'AI 发展历史', 'AI 技术进展', '模型发布', '智能体', '算力硬件', '技术里程碑'],
      },
      en: {
        title: 'Explore AI Releases and Milestones · Model Atlas',
        description: 'Browse AI models, agents, hardware and technology from newest to oldest, grouped by month and day. Navigate by year or month, search all events, and read summaries, details and sources.',
        keywords: ['AI timeline explorer', 'AI history', 'AI milestones', 'model releases', 'AI agents', 'AI hardware', 'AI technology'],
      },
    },
    benchmarks: {
      zh: {
        title: '大模型与智能体评测 · Model Atlas',
        description: '查阅综合能力、推理、编程、智能体和安全性五个领域的 9 项公开评测，包括 Arena、HLE、Terminal-Bench、OSWorld 与 Artificial Analysis Safety Index。',
        keywords: ['大模型评测', '智能体评测', 'Artificial Analysis', 'Arena', 'LiveBench', 'Terminal-Bench', 'OSWorld', '模型安全评测'],
      },
      en: {
        title: 'AI Model & Agent Benchmarks · Model Atlas',
        description: 'Explore nine public evaluations across general capabilities, reasoning, coding, agent tasks and safety, including Arena, HLE, Terminal-Bench, OSWorld and the Artificial Analysis Safety Index.',
        keywords: ['AI model benchmarks', 'agent evaluations', 'Artificial Analysis', 'Arena', 'LiveBench', 'Terminal-Bench', 'OSWorld', 'model safety benchmarks'],
      },
    },
    about: {
      zh: {
        title: '关于与收录标准 · Model Atlas',
        description: '了解 Model Atlas 如何收录有历史或技术意义的发布、核验实际应用、合并同一家族的阶段，并查阅日期、模型规格、API 价格、开放状态、评测分数与历史榜单的资料来源。',
        keywords: ['Model Atlas', '收录标准', '数据来源', '评测口径', '数据维护'],
      },
      en: {
        title: 'About and Selection Criteria · Model Atlas',
        description: 'Read how Model Atlas selects releases, verifies real-world use and groups stages within a family. Find sources for dates, access, specifications, prices, scores and historical benchmarks.',
        keywords: ['Model Atlas', 'selection criteria', 'data sources', 'benchmark methodology', 'data maintenance'],
      },
    },
  };
  if (typeof window !== 'undefined') window.ATLAS_SEO = seo;
  if (typeof module !== 'undefined' && module.exports) module.exports = seo;
})();
