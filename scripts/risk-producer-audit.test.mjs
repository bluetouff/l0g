import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { link, mkdir, mkdtemp, readFile, realpath, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { auditRiskFlow, githubAnnotation, renderRiskAuditMarkdown } from './risk-producer-audit.mjs';

const now = '2026-07-18T10:00:00Z';
const generated = { eu: '2026-07-18T07:49:00Z', yen: '2026-07-18T04:17:33Z', energie: '2026-07-18T09:01:06Z', debt: '2026-07-18T09:57:57Z' };
const indices = ['us', 'eu', 'yen', 'energie', 'debt'].map((key) => ({
  key,
  value: key === 'eu' ? 41 : key === 'energie' ? 42 : key === 'debt' ? 54 : 40,
  sourceStatus: 'ok',
  qualityStatus: key === 'energie' ? 'official-delayed' : 'nominal',
  fallbackUsed: key === 'energie',
  fallbackLayer: key === 'energie' ? 'producer' : null,
  fallbackReason: key === 'energie' ? 'Brent et WTI utilisent le spot quotidien EIA officiel différé.' : null,
  sourceUpdatedAt: generated[key] || '2026-07-18T08:00:00Z',
  observedAt: '2026-07-17T00:00:00Z',
  lastAttemptAt: '2026-07-18T10:00:00Z',
  lastSuccessAt: '2026-07-18T10:00:00Z',
  timelinessStatus: 'fresh',
  producerRepository: `https://github.com/bluetouff/${key}`,
  producerRevision: `${key}-revision`,
  producerRevisionStatus: 'reported',
}));

function fixture() {
  const cftc = {
    status: 'fresh', data_as_of: '2026-07-14', expected_as_of: '2026-07-14',
    released_as_of: '2026-07-14', calendar_valid_through: '2026-12-31',
  };
  const current = Object.fromEntries(indices.map((item) => [item.key, {
    instrument: item.key,
    value: item.value,
    observedAt: item.observedAt,
    seriesDate: now,
    sourcePublishedAt: item.sourceUpdatedAt,
    retrievedAt: now,
    pointInTime: true,
    backtestUsable: true,
    sourceStatus: item.sourceStatus,
    qualityStatus: item.qualityStatus,
  }]));
  return {
    aggregate: { version: '2', status: 'degraded', generated: now, software: { revision: 'abc123', revisionStatus: 'reported', sourceSha256: 'a'.repeat(64) }, indices: indices.map((item) => ({ ...item })) },
    eu: { generated_at: generated.eu, global_score: 41.2 },
    yen: {
      generated: generated.yen, cot: [{ d: cftc.data_as_of }], tff: [{ d: cftc.data_as_of }],
      data_as_of: { cot: cftc.data_as_of, tff: cftc.data_as_of, fx: '2026-07-17' },
      fx: [{ d: '2026-07-17' }],
    },
    yenStatus: {
      status: 'ok', checked_at: now, last_successful_publication_at: generated.yen,
      sources: { cot: { ...cftc }, tff: { ...cftc }, boj: { status: 'verified-config', next_review_due: '2026-07-31' },
        fx: { status: 'fresh', data_as_of: '2026-07-17' } },
    },
    energy: { generated: generated.energie, composite: { score: 42.1 }, series: {
      brent: { label: 'Brent', date: '2026-07-13', tip_source: 'eia', source_data_policy: 'official-unfiltered-v1' },
      wti: { label: 'WTI', date: '2026-07-13', tip_source: 'eia', source_data_policy: 'official-unfiltered-v1' },
      brent_wti_spread: { date: '2026-07-13', stale: false },
    } },
    debt: { generated_at: generated.debt, score: { current_stress: 54.2 } },
    confluence: {
      version: '2',
      updated: '2026-07-18T09:55:00Z',
      retrievedAt: '2026-07-18T09:55:00Z',
      lastAttemptAt: '2026-07-18T09:55:00Z',
      lastSuccessAt: '2026-07-18T09:55:00Z',
      sourceStatus: 'ok',
      qualityStatus: 'limited',
      fallbackUsed: false,
      freshness: {
        institutionalReportDate: '2026-06-30',
        upstreamServedFromCache: true,
        edgarRefreshVerified: false,
      },
      items: [{ ticker: 'TEST', score: 70, quadrant: 'conviction' }],
    },
    rawLast: { snapshot: '2026-07-18T09:52:00Z', debt: 54 },
    canonicalHistory: { coverage: { observations: 200, instruments: ['us', 'eu', 'yen', 'energie', 'debt'], operationalImport: { status: 'ok' } } },
    currentSignals: { version: '2', generated: now, coverage: { currentObservations: 0, instruments: ['us', 'eu', 'yen', 'energie', 'debt'] }, current },
  };
}

function energyContract(input, delayed = true) {
  const item = input.aggregate.indices.find((signal) => signal.key === 'energie');
  const components = {};
  Object.assign(item, {
    qualityStatus: delayed ? 'official-delayed' : 'nominal',
    fallbackUsed: false, fallbackLayer: null, fallbackReason: null, componentSources: { energy: components },
  });
  const series = input.energy.series;
  for (const key of ['brent', 'wti', 'brent_wti_spread', 'henry_hub', 'crude_stocks_us']) {
    const late = delayed && ['brent', 'wti', 'brent_wti_spread'].includes(key);
    const date = late ? '2026-07-14' : '2026-07-15';
    const status = late ? 'official-delayed' : 'nominal';
    series[key] = { date, quality_status: status, fallback_used: false, stale: false };
    components[key] = { date, status, fallbackUsed: false };
    if (key === 'brent_wti_spread') continue;
    const check = late ? 'confirmed' : 'not-required';
    Object.assign(series[key], {
      tip_source: 'eia', source_data_policy: 'official-unfiltered-v1',
      source_check_status: check, source_history_date: date, source_recent_date: late ? date : null,
    });
    Object.assign(components[key], { checkStatus: check, historyDate: date, recentDate: late ? date : null });
  }
  return item;
}

test('le différé officiel de l’ancien agrégateur est reconnu sans annoncer un incident', () => {
  const input = fixture();
  const report = auditRiskFlow(input, now);
  assert.equal(report.ok, true);
  assert.ok(report.warnings.some((warning) => warning.includes('ancien marquage')));
  assert.ok(!report.warnings.some((warning) => warning.includes('repli interne')));
  input.aggregate.indices.find((signal) => signal.key === 'energie').fallbackReason = 'Incident';
  assert.ok(auditRiskFlow(input, now).errors.some((error) => error.includes('sans réutilisation')));
});

test('à J+4 le différé confirmé reste visible et le retour à J+3 le lève', () => {
  const input = fixture();
  const item = energyContract(input);
  let report = auditRiskFlow(input, now);
  assert.equal(report.ok, true);
  assert.ok(report.warnings.some((warning) => warning.includes('officielle différée')));
  assert.ok(!report.warnings.some((warning) => warning.includes('repli interne')));
  item.qualityStatus = 'nominal';
  assert.ok(auditRiskFlow(input, now).errors.some((error) => error.includes('différé officiel masqué')));
  energyContract(input, false);
  report = auditRiskFlow(input, now);
  assert.equal(report.ok, true);
  assert.ok(!report.warnings.some((warning) => warning.startsWith('energie:')));
  item.qualityStatus = 'official-delayed';
  assert.equal(auditRiskFlow(input, now).ok, false);
});

test('une sonde secondaire indisponible laisse passer un historique valide et signale tout désaccord de dates', () => {
  const input = fixture();
  const item = energyContract(input);
  const row = input.energy.series.brent;
  Object.assign(row, { source_check_status: 'unavailable', source_recent_date: null });
  Object.assign(item.componentSources.energy.brent, { checkStatus: 'unavailable', recentDate: null });
  const report = auditRiskFlow(input, now);
  assert.equal(report.ok, true);
  assert.ok(report.warnings.some((warning) => warning.includes('contrôle secondaire')));
  row.source_history_date = '2026-07-12';
  assert.ok(auditRiskFlow(input, now).errors.some((error) => error.includes('dates du contrôle EIA incohérentes')));
});

test('les divergences et régressions EIA restent bloquantes malgré un repli explicite ou un décalage de collecte', () => {
  for (const [status, reason] of [['divergent', 'divergence'], ['regressed', 'régression']]) {
    const input = fixture();
    const item = energyContract(input);
    Object.assign(input.energy.series.wti, { source_check_status: status, quality_status: 'cached-current', fallback_used: true });
    Object.assign(item.componentSources.energy.wti, { checkStatus: status, status: 'cached-current', fallbackUsed: true });
    Object.assign(item, { qualityStatus: 'degraded', fallbackUsed: true, fallbackLayer: 'producer', fallbackReason: 'WTI' });
    for (const stamp of [generated.energie, '2026-07-18T10:00:03Z']) {
      input.energy.generated = stamp;
      const report = auditRiskFlow(input, now);
      assert.equal(report.ok, false);
      assert.ok(report.errors.some((error) => error.includes(reason)));
    }
  }
});

test('le cache valide est signalé, une reprise dissimulée ou expirée est bloquée', () => {
  const input = fixture();
  const item = energyContract(input);
  const row = input.energy.series.henry_hub;
  Object.assign(row, { source_check_status: 'unavailable', source_history_date: null, quality_status: 'cached-current', fallback_used: true });
  Object.assign(item.componentSources.energy.henry_hub, { checkStatus: 'unavailable', historyDate: null, status: 'cached-current', fallbackUsed: true });
  assert.ok(auditRiskFlow(input, now).errors.some((error) => error.includes('repli technique du producteur masqué')));
  Object.assign(item, { qualityStatus: 'degraded', fallbackUsed: true, fallbackLayer: 'producer', fallbackReason: 'Henry Hub' });
  let report = auditRiskFlow(input, now);
  assert.equal(report.ok, true);
  assert.ok(report.warnings.some((warning) => warning.includes('repli interne producteur visible')));
  Object.assign(row, { date: '2026-07-10', stale: true, quality_status: 'stale' });
  Object.assign(item.componentSources.energy.henry_hub, { date: row.date, status: 'stale' });
  item.componentDates = { henry_hub: row.date };
  report = auditRiskFlow(input, now);
  assert.ok(report.errors.some((error) => error.includes('plus de 7 jours')));
  assert.ok(report.errors.some((error) => error.includes('dates du score')));
  energyContract(input, false);
  delete item.componentDates;
  assert.equal(auditRiskFlow(input, now).ok, true);
});

test('une absence sans réemploi ne justifie aucun repli sur le nouveau contrat', () => {
  const input = fixture();
  const item = energyContract(input);
  const row = input.energy.series.henry_hub;
  Object.assign(row, {
    date: null, stale: true, quality_status: 'unavailable', source_check_status: 'unavailable', source_history_date: null,
  });
  Object.assign(item.componentSources.energy.henry_hub, {
    date: null, status: 'unavailable', checkStatus: 'unavailable', historyDate: null,
  });
  item.qualityStatus = 'degraded';
  let report = auditRiskFlow(input, now);
  assert.ok(report.errors.some((error) => error.includes('henry_hub déclaré indisponible')));
  assert.ok(!report.errors.some((error) => error.includes('repli')));
  Object.assign(item, { fallbackUsed: true, fallbackLayer: 'producer', fallbackReason: 'Henry Hub' });
  report = auditRiskFlow(input, now);
  assert.ok(report.errors.some((error) => error.includes('repli annoncé sans réutilisation')));
});

test('une composante ou un contrôle EIA absent reste identifiable sur le nouveau contrat', () => {
  const input = fixture();
  const item = energyContract(input);
  delete input.energy.series.crude_stocks_us;
  delete input.energy.series.henry_hub.source_check_status;
  delete item.componentSources.energy.brent;
  const report = auditRiskFlow(input, now);
  assert.ok(report.errors.some((error) => error.includes('crude_stocks_us absent')));
  assert.ok(report.errors.some((error) => error.includes('henry_hub, contrôle EIA absent')));
  assert.ok(report.errors.some((error) => error.includes('brent, provenance agrégée différente')));
});

test('le cache dette doit rester visible et ne permet jamais un export expiré', () => {
  const input = fixture();
  input.debt.quality = { policy_version: '3', status: 'cached', cached_signals: ['TEST'] };
  input.debt.valid_until = '2026-07-18T10:15:00Z';
  assert.ok(auditRiskFlow(input, now).errors.some((error) => error.includes('cache source masquée')));
  const debt = input.aggregate.indices.find((item) => item.key === 'debt');
  Object.assign(debt, { cacheUsed: true, qualityStatus: 'degraded', fallbackUsed: true, fallbackLayer: 'producer' });
  assert.equal(auditRiskFlow(input, now).ok, true);
  input.debt.quality.cache_expiring_signals = [{ series_id: 'TEST', expires_at: '2026-07-18T18:00:00Z' }];
  assert.ok(auditRiskFlow(input, now).warnings.some((warning) => warning.includes('renouvellement requis pour TEST')));
  input.debt.quality.cache_expiring_signals[0].expires_at = now;
  assert.ok(auditRiskFlow(input, now).errors.some((error) => error.includes('cache expiré')));
  input.debt.valid_until = now;
  assert.ok(auditRiskFlow(input, now).errors.some((error) => error.includes('publication expirée')));
});

test('la dette différée annonce sa prochaine limite sans simuler une panne', () => {
  const input = fixture();
  input.debt.quality = {
    policy_version: '2', status: 'official-delayed',
    expiring_signals: [{ series_id: 'GFDEGDQ188S', limit_at: '2026-07-25T00:00:00Z' }],
  };
  input.debt.valid_until = '2026-07-18T10:15:00Z';
  input.aggregate.indices.find((item) => item.key === 'debt').qualityStatus = 'official-delayed';
  const report = auditRiskFlow(input, now);
  assert.equal(report.ok, true);
  assert.ok(report.warnings.some((warning) => warning.includes('GFDEGDQ188S, limite de fraîcheur le 2026-07-25')));
});

test('la politique dette 4 conserve les contrôles de validité et la qualification du retard', () => {
  const input = fixture();
  input.debt.quality = { policy_version: '4', status: 'official-delayed', expiring_signals: [] };
  input.debt.valid_until = '2026-07-18T10:15:00Z';
  input.aggregate.indices.find((item) => item.key === 'debt').qualityStatus = 'official-delayed';
  assert.equal(auditRiskFlow(input, now).ok, true);
  input.debt.valid_until = now;
  assert.ok(auditRiskFlow(input, now).errors.some((error) => error.includes('publication expirée')));
});

test('une dette différée ne peut masquer son retard ni dépasser sa validité', () => {
  const input = fixture();
  input.debt.quality = { policy_version: '2', status: 'official-delayed', expiring_signals: [] };
  input.debt.valid_until = '2026-07-18T10:15:00Z';
  assert.ok(auditRiskFlow(input, now).errors.some((error) => error.includes('différée masquée')));
  input.aggregate.indices.find((item) => item.key === 'debt').qualityStatus = 'official-delayed';
  input.debt.valid_until = now;
  assert.ok(auditRiskFlow(input, now).errors.some((error) => error.includes('publication expirée')));
  input.debt.valid_until = '2026-07-18T10:15:00Z';
  input.debt.quality.expiring_signals = [{ series_id: 'GFDEGDQ188S', limit_at: now }];
  assert.ok(auditRiskFlow(input, now).errors.some((error) => error.includes('limite de fraîcheur atteinte')));
});

test('un retard dette nouvellement publié attend le prochain cycle d’agrégation', () => {
  const input = fixture();
  input.debt.generated_at = '2026-07-18T10:00:01Z';
  input.debt.valid_until = '2026-07-18T10:30:01Z';
  input.debt.quality = { policy_version: '2', status: 'official-delayed', expiring_signals: [] };
  const report = auditRiskFlow(input, now);
  assert.equal(report.ok, true);
  assert.ok(report.warnings.some((warning) => warning.includes('debt: nouveau snapshot')));
});

test('une collecte pétrole sans preuve de suppression du filtre est bloquée', () => {
  const input = fixture();
  delete input.energy.series.brent.source_data_policy;
  const report = auditRiskFlow(input, now);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some((error) => error.includes('brent sans preuve de collecte EIA non filtrée')));
});

test('les dates pétrole invalides ou futures ne contournent pas la fraîcheur', () => {
  for (const date of [undefined, 'pas-une-date', '2026-02-30', '2026-07-19']) {
    const input = fixture();
    input.energy.series.brent.date = date;
    assert.equal(auditRiskFlow(input, now).ok, false, String(date));
  }
});

test('la limite de dix jours et la date commune du spread sont contrôlées', () => {
  const input = fixture();
  input.energy.series.brent_wti_spread.date = '2026-07-08';
  assert.equal(auditRiskFlow(input, now).ok, true);
  input.energy.series.brent_wti_spread.date = '2026-07-07';
  const report = auditRiskFlow(input, now);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some((error) => error.includes('brent_wti_spread âgé de plus de 10 jours')));
  delete input.energy.series.brent_wti_spread;
  assert.ok(auditRiskFlow(input, now).errors.some((error) => error.includes('brent_wti_spread absent')));
});

test('un composant périmé ne peut pas être qualifié de simple retard officiel', () => {
  const input = fixture();
  input.energy.series.brent.stale = true;
  let report = auditRiskFlow(input, now);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some((error) => error.includes('brent déclaré périmé')));
  assert.ok(report.errors.some((error) => error.includes('qualité agrégée masquant')));
  input.aggregate.indices.find((item) => item.key === 'energie').qualityStatus = 'degraded';
  report = auditRiskFlow(input, now);
  assert.equal(report.ok, false);
  assert.ok(!report.errors.some((error) => error.includes('qualité agrégée masquant')));
});

test('une qualité producteur changée après agrégation attend le prochain cycle', () => {
  const input = fixture();
  input.energy.series.henry_hub = { quality_status: 'cached-current' };
  assert.ok(auditRiskFlow(input, now).errors.some((error) => error.includes('qualité agrégée masquant')));
  input.energy.generated = '2026-07-18T10:00:03Z';
  assert.equal(auditRiskFlow(input, now).ok, true);
});

test('un ancien score conservé par l’agrégateur fait échouer le moniteur', () => {
  const input = fixture();
  input.aggregate.indices[0] = { ...input.aggregate.indices[0], sourceStatus: 'fallback', fallbackReason: 'HTTP 503' };
  const report = auditRiskFlow(input, now);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some((error) => error.includes('repli agrégateur actif')));
});

test('une date économique absente fait échouer le moniteur', () => {
  const input = fixture();
  delete input.aggregate.indices[0].observedAt;
  const report = auditRiskFlow(input, now);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some((error) => error.includes('us: observedAt absent')));
});

test('la surface courante ne peut plus perdre observedAt silencieusement', () => {
  const input = fixture();
  input.currentSignals.current.eu.observedAt = null;
  input.currentSignals.current.eu.backtestUsable = false;
  input.currentSignals.current.eu.sourceStatus = 'fallback';
  const report = auditRiskFlow(input, now);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some((error) => error.includes('signaux courants: eu observedAt absent')));
  assert.ok(report.errors.some((error) => error.includes('signaux courants: eu non exploitable')));
  assert.ok(report.errors.some((error) => error.includes('signaux courants: eu encore en fallback')));
});

test('une republication antidatée fait échouer le moniteur même si backtestUsable est vrai', () => {
  for (const field of ['observedAt', 'sourcePublishedAt', 'retrievedAt']) {
    const input = fixture();
    input.currentSignals.current.yen[field] = '2026-07-18T10:00:01Z';
    const report = auditRiskFlow(input, now);
    assert.equal(report.ok, false, field);
    assert.ok(report.errors.some((error) => error.includes('yen publication antérieure')));
  }
  const input = fixture();
  input.currentSignals.current.yen.pointInTime = false;
  assert.equal(auditRiskFlow(input, now).ok, false);
});

test('YCT : le dernier bon fichier ne masque ni panne, ni décalage entre les deux séries CFTC', () => {
  for (const change of [
    input => { input.yenStatus.status = 'degraded'; },
    input => { input.yenStatus.checked_at = '2026-07-17T01:00:00Z'; },
    input => { input.yenStatus.last_successful_publication_at = now; },
    input => { input.yenStatus.sources.cot.status = 'failed'; },
    input => { input.yenStatus.sources.tff.expected_as_of = '2026-07-15'; },
    input => { input.yen.tff[0].d = '2026-07-07'; },
    input => { input.yen.data_as_of.cot = '2026-07-07'; },
    input => { delete input.yenStatus; },
  ]) {
    const input = fixture();
    change(input);
    assert.ok(auditRiskFlow(input, now).errors.some(error => error.startsWith('yen:')));
  }
});

test('YCT : expliquer un retard BCE même si le dernier bon fichier est conservé', () => {
  const input = fixture();
  input.yenStatus.sources.fx = { status: 'failed', observed_as_of: '2026-07-16', expected_as_of: '2026-07-17' };
  assert.ok(auditRiskFlow(input, now).errors.some(error => /BCE.*2026-07-16.*2026-07-17/.test(error)));
});

test('YCT : avertir avant expiration du calendrier et déclencher une alerte à deux semaines', () => {
  const input = fixture();
  for (const meta of Object.values(input.yenStatus.sources)) meta.calendar_valid_through = '2026-08-20';
  const early = auditRiskFlow(input, now);
  assert.ok(early.ok && early.warnings.some(warning => warning.includes('45 jours')));
  for (const meta of Object.values(input.yenStatus.sources)) meta.calendar_valid_through = '2026-07-30';
  assert.ok(auditRiskFlow(input, now).errors.some(error => error.includes('14 jours')));
});

test('YCT : distinguer une décision BoJ imminente et un PDF officiel qui ne concorde plus', () => {
  const input = fixture();
  input.yenStatus.sources.boj.next_review_due = '2026-07-20';
  const early = auditRiskFlow(input, now);
  assert.ok(early.ok && early.warnings.some(warning => warning.includes('décision BoJ attendue le 2026-07-20')));
  Object.assign(input.yenStatus.sources.boj, { status: 'failed', error_code: 'boj-source-hash' });
  const failure = auditRiskFlow(input, now);
  assert.ok(!failure.ok && failure.errors.some(error => error.includes('document officiel BoJ modifié')));
  input.yenStatus.sources.boj.error_code = 'boj-new-decision';
  assert.ok(auditRiskFlow(input, now).errors.some(error => error.includes('confirmer le taux et sa date d’effet')));
});

test('une publication inchangée reste saine après un contrôle producteur récent', () => {
  const input = fixture();
  const yen = input.aggregate.indices.find((item) => item.key === 'yen');
  input.yen.generated = '2026-07-17T04:17:33Z';
  input.yenStatus.last_successful_publication_at = input.yen.generated;
  yen.sourceUpdatedAt = input.yen.generated;
  yen.sourceCheckedAt = '2026-07-18T09:55:00Z';
  yen.timelinessStatus = 'fresh';
  const report = auditRiskFlow(input, now);
  assert.equal(report.ok, true);
  assert.ok(!report.errors.some((error) => error.includes('yen: producteur ancien')));
});

test('un échec explique sa cause dans le résumé GitHub et dans une annotation sûre', () => {
  const input = fixture();
  input.aggregate.version = '1-legacy';
  const report = auditRiskFlow(input, now);
  const markdown = renderRiskAuditMarkdown(report);
  assert.match(markdown, /\| Résultat \| ÉCHEC \|/);
  assert.match(markdown, /agrégateur: contrat v2 absent/);
  assert.equal(githubAnnotation('error', 'ligne 1\n100%'), '::error::ligne 1%0A100%25');
  const hostile = renderRiskAuditMarkdown({ ok: false, errors: ['<script>|x'], summary: {} });
  assert.doesNotMatch(hostile, /script|\|x/);
  assert.match(hostile, /autre contrôle \(1\)/);
});

test('le résumé du runner reconstruit les dates et compte les incidents sans recopier les réponses', () => {
  const input = fixture();
  const marker = '[texte distant](https://example.invalid/)\r\n## suite | ![image](test)';
  input.aggregate.indices[1].qualityStatus = 'degraded';
  input.aggregate.indices[1].warnings = [marker];
  input.confluence.sourceStatus = marker;
  input.aggregate.status = marker;
  input.aggregate.generated = marker;
  input.rawLast.snapshot = marker;
  input.currentSignals.generated = marker;
  input.canonicalHistory.coverage.observations = marker;
  const report = auditRiskFlow(input, now);
  const markdown = renderRiskAuditMarkdown(report);
  assert.ok(report.warnings.some((message) => message.includes(marker)));
  assert.match(markdown, /- eu \(1\)/);
  assert.match(markdown, /- agrégateur \(1\)/);
  assert.match(markdown, /\| Statut agrégé \| n\/d \|/);
  assert.match(markdown, /\| Observations fusionnées \| n\/d \|/);
  assert.doesNotMatch(markdown, /distant|example|suite|image/);
  const normal = renderRiskAuditMarkdown(auditRiskFlow(fixture(), now));
  assert.match(normal, /\| Résultat \| OK \|/);
  assert.match(normal, /\| Statut agrégé \| degraded \|/);
  assert.match(normal, /\| Observations fusionnées \| 200 \|/);
  assert.match(normal, /\| Dernière ligne brute \| 2026-07-18T09:52:00.000Z \|/);
});

test('la sonde écrit une seule fois dans le fichier du runner et refuse les autres destinations', async (t) => {
  const dir = await mkdtemp(join(await realpath(tmpdir()), 'risk-summary-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const runner = join(dir, 'runner');
  const commands = join(runner, '_runner_file_commands');
  await mkdir(commands, { recursive: true });
  const file = join(commands, 'step_summary_test');
  const outside = join(dir, 'control');
  const linked = join(dir, 'linked');
  await writeFile(file, 'début\n');
  await writeFile(outside, 'intact');
  await writeFile(linked, 'intact');
  await symlink(outside, join(commands, 'link'));
  await symlink(dir, join(runner, 'alias'));
  await link(linked, join(commands, 'hardlink'));

  function run(path, body, { actions = 'true', replaceAfterOpen = false } = {}) {
    const result = spawnSync(process.execPath, ['--input-type=module', '-e', `
      import { readFileSync } from 'node:fs';
      import fs from 'node:fs/promises';
      import { syncBuiltinESMExports } from 'node:module';
      if (process.argv[1] === 'replace') {
        const open = fs.open;
        fs.open = async (path, flags) => {
          const handle = await open(path, flags);
          if (path === process.env.GITHUB_STEP_SUMMARY) {
            await fs.rename(path, path + '.moved');
            await fs.writeFile(path, 'nouveau');
          }
          return handle;
        };
        syncBuiltinESMExports();
      }
      const body = readFileSync(0, 'utf8');
      globalThis.fetch = async () => new Response(body);
      await import('./check-risk-producers.mjs');
    `, replaceAfterOpen ? 'replace' : 'normal'], {
      cwd: new URL('.', import.meta.url), input: body, encoding: 'utf8', timeout: 5000,
      env: { GITHUB_ACTIONS: actions, RUNNER_TEMP: runner, GITHUB_STEP_SUMMARY: path },
    });
    assert.equal(result.status, 1, result.stderr);
    assert.equal(JSON.parse(result.stdout).ok, false);
    return result.stderr;
  }

  const body = JSON.stringify({ status: 'degraded', sourceStatus: '[distant](https://example.invalid/)' });
  assert.match(run(file, body), /::error::agrégateur: contrat v2 absent/);
  const markdown = await readFile(file, 'utf8');
  assert.match(markdown, /^début\n## Contrôle/);
  assert.equal(markdown.match(/^## Contrôle/gm)?.length, 1);
  assert.match(markdown, /\| Statut agrégé \| degraded \|/);
  assert.doesNotMatch(markdown, /distant|example/);
  const malformed = run(file, 'réponse-distante-invalide');
  assert.match(malformed, /::error::collecte impossible:/);
  assert.doesNotMatch(malformed, /réponse-distante-invalide/);
  const appended = await readFile(file, 'utf8');
  assert.equal(appended.match(/^## Contrôle/gm)?.length, 2);
  assert.match(appended, /- collecte impossible \(1\)/);
  assert.doesNotMatch(appended, /réponse-distante-invalide/);
  const denied = /::error::Écriture du résumé GitHub impossible/;
  assert.doesNotMatch(run('', body), denied);
  assert.match(run(file, body, { actions: 'false' }), denied);
  for (const path of [outside, join(commands, 'link'), join(commands, 'hardlink'),
    join(runner, 'alias', 'control'), join(commands, 'absent')]) {
    assert.match(run(path, body), denied);
  }
  assert.equal(await readFile(file, 'utf8'), appended);
  assert.equal(await readFile(outside, 'utf8'), 'intact');
  assert.equal(await readFile(linked, 'utf8'), 'intact');
  await assert.rejects(readFile(join(commands, 'absent')), { code: 'ENOENT' });
  assert.match(run(file, body, { replaceAfterOpen: true }), denied);
  assert.equal(await readFile(file + '.moved', 'utf8'), appended);
  assert.equal(await readFile(file, 'utf8'), 'nouveau');
});

test('un snapshot publié après la tentative est une course visible et non une rupture', () => {
  const input = fixture();
  input.yen.generated = '2026-07-18T10:00:03Z';
  input.yenStatus.last_successful_publication_at = input.yen.generated;
  const report = auditRiskFlow(input, now);
  assert.equal(report.ok, true);
  assert.ok(report.warnings.some((warning) => warning.includes('publié après la tentative')));
});

test('la valeur du nouveau snapshot attend le prochain cycle sans faux échec', () => {
  const input = fixture();
  input.energy.generated = '2026-07-18T10:00:03Z';
  input.energy.composite.score = 43.8;
  const report = auditRiskFlow(input, now);
  assert.equal(report.ok, true);
  assert.ok(report.warnings.some((warning) => warning.includes('energie: nouveau snapshot publié après la tentative')));
  assert.ok(!report.errors.some((error) => error.includes('valeur agrégée')));
});

test('une date différente déjà disponible lors de la tentative reste une erreur', () => {
  const input = fixture();
  input.yen.generated = '2026-07-18T09:00:00Z';
  const report = auditRiskFlow(input, now);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some((error) => error.includes('date agrégée différente')));
});

test('une valeur différente sans publication concurrente reste une erreur', () => {
  const input = fixture();
  input.energy.composite.score = 43.8;
  const report = auditRiskFlow(input, now);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some((error) => error.includes('valeur agrégée 42 != producteur 44')));
});

test('les demi-unités suivent le même arrondi vers pair que l’agrégateur Python', () => {
  const input = fixture();
  const energy = input.aggregate.indices.find((item) => item.key === 'energie');
  input.energy.composite.score = 46.5;
  energy.value = 46;
  assert.equal(auditRiskFlow(input, now).ok, true);

  input.energy.composite.score = 47.5;
  energy.value = 48;
  assert.equal(auditRiskFlow(input, now).ok, true);
});

test('une horloge producteur franchement future reste une erreur', () => {
  const input = fixture();
  input.yen.generated = '2026-07-18T10:06:00Z';
  const report = auditRiskFlow(input, now);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some((error) => error.includes('plus de cinq minutes dans le futur')));
});

test('une date producteur sans fuseau explicite rompt le contrat', () => {
  const input = fixture();
  input.eu.generated_at = '2026-07-18 07:49';
  const report = auditRiskFlow(input, now);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some((error) => error.includes('eu: date producteur sans fuseau explicite')));
});

test('une qualité dégradée reste verte mais sa cause remonte dans GitHub', () => {
  const input = fixture();
  const energy = input.aggregate.indices.find((item) => item.key === 'energie');
  energy.qualityStatus = 'degraded';
  energy.fallbackUsed = false;
  energy.fallbackLayer = null;
  energy.warnings = ['WTI EIA quotidien différé de six jours'];
  const report = auditRiskFlow(input, now);
  assert.equal(report.ok, true);
  assert.ok(report.warnings.some((warning) => warning.includes('WTI EIA quotidien différé')));
});

test('la provenance EDGAR partielle reste visible sans simuler une panne', () => {
  const report = auditRiskFlow(fixture(), now);
  assert.equal(report.ok, true);
  assert.ok(report.warnings.some((warning) => warning.includes('fraîcheur EDGAR amont non attestée')));
  assert.ok(report.warnings.some((warning) => warning.includes('servie depuis son cache')));
});

test('un repli ou une récupération Confluence trop ancienne fait échouer le moniteur', () => {
  const input = fixture();
  input.confluence.sourceStatus = 'fallback';
  input.confluence.fallbackUsed = true;
  input.confluence.fallbackReason = 'HTTP 503';
  input.confluence.lastSuccessAt = '2026-07-18T08:30:00Z';
  const report = auditRiskFlow(input, now);
  assert.equal(report.ok, false);
  assert.ok(report.errors.some((error) => error.includes('confluence: repli actif')));
  assert.ok(report.errors.some((error) => error.includes('dernière récupération trop ancienne')));
});
