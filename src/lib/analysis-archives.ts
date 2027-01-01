import { archiveFigure } from './archive-figure.ts';
import { articleGlossaryTerms } from './article-glossary.ts';
import { primaryTopic, topicHref } from '../config/topics.ts';
import { englishSubjectLink } from '../config/subjects-en.ts';
import { archiveSeries } from './archive-series.ts';

type Lang = 'fr' | 'en';
type Story = {
  id: string;
  body?: string;
  data: { title: string; pubDate: Date; tags: string[]; ogImage?: string; sourceArticle?: string; draft?: boolean };
};
type Link = { label: string; href: string };
const normal = (tag: string) => tag.trim().toLowerCase().replace(/[-_]+/g, ' ');
const broad = /^(?:13flow|macro|finance|marchés|markets|risque|risk|économie|economy|france|europe|états unis|united states|usa|politique|politics|business|entreprises|actualité|monde|world)$/;
const secondFigure = new Set(['bercy-comptes-oublies-3-milliards', 'nestle-vergeze-vittel-mecenat-recu-fiscal', 'tiktok-paramount-compte-8037']);

export function archiveArtwork(src?: string) {
  return src?.match(/^\/illustrations\/news\/([a-zA-Z0-9][a-zA-Z0-9._-]*\.(?:jpg|jpeg|png|webp))$/)?.[1];
}

// Rank already published internal links and uncommon shared tags. Keep only the
// small selection for each slice, not the corpus, in the route props.
export function archivePages(posts: Story[], lang: Lang, size: number) {
  if (!Number.isSafeInteger(size) || size < 1) throw new RangeError('Invalid archive page size');
  const en = lang === 'en';
  const base = en ? '/en/analysis/' : '/posts/';
  const byTag = new Map<string, Story[]>();
  const byPath = new Map<string, Story>();
  const figures = new Map<string, NonNullable<ReturnType<typeof archiveFigure>>>();
  const stories = posts.filter(p => !p.data.draft);
  for (const p of stories) {
    byPath.set(base + p.id + '/', p);
    for (const key of new Set(p.data.tags.map(normal))) {
      if (!key || broad.test(key)) continue;
      const group = byTag.get(key) ?? [];
      group.push(p);
      byTag.set(key, group);
    }
    const graphic = archiveFigure(p.body ?? '', secondFigure.has(p.data.sourceArticle ?? p.id) ? 'figure-02' : 'figure-01');
    if (graphic) figures.set(p.id, graphic);
  }
  const link = (p: Story) => ({
    href: base + p.id + '/', label: p.data.title, date: p.data.pubDate,
    art: archiveArtwork(p.data.ogImage),
  });
  const series = archiveSeries(lang);
  return Array.from({ length: Math.ceil(stories.length / size) }, (_, index) => {
    const start = index * size;
    const items = stories.slice(start, start + size);
    const members = new Set(items);
    const pairs = items.flatMap((source, position) => {
      const weights = new Map<Story, { score: number; tag: string }>();
      for (const tag of source.data.tags) {
        const group = byTag.get(normal(tag)) ?? [];
        for (const candidate of group) {
          if (members.has(candidate)) continue;
          const previous = weights.get(candidate);
          weights.set(candidate, { score: (previous?.score ?? 0) + 1 / Math.sqrt(group.length), tag: previous?.tag ?? tag });
        }
      }
      for (const path of new Set((source.body ?? '').match(/\/(?:posts|en\/analysis)\/[a-z0-9-]+\//g))) {
        const target = byPath.get(path);
        if (!target || members.has(target)) continue;
        const previous = weights.get(target);
        weights.set(target, { score: 2 + (previous?.score ?? 0), tag: previous?.tag ?? '' });
      }
      return [...weights].map(([target, match]) => ({
        source, position, target, tag: match.tag,
        score: match.score + (archiveArtwork(target.data.ogImage) ? .55 : 0),
      }));
    }).sort((a, b) => b.score - a.score);

    // Keep this editorial pairing with the story, independent of page number.
    const pair = pairs.find(p => (p.source.data.sourceArticle ?? p.source.id) === 'first-brands-une-facture-trois-montants'
      && (p.target.data.sourceArticle ?? p.target.id) === 'radiant-world-factures-contestees-financement') ?? pairs[0];
    const resources: (Link & { kind: string })[] = [];
    if (pair) {
      const term = articleGlossaryTerms(pair.source.body ?? '').find(t => t.href.startsWith(en ? '/en/glossary/' : '/glossaire/'));
      if (term) resources.push({ kind: en ? 'Glossary' : 'Glossaire', label: term.label, href: term.href });
      const topic = primaryTopic(pair.source.data.tags, pair.source.data.sourceArticle ?? pair.source.id);
      if (topic) {
        const guide = topic.entryPoints.find(p => p.kind === 'guide' && p.href.startsWith('/guides/'));
        if (!en && guide) resources.push({ kind: 'Guide', href: guide.href, label: guide.label });
        else if (en && topic.slug === 'credit-prive') resources.push({ kind: 'Guide', href: '/en/guides/read-private-credit-risk/', label: 'Private credit risk' });
        else resources.push({ kind: en ? 'Topic' : 'Sujet', ...(en ? englishSubjectLink(topic) : { href: topicHref(topic), label: topic.label }) });
      }
    }

    const charts = items.flatMap((p, position) => {
      const figure = figures.get(p.id);
      return figure ? [{ ...link(p), figure, position, context: false, topic: p.data.tags.find(tag => !broad.test(normal(tag))) ?? '' }] : [];
    });
    if (!charts.length) {
      const match = pairs.find(p => figures.has(p.target.id) && p.target !== pair?.target);
      if (match) charts.push({ ...link(match.target), figure: figures.get(match.target.id)!, position: match.position, context: true, topic: match.tag });
    }
    const book = series.find(book => book.chapters.some(c => items.some(p => base + p.id + '/' === c.href)) && book.chapters.every(c => byPath.has(c.href)));
    const chapters = book?.chapters ?? [];
    const images = !book ? [] : [...new Set([0, Math.floor(chapters.length / 2), chapters.length - 1])]
      .flatMap(i => archiveArtwork(byPath.get(chapters[i].href)?.data.ogImage) ?? []);
    const more = new Map<string, Link>();
    for (const p of pairs) {
      if (p.target === pair?.target || charts.some(c => c.href === base + p.target.id + '/')) continue;
      more.set(p.target.id, link(p.target));
      if (more.size === 3) break;
    }
    return {
      charts, book, images, more: [...more.values()],
      related: pair && { ...link(pair.target), tag: pair.tag, position: pair.position, resources, firstBrands: pair.target.id.startsWith('radiant-world-') && pair.source.id.startsWith('first-brands-') },
    };
  });
}
export type ArchivePage = ReturnType<typeof archivePages>[number];
