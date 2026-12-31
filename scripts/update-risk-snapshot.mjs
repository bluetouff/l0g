import { renameSync, readFileSync, writeFileSync } from 'node:fs';
import { publicDiagnosticText, publicOperationalData } from '../src/lib/public-operations.mjs';

const RISK_PATH = 'public/risk.json';
const DEBT_SNAPSHOT_PATH = 'public/debt-latest.json';
const CONFLUENCE_PATH = 'public/confluence.json';
const DEFAULT_RISK_URL = 'https://l0g.fr/risk.json';
const DEFAULT_DEBT_URL = 'https://debt.l0g.fr/latest.json';
const DEFAULT_CONFLUENCE_URL = 'https://l0g.fr/confluence.json';
const MAX_REMOTE_BYTES = 2_000_000;

function trustedUrl(value, expectedHost, label) {
  const parsed = new URL(value);
  if (parsed.protocol !== 'https:' || parsed.hostname !== expectedHost || parsed.port || parsed.username || parsed.password) {
    throw new Error(`${label}: URL HTTPS ou hôte refusé`);
  }
  return parsed.href;
}

const riskUrl = trustedUrl(process.env.L0G_RISK_AGGREGATE_URL || DEFAULT_RISK_URL, 'l0g.fr', 'Agrégateur risk.json');
const debtUrl = trustedUrl(process.env.DEBT_RISK_LATEST_URL || DEFAULT_DEBT_URL, 'debt.l0g.fr', 'Debt Risk Radar latest.json');
const confluenceUrl = trustedUrl(process.env.L0G_CONFLUENCE_URL || DEFAULT_CONFLUENCE_URL, 'l0g.fr', 'Confluence l0g');
const attemptedAt = new Date().toISOString();

function assertNumber(value, label) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new Error(`${label} doit etre un nombre fini.`);
  }
  return value;
}

function statusFromScore(score) {
  if (score >= 80) return 'Stress';
  if (score >= 65) return 'Watch';
  if (score >= 50) return 'Elevated';
  return 'Calm';
}

function levelFromStatus(status) {
  switch (String(status).toLowerCase()) {
    case 'stress':
      return 'Stress';
    case 'watch':
      return 'Watch';
    case 'elevated':
      return 'Élevé';
    case 'calm':
      return 'Normal';
    default:
      return 'Signal';
  }
}

function toneFromStatus(status) {
  switch (String(status).toLowerCase()) {
    case 'stress':
      return 'stress';
    case 'watch':
    case 'elevated':
      return 'elevated';
    case 'calm':
      return 'calm';
    default:
      return 'moderate';
  }
}

function compactBucket(bucket) {
  return {
    key: bucket.bucket,
    label: bucket.label,
    score: bucket.score,
    status: bucket.status,
    weight: bucket.weight,
    metrics: bucket.metrics,
  };
}

function compactSource(source) {
  return {
    source: source.source,
    latestDate: source.latest_date,
    metrics: source.metrics,
    maxRisk: source.max_risk,
  };
}

function compactTopSignal(signal) {
  return {
    family: signal.family,
    name: signal.name,
    source: signal.source,
    date: signal.date,
    current: signal.current,
    unit: signal.unit,
    riskScore: signal.risk_score,
    signedZ: signal.signed_z,
    rationale: signal.rationale,
  };
}

function compactIssue(issue) {
  if (typeof issue === 'string') return issue;
  if (!issue || typeof issue !== 'object') return String(issue);
  const parts = [
    issue.source || issue.provider || issue.family || issue.name,
    issue.error || issue.message || issue.reason || issue.detail,
  ].filter(Boolean);
  if (parts.length) return parts.map(String).join(': ');
  return JSON.stringify(issue);
}

async function fetchJson(url, label) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(15_000),
    redirect: 'error',
    headers: {
      accept: 'application/json',
      'user-agent': 'l0g-risk-snapshot/2.0 (+https://l0g.fr/api/)',
    },
  });
  const declaredLength = Number(response.headers.get('content-length') || 0);
  if (!response.ok || declaredLength > MAX_REMOTE_BYTES) {
    await response.body?.cancel();
    if (!response.ok) throw new Error(`${label} indisponible: HTTP ${response.status}`);
    throw new Error(`${label}: réponse trop volumineuse`);
  }
  if (!response.body) throw new Error(`${label}: réponse vide`);

  // Content-Length may be absent or describe the compressed representation.
  // Exiting the loop cancels the stream before reading any further chunks.
  const bytes = new Uint8Array(MAX_REMOTE_BYTES);
  let length = 0;
  for await (const chunk of response.body) {
    if (chunk.byteLength > MAX_REMOTE_BYTES - length) {
      throw new Error(`${label}: réponse trop volumineuse`);
    }
    bytes.set(chunk, length);
    length += chunk.byteLength;
  }
  let data;
  try {
    const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes.subarray(0, length));
    data = JSON.parse(text);
  } catch {
    // Parser diagnostics may contain fragments of a private upstream response.
    throw new Error(`${label}: réponse JSON invalide`);
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error(`${label}: objet JSON attendu`);
  }
  validateTree(data);
  return data;
}

function validateTree(value, depth = 0) {
  if (depth > 32 || (typeof value === 'number' && !Number.isFinite(value))) {
    throw new Error('Structure ou valeur numérique non prise en charge.');
  }
  if (!value || typeof value !== 'object') return;
  for (const [key, child] of Object.entries(value)) {
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
      throw new Error('Clé JSON réservée.');
    }
    validateTree(child, depth + 1);
  }
}

function atomicJsonWrite(path, value) {
  if (![RISK_PATH, DEBT_SNAPSHOT_PATH, CONFLUENCE_PATH].includes(path)) {
    throw new Error('Destination de publication inconnue.');
  }
  const temporary = `${path}.tmp-${process.pid}`;
  writeFileSync(temporary, `${JSON.stringify(publicOperationalData(value), null, 2)}\n`, { encoding: 'utf8', flag: 'wx' });
  renameSync(temporary, path);
}

function safeError(error) {
  return publicDiagnosticText(String(error?.message || error || 'erreur inconnue'))
    .replace(/\s+/g, ' ')
    .replace(/(api[_-]?key|token|authorization)=?[^&\s]*/gi, '$1=[redacted]')
    .slice(0, 240);
}

function isoOrNull(value) {
  if (!value || Number.isNaN(Date.parse(value))) return null;
  return new Date(value).toISOString();
}

function hasObservationContract(item) {
  return Boolean(
    isoOrNull(item?.observedAt)
    && item?.observedAtMethod === 'latest-component-observation'
    && isoOrNull(item?.observationWindow?.oldest)
    && isoOrNull(item?.observationWindow?.latest),
  );
}

function observationContract(sources) {
  const ceiling = Date.parse(attemptedAt) + 24 * 60 * 60 * 1000;
  const entries = (Array.isArray(sources) ? sources : [])
    .map((source, index) => ({
      key: String(source?.source || `source-${index}`),
      raw: source?.latest_date || source?.latestDate || null,
    }))
    .map((entry) => ({ ...entry, value: isoOrNull(entry.raw && `${entry.raw}T00:00:00Z`) }))
    .filter((entry) => entry.value && Date.parse(entry.value) <= ceiling)
    .sort((left, right) => Date.parse(left.value) - Date.parse(right.value));
  if (!entries.length) throw new Error('sources: date économique amont absente');
  return {
    observedAt: entries.at(-1).value,
    observedAtMethod: 'latest-component-observation',
    observationWindow: { oldest: entries[0].value, latest: entries.at(-1).value },
    observationTimePrecision: 'date',
    componentDates: Object.fromEntries(entries.map((entry) => [entry.key, entry.raw])),
    observationStatus: 'known',
    coverageStatus: 'complete',
    missing: [],
    backtestUsable: true,
  };
}

// The new energy detail is public provenance, never a copy of upstream diagnostics.
function publicEnergySources(sources) {
  const oil = Array.isArray(sources.oil) && sources.oil.includes('eia') ? ['eia'] : [];
  const energy = {};
  for (const key of [
    'brent', 'wti', 'brent_wti_spread', 'crude_stocks_us', 'henry_hub', 'gas_storage_eu',
    'elec_fr', 'elec_de', 'fossil_share_fr', 'co2_fr', 'cftc_wti_net', 'cftc_natgas_net',
  ]) {
    const row = sources.energy[key];
    if (!['nominal', 'official-delayed', 'cached-current', 'stale', 'unavailable', 'invalidated'].includes(row?.status)) continue;
    const entry = { status: row.status };
    if (typeof row.fallbackUsed === 'boolean') entry.fallbackUsed = row.fallbackUsed;
    if (['not-required', 'confirmed', 'divergent', 'regressed', 'unavailable'].includes(row.checkStatus)) {
      entry.checkStatus = row.checkStatus;
    }
    for (const field of ['date', 'historyDate', 'recentDate']) {
      const value = row[field];
      if (value === null || (typeof value === 'string'
          && /^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z)?$/.test(value)
          && isoOrNull(value)?.startsWith(value.slice(0, 10)))) entry[field] = value;
    }
    energy[key] = entry;
  }
  return { oil, energy };
}

function freshnessDefaults(item, key) {
  const durations = { us: 'PT36H', eu: 'PT36H', yen: 'PT12H', energie: 'PT6H', debt: 'PT6H' };
  const observationComplete = hasObservationContract(item);
  return {
    ...item,
    ...(key === 'energie' && item.componentSources?.energy && {
      componentSources: publicEnergySources(item.componentSources),
    }),
    sourceStatus: item.sourceStatus || 'ok',
    qualityStatus: item.qualityStatus || 'unknown',
    fallbackUsed: item.fallbackUsed === true,
    fallbackLayer: item.fallbackLayer || null,
    fallbackReason: item.fallbackReason || null,
    sourceUpdatedAt: isoOrNull(item.sourceUpdatedAt),
    sourcePublishedAt: isoOrNull(item.sourcePublishedAt || item.sourceUpdatedAt),
    retrievedAt: isoOrNull(item.retrievedAt) || attemptedAt,
    lastAttemptAt: isoOrNull(item.lastAttemptAt) || attemptedAt,
    lastSuccessAt: isoOrNull(item.lastSuccessAt) || attemptedAt,
    staleAfter: item.staleAfter || durations[key] || 'P1D',
    ageSeconds: typeof item.ageSeconds === 'number' ? item.ageSeconds : null,
    timelinessStatus: ['fresh', 'stale', 'unknown'].includes(item.timelinessStatus)
      ? item.timelinessStatus
      : 'unknown',
    sourceSnapshotUrl: item.sourceSnapshotUrl || null,
    warnings: Array.isArray(item.warnings) ? item.warnings.map(String).slice(0, 10) : [],
    observedAt: observationComplete ? isoOrNull(item.observedAt) : null,
    observedAtMethod: observationComplete ? item.observedAtMethod : null,
    observationWindow: observationComplete ? {
      oldest: isoOrNull(item.observationWindow.oldest),
      latest: isoOrNull(item.observationWindow.latest),
    } : null,
    observationTimePrecision: observationComplete ? (item.observationTimePrecision || 'date-time') : null,
    observationStatus: observationComplete ? 'known' : 'missing',
    coverageStatus: observationComplete ? 'complete' : 'partial',
    missing: observationComplete ? [] : ['observedAt'],
    backtestUsable: observationComplete && item.backtestUsable !== false
      && !(key === 'yen' && (item.sourceStatus === 'fallback' || item.fallbackUsed)),
  };
}

function markFallback(item, key, reason, layer = 'site-build') {
  const current = freshnessDefaults(item, key);
  return {
    ...current,
    ...(key === 'yen' && { backtestUsable: false, validUntil: null }),
    sourceStatus: 'fallback',
    qualityStatus: 'degraded',
    fallbackUsed: true,
    fallbackLayer: layer,
    fallbackReason: reason,
    lastAttemptAt: attemptedAt,
    warnings: [...new Set([reason, ...current.warnings])].slice(0, 10),
  };
}

function mergeAggregate(previous, aggregate) {
  if (!Array.isArray(aggregate?.indices)) {
    throw new Error('agrégateur: indices doit être un tableau');
  }
  const indices = aggregate.indices.map((item) => {
    const normalized = freshnessDefaults(item, item.key);
    // A build can consume the previous live aggregator during a rolling release.
    // Correct only its exact EIA delay marker, never a technical fallback.
    if (item.key === 'energie' && item.sourceStatus === 'ok'
        && item.qualityStatus === 'official-delayed' && item.fallbackUsed === true
        && item.fallbackLayer === 'producer' && item.cacheUsed !== true
        && !item.componentSources?.energy
        && item.fallbackReason === 'Brent et WTI utilisent le spot quotidien EIA officiel différé.') {
      normalized.fallbackUsed = false;
      normalized.fallbackLayer = null;
      normalized.fallbackReason = null;
      normalized.warnings = [...new Set([item.fallbackReason, ...normalized.warnings])].slice(0, 10);
    }
    if (normalized.observationStatus === 'known') return normalized;
    return markFallback(
      normalized,
      item.key,
      'Agrégateur sans date économique observedAt; valeur indisponible jusqu’au contrat v2 complet.',
    );
  });
  return {
    ...previous,
    software: aggregate.software,
    schema: aggregate.schema || 'https://l0g.fr/schemas/risk-aggregate.json',
    version: aggregate.version || '1-legacy',
    generated: attemptedAt,
    updated: aggregate.updated || aggregate.generated || previous.updated || null,
    aggregateGeneratedAt: aggregate.generated || aggregate.updated || null,
    aggregateRetrievedAt: attemptedAt,
    indices,
    provenance: { ...(previous.provenance || {}), ...(aggregate.provenance || {}) },
  };
}

function aggregateFallback(previous, reason) {
  return {
    ...previous,
    generated: attemptedAt,
    aggregateRetrievedAt: null,
    indices: (previous.indices || []).map((item) =>
      item.key === 'debt' ? item : markFallback(item, item.key, reason)),
  };
}

function confluenceContract(value) {
  if (String(value?.version) !== '2' || !Array.isArray(value?.items)) {
    throw new Error('confluence: contrat v2 absent ou invalide');
  }
  if (!isoOrNull(value.lastAttemptAt) || !isoOrNull(value.lastSuccessAt)) {
    throw new Error('confluence: dates de santé absentes');
  }
  // Only publish the fields of the producer's v2 contract.
  const fields = [
    'schema', 'version', 'generated', 'updated', 'retrievedAt', 'lastAttemptAt', 'lastSuccessAt',
    'sourceStatus', 'qualityStatus', 'fallbackUsed', 'fallbackReason', 'staleAfter', 'ageSeconds',
    'timelinessStatus', 'provenanceStatus', 'source', 'freshness', 'filingEvents', 'items',
    'lastKnownCount', 'note',
  ];
  return Object.fromEntries(fields.filter(key => Object.hasOwn(value, key)).map(key => [key, value[key]]));
}

function confluenceFallback(previous, reason) {
  const lastSuccessAt = isoOrNull(previous?.lastSuccessAt || previous?.retrievedAt || previous?.updated);
  const ageSeconds = lastSuccessAt
    ? Math.max(0, Math.round((Date.parse(attemptedAt) - Date.parse(lastSuccessAt)) / 1000))
    : null;
  return {
    schema: 'https://l0g.fr/schemas/confluence-snapshot.json',
    version: '2',
    generated: attemptedAt,
    updated: lastSuccessAt,
    retrievedAt: lastSuccessAt,
    lastAttemptAt: attemptedAt,
    lastSuccessAt,
    sourceStatus: 'fallback',
    qualityStatus: 'degraded',
    fallbackUsed: true,
    fallbackReason: reason,
    staleAfter: 'PT26H',
    ageSeconds,
    timelinessStatus: ageSeconds == null ? 'unknown' : ageSeconds > 26 * 3600 ? 'stale' : 'fresh',
    provenanceStatus: 'partial',
    source: previous?.source || { name: '13FLOW', url: 'https://13flow.eu/api/signals/confluence?window=90&min_score=0' },
    freshness: previous?.freshness || {
      l0gRetrievedAt: lastSuccessAt,
      upstreamGeneratedAt: null,
      institutionalReportDate: null,
      upstreamServedFromCache: null,
      edgarRefreshVerified: false,
    },
    filingEvents: previous?.filingEvents ? {
      ...previous.filingEvents,
      status: 'unavailable',
      lastAttemptAt: attemptedAt,
    } : null,
    items: [],
    note: 'Copie statique retirée après échec de synchronisation. Consulter /confluence.json pour le contrat opérationnel vivant.',
  };
}

function updateRiskSnapshot(risk, latest) {
  const overall = assertNumber(
    Object.hasOwn(latest?.score || {}, 'current_stress')
      ? latest.score.current_stress
      : latest?.score?.overall,
    'score.current_stress',
  );
  const rounded = Math.round(overall);
  if (overall < 0 || overall > 100) throw new Error('Score dette hors echelle.');
  const status = latest?.score?.status || statusFromScore(overall);
  const generatedAt = latest?.generated_at;
  if (!generatedAt || Number.isNaN(Date.parse(generatedAt))) {
    throw new Error('generated_at doit etre une date ISO valide.');
  }
  const method = latest.methodology;
  if (method != null) {
    if (method.id !== 'us-debt-institutional' || method.version !== '2.0' || latest.schema_version !== '1.2') {
      throw new Error('Methode dette non reconnue.');
    }
    const generated = Date.parse(generatedAt);
    const expires = Date.parse(latest.valid_until);
    const attempted = Date.parse(attemptedAt);
    if (!(generated <= attempted + 60_000 && attempted < expires && expires > generated && expires - generated <= 3_600_000)) {
      throw new Error('Publication dette perimee ou dates invalides.');
    }
    if (latest.score.expected_signals !== 31 || latest.score.eligible_signals !== 31 || latest.score.coverage !== 1) {
      throw new Error('Couverture institutionnelle dette incomplete.');
    }
  }
  const revision = typeof latest.source_sha === 'string' && /^[a-f0-9]{40}$/.test(latest.source_sha)
    ? latest.source_sha : null;
  const cacheUsed = latest.quality?.status === 'cached';
  if (cacheUsed && (latest.quality.policy_version !== '3'
    || !Array.isArray(latest.quality.cached_signals) || !latest.quality.cached_signals.length)) {
    throw new Error('Provenance du cache dette absente ou non reconnue.');
  }

  if (!Array.isArray(risk.indices)) {
    throw new Error('public/risk.json doit exposer un tableau indices.');
  }
  const observation = observationContract(latest.sources);

  const debtSignal = {
    key: 'debt',
    value: rounded,
    rawValue: overall,
    producerRepository: 'https://github.com/bluetouff/debt-risk-radar',
    producerRevision: revision,
    producerRevisionStatus: revision ? 'reported' : 'unreported',
    methodologyId: method?.id || null,
    methodologyVersion: method?.version || null,
    validUntil: latest.valid_until || null,
    scale: 100,
    level: levelFromStatus(status),
    tone: toneFromStatus(status),
    ...observation,
    sourceStatus: 'ok',
    qualityStatus: cacheUsed || (Array.isArray(latest.issues) && latest.issues.length) || latest.quality?.status === 'degraded'
      ? 'degraded' : latest.quality?.status === 'official-delayed' ? 'official-delayed' : 'nominal',
    freshnessPolicyVersion: latest.quality?.policy_version || null,
    cacheUsed,
    fallbackUsed: cacheUsed,
    fallbackLayer: cacheUsed ? 'producer' : null,
    fallbackReason: null,
    sourceUpdatedAt: new Date(generatedAt).toISOString(),
    sourcePublishedAt: new Date(generatedAt).toISOString(),
    retrievedAt: attemptedAt,
    lastAttemptAt: attemptedAt,
    lastSuccessAt: attemptedAt,
    staleAfter: 'PT6H',
    ageSeconds: Math.max(0, Math.round((Date.parse(attemptedAt) - Date.parse(generatedAt)) / 1000)),
    timelinessStatus: Date.parse(attemptedAt) - Date.parse(generatedAt) > 6 * 3600 * 1000 ? 'stale' : 'fresh',
    sourceSnapshotUrl: latest.latest_json_url || debtUrl,
    warnings: cacheUsed
      ? ['Cache source validé réutilisé dans ses limites publiées ; dates d’origine conservées.']
      : latest.quality?.status === 'official-delayed'
      ? ['Publication trimestrielle FRED différée, dernière observation officielle confirmée ; période d’origine conservée.']
      : Array.isArray(latest.issues) ? latest.issues.map(compactIssue).slice(0, 10) : [],
  };

  const index = risk.indices.findIndex((item) => item.key === 'debt');
  if (index === -1) {
    risk.indices.push(debtSignal);
  } else {
    risk.indices[index] = { ...risk.indices[index], ...debtSignal };
  }

  risk.provenance = {
    ...(risk.provenance || {}),
    debt: {
      label: latest.name || 'Debt Risk Radar',
      source: latest.public_url || 'https://debt.l0g.fr/',
      latestJsonUrl: latest.latest_json_url || debtUrl,
      methodology: 'https://l0g.fr/methodologie/debt-risk-radar/',
      calculator: 'https://github.com/bluetouff/debt-risk-radar',
      calculatorRevision: revision,
      methodologyId: method?.id || null,
      methodologyVersion: method?.version || null,
      validUntil: latest.valid_until || null,
      generatedAt,
      observedAt: observation.observedAt,
      retrievedAt: attemptedAt,
      sourceStatus: debtSignal.sourceStatus,
      qualityStatus: debtSignal.qualityStatus,
      fallbackUsed: debtSignal.fallbackUsed,
      lastAttemptAt: debtSignal.lastAttemptAt,
      lastSuccessAt: debtSignal.lastSuccessAt,
      staleAfter: debtSignal.staleAfter,
      schemaVersion: latest.schema_version || null,
      scoreRaw: overall,
      scoreRounded: rounded,
      status,
      coverage: typeof latest?.score?.coverage === 'number' ? latest.score.coverage : null,
      coverageNote: latest?.score?.coverage_note || null,
      issues: Array.isArray(latest.issues) ? latest.issues.map(compactIssue) : [],
      thresholds: latest.thresholds || null,
      refresh: latest.refresh || null,
      scope: latest.scope || null,
      buckets: Array.isArray(latest?.score?.buckets) ? latest.score.buckets.map(compactBucket) : [],
      sources: Array.isArray(latest.sources) ? latest.sources.map(compactSource) : [],
      topSignals: Array.isArray(latest.top_signals) ? latest.top_signals.slice(0, 10).map(compactTopSignal) : [],
      calculation:
        'Value is Math.round(score.current_stress) from Debt Risk Radar latest.json. Method 2.0 requires all 31 institutional current signals; CBO and ETF prices are excluded; no neutral imputation. Earlier snapshots retain their original methodology.',
    },
  };

  return risk;
}

function updateSummary(risk) {
  const required = ['us', 'eu', 'yen', 'energie', 'debt'];
  const byKey = new Map((risk.indices || []).map((item) => [item.key, item]));
  const missing = required.filter((key) => !byKey.has(key)).map((key) => ({ key, reason: 'signal absent' }));
  const items = [...byKey.values()];
  const summary = {
    expected: required.length,
    present: items.length,
    ok: items.filter((item) => item.sourceStatus === 'ok').length,
    fallback: items.filter((item) => item.fallbackUsed === true).length,
    delayed: items.filter((item) => item.qualityStatus === 'official-delayed').length,
    stale: items.filter((item) => item.timelinessStatus === 'stale').length,
    degraded: items.filter((item) => !['nominal'].includes(item.qualityStatus)).length,
    missing,
  };
  risk.status = !items.length
    ? 'failed'
    : summary.fallback || summary.stale || summary.degraded || summary.missing.length
      ? 'degraded'
      : 'ok';
  risk.summary = summary;
  risk.note =
    'Best-effort explicite : updated date l’assemblage amont ; la fraîcheur et les replis se lisent signal par signal.';
  return risk;
}

const previous = JSON.parse(readFileSync(RISK_PATH, 'utf8'));
const previousConfluence = JSON.parse(readFileSync(CONFLUENCE_PATH, 'utf8'));
let risk;
try {
  risk = mergeAggregate(previous, await fetchJson(riskUrl, 'Agrégateur risk.json'));
} catch (error) {
  const reason = `Agrégateur indisponible au build: ${safeError(error)}`;
  console.warn(reason);
  risk = aggregateFallback(previous, reason);
}

try {
  risk = updateRiskSnapshot(risk, await fetchJson(debtUrl, 'Debt Risk Radar latest.json'));
} catch (error) {
  const reason = `Debt Risk Radar indisponible au build: ${safeError(error)}`;
  console.warn(reason);
  // Le score agrégé et la provenance locale peuvent dater de publications
  // différentes. Un repli reprend la paire précédente, jamais leur mélange.
  const previousDebt = previous.indices?.find((item) => item.key === 'debt');
  const previousDebtProvenance = previous.provenance?.debt;
  if (!Number.isFinite(previousDebt?.value)
    || !Number.isFinite(previousDebtProvenance?.scoreRaw)
    || previousDebt.value !== previousDebtProvenance?.scoreRounded) {
    throw new Error('Debt Risk Radar: aucune paire valeur/provenance cohérente pour le repli.');
  }
  const fallbackDebt = {
    ...markFallback(previousDebt, 'debt', reason),
    backtestUsable: false,
  };
  const index = (risk.indices || []).findIndex((item) => item.key === 'debt');
  if (index >= 0) risk.indices[index] = fallbackDebt;
  else risk.indices.push(fallbackDebt);
  risk.provenance = {
    ...(risk.provenance || {}),
    debt: {
      ...previousDebtProvenance,
      sourceStatus: 'fallback',
      qualityStatus: 'degraded',
      fallbackUsed: true,
      fallbackReason: reason,
      lastAttemptAt: attemptedAt,
    },
  };
}

const updated = updateSummary(risk);
atomicJsonWrite(RISK_PATH, updated);

try {
  atomicJsonWrite(CONFLUENCE_PATH, confluenceContract(await fetchJson(confluenceUrl, 'Confluence l0g')));
} catch (error) {
  const reason = `Confluence indisponible au build: ${safeError(error)}`;
  console.warn(reason);
  atomicJsonWrite(CONFLUENCE_PATH, confluenceFallback(previousConfluence, reason));
}

const debt = updated.indices.find((item) => item.key === 'debt');
const debtProvenance = updated.provenance.debt;
if (debt && debtProvenance) {
  atomicJsonWrite(DEBT_SNAPSHOT_PATH, {
    schema: 'https://l0g.fr/schemas/debt-risk-snapshot.json',
    version: '2',
    generated: debtProvenance.generatedAt,
    retrievedAt: debtProvenance.retrievedAt,
    status: debt.sourceStatus,
    signal: debt,
    provenance: debtProvenance,
  });
}

console.log(
  `Risk snapshot -> ${updated.status}; ${updated.summary.present}/${updated.summary.expected} signaux; ` +
  `${updated.summary.fallback} repli(s), ${updated.summary.delayed} différé(s), ${updated.summary.stale} ancien(s).`,
);
