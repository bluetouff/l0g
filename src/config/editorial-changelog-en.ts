import { editorialChangelog } from './editorial.ts';

const entries: Record<string, { title: string; summary: string }> = {
  "US Macro v2 : rupture de série explicitée": {
    "title": "US Macro v2 creates a break in the series",
    "summary": "The US Macro score fell from 41 to 31 as the v2 calculator went live. Reading that change as a one-day easing of macroeconomic stress would be misleading. For non-stationary series, v2 compares values a calendar year apart. It caps component values, calibrates the composite score and replaces the discontinued BTFP series. Older observations still use the previous method and cannot be compared directly with v2."
  },
  "Revue canonique sélective et dépendances signal-claim fermées": {
    "title": "Stricter checks for claims that feed risk indicators",
    "summary": "The first two entries in the verified register each cite a dated primary source and the exact passage that supports the claim. The 113 earlier reviews retain their original status. If a claim supplies an input, threshold or interpretation for a risk indicator, the site build now fails unless the claim has passed this review."
  },
  "Claims structurants typés et sélectionnés par le risque": {
    "title": "Classifying the claims that matter most",
    "summary": "Each article now highlights up to three claims selected by risk. The system assigns each one to a category (fact, estimate, inference or scenario), replacing the unclassified label. This rule-based classification is separate from the full review required for the verified register."
  },
  "Registre des séries de risque nommées et versionnées": {
    "title": "Named and versioned risk series",
    "summary": "Each dashboard gauge now has a stable identifier, a name to cite, dedicated JSON, NDJSON and CSV exports, a series date from the Black Box snapshot and a methodology version. Earlier snapshots remain explicitly unversioned. We did not assign versions retroactively."
  },
  "l0g Editorial Protocol 1.0 stable": {
    "title": "l0g Editorial Protocol 1.0 stable release",
    "summary": "We published the versioned standard, including requirements EP-001 to EP-009, schemas for articles and evidence packages, a sample article, conformity tests, file hashes, licences and citation metadata."
  },
  "Relations affirmation-source et historique des révisions": {
    "title": "Linking claims to sources and tracking revisions",
    "summary": "Articles began showing how each claim relates to a source, with separate dates where available, a publication history and a corrections policy. Agent Surface 1.15 has since replaced this first format with a selection of key claims."
  },
  "Réduire l’illusion de précision": {
    "title": "Avoiding false precision",
    "summary": "The protocol now sets out the evidence required for scores and badges. This includes complete data, reproducible calculations, coverage, freshness, uncertainty and historical performance."
  },
  "Clarification de l’échelle 0-100 des dashboards": {
    "title": "How to read dashboard scores from 0 to 100",
    "summary": "The dashboard brings several risk indicators together. Each uses its own conversion to a 0 to 100 display scale. The scores neither form a single index nor represent comparable probabilities."
  },
  "Échelle de profondeur de preuve": {
    "title": "How closely a source supports a claim",
    "summary": "The protocol distinguishes a claim’s relationship to a source, a reference, a link, direct evidence and independent reproduction. Mentioning an institution by name tells readers little about how well its evidence supports a specific claim."
  },
  "Badges de niveau de preuve": {
    "title": "Evidence labels on articles",
    "summary": "Articles now identify the types of evidence detected, from primary sources, public data and secondary reporting to assumptions and context provided by l0g."
  },
  "Traçabilité des articles v2": {
    "title": "Article evidence records, version 2",
    "summary": "Each article now has a panel listing the primary sources we identified, internal citations, statistics and links readers can use to check them."
  },
  "Pages sources primaires par institution": {
    "title": "A guide to each primary source",
    "summary": "Each major institution l0g follows now has a page covering its role, datasets, publication schedule and limitations, with an official link."
  },
  "Données, citations internes et surfaces sécurité": {
    "title": "Public data, internal citations and security",
    "summary": "We documented the public data inventory, internal citations, security.txt file and Content Security Policy declared for deployment."
  },
  "Méthodologies dashboards v2": {
    "title": "Dashboard methods, version 2",
    "summary": "Each dashboard now has a guide explaining how to read its indicators, where the data comes from and which limitations matter."
  },
  "Protocole éditorial public": {
    "title": "Public editorial protocol",
    "summary": "We published the steps from sourcing and verification through writing and publication, along with evidence levels and our corrections policy."
  }
};

const labels: Record<string, string> = {
  "méthodologie US": "US methodology",
  "série datée": "Historical series",
  "code source": "Source code",
  "claims": "Claims",
  "preuves": "Evidence",
  "protocole": "Protocol",
  "politique de revue": "Review policy",
  "séries": "Series",
  "backtests": "Backtests",
  "schéma": "Schema",
  "release 1.0.0": "Release 1.0.0",
  "catalogue": "Catalogue",
  "méthodologie": "Methodology",
  "api risk": "Risk API",
  "articles": "Articles",
  "sources primaires": "Primary sources",
  "sources": "Sources",
  "sites de référence": "Reference sites",
  "données": "Data",
  "statut": "Service status",
  "dashboards": "Dashboards",
  "changelog éditorial": "Editorial changelog"
};
const paths: Record<string, string> = {
  "/methodologie/us-macro/": "/en/methodology/us-macro/",
  "/series/barometre-stress-macro-us/": "/en/series/barometre-stress-macro-us/",
  "/preuves/": "/en/evidence/",
  "/protocole-editorial/": "/en/editorial-protocol/",
  "/series/": "/en/series/",
  "/backtests/": "/en/backtests/",
  "/methodologie/": "/en/methodology/",
  "/": "/en/analysis/",
  "/sources/": "/en/sources/",
  "/sites-reference/": "/en/reference-sites/",
  "/donnees/": "/en/data/",
  "/status/": "/en/status/",
  "/dashboards/": "/en/dashboards/",
  "/changelog-editorial/": "/en/editorial-changelog/"
};
const kinds: Record<string, string> = {
  méthode: 'Methods', données: 'Data', protocole: 'Protocol', traçabilité: 'Evidence', sources: 'Sources',
};

export const editorialChangelogEn = editorialChangelog.map((entry, index) => {
  const copy = entries[entry.title];
  if (!copy || !kinds[entry.kind]) throw new Error('Missing English editorial change for ' + entry.title);
  return {
    ...copy,
    date: entry.date,
    kind: kinds[entry.kind],
    id: 'change-' + entry.date + '-' + index,
    links: entry.links.map(({ href, label }) => {
      if (!labels[label]) throw new Error('Missing English changelog link for ' + label);
      return { label: labels[label], href: paths[href] ?? href };
    }),
  };
});
