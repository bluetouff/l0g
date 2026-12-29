import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from 'js-yaml';
import { asiaReadingPaths, selectAsiaAnalyses } from './english-reading-paths.ts';
import { treasuryBuybackReferenceFr, treasuryBuybackReferenceEn } from './treasury-buyback-reference.ts';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));

function filesUnder(relativeDirectory, extensions = new Set(['.md', '.mdx'])) {
  const directory = join(ROOT, relativeDirectory);
  if (!existsSync(directory)) return [];
  const files = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const relativePath = `${relativeDirectory}/${entry.name}`;
    if (entry.isDirectory()) {
      files.push(...filesUnder(relativePath, extensions));
    } else if ([...extensions].some((extension) => entry.name.endsWith(extension))) {
      files.push(relativePath);
    }
  }
  return files.sort();
}

export function loadCommittedModificationDates(root = ROOT) {
  const shallow = execFileSync('git', ['rev-parse', '--is-shallow-repository'], {
    cwd: root,
    encoding: 'utf8',
  }).trim();
  // A shallow boundary looks like a root commit and dates unchanged files.
  if (shallow !== 'false') {
    throw new Error('Un historique Git complet est nécessaire pour les dates lastmod du sitemap');
  }

  const output = execFileSync(
    'git',
    [
      'log',
      '--format=@@%cI',
      '--name-only',
      '--no-renames',
      '--',
      'src/pages',
      'src/content',
      'src/config',
      'src/lib',
      'src/data',
      'src/components',
      'public',
    ],
    { cwd: root, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 }
  );
  const dates = new Map();
  let commitDate = '';
  for (const rawLine of output.split('\n')) {
    const line = rawLine.trim();
    if (line.startsWith('@@')) {
      commitDate = new Date(line.slice(2)).toISOString();
    } else if (line && commitDate && !dates.has(line)) {
      dates.set(line, commitDate);
    }
  }
  return dates;
}

const modifiedAt = loadCommittedModificationDates();
const posts = filesUnder('src/content/posts');
const postsEn = filesUnder('src/content/posts-en');
const guides = filesUnder('src/content/guides');
const guidesEn = filesUnder('src/content/guides-en');
const signalData = [
  'public/risk.json',
  'public/debt-latest.json',
  'public/risk-events.json',
  'public/signals-history.ndjson',
];

function addDirectPageSources(paths, pathname) {
  const route = decodeURIComponent(pathname).replace(/^\/|\/$/g, '');
  if (!route) return;
  const base = `src/pages/${route}`;
  for (const candidate of [
    `${base}.astro`,
    `${base}/index.astro`,
  ]) {
    if (existsSync(join(ROOT, candidate))) paths.add(candidate);
  }
}

function findContentSource(directory, slug) {
  for (const extension of ['.md', '.mdx']) {
    const candidate = `${directory}/${slug}${extension}`;
    if (existsSync(join(ROOT, candidate))) return candidate;
  }
  return null;
}

function frontmatterDate(source, field) {
  const frontmatter = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  const value = frontmatter.match(new RegExp(`^${field}:\\s*(.+?)\\s*$`, 'm'))?.[1]
    ?.trim()
    .replace(/^['"]|['"]$/g, '');
  return value || null;
}

export function parseSitemapContentEntry(source, directory, content) {
  const frontmatter = content.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
  const data = load(frontmatter);
  const pubDate = new Date(data.pubDate);
  if (Number.isNaN(pubDate.getTime())) {
    throw new Error(`date de publication invalide pour ${source}`);
  }
  return {
    id: source.slice(directory.length + 1).replace(/\.mdx?$/, ''),
    source,
    data: { ...data, pubDate, tags: data.tags ?? [], draft: data.draft ?? false },
  };
}

function contentEntries(sources, directory) {
  return sources.map((source) => parseSitemapContentEntry(source, directory, readFileSync(join(ROOT, source), 'utf8')));
}

export function asiaHubContentSources(analyses, englishGuides, now = Date.now()) {
  const analysisIds = new Set([
    ...selectAsiaAnalyses(analyses, now).slice(0, 5).map((post) => post.id),
    // The dollar stages render their own labels from the configuration; only
    // regional cards and the latest feed render analysis metadata.
    ...asiaReadingPaths.filter((path) => path.id !== 'insurer-nodes')
      .flatMap((path) => path.analysisIds),
  ]);
  const guideIds = new Set(asiaReadingPaths.flatMap((path) => path.guideIds));
  return [
    ...analyses.filter((post) => !post.data.draft && analysisIds.has(post.id)),
    ...englishGuides.filter((guide) => !guide.data.draft && guideIds.has(guide.id)),
  ].map((entry) => entry.source);
}

// Une migration SEO massive doit être déclarée ici, route par route ou par
// collection, avec une date justifiée. Une modification de template seule ne
// redatera jamais automatiquement un article ou un guide.
const contentMigrationLastmod = new Map();

function contentEditorialLastmod(relativePath, pathname) {
  const source = readFileSync(join(ROOT, relativePath), 'utf8');
  const editorialValue = frontmatterDate(source, 'updatedDate') ?? frontmatterDate(source, 'pubDate');
  const editorialDate = editorialValue ? new Date(editorialValue) : null;
  if (!editorialDate || Number.isNaN(editorialDate.getTime())) {
    throw new Error(`date éditoriale introuvable pour ${pathname} (${relativePath})`);
  }
  const migrationValue = contentMigrationLastmod.get(pathname);
  if (!migrationValue) return editorialDate.toISOString();
  const migrationDate = new Date(migrationValue);
  if (Number.isNaN(migrationDate.getTime())) {
    throw new Error(`date de migration SEO invalide pour ${pathname}`);
  }
  return new Date(Math.max(editorialDate.getTime(), migrationDate.getTime())).toISOString();
}

function latestCommittedDate(paths, pathname) {
  const dates = [...paths]
    .map((path) => modifiedAt.get(path)
      ?? (existsSync(join(ROOT, path)) ? statSync(join(ROOT, path)).mtime.toISOString() : null))
    .filter(Boolean)
    .sort();
  if (!dates.length) {
    throw new Error(`lastmod éditorial introuvable pour ${pathname} (${[...paths].join(', ') || 'aucune source'})`);
  }
  return dates.at(-1);
}

export function referenceEditorialLastmod(updatedIso, pathname) {
  const date = typeof updatedIso === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(updatedIso)
    ? new Date(`${updatedIso}T00:00:00.000Z`)
    : null;
  if (!date || Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== updatedIso) {
    throw new Error(`date éditoriale de référence invalide pour ${pathname}`);
  }
  return date.toISOString();
}

export function sitemapLastmod(pageUrl) {
  const { pathname } = new URL(pageUrl);

  // Même date éditoriale que la fiche visible et son JSON-LD. La garde de
  // révision Treasury impose une revue du contenu rendu avant sa mise à jour.
  if (pathname === '/glossaire/treasury-buyback/') {
    return referenceEditorialLastmod(treasuryBuybackReferenceFr.updatedIso, pathname);
  }
  if (pathname === '/en/glossary/treasury-buyback/') {
    return referenceEditorialLastmod(treasuryBuybackReferenceEn.updatedIso, pathname);
  }

  const paths = new Set();

  // The bilingual calculator is served directly from public/.
  if (pathname === '/outils/aluminium-scrap/' || pathname === '/en/tools/aluminium-scrap/') {
    return latestCommittedDate([`public${pathname}index.html`], pathname);
  }
  addDirectPageSources(paths, pathname);

  if (pathname === '/' || /^\/\d+\/$/.test(pathname)) {
    paths.add('src/pages/[...page].astro');
    posts.forEach((path) => paths.add(path));
  } else if (/^\/(?:en\/)?publications\/(?:page\/[1-9]\d*\/)?$/.test(pathname)) {
    const directory = pathname.startsWith('/en/') ? 'src/pages/en/publications' : 'src/pages/publications';
    paths.add(`${directory}/index.astro`);
    paths.add('src/config/publication-catalog.mjs');
    paths.add('src/components/PublicationSpotlight.astro');
    if (pathname.includes('/page/')) paths.add(`${directory}/page/[page].astro`);
  } else if (pathname.startsWith('/terrain/') || pathname.startsWith('/en/fieldwork/')) {
    paths.add(pathname.startsWith('/en/') ? 'src/pages/en/fieldwork/[...site].astro' : 'src/pages/terrain/[...site].astro');
    paths.add('src/components/Fieldwork.astro');
    if (/\/voiture-electrique\/$/.test(pathname)) paths.add('src/components/ElectricVehicleFieldwork.astro');
    paths.add('src/lib/fieldwork.ts');
    paths.add('src/lib/grid-contribution.ts');
    paths.add('src/scripts/grid-contribution.ts');
  } else if (pathname === '/atlas/' || pathname === '/en/atlas/') {
    paths.add('src/config/atlases.ts');
    paths.add('src/components/AtlasCollection.astro');
    paths.add('src/lib/atlas-legacy-links.ts');
  } else if (/^\/en\/atlas\/(?:ai-financing|private-credit|oil-financing)\/$/.test(pathname)) {
    const corpus = {
      'ai-financing': 'engagement-atlas',
      'private-credit': 'private-credit-atlas',
      'oil-financing': 'oil-financing-atlas',
    }[pathname.split('/')[3]];
    paths.add(`src/data/${corpus}.json`);
    paths.add(`src/data/${corpus}.en.json`);
    paths.add('src/lib/atlas-localization.ts');
    paths.add('src/lib/engagement-atlas.ts');
    paths.add('src/components/EngagementAtlas.astro');
    paths.add('src/components/AtlasNavigation.astro');
    paths.add('src/config/atlas-ui.ts');
    paths.add('src/config/atlases.ts');
  } else if (pathname === '/atlas/beneficiaires/' || pathname === '/en/atlas/beneficiaries/') {
    paths.add('src/data/beneficiary-atlas.json');
    paths.add('src/lib/beneficiary-atlas.ts');
    paths.add('src/scripts/beneficiary-atlas.ts');
    paths.add('src/components/BeneficiaryAtlas.astro');
    paths.add('src/config/atlases.ts');
    paths.add('src/components/AtlasNavigation.astro');
  } else if (pathname === '/atlas/financement-ia/') {
    paths.add('src/data/engagement-atlas.json');
    paths.add('src/lib/engagement-atlas.ts');
    paths.add('src/components/EngagementAtlas.astro');
    paths.add('src/components/AtlasNavigation.astro');
    paths.add('src/config/atlases.ts');
    paths.add('src/config/atlas-ui.ts');
  } else if (pathname === '/atlas/credit-prive/') {
    paths.add('src/data/private-credit-atlas.json');
    paths.add('src/lib/engagement-atlas.ts');
    paths.add('src/components/EngagementAtlas.astro');
    paths.add('src/components/AtlasNavigation.astro');
    paths.add('src/config/atlases.ts');
    paths.add('src/config/atlas-ui.ts');
  } else if (pathname === '/atlas/petrole/') {
    paths.add('src/data/oil-financing-atlas.json');
    paths.add('src/lib/engagement-atlas.ts');
    paths.add('src/components/EngagementAtlas.astro');
    paths.add('src/components/AtlasNavigation.astro');
    paths.add('src/config/atlases.ts');
    paths.add('src/config/atlas-ui.ts');
  } else if (pathname === '/guides/') {
    guides.forEach((path) => paths.add(path));
    guidesEn.forEach((path) => paths.add(path));
  } else if (pathname === '/en/analysis/' || /^\/en\/analysis\/page\/\d+\/$/.test(pathname)) {
    postsEn.forEach((path) => paths.add(path));
    if (/\/page\//.test(pathname)) paths.add('src/pages/en/analysis/page/[page].astro');
  } else if (pathname === '/en/guides/') {
    guidesEn.forEach((path) => paths.add(path));
  } else if (pathname === '/en/asia/') {
    paths.add('src/config/english-reading-paths.ts');
    paths.add('src/lib/content-order.mjs');
    asiaHubContentSources(
      contentEntries(postsEn, 'src/content/posts-en'),
      contentEntries(guidesEn, 'src/content/guides-en')
    ).forEach((path) => paths.add(path));
  } else if (pathname === '/sujets/' || pathname.startsWith('/sujet/')) {
    paths.add('src/config/topics.ts');
    posts.forEach((path) => paths.add(path));
    if (pathname.startsWith('/sujet/')) paths.add('src/pages/sujet/[slug].astro');
  } else if (pathname === '/glossaire/' || pathname.startsWith('/glossaire/')) {
    paths.add('src/config/glossary.ts');
    paths.add('src/config/glossary-atlas-en.ts');
    if (pathname !== '/glossaire/') paths.add('src/pages/glossaire/[slug].astro');
  } else if (pathname === '/en/glossary/' || pathname.startsWith('/en/glossary/')) {
    paths.add('src/config/glossary.ts');
    paths.add('src/config/glossary-atlas-en.ts');
    paths.add('src/config/glossary-terms-en.ts');
    if (['/en/glossary/slar/', '/en/glossary/megawatt-humide/', '/en/glossary/valeur-d-usage-de-l-eau/'].includes(pathname)) {
      paths.add('src/lib/glossary-reading-en.ts');
    }
    if (pathname !== '/en/glossary/') paths.add('src/pages/en/glossary/[slug].astro');
  } else if (pathname.startsWith('/en/subjects/')) {
    paths.add('src/config/subjects-en.ts');
    paths.add('src/config/topics.ts');
    paths.add('src/lib/subject-pages-en.ts');
    postsEn.forEach((path) => paths.add(path));
    if (pathname !== '/en/subjects/') paths.add('src/pages/en/subjects/[slug].astro');
  } else if (pathname.startsWith('/en/methodology/') || pathname.startsWith('/en/sources/')) {
    const section = pathname.split('/')[2];
    paths.add('src/components/EnglishReferencePage.astro');
    paths.add(section === 'sources' ? 'src/config/primary-sources-en.ts' : 'src/config/methodology-en.ts');
    if (pathname !== `/en/${section}/`) paths.add(`src/pages/en/${section}/[slug].astro`);
  } else if (pathname === '/methodologie/' || pathname.startsWith('/methodologie/')) {
    paths.add('src/config/methodology.ts');
    if (pathname !== '/methodologie/') paths.add('src/pages/methodologie/[slug].astro');
  } else if (pathname === '/sources/' || pathname.startsWith('/sources/')) {
    paths.add('src/config/primary-sources.ts');
    if (pathname !== '/sources/') paths.add('src/pages/sources/[slug].astro');
  } else if (pathname.startsWith('/series/') || pathname.startsWith('/en/series/')) {
    const english = pathname.startsWith('/en/');
    const section = english ? '/en/series/' : '/series/';
    if (english) paths.add('src/lib/signal-series-en.ts');
    paths.add(pathname === section ? 'src/components/SignalSeriesIndex.astro' : 'src/components/SignalSeriesPage.astro');
    paths.add('src/config/risk-signals.ts');
    paths.add('src/lib/signal-history.ts');
    signalData.forEach((path) => paths.add(path));
    if (pathname !== section) paths.add(`src/pages${section}[slug].astro`);
  } else if (['/black-box/', '/risk-diff/', '/backtests/', '/en/backtests/', '/en/black-box/', '/en/risk-diff/'].includes(pathname)) {
    signalData.forEach((path) => paths.add(path));
    posts.forEach((path) => paths.add(path));
    guides.forEach((path) => paths.add(path));
  } else if (['/donnees/', '/preuves/', '/status/', '/en/data/', '/en/evidence/', '/en/status/'].includes(pathname)) {
    [
      ...signalData,
      'public/confluence.json',
    ].forEach((path) => paths.add(path));
  } else {
    const matchers = [
      [/^\/posts\/(.+)\/$/, 'src/content/posts'],
      [/^\/guides\/(.+)\/$/, 'src/content/guides'],
      [/^\/en\/analysis\/(.+)\/$/, 'src/content/posts-en'],
      [/^\/en\/guides\/(.+)\/$/, 'src/content/guides-en'],
    ];
    for (const [pattern, directory] of matchers) {
      const match = pathname.match(pattern);
      if (!match) continue;
      const source = findContentSource(directory, match[1]);
      if (!source) throw new Error(`source de contenu introuvable pour ${pathname}`);
      return contentEditorialLastmod(source, pathname);
    }
  }

  return latestCommittedDate(paths, pathname);
}
