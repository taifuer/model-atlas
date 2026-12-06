const entities = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>' };

function decode(value) {
  return value.replace(/&#(x[0-9a-f]+|\d+);|&(amp|quot|apos|lt|gt);/gi, (_, number, name) => {
    if (name) return entities[name.toLowerCase()];
    const hex = number[0].toLowerCase() === 'x';
    return String.fromCodePoint(hex ? parseInt(number.slice(1), 16) : Number(number));
  });
}

function attributes(tag) {
  const result = {};
  for (const [, name, double, single] of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
    result[name.toLowerCase()] = decode(double ?? single);
  }
  return result;
}

function tags(html, name) {
  return Array.from(html.matchAll(new RegExp('<' + name + '\\b[^>]*>', 'gi')), match => attributes(match[0]));
}

function textContent(html) {
  return decode(html.replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ').trim();
}

module.exports = { decode, attributes, tags, textContent };
