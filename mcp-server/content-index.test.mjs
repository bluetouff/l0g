import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { buildContentLinks, pageLinks } from '../scripts/mcp-content-links.mjs';
import { contentIndex, contentRoute, localPath } from './content-index.mjs';

const site = 'https://l0g.fr';
const page = (path, head, body) => '<!doctype html><html><head><title>Rates &amp; prices | l0g</title>' +
  '<link rel="canonical" href="' + site + path + '">' + head + '</head><body><main>' + body + '</main></body></html>';

test('extract only public canonical pages and internal reading links', () => {
  const path = '/en/atlas/oil/';
  const source = page(path, '<meta name="description" content="An atlas">', [
    '<h2>Barrels &amp; prices</h2><p>private test marker</p>',
    '<nav><a href="/en/series/menu/">menu</a></nav>',
    '<a href="/en/guides/oil/?x=1#data">Guide</a>',
    '<a href="https://l0g.fr/en/guides/oil/">Again</a>',
    '<a href="https://example.org/en/guides/oil/">External</a>',
    '<div hidden><a href="/en/tools/hidden/">hidden</a></div>',
    '<a href="/en/atlas/oil/">Self</a>',
  ].join(''));
  const entry = pageLinks(source, path, false);
  assert.deepEqual(entry.links, ['/en/guides/oil/']);
  assert.equal(entry.title, 'Rates & prices');
  assert.equal(entry.headings, 'Barrels & prices');
  assert.ok(!JSON.stringify(entry).includes('private test marker'));
  assert.equal(pageLinks(source, '/en/atlas/credit/', false), null);
  for (const meta of ['<meta name="robots" content="noindex">', '<meta http-equiv="refresh" content="5">']) {
    assert.equal(pageLinks(page(path, meta, ''), path, false), null);
  }
  for (const raw of ['//example.org/posts/topic/', '/preview/topic/', '/posts/a/b/', '/posts/%2e/', 'https://l0g.fr.example.org/posts/topic/']) {
    assert.equal(localPath(raw, site), null);
  }
  assert.equal(contentRoute('/guides/a/'.repeat(100)), null);
});

test('static index drops missing pages and unmatched language links, including incremental page names', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'l0g-links-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  await mkdir(join(dir, 'api/v1'), { recursive: true });
  const doc = { url: site + '/guides/petrole/', slug: 'petrole', title: 'Pétrole', type: 'guide', language: 'fr', canonicalId: 'guide:petrole' };
  await writeFile(join(dir, 'api/v1/search-index.json'), JSON.stringify({ documents: [doc] }));
  for (const path of ['/guides/petrole/', '/atlas/prix/']) {
    await mkdir(join(dir, path), { recursive: true });
    await writeFile(join(dir, path, 'index.html'), page(path,
      '<link rel="alternate" hreflang="en" href="/en/atlas/prices/">',
      '<a href="/guides/petrole/">Guide</a><a href="/posts/absent/">Missing</a>'));
  }
  const graph = await buildContentLinks(pathToFileURL(dir + '/'), [{ pathname: 'guides/petrole/' }, { pathname: '/atlas/prix/' }]);
  assert.equal(graph.pages.length, 2);
  assert.equal(graph.pages[1].title, undefined);
  assert.deepEqual(graph.pages[0].links, ['/guides/petrole/']);
  assert.equal(graph.pages[0].alternate, undefined);
  const a = { documents: [doc], navigation: graph };
  const b = { documents: [doc] };
  const catalog = { guides: [doc] };
  const first = contentIndex(catalog, a, site);
  assert.equal(first.connections(doc.url)[0].relation, 'linkedFrom');
  assert.equal(contentIndex(catalog, a, site), first);
  assert.deepEqual(contentIndex(catalog, b, site).connections(doc.url), []);
  assert.equal(contentIndex(catalog, a, site).connections(doc.url)[0].type, 'atlas');
  assert.equal(doc.alternateUrl, undefined);
});
