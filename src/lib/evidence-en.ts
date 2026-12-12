import type { ArticleEvidence } from './article-evidence.ts';

const kinds = new Map([
  ['fait', 'fact'], ['estimation', 'estimate'], ['inférence', 'inference'], ['scénario', 'scenario'],
  ['source primaire', 'primary source'], ['source secondaire', 'secondary source'],
  ['contexte', 'context'], ['méthode', 'methodology'], ['donnée', 'data'], ['fil', 'topic'],
  ['publication interne', 'l0g publication'], ['glossaire', 'glossary'],
]);

export function englishKind(value: string) {
  return kinds.get(value) ?? value;
}

const months = new Map([
  ['janv.', 'January'], ['févr.', 'February'], ['avr.', 'April'], ['juil.', 'July'],
  ['sept.', 'September'], ['oct.', 'October'], ['nov.', 'November'], ['déc.', 'December'],
  ['janvier', 'January'], ['février', 'February'], ['mars', 'March'], ['avril', 'April'],
  ['mai', 'May'], ['juin', 'June'], ['juillet', 'July'], ['août', 'August'],
  ['septembre', 'September'], ['octobre', 'October'], ['novembre', 'November'], ['décembre', 'December'],
]);

// The ISO date can be the first day of a quarter or year. Keep the original precision.
export function englishDateLabel(value: string) {
  return value.replace('date source non détectée', 'source date unknown')
    .replace('date non indiquée', 'date unspecified').replace('observation non détectée', 'observation date unknown')
    .replace(/^publication /, 'published ').replace(/\bT([1-4])\b/g, 'Q$1')
    .replace(/\p{L}+\.?/gu, word => months.get(word.toLowerCase()) ?? word);
}

export function evidenceLabelsEn(evidence: ArticleEvidence) {
  const depths = {
    mention: ['mention', 'The scan found no linked primary source in the l0g registry'],
    reference: ['reference', 'The article identifies a document, institution or related source'],
    'linked-source': ['linked source', 'A link leads to a document, dataset or dashboard. Check the passage against the original'],
    'direct-proof': ['direct evidence', 'An editor verified the specific claim against its source'],
    reproduction: ['reproduction', 'A reviewer reproduced the data or calculation'],
  };
  const labels = {
    'primary-source': ['primary source', `Institutions identified · ${evidence.primary.length}`],
    'secondary-source': ['secondary source', `External references · ${evidence.secondary.length}`],
    'public-data': ['public data', `Data and dashboard links · ${evidence.internalData.length}`],
    scenario: ['scenario', 'The text contains conditional language'],
    'internal-context': ['related coverage', `Internal links · ${evidence.context.length}`],
  };
  const [label, detail] = depths[evidence.depth.id];
  return {
    depth: { ...evidence.depth, label, detail },
    badges: evidence.badges.map(badge => ({
      ...badge, label: labels[badge.id][0], detail: labels[badge.id][1],
    })),
  };
}
