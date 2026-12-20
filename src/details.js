/* Shared detail content; the timeline and Explore use the same renderer. */
(() => {
  'use strict';
  function render(page, raw, id, language) {
    const release = raw.releases.find(record => record.id === id);
    return release ? renderRecord(page, raw, release, language) : '';
  }

  function renderRecord(page, raw, original, language, nested = false) {
    const { L, escape, formattedDate, companyName, releaseText } = window.ATLAS_UI;
    const { id } = original;
    const english = language === 'en';
    const kinds = english ? raw.kindsEn || { paper: 'Research paper', release: 'Release', preview: 'Preview', product: 'Product launch', weights: 'Open weights', announcement: 'Announcement' } : raw.kinds;
    const company = (raw.allCompanies || raw.companies).find(company => company.id === original.company);
    const organization = escape(companyName(company));
    const headingId = name => `${nested ? `history-${escape(id)}-` : ''}${name}-title`;
    const headingTag = nested ? 'h4' : 'h3';
    const variantTag = nested ? 'h5' : 'h4';
    const categoryName = id => english ? raw.categoriesEn?.[id] : raw.categories?.[id];
    const accessLabels = { open: L('开源', 'Open source'), closed: L('闭源', 'Closed source') };
    const releaseIcon = (release, size) => { const src = window.ATLAS_ICONS.release(release); return src ? `<img class="brand-icon" src="${escape(src)}" width="${size}" height="${size}" alt="" aria-hidden="true">` : ''; };
    const dateMarkup = release => release.date.length === 4 ? `<span>${release.date}</span>` : `<time datetime="${release.date}">${formattedDate(release.date)}</time>`;
    const money = (value, currency) => (currency === 'USD' ? '$' : currency === 'CNY' ? '¥' : currency + ' ') + Number(value).toLocaleString('en-US', { maximumFractionDigits: 6 });

    function releaseHistory() {
      if (nested || !original.history?.length) return '';
      const rows = original.history.map(child => {
        const childId = escape(child.id);
        return `<details class="history-entry" id="history-${childId}" data-history-id="${childId}">
          <summary><span class="history-name">${escape(releaseText(child).name)}</span><span class="history-date">${dateMarkup(child)}</span></summary>
          <div class="history-content"></div>
        </details>`;
      });
      return `<section class="detail-history" data-history-section="${escape(page)}" aria-labelledby="history-title">
        <h3 id="history-title" tabindex="-1">${L('相关发布', 'Release history')}</h3>${rows.join('')}
      </section>`;
    }

  function sourceTitle(source) {
    if (!english) return source.title;
    if (source.titleEn) return source.titleEn;
    const host = new URL(source.url).hostname.replace(/^www\./, '');
    if (source.type === 'reporting') return `Reporting · ${host}`;
    if (host === 'ithome.com') return 'IT Home · Date cross-check';
    if (host === 'arxiv.org') return source.url === original.publication?.url ? 'Original research · arXiv' : 'arXiv';
    return `Primary source · ${host}`;
  }
  function evidenceLinks(urls, fallback) {
    return urls.map(url => {
      const match = original.sources.find(source => source.url === url);
      const address = new URL(url);
      const host = address.hostname.replace(/^www\./, '');
      const name = match && sourceTitle(match);
      const label = name || (urls.length === 1 ? fallback : `${fallback} · ${host}`);
      return `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)}</a>`;
    }).join(' · ');
  }
  function relatedProjects() {
    const catalog = window.ATLAS_CATALOG;
    const links = catalog?.relations?.[`${page}:${id}`] || [];
    const related = original.relatedIds || [];
    if (!links.length && !related.length) return '';
    const link = (entry, label) =>
      `<a class="source-link" href="${escape(catalog.timelineUrl(entry, language))}" data-open-entry="${escape(entry.key)}">${label} · ${escape(catalog.title(entry, language))}</a>`;
    const projects = links.map(([key, zh, en]) => link(catalog.get(key), escape(L(zh, en))));
    const releases = related.map(otherId => {
      const entry = catalog.get(`${page}:${otherId}`);
      return link(entry, dateMarkup(entry.release));
    });
    return `<div class="detail-relations">${projects.concat(releases).join('')}</div>`;
  }
  function sectionHeading(section, title, checkedAt, link, linkLabel) {
    return `<div class="specs-heading"><div class="detail-section-title"><${headingTag} id="${headingId(section)}" tabindex="-1">${title}</${headingTag}>${checkedAt ? `<p class="spec-checked">${L('核对日期', 'Checked')} <time datetime="${escape(checkedAt)}">${formattedDate(checkedAt)}</time></p>` : ''}</div>${link ? `<a href="${escape(link)}">${linkLabel}</a>` : ''}</div>`;
  }
  function accessSummary(access) {
    if (!access || !(access.licenses?.length || access.note || access.noteEn)) return '';
    const licenses = (access.licenses || []).map(license => `<div><dt>${escape(L(license.object, license.objectEn))}</dt><dd><a href="${escape(license.source)}" target="_blank" rel="noopener noreferrer">${escape(license.name)}</a></dd></div>`).join('');
    const note = L(access.note || '', access.noteEn || '');
    return `<section class="detail-access-summary" aria-labelledby="${headingId('access')}">${sectionHeading('access', L('开放与许可', 'Access and licensing'), access.checkedAt, `about.html?lang=${language}#openness`, L('分类说明', 'Classification guide'))}${licenses ? `<dl class="access-license-list">${licenses}</dl>` : ''}${note ? `<p class="detail-access-note">${escape(note)}</p>` : ''}${access.source ? `<p class="spec-sources"><a href="${escape(access.source)}" target="_blank" rel="noopener noreferrer">${L('核对来源', 'Evidence')}</a></p>` : ''}</section>`;
  }
  function specifications() {
    if (page === 'hardware') {
      const specs = original.hardware;
      if (!specs) return '';
      const rows = specs.facts.map(fact => `<div><dt>${escape(L(fact.label, fact.labelEn))}</dt><dd>${escape(L(fact.value, fact.valueEn || fact.value))}</dd></div>`).join('');
      return `<section class="detail-specs" aria-labelledby="${headingId('specs')}">${sectionHeading('specs', L('硬件规格', 'Hardware specifications'), specs.checkedAt, `about.html?lang=${language}#hardware`, L('字段说明', 'Field guide'))}<div class="spec-variant"><div class="spec-version"><${variantTag}>${escape(L(specs.variant, specs.variantEn || specs.variant))}</${variantTag}></div><dl class="spec-grid">${rows}</dl><p class="spec-sources">${evidenceLinks(specs.sources, L('规格来源', 'Specification source'))}</p></div><p class="spec-note">${escape(L(specs.note, specs.noteEn))}</p></section>`;
    }
    const data = window.MODEL_ATLAS_SPECS;
    const entry = page === 'models' ? data?.entries[id] : null;
    if (!entry) return '';
    const basis = { api: 'API', weights: L('权重版本', 'Checkpoint'), paper: L('研究配置', 'Research configuration'), benchmark: L('评测配置', 'Benchmark configuration'), release: L('发布配置', 'Release specification'), service: L('服务配置', 'Service specification') };
    const sourceLabel = { api: L('官方文档', 'Documentation'), weights: L('官方模型卡', 'Model card'), paper: L('研究资料', 'Research source'), benchmark: L('评测来源', 'Benchmark source'), release: L('发布资料', 'Release source'), service: L('服务文档', 'Service documentation') };
    const modalities = { text: L('文本', 'Text'), image: L('图像', 'Image'), audio: L('音频', 'Audio'), video: L('视频', 'Video'), '3d': L('3D 资产', '3D asset'), pdf: 'PDF', document: L('文档', 'Document') };
    const tokens = value => `${escape(typeof value === 'number' ? value.toLocaleString('en-US') : value)} <span class="spec-unit">tokens</span>`;
    const variants = entry.variants.map(variant => {
      const rows = [];
      const row = (label, value) => rows.push(`<div><dt>${label}</dt><dd>${value}</dd></div>`);
      if (variant.contextTokens) row(variant.extendedContextTokens ? L('原生上下文', 'Native context') : L('上下文窗口', 'Context window'), tokens(variant.contextTokens));
      if (variant.extendedContextTokens) row(L('扩展上下文', 'Extended context'), tokens(variant.extendedContextTokens));
      if (variant.inputTokens) row(L('输入上限', 'Input limit'), tokens(variant.inputTokens));
      if (variant.outputTokens) row(L('输出上限', 'Output limit'), tokens(variant.outputTokens));
      if (variant.trainingTokens) row(L('训练序列长度', 'Training sequence'), tokens(variant.trainingTokens));
      if (variant.parameters) row(variant.activeParameters ? L('总参数量', 'Total parameters') : L('参数量', 'Parameters'), escape(variant.parameters));
      if (variant.activeParameters) row(L('激活参数量', 'Active parameters'), escape(variant.activeParameters));
      if (variant.audio?.maxDurationMinutes) row(L('单次生成时长上限', 'Maximum generation duration'), `${variant.audio.maxDurationMinutes} ${L('分钟', 'min')}`);
      if (variant.video) {
        const video = variant.video;
        if (video.maxDurationSeconds) row(L('单次生成时长上限', 'Maximum generation duration'), `${video.maxDurationSeconds} ${L('秒', 'seconds')}`);
        if (video.resolutions?.length) row(L('输出分辨率', 'Output resolution'), escape(video.resolutions.join(' · ')));
        if (video.upscaledResolutions?.length) row(L('升采样输出', 'Upscaled output'), escape(video.upscaledResolutions.join(' · ')));
        if (video.frameRates?.length) row(L('帧率', 'Frame rate'), `${video.frameRates.join(' / ')} fps`);
        if (video.audio) row(L('声音生成', 'Audio generation'), video.audio === 'native' ? L('原生音视频', 'Native audiovisual output') : L('无声视频', 'Silent video'));
      }
      for (const field of ['input', 'output']) if (variant[field]) row(field === 'input' ? L('输入类型', 'Input types') : L('输出类型', 'Output types'), variant[field].map(type => escape(modalities[type])).join(' · '));
      return `<div class="spec-variant"><div class="spec-version"><${variantTag}>${escape(variant.name)}</${variantTag}><span>${basis[variant.basis]}</span></div><dl class="spec-grid">${rows.join('')}</dl>${variant.note ? `<p class="spec-note">${escape(L(variant.note, variant.noteEn))}</p>` : ''}<p class="spec-sources">${evidenceLinks(variant.sources, sourceLabel[variant.basis])}</p></div>`;
    }).join('');
    const note = english ? entry.noteEn : entry.note;
    const checkedAt = entry.checkedAt || data.checkedAt;
    return `<section class="detail-specs" aria-labelledby="${headingId('specs')}">${sectionHeading('specs', L('基本信息', 'Specifications'), checkedAt, `about.html?lang=${language}#specifications`, L('字段说明', 'Field guide'))}${variants}${note ? `<p class="spec-note">${escape(note)}</p>` : ''}</section>`;
  }
  function pricing() {
    if (page !== 'models') return '';
    const data = window.MODEL_ATLAS_PRICES;
    const entry = data?.entries[id];
    const usage = data?.usageRates?.[id];
    if (!usage && !entry) return '';
    const heading = sectionHeading('pricing', L('API 价格', 'API pricing'), (usage || entry).checkedAt || data.checkedAt, `about.html?lang=${language}#pricing`, L('计价说明', 'Pricing guide'));
    const sources = urls => evidenceLinks(urls, L('官方价格', 'Official pricing'));
    if (usage) {
      const unit = escape(L(usage.unit, usage.unitEn));
      const rows = usage.rates.map(rate => `<div><dt>${escape(L(rate.label, rate.labelEn))}</dt><dd>${money(rate.amount, usage.currency)} / ${unit}</dd></div>`).join('');
      return `<section class="detail-pricing" aria-labelledby="${headingId('pricing')}">${heading}<div class="spec-variant"><div class="spec-version"><${variantTag}>${escape(usage.name)}</${variantTag}></div><dl class="spec-grid">${rows}</dl><p class="spec-note">${escape(L(usage.note, usage.noteEn))}</p><p class="spec-sources">${sources(usage.sources)}</p></div></section>`;
    }
    const variants = entry.variants.map(variant => {
      const note = english ? variant.noteEn : variant.note;
      return `<div class="spec-variant"><div class="spec-version"><${variantTag}>${escape(variant.name)}</${variantTag}><span>${variant.currency} / ${L('百万 tokens', 'million tokens')}${variant.archived ? ` · ${L('历史文档价', 'Archived rate')}` : ''}</span></div>${variant.tiers.map(rate => `<div class="price-tier"><p class="price-condition">${escape(english ? rate.labelEn : rate.label)}</p><dl class="spec-grid"><div><dt>${L('输入 · 未缓存', 'Input · uncached')}</dt><dd>${money(rate.input, variant.currency)}</dd></div><div><dt>${L('输出', 'Output')}</dt><dd>${money(rate.output, variant.currency)}</dd></div></dl></div>`).join('')}${note ? `<p class="spec-note">${escape(note)}</p>` : ''}<p class="spec-sources">${sources(variant.sources)}</p></div>`;
    }).join('');
    const note = english ? entry.noteEn : entry.note;
    return `<section class="detail-pricing" aria-labelledby="${headingId('pricing')}">${heading}<p class="price-intro">${L('官方文本 API 按量计费，单位为每百万 tokens。缓存、批量、工具及多模态费用另计。', 'Official pay-as-you-go text API rates per million tokens. Cache, Batch, tools, and other modalities are priced separately.')}</p>${variants}${note ? `<p class="spec-note">${escape(note)}</p>` : ''}<p class="spec-note">${L('文档价格，不代表首发价格或当前可用性。', 'Documented rates, not launch prices or a guarantee of availability.')}</p></section>`;
  }
  function benchmarkScores() {
    const data = window.MODEL_ATLAS_SCORES;
    const tool = page === 'agents' && data?.agentEntries?.[id];
    const entry = tool ? { coding: tool } : page === 'models' && data?.entries[id];
    if (!entry) return '';
    const results = Object.entries(entry).flatMap(([key, primary]) =>
      window.ATLAS_FILTERS.scoreResults(primary).map((score, index) => ({ key, score, index })));
    const records = results.map(({ key, score, index }) => {
      const metric = data.benchmarks[key];
      const version = score.version || metric.version;
      const title = metric.name + (version ? ' v' + version : '') + (score.archived ? L(' · 历史成绩', ' · Archived') : '');
      const checkedAt = score.checkedAt || metric.checkedAt || data.checkedAt;
      const publishedAt = score.publishedAt || metric.publishedAt;
      const note = english ? score.noteEn : score.note;
      const meta = [];
      if (publishedAt) meta.push(L('榜单日期', 'Leaderboard date') + ' ' + formattedDate(publishedAt));
      if (score.votes) meta.push(score.votes.toLocaleString('en-US') + L(' 次投票', ' votes'));
      if (score.sessions) meta.push(score.sessions.toLocaleString('en-US') + L(' 次会话', ' sessions'));
      if (score.samples) meta.push(L('有声视频', 'With audio'), score.samples.toLocaleString('en-US') + L(' 个样本', ' samples'), '$' + score.perMinute.toFixed(2) + L(' / 分钟', ' / min'));
      if (score.estimated) meta.push(L('AA 估算值', 'AA estimate'));
      if (score.preliminary) meta.push(L('初步结果', 'Preliminary result'));
      if (tool) {
        meta.push(L('工具版本 ', 'Tool version ') + score.toolVersion);
        meta.push(Number.isFinite(score.cost) ? '$' + score.cost.toFixed(2) + L(' / 任务', ' / task') : L('成本未公布', 'Cost unavailable'));
        meta.push(Math.round(score.seconds / 60) + L(' 分钟 / 任务', ' min / task'));
      }
      const heading = tool ? '' : `<${variantTag}>${escape(title)}</${variantTag}>`;
      const source = `<a href="${escape(score.source)}" target="_blank" rel="noopener noreferrer">${L('评测来源', 'Evaluation source')}</a>`;
      const checked = tool ? '' : `${L('核对日期', 'Checked')} <time datetime="${checkedAt}">${formattedDate(checkedAt)}</time>${meta.length ? ' · ' : ''}`;
      return `<div class="benchmark-record"><div class="benchmark-heading"><div class="benchmark-identity" data-result="${key}-${index}" tabindex="-1">${heading}<p class="benchmark-model">${escape(score.model)}</p></div><strong>${score.score}${score.confidenceInterval ? `<span> ±${score.confidenceInterval}</span>` : ''}${score.estimated || score.preliminary ? '<sup>*</sup>' : ''}</strong></div><p class="benchmark-meta">${checked}${escape(meta.join(' · '))}</p>${note ? `<p class="spec-note">${escape(note)}</p>` : ''}${tool ? '' : source}</div>`;
    }).join('');
    const title = tool ? L('智能体评测', 'Agent benchmark') : L('评测分数', 'Benchmark scores');
    const method = sectionHeading('scores', title, tool ? tool.checkedAt : '', `about.html?lang=${language}#scores`, L('评测口径', 'Methodology'));
    const info = tool
      ? `<p class="spec-note"><a href="${escape(tool.source)}" target="_blank" rel="noopener noreferrer">${escape(tool.name)} v${data.benchmarks.coding.version}</a> · ${L('平均成本与耗时按单项任务计算。', 'Average cost and time per task.')}</p>`
      : '';
    const caveat = tool ? '' : `<p class="spec-note">${L('分数仅适用于列出的受测配置。请在同一榜单和版本内比较。± 表示榜单给出的置信区间。', 'Compare the listed configurations within the same board and version. ± indicates the reported confidence interval.')}</p>`;
    return `<section class="detail-scores" aria-labelledby="${headingId('scores')}">${method}${info}${records}${caveat}</section>`;
  }
    const release = releaseText(original);
    const access = raw.accessFilter !== false ? original.openness : null;
    const modelType = page === 'models' && window.MODEL_ATLAS_TYPES?.entries[id];
    const metadata = [`<span class="company-label" title="${organization}">${organization}</span>`];
    if (!nested) metadata.push(dateMarkup(release));
    metadata.push(`<span>${escape(kinds[release.kind])}</span>`);
    if (release.category) metadata.push(`<span class="dialog-category">${escape(categoryName(release.category))}</span>`);
    if (access) metadata.push(`<span>${escape(accessLabels[access.status])}</span>`);
    const accessHTML = accessSummary(access);
    const accessEvidence = !accessHTML && access?.source && !release.sources.some(source => source.url === access.source)
      ? `<li><a href="${escape(access.source)}" target="_blank" rel="noopener noreferrer">${L('开放依据', 'Access evidence')}</a> <span class="spec-checked">${L('核对日期', 'Checked')} <time datetime="${escape(access.checkedAt)}">${formattedDate(access.checkedAt)}</time></span></li>` : '';
    const classification = [];
    if (modelType) {
      const note = L(modelType.note || '', modelType.noteEn || '');
      classification.push(`<p class="detail-access">${L('输入类型：', 'Input type: ')}<strong>${escape(categoryName(modelType.category))}</strong>${note ? ` · ${escape(note)}` : ''} ${modelType.sources.map((url, i) => `<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${L('分类来源', 'Source')}${modelType.sources.length > 1 ? ` ${i + 1}` : ''}</a>`).join(' · ')} · <a href="about.html?lang=${language}#model-types">${L('分类说明', 'Classification guide')}</a></p>`);
    }
    const correctionURL = new URL('https://github.com/taifuer/model-atlas/issues/new');
    const record = window.ATLAS_CATALOG.get(`${page}:${id}`);
    const entryURL = new URL(window.ATLAS_CATALOG.timelineUrl(record, language), 'https://ai.taifua.com/');
    correctionURL.searchParams.set('template', 'entry.md');
    correctionURL.searchParams.set('title', `${L('纠错', 'Correction')}: ${release.name}`);
    correctionURL.searchParams.set('body', `**Timeline / 时间线**
${window.ATLAS_CATALOG.sections[page].zh} / ${window.ATLAS_CATALOG.sections[page].en}

**Event or existing entry / 事件或现有节点**
${release.name} · ${release.date}
${page}:${id}
${entryURL.href}

**Proposal / 建议**
What should be added or corrected? / 需要补充或修正什么？

**Sources / 来源**
Link reliable evidence and distinguish the event date from the article date.
提供可信来源，并区分事件发生日期与报道日期。

**Significance / 收录理由**
For new entries, explain their historical influence or technical significance.
新节点请说明经典性、技术代表性或可验证影响；硬件请补充该型号的实际采用证据。`);
    const meta = `<div class="dialog-meta">${metadata.join('')}</div>`;
    const paper = window.ATLAS_ICONS.paperLink(release, language, escape, nested);
    const header = nested ? `<div class="history-meta">${meta}${paper}</div>` : `<header class="detail-header"><div class="dialog-title-row">${releaseIcon(release, 30)}<div class="entry-title-group"><h2 id="dialog-title">${escape(release.name)}</h2>${paper}</div></div>${meta}</header>`;
    let html = `${header}
      <div class="detail-overview"><p class="dialog-summary">${escape(release.summary)}</p>${release.details ? `<p class="detail-copy">${escape(release.details)}</p>` : ''}${release.dateNote ? `<p class="detail-note"><strong>${L('日期与范围：', 'Date and scope: ')}</strong>${escape(release.dateNote)}</p>` : ''}</div>
      ${relatedProjects()}${accessHTML}${specifications()}${pricing()}${benchmarkScores()}${releaseHistory()}
      ${classification.length ? `<section class="detail-classification" aria-labelledby="${headingId('classification')}"><${headingTag} id="${headingId('classification')}">${L('分类依据', 'Classification')}</${headingTag}>${classification.join('')}</section>` : ''}
      <section class="detail-references" aria-labelledby="${headingId('sources')}"><${headingTag} class="dialog-source-title" id="${headingId('sources')}">${L('资料来源', 'Sources')}</${headingTag}><ul class="detail-sources">${release.sources.map(source => `<li><a href="${escape(source.url)}" target="_blank" rel="noopener noreferrer">${escape(sourceTitle(source))}</a></li>`).join('')}${accessEvidence}</ul></section>
      <div class="dialog-actions"><a class="solid-button" href="${escape(release.sources[0].url)}" target="_blank" rel="noopener noreferrer">${L('查看资料', 'Read source')}</a><button class="outline-button" data-copy="${escape(id)}">${L('复制节点链接', 'Copy link')}</button></div>
      <p class="detail-correction"><a href="${escape(correctionURL.href)}" target="_blank" rel="noopener noreferrer">${L('纠错', 'Report a correction')}</a></p>`;
    if (window.ATLAS_UI.localPage) html = html.replace(/href="([a-z]+\.html)([^"]*)"/g, (_, file, suffix) => `href="${window.ATLAS_UI.localPage(file).pathname}${suffix}"`);
    return html;
  }
  function expandHistory(details) {
    const content = details.querySelector('.history-content');
    if (!content.firstElementChild) {
      const section = details.closest('[data-history-section]').dataset.historySection;
      const record = window.ATLAS_CATALOG.get(`${section}:${details.dataset.historyId}`);
      content.innerHTML = renderRecord(section, record.raw, record.release, window.ATLAS_UI.language, true);
    }
    details.open = true;
  }

  // Native disclosure clicks and deep links use the same record-specific content.
  window.document?.addEventListener('toggle', event => {
    if (event.target.matches?.('details[data-history-id][open]')) expandHistory(event.target);
  }, true);
  window.ATLAS_DETAILS = Object.freeze({ render, expandHistory });
})();
