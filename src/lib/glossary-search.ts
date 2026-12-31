import { guideQuery, normalizeGuideText } from './guide-search.ts';

export function glossaryDocument(label: string, name: string, aliases: string, definition: string, resources: string) {
  return [label, name, aliases, definition, resources].map(normalizeGuideText);
}

export function glossaryQuery(value: string) {
  const { phrase, terms } = guideQuery(value);
  const words = terms.filter(word => word !== 'lors' && word !== 'vs');
  return { phrase, words: words.length ? words : phrase.split(' ').filter(Boolean) };
}

export function glossaryScore(fields: string[], { phrase, words }: ReturnType<typeof glossaryQuery>) {
  if (!phrase) return 0;
  if (fields[0] === phrase) return 10000;
  if (fields[1] === phrase) return 9500;
  if (fields[0].startsWith(phrase)) return 500;
  let points = 0;
  let hits = 0;
  for (const word of words) {
    // Match short tickers and numbers as tokens, e.g. 13F and Form 4.
    const token = ' ' + word + (word.length <= 3 || /^\d+$/.test(word) ? ' ' : '');
    const field = fields.findIndex(value => (' ' + value + ' ').includes(token));
    if (field < 0) continue;
    hits++;
    points += [11, 8, 7, 3, 2][field];
  }
  if (hits < Math.ceil(words.length * .75)) return 0;
  if (fields[1].includes(phrase)) points += 10;
  if (fields[2].includes(phrase)) points += 14;
  if (words.length > 1 && fields[2].includes(words.slice(0, 2).join(' '))) points += 9;
  return points + hits * 8;
}
