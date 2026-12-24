/* Shared filtering rules. No DOM dependencies, so chart and list counts agree. */
(() => {
  'use strict';
  const normalize = value => String(value).normalize('NFKC').toLowerCase().replace(/[\s\-‐‑–—_.·/]+/g, '');
  function matchesText(record, terms) {
    if (!record || !terms.length) return false;
    const phrase = terms.join('');
    if (record.shortNames && /^[a-z]{1,2}$/.test(phrase)) return record.shortNames.includes(phrase);
    const text = record.haystack ?? record;
    return terms.every(term => text.includes(term));
  }
  // Multiple tested configurations can belong to a single timeline event.
  const scoreResults = result => result ? [result, ...(result.additionalResults || [])] : [];
  const modelBoards = ['aa', 'arena', 'agent', 't2v', 'i2v'];
  const ranked = state => modelBoards.includes(state.sort) || state.sort === 'coding';
  const videoBoard = sort => sort === 't2v' || sort === 'i2v';
  // Shared links and the menu must apply the same board-specific constraints.
  function switchSort(state, sort) {
    const next = { ...state, sort };
    if (!ranked(next)) next.best = false;
    if (videoBoard(sort)) {
      Object.assign(next, { task: 'all', category: 'all', context: 'all', currency: 'USD', input: '', output: '' });
    } else if (modelBoards.includes(sort) && !['all', 'language'].includes(next.task)) {
      next.task = 'all';
    }
    if (state.sort === 'coding' && sort !== 'coding') next.region = 'all';
    return next;
  }
  const contextSizes = { '128K': 128000, '256K': 256000, '1M': 1000000 };
  const limits = { input: ['1', '3', '10', '30'], output: ['5', '15', '40', '100'] };
  const budget = state => Boolean(state.input || state.output);
  function tokens(value) {
    if (typeof value === 'number') return value;
    const match = /^(\d+(?:\.\d+)?)([KM])$/.exec(value);
    return match ? Number(match[1]) * (match[2] === 'M' ? 1e6 : 1e3) : 0;
  }
  function create(raw, searchIndex, getEntry, facts = {}) {
    const models = Boolean(raw.organizationRegions);
    const boards = models ? modelBoards : raw.codingRegions ? ['coding'] : [];
    const primaryScore = (id, sort) => sort === 'coding' ? facts.agentEntries?.[id] : facts.scores?.[id]?.[sort];
    function score(release, sort) {
      const primary = primaryScore(release.id, sort);
      const result = release.scoreIndex ? primary?.additionalResults?.[release.scoreIndex - 1] : primary;
      if (result && Number.isFinite(result.score) && !result.archived) return result;
    }
    // A release may group several siblings. Keep the evaluated variant's rate separate.
    function pricing(release, state) {
      const prices = facts.prices?.[release.id];
      if (!prices) return;
      if (ranked(state)) {
        const variant = score(release, state.sort)?.priceVariant;
        if (variant === null) return;
        if (variant) return prices.variants.find(row => row.name === variant);
      }
      return prices.cardVariant ? prices.variants.find(row => row.name === prices.cardVariant) : prices.variants[0];
    }
    function contextLimit(release, state) {
      let variants = facts.specs?.[release.id]?.variants || [];
      // A grouped release's price chip may describe a different variant than its specification.
      if (budget(state) && !ranked(state) && facts.prices?.[release.id]?.separateContext) return 0;
      const model = ranked(state) && score(release, state.sort)?.contextVariant;
      if (model === null) return 0;
      if (model) variants = variants.filter(row => row.name === model);
      return Math.max(0, ...variants.filter(row => row.basis !== 'benchmark').map(row => tokens(row.contextTokens)));
    }
    const releases = raw.releases;
    const versions = releases.flatMap(release => [release, ...(release.history || [])]);
    const rankedRows = new Map();
    function rowsFor(sort) {
      if (!rankedRows.has(sort)) {
        const rows = versions.flatMap(release => scoreResults(primaryScore(release.id, sort))
          .map((_, scoreIndex) => scoreIndex ? { ...release, scoreIndex } : release));
        rankedRows.set(sort, rows);
      }
      return rankedRows.get(sort);
    }
    const firstYear = Math.min(...versions.map(release => Number(release.date.slice(0, 4))));
    const lastYear = Number(raw.asOf.slice(0, 4));
    const years = Array.from({ length: lastYear - firstYear + 1 }, (_, index) => String(lastYear - index));
    const knownCompanyIds = new Set((raw.allCompanies || raw.companies).map(company => company.id));
    const accessTypes = new Set(['all', 'open', 'closed']);
    if (models) accessTypes.add('planned');
    function read(search, savedView = 'detail') {
      const params = new URLSearchParams(search);
      const companies = new Set(params.getAll('companies').flatMap(value => value.split(',')).map(id => id.trim()).filter(id => knownCompanyIds.has(id)));
      const year = years.includes(params.get('year')) ? params.get('year') : 'all';
      const requestedMonth = params.get('month') || '';
      const month = year !== 'all' && /^(0[1-9]|1[0-2])$/.test(requestedMonth) && `${year}-${requestedMonth}` <= raw.asOf.slice(0, 7) ? requestedMonth : 'all';
      const sort = boards.includes(params.get('sort')) ? params.get('sort') : params.get('sort') === 'asc' ? 'asc' : 'desc';
      const regions = sort === 'coding' ? Object.values(raw.codingRegions) : Object.keys(raw.regions || {});
      return switchSort({
        companies,
        multiSelect: params.get('multi') === '1' || companies.size > 1,
        year, month,
        category: Object.hasOwn(raw.categories || {}, params.get('category')) ? params.get('category') : 'all',
        task: Object.hasOwn(raw.tasks || {}, params.get('task')) ? params.get('task') : 'all',
        openness: raw.accessFilter !== false && accessTypes.has(params.get('openness')) ? params.get('openness') : 'all',
        query: (params.get('q') || '').slice(0, 300),
        milestones: params.get('milestones') === '1',
        sort,
        best: ranked({ sort }) && params.get('best') === '1',
        region: regions.includes(params.get('region')) ? params.get('region') : 'all',
        context: models && Object.hasOwn(contextSizes, params.get('context')) ? params.get('context') : 'all',
        recent: models && ['7', '30'].includes(params.get('recent')) ? params.get('recent') : 'all',
        currency: models && params.get('currency') === 'CNY' ? 'CNY' : 'USD',
        input: models && limits.input.includes(params.get('input')) ? params.get('input') : '',
        output: models && limits.output.includes(params.get('output')) ? params.get('output') : '',
        view: ['detail', 'compact'].includes(params.get('view')) ? params.get('view') : savedView === 'compact' ? 'compact' : 'detail',
      }, sort);
    }
    function chooseCompany(state, id) {
      const companies = new Set(state.companies);
      if (id === 'all') companies.clear();
      else if (knownCompanyIds.has(id)) {
        if (!state.multiSelect) {
          companies.clear();
          companies.add(id);
        } else if (companies.has(id)) companies.delete(id);
        else companies.add(id);
      }
      return { ...state, companies };
    }
    function setMultiSelect(state, enabled) {
      const multiSelect = Boolean(enabled);
      const companies = new Set(state.companies);
      if (!multiSelect && companies.size > 1) {
        const lastSelected = [...companies].at(-1);
        companies.clear();
        companies.add(lastSelected);
      }
      return { ...state, companies, multiSelect };
    }
    // A year or company selection must count the same events as its chart or button.
    // Search can also target configurations and rollouts inside a release.
    function matches(release, state, omitted = []) {
      const ignore = key => omitted.includes(key);
      if (ranked(state) && !score(release, state.sort)) return false;
      const locations = state.sort === 'coding' ? raw.codingRegions : raw.organizationRegions;
      if (state.region && state.region !== 'all' && locations?.[release.company] !== state.region) return false;
      if (state.context && state.context !== 'all' && contextLimit(release, state) < contextSizes[state.context]) return false;
      if (state.recent && state.recent !== 'all') {
        const age = (Date.parse(raw.asOf) - Date.parse(release.date)) / 86400000;
        if (release.date.length !== 10 || age < 0 || age >= Number(state.recent)) return false;
      }
      if (budget(state)) {
        const variant = pricing(release, state);
        if (!variant || variant.currency !== state.currency || variant.archived || variant.announced) return false;
        const rate = variant.tiers[0];
        if (['input', 'output'].some(key => state[key] && (!Number.isFinite(rate?.[key]) || rate[key] > Number(state[key])))) return false;
      }
      if (!ignore('companies') && state.companies.size && !state.companies.has(release.company)) return false;
      if (!ignore('year') && state.year !== 'all' && !release.date.startsWith(state.year)) return false;
      if (!ignore('month') && state.month !== 'all' && release.date.slice(5, 7) !== state.month) return false;
      if (!ignore('category') && state.category !== 'all' && release.category !== state.category) return false;
      if (!ignore('task') && state.task && state.task !== 'all' && !release.tasks?.includes(state.task)) return false;
      if (!ignore('openness') && state.openness !== 'all' && state.openness !== release.openness?.status) return false;
      if (!ignore('milestones') && state.milestones && !release.milestone) return false;
      const query = ignore('query') ? '' : state.query.trim();
      if (!query) return true;
      const exact = query.includes(':') && getEntry?.(query.toLowerCase());
      if (exact) return release.id === exact.release.id;
      const terms = query.split(/\s+/).map(normalize).filter(Boolean);
      const record = searchIndex.get(release.id);
      if (!ranked(state)) return matchesText(record, terms);
      const measured = score(release, state.sort);
      const name = normalize(measured.model);
      // A version token in a model query must not match the date or an unrelated specification.
      if (terms.length > 1 && terms.some(term => /^\d+$/.test(term) && !name.includes(term))) return false;
      // A sibling name in the shared event text must not match a different result.
      const primary = primaryScore(release.id, state.sort);
      if (primary.additionalResults) {
        const names = scoreResults(primary).map(result => normalize(result.model));
        if (terms.some(term => !name.includes(term) && names.some(other => other.includes(term)))) return false;
      }
      // A model mentioned in a release description is not necessarily the one tested.
      // Grouped releases may reserve some aliases for editions without a published score.
      const labels = release.rankingAliases
        ? [release.id, ...release.rankingAliases, ...(record?.titles || [])].map(normalize).join('\0')
        : record?.identity;
      const identity = [name, labels, record?.organization].filter(Boolean).join('\0');
      return terms.every(term => identity.includes(term));
    }
    function matchingReleases(release, state, omitted) {
      return [release, ...(release.history || [])].filter(item => matches(item, state, omitted));
    }
    function select(state, omitted = []) {
      const expand = state.query.trim() || (state.context && state.context !== 'all') || budget(state);
      const candidates = ranked(state) ? rowsFor(state.sort) : expand ? versions : releases;
      const items = candidates.filter(release => matches(release, state, omitted));
      if (!ranked(state) || !state.best) return items;
      const top = new Map();
      for (const item of items) {
        top.set(item.company, Math.max(top.get(item.company) ?? -Infinity, score(item, state.sort).score));
      }
      return items.filter(item => score(item, state.sort).score === top.get(item.company));
    }
    function ordered(state) {
      const byDate = (a, b) => b.date.localeCompare(a.date);
      if (!ranked(state)) return select(state).sort((a, b) => state.sort === 'asc' ? -byDate(a, b) : byDate(a, b));
      return select(state).sort((a, b) => {
        const left = score(a, state.sort), right = score(b, state.sort);
        return right.score - left.score || (left.sourceRank || 0) - (right.sourceRank || 0) || byDate(a, b) || a.id.localeCompare(b.id);
      });
    }
    function annualCounts(state) {
      const counts = Object.fromEntries([...years].reverse().map(year => [year, 0]));
      select(state, ['year', 'month']).forEach(release => counts[release.date.slice(0, 4)]++);
      return Object.entries(counts).map(([year, count]) => ({ year, count }));
    }
    function monthlyCounts(state) {
      const counts = Array(12).fill(0);
      select(state, ['month']).forEach(release => {
        if (release.date.length >= 7) counts[Number(release.date.slice(5, 7)) - 1]++;
      });
      return counts.map((count, index) => {
        const month = String(index + 1).padStart(2, '0');
        return { month, count, future: `${state.year}-${month}` > raw.asOf.slice(0, 7) };
      });
    }
    function companyCounts(state) {
      const counts = Object.fromEntries([...knownCompanyIds].map(id => [id, 0]));
      select(state, ['companies']).forEach(release => counts[release.company]++);
      return counts;
    }
    function serialize(state, language) {
      const params = new URLSearchParams({ lang: language });
      if (state.companies.size) params.set('companies', [...state.companies].join(','));
      if (state.multiSelect) params.set('multi', '1');
      if (state.year !== 'all') params.set('year', state.year);
      if (state.year !== 'all' && state.month !== 'all') params.set('month', state.month);
      if (state.category !== 'all') params.set('category', state.category);
      if (state.task && state.task !== 'all') params.set('task', state.task);
      if (state.openness !== 'all') params.set('openness', state.openness);
      if (state.query) params.set('q', state.query);
      if (state.milestones) params.set('milestones', '1');
      if (state.sort !== 'desc') params.set('sort', state.sort);
      if (ranked(state) && state.best) params.set('best', '1');
      for (const key of ['context', 'region', 'recent', 'input', 'output']) {
        if (state[key] && state[key] !== 'all') params.set(key, state[key]);
      }
      if (budget(state) && state.currency === 'CNY') params.set('currency', 'CNY');
      params.set('view', state.view);
      return params.toString();
    }
    function hasFilters(state) {
      return Boolean(state.best || budget(state) || [state.context, state.region, state.recent].some(value => value && value !== 'all') || state.companies.size || state.year !== 'all' || state.category !== 'all' || (state.task && state.task !== 'all') || state.openness !== 'all' || state.query || state.milestones);
    }
    return { years, read, chooseCompany, setMultiSelect, select, ordered, score, pricing, contextLimit, matches, matchingReleases, annualCounts, monthlyCounts, companyCounts, serialize, hasFilters };
  }
  const api = { create, scoreResults, normalize, matchesText, ranked, videoBoard, switchSort, limits, tokens };
  if (typeof window !== 'undefined') window.ATLAS_FILTERS = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
