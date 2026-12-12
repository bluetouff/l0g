import { weeklyEditions, type WeeklyEdition, type WeeklyReading } from './weekly-editions.ts';
import { liquidityReview, liquidityWatchlist, weeklyBriefsEn } from './weekly-editorial-en.ts';
import { weeklyReadings } from '../lib/weekly-presentation.ts';
import { buildWeeklyThread } from '../lib/weekly-generation.ts';

type EnglishPost = {
  id: string;
  data: {
    sourceArticle: string;
    title: string;
    description: string;
    draft?: boolean;
    quickTake?: Pick<WeeklyReading, 'fact' | 'importance' | 'uncertainty'>;
  };
};

const day = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Paris', year: 'numeric', month: 'long', day: 'numeric',
});
const chartDay = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short',
});

function englishChart(edition: WeeklyEdition) {
  const { chart, automation } = edition;
  if (!automation) {
    const labels = [
      { label: 'Atlas and affiliate securities available for sale', shortLabel: 'AFS securities', nature: 'securities held', scope: 'Atlas and affiliates' },
      { label: 'Additional commitments', shortLabel: 'Commitments', nature: 'possible future funding', scope: 'Atlas and affiliates' },
      { label: 'Atlas Securitized Products Holdings', shortLabel: 'Atlas SPH', nature: 'issuer concentration', scope: 'separate table' },
      { label: 'Atlas Secured Advance Funding', shortLabel: 'Atlas SAF', nature: 'issuer concentration', scope: 'separate table' },
    ];
    return {
      ...chart,
      title: 'Atlas in Athene’s accounts',
      subtitle: '31 March 2026, US$ billion. The figures cover different groups of assets and commitments.',
      note: 'The issuer figures may overlap with the figures for Atlas and its affiliates.',
      calloutLabel: 'DO NOT ADD THESE FIGURES',
      sourceLabel: 'Athene Holding Ltd., Form 10-Q, 31 March 2026',
      points: chart.points.map((point, index) => ({ ...point, ...labels[index], valueLabel: String(point.value) })),
    };
  }
  const total = edition.includedAnalyses!.length;
  return {
    ...chart,
    title: `${total} ${total === 1 ? 'article' : 'articles'} in seven days`,
    subtitle: `From 08:30 on ${day.format(new Date(automation.windowStart))} to 08:30 on ${day.format(new Date(automation.windowEnd))}, Paris time.`,
    note: 'The chart counts articles by publication date. Both Sundays cover only part of the day.',
    sourceLabel: 'l0g.fr, original publication dates',
    calloutLabel: 'PUBLICATION DATES',
    points: chart.points.map(point => {
      const label = chartDay.format(new Date(point.scope));
      return { ...point, label, shortLabel: label, nature: point.value === 1 ? 'article published' : 'articles published' };
    }),
  };
}

const atheneSources = [
  { label: 'Athene Holding Ltd., Form 10-Q, 31 March 2026', role: 'Securities, commitments, issuer concentrations and guarantees.' },
  { label: 'Federal Reserve, Report to Congress on Risk Retention', role: 'How lenders finance loans before securitisation.' },
  { label: 'Apollo announces the launch of Atlas SP Partners', role: 'The origins of the platform and the transaction with Credit Suisse.' },
];

export function englishWeeklyEditions(posts: EnglishPost[], issues = weeklyEditions): WeeklyEdition[] {
  const translations = new Map(posts.filter(post => !post.data.draft).map(post => [`/posts/${post.data.sourceArticle}/`, post]));
  function translateArticle(source: string) {
    const post = translations.get(source);
    if (!post) throw new Error(`Missing English weekly article for ${source}`);
    return { ...post.data, href: `/en/analysis/${post.id}/` };
  }

  return issues.map(edition => {
    const { issue, slug, publishedAt, automation } = edition;
    const permalink = `https://l0g.fr/en/weekly/${slug}/`;
    const original = edition.editorial;
    const includedAnalyses = edition.includedAnalyses?.map(link => {
      const { title, href } = translateArticle(link.href);
      return { ...link, title, href };
    });
    const empty = includedAnalyses?.length === 0;
    const readings: WeeklyReading[] = empty ? [{
      topic: 'Archive', title: 'A quiet week at l0g', href: '/en/analysis/',
      fact: 'There were no new articles in this week’s publication window.',
      importance: 'The archive includes quiet weeks so readers can follow the full publication history.',
      uncertainty: 'The chart measures publication activity only.',
    }] : weeklyReadings(edition).map(item => {
      const post = translateArticle(item.href);
      const frozen = weeklyBriefsEn[item.href];
      if (frozen) {
        const { sourceLabel, ...brief } = frozen;
        const source = item.source && sourceLabel ? { ...item.source, label: sourceLabel } : undefined;
        return { ...brief, href: post.href, source };
      }
      // New automated issues reuse the same selection and publication window.
      // Source-specific summaries come only from the linked English edition.
      return {
        title: post.title, topic: 'Analysis', href: post.href,
        fact: post.quickTake?.fact ?? post.description,
        importance: post.quickTake?.importance ?? '',
        uncertainty: post.quickTake?.uncertainty ?? '',
      };
    });
    const lead = readings[0];
    if (original && slug !== '2026-10-18') throw new Error(`Translate the editorial review for ${slug}`);
    const editorial = original && {
      ...liquidityReview,
      reviewedAt: original.reviewedAt,
      readings,
      cover: { src: original.cover.src, alt: 'Files arranged by maturity date in front of a Paris window.' },
      watchlist: original.watchlist.map(({ href }, index) => ({
        ...liquidityWatchlist[index],
        href: href.startsWith('/posts/') ? translateArticle(href).href : href,
      })),
    };
    const title = editorial?.title ?? lead.title;
    const description = editorial?.description ?? (empty ? lead.fact : translateArticle(edition.analysis.href).description);
    const chart = englishChart(edition);
    const sources = includedAnalyses ? includedAnalyses.map(item => ({
      href: item.href, label: item.title, role: `First published in French on ${day.format(new Date(item.publishedAt))}.`,
    })) : edition.sources.map(({ href }, index) => ({ href, ...atheneSources[index] }));
    const limits = automation ? [
      'The lead story is the latest article in the publication window with an editorial summary, where available.',
      'The issue reflects the information available at the time. Linked articles may have been updated since.',
      'The chart measures the pace of publication. Each story has its own sources and scope.',
    ] : [
      'The four figures come from different tables and may overlap.',
      'A commitment covers possible future funding. The securities are already on the balance sheet.',
      'The $2.5 billion guarantee to Credit Suisse covers only specified obligations.',
      'At 31 March 2026, Athene considered a payment under the guarantee unlikely and recorded no liability for it.',
    ];
    const share = [
      title, ...(editorial?.opening ?? []),
      ...readings.flatMap(item => [item.title === title ? '' : item.title, item.fact, item.importance, item.uncertainty]),
      editorial?.takeaway, permalink,
    ].filter((line): line is string => !!line);
    return {
      issue, slug, publishedAt, lang: 'en', title, description, editorial, automation,
      includedAnalyses, briefs: readings, sources, limits, chart,
      analysis: { href: lead.href, title: lead.title, update: description },
      lead: lead.fact, mechanism: lead.importance, test: lead.uncertainty,
      number: automation
        ? { value: edition.number.value, label: chart.title, context: chart.note }
        : { value: '$6.146 billion', label: 'Atlas and affiliate securities held by Athene', context: chart.subtitle },
      quote: editorial?.takeaway ?? lead.fact,
      linkedin: share.join('\n\n'),
      threadX: buildWeeklyThread(share, 'en'),
    };
  });
}
