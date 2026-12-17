export const SIGNAL_FRESHNESS_KEYS = ['us', 'eu', 'yen', 'energie', 'debt'];
export const SIGNAL_FRESHNESS_TIMELINESS_STATUSES = ['fresh', 'stale', 'unknown'];
export const SIGNAL_FRESHNESS_SOURCE_STATUSES = ['ok', 'fallback', 'missing'];
export const SIGNAL_FRESHNESS_QUALITY_STATUSES = [
  'nominal',
  'degraded',
  'official-delayed',
  'unknown',
  'missing',
];
export const SIGNAL_FRESHNESS_COVERAGE_STATUSES = ['complete', 'partial', 'missing'];
export const SIGNAL_FRESHNESS_MISSING_FIELDS = [
  'signalPresent',
  'observedAt',
  'sourcePublishedAt',
  'retrievedAt',
  'lastAttemptAt',
  'lastSuccessAt',
  'computedAt',
  'staleAfter',
];

const coverageProperties = Object.fromEntries(
  SIGNAL_FRESHNESS_MISSING_FIELDS.map((field) => [field, { type: 'boolean' }]),
);

export const SIGNAL_FRESHNESS_COVERAGE_OPENAPI_SCHEMA = {
  type: 'object',
  required: SIGNAL_FRESHNESS_MISSING_FIELDS,
  additionalProperties: false,
  properties: coverageProperties,
};

export const SIGNAL_FRESHNESS_OPENAPI_SCHEMA = {
  type: 'object',
  required: [
    'key',
    'label',
    'source',
    'methodology',
    'observedAt',
    'sourcePublishedAt',
    'sourceCheckedAt',
    'retrievedAt',
    'lastAttemptAt',
    'lastSuccessAt',
    'computedAt',
    'staleAfter',
    'expiresAt',
    'timelinessStatus',
    'sourceStatus',
    'qualityStatus',
    'fallbackUsed',
    'fallbackReason',
    'warnings',
    'coverageStatus',
    'coverage',
    'missing',
    'note',
  ],
  additionalProperties: false,
  properties: {
    key: { enum: SIGNAL_FRESHNESS_KEYS },
    label: { type: 'string' },
    source: { type: 'string', format: 'uri' },
    methodology: { type: 'string', format: 'uri' },
    observedAt: { type: ['string', 'null'], format: 'date-time' },
    sourcePublishedAt: { type: ['string', 'null'], format: 'date-time' },
    sourceCheckedAt: { type: ['string', 'null'], format: 'date-time' },
    retrievedAt: { type: ['string', 'null'], format: 'date-time' },
    lastAttemptAt: { type: ['string', 'null'], format: 'date-time' },
    lastSuccessAt: { type: ['string', 'null'], format: 'date-time' },
    computedAt: { type: 'string', format: 'date-time' },
    staleAfter: { type: 'string', pattern: '^P(?:\\d+D|T\\d+H)$' },
    expiresAt: { type: ['string', 'null'], format: 'date-time' },
    timelinessStatus: { enum: SIGNAL_FRESHNESS_TIMELINESS_STATUSES },
    sourceStatus: { enum: SIGNAL_FRESHNESS_SOURCE_STATUSES },
    qualityStatus: { enum: SIGNAL_FRESHNESS_QUALITY_STATUSES },
    fallbackUsed: { type: 'boolean' },
    fallbackReason: { type: ['string', 'null'] },
    warnings: { type: 'array', items: { type: 'string' } },
    coverageStatus: { enum: SIGNAL_FRESHNESS_COVERAGE_STATUSES },
    coverage: { $ref: '#/components/schemas/SignalFreshnessCoverage' },
    missing: { type: 'array', items: { enum: SIGNAL_FRESHNESS_MISSING_FIELDS } },
    note: { type: 'string' },
  },
};

const SIGNAL_STALE_AFTER = {
  us: 'PT36H',
  eu: 'PT36H',
  yen: 'PT12H',
  energie: 'PT6H',
  debt: 'PT6H',
};
const RISK_SIGNAL_META = {
  us: { label: 'US Macro Dashboard', source: 'https://us.l0g.fr', methodology: `https://l0g.fr/methodologie/us-macro/` },
  eu: { label: 'EU Macro Dashboard', source: 'https://euro.l0g.fr', methodology: `https://l0g.fr/methodologie/euro-macro/` },
  yen: { label: 'Yen Carry Monitor', source: 'https://yct.l0g.fr', methodology: `https://l0g.fr/methodologie/yen-carry/` },
  energie: { label: 'Energie Monitor', source: 'https://energie.l0g.fr', methodology: `https://l0g.fr/methodologie/energie/` },
  debt: { label: 'Debt Risk Radar', source: 'https://debt.l0g.fr', methodology: `https://l0g.fr/methodologie/debt-risk-radar/` },
};

function isoDateTimeOrNull(value) {
  if (typeof value !== 'string' || !value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString();
}

function durationMilliseconds(value) {
  if (typeof value !== 'string') return null;
  const days = value.match(/^P(\d+)D$/);
  if (days) return Number(days[1]) * 24 * 60 * 60 * 1000;
  const hours = value.match(/^PT(\d+)H$/);
  if (hours) return Number(hours[1]) * 60 * 60 * 1000;
  return null;
}

function addDurationIso(value, duration) {
  const date = new Date(value);
  const milliseconds = durationMilliseconds(duration);
  if (milliseconds == null || !Number.isFinite(milliseconds)) return null;
  date.setTime(date.getTime() + milliseconds);
  return Number.isFinite(date.getTime()) ? date.toISOString() : null;
}

export function buildSignalFreshness(risk, computedAt) {
  const indexed = new Map((risk?.indices ?? []).map((item) => [item.key, item]));

  return Object.entries(RISK_SIGNAL_META).map(([key, meta]) => {
    const item = indexed.get(key);
    const provenance = risk?.provenance?.[key] ?? {};
    const present = Boolean(item);
    const observedAt = isoDateTimeOrNull(String(item?.observedAt ?? provenance.observedAt ?? '') || null);
    const sourcePublishedAt = isoDateTimeOrNull(
      String(item?.sourcePublishedAt ?? item?.sourceUpdatedAt ?? provenance.sourcePublishedAt ?? provenance.generatedAt ?? '') || null,
    );
    const sourceCheckedAt = isoDateTimeOrNull(
      String(item?.sourceCheckedAt ?? provenance.sourceCheckedAt ?? '') || null,
    );
    const retrievedAt = isoDateTimeOrNull(
      String(item?.retrievedAt ?? provenance.retrievedAt ?? '') || null,
    );
    const lastAttemptAt = isoDateTimeOrNull(
      String(item?.lastAttemptAt ?? provenance.lastAttemptAt ?? '') || null,
    );
    const lastSuccessAt = isoDateTimeOrNull(
      String(item?.lastSuccessAt ?? provenance.lastSuccessAt ?? '') || null,
    );
    const staleAfter = item?.staleAfter || String(provenance.staleAfter ?? SIGNAL_STALE_AFTER[key] ?? 'P1D');
    // sourceCheckedAt atteste un contrôle amont sans prétendre que la donnée a
    // changé. À défaut, revenir à la publication puis à l'observation.
    const freshnessAnchor = sourceCheckedAt ?? sourcePublishedAt ?? observedAt;
    let expiresAt = freshnessAnchor ? addDurationIso(freshnessAnchor, staleAfter) : null;
    const validUntil = isoDateTimeOrNull(item?.validUntil);
    if (validUntil && expiresAt && validUntil < expiresAt) expiresAt = validUntil;
    const timelinessStatus = item?.timelinessStatus === 'stale' || (expiresAt && Date.parse(computedAt) >= Date.parse(expiresAt))
      ? 'stale'
      : expiresAt && item?.timelinessStatus !== 'unknown'
        ? 'fresh'
        : 'unknown';
    const sourceStatus = present
      ? item?.sourceStatus === 'fallback' || provenance.sourceStatus === 'fallback'
        ? 'fallback'
        : 'ok'
      : 'missing';
    const qualityStatus = String(item?.qualityStatus ?? provenance.qualityStatus ?? (present ? 'unknown' : 'missing'));
    const fallbackUsed = item?.fallbackUsed === true || provenance.fallbackUsed === true;
    const fallbackReason = item?.fallbackReason
      ? String(item.fallbackReason)
      : provenance.fallbackReason
        ? String(provenance.fallbackReason)
        : null;
    const coverage = {
      signalPresent: present,
      observedAt: Boolean(observedAt),
      sourcePublishedAt: Boolean(sourcePublishedAt),
      retrievedAt: Boolean(retrievedAt),
      lastAttemptAt: Boolean(lastAttemptAt),
      lastSuccessAt: Boolean(lastSuccessAt),
      computedAt: true,
      staleAfter: durationMilliseconds(staleAfter) !== null,
    };
    const missing = Object.entries(coverage)
      .filter(([, isCovered]) => !isCovered)
      .map(([field]) => field);

    return {
      key,
      label: meta.label,
      source: meta.source,
      methodology: meta.methodology,
      observedAt,
      sourcePublishedAt,
      sourceCheckedAt,
      retrievedAt,
      lastAttemptAt,
      lastSuccessAt,
      computedAt,
      staleAfter,
      expiresAt,
      timelinessStatus,
      sourceStatus,
      qualityStatus,
      fallbackUsed,
      fallbackReason,
      warnings: Array.isArray(item?.warnings) ? item.warnings.map(String).slice(0, 10) : [],
      coverageStatus: missing.length === 0 ? 'complete' : present ? 'partial' : 'missing',
      coverage,
      missing,
      note:
        'La fraîcheur est calculée par signal depuis la date du producteur ou, à défaut, son dernier succès. generated/updated de l’agrégat datent seulement l’assemblage.',
    };
  });
}
