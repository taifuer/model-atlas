/* Shared event identities for cross-timeline browsing. */
(() => {
  'use strict';
  const definitions = [
    ['models', '大模型', 'Models', 'index.html', window.MODEL_ATLAS],
    ['agents', '智能体', 'Agent', 'agents.html', window.AGENT_ATLAS],
    ['hardware', '算力', 'Hardware', 'hardware.html', window.HARDWARE_ATLAS],
    ['technology', '技术', 'Technology', 'technology.html', window.TECHNOLOGY_ATLAS],
  ];
  const sections = Object.fromEntries(definitions.map(([id, zh, en, file, data]) => [id, { id, zh, en, file, data }]));
  const entries = [];
  const byKey = new Map();
  for (const [section, , , , raw] of definitions) {
    if (!raw) continue;
    const companies = new Map((raw.allCompanies || raw.companies).map(company => [company.id, company]));
    function register(release, parentKey) {
      const key = `${section}:${release.id}`;
      const publication = window.ATLAS_PAPERS?.[section]?.[release.id];
      if (publication) release.publication = publication;
      const record = { key, parentKey: parentKey || key, section, sections: [section], release, raw, company: companies.get(release.company) };
      byKey.set(key, record);
      return record;
    }
    for (const release of raw.releases) {
      const primary = register(release);
      entries.push(primary);
      for (const child of release.history || []) register(child, primary.key);
    }
  }
  // Keep old model permalinks and saved Explore positions working.
  const get = key => byKey.get(key === 'models:transformer' ? 'technology:transformer' : key);
  const language = value => value === 'en' ? 'en' : 'zh';
  const text = (entry, lang) => lang === 'en' ? { ...entry.release, ...(entry.release.en || window.MODEL_ATLAS_EN?.[entry.release.id]) } : entry.release;
  function title(entry, lang) {
    const family = entry.key === entry.parentKey && (lang === 'en' ? entry.release.familyNameEn : entry.release.familyName);
    return family || text(entry, lang).name;
  }
  const normalize = value => window.ATLAS_FILTERS.normalize(value);
  // Legacy company.aliases mixes organization names with all of their products.
  // Keep organization synonyms here; a product name only indexes its own entries.
  const organizationAliases = {
    google: ['DeepMind', '谷歌'], meta: ['Facebook'], deepseek: ['深度求索', '深求'],
    qwen: ['Alibaba', '阿里云'], mistral: ['Mistral AI'], xai: ['SpaceXAI'],
    moonshot: ['Moonshot AI'], zhipu: ['Zhipu', '智谱华章'], minimax: ['稀宇科技'],
    xiaomi: ['Xiaomi'], stepfun: ['StepFun'], microsoft: ['微软'],
    amazon: ['Amazon', 'AWS', '亚马逊'], nvidia: ['英伟达'], tencent: ['Tencent', '腾讯云'],
    stanford: ['Stanford', 'CRFM', '斯坦福'], bytedance: ['ByteDance'],
    inclusionai: ['Ant Group', 'AntLing', '蚂蚁集团'], allenai: ['Allen Institute for AI', 'AllenAI'],
    bigcode: ['Hugging Face', 'ServiceNow'], bigscience: ['Hugging Face'],
    amd: ['超威'], intel: ['英特尔', 'Habana'], apple: ['苹果'],
    github: ['Microsoft', '微软'], windsurf: ['Codeium', 'Cognition'],
    openhands: ['All Hands'], swe: ['Princeton', '普林斯顿'],
    pi: ['badlogic', 'Mario Zechner'], openclaw: ['Peter Steinberger'],
    aider: ['Paul Gauthier'], cline: ['Saoud Rizwan'], opencode: ['SST'],
    manus: ['Butterfly Effect', 'Monica', '蝴蝶效应'], crewai: ['Joao Moura'],
    warp: ['Zach Lloyd'], autogpt: ['Toran Bruce Richards'],
    roo: ['Roo Veterinary', 'Matt Rubens'], kilo: ['Anaconda'], amp: ['Sourcegraph'],
    ggml: ['Georgi Gerganov'], flashattention: ['Dao-AILab', 'Tri Dao'],
    toronto: ['University of Toronto'], montreal: ['University of Montreal', 'University of Montréal'],
    washington: ['University of Washington'], amsterdam: ['University of Amsterdam'],
    edinburgh: ['University of Edinburgh'], freiburg: ['University of Freiburg'],
    compvis: ['LMU', 'Heidelberg'], ista: ['Institute of Science and Technology Austria'],
    mit: ['Massachusetts Institute of Technology'], kata: ['OpenInfra'],
    'cloud-hypervisor': ['Linux Foundation'],
  };
  const familyAliases = [
    ['qwen', '通义千问', '千问', '通义'], ['claude', '克劳德'], ['hunyuan', '混元'],
    ['ascend', '昇腾'], ['hermes', '赫尔墨斯'], ['doubao', '豆包'],
    ['wan', '万相', '通义万相'], ['hunyuanvideo', '混元', '混元视频'],
    ['kling', '可灵'], ['hailuo', '海螺'],
  ];
  const organizationNames = new Map();
  for (const [, , , , raw] of definitions) for (const company of raw?.allCompanies || raw?.companies || []) {
    const names = organizationNames.get(company.id) || new Set(organizationAliases[company.id] || []);
    for (const name of [company.name, company.nameEn]) if (name) names.add(name);
    organizationNames.set(company.id, names);
  }
  const normalizedFields = values => [...new Set(values.filter(Boolean).map(normalize))];
  let searchRecords;
  function records() {
    if (searchRecords) return searchRecords;
    searchRecords = Array.from(byKey.values(), entry => {
      const { release, raw, section } = entry, en = text(entry, 'en');
      const titles = normalizedFields([release.name, en.name, release.familyName, release.familyNameEn]);
      const variants = section === 'models' ? [
        ...(window.MODEL_ATLAS_SPECS?.entries[release.id]?.variants || []),
        ...(window.MODEL_ATLAS_PRICES?.entries[release.id]?.variants || []),
      ].map(variant => variant.name) : [release.hardware?.variant, release.hardware?.variantEn];
      const aliases = [release.id, ...(release.searchAliases || []), ...variants];
      for (const [family, ...synonyms] of familyAliases) {
        const pattern = new RegExp(`(^|[^\\p{L}\\p{N}])${family}(?=$|[^\\p{L}]|[0-9])`, 'iu');
        if ([release.name, en.name, release.id].some(name => pattern.test(name || ''))) aliases.push(...synonyms);
      }
      const names = normalizedFields(aliases);
      const organization = normalizedFields([...(organizationNames.get(release.company) || [])]);
      const body = normalizedFields([
        release.summary, en.summary, release.details, en.details, release.date,
        raw.categories?.[release.category], raw.categoriesEn?.[release.category],
        ...(release.tasks || []).flatMap(task => [raw.tasks?.[task], raw.tasksEn?.[task]]),
        ...(release.tags || []), ...(release.tags || []).map(tag => raw.tagsEn?.[tag] || window.ATLAS_TAGS_EN?.[tag]),
      ]);
      const words = normalizedFields([release.name, en.name, ...aliases].filter(Boolean)
        .flatMap(name => name.split(/[^\p{L}\p{N}]+/u)));
      const shortNames = [...words, ...titles, ...names, ...organization].filter(name => /^[a-z]{1,2}$/.test(name));
      return { entry, titles, names, words, shortNames, identity: [...titles, ...names].join('\0'), organization: organization.join('\0'), haystack: [...titles, ...names, ...organization, ...body].join('\0') };
    });
    return searchRecords;
  }
  function search(query) {
    const exactKey = get(String(query || '').trim().toLowerCase());
    if (exactKey) return [exactKey];
    const terms = String(query || '').trim().split(/\s+/).map(normalize).filter(Boolean);
    if (!terms.length) return [];
    const phrase = normalize(query);
    const all = field => terms.every(term => field.includes(term));
    function relevance(record) {
      if (record.titles.includes(phrase)) return 6;
      if (record.names.includes(phrase)) return 5;
      if (record.words.includes(phrase)) return 4.5;
      if (all(record.titles.join('\0'))) return 4;
      if (all(record.identity)) return 3;
      if (all(record.identity + '\0' + record.organization)) return 2;
      return 1;
    }
    return records()
      .filter(record => window.ATLAS_FILTERS.matchesText(record, terms))
      .sort((a, b) => relevance(b) - relevance(a) || b.entry.release.date.localeCompare(a.entry.release.date) || a.entry.key.localeCompare(b.entry.key))
      .map(({ entry }) => entry);
  }
  // Project lineage and integrations are separate from release history.
  const relations = {
    'models:gpt-1': [['technology:transformer', '基础架构', 'Architecture']],
    'technology:transformer': [['models:gpt-1', '早期应用', 'Early application']],
    'technology:alexnet': [['hardware:geforce-gtx-580', '训练硬件', 'Training hardware']],
    'hardware:geforce-gtx-580': [['technology:alexnet', '训练案例', 'Training use']],
    'models:muse-spark-1-2': [['agents:muse-code', '首发应用', 'Launch application']],
    'agents:muse-code': [['models:muse-spark-1-2', '首发模型', 'Launch model']],
    'models:seed-2-2-preview': [['agents:doubao-work', '使用入口', 'Available in']],
    'agents:doubao-work': [['models:seed-2-2-preview', '可选模型', 'Available model']],
    'agents:roo-code-3-2': [['agents:kilo-code', '衍生项目', 'Derived project']],
    'agents:kilo-code': [['agents:roo-code-3-2', '上游项目', 'Upstream project']],
    'technology:kata-containers': [['technology:cloud-hypervisor', '虚拟机监控器', 'Hypervisor']],
    'technology:cloud-hypervisor': [['technology:kata-containers', '容器运行时', 'Container runtime']],
    'technology:torchneuron': [['technology:pytorch', '适配框架', 'Framework']],
    'technology:torchtpu': [['technology:pytorch', '适配框架', 'Framework']],
    'models:minimax-h3': [['models:pika-h3-flex', '衍生模型', 'Derived model']],
    'technology:pytorch': [['technology:torchneuron', '适配工具', 'Integration'], ['technology:torchtpu', '适配工具', 'Integration']],
    'models:pika-h3-flex': [['models:minimax-h3', '基础模型', 'Base model']],
  };
  const benchmarks = [
    ['artificial-analysis', 'Artificial Analysis', 'AA', 'Intelligence Index', '综合能力'],
    ['arena-text', 'Arena · Text', 'Arena', 'LMArena', 'Chatbot Arena', 'Arena 对话榜', '对话榜', '文本偏好'],
    ['livebench', 'LiveBench 2.0', 'LiveBench'],
    ['epoch-ai', 'Epoch AI', 'Epoch'],
    ['hle', "Humanity's Last Exam", 'HLE', '人类最后的考试'],
    ['terminal-bench', 'Terminal-Bench', 'TBench', '终端评测'],
    ['aa-coding-agents', 'Artificial Analysis Coding Agent Index', 'AA Coding', 'AA 编程智能体榜', '编程智能体'],
    ['osworld', 'OSWorld', 'Computer use', '电脑操作'],
    ['arena-agent', 'Agent Arena Index', 'Arena Agent', 'Arena 智能体榜', '智能体评测'],
    ['aa-image', 'AA Image', '文生图', 'Artificial Analysis Image'],
    ['aa-video', 'AA Video', '文生视频', '图生视频', 'Artificial Analysis Video'],
    ['mlperf', 'MLPerf Inference', '算力评测', 'MLCommons'],
    ['aa-safety', 'Artificial Analysis Safety Index', 'AA Safety', '安全评测'],
  ];
  function searchBenchmarks(query) {
    const key = normalize(query.trim());
    if (!key) return [];
    return benchmarks.flatMap(([id, name, ...aliases]) => {
      const terms = normalizedFields([name, ...aliases]);
      const exact = terms.includes(key);
      return exact || (key.length > 2 && terms.some(term => term.includes(key)))
        ? [{ id: 'benchmark-' + id, name, exact }] : [];
    }).sort((a, b) => Number(b.exact) - Number(a.exact));
  }
  function searchIndex(section) {
    return new Map(records().filter(({ entry }) => entry.sections.includes(section)).map(record => [record.entry.release.id, record]));
  }
  window.ATLAS_CATALOG = Object.freeze({
    entries, events: entries, sections, relations, get,
    text, title, search, searchIndex, searchBenchmarks,
    timelineUrl: (entry, lang) => `${language(lang) === 'en' ? 'en/' : ''}${sections[entry.section].file}?lang=${language(lang)}#release-${entry.release.id}`,
  });
})();
