(() => {
  'use strict';
  const { raw, page, english, language, L, escape, formattedDate, companyName, releaseText, kinds, tag, toast } = window.ATLAS_UI;
  const catalog = window.ATLAS_CATALOG;
  const totalNoun = page === 'agents' ? L('个发布节点', 'release entries') : L('个节点', 'entries');
  const allOrganizations = page === 'technology' ? L('全部机构', 'All organizations') : L('全部厂商', 'All organizations');
  const entryNoun = count => count === 1 ? 'entry' : 'entries';
  const { releases, themes, asOf, companyRanking } = raw;
  const rankingByCompany = new Map((companyRanking?.entries || []).map((entry, index) => [entry.company, { ...entry, order: index }]));
  const companies = [...(raw.allCompanies || raw.companies)];
  if (companyRanking) companies.sort((a, b) => {
    const left = rankingByCompany.get(a.id);
    const right = rankingByCompany.get(b.id);
    if (left && right) return right.score - left.score || left.order - right.order;
    if (left || right) return left ? -1 : 1;
    return a.id.localeCompare(b.id);
  });
  const $ = selector => document.querySelector(selector);
  const icon = (src, size, lazy = false) => src ? `<img class="brand-icon" src="${escape(src)}" width="${size}" height="${size}" alt="" aria-hidden="true" decoding="async"${lazy ? ' loading="lazy"' : ''}>` : '';
  const releaseIcon = (release, size = 23, lazy = false) => icon(window.ATLAS_ICONS.release(release), size, lazy);
  function dateMarkup(release, className = '', short = false) {
    const classes = className ? ` class="${className}"` : '';
    if (release.date.length === 4) {
      const note = L('日期仅明确到年份', 'Date known to the year only');
      return `<span${classes} title="${release.date} · ${note}">${short ? `<span aria-hidden="true">—</span><span class="sr-only">${release.date} · ${note}</span>` : release.date}</span>`;
    }
    const label = short ? `<span class="sr-only">${release.date.slice(0, 4)} </span>${formattedDate(release.date).slice(5)}` : formattedDate(release.date);
    return `<time${classes} datetime="${release.date}"${short ? ` title="${formattedDate(release.date)}"` : ''}>${label}</time>`;
  }
  const companyById = new Map((raw.allCompanies || companies).map(company => [company.id, company]));
  const categoryName = id => english ? raw.categoriesEn?.[id] : raw.categories?.[id];
  const taskName = id => english ? raw.tasksEn?.[id] : raw.tasks?.[id];
  const searchIndex = catalog.searchIndex(page);
  const { ranked, videoBoard, switchSort, limits } = window.ATLAS_FILTERS;
  const scores = window.MODEL_ATLAS_SCORES;
  const filters = window.ATLAS_FILTERS.create(raw, searchIndex, catalog.get, {
    scores: scores?.entries, agentEntries: scores?.agentEntries,
    specs: window.MODEL_ATLAS_SPECS?.entries, prices: window.MODEL_ATLAS_PRICES?.entries,
  });
  const regionName = code => window.MODEL_ATLAS.regions[code][english ? 1 : 0];
  const sortButton = $('#sort-button');
  const hasBoards = sortButton.tagName === 'SELECT';
  const controlKeys = page === 'agents' ? ['region'] : ['region', 'context', 'recent', 'currency', 'input', 'output'];
  const accessLabels = { open: L('开源', 'Open source'), closed: L('闭源', 'Closed source') };
  const accessFilterLabel = value => accessLabels[value];
  let state = readState();
  let stateSearch = location.search;
  let scrollFrame = 0;
  let scrollSections = [];
  let activeYear = '';
  const mobileFilters = matchMedia('(max-width: 760px)');
  let companiesExpanded = false;
  const filterToggle = $('#filter-toggle');
  let showExtra = false;
  function syncExtraFilters() {
    const toggle = $('#more-toggle');
    if (!toggle) return;
    $('#more-filters').hidden = mobileFilters.matches ? filterToggle.getAttribute('aria-expanded') !== 'true' : !showExtra;
    toggle.setAttribute('aria-expanded', String(showExtra));
    toggle.textContent = showExtra ? L('收起筛选', 'Fewer filters') : L('更多筛选', 'More filters');
  }
  $('#more-toggle')?.addEventListener('click', () => { showExtra = !showExtra; syncExtraFilters(); });
  mobileFilters.addEventListener('change', syncExtraFilters);
  filterToggle.addEventListener('click', () => {
    const expanded = filterToggle.getAttribute('aria-expanded') !== 'true';
    filterToggle.setAttribute('aria-expanded', String(expanded));
    filterToggle.querySelector('span').textContent = expanded ? L('收起筛选', 'Hide filters') : L('筛选', 'Filters');
    syncExtraFilters();
    renderCompanyDisclosure();
  });
  const batchSize = 30;
  const savedLimit = () => Number.isInteger(history.state?.atlasTimelineLimit) && history.state.atlasTimelineLimit >= batchSize ? Math.min(history.state.atlasTimelineLimit, releases.length) : batchSize;
  let visibleLimit = savedLimit();
  let orderedEntries = [], visibleCount = 0;

  function batchEnd(entries, limit) {
    let end = Math.min(limit, entries.length);
    // Keep releases from the same day together at the end of each batch.
    while (end > 0 && end < entries.length && entries[end].date === entries[end - 1].date) end++;
    return end;
  }

  function renderCompanyDisclosure() {
    const buttons = [...document.querySelectorAll('[data-company-filter]')];
    const focused = document.activeElement;
    // Keep selected organizations removable even when another facet excludes them.
    const available = buttons.filter(button => !button.disabled);
    const toggle = $('#company-disclosure');
    for (const button of buttons) button.hidden = button.disabled;
    toggle.hidden = true;
    // Measure using the same count visibility as the final layout.
    toggle.setAttribute('aria-expanded', String(companiesExpanded));
    let secondary = [];
    if (mobileFilters.matches) {
      const container = $('#company-filters');
      const width = container.getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(container).columnGap) || 0;
      const widths = new Map(available.map(button => [button, button.getBoundingClientRect().width]));
      const rowLimit = filterToggle.getAttribute('aria-expanded') === 'true' ? 2 : 1;
      const fits = items => {
        let rows = 1, used = 0;
        for (const item of items) {
          const itemWidth = widths.get(item);
          if (used && used + gap + itemWidth > width) { rows++; used = 0; }
          used += (used ? gap : 0) + itemWidth;
        }
        return rows <= rowLimit;
      };
      if (!fits(available)) {
        // Reserve space for More, and keep every selected organization visible.
        // Selecting many organizations may deliberately occupy more rows.
        const visible = new Set(available.filter(button => button.dataset.companyFilter === 'all' || button.getAttribute('aria-pressed') === 'true'));
        toggle.textContent = L(`更多（${available.length - visible.size}）`, `More (${available.length - visible.size})`);
        toggle.hidden = false;
        widths.set(toggle, toggle.getBoundingClientRect().width);
        for (const button of available) {
          if (visible.has(button)) continue;
          const candidate = available.filter(item => visible.has(item) || item === button);
          if (!fits([...candidate, toggle])) break;
          visible.add(button);
        }
        secondary = available.filter(button => !visible.has(button));
        if (!companiesExpanded) for (const button of secondary) button.hidden = true;
      }
    }
    toggle.hidden = !mobileFilters.matches || !secondary.length;
    toggle.textContent = companiesExpanded ? L('收起', 'Show fewer') : L(`更多（${secondary.length}）`, `More (${secondary.length})`);
    if (buttons.includes(focused) || focused === toggle) {
      const target = focused.hidden ? (toggle.hidden ? buttons[0] : toggle) : focused;
      // Measurement temporarily hides More; restore keyboard focus after layout settles.
      if (document.activeElement !== target) target.focus({ preventScroll: true });
    }
  }

  function readState() {
    let view = 'detail';
    try { view = localStorage.getItem('atlas-view') || view; } catch { /* Optional. */ }
    return filters.read(location.search, view);
  }
  function writeState(mode = 'push') {
    const url = new URL(location.href);
    url.search = filters.serialize(state, language);
    if (url.hash.startsWith('#release-') || url.hash.startsWith('#year-')) url.hash = '';
    if (url.href === location.href) return;
    try { history[mode === 'replace' ? 'replaceState' : 'pushState']({ atlasTimelineLimit: visibleLimit }, '', url); } catch { /* Optional on file previews. */ }
  }
  function companyLabel(id) { const name = escape(companyName(companyById.get(id))); return `<span class="company-label" title="${name}">${name}</span>`; }
  function companyHint(id) {
    if (!companyRanking) return '';
    const entry = rankingByCompany.get(id);
    const date = formattedDate(companyRanking.checkedAt);
    if (!entry) return L(`暂无 AA 综合指数 · ${date}`, `No AA Intelligence Index score · ${date}`);
    const score = `${entry.score}${entry.estimated ? L('*（AA 估算）', '* (AA estimate)') : ''}`;
    return `${entry.model} · AA ${score} · ${date}`;
  }
  const tokenCount = value => {
    if (typeof value !== 'number') return value;
    if (value >= 1e6 && value % 1000 === 0) return `${value / 1e6}M`;
    if (value >= 1000 && value % 1000 === 0) return `${value / 1000}K`;
    return value.toLocaleString('en-US');
  };
  const tokenSize = value => typeof value === 'number' ? value : parseFloat(value) * (value.endsWith('M') ? 1e6 : 1000);
  const money = (value, currency) => `${currency === 'USD' ? '$' : '¥'}${value.toLocaleString('en-US', { maximumFractionDigits: 6 })}`;
  function cardFacts(release) {
    const familyTitle = release.familyName || release.familyNameEn;
    if (page === 'hardware' && release.hardware) {
      const fields = release.hardware.facts.filter(fact => fact.chip);
      const variant = L(release.hardware.variant, release.hardware.variantEn || release.hardware.variant);
      return fields.length ? `<div class="card-facts">${fields.map(fact => `<button class="fact-chip" type="button" data-detail="${release.id}" data-detail-section="specs" aria-haspopup="dialog" title="${escape(variant)}" aria-label="${escape(`${variant} · ${L(fact.label, fact.labelEn)} ${L(fact.value, fact.valueEn || fact.value)} · ${L('查看规格与来源', 'View specifications and sources')}`)}">${familyTitle ? `<span class="fact-model">${escape(variant)}</span>` : ''}<span class="fact-label">${escape(L(fact.label, fact.labelEn))}</span><span>${escape(L(fact.value, fact.valueEn || fact.value))}</span></button>`).join('')}</div>` : '';
    }
    const agent = page === 'agents' && scores?.agentEntries?.[release.id];
    if (agent) {
      const description = escape(`${agent.name} · ${agent.model} · ${agent.score}`);
      return `<div class="card-facts"><button class="fact-chip" type="button" data-detail="${release.id}" data-detail-section="scores" aria-haspopup="dialog" title="${description}" aria-label="${description}"><span class="fact-model">${escape(agent.model)}</span><span class="fact-label">${L('AA 编程智能体', 'AA Coding Agent')}</span><span>${agent.score}</span></button></div>`;
    }
    if (page !== 'models') return '';
    const specs = window.MODEL_ATLAS_SPECS?.entries[release.id];
    const prices = window.MODEL_ATLAS_PRICES?.entries[release.id];
    const facts = window.ATLAS_FACTS;
    const scopeLabel = (entry, variants) => familyTitle ? variants.map(variant => variant.name).join(' / ') : facts.scopeLabel(entry, variants, language);
    const variantLabel = name => name ? `<span class="fact-model">${escape(name)}</span>` : '';
    const chips = [];
    const chip = (section, content, description) => `<button class="fact-chip" type="button" data-detail="${release.id}" data-detail-section="${section}" aria-haspopup="dialog" aria-label="${escape(`${release.name} · ${description}`)}" title="${escape(description)}">${content}</button>`;
    if (specs) {
      // Show single-pass limits from the same model configuration.
      const mediaVariant = specs.variants.find(variant => variant.video || variant.audio);
      if (mediaVariant) {
        const { video, audio } = mediaVariant;
        const scope = scopeLabel(specs, [mediaVariant]);
        const values = [];
        if (audio?.maxDurationMinutes) values.push([L('最长', 'Up to'), `${audio.maxDurationMinutes} ${L('分钟', 'min')}`]);
        if (video?.maxDurationSeconds) values.push([L('最长', 'Up to'), `${video.maxDurationSeconds} ${L('秒', 's')}`]);
        if (video?.resolutions?.length) values.push([L('分辨率', 'Resolution'), video.resolutions.join(' / ')]);
        for (const [label, value] of values) chips.push(chip('specs', `${variantLabel(scope)}<span class="fact-label">${label}</span><span>${escape(value)}</span>`, `${mediaVariant.name} · ${label} ${value} · ${L('查看配置限制与来源', 'View conditions and source')}`));
      }
      const field = ['contextTokens', 'inputTokens', 'trainingTokens'].find(key => specs.variants.some(variant => variant[key]));
      if (field) {
        const variants = specs.variants.filter(variant => variant[field]);
        const values = [...new Set(variants.map(variant => variant[field]))].sort((a, b) => tokenSize(a) - tokenSize(b));
        const label = field === 'inputTokens' ? L('输入上限', 'Input limit') : field === 'trainingTokens' ? L('训练长度', 'Training length') : variants.every(variant => variant.basis === 'benchmark') ? L('评测上下文', 'Eval context') : variants.some(variant => variant.extendedContextTokens) ? L('原生上下文', 'Native context') : L('上下文', 'Context');
        const range = values.length > 1 ? `${tokenCount(values[0])}–${tokenCount(values.at(-1))}` : tokenCount(values[0]);
        const description = `${label} ${range} tokens · ${variants.map(variant => variant.name).join(' / ')} · ${L('查看完整规格', 'View full specifications')}`;
        const scope = scopeLabel(specs, variants);
        chips.push(chip('specs', `${variantLabel(scope)}<span class="fact-label">${label}</span><span>${escape(range)}</span><span class="fact-unit">tokens</span>`, description));
      } else if (specs.variants.some(variant => variant.parameters)) {
        const values = [...new Set(specs.variants.filter(variant => variant.parameters).map(variant => variant.parameters))];
        chips.push(chip('specs', `${variantLabel(scopeLabel(specs, specs.variants.filter(variant => variant.parameters)))}<span class="fact-label">${L('参数量', 'Parameters')}</span><span>${escape(values.join(' / '))}</span>`, L('查看研究配置与模型参数', 'View research configurations and parameter counts')));
      }
    }
    if (prices) {
      // Use one actual rate pair. Never combine minima from different models.
      const variant = facts.pricingVariant(prices);
      const rate = variant.tiers[0];
      const qualifier = facts.pricingQualifier(prices, language);
      const input = money(rate.input, variant.currency), output = money(rate.output, variant.currency);
      const description = `${variant.name} · ${rate[english ? 'labelEn' : 'label']} · ${L('输入', 'Input')} ${input} · ${L('输出', 'Output')} ${output} · ${variant.currency} / 1M tokens · ${L('查看计价条件与来源', 'View conditions and source')}`;
      chips.push(chip('pricing', `${variantLabel(scopeLabel(prices, [variant]))}<span class="fact-label">${L('输入', 'In')}</span><span>${input}</span><span class="fact-separator" aria-hidden="true">·</span><span class="fact-label">${L('输出', 'Out')}</span><span>${output}</span><span class="fact-unit">${variant.currency} / 1M tokens${qualifier ? ` · ${qualifier}` : ''}</span>`, description));
    }
    const usage = window.MODEL_ATLAS_PRICES?.usageRates?.[release.id];
    if (usage) {
      const rate = usage.rates[0];
      const label = L(rate.label, rate.labelEn);
      const unit = L(usage.unit, usage.unitEn);
      const amount = money(rate.amount, usage.currency);
      const description = `${usage.name} · ${label} · ${amount} / ${unit} · ${L('查看计价条件与来源', 'View conditions and source')}`;
      chips.push(chip('pricing', `${variantLabel(familyTitle ? usage.name : '')}<span class="fact-label">${escape(label)}</span><span>${amount}</span><span class="fact-unit">/ ${escape(unit)}</span>`, description));
    }
    const results = scores?.entries[release.id];
    for (const key of ['aa', 'arena']) {
      for (const score of window.ATLAS_FILTERS.scoreResults(results?.[key])) {
        if (score.archived) continue;
        const label = key === 'aa' ? 'AA' : 'Arena';
        const mark = score.estimated || score.preliminary ? '*' : '';
        const metric = window.MODEL_ATLAS_SCORES.benchmarks[key];
        const checkedAt = score.checkedAt || metric.checkedAt || window.MODEL_ATLAS_SCORES.checkedAt;
        const publishedAt = score.publishedAt || metric.publishedAt;
        const published = publishedAt ? ` · ${L('榜单日期', 'Leaderboard date')} ${formattedDate(publishedAt)}` : '';
        const description = `${window.MODEL_ATLAS_SCORES.benchmarks[key].name} · ${score.model} · ${score.score}${mark}${published} · ${L('核对日期', 'Checked')} ${formattedDate(checkedAt)} · ${L('查看配置与评测口径', 'View configuration and methodology')}`;
        chips.push(chip('scores', `${variantLabel(familyTitle ? score.model : facts.scoreLabel(score, window.MODEL_ATLAS_SCORES.cardScopes?.[release.id]))}<span class="fact-label">${label}</span><span>${score.score}${mark}</span>`, description));
      }
    }
    return chips.length ? `<div class="card-facts">${chips.join('')}</div>` : '';
  }
  function card(original) {
    const release = releaseText(original);
    const record = catalog.get(`${page}:${release.id}`);
    const title = state.query.trim() ? release.name : catalog.title(record, language);
    const historyCount = original.history?.length || 0;
    const category = categoryName(release.category);
    const categoryTag = category ? `<span class="tag">${escape(category)}</span>` : '';
    const featureTags = !release.category || page === 'models' ? original.tags.filter(value => !['开放权重', '文本', '多模态', '原生多模态'].includes(value)).map(value => `<span class="tag">${escape(tag(value))}</span>`).join('') : '';
    if (state.view === 'compact') {
      return `<article id="release-${release.id}" class="release-card compact-card" data-company="${release.company}" data-date="${release.date}" aria-labelledby="title-${release.id}">${dateMarkup(release, 'entry-date', true)}<div class="compact-identity"><h3 id="title-${release.id}"><button data-detail="${release.id}" title="${escape(title)}" aria-label="${escape(L('查看发布详情：', 'View release details: ') + title)}">${releaseIcon(release, 20, true)}<span>${escape(title)}</span></button></h3>${companyLabel(release.company)}</div></article>`;
    }
    const historyLink = historyCount ? `<a class="tag source-link" href="${escape(catalog.timelineUrl(record, language))}" data-detail="${release.id}" data-detail-section="history" aria-haspopup="dialog">${L(`相关发布 ${historyCount}`, `${historyCount} related ${historyCount === 1 ? 'release' : 'releases'}`)}</a>` : '';
    const parent = record.parentKey !== record.key ? catalog.get(record.parentKey) : null;
    const parentLink = parent ? `<a class="tag source-link" href="${escape(catalog.timelineUrl(parent, language))}" data-open-entry="${escape(parent.key)}" aria-haspopup="dialog">${L('关联', 'Related')} · ${escape(catalog.title(parent, language))}</a>` : '';
    return `<article id="release-${release.id}" class="release-card${release.milestone ? ' is-milestone' : ''}" data-company="${release.company}" data-date="${release.date}" data-category="${release.category || ''}" aria-labelledby="title-${release.id}">
      ${dateMarkup(release, 'card-date', true)}
      <div class="release-body">
        <div class="card-heading"><div class="entry-title-group"><h3 class="card-title" id="title-${release.id}"><button data-detail="${release.id}" aria-label="${escape(L('查看发布详情：', 'View release details: ') + title)}">${releaseIcon(release, 23, true)}<span>${escape(title)}</span></button></h3>${window.ATLAS_ICONS.paperLink(release, language, escape)}</div><div class="card-meta">${companyLabel(release.company)}${release.milestone ? `<span class="milestone-badge">${L('里程碑', 'Milestone')}</span>` : ''}</div></div>
        <p class="card-summary">${escape(release.summary)}</p>
        ${cardFacts(release)}
        <div class="card-bottom"><div class="card-tags"><span class="tag event-kind">${kinds[release.kind]}</span>${raw.accessFilter !== false && original.openness ? `<span class="tag access-tag">${accessLabels[original.openness.status]}</span>` : ''}${categoryTag}${featureTags}${historyLink}${parentLink}</div><a class="source-link" href="${escape(release.sources[0].url)}" target="_blank" rel="noopener noreferrer">${L('资料来源', 'Source')}</a></div>
      </div></article>`;
  }
  function renderChart() {
    const monthly = state.year !== 'all';
    const counts = monthly ? filters.monthlyCounts(state) : filters.annualCounts(state).filter(({ count }) => count > 0);
    $('#activity').style.setProperty('--chart-columns', Math.max(counts.length, 1));
    const ceiling = Math.max(5, Math.ceil(Math.max(...counts.map(item => item.count), 1) / 5) * 5);
    $('#activity-title').textContent = monthly ? L(`${state.year} 年每月节点数量`, `Monthly entries · ${state.year}`) : L('年度节点数量', 'Entries by year');
    $('#chart-back').hidden = !monthly;
    $('#annual-chart').classList.toggle('monthly-chart', monthly);
    $('#annual-chart').setAttribute('aria-label', monthly ? L('选择月份筛选发布记录', 'Select a month to filter releases') : L('选择年份查看月度发布数量', 'Select a year to view monthly releases'));
    $('#annual-chart').innerHTML = counts.map(({ year, month, count, future }) => {
      const value = monthly ? month : year;
      const label = monthly ? L(`${Number(month)}月`, new Date(2000, Number(month) - 1, 1).toLocaleString('en', { month: 'short' })) : year;
      const date = monthly ? `${state.year}-${month}` : year;
      const accessible = future ? L(`${date}，资料截止日期之后`, `${date}, after the research cutoff`) : L(`${date}，${count} 个已收录节点，点击${monthly ? '筛选月份' : '查看每月统计'}`, `${date}: ${count} curated ${entryNoun(count)}. ${monthly ? 'Filter this month.' : 'View monthly counts.'}`);
      return `<button class="annual-bar${future ? ' is-future' : ''}" data-chart-${monthly ? 'month' : 'year'}="${value}" data-count="${count}"${future ? ' disabled' : ''} aria-pressed="${monthly && state.month === month}" aria-label="${escape(accessible)}" title="${escape(accessible)}" style="--bar-height:${count / ceiling * 100}%"><span class="bar-track"><span class="bar-count">${future ? '—' : count}</span><span class="bar-fill${date === (monthly ? asOf.slice(0, 7) : asOf.slice(0, 4)) ? ' current-year' : ''}"></span></span><span class="bar-year">${label}</span></button>`;
    }).join('') || `<p class="chart-empty">${L('当前筛选无收录记录', 'No entries match these filters')}</p>`;
    $('#chart-note').textContent = '';
    const notes = [state.query.trim() ? L('* 搜索范围包括关联版本。', '* Search includes related versions.') : monthly ? L('* 仅统计本站收录节点。', '* Counts cover curated entries.') : L('* 仅统计本站收录节点，无记录的年份已省略。', '* Counts cover curated entries; years without entries are omitted.')];
    if (monthly) {
      const yearOnly = filters.select(state, ['month']).filter(release => release.date.length === 4).length;
      if (yearOnly) notes.push(L(`${yearOnly} 个节点仅记录年份，未计入月份。`, `${yearOnly} ${entryNoun(yearOnly)} dated to the year only; excluded from monthly counts.`));
      if (counts.some(item => item.future)) notes.push(L('— 表示尚未统计。', '— indicates months not yet covered.'));
    }
    const scopeNote = document.createElement('span');
    scopeNote.className = 'chart-scope-note';
    scopeNote.textContent = notes.join(' ');
    $('#chart-note').append(scopeNote);
    updateChartTicks();
  }
  function updateChartTicks() {
    const chart = $('#annual-chart');
    const bars = [...chart.querySelectorAll('[data-chart-year]')];
    const columnWidth = bars[0]?.getBoundingClientRect().width || chart.clientWidth;
    const step = Math.max(1, Math.ceil(32 / Math.max(columnWidth, 1)));
    const last = bars.length - 1;
    bars.forEach((bar, index) => bar.classList.toggle('is-unlabeled', index !== 0 && index !== last && (index % step !== 0 || last - index < step)));
  }
  new ResizeObserver(updateChartTicks).observe($('#annual-chart'));
  function renderActiveFilters() {
    const chips = [];
    const chip = (key, label) => chips.push(`<button class="filter-chip" type="button" data-remove-filter="${escape(key)}" aria-label="${escape(L('移除筛选：', 'Remove filter: ') + label)}"><span>${escape(label)}</span><span aria-hidden="true">×</span></button>`);
    state.companies.forEach(id => chip(`company:${id}`, companyName(companyById.get(id))));
    if (state.year !== 'all') chip('year', L(`${state.year} 年`, state.year));
    if (state.month !== 'all') chip('month', L(`${Number(state.month)} 月`, new Date(2000, Number(state.month) - 1, 1).toLocaleString('en', { month: 'long' })));
    if (state.openness !== 'all') chip('openness', accessFilterLabel(state.openness));
    if (state.category !== 'all') chip('category', categoryName(state.category));
    if (state.task !== 'all') chip('task', taskName(state.task));
    if (state.region !== 'all') chip('region', regionName(state.region));
    if (state.context !== 'all') chip('context', L('上下文', 'Context') + ' ≥ ' + state.context);
    if (state.recent !== 'all') chip('recent', L(`近 ${state.recent} 天`, `Last ${state.recent} days`));
    for (const key of ['input', 'output']) {
      if (state[key]) chip(key, rateLabel(key, state[key]) + ' / 1M');
    }
    if (state.best) chip('best', L('每家最高分', 'Best per organization'));
    if (state.milestones) chip('milestones', L('里程碑', 'Milestones'));
    if (state.query && !ranked(state)) chip('query', L(`搜索：${state.query}`, `Search: ${state.query}`));
    $('#active-filters').innerHTML = chips.join('');
    $('#active-filters').hidden = !chips.length;
    $('#active-filter-row').hidden = !chips.length;
  }
  function render() {
    const filtered = filters.ordered(state);
    const ranking = ranked(state);
    $('#activity').hidden = ranking;
    $('.view-switch').hidden = ranking;
    $('.explorer').classList.toggle('is-ranked', ranking);
    if (hasBoards) renderBoardControls(ranking);
    orderedEntries = filtered;
    const availableYears = ranking || filters.hasFilters(state)
      ? filters.annualCounts(state).filter(({ count }) => count > 0).map(({ year }) => year)
      : [...new Set(releases.map(item => item.date.slice(0, 4)))];
    // A year from a shared URL stays selectable even if other filters remove its entries.
    if (state.year !== 'all' && !availableYears.includes(state.year)) availableYears.push(state.year);
    availableYears.sort((a, b) => b.localeCompare(a));
    $('#year-select').innerHTML = `<option value="all">${L('全部年份', 'All years')}</option>` + availableYears.map(year => `<option value="${year}">${year}${L(' 年', '')}</option>`).join('');
    $('#year-select').value = state.year;
    if ($('#openness-select')) $('#openness-select').value = state.openness;
    if ($('#category-select')) $('#category-select').value = state.category;
    if ($('#task-select')) $('#task-select').value = state.task;
    $('#milestone-only').checked = state.milestones;
    $('#company-multi').checked = state.multiSelect;
    $('#company-filters').setAttribute('aria-label', state.multiSelect ? L('按机构筛选，可多选', 'Filter by organization; multiple selection') : L('按机构筛选，单选', 'Filter by organization; single selection'));
    if (!hasBoards) {
      sortButton.textContent = state.sort === 'desc' ? L('最新优先', 'Newest first') : L('最早优先', 'Oldest first');
      sortButton.setAttribute('aria-label', L('切换时间排序，当前：', 'Toggle chronological order. Current: ') + sortButton.textContent);
    }
    const companyCounts = filters.companyCounts(state);
    document.querySelectorAll('[data-company-filter]').forEach(button => {
      const id = button.dataset.companyFilter;
      const selected = id === 'all' ? !state.companies.size : state.companies.has(id);
      const count = id === 'all' ? Object.values(companyCounts).reduce((a, b) => a + b, 0) : companyCounts[id];
      button.setAttribute('aria-pressed', String(selected));
      button.querySelector('.chip-count').textContent = count;
      button.classList.toggle('is-empty', count === 0);
      button.disabled = id !== 'all' && !selected && count === 0;
      button.setAttribute('aria-label', L(`${id === 'all' ? allOrganizations : companyName(companyById.get(id))}，${count} 个匹配节点${selected ? '，已选择' : ''}`, `${id === 'all' ? 'All organizations' : companyName(companyById.get(id))}: ${count} matching ${entryNoun(count)}${selected ? ', selected' : ''}`));
    });
    document.querySelectorAll('[data-view]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.view === state.view)));
    renderCompanyDisclosure();
    $('#timeline').classList.toggle('is-compact', !ranking && state.view === 'compact');
    if (!ranking) renderChart();
    renderActiveFilters();
    const hasFilter = filters.hasFilters(state);
    $('#reset-filters').hidden = !hasFilter;
    $('#results-count').innerHTML = hasFilter ? L(`找到 <strong>${filtered.length}</strong> 条发布记录`, `<strong>${filtered.length}</strong> matching releases`) : `${L('共 ', '')}<strong>${releases.length}</strong> ${totalNoun}`;
    if (ranking) {
      const count = new Set(filtered.map(row => row.company)).size;
      $('#results-count').textContent = L(`${filtered.length} 个受测配置 · ${count} 家机构`, `${filtered.length} ${filtered.length === 1 ? 'configuration' : 'configurations'} · ${count} ${count === 1 ? 'organization' : 'organizations'}`);
      $('.year-sidebar').hidden = true;
      $('.timeline-layout').classList.remove('has-no-results');
      $('#year-nav').replaceChildren();
      scrollSections = [];
      activeYear = '';
      visibleCount = filtered.length;
      renderScores(filtered);
      return;
    }
    const navigationYears = filters.annualCounts(state).filter(({ count }) => count > 0);
    if (state.sort === 'desc') navigationYears.reverse();
    $('#year-nav').innerHTML = navigationYears.map(({ year, count }) => `<button type="button" class="year-jump" data-chart-year="${year}" data-jump="${year}" aria-pressed="${state.year === year}" aria-label="${escape(L(`${year} 年，${count} 个节点，查看该年节点`, `${year}: ${count} ${entryNoun(count)}. View entries from this year.`))}">${year}<span>${count}</span></button>`).join('');
    $('.year-sidebar').hidden = !filtered.length;
    $('.timeline-layout').classList.toggle('has-no-results', !filtered.length);
    renderTimeline();
  }
  function rateLabel(key, value) {
    const field = key === 'input' ? L('输入', 'Input') : L('输出', 'Output');
    return field + ' ≤ ' + money(Number(value), state.currency);
  }
  function renderBoardControls(ranking) {
    sortButton.value = state.sort;
    if (page === 'agents') $('#region-select').hidden = !ranking;
    else {
      const video = videoBoard(state.sort);
      $('#task-select').hidden = ranking;
      $('#category-select').hidden = video;
      $('#context-select').hidden = video;
      $('.budget-unit').parentElement.hidden = video;
    }
    $('#best-toggle').hidden = !ranking;
    $('#best-only').checked = state.best;
    $('.rank-tools').hidden = !ranking;
    const search = $('#rank-search');
    if (search.value !== state.query) search.value = state.query;
    for (const key of controlKeys) {
      const control = $('#' + key + '-select');
      if (limits[key] && control.dataset.currency !== state.currency) {
        control.options.length = 1;
        for (const value of limits[key]) control.add(new Option(rateLabel(key, value), value));
        control.dataset.currency = state.currency;
      }
      control.value = state[key];
    }
    syncExtraFilters();
  }
  function renderScores(rows) {
    const key = state.sort;
    const metric = scores.benchmarks[key];
    const coding = key === 'coding';
    const video = videoBoard(key);
    const caption = {
      aa: 'AA Intelligence Index', arena: 'Arena Text · Overall · Style Control',
      agent: 'Agent Arena · Capability', coding: 'AA Coding Agent Index',
      t2v: 'AA-Video-T2V', i2v: 'AA-Video-I2V',
    }[key] + (metric.version ? ' v' + metric.version : '') + (metric.audio ? L(' · 有声视频', ' · With audio') : '');
    const stamp = metric.publishedAt ? L('榜单', 'Published') + ' ' + formattedDate(metric.publishedAt) : L('核对', 'Checked') + ' ' + formattedDate(metric.checkedAt);
    $('#rank-info').innerHTML = `<a class="subtle-link" href="${escape(metric.source)}" target="_blank" rel="noopener noreferrer">${caption}</a><span>${stamp}</span>`;
    if (!rows.length) {
      const choices = [...sortButton.options].filter(option => option.value !== key && ranked({ sort: option.value }));
      const buttons = choices.map(option => {
        const count = filters.select(switchSort(state, option.value)).length;
        return count ? `<button class="text-button" data-board="${option.value}">${escape(option.text)} (${count})</button>` : '';
      }).join('');
      $('#timeline').innerHTML = `<div class="empty-state"><h3>${L('当前条件下暂无已核对的成绩', 'No verified scores match these filters')}</h3>
        ${buttons}<button class="solid-button" data-reset>${L('清除筛选', 'Reset filters')}</button></div>`;
      return;
    }

    const unit = video ? L('每分钟价格', 'Price / min') : L('单任务成本', 'Cost / task');
    const scoreTitle = {
      aa: L('AA 指数', 'AA Index'), arena: L('对话评分', 'Chat score'), agent: L('智能体指数', 'Agent index'),
      coding: L('编程指数', 'Coding index'), t2v: 'Elo', i2v: 'Elo',
    }[key];
    const metrics = video || coding
      ? `<th>${video ? L('样本量', 'Samples') : L('平均耗时', 'Avg. time')}</th><th>${unit}</th>`
      : `<th>${L('发布日期', 'Released')}</th><th class="rank-spec">${L('上下文', 'Context')}</th><th class="rank-rate">${L('输入 / 输出起价', 'Input / output from')}</th>`;
    const body = rows.map(release => {
      const result = filters.score(release, key);
      const org = escape(companyName(companyById.get(release.company)));
      const access = accessFilterLabel(release.openness.status);
      const config = `${key}-${release.scoreIndex || 0}`;
      const detail = (section, value) => value ? `<button type="button" data-detail="${release.id}" data-detail-section="${section}"${section === 'scores' ? ` data-result="${config}"` : ''} aria-haspopup="dialog">${value}</button>` : '—';
      let columns, mobile = `${access} · ${dateMarkup(release)}`, note = '';
      if (video || coding) {
        const count = video ? result.samples.toLocaleString('en-US') : Math.round(result.seconds / 60) + L(' 分钟', ' min');
        const amount = video ? result.perMinute : result.cost;
        const price = Number.isFinite(amount) ? '$' + amount.toFixed(2) : '—';
        columns = `<td>${count}</td><td>${price}</td>`;
        mobile = Number.isFinite(amount) ? price + (video ? L(' / 分钟', ' / min') : L(' / 任务', ' / task')) : L('成本未公布', 'Cost unavailable');
        note = video ? count + L(' 个样本', ' samples') : count;
      } else {
        const context = filters.contextLimit(release, state);
        const rate = filters.pricing(release, state);
        const tier = rate && !rate.archived && !rate.announced && rate.tiers[0];
        const pair = tier ? money(tier.input, rate.currency) + ' / ' + money(tier.output, rate.currency) : '';
        columns = `<td>${dateMarkup(release)}</td><td class="rank-spec">${detail('specs', context ? tokenCount(context) : '')}</td><td class="rank-rate">${detail('pricing', pair)}</td>`;
        if (result.votes) note = result.votes.toLocaleString('en-US') + L(' 票', ' votes');
        if (result.sessions) note = result.sessions.toLocaleString('en-US') + L(' 次会话', ' sessions');
        if (result.modelPageOnly) note = L('型号页', 'Model page');
      }
      const mark = result.preliminary || result.estimated ? '*' : '';
      const track = key === 'aa' || coding ? `<span class="score-track" aria-hidden="true"><span style="width:${Math.min(100, result.score)}%"></span></span>` : '';
      const interval = result.confidenceInterval != null ? ` <small>${result.confidenceInterval ? '±' + result.confidenceInterval : ''}</small>` : '';
      const value = `${track}<strong>${result.score}${mark}</strong>${interval}`;
      const [tool, model] = result.model.split(' · ');
      const name = coding && model ? `${escape(tool)} <span class="rank-config">${escape(model)}</span>` : escape(result.model);
      return `<tr id="release-${release.id}${release.scoreIndex ? '-config-' + release.scoreIndex : ''}" data-score="${result.score}" data-company="${release.company}" data-date="${release.date}">
        <th scope="row"><div class="rank-model">${releaseIcon(release, 20)}<div><button type="button" data-detail="${release.id}" aria-haspopup="dialog">${name}</button>
          <span class="rank-mobile">${org} · ${mobile}</span></div></div></th>
        <td>${org}<small>${access}</small></td>${columns}
        <td class="rank-value"><span class="rank-result">${detail('scores', value)}${note ? `<small${video || coding ? ' class="rank-mobile"' : ''}>${note}</small>` : ''}</span></td></tr>`;
    }).join('');
    const label = coding ? L('工具与受测模型', 'Tool and tested model') : L('受测型号', 'Tested model');
    const description = video
      ? L('Elo 来自有声视频盲选。分辨率按榜单标注，价格按生成一分钟视频计。', 'Elo comes from blind comparisons with audio. Resolutions are shown where reported. Prices are per minute of generated video.')
      : coding
        ? L('每行对应一组工具和模型配置，耗时和 API 成本均为每项任务的平均值。', 'Each row pairs a tool with a model configuration. Time and API cost are averages per task.')
        : ({
          aa: L('“型号页”表示成绩来自同版指数的单独型号页。', '“Model page” marks results verified separately on the same index version.'),
          agent: L('指数反映模型在 Arena 真实会话中执行多步任务的表现。', 'The index measures how models perform on multistep tasks in live Arena sessions.'),
          arena: L('对话评分来自用户盲选，已校正回答风格的影响。', 'Chat scores come from blind votes adjusted for response style.'),
        }[key] + L('价格按百万文本 tokens 计。', ' Prices are per million text tokens.'));
    $('#timeline').innerHTML = `<table class="score-table" aria-label="${caption}"><thead><tr><th>${label}</th><th>${L('机构', 'Organization')}</th>${metrics}<th class="rank-value">${scoreTitle}</th></tr></thead><tbody>${body}</tbody></table>
      <p class="score-footnote">${L('仅列已核对的配置。', 'Verified configurations only. ')}${description}</p>`;
  }
  function renderTimeline() {
    const filtered = orderedEntries;
    visibleCount = filters.hasFilters(state) ? filtered.length : batchEnd(filtered, visibleLimit);
    const visible = filtered.slice(0, visibleCount);
    const shownYears = [...new Set(visible.map(release => release.date.slice(0, 4)))];
    $('#timeline').innerHTML = shownYears.map(year => {
      const entries = visible.filter(release => release.date.startsWith(year));
      const total = filtered.filter(release => release.date.startsWith(year)).length;
      const theme = english ? (raw.themesEn || window.MODEL_THEMES_EN)[year] : themes[year];
      return `<section class="year-section" id="year-${year}" aria-labelledby="heading-${year}"><div class="year-heading"><h2 id="heading-${year}">${year}</h2><span class="year-theme">${escape(theme || '')}</span><span class="year-count">${total} ${L('个节点', entryNoun(total))}</span></div>${entries.map(card).join('')}</section>`;
    }).join('') + (visibleCount < filtered.length ? `<div class="timeline-disclosure"><p role="status">${L(`已显示 ${visibleCount} / ${filtered.length} 个节点`, `Showing ${visibleCount} of ${filtered.length} entries`)}</p><div class="disclosure-actions"><button class="outline-button" type="button" data-show-more aria-controls="timeline">${L('显示更多', 'Show more')}</button><button class="disclosure-all" type="button" data-show-all aria-controls="timeline">${L('显示全部', 'Show all')}</button></div></div>` : filtered.length ? `<p class="timeline-end" tabindex="-1">${L(`已显示全部 ${filtered.length} 个节点`, `${filtered.length === 1 ? '1 entry' : `All ${filtered.length} entries`} shown`)}</p>` : `<div class="empty-state"><h3>${L('没有找到匹配的节点', 'No matching entries')}</h3><p>${L('试试其他关键词，或放宽筛选条件。', 'Try a different search or fewer filters.')}</p><button class="solid-button" data-reset>${L('清除筛选', 'Reset filters')}</button></div>`);
    scrollSections = [...document.querySelectorAll('.year-section')];
    activeYear = '';
    updateActiveYear();
    try { history.replaceState({ ...history.state, atlasTimelineLimit: visibleLimit }, '', location.href); } catch { /* Optional on file previews. */ }
  }
  function updateActiveYear() {
    if (!scrollSections.length) return;
    let selected = scrollSections[0];
    for (const section of scrollSections) if (section.getBoundingClientRect().top <= 210) selected = section;
    const year = selected.id.replace('year-', '');
    if (year === activeYear) return;
    activeYear = year;
    document.querySelectorAll('.year-jump').forEach(link => { if (link.dataset.jump === year) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current'); });
  }
  function changeState(mode = 'push', resetLimit = true) { if (resetLimit) visibleLimit = batchSize; writeState(mode); stateSearch = location.search; render(); }
  function showMore(all = false) {
    const firstNew = orderedEntries[visibleCount];
    const position = scrollY;
    visibleLimit = all ? orderedEntries.length : visibleCount + batchSize;
    renderTimeline();
    window.scrollTo({ top: position, behavior: 'instant' });
    const target = firstNew && document.querySelector(`#release-${CSS.escape(firstNew.id)} [data-detail]`);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }
  function revealEntry(id) {
    const index = orderedEntries.findIndex(release => release.id === id);
    if (index >= visibleCount) { visibleLimit = index + 1; renderTimeline(); }
  }
  function scrollToYear(year) {
    if (ranked(state)) {
      $('.results-toolbar').scrollIntoView({ block: 'start', behavior: 'instant' });
      sortButton.focus({ preventScroll: true });
      return;
    }
    const section = document.getElementById(`year-${year}`);
    if (!section) return;
    const heading = section.querySelector('h2');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    // Measure the sticky header directly; scroll-padding and scroll-margin
    // would otherwise both contribute to the offset for scrollIntoView.
    const inset = $('.site-header').getBoundingClientRect().height + 24;
    window.scrollTo({ top: Math.max(0, scrollY + section.getBoundingClientRect().top - inset), behavior: 'instant' });
  }
  function revealYearHash() {
    const year = /^#year-(\d{4})$/.exec(location.hash)?.[1];
    if (!year) return;
    const last = orderedEntries.findLastIndex(release => release.date.startsWith(year));
    if (last >= visibleCount) { visibleLimit = last + 1; renderTimeline(); }
    scrollToYear(year);
  }
  function reset() { state = { ...filters.read(''), multiSelect: state.multiSelect, sort: state.sort, view: state.view }; changeState(); }
  $('#release-total').textContent = releases.length;
  $('#company-total').textContent = raw.companies.length;
  if ($('#category-select')) {
    $('#category-select').insertAdjacentHTML('beforeend', Object.keys(raw.categories).map(id => `<option value="${id}">${escape(categoryName(id))}</option>`).join(''));
    $('#category-select').addEventListener('change', event => { state.category = event.target.value; changeState(); });
  }
  if ($('#task-select')) {
    $('#task-select').insertAdjacentHTML('beforeend', Object.keys(raw.tasks).map(id => `<option value="${id}">${escape(taskName(id))}</option>`).join(''));
    $('#task-select').addEventListener('change', event => { state.task = event.target.value; changeState(); });
  }
  $('#company-filters').innerHTML = `<button class="company-chip" data-company-filter="all" aria-pressed="true"><span>${allOrganizations}</span><span class="chip-count" aria-hidden="true"></span></button>` + companies.map(company => `<button class="company-chip" id="company-filter-${company.id}" data-company-filter="${company.id}" aria-pressed="false"${companyRanking ? ` title="${escape(companyHint(company.id))}"` : ''}>${icon(window.ATLAS_ICONS.company(company.id), 16)}<span>${escape(companyName(company))}</span><span class="chip-count" aria-hidden="true"></span></button>`).join('');
  $('#company-filters').append($('#company-disclosure'));
  $('#year-select').addEventListener('change', event => { state.year = event.target.value; state.month = 'all'; changeState(); if (state.year !== 'all') scrollToYear(state.year); });
  $('#openness-select')?.addEventListener('change', event => { state.openness = event.target.value; changeState(); });
  $('#chart-back').addEventListener('click', () => { state.year = 'all'; state.month = 'all'; changeState(); $('#annual-chart button:last-child')?.focus({ preventScroll: true }); });
  $('#milestone-only').addEventListener('change', event => { state.milestones = event.target.checked; changeState(); });
  function setSort(sort) {
    const scrolled = window.scrollY > 0;
    const before = $('.results-toolbar').getBoundingClientRect().top;
    state = switchSort(state, sort);
    changeState('push', false);
    if (scrolled) {
      const offset = $('.results-toolbar').getBoundingClientRect().top - before;
      window.scrollBy({ top: offset, behavior: 'instant' });
    }
  }
  if (hasBoards) {
    const regions = page === 'agents' ? new Set(Object.values(raw.codingRegions)) : Object.keys(raw.regions);
    for (const code of regions) $('#region-select').add(new Option(regionName(code), code));
    for (const key of controlKeys) {
      $('#' + key + '-select').addEventListener('change', event => {
        state[key] = event.target.value;
        if (key === 'currency') state.input = state.output = '';
        changeState();
      });
    }
    $('#best-only').addEventListener('change', event => { state.best = event.target.checked; changeState(); });
    function searchRanking(event) {
      if (event.isComposing || state.query === event.target.value) return;
      state.query = event.target.value;
      changeState('replace');
    }
    $('#rank-search').addEventListener('input', searchRanking);
    $('#rank-search').addEventListener('compositionend', searchRanking);
    sortButton.addEventListener('change', event => setSort(event.target.value));
  } else sortButton.addEventListener('click', () => setSort(state.sort === 'asc' ? 'desc' : 'asc'));
  $('#reset-filters').addEventListener('click', () => { reset(); $('[data-company-filter="all"]').focus({ preventScroll: true }); });
  $('#company-multi').addEventListener('change', event => { state = filters.setMultiSelect(state, event.target.checked); changeState(); });
  $('#company-disclosure').addEventListener('click', () => { companiesExpanded = !companiesExpanded; renderCompanyDisclosure(); });
  mobileFilters.addEventListener('change', renderCompanyDisclosure);
  // Recalculate only when the available width changes, not after our height updates.
  // Fonts can change chip widths without resizing their parent.
  if ('ResizeObserver' in window) {
    let previousWidth = $('#company-filters').getBoundingClientRect().width;
    new ResizeObserver(entries => {
      const width = entries[0].contentRect.width;
      if (Math.abs(width - previousWidth) < .5) return;
      previousWidth = width;
      renderCompanyDisclosure();
    }).observe($('#company-filters'));
  } else window.addEventListener('resize', renderCompanyDisclosure);
  document.fonts?.ready.then(renderCompanyDisclosure);
  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-company-filter')) {
      state = filters.chooseCompany(state, button.dataset.companyFilter);
      changeState();
    } else if (button.hasAttribute('data-chart-year')) {
      const year = button.dataset.chartYear;
      state.year = year;
      state.month = 'all';
      changeState();
      if (button.hasAttribute('data-jump')) scrollToYear(year);
      else $('#chart-back').focus({ preventScroll: true });
    } else if (button.hasAttribute('data-chart-month')) {
      const month = button.dataset.chartMonth;
      state.month = state.month === month ? 'all' : month;
      changeState();
      $(`[data-chart-month="${month}"]`).focus({ preventScroll: true });
    } else if (button.hasAttribute('data-view')) {
      state.view = button.dataset.view;
      try { localStorage.setItem('atlas-view', state.view); } catch { /* Optional. */ }
      changeState('push', false);
    } else if (button.hasAttribute('data-remove-filter')) {
      const key = button.dataset.removeFilter;
      if (key.startsWith('company:')) state.companies.delete(key.slice(8));
      else if (key === 'year') { state.year = 'all'; state.month = 'all'; }
      else if (key === 'query') state.query = '';
      else if (key === 'best' || key === 'milestones') state[key] = false;
      else if (key === 'input' || key === 'output') state[key] = '';
      else if (['region', 'context', 'recent'].includes(key)) state[key] = 'all';
      else if (['month', 'category', 'task', 'openness'].includes(key)) state[key] = 'all';
      changeState();
      ($('#active-filters button') || $('#sort-button')).focus({ preventScroll: true });
    } else if (button.hasAttribute('data-board')) { setSort(button.dataset.board); sortButton.focus({ preventScroll: true }); }
    else if (button.hasAttribute('data-reset')) { reset(); $('#sort-button').focus(); }
    else if (button.hasAttribute('data-show-more')) showMore();
    else if (button.hasAttribute('data-show-all')) showMore(true);
  });
  document.addEventListener('atlas:entry-open', event => {
    const record = catalog.get(event.detail);
    if (record?.sections.includes(page)) revealEntry(catalog.get(record.parentKey).release.id);
  });
  window.addEventListener('hashchange', revealYearHash);
  window.addEventListener('beforeprint', () => { if (ranked(state)) return; visibleLimit = orderedEntries.length; renderTimeline(); });
  window.addEventListener('scroll', () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => { updateActiveYear(); scrollFrame = 0; });
  }, { passive: true });
  window.addEventListener('popstate', () => {
    if (stateSearch === location.search) return;
    state = readState(); stateSearch = location.search; visibleLimit = savedLimit(); render(); revealYearHash();
  });
  render();
  revealYearHash();
})();
