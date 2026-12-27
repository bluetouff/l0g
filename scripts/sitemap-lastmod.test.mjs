import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import { asiaHubContentSources, loadCommittedModificationDates, parseSitemapContentEntry, referenceEditorialLastmod, sitemapLastmod } from '../src/config/sitemap-lastmod.mjs';
import { treasuryBuybackReferenceFr, treasuryBuybackReferenceEn } from '../src/config/treasury-buyback-reference.ts';

test("l’historique limité au SHA du build conserve les dates réelles sans télécharger les anciens blobs", async (t) => {
  const directory = await mkdtemp(join(tmpdir(), 'l0g-lastmod-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const origin = join(directory, 'origin');
  const checkout = join(directory, 'checkout');
  const git = (cwd, args, env = process.env) => execFileSync('git', args, { cwd, env, encoding: 'utf8' }).trim();
  const commit = (subject, date) => {
    git(origin, ['add', '.']);
    git(origin, ['-c', 'core.hooksPath=/dev/null', 'commit', '-qm', subject], {
      ...process.env,
      GIT_AUTHOR_DATE: date,
      GIT_COMMITTER_DATE: date,
    });
    return git(origin, ['rev-parse', 'HEAD']);
  };

  git(directory, ['init', '-q', '--template=', '-b', 'main', origin]);
  git(origin, ['config', 'user.name', 'Lastmod fixture']);
  git(origin, ['config', 'user.email', 'lastmod@example.invalid']);
  git(origin, ['config', 'commit.gpgSign', 'false']);
  git(origin, ['config', 'uploadpack.allowFilter', 'true']);
  git(origin, ['config', 'uploadpack.allowAnySHA1InWant', 'true']);
  await mkdir(join(origin, 'src/pages'), { recursive: true });
  await mkdir(join(origin, 'public'));
  await writeFile(join(origin, 'src/pages/contact.astro'), 'Contact');
  await writeFile(join(origin, 'src/pages/updated.astro'), 'Original');
  await writeFile(join(origin, 'public/old.bin'), Buffer.from([1, 0, 2]));
  commit('First import', '2026-12-01T11:00:00+01:00');
  const deletedBlob = git(origin, ['rev-parse', 'HEAD:public/old.bin']);
  git(origin, ['switch', '-qc', 'built']);
  await writeFile(join(origin, 'public/transport.bin'), Buffer.from([3, 0, 4]));
  const unrelatedCommit = commit('Independent binary transport', '2026-12-02T10:00:00Z');

  git(origin, ['switch', '-q', 'main']);
  await mkdir(join(origin, 'src/content/posts'), { recursive: true });
  await writeFile(join(origin, 'src/content/posts/new.md'), 'New article');
  await writeFile(join(origin, 'src/pages/updated.astro'), 'Revised');
  await rm(join(origin, 'public/old.bin'));
  const head = commit('Publish', '2026-12-10T12:13:46+01:00');

  git(directory, ['clone', '-q', '--depth=1', '--no-tags', '--branch', 'main', pathToFileURL(origin).href, checkout]);
  assert.throws(() => loadCommittedModificationDates(checkout), /historique Git complet/u);

  git(checkout, ['fetch', '--no-tags', '--filter=blob:none', '--unshallow', 'origin', head]);
  assert.equal(git(checkout, ['rev-parse', '--is-shallow-repository']), 'false');
  const dates = loadCommittedModificationDates(checkout);
  assert.equal(dates.get('src/pages/contact.astro'), '2026-12-01T10:00:00.000Z');
  assert.equal(dates.get('src/pages/updated.astro'), '2026-12-10T11:13:46.000Z');
  assert.equal(dates.get('src/content/posts/new.md'), '2026-12-10T11:13:46.000Z');
  assert.equal(dates.has('public/transport.bin'), false);

  for (const object of [deletedBlob, unrelatedCommit]) {
    const result = spawnSync('git', ['cat-file', '-e', object], {
      cwd: checkout,
      env: { ...process.env, GIT_NO_LAZY_FETCH: '1' },
    });
    assert.ifError(result.error);
    assert.ok(result.status > 0, 'un objet hors du périmètre a été téléchargé ou le contrôle a été interrompu');
  }
});

for (const base of ['/publications/', '/en/publications/']) {
  test(`${base} gives paginated catalogue routes a source-backed lastmod`, () => {
    const first = new Date(sitemapLastmod(`https://l0g.fr${base}`)).getTime();
    for (const number of [2, 3]) {
      const value = sitemapLastmod(`https://l0g.fr${base}page/${number}/`);
      assert.match(value, /^\d{4}-\d{2}-\d{2}T/u);
      assert.ok(new Date(value).getTime() >= first);
    }
  });
}

test('les deux simulateurs aluminium statiques utilisent la date de leur HTML', () => {
  for (const route of ['/outils/aluminium-scrap/', '/en/tools/aluminium-scrap/']) {
    const source = `public${route}index.html`;
    const committed = execFileSync('git', ['log', '-1', '--format=%cI', '--', source], {
      cwd: new URL('../', import.meta.url),
      encoding: 'utf8',
    }).trim();
    assert.equal(sitemapLastmod(`https://l0g.fr${route}`), new Date(committed).toISOString());
  }
});

const cases = [
  {
    url: 'https://l0g.fr/posts/13flow/',
    source: new URL('../src/content/posts/13flow.md', import.meta.url),
  },
  {
    url: 'https://l0g.fr/guides/lire-le-cpi-inflation-us/',
    source: new URL('../src/content/guides/lire-le-cpi-inflation-us.md', import.meta.url),
  },
  {
    url: 'https://l0g.fr/en/analysis/13flow-institutional-and-insider-signals/',
    source: new URL('../src/content/posts-en/13flow-institutional-and-insider-signals.md', import.meta.url),
  },
  {
    url: 'https://l0g.fr/en/guides/read-cpi-inflation-us/',
    source: new URL('../src/content/guides-en/read-cpi-inflation-us.md', import.meta.url),
  },
];

function field(frontmatter, name) {
  return frontmatter.match(new RegExp(`^${name}:\\s*(.+?)\\s*$`, 'm'))?.[1]
    ?.trim()
    .replace(/^['"]|['"]$/g, '');
}

for (const entry of cases) {
  test(`${entry.url} utilise sa date éditoriale`, async () => {
    const source = await readFile(entry.source, 'utf8');
    const frontmatter = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
    const expected = field(frontmatter, 'updatedDate') ?? field(frontmatter, 'pubDate');
    assert.ok(expected, `date éditoriale absente dans ${entry.source.pathname}`);
    assert.equal(Date.parse(sitemapLastmod(entry.url)), Date.parse(expected));
  });
}

for (const [pathname, reference] of [
  ['/glossaire/treasury-buyback/', treasuryBuybackReferenceFr],
  ['/en/glossary/treasury-buyback/', treasuryBuybackReferenceEn],
]) {
  test(`${pathname} conserve la date éditoriale de sa référence`, () => {
    assert.equal(sitemapLastmod(`https://l0g.fr${pathname}`), `${reference.updatedIso}T00:00:00.000Z`);
  });
}

test('les dates de référence exigent un jour civil ISO réel', () => {
  assert.equal(referenceEditorialLastmod('2024-02-29', '/reference/'), '2024-02-29T00:00:00.000Z');
  for (const value of [undefined, null, '', '2026-02-29', '2026-02-30', '2026-13-01', '2026-10-23T12:00:00Z', '23/10/2026']) {
    assert.throws(() => referenceEditorialLastmod(value, '/reference/'), /date éditoriale de référence invalide/);
  }
});

test('le hub Asie tient compte du parcours effectivement ajouté à sa page', () => {
  const committed = execFileSync(
    'git',
    ['log', '-1', '--format=%cI', '--', 'src/config/english-reading-paths.ts'],
    { cwd: new URL('..', import.meta.url), encoding: 'utf8' }
  ).trim();
  assert.ok(
    Date.parse(sitemapLastmod('https://l0g.fr/en/asia/')) >= Date.parse(committed),
    'Le parcours MSCI/ETF affiché est plus récent que le lastmod du hub'
  );
});

test('un frontmatter valide sans tags conserve les valeurs par défaut Astro', () => {
  const post = parseSitemapContentEntry('src/content/posts-en/new-japanese-finance.md', 'src/content/posts-en', `---
title: "Japanese finance and global funding"
description: "A mechanism connecting Tokyo to overseas funding."
pubDate: 2026-10-23T18:00:00+02:00
sourceArticle: japanese-finance
sourceUpdatedDate: 2026-10-23
---
An analysis.
`);
  assert.deepEqual(post.data.tags, []);
  assert.equal(post.data.draft, false);
  assert.equal(post.data.pubDate.toISOString(), '2026-10-23T16:00:00.000Z');
  assert.deepEqual(asiaHubContentSources([post], [], Date.parse('2026-10-24')), [post.source]);
});

test('le lastmod Asie suit les cinq cartes récentes et les métadonnées des parcours rendus', () => {
  const analysis = (id, pubDate, data = {}) => ({
    id,
    source: `src/content/posts-en/${id}.md`,
    data: { pubDate: new Date(pubDate), tags: ['Asia'], ...data },
  });
  const guide = (id, data = {}) => ({
    id,
    source: `src/content/guides-en/${id}.md`,
    data,
  });
  const recent = Array.from({ length: 6 }, (_, index) => analysis(`recent-${index + 1}`, `2026-10-${23 - index}`));
  const sources = asiaHubContentSources([
    ...recent,
    analysis('unrelated', '2026-10-24', { tags: ['technology'] }),
    analysis('draft', '2026-10-24', { draft: true }),
    analysis('future', '2026-10-25'),
    analysis('the-yen-carry-trade', '2026-01-01'),
    // Curated cards use the page's draft-only filter, unlike its latest feed.
    analysis('chinese-real-estate-risk', '2026-10-25'),
    analysis('semiconductors-a-stack-of-constraints', '2026-10-24', { draft: true }),
    // This link's label lives in the dollar-stage configuration, not its article.
    analysis('asia-invisible-dollar-hedging-machine', '2026-01-01'),
  ], [
    guide('read-credit-ratings'),
    guide('read-life-insurer-health'),
    guide('read-the-carry-trade', { draft: true }),
    guide('unrelated-guide'),
  ], Date.parse('2026-10-24T12:00:00Z'));

  assert.deepEqual(new Set(sources), new Set([
    ...recent.slice(0, 5).map((post) => post.source),
    'src/content/posts-en/the-yen-carry-trade.md',
    'src/content/posts-en/chinese-real-estate-risk.md',
    'src/content/guides-en/read-credit-ratings.md',
    'src/content/guides-en/read-life-insurer-health.md',
  ]));
});
