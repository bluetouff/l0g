import { readFile, writeFile } from 'node:fs/promises';
import { parse, html } from 'parse5';
import { contentRoute, localPath } from '../mcp-server/content-index.mjs';

const site = 'https://l0g.fr';
const skip = new Set(['nav', 'footer', 'script', 'style', 'noscript', 'template', 'dialog']);
const clean = text => text.replace(/\s+/g, ' ').trim();

function visibleText(node) {
  if (node.nodeName === '#text') return node.value;
  if (skip.has(node.tagName) || node.namespaceURI !== html.NS.HTML || node.attrs.some(hidden)) return '';
  return (node.childNodes || []).map(visibleText).join('');
}
function hidden(attr) {
  return attr.name === 'hidden' || (attr.name === 'aria-hidden' && attr.value === 'true');
}

// Only public head metadata, visible headings and internal main-content links.
// Never copy article bodies, external destinations, query strings or form values.
export function pageLinks(source, path, shared) {
  const route = contentRoute(path);
  if (!route) return null;
  let canonical, alternate, date, title = '', description = '';
  const headings = [];
  const links = new Set();
  const pending = [[parse(source), false, false]];
  while (pending.length) {
    const [node, inHead, inMain] = pending.pop();
    const tag = node.tagName;
    if (tag && (node.namespaceURI !== html.NS.HTML || skip.has(tag) || node.attrs.some(hidden))) continue;
    const attr = name => node.attrs.find(a => a.name === name)?.value;
    if (inHead && tag === 'link') {
      if (attr('rel') === 'canonical') canonical = attr('href');
      if (attr('rel') === 'alternate' && attr('hreflang') === (route.language === 'en' ? 'fr' : 'en')) {
        alternate = localPath(attr('href'), site);
      }
    }
    if (inHead && tag === 'meta') {
      if (/^(robots|googlebot)$/i.test(attr('name')) && /\b(noindex|none)\b/i.test(attr('content'))) return null;
      if (/^refresh$/i.test(attr('http-equiv'))) return null;
      if (attr('name') === 'description') description = clean(attr('content') || '').slice(0, 700);
      if (attr('property') === 'article:published_time') date = attr('content')?.slice(0, 10);
    }
    if (inHead && tag === 'title') title = clean(visibleText(node)).replace(/\s*\|\s*l0g(?:\.fr)?$/i, '').slice(0, 300);
    if (inMain && tag === 'a') {
      const target = localPath(attr('href'), site);
      if (target && target !== path) links.add(target);
    }
    if (!shared && inMain && tag === 'h2' && headings.length < 16) headings.push(clean(visibleText(node)));
    for (let i = (node.childNodes?.length || 0) - 1; i >= 0; i--) {
      pending.push([node.childNodes[i], inHead || tag === 'head', inMain || tag === 'main']);
    }
  }
  if (canonical !== site + path || !title) return null;
  return {
    path, alternate, links: [...links],
    ...(!shared ? { title, description, date, headings: headings.join(' ').slice(0, 1500) } : {}),
  };
}

export async function buildContentLinks(dir, pages) {
  const search = JSON.parse(await readFile(new URL('api/v1/search-index.json', dir), 'utf8'));
  const shared = new Set(search.documents.map(doc => localPath(doc.url, site)));
  const paths = new Set(pages.map(({ pathname }) => '/' + pathname.replace(/^\/|\/$/g, '') + '/').filter(contentRoute));
  const rows = new Map();
  for (const path of [...paths].sort()) {
    const source = await readFile(new URL('.' + path + 'index.html', dir), 'utf8');
    const page = pageLinks(source, path, shared.has(path));
    if (page) rows.set(path, page);
  }
  for (const page of rows.values()) {
    if (rows.get(page.alternate)?.alternate !== page.path) delete page.alternate;
    page.links = page.links.filter(path => rows.has(path) && path !== page.alternate).slice(0, 128);
  }
  if (shared.size && !rows.size) throw new Error('Empty MCP content graph');
  const graph = { version: 1, pages: [...rows.values()] };
  await writeFile(new URL('api/v1/content-links.json', dir), JSON.stringify(graph));
  return graph;
}

export default function mcpContentLinks() {
  return {
    name: 'l0g-mcp-content-links',
    hooks: {
      'astro:build:done': async ({ dir, pages, logger }) => {
        const graph = await buildContentLinks(dir, pages);
        logger.info('MCP navigation: ' + graph.pages.length + ' canonical pages');
      },
    },
  };
}
