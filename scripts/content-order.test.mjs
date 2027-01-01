import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import ts from "typescript";
import { archivePages } from "../src/lib/analysis-archives.ts";
import { selectHomeFeaturedPost, sortPostsByLatestDate, sortPostsByPublicationDate } from "../src/lib/content-order.mjs";

function post(id, pubDate, updatedDate) {
  return {
    id,
    data: {
      title: id, tags: [],
      pubDate: new Date(pubDate),
      updatedDate: updatedDate ? new Date(updatedDate) : undefined,
    },
  };
}

test("une révision ne change ni l’ordre de publication ni le tableau source", () => {
  const posts = [
    post("older-revised", "2026-08-28T21:00:00+02:00", "2026-09-02T10:05:00+02:00"),
    post("newer", "2026-09-01T16:00:00+02:00"),
    post("latest", "2026-09-02T08:30:00+02:00"),
  ];
  assert.deepEqual(sortPostsByPublicationDate(posts).map(({ id }) => id), ["latest", "newer", "older-revised"]);
  assert.deepEqual(posts.map(({ id }) => id), ["older-revised", "newer", "latest"]);
});

test("le classement de publication compare les instants et départage les égalités", () => {
  const posts = [
    post("z-post", "2026-09-02T10:30:00+02:00"),
    post("a-post", "2026-09-02T08:30:00Z", "2026-09-03T08:30:00Z"),
    post("earlier", "2026-09-02T10:29:59+02:00"),
  ];
  assert.deepEqual(sortPostsByPublicationDate(posts).map(({ id }) => id), ["a-post", "z-post", "earlier"]);
  assert.deepEqual(sortPostsByPublicationDate([]), []);
});

test("une mise à la une explicite distingue une révision substantielle de la maintenance", () => {
  const revised = post("revised", "2026-10-17T00:31:11+02:00", "2026-10-22T09:09:09+02:00");
  const latest = post("latest", "2026-10-21T19:36:36+02:00");
  const posts = [revised, latest];
  assert.equal(selectHomeFeaturedPost(posts), latest, "updatedDate seule ne doit jamais promouvoir un article");
  revised.data.homeFeaturedDate = new Date("2026-10-22T09:09:09+02:00");
  assert.equal(selectHomeFeaturedPost(posts), revised);
  assert.deepEqual(sortPostsByPublicationDate(posts), [latest, revised]);
  assert.deepEqual(posts, [revised, latest], "la sélection ne modifie pas le tableau source");

  const newer = post("newer", "2026-10-22T10:00:00+02:00");
  assert.equal(selectHomeFeaturedPost([...posts, newer]), newer, "une publication ultérieure reprend la une");
  assert.equal(selectHomeFeaturedPost([]), null);
});

test("la une ne peut antidater une publication et départage les égalités par publication puis identifiant", () => {
  const first = post("z-first", "2026-10-21T18:00:00+02:00");
  first.data.homeFeaturedDate = new Date("2026-10-20T12:00:00+02:00");
  const earlier = post("earlier", "2026-10-21T17:00:00+02:00");
  assert.equal(selectHomeFeaturedPost([earlier, first]), first);

  earlier.data.homeFeaturedDate = new Date("2026-10-21T18:00:00+02:00");
  assert.equal(selectHomeFeaturedPost([earlier, first]), first);
  const equal = post("a-equal", "2026-10-21T18:00:00+02:00");
  assert.equal(selectHomeFeaturedPost([first, equal]), equal);
});

const source = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

function frontmatterDate(path, field) {
  const match = source(path).match(new RegExp(`^${field}: ['\"]([^'\"]+)['\"]$`, "m"));
  assert.ok(match, `${path}: ${field} absent`);
  return match[1];
}

test("la une FR conserve la pagination chronologique, les dix cartes et les articles sans doublon", async () => {
  const text = source("src/pages/[...page].astro");
  const getStaticPaths = text.match(/export async function getStaticPaths\([\s\S]+?\n\}/)?.[0];
  assert.ok(getStaticPaths, "getStaticPaths absent");
  const compiled = ts.transpileModule(getStaticPaths.replace(/^export /, ""), {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  }).outputText;
  const run = new Function("getCollection", "sortPostsByPublicationDate", "selectHomeFeaturedPost", "archivePages", `${compiled}; return getStaticPaths;`);
  const feedExpression = text.match(/^const feed = ([^\n]+);$/m)?.[1];
  assert.ok(feedExpression, "filtre du flux absent");
  const feedFor = new Function("isFirst", "items", "hero", `return ${feedExpression};`);
  const posts = Array.from({ length: 23 }, (_, index) => post(`article-${index + 1}`, new Date(Date.UTC(2026, 9, 22 - index)).toISOString()));
  const originalOrder = posts.map(({ id }) => id);
  const paginate = (entries, { pageSize }) => Array.from({ length: Math.ceil(entries.length / pageSize) }, (_, index) => ({
    params: { page: index === 0 ? undefined : String(index + 1) },
    props: { page: { data: entries.slice(index * pageSize, (index + 1) * pageSize), start: index * pageSize, currentPage: index + 1 } },
  }));
  const pathsFor = run(async () => posts, sortPostsByPublicationDate, selectHomeFeaturedPost, archivePages);
  const baseline = await pathsFor({ paginate });
  const baselineFirst = baseline[0].props;
  assert.equal(baselineFirst.homeFeaturedPost.id, "article-1");
  assert.equal(feedFor(true, baselineFirst.page.data.map((entry) => ({ post: entry })), { post: baselineFirst.homeFeaturedPost }).length, 9);

  posts[22].data.homeFeaturedDate = new Date("2026-10-23T09:00:00+02:00");
  const promoted = await pathsFor({ paginate });
  const first = promoted[0].props;
  assert.equal(first.homeFeaturedPost.id, "article-23");
  assert.deepEqual(promoted.map((path) => path.props.page.data.map(({ id }) => id)), baseline.map((path) => path.props.page.data.map(({ id }) => id)));
  assert.ok(promoted.slice(1).every((path) => path.props.homeFeaturedPost === null));
  const firstFeed = feedFor(true, first.page.data.map((entry) => ({ post: entry })), { post: first.homeFeaturedPost });
  assert.equal(firstFeed.length, 10, "une une hors de la première page conserve ses dix cartes");
  assert.deepEqual(firstFeed.map(({ post }) => post.id), originalOrder.slice(0, 10));
  assert.equal(new Set([first.homeFeaturedPost.id, ...firstFeed.map(({ post }) => post.id)]).size, 11);
  assert.deepEqual(posts.map(({ id }) => id), originalOrder);
});

test("l’enquête MSCI conserve sa première publication et promeut explicitement sa révision FR et EN", () => {
  const fr = "src/content/posts/msci-indonesie-flottant-risque-indices.mdx";
  const en = "src/content/posts-en/msci-indonesia-free-float-index-risk.mdx";
  for (const path of [fr, en]) {
    assert.equal(frontmatterDate(path, "pubDate"), "2026-10-17T00:31:11+02:00");
    assert.equal(frontmatterDate(path, "updatedDate"), "2026-10-22T09:09:09+02:00");
    assert.equal(frontmatterDate(path, "homeFeaturedDate"), frontmatterDate(path, "updatedDate"));
  }
  assert.equal(frontmatterDate(en, "sourceUpdatedDate"), frontmatterDate(fr, "updatedDate"));
});

test("la home EN présente la dernière publication ou promotion et conserve les lectures éditoriales sans doublon", () => {
  const text = source("src/pages/en/index.astro");
  const selection = text.match(/const featuredInvestigation = [\s\S]+?(?=\nconst publicationDate)/)?.[0];
  assert.ok(selection, "sélection de la home EN absente");
  const compiled = ts.transpileModule(selection, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
  }).outputText;
  const selectEnglishHome = new Function("englishPosts", "selectHomeFeaturedPost", "selectedEnglishInvestigations", `${compiled}; return { featuredInvestigation, selectedInvestigations };`);
  const curated = ["curated-1", "curated-2", "curated-3"].map((id) => ({ id, topic: "Markets", note: "Editorial reading" }));
  const revised = post("revised", "2026-10-17T00:31:11+02:00", "2026-10-22T09:09:09+02:00");
  const latest = post("latest", "2026-10-21T19:36:36+02:00");
  const posts = [revised, latest, ...curated.map(({ id }) => post(id, "2026-09-01"))];
  const select = (entries, selections = curated) => selectEnglishHome(entries, selectHomeFeaturedPost, selections);
  const initial = select(posts);
  assert.equal(initial.featuredInvestigation, latest, "une publication figure en home sans date de promotion artificielle");
  assert.deepEqual(initial.selectedInvestigations.map(({ id }) => id), curated.map(({ id }) => id));
  revised.data.homeFeaturedDate = new Date("2026-10-22T09:09:09+02:00");
  const promoted = select(posts);
  assert.equal(promoted.featuredInvestigation, revised);
  assert.equal(promoted.selectedInvestigations.length, 3);
  const duplicate = select(posts, [{ ...curated[0], id: "revised" }, ...curated.slice(1)]);
  assert.deepEqual(duplicate.selectedInvestigations.map(({ id }) => id), ["curated-2", "curated-3"]);
  const newer = post("new-publication", "2026-10-22T10:00:00+02:00");
  assert.equal(select([...posts, newer]).featuredInvestigation, newer, "une nouvelle publication remplace la révision promue");
  const noPosts = select([], []);
  assert.equal(noPosts.featuredInvestigation, null);
  assert.deepEqual(noPosts.selectedInvestigations, []);
  assert.throws(() => select([], curated), /Missing selected English investigation/, "une sélection cassée reste bloquante");
  const featuredCard = text.match(/<PostHero\b[\s\S]*?\/>/)?.[0];
  assert.ok(featuredCard, "carte de la une anglaise absente");
  assert.match(featuredCard, /pubDate=\{featuredInvestigation\.data\.pubDate\}/);
  assert.match(featuredCard, /updatedDate=\{featuredInvestigation\.data\.updatedDate\}/);
  assert.match(featuredCard, /lang="en"/);
  assert.match(source("src/components/PostHero.astro"), /<PublicationDates pubDate=\{pubDate\} updatedDate=\{updatedDate\} lang=\{lang\}/);
});

test("l’analyse moteurs conserve son instant de publication exact en FR et EN", () => {
  const frPath = "src/content/posts/moteurs-avion-penurie-maintenance-location.md";
  const enPath = "src/content/posts-en/aircraft-engine-shortage-maintenance-leasing.md";
  const previousFrPath = "src/content/posts/dechets-aluminium-europe-exportations-recyclage.md";

  const frPublication = frontmatterDate(frPath, "pubDate");
  const frUpdate = frontmatterDate(frPath, "updatedDate");
  const enPublication = frontmatterDate(enPath, "pubDate");
  const enUpdate = frontmatterDate(enPath, "updatedDate");
  const sourceUpdate = frontmatterDate(enPath, "sourceUpdatedDate");

  assert.match(frPublication, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/);
  assert.equal(enPublication, frPublication);
  assert.equal(frUpdate, frPublication);
  assert.equal(enUpdate, frUpdate);
  assert.equal(sourceUpdate, frUpdate);
  assert.ok(
    Date.parse(frPublication) > Date.parse(frontmatterDate(previousFrPath, "pubDate")),
    "l’analyse moteurs doit rester postérieure à l’analyse aluminium publiée le même jour",
  );
});

test("les index FR et EN classent par publication et transmettent les deux dates", () => {
  for (const path of ["src/pages/[...page].astro", "src/pages/en/analysis/index.astro", "src/pages/en/analysis/page/[page].astro"]) {
    const text = source(path);
    assert.match(text, /sortPostsByPublicationDate\(await getCollection\(/, path);
    assert.doesNotMatch(text, /sortPostsByLatestDate|updatedDate\s*\?\?\s*[^\n]*pubDate/, path);
  }
  for (const path of ["src/pages/en/analysis/index.astro", "src/pages/en/analysis/page/[page].astro"]) {
    const text = source(path);
    assert.match(text, /const entries = buildDiscoveryCatalog\(all\.slice\(start, start \+ PAGE_SIZE\), 'en', originals\)/, path);
    assert.match(text, /entries\.map\(\(entry, index\) => <DiscoveryCard entry=\{entry\}[^>]*lang="en"/, path);
  }
  const catalog = source("src/lib/reading-discovery.ts");
  assert.match(catalog, /published: p\.data\.pubDate\.toISOString\(\)/);
  assert.match(catalog, /p\.data\.updatedDate \? \{ updated: p\.data\.updatedDate\.toISOString\(\) \} : \{\}/);
  const card = source("src/components/DiscoveryCard.astro");
  assert.match(card, /<PostCard [^>]*pubDate=\{new Date\(entry\.published\)\}/);
  assert.match(card, /updatedDate=\{entry\.updated \? new Date\(entry\.updated\) : undefined\}/);
});

test("les cartes distinguent la publication des révisions strictement postérieures", () => {
  const dates = source("src/components/PublicationDates.astro");
  assert.match(dates, /datetime=\{pubDate\.toISOString\(\)\} data-article-published/);
  assert.match(dates, /updatedDate\.getTime\(\) > pubDate\.getTime\(\)/);
  assert.match(dates, /Mis à jour le/);
  assert.match(dates, /Updated/);
  assert.match(dates, /data-article-updated/);
  assert.match(dates, /timeZone: 'Europe\/Paris'/);
  for (const name of ["PostCard", "PostHero", "AnalysisList"]) {
    assert.match(source(`src/components/${name}.astro`), /<PublicationDates pubDate=\{/);
  }
});

test("une mise à jour identique est départagée par la publication la plus récente", () => {
  const sharedUpdate = "2026-08-09T21:46:15.000Z";
  const posts = [
    post("part-3", "2026-08-08T03:30:00.000Z", sharedUpdate),
    post("part-4", "2026-08-08T08:02:48.000Z", sharedUpdate),
    post("part-1", "2026-08-07T11:30:00.000Z", sharedUpdate),
    post("part-2", "2026-08-07T15:00:00.000Z", sharedUpdate),
  ];

  assert.deepEqual(
    sortPostsByLatestDate(posts).map(({ id }) => id),
    ["part-4", "part-3", "part-2", "part-1"],
  );
});

test("la date de mise à jour reste le premier critère", () => {
  const posts = [
    post("published-later", "2026-08-10T08:00:00.000Z"),
    post("updated-later", "2026-08-09T08:00:00.000Z", "2026-08-11T08:00:00.000Z"),
  ];

  assert.deepEqual(
    sortPostsByLatestDate(posts).map(({ id }) => id),
    ["updated-later", "published-later"],
  );
});

test("un identifiant stable départage les dates strictement identiques", () => {
  const date = "2026-08-10T08:00:00.000Z";
  const posts = [post("z-post", date), post("a-post", date)];

  assert.deepEqual(
    sortPostsByLatestDate(posts).map(({ id }) => id),
    ["a-post", "z-post"],
  );
});

// A publication instant must display the same Paris calendar day on developer and CI hosts.
test("les dates visibles des analyses FR et EN gardent le jour de Paris indépendamment du fuseau du build", () => {
  const english = source("src/pages/en/analysis/[...slug].astro");
  const matches = [...english.matchAll(/^const fmt = \(d: Date\) => ([^\n]+);$/gm)];
  assert.equal(matches.length, 1);
  const french = source("src/lib/freshness.ts").match(/export function formatDateFr\(date: Date\): string \{\s*return ([^\n]+);\s*\}/);
  assert.ok(french);
  const template = source("src/pages/posts/[...slug].astro");
  assert.match(template, /import \{ formatDateFr \} from '\.\.\/\.\.\/lib\/freshness\.ts'/);
  assert.match(template, /const dateLabel = formatDateFr\(post\.data\.pubDate\);/);
  assert.equal((template.match(/formatDateFr\(post\.data\.(?:pubDate|updatedDate)\)/g) ?? []).length, 4);
  assert.doesNotMatch(template, /toLocaleDateString/);
  assert.match(source("src/components/CitationBox.astro"), /formatDateFr\(value\)/);
  const dates = ['2026-10-17T00:31:11+02:00', '2026-01-01T00:30:00+01:00', '2026-03-29T01:30:00Z', '2026-10-25T01:30:00Z', '2026-06-30T22:15:00Z', '2026-12-31T23:15:00Z'];
  const expected = {
    en: ['October 17, 2026', 'January 01, 2026', 'March 29, 2026', 'October 25, 2026', 'July 01, 2026', 'January 01, 2027'],
    fr: ['17 octobre 2026', '01 janvier 2026', '29 mars 2026', '25 octobre 2026', '01 juillet 2026', '01 janvier 2027'],
  };
  const run = (expression, timezone, parameter) => JSON.parse(execFileSync(process.execPath, [
    '--input-type=module', '-e',
    `const fmt = ${parameter} => ${expression}; process.stdout.write(JSON.stringify(${JSON.stringify(dates)}.map(value => fmt(new Date(value)))));`,
  ], { encoding: 'utf8', env: { ...process.env, TZ: timezone }, timeout: 5000, maxBuffer: 4096 }));
  for (const [lang, expression, parameter] of [['en', matches[0][1], 'd'], ['fr', french[1], 'date']]) {
    for (const timezone of ['UTC', 'America/New_York', 'Asia/Tokyo']) {
      assert.deepEqual(run(expression, timezone, parameter), expected[lang], `${lang}: ${timezone}`);
    }
    const legacy = expression.replace(", timeZone: 'Europe/Paris'", '');
    assert.notEqual(legacy, expression);
    assert.equal(run(legacy, 'UTC', parameter)[0], lang === 'en' ? 'October 16, 2026' : '16 octobre 2026', 'The old UTC build reproduces the reported defect');
  }
});
