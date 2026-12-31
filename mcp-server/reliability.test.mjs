import test from 'node:test';
import assert from 'node:assert/strict';
import { createHook } from 'node:async_hooks';
import { mkdtemp, mkdir, rename, rm, symlink, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { Readable } from 'node:stream';
import { buildServer, readMcpBody, withLiveRisk } from './server.mjs';
import { readBlackBox, readFrames, readSearchIndex, readSignalHistory } from './surface-reader.mjs';
import { classifyMcpFailure } from './usage-telemetry.mjs';

test('body limits count bytes across chunks, preserve UTF-8 and leave room for an HTTP error', async () => {
  const text = JSON.stringify({ value: 'é'.repeat(1200) });
  const bytes = Buffer.from(text);
  const parts = [bytes.subarray(0, 11), bytes.subarray(11, 1500), bytes.subarray(1500)];
  assert.equal(await readMcpBody(Readable.from(parts), bytes.length), text);
  const stream = Readable.from(parts);
  assert.equal(await readMcpBody(stream, bytes.length - 1), null);
  assert.equal(stream.destroyed, false);
  stream.destroy();
  await assert.rejects(readMcpBody(Readable.from([Buffer.from([0xc3])]), 1), TypeError);
});

async function withClient(t, surface = 'compact', overrides = {}) {
  const dataDir = await mkdtemp(join(tmpdir(), 'l0g-mcp-reliability-'));
  const record = { slug: 'test-article', language: 'en', canonicalId: 'article:test-article', type: 'article', url: 'https://l0g.fr/en/analysis/test-article/', title: 'Risk evidence', date: '2026-10-01' };
  await mkdir(join(dataDir, 'en/analysis/test-article'), { recursive: true });
  const text = 'Risk evidence. '.repeat(200) + ' Sources ' + 'Reference material. '.repeat(200);
  await writeFile(join(dataDir, 'en/analysis/test-article/index.html'), `<article><h1>Risk evidence</h1><div class="prose">${text}</div></article>`);
  const data = {
    dataDir, agent: {}, openapi: {},
    catalog: { articles: [record, { ...record, slug: 'missing', url: 'https://l0g.fr/en/analysis/missing/' }], guides: [] },
    searchIndex: { documents: [{ ...record, text, description: 'Risk evidence' }] },
    claims: { claims: [] }, sources: { primarySources: [] },
    freshness: { generated: '2026-10-08T00:00:00Z', corpus: {}, signalFreshness: [] },
    integrity: {}, changes: {}, evidenceGraph: { nodes: [], edges: [] },
    ...overrides,
  };
  const server = buildServer(data, { surface });
  const client = new Client({ name: 'l0g-reliability-test', version: '1.0.0' });
  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
  await server.connect(serverTransport);
  await client.connect(clientTransport);
  t.after(async () => { await client.close(); await server.close(); await rm(dataDir, { recursive: true, force: true }); });
  return { client, record, text, dataDir };
}

for (const surface of ['compact', 'full']) {
  test(surface + ': follow search results, translations, forward and reverse links without attributing evidence', async t => {
    const term = { type: 'glossary', slug: 'duration', canonicalId: 'glossary:duration', language: 'fr',
      url: 'https://l0g.fr/glossaire/duration/', title: 'Duration', description: 'Durée', text: 'obligations' };
    const analysis = { type: 'article', slug: 'duration', canonicalId: 'article:duration', language: 'en',
      url: 'https://l0g.fr/en/analysis/duration/', title: 'Bond duration', description: 'Sensitivity', text: 'Bond duration' };
    const pages = [
      { path: '/glossaire/duration/', alternate: '/en/glossary/duration/', links: [] },
      { path: '/en/glossary/duration/', alternate: '/glossaire/duration/', title: 'Duration', description: 'Bond sensitivity',
        links: ['/en/tools/duration/', '/en/tools/duration/', '/en/tools/absent/', '/en/glossary/duration/'] },
      { path: '/en/tools/duration/', title: 'Duration calculator', description: 'Illustration', links: [] },
      { path: '/en/analysis/duration/', links: ['/en/glossary/duration/'] },
      { path: '/private/duration/', title: 'Hidden', description: 'Hidden', links: [] },
    ];
    const { client, dataDir } = await withClient(t, surface, {
      catalog: { articles: [analysis] },
      searchIndex: { documents: [term, analysis], navigation: { version: 1, pages } },
      claims: { claims: [{ articleSlug: 'duration', references: [{ label: 'Article only', href: 'https://example.org/' }] }] },
    });
    for (const page of pages.slice(0, 4)) {
      const dir = join(dataDir, page.path);
      await mkdir(dir, { recursive: true });
      await writeFile(join(dir, 'index.html'), '<main><article><h1>Duration</h1><p>Visible</p><script>hidden</script><nav>hidden</nav><div hidden>hidden</div></article></main>');
    }
    const search = args => client.callTool({ name: surface === 'compact' ? 'search_l0g' : 'search_content', arguments: args });
    const read = args => client.callTool({ name: surface === 'compact' ? 'get_document' : 'get_article', arguments: args });
    const result = await search({ query: 'duration', language: 'en', type: 'glossary', limit: 1 });
    assert.equal(result.structuredContent.count, 1);
    const [hit] = result.structuredContent.results;
    assert.equal(hit.alternateUrl, term.url);
    assert.equal(hit.slug, 'duration');
    const page = await read({ slug: hit.url });
    assert.equal(page.structuredContent.type, 'glossary');
    assert.match(page.structuredContent.text, /Visible/);
    assert.doesNotMatch(page.structuredContent.text, /hidden/);
    assert.deepEqual(page.structuredContent.references, []);
    const links = page.structuredContent.connections;
    assert.deepEqual(links.map(item => item.relation), ['translation', 'linksTo', 'linkedFrom']);
    assert.deepEqual(links.map(item => item.type), ['glossary', 'tool', 'article']);
    for (const item of links) {
      assert.ok(page.content.some(block => block.type === 'resource_link' && block.uri === item.url));
      const next = await read({ slug: item.url, connectionLimit: 0 });
      assert.notEqual(next.isError, true);
      assert.equal(next.structuredContent.url, item.url);
      assert.deepEqual(next.structuredContent.connections, []);
    }
    assert.equal((await read({ slug: 'duration', type: 'glossary', language: 'en', connectionLimit: 1 })).structuredContent.connections.length, 1);
    for (const slug of ['https://example.org/en/glossary/duration/', '/private/duration/', '/en/tools/absent/']) {
      assert.equal((await read({ slug })).structuredContent.errorCode, 'document_not_found');
    }
    assert.equal((await read({ slug: hit.url, language: 'fr' })).isError, true);
    assert.equal((await read({ slug: hit.url, type: 'article' })).isError, true);
    assert.equal((await read({ slug: hit.url, connectionLimit: 13 })).isError, true);
    assert.equal((await search({ query: 'hidden' })).structuredContent.count, 0);
  });
}

test('document reads stay inside the immutable public directory and errors omit local paths', async t => {
  const { client, record, dataDir } = await withClient(t);
  const target = join(dataDir, 'en/analysis/test-article/index.html');
  await rename(target, join(dataDir, 'side-file'));
  await symlink(join(dataDir, 'side-file'), target);
  const result = await client.callTool({ name: 'get_document', arguments: { slug: record.url } });
  assert.equal(result.isError, true);
  assert.ok(!JSON.stringify(result).includes(dataDir));
  assert.equal(result.structuredContent.text, undefined);
});

test('filter on actual publication dates before ranking and do not infer missing dates', async t => {
  const documents = Array.from({ length: 14 }, (_, i) => ({
    type: 'article', slug: 'page-' + i, url: 'https://l0g.fr/posts/page-' + i + '/', language: 'fr',
    title: i === 13 ? 'Archives' : 'Obligations privées', description: 'Obligations privées', text: 'financement',
    date: i === 10 ? null : i >= 11 ? '2026-01-01' : '2026-09-01',
    updated: i === 11 ? '2026-10-01' : null,
  }));
  const { client } = await withClient(t, 'compact', { searchIndex: { documents } });
  const result = await client.callTool({ name: 'build_research_pack', arguments: {
    query: 'Les obligations privées', language: 'fr', asOf: '2026-03-01', limit: 2,
  } });
  assert.deepEqual(result.structuredContent.documents.map(doc => doc.slug), ['page-12', 'page-13']);
  assert.ok(result.structuredContent.documents.every(doc => !doc.connections));
});

test('short acronyms require word boundaries and repeated words cannot inflate evidence coverage', async t => {
  const documents = ['Capital social', 'IA et énergie'].map((title, i) => ({
    type: 'guide', language: 'fr', slug: 'guide-' + i, title, url: 'https://l0g.fr/guides/guide-' + i + '/',
  }));
  const { client } = await withClient(t, 'compact', { searchIndex: { documents } });
  const search = query => client.callTool({ name: 'search_l0g', arguments: { query, language: 'fr' } });
  const { results } = (await search('IA')).structuredContent;
  assert.deepEqual(results.map(item => item.slug), ['guide-1']);
  assert.deepEqual((await search('ia IA')).structuredContent.results, results);
  assert.equal((await search('énergie')).structuredContent.results[0].slug, 'guide-1');
});

test('a research pack does not silently drop a requested year or match it inside a larger number', async t => {
  const documents = ['2024', '20250', '2025'].map((year, i) => ({
    type: 'guide', language: 'fr', slug: 'guide-' + i, title: 'Inflation des prix ' + year,
    url: 'https://l0g.fr/guides/guide-' + i + '/', canonicalId: 'guide:' + i,
  }));
  const { client } = await withClient(t, 'compact', { searchIndex: { documents } });
  const pack = year => client.callTool({ name: 'build_research_pack', arguments: {
    query: 'Inflation des prix ' + year, language: 'fr',
  } });
  assert.deepEqual((await pack('2025')).structuredContent.documents.map(doc => doc.slug), ['guide-2']);
  assert.deepEqual((await pack('2023')).structuredContent.documents, []);
});

test('resource templates accept a slug with a pagination query', async t => {
  const { client } = await withClient(t, 'full');
  const page = await client.readResource({ uri: 'l0g://en/articles/test-article?section=sources&limit=1000' });
  const data = JSON.parse(page.contents[0].text);
  assert.equal(data.section, 'sources');
  assert.equal(data.length, 1000);
  assert.ok(data.nextCursor);
});

test('search caches remain bound to the release directory when a catalog object is reused', async t => {
  const catalog = { articles: [{ slug: 'test-article', language: 'fr', type: 'article', url: 'https://l0g.fr/posts/test-article/', title: 'Synthetic evidence' }], guides: [] };
  const first = await withClient(t, 'compact', { catalog, searchIndex: {} });
  const second = await withClient(t, 'compact', { catalog, searchIndex: {} });
  for (const [fixture, text] of [[first, 'Atlas'], [second, 'Borealis']]) {
    await mkdir(join(fixture.dataDir, 'posts/test-article'), { recursive: true });
    await writeFile(join(fixture.dataDir, 'posts/test-article/index.html'), `<article><h1>${text} fixture</h1><div class="prose">${text} fixture evidence.</div></article>`);
  }
  const search = client => client.callTool({ name: 'search_l0g', arguments: { query: 'Borealis', language: 'fr', limit: 2 } });
  assert.equal((await search(first.client)).structuredContent.results.length, 0);
  assert.equal((await search(second.client)).structuredContent.results[0].url, 'https://l0g.fr/posts/test-article/');
  assert.equal((await search(first.client)).structuredContent.results.length, 0);
});

test('HTML fallback search and reading keep their heading and body priorities', async t => {
  const record = {
    slug: 'test-article', language: 'fr', type: 'article',
    url: 'https://l0g.fr/posts/test-article/', title: 'Catalog title',
  };
  const { client, dataDir } = await withClient(t, 'compact', {
    catalog: { articles: [record], guides: [] }, searchIndex: {},
  });
  const dir = join(dataDir, 'posts/test-article');
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'index.html'), `
    <!doctype html>
    <title>Metadata title</title>
    <h1>Page heading</h1>
    <article>
      <svg><foreignObject><h1>Figure heading</h1></foreignObject></svg>
      <h1>Credit &amp; rates</h1>
      <p class="prose-summary">Unselected summary</p>
      <div class="content\tprose"><p>Obligations&nbsp;&amp; <strong>dettes</strong> &amp;lt; 5</p></div>
      <div data-pagefind-body>Indexed yield &amp; duration<template> glossary definition</template></div>
    </article>
  `);

  const read = await client.callTool({ name: 'get_document', arguments: { slug: record.url } });
  assert.notEqual(read.isError, true);
  assert.equal(read.structuredContent.title, 'Credit & rates');
  assert.equal(read.structuredContent.text, 'Obligations & dettes &lt; 5');

  const search = await client.callTool({
    name: 'search_l0g',
    arguments: { query: 'duration', language: 'fr', limit: 2 },
  });
  assert.notEqual(search.isError, true);
  assert.equal(search.structuredContent.results.length, 1);
  assert.equal(search.structuredContent.results[0].title, 'Credit & rates');
  assert.equal(search.structuredContent.results[0].excerpt, 'Indexed yield & duration glossary definition');
});

for (const surface of ['compact', 'full']) {
  const tool = surface === 'compact' ? 'get_document' : 'get_article';
  test(`${tool}: head and sources cursors advance instead of repeating the first page`, async (t) => {
    const { client, record } = await withClient(t, surface);
    for (const section of ['head', 'sources']) {
      const first = await client.callTool({ name: tool, arguments: { slug: record.url, section, limit: 1000 } });
      assert.notEqual(first.isError, true);
      assert.ok(first.structuredContent.hasMore);
      const next = await client.callTool({ name: tool, arguments: { slug: record.url, cursor: first.structuredContent.nextCursor } });
      assert.notEqual(next.isError, true);
      assert.equal(next.structuredContent.offset, first.structuredContent.nextOffset);
      assert.ok(next.structuredContent.offset > first.structuredContent.offset);
    }
  });
  test(`${tool}: pagination exhausts without overlap, omission or a repeated cursor`, async (t) => {
    const { client, record, text } = await withClient(t, surface);
    const expected = text.replace(/\s+/g, ' ').trim();
    for (const section of ['body', 'head', 'sources']) {
      let result = await client.callTool({ name: tool, arguments: { slug: record.url, section, limit: 1000 } });
      const start = result.structuredContent.offset;
      const chunks = [];
      const cursors = new Set();
      while (true) {
        assert.notEqual(result.isError, true);
        const page = result.structuredContent;
        chunks.push(page.text);
        if (!page.hasMore) {
          assert.equal(page.nextCursor, null);
          assert.equal(page.nextOffset, null);
          assert.equal(page.offset + page.textChars, page.totalChars);
          break;
        }
        assert.equal(cursors.has(page.nextCursor), false);
        cursors.add(page.nextCursor);
        assert.ok(cursors.size <= 10, 'finite fixture pagination must terminate');
        result = await client.callTool({ name: tool, arguments: { slug: record.url, cursor: page.nextCursor } });
        assert.equal(result.structuredContent.offset, page.offset + page.textChars);
      }
      assert.equal(chunks.join(''), expected.slice(start));
    }
    const exhausted = await client.callTool({ name: tool, arguments: { slug: record.url, offset: expected.length } });
    assert.notEqual(exhausted.isError, true);
    assert.equal(exhausted.structuredContent.text, '');
    assert.equal(exhausted.structuredContent.hasMore, false);
    assert.equal(exhausted.structuredContent.nextCursor, null);
  });
  test(`${tool}: invalid cursors, unknown documents and unavailable files remain distinct failures`, async (t) => {
    const { client, record, dataDir } = await withClient(t, surface);
    const invalidCursors = ['not-a-cursor', Buffer.from(JSON.stringify({ offset: -1, limit: 1000, section: 'body' })).toString('base64url'), Buffer.from(JSON.stringify({ offset: 0, limit: 1000, section: 'bad' })).toString('base64url')];
    for (const cursor of invalidCursors) {
      const result = await client.callTool({ name: tool, arguments: { slug: record.url, cursor } });
      assert.equal(result.isError, true);
      assert.equal(result.structuredContent.errorCode, 'invalid_cursor');
    }
    for (const [slug, code] of [['unknown', 'document_not_found'], ['missing', 'content_unavailable']]) {
      const result = await client.callTool({ name: tool, arguments: { slug, language: 'en' } });
      assert.equal(result.isError, true);
      assert.equal(result.structuredContent.errorCode, code);
      assert.equal(JSON.stringify(result).includes(dataDir), false);
    }
    const invalidArgs = await client.callTool({ name: tool, arguments: { slug: record.slug, limit: 10 } });
    assert.equal(invalidArgs.isError, true);
    assert.equal(classifyMcpFailure({ statusCode: 200, payload: { result: invalidArgs } }), 'invalid_arguments');
  });
}

test('research packs reject impossible dates and empty terms without hiding errors', async (t) => {
  const { client } = await withClient(t);
  for (const asOf of ['2026-02-30', '2025-02-29', '2026-13-01', 'not-a-date']) {
    const result = await client.callTool({ name: 'build_research_pack', arguments: { query: 'risk evidence', language: 'en', asOf } });
    assert.equal(result.isError, true);
    assert.equal(result.structuredContent.errorCode, 'invalid_date');
  }
  const empty = await client.callTool({ name: 'build_research_pack', arguments: { query: '   ', language: 'en' } });
  assert.equal(empty.isError, true);
  assert.equal(empty.structuredContent.errorCode, 'invalid_arguments');
  const valid = await client.callTool({ name: 'build_research_pack', arguments: { query: 'risk evidence', language: 'en', asOf: '2026-10-08' } });
  assert.notEqual(valid.isError, true);
  assert.equal(valid.structuredContent.documents.length, 1);
  const unknown = await client.callTool({ name: 'private-unknown-tool', arguments: {} });
  assert.equal(unknown.isError, true);
  assert.equal(classifyMcpFailure({ statusCode: 200, payload: { result: unknown } }), 'tool_unavailable');
});

const openapiFixture = {
  openapi: '3.1.0',
  info: { title: 'Public test contract', version: '1.0.0' },
  servers: [{ url: 'https://l0g.fr' }],
  paths: {
    '/api/v1/claims.json': {
      parameters: [{ name: 'language', in: 'query', schema: { type: 'string' } }],
      get: { summary: 'Read claims', responses: { 200: { description: 'Claims' } } },
      head: { description: 'Read claim headers', responses: { 200: { description: 'Headers' } } },
      servers: [{ url: 'https://l0g.fr' }],
      'x-internal-note': 'Public extension metadata',
    },
    '/api/v1/freshness.json': {
      summary: 'Freshness of public data',
      get: { summary: 'Read freshness', responses: { 200: { description: 'Freshness' } } },
    },
  },
  components: { schemas: { Claim: { type: 'object' } } },
};

test('OpenAPI summary, exact path and full modes preserve the public contract', async (t) => {
  const { client } = await withClient(t, 'full', { openapi: openapiFixture });
  const summary = await client.callTool({ name: 'get_openapi_schema', arguments: {} });
  assert.notEqual(summary.isError, true);
  assert.equal(summary.structuredContent.pathCount, 2);
  assert.deepEqual(summary.structuredContent.schemas, ['Claim']);
  assert.deepEqual(summary.structuredContent.paths, [
    { path: '/api/v1/claims.json', methods: ['GET', 'HEAD'], summary: 'Read claims' },
    { path: '/api/v1/freshness.json', methods: ['GET'], summary: 'Freshness of public data' },
  ]);
  const targeted = await client.callTool({ name: 'get_openapi_schema', arguments: { mode: 'path', path: ' /api/v1/claims.json ' } });
  assert.notEqual(targeted.isError, true);
  assert.deepEqual(targeted.structuredContent.paths, [summary.structuredContent.paths[0]]);
  assert.equal(targeted.structuredContent.pathCount, 2);
  const full = await client.callTool({ name: 'get_openapi_schema', arguments: { mode: 'full' } });
  assert.notEqual(full.isError, true);
  assert.deepEqual(full.structuredContent, openapiFixture);
});

test('OpenAPI invalid or unknown paths stay recoverable argument errors', async (t) => {
  const { client, dataDir } = await withClient(t, 'full', { openapi: openapiFixture });
  for (const path of [undefined, '', '   ', 'api/v1/claims.json', 'https://l0g.fr/api/v1/claims.json', '/api/v1/unknown.json', '/api/v1/claims.json?language=en']) {
    const result = await client.callTool({ name: 'get_openapi_schema', arguments: { mode: 'path', ...(path === undefined ? {} : { path }) } });
    assert.equal(result.isError, true);
    assert.equal(result.structuredContent.errorCode, 'invalid_arguments');
    assert.equal(classifyMcpFailure({ statusCode: 200, payload: { result } }), 'invalid_arguments');
    assert.ok(result.structuredContent.nextAction);
    assert.equal(JSON.stringify(result).includes(dataDir), false);
  }
  const recovered = await client.callTool({ name: 'get_openapi_schema', arguments: { mode: 'path', path: '/api/v1/claims.json' } });
  assert.notEqual(recovered.isError, true);
  assert.equal(recovered.structuredContent.paths[0].path, '/api/v1/claims.json');
  const invalidMode = await client.callTool({ name: 'get_openapi_schema', arguments: { mode: 'unknown' } });
  assert.equal(invalidMode.isError, true);
  assert.equal(classifyMcpFailure({ statusCode: 200, payload: { result: invalidMode } }), 'invalid_arguments');
});

const energyFixture = {
  sourceStatus: 'ok', qualityStatus: 'nominal', coverageStatus: 'complete',
  timelinessStatus: 'fresh', missing: [], backtestUsable: true, fallbackUsed: false,
  value: 47, rawValue: 47, observedAt: '2026-12-16T19:30:00.000Z',
  sourcePublishedAt: '2026-12-16T19:46:06.000Z', retrievedAt: '2026-12-16T20:02:55.000Z',
  componentDates: { brent: '2026-12-08', wti: '2026-12-08', elec_fr: '2026-12-16T19:30:00.000Z' },
};

async function readEnergy(t, overrides, surface = 'compact') {
  const energie = { ...energyFixture, ...overrides };
  const { client, dataDir } = await withClient(t, surface, { risk: { indices: { energie } } });
  const result = await client.callTool(surface === 'compact'
    ? { name: 'get_risk_state', arguments: { mode: 'current' } }
    : { name: 'get_risk_indices', arguments: {} });
  assert.notEqual(result.isError, true);
  assert.equal(JSON.stringify(result).includes(dataDir), false);
  return { client, signal: result.structuredContent.indices.energie, summary: result.content[0].text };
}

function assertWithheld(signal) {
  assert.equal(signal.availabilityStatus, 'unavailable');
  assert.equal(signal.value, null);
  assert.equal(signal.rawValue, null);
  assert.equal(signal.backtestUsable, false);
  assert.ok(signal.availabilityReasons.length);
}

test('dated official delays preserve the last publication across both MCP tools and the instrument resource', async t => {
  for (const surface of ['compact', 'full']) {
    const { client, signal, summary } = await readEnergy(t, {
      qualityStatus: 'official-delayed',
      // Old snapshots set the producer fallback flag for a publication delay.
      fallbackUsed: surface === 'full',
      fallbackLayer: surface === 'full' ? 'producer' : null,
      fallbackReason: surface === 'full' ? 'Brent et WTI utilisent le spot quotidien EIA officiel différé.' : null,
    }, surface);
    assertWithheld(signal);
    assert.deepEqual(signal.availabilityReasons, ['official-delayed']);
    assert.equal(signal.qualityStatus, 'official-delayed');
    assert.equal(signal.fallbackUsed, false);
    if (surface === 'full') {
      assert.equal(signal.fallbackReason, null);
      assert.match(signal.warnings[0], /EIA/);
    }
    assert.deepEqual(signal.missing, []);
    assert.equal(signal.lastKnownValue, energyFixture.value);
    assert.equal(signal.lastKnownObservedAt, energyFixture.observedAt);
    assert.equal(signal.lastKnownPublishedAt, energyFixture.sourcePublishedAt);
    assert.deepEqual(signal.componentDates, energyFixture.componentDates);
    assert.match(summary, /différé officiel.*47\/100/);
    assert.ok(summary.includes(energyFixture.observedAt));
    assert.match(summary, /Brent du 2026-12-08, WTI du 2026-12-08/);
    assert.ok(summary.includes(energyFixture.sourcePublishedAt));
    if (surface === 'full') {
      const resource = await client.readResource({ uri: 'l0g://signals/energie/current' });
      assert.deepEqual(JSON.parse(resource.contents[0].text).current, signal);
    }
  }
});

test('technical and coverage failures stay ineligible with accurate missing fields', async t => {
  for (const [overrides, reason] of [
    [{ sourceStatus: 'failed' }, 'source-unavailable'],
    [{ qualityStatus: 'degraded', fallbackUsed: true }, 'fallback'],
    [{ cacheUsed: true, qualityStatus: 'official-delayed' }, 'fallback'],
    [{ fallbackUsed: true, fallbackLayer: 'producer', qualityStatus: 'official-delayed' }, 'fallback'],
    [{ timelinessStatus: 'stale' }, 'stale'],
    [{ timelinessStatus: null }, 'unknown-timeliness'],
    [{ missing: ['brent'] }, 'incomplete-coverage'],
    [{ missing: undefined }, 'incomplete-coverage'],
    [{ backtestUsable: false }, 'backtest-ineligible'],
    [{ value: null }, 'missing-value'],
  ]) {
    const { signal, summary } = await readEnergy(t, overrides);
    assertWithheld(signal);
    assert.ok(signal.availabilityReasons.includes(reason));
    if (overrides.fallbackUsed) assert.equal(signal.fallbackUsed, true);
    assert.deepEqual(signal.missing, overrides.missing ?? []);
    assert.doesNotMatch(summary, /différé officiel/);
    if (overrides.value === null) {
      assert.equal(signal.lastKnownValue, null);
      assert.equal(signal.lastKnownObservedAt, null);
      assert.equal(signal.lastKnownPublishedAt, null);
    }
  }
});

test('observation and publication dates never default to retrieval time', async t => {
  const conflict = await readEnergy(t, { missing: ['observedAt'] });
  assertWithheld(conflict.signal);
  assert.deepEqual(conflict.signal.missing, []);
  assert.ok(conflict.signal.availabilityReasons.includes('incomplete-coverage'));
  for (const observedAt of [null, '2026-02-31T12:00:00Z', 'invalid']) {
    const { signal } = await readEnergy(t, { observedAt, sourcePublishedAt: null, missing: ['brent'] });
    assertWithheld(signal);
    assert.equal(signal.observedAt, null);
    assert.equal(signal.lastKnownObservedAt, null);
    assert.equal(signal.lastKnownPublishedAt, null);
    assert.deepEqual(signal.missing, ['brent', 'observedAt']);
    assert.ok(signal.availabilityReasons.includes('undated-observation'));
  }
});

test('a nominal zero is a valid current score', async t => {
  const { signal } = await readEnergy(t, { value: 0, rawValue: 0 });
  assert.equal(signal.availabilityStatus, 'available');
  assert.deepEqual(signal.availabilityReasons, []);
  assert.equal(signal.value, 0);
  assert.equal(signal.backtestUsable, true);
});

async function liveFixture(t) {
  const directory = await mkdtemp(join(tmpdir(), 'l0g-current-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const snapshot = '2026-12-16T20:02:55Z';
  const now = Date.parse(snapshot) + 10_000;
  const published = { ...energyFixture, key: 'energie', staleAfter: 'PT6H',
    observedAtMethod: 'latest-component-observation', lastAttemptAt: snapshot, lastSuccessAt: snapshot,
    observationWindow: { oldest: energyFixture.observedAt, latest: energyFixture.observedAt } };
  for (const key of ['coverageStatus', 'missing', 'backtestUsable']) delete published[key];
  const api = { version: '2', staleAfter: 'PT30M', status: 'ok', snapshot, generated: '2026-12-16T20:02:58Z',
    indices: { energie: published }, confluence: { generated: snapshot, filingEvents: { cursor: 9 } } };
  const details = { ...api.confluence, sourceStatus: 'ok', fallbackUsed: false, items: [{ ticker: 'TEST' }] };
  const old = { ...energyFixture, value: 99 };
  const corpus = { risk: { snapshot: 'old', indices: { energie: old } },
    debtRisk: { signal: { ...old, key: 'debt' } }, signalHistory: { current: { us: old } },
    freshness: { generated: '2026-12-01T10:00:00Z' } };
  const publish = async (value, name = 'api-risk.json') => {
    await writeFile(join(directory, 'pending'), JSON.stringify(value));
    await rename(join(directory, 'pending'), join(directory, name));
  };
  await publish(api);
  await publish(details, 'confluence.json');
  return { directory, api, now, publish, details, read: (at = now) => withLiveRisk(corpus, directory, at) };
}

test('one static release tracks atomic risk updates on compact, full and resource views', async t => {
  const { api, publish, read, details } = await liveFixture(t);
  const live = await read();
  const { client } = await withClient(t, 'compact', live);
  const first = (await client.callTool({ name: 'get_risk_state', arguments: { mode: 'current' } })).structuredContent;
  assert.equal(first.asOf, api.snapshot);
  assert.equal(first.freshness.generated, api.generated);
  assert.equal(first.indices.energie.value, 47);
  assert.equal(first.confluence.filingEvents.cursor, 9);
  assertWithheld(first.indices.debt);
  assertWithheld(first.indices.us);
  assert.equal(live.confluence.items[0].ticker, 'TEST');
  api.indices.energie.value = 0;
  api.confluence.filingEvents.cursor++;
  await publish(api);
  const next = await read();
  assert.equal(next.confluence, null);
  assert.equal(live.risk.indices.energie.value, 47);
  const full = (await withClient(t, 'full', next)).client;
  const result = await full.callTool({ name: 'get_risk_indices', arguments: {} });
  assert.equal(result.structuredContent.indices.energie.value, 0);
  assert.equal(result.structuredContent.confluence.filingEvents.cursor, 10);
  const resource = await full.readResource({ uri: 'l0g://signals/current' });
  assert.equal(JSON.parse(resource.contents[0].text).indices.energie.value, 0);
  const freshness = await full.callTool({ name: 'get_freshness', arguments: {} });
  assert.equal(freshness.structuredContent.signalFreshness.find(row => row.key === 'energie').timelinessStatus, 'fresh');
  await publish({ ...details, filingEvents: { cursor: 10 } }, 'confluence.json');
  assert.equal((await read()).confluence.filingEvents.cursor, 10);
  await publish({ ...details, filingEvents: { cursor: 10, streamId: 'b'.repeat(32) } }, 'confluence.json');
  assert.equal((await read()).confluence, null);
  api.confluence.generated = '2026-12-15T20:02:55Z';
  await publish(api);
  assert.equal((await read()).risk.confluence, null);
});

for (const surface of ['compact', 'full']) {
  test(surface + ' risk output validates the filing journal without recursive async allocation', async t => {
    const snapshot = '2026-12-18T07:33:17Z';
    const events = Array.from({ length: 100 }, (_, index) => ({
      sequence: index + 507,
      kind: 'filing_observed',
      recorded_at: snapshot,
      fund: { cik: '0000000001', label: 'Test fund' },
      before: { filings: ['13F-HR'], holdings: 20, total: 13000, verified: true },
      after: { filings: ['13F-HR/A'], holdings: 21, total: 13500, verified: true },
      changed_fields: ['holdings', 'total'],
    }));
    const filingEvents = { status: 'ok', cursor: 606, events };
    const { client } = await withClient(t, surface, {
      risk: { snapshot, indices: { energie: energyFixture }, confluence: { filingEvents } },
    });
    const call = () => client.callTool(surface === 'compact'
      ? { name: 'get_risk_state', arguments: { mode: 'current' } }
      : { name: 'get_signal_history', arguments: { key: 'debt', limit: 5 } });

    let promises = 0;
    const hook = createHook({ init: (_id, type) => { if (type === 'PROMISE') promises++; } });
    hook.enable();
    let result;
    try {
      result = await call();
    } finally {
      hook.disable();
    }

    assert.notEqual(result.isError, true);
    const response = result.structuredContent.confluence;
    assert.deepEqual((surface === 'compact' ? response : response.summary).filingEvents, filingEvents);
    assert.ok(promises < 1_000, `risk output created ${promises} promises`);

    events[0].after.total = NaN;
    assert.equal((await call()).isError, true);
  });
}

test('large archive resources expose a bounded recent window and the full source without mutating the corpus', async t => {
  const frames = Array.from({ length: 31 }, (_, i) => ({ date: '2026-07-' + String(31 - i).padStart(2, '0') }));
  const observations = Array.from({ length: 501 }, (_, i) => ({ seriesDate: new Date(i * 86400000).toISOString() }));
  const { client } = await withClient(t, 'full', { blackBox: { frames }, signalHistory: { observations } });
  const read = async key => JSON.parse((await client.readResource({ uri: 'l0g://' + key })).contents[0].text);
  const page = await read('black-box');
  assert.equal(page.frames.length, 30);
  assert.equal(page.total, 31);
  assert.equal(page.truncated, true);
  assert.equal(page.fullUrl, 'https://l0g.fr/api/v1/black-box.json');
  assert.equal(page.frames[0].date, '2026-07-02');
  assert.equal(frames[0].date, '2026-07-31');
  const history = await read('signals/history');
  assert.equal(history.returned, 500);
  assert.equal(history.total, 501);
  assert.equal(history.observations[0].seriesDate, observations[1].seriesDate);
  const replay = await client.callTool({ name: 'get_black_box', arguments: { date: '2026-07-01' } });
  assert.equal(replay.structuredContent.frame.date, '2026-07-01');
});

test('a stale, absent, malformed or linked aggregate never resurrects static values', async t => {
  const { api, directory, publish, read } = await liveFixture(t);
  assert.equal((await read(Date.parse(api.snapshot) + 30 * 60_000)).risk, null);
  assert.equal((await read(Date.parse(api.generated) - 1)).risk, null);
  const path = join(directory, 'api-risk.json');
  await writeFile(path, '{');
  assert.equal((await read()).risk, null);
  await rm(path);
  const absent = await read();
  assert.equal(absent.risk, null);
  assert.equal(absent.confluence, null);
  const { client } = await withClient(t, 'full', absent);
  const current = await client.callTool({ name: 'get_risk_indices', arguments: {} });
  assert.equal(current.isError, true);
  assert.equal(JSON.stringify(current).includes(directory), false);
  const resource = await client.readResource({ uri: 'l0g://signals/current' });
  for (const row of Object.values(JSON.parse(resource.contents[0].text).indices)) assertWithheld(row);
  await publish(api, 'other');
  await symlink(join(directory, 'other'), path);
  assert.equal((await read()).risk, null);
  await publish(api);
  assert.equal((await read()).risk.snapshot, api.snapshot);
});

test('a recent aggregate cannot override a source deadline or missing observation', async t => {
  const { api, publish, read } = await liveFixture(t);
  const row = api.indices.energie;
  for (const change of [{ validUntil: api.snapshot }, { sourcePublishedAt: '2026-12-15T00:00:00Z' },
    { observationWindow: null }, { timelinessStatus: 'unknown' }, { backtestUsable: false }, { missing: ['brent'] }]) {
    api.indices.energie = { ...row, ...change };
    await publish(api);
    const { client } = await withClient(t, 'compact', await read());
    const result = await client.callTool({ name: 'get_risk_state', arguments: {} });
    assertWithheld(result.structuredContent.indices.energie);
  }
});

test('indexed archive preserves exact prior-day replay, duplicate dates and bounded reads across UTF-8 chunks', async t => {
  const root = await mkdtemp(join(tmpdir(), 'l0g-mcp-frames-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, 'api/v1'), { recursive: true });
  const path = join(root, 'api/v1/black-box.json');
  const frames = Array.from({ length: 34 }, (_, i) => ({
    date: i < 2 ? '2026-07-01' : '2026-07-03',
    frameId: 'id-' + i, frameHash: 'hash-' + i,
    signals: [{ text: 'été 🛶\n    },\n    {'.repeat(1500), index: i }],
  }));
  const payload = { version: '2', coverage: { frames: frames.length }, frames, policy: { text: 'vérité' } };
  const publish = body => writeFile(path, JSON.stringify(body, null, 2) + '\n');
  await publish(payload);
  const index = await readBlackBox(root);
  assert.deepEqual(index.frames[1], { date: frames[1].date, frameId: 'id-1', frameHash: 'hash-1' });
  assert.deepEqual(index.policy, payload.policy);
  assert.deepEqual(await readFrames(index.frames.slice(-30)), frames.slice(-30));
  await assert.rejects(readFrames(index.frames), /limit/);
  const { client } = await withClient(t, 'full', { blackBox: index });
  const replay = async args => (await client.callTool({ name: 'get_black_box', arguments: args })).structuredContent;
  assert.equal((await replay({ date: '2026-06-30' })).frame, null);
  assert.deepEqual((await replay({ date: '2026-07-02' })).frame, frames[1]);
  assert.deepEqual((await replay({ limitFrames: 2 })).frames, frames.slice(-2));
  const resource = await client.readResource({ uri: 'l0g://black-box' });
  assert.deepEqual(JSON.parse(resource.contents[0].text).frames, frames.slice(-30));
  frames[0].signals[0].index = 7;
  await publish(payload);
  await assert.rejects(readFrames(index.frames.slice(0, 1)), /unavailable/);
  await rename(path, path + '.old');
  await symlink(path + '.old', path);
  await assert.rejects(readBlackBox(root));
  await assert.rejects(readFrames(index.frames.slice(-1)), /unavailable/);
});

test('indexed archive accepts an empty history and rejects truncated, oversized or inconsistent records', async t => {
  const root = await mkdtemp(join(tmpdir(), 'l0g-mcp-invalid-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, 'api/v1'), { recursive: true });
  const path = join(root, 'api/v1/black-box.json');
  await writeFile(path, '{"frames":[]}');
  assert.deepEqual(await readBlackBox(root), { frames: [] });
  const frame = { date: '2026-12-31', frameId: 'id', frameHash: 'hash' };
  const valid = JSON.stringify({ frames: [frame] }, null, 2);
  for (const raw of [
    valid.slice(0, -6), valid.replace('2026-12-31', 'bad'),
    valid.replace('"hash"', '"' + 'x'.repeat(1024 * 1024) + '"'),
    JSON.stringify({ coverage: { frames: 2 }, frames: [frame] }, null, 2),
  ]) {
    await writeFile(path, raw);
    await assert.rejects(readBlackBox(root));
  }
});

test('chunked search and signal surfaces preserve multilingual rows, metadata, ordering and strict counts', async t => {
  const root = await mkdtemp(join(tmpdir(), 'l0g-mcp-surfaces-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, 'api/v1/signals'), { recursive: true });
  for (const [file, field, key, read] of [
    ['search-index', 'documents', 'counts', readSearchIndex],
    ['signals/history', 'observations', 'coverage', readSignalHistory],
  ]) {
    const path = join(root, 'api/v1', file + '.json');
    const rows = Array.from({ length: 60 }, (_, i) => ({
      slug: 'article-' + i, text: 'Méthode 日本語\n    }'.repeat(750), nested: [{ number: i, status: null }],
    }));
    const surface = { [key]: { [field]: rows.length }, [field]: rows, notes: ['méta', 'test'] };
    await writeFile(path, JSON.stringify(surface, null, 2));
    assert.deepEqual(await read(root), surface);
    surface[key][field]++;
    await writeFile(path, JSON.stringify(surface, null, 2));
    await assert.rejects(read(root), /Inconsistent/);
    await writeFile(path, JSON.stringify({ [field]: [] }, null, 2));
    assert.deepEqual((await read(root))[field], []);
  }
});
