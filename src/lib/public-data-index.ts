import { getCollection } from 'astro:content';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { datasetTitles, riskRecordPreview } from '../config/data-library.ts';
import { buildDate } from '../lib/build-clock.mjs';
import { glossaryEntries } from '../config/glossary.ts';
import { methodologyPages } from '../config/methodology.ts';

const descriptions: Record<string, {title: string; role: string}> = {
  "black-box.json": {
    "title": "Archived publications",
    "role": "Point-in-time snapshots with dates, hashes, sources, models, data age, articles, methods and triggered alerts."
  },
  "risk-diff.json": {
    "title": "Changes in risk",
    "role": "Rising and falling indicators, source freshness, claims, models, articles and confidence levels."
  },
  "risk.json": {
    "title": "Current risk indicators",
    "role": "Readings for the US economy, euro area, yen carry trade and energy. Each indicator has its own scale."
  },
  "debt-risk.json": {
    "title": "US debt risk",
    "role": "Debt Risk Radar snapshot with the current score excluding CBO data, coverage, provenance, categories, sources and leading indicators."
  },
  "confluence.json": {
    "title": "Overlap in SEC disclosures",
    "role": "The public 13FLOW summary of overlapping positions in SEC filings."
  },
  "risk-events.json": {
    "title": "Changes in risk levels",
    "role": "A record of recent changes in the levels of risk indicators."
  },
  "history.ndjson": {
    "title": "Server log of data updates",
    "role": "An append-only log of server updates. Individual entries carry no separate build attestation."
  },
  "signals/history.json": {
    "title": "Historical risk indicators",
    "role": "A consolidated history of the indicators, with the supporting evidence for each observation."
  },
  "signals/history.ndjson": {
    "title": "Time series, one record per line",
    "role": "Metadata, observations for backtesting and alerts when readings cross thresholds."
  },
  "signals/history.csv": {
    "title": "Time series in a table",
    "role": "Indicator readings for pandas, R, DuckDB or a spreadsheet."
  },
  "catalog.json": {
    "title": "Publication catalogue",
    "role": "A bilingual catalogue of articles, guides, topics, methods and glossary entries."
  },
  "search-index.json": {
    "title": "Bilingual search index",
    "role": "The shared index for Agent Surface, MCP and WebMCP."
  },
  "claims.json": {
    "title": "Claims and supporting sources",
    "role": "Links facts, estimates, inferences and scenarios to their sources, including dates where identifiable."
  },
  "evidence-graph.json": {
    "title": "Evidence graph",
    "role": "Connections between articles, claims, references, websites, primary sources and datasets."
  },
  "catalog.ndjson": {
    "title": "Publication catalogue stream",
    "role": "The full catalogue, one record per line, for search systems and automated tools."
  },
  "claims.ndjson": {
    "title": "Claims stream",
    "role": "Each line contains one classified claim and its references."
  },
  "evidence-graph.ndjson": {
    "title": "Evidence graph stream",
    "role": "The graph as a stream of records, starting with the nodes and then the links between them."
  },
  "sources.json": {
    "title": "Sources cited",
    "role": "Primary sources and websites cited in support of individual claims."
  },
  "freshness.json": {
    "title": "Publication dates and coverage",
    "role": "Recent publications, content counts, available endpoints and update policy."
  },
  "integrity.json": {
    "title": "File hashes",
    "role": "SHA-256 hashes for checking Agent Surface snapshots."
  },
  "changes.json": {
    "title": "Publications and revisions",
    "role": "A feed of publications, revisions and policy changes, including the current version, hash and status of each comparison."
  },
  "changes.ndjson": {
    "title": "Revision history stream",
    "role": "One change per line, with version information for tools that monitor updates."
  }
};

export async function publicDataIndex(english = false) {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  const guides = await getCollection('guides', ({ data }) => !data.draft);
  const postsEn = await getCollection('postsEn', ({ data }) => !data.draft);
  const guidesEn = await getCollection('guidesEn', ({ data }) => !data.draft);

  function readJSON<T>(rel: string, fallback: T): T {
    try {
      return JSON.parse(readFileSync(join(process.cwd(), rel), 'utf-8')) as T;
    } catch {
      return fallback;
    }
  }

  function fileMeta(rel: string) {
    const abs = join(process.cwd(), rel);
    if (!existsSync(abs)) return { rel, ok: false, size: null, mtime: null };
    const st = statSync(abs);
    return { rel, ok: true, size: st.size, mtime: st.mtime };
  }

  const risk = readJSON<{ updated?: string; indices?: unknown[] }>('public/risk.json', { indices: [] });
  const debtRisk = readJSON<{ generated?: string }>('public/debt-latest.json', {});
  const confluence = readJSON<{ updated?: string; items?: unknown[] }>('public/confluence.json', { items: [] });
  const events = readJSON<{ updated?: string; events?: unknown[] }>('public/risk-events.json', { events: [] });

  const records = [
    {
      label: 'black-box.json',
      href: '/api/v1/black-box.json',
      format: 'JSON',
      updated: buildDate(),
      count: english ? ('point-in-time snapshots') : ('frames point-in-time'),
      role: 'Boîte noire publique : frames datées, hashes, sources, modèles, fraîcheur, articles, méthodes et signaux déclenchés.',
    },
    {
      label: 'risk-diff.json',
      href: '/api/v1/risk-diff.json',
      format: 'JSON',
      updated: buildDate(),
      count: english ? ('1 / 7 / 30 days') : ('1 / 7 / 30 jours'),
      role: 'Diff du risque : signaux qui montent ou baissent, sources fraîches ou stale, claims, modèles, articles et confiance.',
    },
    {
      label: 'risk.json',
      href: '/api/v1/risk.json',
      format: 'JSON',
      updated: risk.updated ? new Date(risk.updated) : null,
      count: english ? (risk.updated && Array.isArray(risk.indices) ? `${risk.indices.length} indices` : 'Unavailable') : (risk.updated && Array.isArray(risk.indices) ? `${risk.indices.length} indices` : 'Indisponible'),
      role: 'État courant des signaux US Macro, EU Macro, Yen Carry et Énergie, normalisés par instrument.',
    },
    {
      label: 'debt-risk.json',
      href: '/api/v1/debt-risk.json',
      format: 'JSON',
      updated: debtRisk.generated ? new Date(debtRisk.generated) : null,
      count: english ? (debtRisk.generated ? '1 signal' : 'Unavailable') : (debtRisk.generated ? '1 signal' : 'Indisponible'),
      role: 'Snapshot canonique Dette US calculé par Debt Risk Radar, avec score courant hors CBO, couverture, provenance, buckets, sources et top signaux.',
    },
    {
      label: 'confluence.json',
      href: '/confluence.json',
      format: 'JSON',
      updated: confluence.updated ? new Date(confluence.updated) : null,
      count: english ? (confluence.updated && Array.isArray(confluence.items) ? `${confluence.items.length} rows` : 'Unavailable') : (confluence.updated && Array.isArray(confluence.items) ? `${confluence.items.length} lignes` : 'Indisponible'),
      role: 'Synthèse publique de confluence 13FLOW exposée sur le site.',
    },
    {
      label: 'risk-events.json',
      href: '/risk-events.json',
      format: 'JSON',
      updated: events.updated ? new Date(events.updated) : null,
      count: english ? (events.updated && Array.isArray(events.events) ? `${events.events.length} events` : 'Unavailable') : (events.updated && Array.isArray(events.events) ? `${events.events.length} événements` : 'Indisponible'),
      role: 'Journal des derniers changements de niveau des indices de risque.',
    },
    {
      label: 'history.ndjson',
      href: '/api/v1/history.ndjson',
      format: 'NDJSON',
      updated: buildDate(),
      count: english ? ('each update') : ('chaque assemblage'),
      role: 'Journal opérationnel brut append-only serveur, sans attestation CI individuelle.',
    },
    {
      label: 'signals/history.json',
      href: '/api/v1/signals/history.json',
      format: 'JSON',
      updated: buildDate(),
      count: english ? ('observations + alerts') : ('observations + alertes'),
      role: 'Historique canonique fusionné avec niveau de preuve par observation.',
    },
    {
      label: 'signals/history.ndjson',
      href: '/api/v1/signals/history.ndjson',
      format: 'NDJSON',
      updated: buildDate(),
      count: english ? ('one record per line') : ('ligne à ligne'),
      role: 'Flux historique des signaux : meta, observations backtestables et franchissements de seuil.',
    },
    {
      label: 'signals/history.csv',
      href: '/api/v1/signals/history.csv',
      format: 'CSV',
      updated: buildDate(),
      count: english ? ('table') : ('table plate'),
      role: 'Observations de signaux prêtes pour pandas, R, DuckDB ou tableur.',
    },
    {
      label: 'catalog.json',
      href: '/api/v1/catalog.json',
      format: 'JSON',
      updated: buildDate(),
      count: english ? (`${posts.length + postsEn.length + guides.length + guidesEn.length + glossaryEntries.length} items`) : (`${posts.length + postsEn.length + guides.length + guidesEn.length + glossaryEntries.length} objets`),
      role: 'Catalogue machine bilingue : analyses, guides, sujets, méthodologies et glossaire.',
    },
    {
      label: 'search-index.json',
      href: '/api/v1/search-index.json',
      format: 'JSON',
      updated: buildDate(),
      count: `${posts.length + postsEn.length + guides.length + guidesEn.length + glossaryEntries.length + methodologyPages.length} documents + sources`,
      role: 'Index bilingue canonique partagé par Agent Surface, MCP et WebMCP.',
    },
    {
      label: 'claims.json',
      href: '/api/v1/claims.json',
      format: 'JSON',
      updated: buildDate(),
      count: `${posts.length} articles`,
      role: 'Graphe affirmation-source : faits, estimations, inférences et scénarios avec références datées quand détectable.',
    },
    {
      label: 'evidence-graph.json',
      href: '/api/v1/evidence-graph.json',
      format: 'JSON',
      updated: buildDate(),
      count: 'nodes + edges',
      role: 'Graphe articles, claims, références, hôtes, sources primaires et datasets.',
    },
    {
      label: 'catalog.ndjson',
      href: '/api/v1/catalog.ndjson',
      format: 'NDJSON',
      updated: buildDate(),
      count: english ? ('one record per line') : ('ligne à ligne'),
      role: 'Catalogue complet en flux ligne à ligne pour ingestion RAG et pipelines agents.',
    },
    {
      label: 'claims.ndjson',
      href: '/api/v1/claims.ndjson',
      format: 'NDJSON',
      updated: buildDate(),
      count: english ? ('one record per line') : ('ligne à ligne'),
      role: 'Claims typées en flux ligne à ligne, avec références embarquées.',
    },
    {
      label: 'evidence-graph.ndjson',
      href: '/api/v1/evidence-graph.ndjson',
      format: 'NDJSON',
      updated: buildDate(),
      count: 'nodes + edges',
      role: 'Evidence graph en flux ligne à ligne : nœuds puis arêtes.',
    },
    {
      label: 'sources.json',
      href: '/api/v1/sources.json',
      format: 'JSON',
      updated: buildDate(),
      count: english ? ('sources + hosts') : ('sources + hôtes'),
      role: 'Registre des sources primaires et des hôtes effectivement cités par les claims.',
    },
    {
      label: 'freshness.json',
      href: '/api/v1/freshness.json',
      format: 'JSON',
      updated: buildDate(),
      count: english ? ('freshness') : ('fraîcheur'),
      role: 'Derniers contenus, compteurs de corpus, endpoints disponibles et politique de fraîcheur.',
    },
    {
      label: 'integrity.json',
      href: '/api/v1/integrity.json',
      format: 'JSON',
      updated: buildDate(),
      count: 'hashes',
      role: 'Empreintes SHA-256 canoniques des surfaces Agent Surface pour vérifier les snapshots.',
    },
    {
      label: 'changes.json',
      href: '/api/v1/changes.json',
      format: 'JSON',
      updated: buildDate(),
      count: 'changefeed',
      role: 'Flux machine des publications, révisions et politiques, avec version courante, hash et statut de diff.',
    },
    {
      label: 'changes.ndjson',
      href: '/api/v1/changes.ndjson',
      format: 'NDJSON',
      updated: buildDate(),
      count: english ? ('one record per line') : ('ligne à ligne'),
      role: 'Changefeed machine en flux ligne à ligne, avec métadonnées de version pour watchers.',
    },
  ];

  const datasets = records.map(record => {
    const title = datasetTitles[record.label];
    const translation = descriptions[record.label];
    if (!title || !translation) throw new Error('Missing dataset copy for ' + record.label);
    return english ? { ...record, ...translation } : { ...record, title };
  });
  const producerDated = new Set(['risk.json','debt-risk.json','confluence.json','risk-events.json']);
  const preview = riskRecordPreview(risk.indices);

  const files = [
    fileMeta('public/risk.json'),
    fileMeta('public/debt-latest.json'),
    fileMeta('public/confluence.json'),
    fileMeta('public/risk-events.json'),
    fileMeta('public/robots.txt'),
  ];
  return { datasets, producerDated, preview, files, posts, guides, postsEn, guidesEn };
}
