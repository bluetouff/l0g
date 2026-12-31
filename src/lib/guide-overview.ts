import { groupGuides, guidePaths, guideSubjects, type Edition } from '../config/guide-library.ts';

type Label = Record<Edition, string>;
type Highlight = Label & { links: (Label & { source: string })[] };

const highlights = new Map<string, Highlight>([
  ['macro', {
    fr: 'Comment mesurer l’inflation aux États-Unis ?', en: 'How is US inflation measured?',
    links: [
      { source: 'lire-le-cpi-inflation-us', fr: 'Lire le CPI', en: 'Read the CPI' },
      { source: 'lire-le-rapport-emploi-nfp', fr: 'Emploi américain', en: 'US jobs' },
    ],
  }],
  ['fed', {
    fr: 'Quels ratios indiquent la solidité d’une banque ?', en: 'Which ratios help assess a bank’s financial health?',
    links: [
      { source: 'lire-h41-bilan-fed', fr: 'Bilan de la Fed', en: 'Fed balance sheet' },
      { source: 'lire-la-solidite-d-une-banque', fr: 'Ratios bancaires', en: 'Bank ratios' },
    ],
  }],
  ['marches', {
    fr: 'Où trouver la dette dans les comptes d’une entreprise ?', en: 'Where can you find debt in a company’s accounts?',
    links: [
      { source: 'lire-le-10-k-sec', fr: 'Rapport 10-K', en: 'Form 10-K' },
      { source: 'lire-la-dette-d-une-entreprise', fr: 'Dette d’entreprise', en: 'Corporate debt' },
    ],
  }],
  ['crypto', {
    fr: 'Quelles réserves garantissent un stablecoin ?', en: 'Which assets back a stablecoin?',
    links: [
      { source: 'stablecoins-genius-act', fr: 'GENIUS Act', en: 'GENIUS Act' },
      { source: 'mica-sigle-par-sigle', fr: 'Règlement MiCA', en: 'MiCA rules' },
    ],
  }],
]);

// The front page needs the same sections and published steps, without reading article bodies.
export function guideSections<T extends { source: string; category?: string }>(guides: T[], lang: Edition) {
  const published = new Map(guides.map(g => [g.source, g]));
  // A path may cross categories. Its opening topic determines where it is offered.
  const paths = guidePaths.flatMap(path => {
    const category = guideSubjects.find(s => s.guides.includes(path.steps[0].id))?.category;
    const steps = path.steps.flatMap(step => {
      const guide = published.get(step.id);
      return guide ? [{ guide, label: step[lang] }] : [];
    });
    if (!steps.length || !category) return [];
    return [{
      id: path.id, category, label: path[lang], steps,
    }];
  });
  return groupGuides(guides).map(group => {
    // The fallback category must still accommodate future uncategorised guides.
    const identity = group.id === 'other' && group.subjects.length === 1 && group.subjects[0].id === 'identity';
    return {
      ...group,
      label: identity ? group.subjects[0][lang] : group[lang],
      art: identity ? 'identity' : group.id,
      single: identity && group.count === 1 ? group.subjects[0].items[0] : undefined,
      paths: paths.filter(path => path.category === group.id),
    };
  });
}

export function guideOverview<T extends { source: string; category?: string; minutes: number }>(guides: T[], lang: Edition) {
  const published = new Map(guides.map(g => [g.source, g]));
  return guideSections(guides, lang).map(group => {
    const highlight = highlights.get(group.id);
    const links = (highlight?.links ?? []).flatMap(link => {
      const subject = group.subjects.find(s => s.guides.includes(link.source));
      const guide = published.get(link.source);
      return guide && subject ? [{ guide, icon: subject.id, label: link[lang] }] : [];
    });
    return {
      ...group, links, question: highlight?.[lang],
      paths: group.paths.map(path => ({
        ...path, minutes: path.steps.reduce((total, step) => total + step.guide.minutes, 0),
      })),
    };
  });
}
