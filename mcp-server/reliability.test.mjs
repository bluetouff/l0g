import test from 'node:test';
import assert from 'node:assert/strict';
import { createHook } from 'node:async_hooks';
import { mkdtemp, mkdir, rename, rm, symlink, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { buildServer, withLiveRisk } from './server.mjs';
import { classifyMcpFailure } from './usage-telemetry.mjs';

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

test('compact risk state validates a full filing journal without recursive async allocation', async t => {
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
  const { client } = await withClient(t, 'compact', {
    risk: { snapshot, indices: { energie: energyFixture }, confluence: { filingEvents } },
  });
  const call = () => client.callTool({ name: 'get_risk_state', arguments: { mode: 'current' } });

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
  assert.deepEqual(result.structuredContent.confluence.filingEvents, filingEvents);
  assert.ok(promises < 1_000, `risk output created ${promises} promises`);

  events[0].after.total = NaN;
  assert.equal((await call()).isError, true);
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
