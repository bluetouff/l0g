import { glossaryEntries, glossaryEntryBySlug, glossarySections } from '../config/glossary.ts';
import { glossaryAtlasEnBySlug } from '../config/glossary-atlas-en.ts';
import { analysisTools } from '../config/analysis-tools.ts';
import { comparisons, exercises, guideTerms, otherTools, synonyms, topics } from '../config/glossary-library.ts';

export type Edition = 'fr' | 'en';
export interface Resource { href: string; title: string; label: string }
export interface GuideRef { id: string; source: string; title: string; minutes: number }
export const glossaryBase = (lang: Edition) => lang === 'fr' ? '/glossaire/' : '/en/glossary/';
export const coverUrl = (id: string) => '/illustrations/guides/' + id + '.webp';

export function glossaryTerm(slug: string, lang: Edition) {
  const entry = lang === 'fr' ? glossaryEntryBySlug.get(slug) : glossaryAtlasEnBySlug.get(slug);
  if (!entry) throw new Error('Missing glossary entry ' + lang + '/' + slug);
  return { slug, label: entry.sigle, name: entry.nom, definition: entry.def, href: glossaryBase(lang) + slug + '/' };
}

export function toolForTerm(slug: string, lang: Edition): Resource | undefined {
  const id = exercises.find(item => item.terms.includes(slug))?.tool ?? otherTools.get(slug);
  if (!id) return;
  const tool = analysisTools.find(item => item.id === id);
  if (!tool) throw new Error('Missing glossary tool ' + id);
  const fr = lang === 'fr';
  const label = tool.placement === 'guide' ? (fr ? 'Outil dans le guide' : 'Tool in guide')
    : tool.placement === 'article' ? (fr ? 'Outil dans l’analyse' : 'Tool in analysis') : (fr ? 'Outil' : 'Tool');
  return { href: tool[lang].href, title: tool[lang].title, label };
}

function guideLinks(slug: string, lang: Edition) {
  const entry = lang === 'fr' ? glossaryEntryBySlug.get(slug) : glossaryAtlasEnBySlug.get(slug);
  const links = [entry?.guide, ...entry?.atlas?.guides?.map(link => link.href) ?? []];
  return links.flatMap(href => href ? [href.split('#')[0]] : []);
}

export function glossaryLibrary(lang: Edition, guides: GuideRef[]) {
  const base = lang === 'fr' ? '/guides/' : '/en/guides/';
  const resources = new Map<string, Resource>();
  const curated = new Map<string, string[]>();
  for (const guide of guides) {
    const href = base + guide.id + '/';
    resources.set(href, { href, title: guide.title, label: 'Guide · ' + guide.minutes + ' min' });
    for (const slug of guideTerms.get(guide.source) ?? []) {
      curated.set(slug, [...curated.get(slug) ?? [], href]);
    }
  }
  const categories = topics.map(topic => {
    const section = glossarySections.find(item => item.slug === topic.id);
    if (!section) throw new Error('Missing glossary section ' + topic.id);
    return { ...topic, title: lang === 'fr' ? section.titre : topic.en, count: section.entries.length };
  });
  const entries = glossaryEntries.map(({ slug, sectionSlug }) => {
    const term = glossaryTerm(slug, lang);
    const category = categories.find(c => c.id === sectionSlug);
    if (!category) throw new Error('Missing glossary topic ' + sectionSlug);
    const comparison = comparisons.find(group => group.terms.includes(slug));
    const exercise = exercises.find(group => group.terms.includes(slug));
    const direct = guideLinks(slug, lang);
    const extra = curated.get(slug) ?? [];
    const candidates = new Set(exercise || comparison ? [...extra, ...direct] : [...direct, ...extra]);
    const links = [...candidates].flatMap(href => resources.get(href) ?? []);
    const tool = toolForTerm(slug, lang);
    const related = lang === 'fr' ? glossaryEntryBySlug.get(slug)?.atlas?.related : glossaryAtlasEnBySlug.get(slug)?.atlas.related;
    const aliases = [
      glossaryTerm(slug, lang === 'fr' ? 'en' : 'fr').label, synonyms.get(slug), related?.join(' '),
      comparison?.terms.join(' '), comparison?.[lang], exercise?.terms[0] === slug ? exercise[lang] : '',
    ].filter(Boolean).join(' ');
    return { ...term, category, links, tool, aliases, comparison, exercise };
  });
  entries.sort((a, b) => a.label.localeCompare(b.label, lang, { numeric: true, sensitivity: 'base' }));
  return { categories, entries };
}

export type LibraryTerm = ReturnType<typeof glossaryLibrary>['entries'][number];

/** Only the terms relevant to the current guide are sent to its reader. */
export function guideGlossary(source: string, id: string, body: string, lang: Edition) {
  const path = (lang === 'fr' ? '/guides/' : '/en/guides/') + id + '/';
  const explicit = [...body.matchAll(/\/(?:glossaire|en\/glossary)\/([a-z0-9-]+)\//g)]
    .map(match => match[1]).filter(slug => glossaryEntryBySlug.has(slug));
  const suggested = guideTerms.get(source) ?? glossaryEntries
    .filter(term => guideLinks(term.slug, lang).includes(path)).map(term => term.slug);
  return [...new Set([...suggested.slice(0, 3), ...explicit])].map(slug => ({
    ...glossaryTerm(slug, lang), tool: toolForTerm(slug, lang),
  }));
}
