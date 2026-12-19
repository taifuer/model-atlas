const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const seo = require('../src/seo.js');
const { attributes, tags, textContent } = require('./helpers/html.cjs');

const source = fs.readFileSync(path.join(__dirname, '../src/benchmarks.html'), 'utf8');
const destinations = {
  'benchmark-aa-image': 'https://artificialanalysis.ai/image/leaderboard/text-to-image',
  'benchmark-aa-video': 'https://artificialanalysis.ai/video/leaderboard/image-to-video',
  'benchmark-mlperf': 'https://mlcommons.org/benchmarks/inference-datacenter/',
  'benchmark-artificial-analysis': 'https://artificialanalysis.ai/leaderboards/models',
  'benchmark-arena-text': 'https://arena.ai/leaderboard/chat/text',
  'benchmark-livebench': 'https://livebench.ai/',
  'benchmark-epoch-ai': 'https://epoch.ai/benchmarks',
  'benchmark-hle': 'https://www.lastexam.ai/',
  'benchmark-aa-coding-agents': 'https://artificialanalysis.ai/agents/coding-agents',
  'benchmark-terminal-bench': 'https://www.tbench.ai/',
  'benchmark-osworld': 'https://osworld-v2.xlang.ai/',
  'benchmark-aa-safety': 'https://artificialanalysis.ai/evaluations/artificial-analysis-safety-index',
  'benchmark-arena-agent': 'https://arena.ai/leaderboard/agent',
};
const groups = ['model-benchmarks', 'reasoning-benchmarks', 'coding-benchmarks', 'agent-benchmarks', 'media-benchmarks', 'hardware-benchmarks', 'safety-benchmarks'];

function field(markup, className) {
  const pattern = new RegExp('<([a-z0-9]+)\\b[^>]*\\bclass="' + className + '"[^>]*>([\\s\\S]*?)</\\1>');
  const match = pattern.exec(markup);
  assert.ok(match, className);
  return match[2];
}

for (const language of ['zh', 'en']) {
  test(language + ' benchmark edition keeps the directory, official links and published methods', async () => {
    const { renderPage } = await import('../scripts/seo.mjs');
    const html = renderPage(source, { page: 'benchmarks', language, seo });
    const cards = new Map();
    const kinds = new Set();
    const foundGroups = [];
    for (const [, group, body] of html.matchAll(/(<section\b[^>]*>)([\s\S]*?)<\/section>/g)) {
      if (attributes(group).class !== 'benchmark-group') continue;
      const { id } = attributes(group);
      foundGroups.push(id);
      assert.ok(textContent(/<h2\b[^>]*>([\s\S]*?)<\/h2>/.exec(body)[1]), id);
      const articles = [...body.matchAll(/(<article\b[^>]*>)([\s\S]*?)<\/article>/g)];
      assert.ok(articles.length, id);
      for (const [, opening, card] of articles) {
        const { id, class: className } = attributes(opening);
        assert.equal(className, 'benchmark-card', id);
        assert.ok(!cards.has(id), id);
        cards.set(id, card);
        kinds.add(textContent(field(card, 'benchmark-kind')));
        const title = /<h3\b[^>]*>([\s\S]*?)<\/h3>/.exec(card)[1];
        assert.ok(textContent(title), id);
        assert.deepEqual(tags(title, 'a').map(link => link.href), [destinations[id]], id);
        for (const link of tags(card, 'a')) {
          assert.equal(new URL(link.href).protocol, 'https:', id);
          assert.equal(link.target, '_blank', id);
          for (const token of ['noopener', 'noreferrer']) assert.ok(link.rel.split(/\s+/).includes(token), link.href);
        }
      }
    }
    assert.deepEqual(foundGroups.sort(), [...groups].sort());
    assert.deepEqual([...cards.keys()].sort(), Object.keys(destinations).sort());
    assert.deepEqual(kinds, new Set(language === 'en' ? ['Evaluation platform', 'Benchmark'] : ['评测平台', '基准测试']));
    assert.equal(textContent(field(html, 'intro-meta')), cards.size + (language === 'en' ? ' evaluations' : ' 项评测'));
    if (language === 'en') {
      const main = /<main\b[^>]*>([\s\S]*?)<\/main>/.exec(html)[1];
      assert.doesNotMatch(textContent(main.replace(/<a\b[^>]*lang="zh-CN"[^>]*>[\s\S]*?<\/a>/g, '')), /[\u3400-\u9fff]/);
    }

    const copy = (id, name) => textContent(field(cards.get('benchmark-' + id), 'benchmark-' + name));
    const resources = id => tags(field(cards.get('benchmark-' + id), 'benchmark-links'), 'a').map(link => link.href);
    assert.equal(copy('artificial-analysis', 'version'), 'Index v5.1');
    assert.match(copy('artificial-analysis', 'facts'), language === 'en' ? /nine evaluations/ : /9 项评测/);
    assert.equal(copy('aa-coding-agents', 'version'), 'v2.1');
    assert.ok(resources('aa-coding-agents').includes('https://artificialanalysis.ai/methodology/coding-agents-benchmarking'));
    for (const [id, href] of Object.entries({
      'arena-text': 'https://proceedings.mlr.press/v235/chiang24b.html',
      hle: 'https://arxiv.org/abs/2501.14249',
      osworld: 'https://arxiv.org/abs/2606.29537',
    })) {
      const link = tags(cards.get('benchmark-' + id), 'a').find(link => link.class === 'paper-link');
      assert.equal(link?.href, href, id);
      assert.match(link['aria-label'], language === 'en' ? /^Read the paper for / : /^阅读 .+ 的论文$/);
    }
    assert.match(copy('hle', 'summary'), /2,500.*HLE-Rolling.*HLE-Diamond.*1,000/);
    for (const url of [
      'https://github.com/centerforaisafety/hle/blob/main/hle-rolling-changes.txt',
      'https://www.lastexam.ai/blog/hle-diamond',
    ]) assert.ok(resources('hle').includes(url), url);
    assert.match(copy('livebench', 'scope'), language === 'en'
      ? /2 for Long Agentic, 1\.5 each for Coding and Design, and 1 for all other suites/
      : /长程智能体任务权重为 2，编程和设计各为 1\.5，其余各为 1/);
    const weights = /<a\b[^>]*href="https:\/\/livebench\.ai\/data\/20261106\/categories\.json"[^>]*>([\s\S]*?)<\/a>/.exec(cards.get('benchmark-livebench'));
    assert.ok(weights);
    assert.match(textContent(weights[1]), language === 'en' ? /Suite weights/ : /分项权重/);
    assert.equal(copy('terminal-bench', 'version'), '4.1');
    const scope = copy('terminal-bench', 'scope');
    for (const expected of ['v5.1', '4.1', '66']) assert.ok(scope.includes(expected), scope);
    const arena = cards.get('benchmark-arena-agent');
    assert.equal(textContent(/<h3\b[^>]*>([\s\S]*?)<\/h3>/.exec(arena)[1]), 'Agent Arena Index');
    assert.match(copy('arena-agent', 'facts'), language === 'en' ? /anchored/ : /锚点/);
    assert.match(copy('arena-agent', 'scope'), language === 'en' ? /index points.*Multimodal Index.*Work Index/ : /指数点.*多模态榜.*工作榜/);
    assert.deepEqual(resources('arena-agent'), ['https://arena.ai/blog/introducing-the-agent-arena-index', 'https://arena.ai/company/leaderboard-changelog']);
  });
}
