import { createHash } from 'node:crypto';
import { getCollection } from 'astro:content';
import { readingTime } from './reading-time.ts';
import { glossaryLibrary, type Edition } from './glossary-library.ts';

export async function publishedGlossary(lang: Edition) {
  const guides = lang === 'fr'
    ? await getCollection('guides', ({ data }) => !data.draft)
    : await getCollection('guidesEn', ({ data }) => !data.draft);
  return glossaryLibrary(lang, guides.map(guide => ({
    id: guide.id, title: guide.data.title, minutes: readingTime(guide.body),
    source: 'sourceGuide' in guide.data ? guide.data.sourceGuide : guide.id,
  })));
}

// The full definitions are only needed after readers open or search the index.
export function glossaryDetails(entries: ReturnType<typeof glossaryLibrary>['entries']) {
  const json = JSON.stringify(Object.fromEntries(entries.map(term => [term.slug, [term.definition, term.aliases]])));
  const digest = createHash('sha256').update(json).digest('hex').slice(0, 16);
  return { json, digest };
}
