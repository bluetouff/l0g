import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { publicDiagnosticText, publicOperationalData } from '../src/lib/public-operations.mjs';

const root = new URL('../', import.meta.url);
const updater = new URL('scripts/update-risk-snapshot.mjs', root).href;
const validator = new URL('scripts/validate-risk-snapshot.mjs', root).pathname;
const previous = JSON.parse(await readFile(new URL('public/risk.json', root), 'utf8'));
const confluence = JSON.parse(await readFile(new URL('public/confluence.json', root), 'utf8'));
const riskClient = await readFile(new URL('src/scripts/risk.js', root), 'utf8');

// Deliberately distinct fixture values expose accidental joins across snapshots.
const oldDebt = previous.indices.find((item) => item.key === 'debt');
Object.assign(oldDebt, {
  value: 41,
  observedAt: '2026-09-01T00:00:00.000Z',
  observedAtMethod: 'latest-component-observation',
  observationWindow: { oldest: '2026-08-01T00:00:00.000Z', latest: '2026-09-01T00:00:00.000Z' },
  sourcePublishedAt: '2026-09-02T10:00:00.000Z',
  sourceUpdatedAt: '2026-09-02T10:00:00.000Z',
  lastSuccessAt: '2026-09-02T11:00:00.000Z',
});
previous.provenance.debt.scoreRaw = 40.7;
previous.provenance.debt.scoreRounded = 41;
previous.provenance.debt.generatedAt = oldDebt.sourcePublishedAt;
previous.provenance.debt.lastSuccessAt = oldDebt.lastSuccessAt;
const aggregate = structuredClone(previous);
aggregate.indices.find((item) => item.key === 'debt').value = 55;
delete aggregate.provenance;
const availableDebt = {
  generated_at: '2026-09-10T10:00:00Z',
  score: { current_stress: 53.4, status: 'Elevated' },
  sources: [{ source: 'fixture', latest_date: '2026-09-09' }],
};

function institutionalDebt() {
  return {
    ...availableDebt,
    schema_version: '1.2', source_sha: 'a'.repeat(40),
    methodology: { id: 'us-debt-institutional', version: '2.0' },
    generated_at: new Date(Date.now() - 60_000).toISOString(),
    valid_until: new Date(Date.now() + 29 * 60_000).toISOString(),
    score: { ...availableDebt.score, coverage: 1, expected_signals: 31, eligible_signals: 31 },
  };
}

test('institutional publication carries its method and exact producer revision', async (t) => {
  const { result, risk, snapshot } = await runSnapshot(t, { debt: institutionalDebt() });
  assert.equal(result.status, 0, result.stderr);
  const signal = risk.indices.find((item) => item.key === 'debt');
  assert.equal(signal.methodologyVersion, '2.0');
  assert.equal(signal.producerRevision, 'a'.repeat(40));
  assert.equal(signal.producerRevisionStatus, 'reported');
  assert.equal(snapshot.provenance.methodologyVersion, '2.0');
  assert.equal(snapshot.provenance.calculatorRevision, signal.producerRevision);
});

test('institutional expired, future, incomplete and unknown publications stay unavailable', async (t) => {
  const patches = [
    { valid_until: new Date(Date.now() - 1).toISOString() },
    { generated_at: new Date(Date.now() + 120_000).toISOString() },
    { methodology: { id: 'us-debt-institutional', version: '3.0' } },
    { score: { current_stress: 54, coverage: 0.99, expected_signals: 31, eligible_signals: 30 } },
    { score: { current_stress: 101, coverage: 1, expected_signals: 31, eligible_signals: 31 } },
  ];
  for (const fields of patches) {
    assertCoherentFallback(await runSnapshot(t, { debt: { ...institutionalDebt(), ...fields } }));
  }
});

test('confirmed delayed quarterly data remains labelled in static debt snapshots', async (t) => {
  const debt = institutionalDebt();
  debt.quality = { status: 'official-delayed', policy_version: '2' };
  const { result, risk, snapshot } = await runSnapshot(t, { debt });
  assert.equal(result.status, 0, result.stderr);
  const signal = risk.indices.find((item) => item.key === 'debt');
  assert.equal(signal.qualityStatus, 'official-delayed');
  assert.equal(signal.freshnessPolicyVersion, '2');
  assert.equal(signal.sourceStatus, 'ok');
  assert.equal(signal.fallbackUsed, false);
  assert.equal(snapshot.signal.qualityStatus, 'official-delayed');
  assert.match(signal.warnings[0], /FRED/);
});

test('bounded source cache is explicit in static snapshots and clears after recovery', async (t) => {
  const debt = institutionalDebt();
  debt.quality = { status: 'cached', policy_version: '3', cached_signals: ['TEST'] };
  const { result, risk, snapshot } = await runSnapshot(t, { debt });
  assert.equal(result.status, 0, result.stderr);
  const signal = risk.indices.find((item) => item.key === 'debt');
  assert.equal(signal.value, 53);
  assert.equal(signal.qualityStatus, 'degraded');
  assert.equal(signal.cacheUsed, true);
  assert.equal(signal.sourceStatus, 'ok');
  assert.equal(signal.fallbackLayer, 'producer');
  assert.equal(snapshot.signal.cacheUsed, true);
  const recovered = await runSnapshot(t, { debt: institutionalDebt(), prior: risk });
  assert.equal(recovered.result.status, 0, recovered.result.stderr);
  assert.equal(recovered.snapshot.signal.cacheUsed, false);
  assert.equal(recovered.snapshot.signal.qualityStatus, 'nominal');
});

async function runSnapshot(t, { debt = { score: { current_stress: null } }, aggregateValue = aggregate, prior = previous, priorConfluence = confluence, confluenceValue = confluence } = {}) {
  const directory = await mkdtemp(join(tmpdir(), 'l0g-debt-fallback-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  await mkdir(join(directory, 'public'));
  await mkdir(join(directory, 'src/scripts'), { recursive: true });
  const input = `${JSON.stringify(prior)}\n`;
  await writeFile(join(directory, 'public/risk.json'), input);
  await writeFile(join(directory, 'public/confluence.json'), JSON.stringify(priorConfluence));
  await writeFile(join(directory, 'src/scripts/risk.js'), riskClient);
  const responses = join(directory, 'responses.json');
  await writeFile(responses, JSON.stringify({
    'https://l0g.fr/risk.json': aggregateValue,
    'https://debt.l0g.fr/latest.json': debt,
    'https://l0g.fr/confluence.json': confluenceValue,
  }));
  const code = `
    import { readFileSync } from 'node:fs';
    const responses = JSON.parse(readFileSync(process.argv[1], 'utf8'));
    globalThis.fetch = async (url, options) => {
      if (options.redirect !== 'error') throw new Error('Unrestricted redirect');
      if (!Object.hasOwn(responses, url)) throw new Error('Unexpected test URL');
      if (responses[url] === null) throw new Error('Fixture provider unavailable');
      if (typeof responses[url] === 'string') {
        const bytes = Buffer.from(responses[url]);
        let offset = 0;
        return new Response(new ReadableStream({
          pull(controller) {
            if (offset >= bytes.length) return controller.close();
            controller.enqueue(bytes.subarray(offset, offset + 65536));
            offset += 65536;
          },
          cancel() { console.log('fixture stream cancelled'); },
        }, { highWaterMark: 0 }));
      }
      return Response.json(responses[url]);
    };
    await import(${JSON.stringify(updater)});
  `;
  const env = { ...process.env };
  for (const name of ['L0G_RISK_AGGREGATE_URL', 'DEBT_RISK_LATEST_URL', 'L0G_CONFLUENCE_URL']) delete env[name];
  const result = spawnSync(process.execPath, ['--input-type=module', '--eval', code, responses], {
    cwd: directory, env, encoding: 'utf8', timeout: 10_000,
  });
  const output = await readFile(join(directory, 'public/risk.json'), 'utf8');
  if (result.status !== 0) return { result, output, input };
  const validation = spawnSync(process.execPath, [validator], { cwd: directory, encoding: 'utf8', timeout: 10_000 });
  assert.equal(validation.status, 0, validation.stderr);
  return {
    result,
    risk: JSON.parse(output),
    confluence: JSON.parse(await readFile(join(directory, 'public/confluence.json'), 'utf8')),
    snapshot: JSON.parse(await readFile(join(directory, 'public/debt-latest.json'), 'utf8')),
  };
}

function assertCoherentFallback({ result, risk, snapshot }) {
  assert.equal(result.status, 0, result.stderr);
  const signal = risk.indices.find((item) => item.key === 'debt');
  assert.equal(signal.value, 41);
  assert.equal(signal.sourceStatus, 'fallback');
  assert.equal(signal.fallbackUsed, true);
  assert.equal(signal.backtestUsable, false);
  assert.equal(signal.observedAt, oldDebt.observedAt);
  assert.equal(signal.sourcePublishedAt, oldDebt.sourcePublishedAt);
  assert.equal(signal.lastSuccessAt, oldDebt.lastSuccessAt);
  assert.equal(risk.provenance.debt.scoreRaw, 40.7);
  assert.equal(risk.provenance.debt.scoreRounded, 41);
  assert.equal(risk.provenance.debt.generatedAt, previous.provenance.debt.generatedAt);
  assert.equal(risk.provenance.debt.sourceStatus, 'fallback');
  assert.equal(risk.provenance.debt.lastSuccessAt, previous.provenance.debt.lastSuccessAt);
  assert.equal(snapshot.status, 'fallback');
  assert.deepEqual(snapshot.signal, signal);
  assert.deepEqual(snapshot.provenance, risk.provenance.debt);
}

function energyAggregate(overrides) {
  const snapshot = structuredClone(aggregate);
  const observation = '2026-09-09T00:00:00.000Z';
  for (const signal of snapshot.indices) {
    Object.assign(signal, {
      sourceStatus: 'ok', qualityStatus: 'nominal', fallbackUsed: false,
      fallbackLayer: null, fallbackReason: null, warnings: [],
      observedAt: observation, observedAtMethod: 'latest-component-observation',
      observationWindow: { oldest: observation, latest: observation },
    });
  }
  Object.assign(snapshot.indices.find(item => item.key === 'energie'), {
    qualityStatus: 'official-delayed',
    warnings: ['Brent/WTI : source EIA quotidienne officielle, publication différée.'],
    componentSources: { oil: ['eia'] },
    componentDates: { brent: '2026-09-09', wti: '2026-09-09' },
    ...overrides,
  });
  return snapshot;
}

test('a retained yen publication is never a new backtest point, including during rollout', async (t) => {
  const aggregateValue = energyAggregate({});
  Object.assign(aggregateValue.indices.find(item => item.key === 'yen'), {
    sourceStatus: 'fallback', qualityStatus: 'degraded', fallbackUsed: true,
    fallbackLayer: 'aggregator', fallbackReason: 'Actualisation BCE en attente.',
  });
  const { result, risk } = await runSnapshot(t, { aggregateValue, debt: institutionalDebt() });
  assert.equal(result.status, 0, result.stderr);
  assert.equal(risk.indices.find(item => item.key === 'yen').backtestUsable, false);
});

test('official energy publication delays remain explicit without a technical fallback', async (t) => {
  for (const overrides of [
    { componentSources: { oil: ['eia'], energy: { brent: { status: 'official-delayed', date: '2026-09-09' } } } },
    // Legacy live aggregator while the new static site is rolling out.
    { fallbackUsed: true, fallbackLayer: 'producer',
      fallbackReason: 'Brent et WTI utilisent le spot quotidien EIA officiel différé.' },
  ]) {
    const { result, risk } = await runSnapshot(t, { aggregateValue: energyAggregate(overrides), debt: institutionalDebt() });
    assert.equal(result.status, 0, result.stderr);
    const signal = risk.indices.find(item => item.key === 'energie');
    assert.equal(signal.qualityStatus, 'official-delayed');
    assert.equal(signal.fallbackUsed, false);
    assert.equal(signal.fallbackLayer, null);
    assert.equal(signal.fallbackReason, null);
    assert.equal(signal.componentDates.brent, '2026-09-09');
    assert.match(signal.warnings[0], /EIA/);
    if (overrides.componentSources) assert.deepEqual(signal.componentSources, overrides.componentSources);
    assert.equal(risk.summary.delayed, 1);
    assert.equal(risk.summary.fallback, 0);
    assert.equal(risk.status, 'degraded');
  }
});

test('energy provenance keeps dated checks without upstream diagnostic fields', async (t) => {
  const brent = {
    status: 'official-delayed', date: '2026-09-09', fallbackUsed: false,
    checkStatus: 'confirmed', historyDate: '2026-09-09', recentDate: '2026-09-09',
  };
  const aggregateValue = energyAggregate({ componentSources: {
    oil: ['eia', 'internal diagnostic'], debug: 'internal diagnostic',
    energy: {
      brent: { ...brent, error: 'internal diagnostic' },
      other: { status: 'nominal', notes: 'internal diagnostic' },
      wti: { status: 'nominal', date: 'internal diagnostic', checkStatus: 'internal diagnostic' },
    },
  } });
  const { result, risk } = await runSnapshot(t, { aggregateValue, debt: institutionalDebt() });
  assert.equal(result.status, 0, result.stderr);
  const signal = risk.indices.find(item => item.key === 'energie');
  assert.deepEqual(signal.componentSources, { oil: ['eia'], energy: { brent, wti: { status: 'nominal' } } });
  assert.doesNotMatch(JSON.stringify(risk), /internal diagnostic/);
});

test('energy failures are not relabelled as ordinary publication delays', async (t) => {
  for (const [layer, sourceStatus] of [['producer', 'ok'], ['aggregator', 'fallback']]) {
    const aggregateValue = energyAggregate({
      sourceStatus, qualityStatus: 'degraded', fallbackUsed: true,
      fallbackLayer: layer, fallbackReason: 'Observation réutilisée.',
    });
    const { result, risk } = await runSnapshot(t, { aggregateValue, debt: institutionalDebt() });
    assert.equal(result.status, 0, result.stderr);
    const signal = risk.indices.find(item => item.key === 'energie');
    assert.equal(signal.fallbackLayer, layer);
    assert.equal(signal.fallbackReason, 'Observation réutilisée.');
    assert.equal(risk.summary.delayed, 0);
    assert.equal(risk.summary.fallback, 1);
  }
});

test('an unavailable debt score preserves the previous observation and its provenance together', async (t) => {
  assertCoherentFallback(await runSnapshot(t));
});

test('a debt transport failure uses the same explicitly degraded pair', async (t) => {
  assertCoherentFallback(await runSnapshot(t, { debt: null }));
});

test('an explicit null current score cannot be replaced by a legacy overall score', async (t) => {
  assertCoherentFallback(await runSnapshot(t, { debt: { score: { current_stress: null, overall: 99 } } }));
});

test('simultaneous provider failures preserve the dated pair', async (t) => {
  assertCoherentFallback(await runSnapshot(t, { debt: null, aggregateValue: null }));
});

test('a valid direct publication replaces both score and provenance', async (t) => {
  const { result, risk, snapshot } = await runSnapshot(t, { debt: availableDebt });
  assert.equal(result.status, 0, result.stderr);
  const signal = risk.indices.find((item) => item.key === 'debt');
  assert.equal(signal.value, 53);
  assert.equal(signal.sourceStatus, 'ok');
  assert.equal(signal.fallbackUsed, false);
  assert.equal(signal.observedAt, '2026-09-09T00:00:00.000Z');
  assert.equal(risk.provenance.debt.scoreRaw, 53.4);
  assert.equal(risk.provenance.debt.scoreRounded, 53);
  assert.equal(risk.provenance.debt.generatedAt, availableDebt.generated_at);
  assert.deepEqual(snapshot.signal, signal);
  assert.deepEqual(snapshot.provenance, risk.provenance.debt);
});

test('an incoherent prior pair fails before writing a new snapshot', async (t) => {
  const prior = structuredClone(previous);
  prior.provenance.debt.scoreRounded = 42;
  const { result, output, input } = await runSnapshot(t, { prior });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /aucune paire valeur\/provenance cohérente/);
  assert.equal(output, input);
});


test('a failed static refresh retains dated filing observations without refreshing their success', async (t) => {
  const filingEvents = { version: 1, status: 'ok', cursor: 7, lastSuccessAt: '2026-09-10T10:00:00Z',
    events: [{ id: 'synthetic-event', firstSeenAt: '2026-09-09T10:00:00Z' }] };
  const result = await runSnapshot(t, { priorConfluence: { ...confluence, filingEvents }, confluenceValue: null });
  assert.equal(result.result.status, 0, result.result.stderr);
  assert.equal(result.confluence.filingEvents.status, 'unavailable');
  assert.equal(result.confluence.filingEvents.lastSuccessAt, filingEvents.lastSuccessAt);
  assert.equal(result.confluence.filingEvents.cursor, 7);
  assert.deepEqual(result.confluence.filingEvents.events, filingEvents.events);
});


test('public operational metadata discards local provenance and keeps public controls', () => {
  const legitimate = { sourceSnapshotUrl: 'https://us.l0g.fr/snapshot.json', fallbackReason: 'Série officielle différée.' };
  assert.equal(publicOperationalData(legitimate), legitimate);
  const redacted = publicOperationalData({
    value: 42, sourceSnapshotUrl: 'file:///srv/fixture/snapshot.parquet',
    fallbackReason: 'Lecture de /srv/fixture/snapshot.parquet',
    warnings: ['Série officielle différée.', 'Collecte http://replica.internal/data'],
  });
  assert.equal(redacted.value, 42);
  assert.equal(redacted.sourceSnapshotUrl, null);
  assert.equal(redacted.fallbackReason, 'Détail technique retiré de la publication.');
  assert.deepEqual(redacted.warnings, ['Série officielle différée.', 'Détail technique retiré de la publication.']);
  assert.equal(publicDiagnosticText('Lecture %2Fsrv%2Ffixture%2Finput'), redacted.fallbackReason);
});

test('the three public exports keep valid data and exclude unrecognized response fields', async (t) => {
  const filingEvents = { version: 1, status: 'ok', events: [] };
  const state = await runSnapshot(t, {
    debt: availableDebt,
    aggregateValue: { ...aggregate, extra: 'unexpected' },
    confluenceValue: { ...confluence, filingEvents, extra: 'unexpected' },
  });
  assert.equal(state.result.status, 0, state.result.stderr);
  assert.ok(state.risk.aggregateRetrievedAt);
  assert.equal(state.snapshot.signal.value, 53);
  assert.deepEqual(state.confluence.items, confluence.items);
  assert.deepEqual(state.confluence.filingEvents, filingEvents);
  assert.equal(Object.hasOwn(state.risk, 'extra'), false);
  assert.equal(Object.hasOwn(state.confluence, 'extra'), false);
});

test('the decoded stream limit applies even without Content-Length', async (t) => {
  const body = JSON.stringify({ ...confluence, sourceStatus: 'ok', fallbackUsed: false });
  const limit = 2_000_000;
  const exact = body + ' '.repeat(limit - Buffer.byteLength(body));
  const ok = await runSnapshot(t, { confluenceValue: exact });
  assert.equal(ok.confluence.sourceStatus, 'ok');
  const over = await runSnapshot(t, { confluenceValue: exact + ' ' });
  assert.equal(over.confluence.sourceStatus, 'fallback');
  assert.match(over.result.stdout, /fixture stream cancelled/);
  assert.match(over.confluence.fallbackReason, /volumineuse/);
  assert.deepEqual(over.confluence.items, []);
});

test('invalid upstream documents fail closed without quoting response bytes', async (t) => {
  const state = await runSnapshot(t, {
    aggregateValue: { ...aggregate, nested: { constructor: 'unexpected' } },
    debt: 'fixture-not-json',
    confluenceValue: { ...confluence, extra: Array.from({ length: 40 }).reduce(v => [v], null) },
  });
  assertCoherentFallback(state);
  assert.equal(state.risk.aggregateRetrievedAt, null);
  assert.equal(state.confluence.sourceStatus, 'fallback');
  assert.deepEqual(state.confluence.items, []);
  assert.doesNotMatch(JSON.stringify(state), /fixture-not-json/);
});
