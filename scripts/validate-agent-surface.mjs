import { readFileSync, readdirSync } from 'node:fs';
import { extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import Ajv from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { buildHumanTrafficReport } from './human-traffic-report.mjs';

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function walk(value, visit, path = []) {
  if (!value || typeof value !== 'object') return;
  visit(value, path);
  for (const [key, child] of Object.entries(value)) walk(child, visit, path.concat(key));
}

const openapi = readJson('dist/openapi.json');
const catalog = readJson('dist/api/v1/catalog.json');
const recentArticles = readJson('dist/api/v1/articles/recent.json');
const claims = readJson('dist/api/v1/claims.json');
const searchIndex = readJson('dist/api/v1/search-index.json');
const sources = readJson('dist/api/v1/sources.json');
const integrity = readJson('dist/api/v1/integrity.json');
const llms = readFileSync('dist/llms.txt', 'utf8');
const llmsFull = readFileSync('dist/llms-full.txt', 'utf8');
const llmsFullEn = readFileSync('dist/llms-full-en.txt', 'utf8');

function contentFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...contentFiles(path));
    else if (['.md', '.mdx'].includes(extname(entry.name))) out.push(path);
  }
  return out;
}

function frontmatter(path, root) {
  const source = readFileSync(path, 'utf8');
  const block = source.match(/^---\s*\n([\s\S]*?)\n---/)?.[1] || '';
  const field = (name) => {
    const value = block.match(new RegExp(`^${name}:\\s*(.+)$`, 'm'))?.[1]?.trim() || '';
    return value.replace(/^['"]|['"]$/g, '');
  };
  return {
    id: relative(root, path).replace(/\.(md|mdx)$/i, ''),
    pubDate: field('pubDate'),
    updatedDate: field('updatedDate'),
    sourceArticle: field('sourceArticle'),
    sourceGuide: field('sourceGuide'),
    sourceUpdatedDate: field('sourceUpdatedDate'),
    draft: field('draft') === 'true',
  };
}

function isoDay(value) {
  const date = new Date(value);
  assert(!Number.isNaN(date.getTime()), `date de traduction invalide: ${value}`);
  return date.toISOString().slice(0, 10);
}

function validateOpenapiArtifacts() {
  const ajv = new Ajv({ strict: false, allErrors: true });
  addFormats(ajv);
  for (const [name, schema] of Object.entries(openapi.components?.schemas || {})) {
    ajv.addSchema(schema, `#/components/schemas/${name}`);
  }
  // An undated source stays visible as null; the contract must never require
  // inventing an observation date or silently dropping the source.
  const validateProvenanceSource = ajv.getSchema('#/components/schemas/RiskSignalProvenanceSource');
  assert(validateProvenanceSource, 'schema de source de provenance absent');
  const sourceFixture = { source: 'Fixture', latestDate: '2026-09-08', metrics: 1, maxRisk: 0 };
  assert(validateProvenanceSource(sourceFixture), 'une source datée doit être valide');
  assert(validateProvenanceSource({ ...sourceFixture, latestDate: null }), 'une date absente doit rester null');
  for (const invalid of [0, true, {}, []]) {
    assert(!validateProvenanceSource({ ...sourceFixture, latestDate: invalid }), 'type de date invalide accepté');
  }
  const { latestDate: _omittedDate, ...missingDate } = sourceFixture;
  assert(!validateProvenanceSource(missingDate), 'le champ latestDate doit rester obligatoire');
  assert(!validateProvenanceSource({ ...sourceFixture, unexpected: true }), 'les champs non documentés doivent rester refusés');
  // The debt producer carries method identity and expiry in both the signal
  // and provenance. Legacy publications may leave that metadata absent or null.
  const debtMetadata = {
    methodologyId: 'us-debt-institutional',
    methodologyVersion: '2.0',
    validUntil: '2026-10-08T13:05:48Z',
  };
  const metadataFields = Object.keys(debtMetadata);
  for (const name of ['RiskSignal', 'DebtRiskTileSignal', 'RiskSignalProvenance']) {
    const schema = openapi.components.schemas[name];
    assert(schema?.additionalProperties === false, `${name}: les champs non documentés doivent rester refusés`);
    assert(metadataFields.every((field) => schema.properties?.[field]), `${name}: métadonnées de méthode dette absentes`);
    const validateMetadata = ajv.compile({
      type: 'object',
      additionalProperties: false,
      properties: Object.fromEntries(metadataFields.map((field) => [field, schema.properties[field]])),
    });
    assert(validateMetadata(debtMetadata), `${name}: métadonnées institutionnelles invalides`);
    assert(validateMetadata({}), `${name}: les publications historiques doivent rester valides`);
    assert(validateMetadata(Object.fromEntries(metadataFields.map((field) => [field, null]))), `${name}: les métadonnées absentes doivent rester null`);
    for (const field of metadataFields) {
      for (const invalid of [0, true, {}, []]) {
        assert(!validateMetadata({ ...debtMetadata, [field]: invalid }), `${name}: type invalide accepté pour ${field}`);
      }
    }
    for (const invalid of ['not-a-date', '2026-02-30T13:05:48Z', '2026-10-08']) {
      assert(!validateMetadata({ ...debtMetadata, validUntil: invalid }), `${name}: expiration invalide acceptée`);
    }
    assert(!validateMetadata({ ...debtMetadata, unexpected: true }), `${name}: champ non documenté accepté`);
  }
  // The debt producer exposes freshness policy identity on the signal only.
  // Isolate this optional metadata: an unavailable debt tile may legitimately
  // have null observation fields that the aggregate RiskSignal forbids.
  for (const name of ['RiskSignal', 'DebtRiskTileSignal']) {
    const schema = openapi.components.schemas[name];
    assert(schema?.additionalProperties === false, `${name}: schéma de signal fermé requis`);
    assert(schema.properties?.freshnessPolicyVersion, `${name}: version de politique de fraîcheur absente du contrat`);
    const validatePolicy = ajv.compile({
      type: 'object',
      additionalProperties: false,
      properties: { freshnessPolicyVersion: schema.properties.freshnessPolicyVersion },
    });
    assert(validatePolicy({}), `${name}: une politique historique absente doit rester valide`);
    for (const value of ['2', '3', null]) {
      assert(validatePolicy({ freshnessPolicyVersion: value }), `${name}: politique de fraîcheur valide refusée`);
    }
    for (const value of [0, 2, true, {}, []]) {
      assert(!validatePolicy({ freshnessPolicyVersion: value }), `${name}: type de politique de fraîcheur invalide accepté`);
    }
    assert(!validatePolicy({ freshnessPolicyVersion: '2', unexpected: true }), `${name}: champ non documenté accepté`);
    const validateCache = ajv.compile({
      type: 'object',
      additionalProperties: false,
      properties: { cacheUsed: schema.properties.cacheUsed },
    });
    assert(schema.properties.cacheUsed, `${name}: cache producteur absent du contrat`);
    for (const fixture of [{}, { cacheUsed: true }, { cacheUsed: false }]) {
      assert(validateCache(fixture), `${name}: état de cache valide refusé`);
    }
    for (const value of [null, 0, 'true', {}, []]) {
      assert(!validateCache({ cacheUsed: value }), `${name}: type de cache invalide accepté`);
    }
    assert(!validateCache({ cacheUsed: true, unexpected: true }), `${name}: champ non documenté accepté`);
  }
  const validateDebtTile = ajv.getSchema('#/components/schemas/DebtRiskTileSignal');
  const producedDebtTile = readJson('dist/api/v1/debt-risk.json').signal;
  assert(validateDebtTile, 'schema de tuile dette absent');
  assert(validateDebtTile(producedDebtTile), `tuile dette produite incompatible avec OpenAPI: ${JSON.stringify(validateDebtTile.errors)}`);
  for (const cacheUsed of [true, false]) {
    assert(validateDebtTile({ ...producedDebtTile, cacheUsed, freshnessPolicyVersion: '3' }), 'tuile dette politique 3 incompatible avec OpenAPI');
  }
  const validateRefresh = ajv.compile(openapi.components.schemas.RiskSignalProvenance.properties.refresh);
  const refresh = { auto_refresh_seconds: 900, source_ttl_seconds: { market: 21600, institutional: 86400 } };
  const limits = { market: 172800, institutional: 604800, cbo_pinned: 2592000 };
  assert(validateRefresh(refresh), 'ancien contrat de renouvellement refusé');
  assert(validateRefresh({ ...refresh, source_max_cache_age_seconds: limits }), 'limites de cache politique 3 refusées');
  for (const value of [null, 0, -1, 1.5, '172800']) {
    assert(!validateRefresh({ ...refresh, source_max_cache_age_seconds: { ...limits, market: value } }), 'limite de cache invalide acceptée');
  }
  assert(!validateRefresh({ ...refresh, source_max_cache_age_seconds: { ...limits, unexpected: 1 } }), 'champ de cache non documenté accepté');
  // Exercise the actual producer: optional rolling diagnostics must be accepted,
  // while privacy thresholds, bounded coverage and the closed schema remain strict.
  const validateTraffic = ajv.getSchema('#/components/schemas/HumanTrafficSurface');
  assert(validateTraffic, 'schema du rapport HTML absent');
  const trafficLog = '203.0.113.1 - - [08/Oct/2026:12:00:00 +0200] "GET /analyse/ HTTP/2.0" 200 1234 "https://www.google.com/" "Mozilla/5.0"';
  const trafficFixture = buildHumanTrafficReport(Array(5).fill(trafficLog), { now: new Date('2026-10-08T14:00:00Z') });
  assert(validateTraffic(trafficFixture), `rapport produit incompatible avec OpenAPI: ${JSON.stringify(validateTraffic.errors)}`);
  assert(validateTraffic(buildHumanTrafficReport([], { now: new Date('2026-10-08T14:00:00Z') })), 'le rapport HTML vide doit rester valide');
  const historicalTraffic = structuredClone(trafficFixture);
  for (const field of ['human_referrers', 'days_observed', 'coverage']) delete historicalTraffic.traffic_classes.rolling_7_days[field];
  assert(validateTraffic(historicalTraffic), 'les anciens rapports sans diagnostics optionnels doivent rester valides');
  for (const [field, invalid] of [['days_observed', -1], ['days_observed', 8], ['coverage', 1], ['human_referrers', { google: 4, x: null, direct: null, other: null }], ['unexpected', true]]) {
    const malformed = structuredClone(trafficFixture);
    malformed.traffic_classes.rolling_7_days[field] = invalid;
    assert(!validateTraffic(malformed), `diagnostic HTML invalide accepté: ${field}`);
  }
  const validateFilingFeed = ajv.getSchema('#/components/schemas/FilingEventFeed');
  const snapshot = readJson('dist/confluence.json');
  const schema = readJson('dist/schemas/confluence-snapshot.json');
  assert(schema.$id === snapshot.schema, 'schéma du snapshot Confluence incohérent');
  const validateSnapshot = ajv.compile(schema);
  assert(validateSnapshot(snapshot), `snapshot Confluence invalide: ${JSON.stringify(validateSnapshot.errors?.slice(0, 3))}`);
  assert(!validateSnapshot({ ...snapshot, sourceStatus: 'fallback', fallbackUsed: true, items: [{ ...snapshot.items[0] }] }),
    'un repli Confluence doit retirer les lignes');
  assert(validateFilingFeed, 'schema du journal 13F absent');
  const journalFixture = { version: 1, source: 'https://13flow.eu/api/events/filings',
    scope: 'observed_13f_revisions', status: 'unavailable', lastAttemptAt: '2026-09-16T12:00:00Z',
    lastSuccessAt: null, streamId: null, startedAt: null, cursor: 0, historyResetAt: null,
    events: [], retainedLimit: 100 };
  assert(validateFilingFeed(journalFixture), 'un journal indisponible doit rester représentable');
  const validateState = ajv.getSchema('#/components/schemas/FilingEventState');
  const accession = '0000902664-26-000001';
  const state = { accession, form: '13F-HR', published_on: '2026-09-10', amendment_type: null, amendment_number: null,
    holdings_hash: 'a'.repeat(64), reported_value_usd: 100, portfolio_value_usd: null, positions: null,
    sources: [{ accession, url: 'https://www.sec.gov/Archives/edgar/data/1998597/000090266426000001/' }] };
  for (const composition_status of ['unreconciled_table', 'omitted_holdings', 'overlapping_amendment']) {
    assert(validateState({ ...state, composition_status }), 'statut de quarantaine refusé');
    assert(!validateState({ ...state, composition_status, positions: 1 }), 'total incomplet accepté');
    assert(!validateState({ ...state, composition_status, portfolio_value_usd: 0 }), 'valeur non vérifiée acceptée');
  }
  assert(!validateState({ ...state, composition_status: 'unknown' }), 'statut inconnu accepté');
  assert(!validateFilingFeed({ ...journalFixture, privateWorkspace: {} }), 'aucun champ privé non documenté');
  assert(!validateFilingFeed({ ...journalFixture, events: [{ id: 'incomplete' }] }), 'événements incomplets refusés');
  const artifacts = [
    ['AgentManifest', 'dist/agents.json'],
    ['Catalog', 'dist/api/v1/catalog.json'],
    ['RecentArticleFeed', 'dist/api/v1/articles/recent.json'],
    ['SearchIndexSurface', 'dist/api/v1/search-index.json'],
    ['AgentBenchSurface', 'dist/api/v1/agent-bench.json'],
    ['ClaimsSurface', 'dist/api/v1/claims.json'],
    ['EvidenceGraphSurface', 'dist/api/v1/evidence-graph.json'],
    ['SourcesSurface', 'dist/api/v1/sources.json'],
    ['FreshnessSurface', 'dist/api/v1/freshness.json'],
    ['IntegritySurface', 'dist/api/v1/integrity.json'],
    ['ChangefeedSurface', 'dist/api/v1/changes.json'],
    ['BlackBoxSurface', 'dist/api/v1/black-box.json'],
    ['RiskSnapshot', 'dist/api/v1/risk.json'],
    ['DebtRiskSnapshot', 'dist/api/v1/debt-risk.json'],
    ['SignalCurrentSurface', 'dist/api/v1/signals/current.json'],
    ['SignalHistorySurface', 'dist/api/v1/signals/history.json'],
  ];

  const signalHistory = readJson('dist/api/v1/signals/history.json');
  for (const series of signalHistory.instruments || []) {
    artifacts.push(['SignalSeriesSurface', `dist/api/v1/signals/${series.slug}/history.json`]);
  }

  for (const [schemaName, path] of artifacts) {
    const validate = ajv.getSchema(`#/components/schemas/${schemaName}`);
    assert(validate, `schema OpenAPI introuvable: ${schemaName}`);
    const payload = readJson(path);
    if (!validate(payload)) {
      const sample = JSON.stringify((validate.errors || []).slice(0, 10), null, 2);
      throw new Error(`${path} ne respecte pas ${schemaName}: ${sample}`);
    }
  }
}

let looseSchemas = 0;
walk(openapi, (node, path) => {
  if (node.additionalProperties === true) {
    looseSchemas += 1;
    console.error(`additionalProperties:true at ${path.join('.') || '<root>'}`);
  }
});
assert(looseSchemas === 0, 'OpenAPI contient encore des schemas permissifs');
validateOpenapiArtifacts();

const freshness = readJson('dist/api/v1/freshness.json');
assert(freshness.signalFreshness?.length === 5, 'fraîcheur individuelle des cinq signaux absente');
for (const signal of freshness.signalFreshness || []) {
  const dataDate = signal.sourcePublishedAt || signal.observedAt;
  assert(dataDate || signal.timelinessStatus === 'unknown', `${signal.key}: une date globale ne doit pas fabriquer une fraîcheur producteur`);
  assert(
    signal.sourceStatus !== 'fallback' || (signal.fallbackUsed === true && signal.fallbackReason),
    `${signal.key}: repli sans cause ni indicateur explicite`,
  );
}

assert(claims.policy?.classification, 'claims.policy.classification manquant');
assert(claims.policy?.review, 'claims.policy.review manquant');
assert(claims.policy?.dateModel, 'claims.policy.dateModel manquant');
assert(claims.policy?.selection, 'claims.policy.selection manquant');
assert(claims.policy?.maxClaimsPerArticle === 3, 'claims.policy.maxClaimsPerArticle doit valoir 3');
assert(claims.reviewRegistry?.version, 'claims.reviewRegistry.version manquant');
assert(typeof claims.counts?.reviewedClaims === 'number', 'claims.counts.reviewedClaims manquant');
assert(typeof claims.reviewRegistry?.legacyReviews === 'number', 'claims.reviewRegistry.legacyReviews manquant');
assert(claims.reviewRegistry?.signalClaims?.coverage === 1, 'une claim utilisée par un signal échappe à la revue canonique');
assert((claims.counts?.claimKinds || []).every((kind) => ['fait', 'estimation', 'inférence', 'scénario'].includes(kind)), 'claimKinds contient un type non classé');
assert(!(claims.counts?.claimKinds || []).includes('unclassified-assertion'), 'claimKinds expose encore unclassified-assertion');
assert(claims.counts?.articlesByLanguage?.en === 0, 'claims.json ne doit pas dupliquer les claims anglaises');
assert((claims.claims || []).every((claim) => claim.language === 'fr'), 'une claim non canonique française a été publiée');
assert((claims.claims || []).every((claim) => claim.reviewStatus !== 'reviewed' || (
  ['fait', 'estimation', 'inférence', 'scénario'].includes(claim.kind)
  && ['direct-proof', 'reproduction'].includes(claim.reviewedProofDepth)
  && claim.evidenceLocator?.value
  && claim.reviewSourceUrl
  && claim.reviewSourceDate
)), 'une claim reviewed ne respecte pas le contrat canonique');
const canonicalReviewsByArticle = new Map();
for (const entry of claims.reviewRegistry?.entries || []) {
  if (entry.status !== 'canonical') continue;
  const articleSlug = entry.claimId.split(':claim-')[0];
  canonicalReviewsByArticle.set(articleSlug, (canonicalReviewsByArticle.get(articleSlug) || 0) + 1);
}
assert([...canonicalReviewsByArticle.values()].every((count) => count <= 3), 'plus de trois claims canoniques sur une analyse');

assert(catalog.counts?.articlesByLanguage?.fr > 0 && catalog.counts?.articlesByLanguage?.en > 0, 'catalogue articles non bilingue');
assert(catalog.counts?.guidesByLanguage?.fr > 0 && catalog.counts?.guidesByLanguage?.en > 0, 'catalogue guides non bilingue');
assert(recentArticles.policy?.targetArticles === 256, 'fenêtre récente cible invalide');
assert(recentArticles.policy?.maxArticles === 512, 'plafond du flux récent invalide');
assert(recentArticles.counts?.returnedArticles === recentArticles.articles?.length, 'compteur du flux récent incohérent');
assert(recentArticles.articles?.length <= 512, 'flux récent non borné');
assert((recentArticles.articles || []).every((article) => article.language === 'fr'), 'flux récent non français');
assert(
  (recentArticles.articles || []).every((article, index, entries) =>
    index === 0 || entries[index - 1].date >= article.date
  ),
  'flux récent non trié par date décroissante',
);
assert(
  recentArticles.oldestIncludedDate === (recentArticles.articles.at(-1)?.date ?? null),
  'date limite du flux récent incohérente',
);
if (recentArticles.oldestIncludedDate) {
  const expectedAtCutoff = catalog.articles.filter(
    (article) => article.language === 'fr' && article.date === recentArticles.oldestIncludedDate,
  ).length;
  const returnedAtCutoff = recentArticles.articles.filter(
    (article) => article.date === recentArticles.oldestIncludedDate,
  ).length;
  assert(returnedAtCutoff === expectedAtCutoff, 'la journée limite du flux récent est incomplète');
}
assert(
  Buffer.byteLength(JSON.stringify(recentArticles), 'utf8') < 750_000,
  'flux récent trop volumineux pour une veille légère',
);
assert(searchIndex.counts?.byLanguage?.en > 0, 'index de recherche sans documents anglais');
assert(searchIndex.documents?.some((document) => document.language === 'en' && document.type === 'article' && document.text.length > 500), 'index partagé sans corps d’article anglais');

const sourcePosts = new Map(contentFiles('src/content/posts').map((path) => {
  const item = frontmatter(path, 'src/content/posts');
  return [item.id, item];
}));
const sourceGuides = new Map(contentFiles('src/content/guides').map((path) => {
  const item = frontmatter(path, 'src/content/guides');
  return [item.id, item];
}));
const translations = [
  ...contentFiles('src/content/posts-en').map((path) => ({ ...frontmatter(path, 'src/content/posts-en'), type: 'article', sourceKey: 'sourceArticle' })),
  ...contentFiles('src/content/guides-en').map((path) => ({ ...frontmatter(path, 'src/content/guides-en'), type: 'guide', sourceKey: 'sourceGuide' })),
].filter((item) => !item.draft);
for (const translation of translations) {
  const collection = translation.type === 'article' ? catalog.articles : catalog.guides;
  const sourcesById = translation.type === 'article' ? sourcePosts : sourceGuides;
  const sourceId = translation[translation.sourceKey];
  const source = sourcesById.get(sourceId);
  const record = collection.find((item) => item.language === 'en' && item.slug === translation.id);
  assert(record, `traduction absente du catalogue: ${translation.type}:${translation.id}`);
  assert(record.canonicalId === `${translation.type}:${sourceId}`, `canonicalId invalide: ${translation.id}`);
  assert(record.translationOf === record.canonicalId, `translationOf invalide: ${translation.id}`);
  assert(record.alternateUrl?.includes(`/${translation.type === 'article' ? 'posts' : 'guides'}/${sourceId}/`), `alternateUrl invalide: ${translation.id}`);
  const expected = !source
    ? 'missing-source'
    : isoDay(source.updatedDate || source.pubDate) > isoDay(translation.sourceUpdatedDate) ? 'stale' : 'current';
  assert(record.translationStatus === expected, `translationStatus invalide: ${translation.id} -> ${record.translationStatus}, attendu ${expected}`);
  if (translation.type === 'article') {
    assert(!record.evidence, `claims dupliquées dans la traduction anglaise: ${translation.id}`);
    assert(record.evidenceRef?.articleSlug === sourceId && record.evidenceRef?.language === 'fr', `evidenceRef canonique manquante: ${translation.id}`);
  }
}
assert(!translations.some((translation) => {
  const collection = translation.type === 'article' ? catalog.articles : catalog.guides;
  return collection.find((item) => item.language === 'en' && item.slug === translation.id)?.translationStatus === 'missing-source';
}), 'une traduction pointe vers une source française absente');

assert(/^\s*#\s+\S+/m.test(llms), 'llms.txt doit contenir un titre H1 Markdown');
assert(/\[[^\]]+\]\(https:\/\/l0g\.fr\/[^)]*\)/.test(llms), 'llms.txt doit contenir au moins un lien interne annoté');
assert(Buffer.byteLength(llms, 'utf8') >= 50, 'llms.txt est trop court pour orienter un agent');
assert(Buffer.byteLength(llms, 'utf8') <= 64_000, 'llms.txt dépasse le budget concis de 64 Ko');
assert((llms.match(/\[[^\]]+\]\(https:\/\/l0g\.fr\/[^)]*\)/g) || []).length <= 160, 'llms.txt contient trop de liens pour rester une carte concise');
assert(llms.includes('https://l0g.fr/llms-full.txt'), 'llms.txt ne pointe pas vers le corpus français intégral');
assert(llms.includes('https://l0g.fr/llms-full-en.txt'), 'llms.txt ne pointe pas vers le corpus anglais intégral');
assert(llmsFullEn.includes('REFERENCE GUIDE:') && llmsFullEn.includes('ANALYSIS:'), 'llms-full-en.txt ne contient pas les collections anglaises');
assert(llmsFull.includes('Corpus anglais distinct : https://l0g.fr/llms-full-en.txt'), 'llms-full.txt ne pointe pas vers le corpus anglais distinct');
assert(!llmsFull.includes('ENGLISH ANALYSIS :'), 'llms-full.txt gonflé par le corpus anglais');

const bundledEvidence = await build({
  entryPoints: [fileURLToPath(new URL('../src/lib/article-evidence.ts', import.meta.url))],
  bundle: true,
  platform: 'node',
  format: 'esm',
  write: false,
});
const { isStableClaimIdentifier } = await import(`data:text/javascript;base64,${Buffer.from(bundledEvidence.outputFiles[0].text).toString('base64')}`);

const claimIds = new Set();
const claimsByArticle = new Map();
for (const claim of claims.claims || []) {
  assert(!claimIds.has(claim.id), `claim id duplique: ${claim.id}`);
  claimIds.add(claim.id);
  assert(claim.reviewStatus === 'unreviewed' || claim.reviewStatus === 'reviewed', `reviewStatus invalide: ${claim.id}`);
  assert(claim.classifier?.method === 'lexical-heuristic-v2', `classifier manquant: ${claim.id}`);
  assert(['scenario-marker', 'estimate-marker', 'inference-marker', 'cited-fact-default'].includes(claim.classifier?.matchedRule), `règle de classification invalide: ${claim.id}`);
  assert(['fait', 'estimation', 'inférence', 'scénario'].includes(claim.kind), `claim non classée: ${claim.id}`);
  claimsByArticle.set(claim.articleSlug, (claimsByArticle.get(claim.articleSlug) || 0) + 1);
  assert(isStableClaimIdentifier(claim.id, claim.claim), `claim id positionnel instable: ${claim.id}`);
  assert(!/^sources?\s+principales?\b/iu.test(claim.claim), `section bibliographique extraite en claim: ${claim.id}`);
  assert(!/^(?:pour le contexte|voir aussi|lire aussi|lire également|à lire aussi|a lire aussi|voir également|for context|see also|read also|further reading|related reading)\b/iu.test(claim.claim), `phrase navigationnelle extraite en claim: ${claim.id}`);
  assert(Object.prototype.hasOwnProperty.call(claim, 'claimDate'), `claimDate manquant: ${claim.id}`);
  assert(Object.prototype.hasOwnProperty.call(claim, 'observationDate'), `observationDate manquant: ${claim.id}`);
  assert(['day', 'month', 'quarter', 'year', 'range', 'unknown'].includes(claim.temporalPrecision), `temporalPrecision invalide: ${claim.id}`);
  if (claim.observationDateLabel === 'observation non détectée') {
    assert(claim.observationDate === null, `observationDate doit rester null si non detectee: ${claim.id}`);
  }
  if (claim.reviewedProofDepth === 'direct-proof') {
    assert(claim.evidenceLocator?.type && claim.evidenceLocator?.value, `direct-proof sans evidenceLocator: ${claim.id}`);
  }
  if (claim.reviewedProofDepth === 'reproduction') {
    assert(claim.evidenceLocator?.type && claim.evidenceLocator?.value, `reproduction sans evidenceLocator: ${claim.id}`);
    assert(claim.reproductionArtifact, `reproduction sans reproductionArtifact: ${claim.id}`);
  }

  for (const reference of claim.references || []) {
    assert(Object.prototype.hasOwnProperty.call(reference, 'sourcePublicationDate'), `sourcePublicationDate manquant: ${claim.id}`);
    assert(Object.prototype.hasOwnProperty.call(reference, 'retrievedAt'), `retrievedAt manquant: ${claim.id}`);
    assert(Object.prototype.hasOwnProperty.call(reference, 'indexedAt'), `indexedAt manquant: ${claim.id}`);
    assert(reference.indexedAt, `indexedAt non alimente: ${claim.id} -> ${reference.href}`);
    if (reference.sourcePublicationDate === null) {
      assert(reference.date === null, `date de reference fallback suspect: ${claim.id} -> ${reference.href}`);
    }
  }
}
assert([...claimsByArticle.values()].every((count) => count <= 3), 'plus de trois claims structurantes sur une analyse');

// claim-review-registry-integrity
const reviewEntries = claims.reviewRegistry?.entries || [];
const reviewIds = new Set();
for (const review of reviewEntries) {
  assert(!reviewIds.has(review.claimId), `review dupliquee: ${review.claimId}`);
  reviewIds.add(review.claimId);
  if (review.status === 'canonical') assert(claimIds.has(review.claimId), `review canonique orpheline: ${review.claimId}`);
}
assert(reviewEntries.filter((entry) => entry.status === 'legacy').every((entry) => !entry.kind), 'une revue legacy expose encore un ancien type non validé');
assert(
  reviewEntries.filter((entry) => entry.status === 'canonical').length === claims.counts.reviewedClaims,
  'reviewedClaims ne correspond pas aux seules revues canoniques',
);

assert(
  (claims.claims || []).some((claim) => claim.observationDate && claim.observationDate !== claim.claimDate),
  'aucune observationDate distincte de claimDate detectee'
);

const semanticGoldenClaims = [
  {
    articleSlug: 'dollar-yen-intervention-risque-carry-2026',
    includes: 'autour de 161,94',
    expectedKind: 'fait',
    note: 'une observation de marche contenant autour de ne doit pas devenir estimation automatiquement',
  },
  {
    articleSlug: 'dollar-yen-intervention-risque-carry-2026',
    includes: 'même si la banque centrale',
    expectedKind: 'fait',
    note: 'meme si ne doit pas declencher scenario automatiquement',
  },
  {
    articleSlug: 'dollar-yen-intervention-risque-carry-2026',
    includes: 'entre le 28 avril et le 27 mai 2026',
    expectedKind: 'fait',
    expectedTemporalPrecision: 'range',
    expectedObservationStart: '2026-04-28',
    expectedObservationEnd: '2026-05-27',
    note: 'un intervalle explicite doit exposer observationStart et observationEnd',
  },
];

for (const golden of semanticGoldenClaims) {
  const claim = (claims.claims || []).find(
    (item) => item.articleSlug === golden.articleSlug && item.claim.includes(golden.includes)
  );
  assert(claim, `golden claim introuvable: ${golden.note}`);
  assert(claim.kind === golden.expectedKind, `golden claim invalide: ${golden.note} -> ${claim.kind}`);
  if (golden.expectedTemporalPrecision) assert(claim.temporalPrecision === golden.expectedTemporalPrecision, `precision temporelle invalide: ${golden.note} -> ${claim.temporalPrecision}`);
  if (golden.expectedObservationStart) assert(claim.observationStart === golden.expectedObservationStart, `observationStart invalide: ${golden.note} -> ${claim.observationStart}`);
  if (golden.expectedObservationEnd) assert(claim.observationEnd === golden.expectedObservationEnd, `observationEnd invalide: ${golden.note} -> ${claim.observationEnd}`);
}

for (const article of catalog.articles || []) {
  if (article.evidence?.depth?.id !== 'direct-proof' && article.evidence?.depth?.id !== 'reproduction') continue;
  assert(
    (article.evidence.claims || []).some((claim) => claim.reviewStatus === 'reviewed' && claim.reviewedProofDepth === article.evidence.depth.id),
    `${article.evidence.depth.id} sans revue humaine explicite: ${article.slug}`
  );
}

assert(sources.registry?.version, 'sources.registry.version manquant');
assert(sources.registry?.testPolicy, 'sources.registry.testPolicy manquant');
assert(integrity.externalAuthenticity?.status === 'github-sigstore-attestation-configured', 'politique externalAuthenticity Sigstore manquante');

const blackBox = readJson('dist/api/v1/black-box.json');
assert(blackBox.version === '2', 'Black Box append-only v2 non publié');
assert(blackBox.coverage?.pointInTime === true, 'Black Box v2 doit déclarer pointInTime');
assert(blackBox.archive?.appendOnly === true, 'politique append-only Black Box absente');
let previousFrameHash = null;
for (const frame of blackBox.frames || []) {
  assert(frame.previousFrameHash === previousFrameHash, `chaîne Black Box rompue: ${frame.frameId}`);
  previousFrameHash = frame.frameHash;
}

const signalHistory = readJson('dist/api/v1/signals/history.json');
assert(signalHistory.version === '2', 'Signal History v2 non publié');
assert(signalHistory.coverage?.archiveFrames === blackBox.coverage?.frames, 'Signal History ne reprend pas toutes les frames Black Box');
assert(
  signalHistory.coverage?.appendOnlyVerifiedObservations === (blackBox.frames || []).reduce((total, frame) => total + (frame.signals || []).length, 0),
  'Signal History ne reprend pas tous les signaux append-only des frames',
);
assert(signalHistory.instruments?.length === 5, 'registre des cinq séries de risque incomplet');
assert((signalHistory.instruments || []).every((series) => (
  series.seriesId
  && series.name
  && series.citationName
  && series.methodologyVersion
  && series.downloads?.json
  && series.downloads?.ndjson
  && series.downloads?.csv
  && series.coverage?.appendOnlyVerifiedObservations === blackBox.coverage?.frames
)), 'identité, exports ou couverture append-only incomplets pour une série');
assert((signalHistory.observations || []).every((item, index, rows) => (
  item.seriesDate
  && item.seriesId
  && item.methodologyVersionStatus
  && (index === 0 || rows[index - 1].seriesDate <= item.seriesDate)
)), 'observations sans identité/date/version ou ordre chronologique invalide');
assert(new Set((signalHistory.observations || []).map((item) => item.recordId)).size === signalHistory.observations.length, 'recordId de série dupliqué');
assert((signalHistory.observations || []).some((item) => item.methodologyVersionStatus === 'unversioned-legacy'), 'les frames pré-versionnage ne sont pas signalées comme legacy');
assert((signalHistory.observations || []).some((item) => item.methodologyVersionStatus === 'versioned'), 'aucun point méthodologique versionné publié');
assert(
  (signalHistory.observations || []).every((item) => ['operational-archive', 'attested-archive', 'current-snapshot'].includes(item.evidenceTier)),
  'un point historique ne déclare pas son niveau de preuve',
);
assert(
  ['ok', 'fallback', 'missing'].includes(signalHistory.coverage?.operationalImport?.status),
  'statut de l’import opérationnel absent',
);

const malformedGuideLinks = llmsFull
  .split('\n')
  .filter((line) => line.startsWith('Guide lie : '))
  .filter((line) => !line.startsWith('Guide lie : https://l0g.fr/guides/'));
assert(
  malformedGuideLinks.length === 0,
  `liens Guide lie invalides dans llms-full.txt: ${malformedGuideLinks.slice(0, 5).join(' | ')}`
);

const staleTranslations = [...catalog.articles, ...catalog.guides].filter((item) => item.language === 'en' && item.translationStatus === 'stale').length;
console.log(`Agent Surface OK: ${claims.claims?.length ?? 0} claims FR, ${claims.counts?.reviewedClaims ?? 0} revue(s) canonique(s), ${claims.reviewRegistry?.legacyReviews ?? 0} revue(s) legacy, ${searchIndex.counts?.byLanguage?.en ?? 0} documents EN, ${staleTranslations} traduction(s) stale.`);
