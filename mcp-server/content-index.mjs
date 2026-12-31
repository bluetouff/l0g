// Public, single-slug routes only. A relation can never introduce another file to read.
const routes = new Map([
  ['posts', 'article'], ['en/analysis', 'article'],
  ['guides', 'guide'], ['en/guides', 'guide'],
  ['glossaire', 'glossary'], ['en/glossary', 'glossary'],
  ['methodologie', 'methodology'], ['en/methodology', 'methodology'],
  ['sources', 'source'], ['en/sources', 'source'],
  ['outils', 'tool'], ['en/tools', 'tool'],
  ['atlas', 'atlas'], ['en/atlas', 'atlas'],
  ['series', 'series'], ['en/series', 'series'],
  ['publications', 'publication'], ['en/publications', 'publication'],
  ['hebdo', 'weekly'], ['en/weekly', 'weekly'],
  ['sujet', 'topic'], ['en/subjects', 'topic'],
  ['terrain', 'fieldwork'], ['en/fieldwork', 'fieldwork'],
  ['dossiers', 'dossier'],
]);
export const contentTypes = [...new Set(routes.values())];

export function contentRoute(path) {
  if (typeof path !== 'string' || path.length > 360) return null;
  const match = /^\/((?:en\/)?[a-z]+)\/([a-z0-9][a-z0-9-]*)\/$/.exec(path);
  const type = match && routes.get(match[1]);
  if (!type) return null;
  return { type, slug: match[2], language: path.startsWith('/en/') ? 'en' : 'fr' };
}

export function localPath(value, site) {
  if (typeof value !== 'string' || value.length > 512) return null;
  // Do not let a URL parser normalise dot segments or escaped separators into a match.
  const path = value.startsWith(site + '/') ? value.slice(site.length) : value;
  const clean = path.split(/[?#]/, 1)[0];
  const route = clean.endsWith('/') ? clean : clean + '/';
  return contentRoute(route) ? route : null;
}

const indexes = new WeakMap();

// Store identifiers and references, never a second copy of article bodies.
export function contentIndex(catalog, search, site) {
  const cached = indexes.get(catalog);
  if (cached?.search === search && cached.site === site) return cached.index;
  const pages = new Map();
  const bySlug = new Map();
  const outgoing = new Map();
  const incoming = new Map();
  const extra = [];
  function register(path, record) {
    if (pages.has(path)) return;
    pages.set(path, record);
    if (!bySlug.has(record.slug)) bySlug.set(record.slug, []);
    bySlug.get(record.slug).push(record);
  }
  for (const [type, records] of [['article', catalog.articles], ['guide', catalog.guides]]) {
    for (const item of records || []) {
      const path = localPath(item.url, site);
      const route = contentRoute(path);
      if (route?.type === type && route.slug === item.slug && route.language === (item.language || 'fr')) {
        register(path, { ...item, ...route, url: site + path });
      }
    }
  }
  for (const doc of search?.documents || []) {
    const path = localPath(doc.url, site);
    const route = contentRoute(path);
    if (route && route.type === doc.type && route.language === doc.language && route.slug === doc.slug) {
      register(path, { ...doc, url: site + path });
    }
  }
  const graph = search?.navigation;
  const rows = graph?.version === 1 && Array.isArray(graph.pages) ? graph.pages : [];
  for (const row of rows) {
    const path = row?.path;
    const route = contentRoute(path);
    if (!route || pages.has(path) || ['article', 'guide'].includes(route.type)) continue;
    if (typeof row.title !== 'string' || !row.title || typeof row.description !== 'string') continue;
    const record = {
      ...route, url: site + path, title: row.title.slice(0, 300),
      description: row.description.slice(0, 700), text: typeof row.headings === 'string' ? row.headings.slice(0, 1500) : '',
      date: typeof row.date === 'string' && /^\d{4}-\d\d-\d\d$/.test(row.date) ? row.date : null,
      canonicalId: route.type + ':' + route.slug,
    };
    register(path, record);
    extra.push(record);
  }
  const alternates = new Map();
  for (const row of rows) {
    const source = pages.get(row?.path);
    if (!source) continue;
    const other = pages.get(row.alternate);
    if (other && other.type === source.type && other.language !== source.language) alternates.set(source, other);
    const targets = new Set();
    if (Array.isArray(row.links)) for (const path of row.links.slice(0, 128)) {
      const target = pages.get(path);
      if (!target || target === source || targets.has(target) || source.language !== target.language) continue;
      targets.add(target);
      if (!incoming.has(target)) incoming.set(target, []);
      incoming.get(target).push(source);
    }
    outgoing.set(source, [...targets]);
  }
  for (const record of pages.values()) {
    const counterpart = pages.get(localPath(record.alternateUrl, site)) || alternates.get(record);
    if (counterpart && counterpart.type === record.type && counterpart.language !== record.language
      && (alternates.get(counterpart) === record || counterpart.canonicalId === record.canonicalId)) {
      record.alternateUrl = counterpart.url;
      if (record.language === 'en') record.canonicalId = counterpart.canonicalId;
    } else {
      delete record.alternateUrl;
    }
  }

  function resolve(value, type, language) {
    const path = localPath(value, site);
    // The SDK can pass the URI query along with a resource template's slug.
    const slug = typeof value === 'string' ? value.split(/[?#]/, 1)[0] : '';
    const matches = (path ? [pages.get(path)] : bySlug.get(slug) || [])
      .filter(record => record && (!type || record.type === type) && (!language || record.language === language));
    // Preserve the historic priority for bare article/guide slugs. URLs always select an exact route.
    const preferred = matches.filter(record => record.language === 'fr');
    const pool = preferred.length ? preferred : matches;
    return pool.find(r => r.type === 'article') || pool.find(r => r.type === 'guide') || (pool.length === 1 ? pool[0] : null);
  }

  function connections(url, limit = 8) {
    const source = pages.get(localPath(url, site));
    if (!source || !limit) return [];
    const result = [];
    const seen = new Set([source]);
    const add = (record, relation) => {
      if (!record || seen.has(record) || result.length >= limit) return;
      seen.add(record);
      const { type, language, title, url, slug, canonicalId, translationStatus } = record;
      result.push({ relation, type, language, title, url, slug, canonicalId, translationStatus });
    };
    add(pages.get(localPath(source.alternateUrl, site)), 'translation');
    // Give each family a slot before filling the remaining places in editorial order.
    const kinds = new Set();
    const forward = outgoing.get(source) || [];
    const back = incoming.get(source) || [];
    for (const diverse of [true, false]) {
      for (const [records, relation] of [[forward, 'linksTo'], [back, 'linkedFrom']]) {
        for (const target of records) {
          if (result.length >= limit) return result;
          if (diverse && kinds.has(target.type)) continue;
          kinds.add(target.type);
          add(target, relation);
        }
      }
    }
    return result;
  }
  const index = { resolve, connections, extra };
  indexes.set(catalog, { site, search, index });
  return index;
}
