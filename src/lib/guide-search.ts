// Normalise notation before splitting. Keep numbers and short tickers as whole words.
export function normalizeGuideText(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/×/g, 'x')
    .replace(/\bh[. -]*4[. -]*1\b/g, 'h41')
    .replace(/\bh[. -]*8\b/g, 'h8')
    .replace(/\b(?:2\s*x|x\s*2)\b/g, 'x2')
    .replace(/\b(10|13)[ .-]+([kfdg])\b/g, '$1$2')
    .replace(/[^a-z0-9]+/g, ' ').trim();
}

const stop = new Set(('le la les un une des de du d l et en au aux par sur pour a son sa mon ma quel quelle quels quelles '
  + 'est il ils elle elles si se t pourquoi comment combien quand que qui qu dans avec puis ce cette ces ou trouver reperer verifier distinguer vraiment '
  + 'the a an how why what which of at do does in on for to from with is when if can and s my where are you or much actually look up check spot').split(' '));

export function guideQuery(value: string) {
  const phrase = normalizeGuideText(value.slice(0, 160));
  const terms = [...new Set(phrase.split(' ').filter(term => term && !stop.has(term)))];
  return { phrase, terms };
}

export function guideDocument(title: string, description: string, keywords: string) {
  return {
    title: normalizeGuideText(title),
    description: normalizeGuideText(description),
    keywords: normalizeGuideText(keywords),
  };
}

function contains(text: string, term: string) {
  // A prefix allows partial typing without matching “actions” inside “fractionnés”.
  const words = ' ' + text + ' ';
  if (term.length <= 3 || /^\d+$/.test(term)) {
    return words.includes(' ' + term + ' ') || (term === 'etf' && words.includes(' etfs '));
  }
  return words.includes(' ' + term) || (term.endsWith('s') && words.includes(' ' + term.slice(0, -1) + ' '));
}

export function guideScore(doc: ReturnType<typeof guideDocument>, query: ReturnType<typeof guideQuery>) {
  if (!query.phrase) return 0;
  if (query.phrase === doc.title) return 10000;
  if (!query.terms.length) return 0;
  let score = (' ' + doc.title + ' ').includes(' ' + query.phrase + ' ') ? 50 : 0;
  for (const word of query.terms) {
    if (contains(doc.title, word)) score += 9;
    else if (contains(doc.description, word)) score += 4;
    else if (contains(doc.keywords, word)) score += 1;
    else return 0;
  }
  return score;
}
