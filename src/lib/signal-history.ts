import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  SIGNAL_KEYS,
  riskSignalMeta,
  type RiskSignalKey,
} from '../config/risk-signals.ts';
import { loadBlackBoxArchive, type ArchiveFrame } from './black-box-archive.ts';
import { publicDiagnosticText, publicSnapshotUrl } from './public-operations.mjs';

const SITE = 'https://l0g.fr';
const VERSION = '2';
const SIGNAL_GENERATED_AT = process.env.L0G_BUILD_TIMESTAMP || new Date().toISOString();

export type SignalKey = RiskSignalKey;
export type MethodologyVersionStatus = 'versioned' | 'unversioned-legacy';
export type SignalEvidenceTier = 'attested-archive' | 'operational-archive' | 'current-snapshot';

type RiskIndexInput = {
  key?: string;
  value?: number;
  rawValue?: number;
  scale?: number;
  level?: string;
  tone?: string;
  sourceStatus?: string;
  qualityStatus?: string;
  fallbackUsed?: boolean;
  fallbackReason?: string | null;
  sourceUpdatedAt?: string | null;
  sourcePublishedAt?: string | null;
  observedAt?: string | null;
  retrievedAt?: string | null;
  lastAttemptAt?: string | null;
  lastSuccessAt?: string | null;
  staleAfter?: string;
  timelinessStatus?: string;
  producerRepository?: string | null;
  producerRevision?: string | null;
  producerRevisionStatus?: string;
};

type ProducerDeployment = {
  repository?: string;
  revision?: string;
};

type ProducerRevisions = {
  producers?: Partial<Record<SignalKey, ProducerDeployment>>;
};

type RiskEventInput = {
  ts?: string;
  key?: string;
  label?: string;
  from?: string;
  to?: string;
  value?: number;
  tone?: string;
  source?: string;
};

export type SignalObservation = {
  recordType: 'observation';
  schemaVersion: string;
  recordId: string;
  sourceRecordId: string | null;
  instrument: SignalKey;
  seriesId: string;
  seriesSlug: string;
  name: string;
  shortName: string;
  citationName: string;
  label: string;
  seriesDate: string;
  observedAt: string | null;
  sourcePublishedAt: string | null;
  retrievedAt: string | null;
  computedAt: string;
  archivedAt: string | null;
  value: number | null;
  rawValue: number | null;
  scale: number;
  level: string | null;
  tone: string | null;
  identityVersion: string;
  methodologyVersion: string | null;
  methodologyVersionStatus: MethodologyVersionStatus;
  methodologyEffectiveFrom: string;
  sourceUrl: string;
  methodologyUrl: string;
  methodologyChangelogUrl: string;
  sourceSnapshotUrl: string;
  calculatorRepo: string | null;
  calculatorRevision: string | null;
  snapshotHash: string;
  archiveFrameId: string | null;
  archiveFrameHash: string | null;
  appendOnlyVerified: boolean;
  evidenceTier: SignalEvidenceTier;
  sourceStatus: 'ok' | 'fallback' | 'unknown';
  qualityStatus: 'nominal' | 'degraded' | 'official-delayed' | 'unknown';
  fallbackUsed: boolean;
  fallbackReason: string | null;
  pointInTime: boolean;
  backtestUsable: boolean;
  limitations: string[];
};

export type SignalLevelChange = {
  recordType: 'level-change';
  schemaVersion: string;
  eventId: string;
  instrument: SignalKey;
  seriesId: string;
  seriesSlug: string;
  name: string;
  label: string;
  observedAt: string | null;
  previousLevel: string | null;
  currentLevel: string | null;
  value: number | null;
  tone: string | null;
  sourceUrl: string;
  methodologyUrl: string;
  pointInTime: boolean;
  backtestUsable: boolean;
  limitations: string[];
};

export type SignalSeriesMetadata = {
  key: SignalKey;
  label: string;
  seriesId: string;
  slug: string;
  name: string;
  shortName: string;
  citationName: string;
  description: string;
  dashboardLabel: string;
  identityVersion: string;
  identityEffectiveFrom: string;
  methodologyVersion: string;
  methodologyEffectiveFrom: string;
  source: string;
  methodology: string;
  methodologyChangelog: string;
  page: string;
  downloads: {
    json: string;
    ndjson: string;
    csv: string;
    svg: string;
  };
  recommendedCitation: string;
  coverage: {
    observations: number;
    appendOnlyVerifiedObservations: number;
    attestedObservations: number;
    operationalObservations: number;
    currentObservations: number;
    firstSeriesDate: string | null;
    lastSeriesDate: string | null;
    firstObservedAt: string | null;
    lastObservedAt: string | null;
  };
};

export type SignalHistoryPolicy = {
  purpose: string;
  appendOnlyTarget: string;
  dateDiscipline: string;
  methodologyDiscipline: string;
  noRetroactiveBackfill: string;
  backtestRule: string;
  caveat: string;
  license: string;
  attribution: string;
};

export type SignalSurface = {
  schema: string;
  version: string;
  generated: string;
  coverage: {
    observations: number;
    appendOnlyVerifiedObservations: number;
    methodologyVersionedObservations: number;
    attestedObservations: number;
    operationalObservations: number;
    currentObservations: number;
    archiveFrames: number;
    levelChanges: number;
    instruments: SignalKey[];
    firstSeriesDate: string | null;
    lastSeriesDate: string | null;
    firstObservedAt: string | null;
    lastObservedAt: string | null;
    pointInTime: boolean;
    operationalImport: {
      status: string;
      source: string;
      attemptedAt: string | null;
      retrievedAt: string | null;
      rows: number | null;
      dailyObservations: number;
      firstSnapshot: string | null;
      lastSnapshot: string | null;
      sampling: string;
      reason: string | null;
    };
  };
  policy: SignalHistoryPolicy;
  instruments: SignalSeriesMetadata[];
  current: Partial<Record<SignalKey, SignalObservation>>;
  observations: SignalObservation[];
  levelChanges: SignalLevelChange[];
};

function stableStringify(value: unknown): string {
  if (value === null || typeof value !== 'object') return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map((item) => stableStringify(item)).join(',')}]`;
  const record = value as Record<string, unknown>;
  return `{${Object.keys(record)
    .sort()
    .map((key) => `${JSON.stringify(key)}:${stableStringify(record[key])}`)
    .join(',')}}`;
}

function sha256(value: string) {
  return createHash('sha256').update(value, 'utf8').digest('hex');
}

function readJson<T>(rel: string, fallback: T): T {
  try {
    return JSON.parse(readFileSync(join(process.cwd(), rel), 'utf-8')) as T;
  } catch {
    return fallback;
  }
}

const producerRevisions = readJson<ProducerRevisions>(
  'ops/risk-aggregator/producer-revisions.json',
  { producers: {} },
);

function verifiedProducerProvenance(
  key: SignalKey,
  repository: unknown,
  revision: unknown,
  revisionStatus: unknown,
) {
  const expected = producerRevisions.producers?.[key];
  const meta = riskSignalMeta[key];
  if (
    revisionStatus !== 'reported'
    || typeof repository !== 'string'
    || typeof revision !== 'string'
    || !/^[a-f0-9]{40}$/.test(revision)
    || repository !== expected?.repository
    || revision !== expected?.revision
    || (meta.calculation?.sourceCode && meta.calculation.sourceCode !== expected.repository)
    || (meta.calculation?.sourceRevision && meta.calculation.sourceRevision !== expected.revision)
  ) {
    return null;
  }
  return {
    methodologyVersion: meta.identity.methodologyVersion,
    calculatorRepo: expected.repository,
    calculatorRevision: expected.revision,
  };
}

function isoOrNull(value: unknown): string | null {
  if (!value) return null;
  const date = new Date(String(value));
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString();
}

function signalKey(value: unknown): SignalKey | null {
  return SIGNAL_KEYS.includes(value as SignalKey) ? (value as SignalKey) : null;
}

function uniqueStrings(values: string[]) {
  return [...new Set(values.filter(Boolean))];
}

function seriesUrls(key: SignalKey) {
  const slug = riskSignalMeta[key].identity.slug;
  const root = `${SITE}/api/v1/signals/${slug}/history`;
  return {
    page: `${SITE}/series/${slug}/`,
    downloads: {
      json: `${root}.json`,
      ndjson: `${root}.ndjson`,
      csv: `${root}.csv`,
      svg: `${SITE}/api/v1/signals/${slug}/chart.svg`,
    },
  };
}

function seriesMetadata(key: SignalKey, observations: SignalObservation[] = []): SignalSeriesMetadata {
  const meta = riskSignalMeta[key];
  const identity = meta.identity;
  const dates = observations.map((item) => item.seriesDate).sort();
  const observedDates = observations.map((item) => item.observedAt).filter((value): value is string => Boolean(value)).sort();
  const urls = seriesUrls(key);
  return {
    key,
    label: meta.label,
    seriesId: identity.seriesId,
    slug: identity.slug,
    name: identity.name,
    shortName: identity.shortName,
    citationName: identity.citationName,
    description: identity.description,
    dashboardLabel: meta.label,
    identityVersion: identity.identityVersion,
    identityEffectiveFrom: identity.identityEffectiveFrom,
    methodologyVersion: identity.methodologyVersion,
    methodologyEffectiveFrom: identity.methodologyEffectiveFrom,
    source: meta.source,
    methodology: meta.methodology,
    methodologyChangelog: identity.methodologyChangelog,
    page: urls.page,
    downloads: urls.downloads,
    recommendedCitation:
      `l0g.fr (2026), « ${identity.citationName} », ${identity.seriesId}, ` +
      `méthodologie ${identity.methodologyVersion}, CC BY 4.0, ${urls.page}`,
    coverage: {
      observations: observations.length,
      appendOnlyVerifiedObservations: observations.filter((item) => item.appendOnlyVerified).length,
      attestedObservations: observations.filter((item) => item.evidenceTier === 'attested-archive').length,
      operationalObservations: observations.filter((item) => item.evidenceTier === 'operational-archive').length,
      currentObservations: observations.filter((item) => item.evidenceTier === 'current-snapshot').length,
      firstSeriesDate: dates[0] ?? null,
      lastSeriesDate: dates.at(-1) ?? null,
      firstObservedAt: observedDates[0] ?? null,
      lastObservedAt: observedDates.at(-1) ?? null,
    },
  };
}

export function signalSeriesRegistry() {
  return SIGNAL_KEYS.map((key) => seriesMetadata(key));
}

export function signalKeyFromSlug(slug: string): SignalKey | null {
  return SIGNAL_KEYS.find((key) => riskSignalMeta[key].identity.slug === slug) ?? null;
}

function normalizeObservation(
  parsed: Partial<SignalObservation> & Record<string, unknown>,
  key: SignalKey,
  fallbackComputedAt: string,
  options: { frame?: ArchiveFrame; current?: boolean; evidenceTier?: SignalEvidenceTier } = {},
): SignalObservation {
  const meta = riskSignalMeta[key];
  const identity = meta.identity;
  const frame = options.frame;
  const computedAt = isoOrNull(parsed.computedAt ?? frame?.computedAt ?? fallbackComputedAt) ?? fallbackComputedAt;
  const seriesDate = isoOrNull(frame?.computedAt ?? parsed.seriesDate ?? parsed.computedAt ?? parsed.observedAt ?? fallbackComputedAt) ?? computedAt;
  const parsedHash = typeof parsed.snapshotHash === 'string' && /^[a-f0-9]{64}$/.test(parsed.snapshotHash)
    ? parsed.snapshotHash
    : sha256(stableStringify(parsed));
  const methodologyVersion = typeof parsed.methodologyVersion === 'string'
    ? parsed.methodologyVersion
    : null;
  const archivedAt = frame ? isoOrNull(frame.computedAt) : isoOrNull(parsed.archivedAt);
  const appendOnlyVerified = Boolean(frame);
  const evidenceTier: SignalEvidenceTier = frame
    ? 'attested-archive'
    : options.evidenceTier ?? (options.current ? 'current-snapshot' : 'operational-archive');
  const sourceRecordId = parsed.sourceRecordId
    ? String(parsed.sourceRecordId)
    : parsed.recordId
      ? String(parsed.recordId)
      : null;
  const limitations = Array.isArray(parsed.limitations) ? parsed.limitations.map(String) : [];
  if (frame?.redaction) {
    limitations.push('Diagnostic technique expurgé dans la projection publique de la frame Black Box.');
  }
  if (!methodologyVersion) {
    limitations.push('Point sans provenance méthodologique vérifiable pour cette observation ; il reste explicitement non versionné.');
  }
  if (!parsed.sourcePublishedAt && key !== 'debt') {
    limitations.push('Date de publication de la source amont non exposée par le snapshot historique.');
  }
  if (evidenceTier === 'operational-archive') {
    limitations.push('Point issu du journal opérationnel append-only serveur, non attesté individuellement par la CI.');
  }
  if (evidenceTier === 'current-snapshot') {
    limitations.push('Snapshot du build courant, attesté seulement après publication de la frame Black Box correspondante.');
  }

  const sourceStatus = parsed.sourceStatus === 'fallback' ? 'fallback' : parsed.sourceStatus === 'ok' ? 'ok' : 'unknown';
  const heldYen = key === 'yen' && (sourceStatus === 'fallback' || parsed.fallbackUsed === true);
  if (heldYen) limitations.push('Dernier score yen conservé : aucune nouvelle observation validée.');
  const qualityStatus = ['nominal', 'degraded', 'official-delayed'].includes(String(parsed.qualityStatus))
    ? String(parsed.qualityStatus) as SignalObservation['qualityStatus']
    : 'unknown';
  const observedAt = isoOrNull(parsed.observedAt);
  const sourcePublishedAt = isoOrNull(parsed.sourcePublishedAt);
  const retrievedAt = isoOrNull(parsed.retrievedAt);
  const chronologyValid = [observedAt, sourcePublishedAt, retrievedAt]
    .every((date) => !date || date <= seriesDate);
  if (!chronologyValid) {
    limitations.push('Publication archivée antérieure à une date source ou de collecte : point conservé pour audit mais exclu des backtests sans biais.');
  }
  if (!observedAt) {
    limitations.push('Date économique amont absente : point conservé pour audit mais exclu des backtests sans biais.');
  }

  return {
    recordType: 'observation',
    schemaVersion: VERSION,
    // Deux publications peuvent attester le même snapshot avec des frames Black Box
    // distinctes. L'identifiant public doit alors conserver les deux preuves, sans
    // confondre leur provenance ; sourceRecordId reste l'identifiant du snapshot.
    recordId: `obs:${key}:${seriesDate}:${parsedHash.slice(0, 12)}${frame ? `:${frame.frameId}` : ''}`,
    sourceRecordId,
    instrument: key,
    seriesId: identity.seriesId,
    seriesSlug: identity.slug,
    name: identity.name,
    shortName: identity.shortName,
    citationName: identity.citationName,
    label: String(parsed.label ?? meta.label),
    seriesDate,
    observedAt,
    sourcePublishedAt,
    retrievedAt,
    computedAt,
    archivedAt,
    value: typeof parsed.value === 'number' ? parsed.value : null,
    rawValue: typeof parsed.rawValue === 'number' ? parsed.rawValue : null,
    scale: typeof parsed.scale === 'number' ? parsed.scale : 100,
    level: parsed.level ? String(parsed.level) : null,
    tone: parsed.tone ? String(parsed.tone) : null,
    identityVersion: identity.identityVersion,
    methodologyVersion,
    methodologyVersionStatus: methodologyVersion ? 'versioned' : 'unversioned-legacy',
    methodologyEffectiveFrom: identity.methodologyEffectiveFrom,
    sourceUrl: String(parsed.sourceUrl ?? meta.source),
    methodologyUrl: String(parsed.methodologyUrl ?? meta.methodology),
    methodologyChangelogUrl: identity.methodologyChangelog,
    sourceSnapshotUrl: publicSnapshotUrl(parsed.sourceSnapshotUrl) ?? `${SITE}/api/v1/risk.json`,
    calculatorRepo: parsed.calculatorRepo ? String(parsed.calculatorRepo) : null,
    calculatorRevision: parsed.calculatorRevision ? String(parsed.calculatorRevision) : null,
    snapshotHash: parsedHash,
    archiveFrameId: frame?.frameId ?? (parsed.archiveFrameId ? String(parsed.archiveFrameId) : null),
    archiveFrameHash: frame?.frameHash ?? (parsed.archiveFrameHash ? String(parsed.archiveFrameHash) : null),
    appendOnlyVerified,
    evidenceTier,
    sourceStatus,
    qualityStatus,
    fallbackUsed: parsed.fallbackUsed === true,
    fallbackReason: parsed.fallbackReason ? publicDiagnosticText(String(parsed.fallbackReason)) : null,
    pointInTime: chronologyValid && parsed.pointInTime !== false,
    backtestUsable: !heldYen && chronologyValid && Boolean(observedAt) && parsed.pointInTime !== false && parsed.backtestUsable !== false,
    limitations: uniqueStrings(limitations),
  };
}

function readLegacyNdjsonObservations(computedAt: string): SignalObservation[] {
  const abs = join(process.cwd(), 'public/signals-history.ndjson');
  if (!existsSync(abs)) return [];

  const rows: SignalObservation[] = [];
  for (const line of readFileSync(abs, 'utf-8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      const parsed = JSON.parse(trimmed) as Partial<SignalObservation> & Record<string, unknown>;
      const key = signalKey(parsed.instrument);
      if (parsed.recordType !== 'observation' || !key) continue;
      rows.push(normalizeObservation(parsed, key, computedAt));
    } catch {
      /* Ignore malformed legacy rows; the append-only frame reader remains authoritative. */
    }
  }
  return rows;
}

type OperationalHistoryMeta = {
  status?: string;
  source?: string;
  attemptedAt?: string | null;
  retrievedAt?: string | null;
  rows?: number;
  firstSnapshot?: string | null;
  lastSnapshot?: string | null;
  sampling?: string;
  reason?: string | null;
};

function operationalPaths() {
  return {
    history: process.env.L0G_OPERATIONAL_HISTORY_PATH || '.cache/risk-operational-history.ndjson',
    meta: process.env.L0G_OPERATIONAL_HISTORY_META_PATH || '.cache/risk-operational-history.meta.json',
  };
}

function readOperationalHistoryMeta(): OperationalHistoryMeta {
  return readJson<OperationalHistoryMeta>(operationalPaths().meta, {
    status: 'missing',
    source: `${SITE}/api/v1/history.ndjson`,
    attemptedAt: null,
    retrievedAt: null,
    rows: 0,
    reason: 'Capture opérationnelle absente de ce build.',
  });
}

function readOperationalObservations(computedAt: string): SignalObservation[] {
  const path = join(process.cwd(), operationalPaths().history);
  if (!existsSync(path)) return [];
  const lastByUtcDay = new Map<string, Record<string, unknown>>();

  for (const line of readFileSync(path, 'utf-8').split('\n')) {
    if (!line.trim()) continue;
    try {
      const row = JSON.parse(line) as Record<string, unknown>;
      const snapshot = isoOrNull(row.snapshot);
      if (!snapshot) continue;
      const day = snapshot.slice(0, 10);
      const previous = lastByUtcDay.get(day);
      if (!previous || String(previous.snapshot) < snapshot) {
        lastByUtcDay.set(day, { ...row, snapshot });
      }
    } catch {
      /* Le téléchargement valide déjà le NDJSON ; ignorer protège le build local. */
    }
  }

  const rows: SignalObservation[] = [];
  for (const [day, row] of [...lastByUtcDay].sort(([left], [right]) => left.localeCompare(right))) {
    const snapshot = String(row.snapshot);
    for (const key of SIGNAL_KEYS) {
      const value = row[key];
      if (typeof value !== 'number' || !Number.isFinite(value)) continue;
      const meta = riskSignalMeta[key];
      const sourceStatusRaw = row[`${key}_source_status`];
      const qualityStatusRaw = row[`${key}_quality_status`];
      const observedAt = isoOrNull(row[`${key}_observed_at`]);
      const sourcePublishedAt = isoOrNull(row[`${key}_source_updated_at`]);
      const fallbackUsed = row[`${key}_fallback`] === true;
      const producer = verifiedProducerProvenance(
        key,
        row[`${key}_producer_repository`],
        row[`${key}_producer_revision`],
        row[`${key}_producer_revision_status`],
      );
      const payload = {
        recordType: 'observation' as const,
        instrument: key,
        label: meta.label,
        seriesDate: snapshot,
        observedAt,
        sourcePublishedAt,
        retrievedAt: snapshot,
        computedAt: snapshot,
        value,
        rawValue: value,
        scale: 100,
        level: null,
        tone: typeof row[`${key}_tone`] === 'string' ? row[`${key}_tone`] : null,
        sourceUrl: meta.source,
        methodologyUrl: meta.methodology,
        sourceSnapshotUrl: `${SITE}/api/v1/history.ndjson`,
        methodologyVersion: producer?.methodologyVersion ?? null,
        calculatorRepo: producer?.calculatorRepo ?? null,
        calculatorRevision: producer?.calculatorRevision ?? null,
        snapshotHash: sha256(stableStringify({
          snapshot,
          key,
          value,
          tone: row[`${key}_tone`],
          producerRepository: row[`${key}_producer_repository`],
          producerRevision: row[`${key}_producer_revision`],
          producerRevisionStatus: row[`${key}_producer_revision_status`],
        })),
        evidenceTier: 'operational-archive' as const,
        sourceStatus: sourceStatusRaw === 'fallback' ? 'fallback' : sourceStatusRaw === 'ok' ? 'ok' : 'unknown',
        qualityStatus: ['nominal', 'degraded', 'official-delayed'].includes(String(qualityStatusRaw))
          ? qualityStatusRaw
          : 'unknown',
        fallbackUsed,
        fallbackReason: null,
        pointInTime: true,
        backtestUsable: Boolean(observedAt),
        limitations: [
          `Échantillon quotidien : dernier snapshot opérationnel disponible le ${day} UTC.`,
          'Aucune interpolation ; le journal brut reste disponible dans /api/v1/history.ndjson.',
          ...(observedAt ? [] : ['Date économique amont absente : point exclu des backtests sans biais.']),
        ],
      } as Partial<SignalObservation> & Record<string, unknown>;
      rows.push(normalizeObservation(payload, key, computedAt, { evidenceTier: 'operational-archive' }));
    }
  }
  return rows;
}

function readArchivedObservations(computedAt: string): SignalObservation[] {
  const archive = loadBlackBoxArchive();
  if (!archive.available) return [];
  const rows: SignalObservation[] = [];
  for (const frame of archive.frames) {
    for (const raw of frame.signals) {
      const parsed = raw as Partial<SignalObservation> & Record<string, unknown>;
      const key = signalKey(parsed.instrument);
      if (parsed.recordType !== 'observation' || !key) continue;
      rows.push(normalizeObservation(parsed, key, computedAt, { frame }));
    }
  }
  return rows;
}

function currentObservations(computedAt: string): SignalObservation[] {
  const risk = readJson<{ updated?: string; indices?: RiskIndexInput[]; provenance?: Record<string, any> }>('public/risk.json', { indices: [] });
  const debt = readJson<any | null>('public/debt-latest.json', null);

  return (risk.indices ?? [])
    .map((item) => {
      const key = signalKey(item.key);
      if (!key) return null;
      const meta = riskSignalMeta[key];
      const provenance = risk.provenance?.[key] ?? (key === 'debt' ? debt?.provenance : null) ?? null;
      const sourcePublishedAt = isoOrNull(
        item.sourcePublishedAt ?? item.sourceUpdatedAt ?? provenance?.generatedAt ?? provenance?.sourcePublishedAt ?? (key === 'debt' ? debt?.generated : null),
      );
      const retrievedAt = isoOrNull(item.retrievedAt ?? provenance?.retrievedAt ?? (key === 'debt' ? debt?.retrievedAt : null));
      const observedAt = isoOrNull(item.observedAt ?? provenance?.observedAt);
      const producer = verifiedProducerProvenance(
        key,
        item.producerRepository,
        item.producerRevision,
        item.producerRevisionStatus,
      );
      const signalPayload = {
        key,
        value: item.value ?? null,
        rawValue: item.rawValue ?? null,
        scale: item.scale ?? 100,
        level: item.level ?? null,
        tone: item.tone ?? null,
        provenance,
        producerRepository: item.producerRepository ?? null,
        producerRevision: item.producerRevision ?? null,
        producerRevisionStatus: item.producerRevisionStatus ?? null,
      };
      const snapshotHash = sha256(stableStringify(signalPayload));
      const sourceUrl = String(provenance?.latestJsonUrl ?? provenance?.source ?? meta.source);
      const sourceSnapshotUrl = key === 'debt' ? `${SITE}/api/v1/debt-risk.json` : `${SITE}/api/v1/risk.json`;
      return normalizeObservation({
        recordType: 'observation',
        schemaVersion: VERSION,
        instrument: key,
        label: meta.label,
        seriesDate: computedAt,
        observedAt,
        sourcePublishedAt,
        retrievedAt,
        computedAt,
        value: typeof item.value === 'number' ? item.value : null,
        rawValue: typeof item.rawValue === 'number'
          ? item.rawValue
          : typeof provenance?.scoreRaw === 'number'
            ? provenance.scoreRaw
            : typeof item.value === 'number'
              ? item.value
              : null,
        scale: typeof item.scale === 'number' ? item.scale : 100,
        level: item.level ?? null,
        tone: item.tone ?? null,
        sourceUrl,
        methodologyUrl: meta.methodology,
        sourceSnapshotUrl,
        methodologyVersion: producer?.methodologyVersion ?? null,
        sourceStatus: item.sourceStatus ?? provenance?.sourceStatus ?? 'unknown',
        qualityStatus: item.qualityStatus ?? provenance?.qualityStatus ?? 'unknown',
        fallbackUsed: item.fallbackUsed === true || provenance?.fallbackUsed === true,
        fallbackReason: item.fallbackReason ?? provenance?.fallbackReason ?? null,
        calculatorRepo: producer?.calculatorRepo ?? null,
        calculatorRevision: producer?.calculatorRevision ?? null,
        snapshotHash,
        pointInTime: true,
        backtestUsable: Boolean(observedAt),
        limitations: [
          'Score normalisé par instrument, pas une probabilité.',
          observedAt
            ? 'seriesDate date la publication l0g ; observedAt date le composant économique le plus récent du composite.'
            : 'Date économique amont absente : point exclu des backtests sans biais.',
        ],
      }, key, computedAt, { current: true });
    })
    .filter((item): item is SignalObservation => Boolean(item));
}

function levelChanges(): SignalLevelChange[] {
  const data = readJson<{ updated?: string; events?: RiskEventInput[] }>('public/risk-events.json', { events: [] });
  return (data.events ?? [])
    .map((event) => {
      const key = signalKey(event.key);
      if (!key) return null;
      const meta = riskSignalMeta[key];
      const identity = meta.identity;
      const observedAt = isoOrNull(event.ts);
      return {
        recordType: 'level-change' as const,
        schemaVersion: VERSION,
        eventId: `event:${key}:${observedAt ?? 'unknown'}:${sha256(stableStringify(event)).slice(0, 12)}`,
        instrument: key,
        seriesId: identity.seriesId,
        seriesSlug: identity.slug,
        name: identity.name,
        label: event.label ?? meta.label,
        observedAt,
        previousLevel: event.from ?? null,
        currentLevel: event.to ?? null,
        value: typeof event.value === 'number' ? event.value : null,
        tone: event.tone ?? null,
        sourceUrl: event.source ?? meta.source,
        methodologyUrl: meta.methodology,
        pointInTime: true,
        backtestUsable: false,
        limitations: [
          'Événement de franchissement de seuil, pas une observation complète.',
          'Utiliser observations pour un backtest, levelChanges pour les alertes.',
        ],
      };
    })
    .filter((item): item is SignalLevelChange => Boolean(item))
    .sort((a, b) => String(a.observedAt).localeCompare(String(b.observedAt)));
}

function mergeObservations(observations: SignalObservation[]) {
  // Quand la frame est disponible, sa provenance remplace le snapshot courant
  // identique. En revanche, deux frames distinctes restent deux preuves
  // distinctes, même si leur sourceRecordId est commun.
  const archivedSourceRecordIds = new Set(
    observations
      .filter((item) => item.archiveFrameId && item.sourceRecordId)
      .map((item) => item.sourceRecordId as string),
  );
  const byId = new Map<string, SignalObservation>();
  for (const observation of observations) {
    if (!observation.archiveFrameId && archivedSourceRecordIds.has(observation.recordId)) continue;
    byId.set(observation.recordId, observation);
  }
  return Array.from(byId.values()).sort(
    (a, b) => a.seriesDate.localeCompare(b.seriesDate) || a.instrument.localeCompare(b.instrument)
  );
}

function historyPolicy(): SignalHistoryPolicy {
  return {
    purpose: 'Historique public fusionné des signaux l0g pour audit, citation, replay, visualisation et backtest.',
    appendOnlyTarget: 'Journal opérationnel serveur pour la continuité ; black-box-archive/frames/*.json pour la preuve attestée.',
    dateDiscipline:
      'seriesDate date la publication l0g archivée ; observedAt date le phénomène amont ; sourcePublishedAt date la publication amont ; retrievedAt date la collecte ; computedAt date le calcul.',
    methodologyDiscipline:
      'Chaque point expose methodologyVersion lorsque sa révision producteur correspond au manifeste vérifié ; toute provenance absente ou divergente reste explicitement unversioned-legacy.',
    noRetroactiveBackfill:
      'Aucune valeur absente n’est interpolée. Le passé importé provient exclusivement du journal opérationnel réellement publié ; la preuve attestée commence à la première frame Black Box.',
    backtestRule: 'Utiliser observations et seriesDate, filtrer evidenceTier selon le niveau de preuve requis. Les levelChanges sont des alertes dérivées, pas des points de série.',
    caveat: 'Fusion best-effort : operational-archive assure la continuité sans attestation CI individuelle ; attested-archive porte la preuve Black Box ; current-snapshot attend sa frame.',
    license: 'CC BY 4.0',
    attribution: 'l0g.fr',
  };
}

export function buildSignalHistorySurface(): SignalSurface {
  const risk = readJson<{ generated?: string; updated?: string; indices?: RiskIndexInput[] }>('public/risk.json', { indices: [] });
  // Une republication du même commit peut collecter de nouvelles données.
  // Garder une date stable entre les deux builds, jamais antérieure aux entrées.
  const computedAt = [
    SIGNAL_GENERATED_AT, risk.generated, risk.updated,
    ...(risk.indices ?? []).flatMap((item) => [item.sourcePublishedAt, item.sourceUpdatedAt, item.retrievedAt]),
  ].map(isoOrNull).filter((date): date is string => Boolean(date)).sort().at(-1)
    ?? SIGNAL_GENERATED_AT;
  const operational = readOperationalObservations(computedAt);
  const operationalMeta = readOperationalHistoryMeta();
  const observations = mergeObservations([
    ...currentObservations(computedAt),
    ...readLegacyNdjsonObservations(computedAt),
    ...operational,
    ...readArchivedObservations(computedAt),
  ]);
  const changes = levelChanges();
  const dates = observations.map((item) => item.seriesDate).sort();
  const observedDates = observations.map((item) => item.observedAt).filter((value): value is string => Boolean(value)).sort();
  const current: Partial<Record<SignalKey, SignalObservation>> = {};
  for (const observation of observations) current[observation.instrument] = observation;

  return {
    schema: `${SITE}/api/v1/signals/schema.json`,
    version: VERSION,
    generated: computedAt,
    coverage: {
      observations: observations.length,
      appendOnlyVerifiedObservations: observations.filter((item) => item.appendOnlyVerified).length,
      methodologyVersionedObservations: observations.filter((item) => item.methodologyVersionStatus === 'versioned').length,
      attestedObservations: observations.filter((item) => item.evidenceTier === 'attested-archive').length,
      operationalObservations: observations.filter((item) => item.evidenceTier === 'operational-archive').length,
      currentObservations: observations.filter((item) => item.evidenceTier === 'current-snapshot').length,
      archiveFrames: new Set(observations.map((item) => item.archiveFrameId).filter(Boolean)).size,
      levelChanges: changes.length,
      instruments: SIGNAL_KEYS.filter((key) => observations.some((item) => item.instrument === key)),
      firstSeriesDate: dates[0] ?? null,
      lastSeriesDate: dates.at(-1) ?? null,
      firstObservedAt: observedDates[0] ?? null,
      lastObservedAt: observedDates.at(-1) ?? null,
      pointInTime: true,
      operationalImport: {
        status: operationalMeta.status ?? 'missing',
        source: operationalMeta.source ?? `${SITE}/api/v1/history.ndjson`,
        attemptedAt: isoOrNull(operationalMeta.attemptedAt),
        retrievedAt: isoOrNull(operationalMeta.retrievedAt),
        rows: typeof operationalMeta.rows === 'number' ? operationalMeta.rows : null,
        dailyObservations: operational.length,
        firstSnapshot: isoOrNull(operationalMeta.firstSnapshot),
        lastSnapshot: isoOrNull(operationalMeta.lastSnapshot),
        sampling: operationalMeta.sampling ?? 'Dernier snapshot de chaque jour UTC et de chaque signal ; aucune interpolation.',
        reason: operationalMeta.reason ? String(operationalMeta.reason) : null,
      },
    },
    policy: historyPolicy(),
    instruments: SIGNAL_KEYS.map((key) => seriesMetadata(key, observations.filter((item) => item.instrument === key))),
    current,
    observations,
    levelChanges: changes,
  };
}

export function buildSignalSeriesSurface(key: SignalKey, history = buildSignalHistorySurface()) {
  const observations = history.observations.filter((item) => item.instrument === key);
  const levelChanges = history.levelChanges.filter((item) => item.instrument === key);
  const series = seriesMetadata(key, observations);
  return {
    schema: history.schema,
    version: history.version,
    generated: history.generated,
    series,
    coverage: {
      ...series.coverage,
      methodologyVersionedObservations: observations.filter((item) => item.methodologyVersionStatus === 'versioned').length,
      attestedObservations: observations.filter((item) => item.evidenceTier === 'attested-archive').length,
      operationalObservations: observations.filter((item) => item.evidenceTier === 'operational-archive').length,
      currentObservations: observations.filter((item) => item.evidenceTier === 'current-snapshot').length,
      archiveFrames: new Set(observations.map((item) => item.archiveFrameId).filter(Boolean)).size,
      levelChanges: levelChanges.length,
      pointInTime: true,
    },
    policy: history.policy,
    current: history.current[key] ?? null,
    observations,
    levelChanges,
    license: history.policy.license,
    attribution: history.policy.attribution,
  };
}

export function buildSignalHistoryNdjsonRows(key?: SignalKey, history = buildSignalHistorySurface()) {
  const surface = key ? buildSignalSeriesSurface(key, history) : history;
  const observations = surface.observations;
  const levelChanges = surface.levelChanges;
  return [
    {
      recordType: 'meta',
      version: surface.version,
      generated: surface.generated,
      schema: surface.schema,
      coverage: surface.coverage,
      policy: surface.policy,
      ...('series' in surface ? { series: surface.series } : {}),
    },
    ...observations,
    ...levelChanges,
  ];
}

function csvCell(value: unknown) {
  if (value == null) return '';
  const text = typeof value === 'string' ? value : JSON.stringify(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function buildSignalHistoryCsv(key?: SignalKey, history = buildSignalHistorySurface()) {
  return observationsCsv(history.observations.filter((item) => !key || item.instrument === key));
}

export function observationsCsv(observations: SignalObservation[]) {
  const headers = [
    'seriesDate',
    'instrument',
    'seriesId',
    'seriesSlug',
    'name',
    'value',
    'rawValue',
    'scale',
    'level',
    'tone',
    'observedAt',
    'sourcePublishedAt',
    'retrievedAt',
    'computedAt',
    'archivedAt',
    'identityVersion',
    'methodologyVersion',
    'methodologyVersionStatus',
    'sourceUrl',
    'methodologyUrl',
    'sourceSnapshotUrl',
    'calculatorRepo',
    'calculatorRevision',
    'snapshotHash',
    'archiveFrameId',
    'archiveFrameHash',
    'appendOnlyVerified',
    'evidenceTier',
    'sourceStatus',
    'qualityStatus',
    'fallbackUsed',
    'fallbackReason',
    'pointInTime',
    'backtestUsable',
    'limitations',
  ];
  const rows = observations.map((observation) =>
    headers.map((header) => csvCell(observation[header as keyof SignalObservation])).join(',')
  );
  return `${headers.join(',')}\n${rows.join('\n')}\n`;
}

export function buildSignalSchemaSurface() {
  return {
    $schema: 'https://json-schema.org/draft/2020-12/schema',
    $id: `${SITE}/api/v1/signals/schema.json`,
    title: 'l0g signal history v2',
    description: 'Contrat des séries nommées, observations point-in-time et événements de seuil des signaux l0g.',
    oneOf: [
      { $ref: '#/$defs/meta' },
      { $ref: '#/$defs/observation' },
      { $ref: '#/$defs/levelChange' },
    ],
    $defs: {
      meta: {
        type: 'object',
        required: ['recordType', 'version', 'generated', 'coverage', 'policy'],
        properties: {
          recordType: { const: 'meta' },
          generated: { type: 'string', format: 'date-time' },
        },
        additionalProperties: true,
      },
      observation: {
        type: 'object',
        required: [
          'recordType', 'recordId', 'instrument', 'seriesId', 'seriesSlug', 'name', 'seriesDate',
          'value', 'snapshotHash', 'methodologyVersionStatus', 'appendOnlyVerified', 'evidenceTier',
          'sourceStatus', 'qualityStatus', 'fallbackUsed', 'backtestUsable',
        ],
        properties: {
          recordType: { const: 'observation' },
          instrument: { enum: SIGNAL_KEYS },
          seriesDate: { type: 'string', format: 'date-time' },
          observedAt: { type: ['string', 'null'], format: 'date-time' },
          value: { type: ['number', 'null'] },
          rawValue: { type: ['number', 'null'] },
          methodologyVersion: { type: ['string', 'null'] },
          methodologyVersionStatus: { enum: ['versioned', 'unversioned-legacy'] },
          appendOnlyVerified: { type: 'boolean' },
          evidenceTier: { enum: ['attested-archive', 'operational-archive', 'current-snapshot'] },
          sourceStatus: { enum: ['ok', 'fallback', 'unknown'] },
          qualityStatus: { enum: ['nominal', 'degraded', 'official-delayed', 'unknown'] },
          fallbackUsed: { type: 'boolean' },
          fallbackReason: { type: ['string', 'null'] },
          backtestUsable: { type: 'boolean' },
        },
        additionalProperties: true,
      },
      levelChange: {
        type: 'object',
        required: ['recordType', 'eventId', 'instrument', 'seriesId', 'observedAt', 'previousLevel', 'currentLevel', 'backtestUsable'],
        properties: {
          recordType: { const: 'level-change' },
          instrument: { enum: SIGNAL_KEYS },
          observedAt: { type: ['string', 'null'], format: 'date-time' },
          backtestUsable: { const: false },
        },
        additionalProperties: true,
      },
    },
  };
}
