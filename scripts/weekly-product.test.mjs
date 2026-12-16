import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  WEEKLY_SCHEDULE,
  latestWeeklyEdition,
  manualWeeklyEditions,
  weeklyEditions,
  weeklySitemapLastmods,
} from '../src/config/weekly-editions.ts';
import { weeklyReadings, weeklyCoverTitle, weeklyCoverImage, weeklyIllustrations, isWeeklyIllustration, weeklyDate } from '../src/lib/weekly-presentation.ts';
import { createAutomatedWeeklyEdition } from '../src/lib/weekly-generation.ts';
import {
  WEEKLY_AUTOMATION,
  latestDueWeeklyDate,
  weeklyDatesBetween,
  weeklyPublishedAt,
} from '../src/lib/weekly-schedule.ts';
import {
  buildWeeklyChartSvg,
  buildWeeklyCitationText,
  buildWeeklyCsv,
  buildWeeklyLinkedInText,
  buildWeeklyThreadText,
  weeklyChartDimensions,
} from '../src/lib/weekly-package.ts';

const root = new URL('../', import.meta.url);

function source(path) {
  return readFile(new URL(path, root), 'utf8');
}

test('le contrat hebdomadaire possède une édition à chaque échéance due', async () => {
  assert.deepEqual(WEEKLY_SCHEDULE, {
    weekday: 'dimanche',
    weekdayIso: 7,
    time: '08:30',
    timeZone: 'Europe/Paris',
    label: 'Nouvelle édition chaque dimanche à 08 h 30, heure de Paris',
  });
  const automated = weeklyEditions.filter((edition) => edition.automation);
  const asOf = process.env.L0G_BUILD_TIMESTAMP || new Date().toISOString();
  const dueDate = latestDueWeeklyDate(asOf);
  if (dueDate >= WEEKLY_AUTOMATION.firstEditionDate) {
    assert.ok(automated.length > 0, `aucune édition automatique alors que ${dueDate} est due`);
    assert.ok(automated.at(-1).slug >= dueDate, `dernière édition ${automated.at(-1).slug}, échéance ${dueDate}`);
  }

  const edition = latestWeeklyEdition();
  assert.equal(
    weeklySitemapLastmods().get(`https://l0g.fr/hebdo/${edition.slug}/`),
    new Date(edition.editorial?.reviewedAt ?? edition.publishedAt).toISOString(),
  );

  const [weeklyPage, workflow, privacy] = await Promise.all([
    source('src/pages/hebdo.astro'),
    source('.github/workflows/build.yml'),
    source('src/pages/rgpd.astro'),
  ]);
  assert.doesNotMatch(workflow, /PUBLIC_[A-Z_]*NEWSLETTER/);
  assert.doesNotMatch(weeklyPage, /type="email"/);
  assert.match(privacy, /aucune base de données de comptes ni liste de diffusion/);
  assert.match(weeklyPage, /L’Hebdo explique\. Watch surveille\./);
  assert.match(weeklyPage, /https:\/\/watch\.l0g\.fr\//);
});

test('le calcul de cadence couvre Paris et le changement d’heure', () => {
  assert.equal(latestDueWeeklyDate('2026-08-16T06:29:59.000Z'), '2026-08-09');
  assert.equal(latestDueWeeklyDate('2026-08-16T06:30:00.000Z'), '2026-08-16');
  assert.equal(latestDueWeeklyDate('2026-10-25T07:29:59.000Z'), '2026-10-18');
  assert.equal(latestDueWeeklyDate('2026-10-25T07:30:00.000Z'), '2026-10-25');
  assert.equal(weeklyPublishedAt('2026-08-16'), '2026-08-16T08:30:00+02:00');
  assert.equal(weeklyPublishedAt('2026-10-25'), '2026-10-25T08:30:00+01:00');
  assert.deepEqual(
    weeklyDatesBetween('2026-08-09', '2026-08-23'),
    ['2026-08-09', '2026-08-16', '2026-08-23'],
  );
});

test('chaque édition possède tous ses formats et une provenance cohérente', () => {
  assert.ok(weeklyEditions.length > 1);
  assert.equal(new Set(weeklyEditions.map((edition) => edition.issue)).size, weeklyEditions.length);
  assert.equal(new Set(weeklyEditions.map((edition) => edition.slug)).size, weeklyEditions.length);

  for (const [index, edition] of weeklyEditions.entries()) {
    assert.equal(edition.issue, index + 1);
    assert.ok(edition.analysis.href.startsWith('/'));
    assert.ok(edition.sources.length >= 1);
    assert.ok(edition.chart.sourceUrl.startsWith('https://'));
    assert.ok(edition.chart.points.length >= 1);
    assert.ok(edition.quote.length > 80);
    assert.ok(edition.linkedin.length > 200);
    assert.ok(edition.threadX.length >= 2);
    assert.ok(edition.threadX.every((post) => [...post].length <= 280));
    if (edition.automation) {
      assert.ok(edition.chart.points.every((point) => point.additive === true));
      assert.equal(edition.automation.strategy, 'published-metadata-v1');
    } else {
      assert.ok(edition.chart.points.every((point) => point.additive === false));
      assert.ok(edition.sources.some((item) => item.href === edition.chart.sourceUrl));
    }
  }
});

test('l’édition manquante du 9 août est figée et auditable', () => {
  const edition = weeklyEditions.find((item) => item.slug === '2026-08-09');
  assert.ok(edition);
  assert.equal(edition.issue, 2);
  assert.equal(edition.number.value, '15');
  assert.equal(edition.analysis.href, '/posts/softbank-openai-risque-liquidite/');
  assert.equal(edition.includedAnalyses.length, 15);
  assert.equal(edition.sources.length, 15);
  assert.equal(edition.chart.points.reduce((total, point) => total + point.value, 0), 15);
  assert.equal(edition.automation.windowStart, '2026-08-02T08:30:00+02:00');
  assert.equal(edition.automation.windowEnd, '2026-08-09T08:30:00+02:00');
});

test('le générateur choisit le dernier focus structuré sans inventer de contenu', () => {
  const structured = {
    id: 'analyse-structuree',
    title: 'Analyse structurée',
    description: 'Description vérifiée et déjà publiée.',
    pubDate: '2026-08-14T10:00:00+02:00',
    quickTake: {
      fact: 'Fait structuré suffisamment long pour rester attribuable sans ajout automatique.',
      importance: 'Importance structurée suffisamment longue pour être reprise sans reformulation.',
      uncertainty: 'Limite structurée suffisamment longue pour préserver l’incertitude publiée.',
    },
  };
  const later = {
    id: 'analyse-plus-recente',
    title: 'Analyse plus récente',
    description: 'Description plus récente mais dépourvue de fiche structurée complète.',
    pubDate: '2026-08-15T10:00:00+02:00',
  };
  const edition = createAutomatedWeeklyEdition({
    issue: 3,
    editionDate: '2026-08-16',
    generatedAt: '2026-08-16T06:35:00.000Z',
    posts: [later, structured],
  });
  assert.equal(edition.analysis.href, '/posts/analyse-structuree/');
  assert.equal(edition.lead, structured.quickTake.fact);
  assert.equal(edition.mechanism, structured.quickTake.importance);
  assert.equal(edition.test, structured.quickTake.uncertainty);
  assert.equal(edition.number.value, '2');
  assert.ok(edition.threadX.every((post) => [...post].length <= 280));
});

test('les prochaines éditions proposent plusieurs lectures complètes et des sujets distincts sans ajouter de faits', () => {
  const makePost = (id, day, tags, complete = true) => ({
    id, title: `Analyse ${id}`, description: 'Description déjà publiée dans le corpus.',
    pubDate: `2026-08-${day}T10:00:00+02:00`, tags,
    ...(complete ? { quickTake: {
      fact: `Fait documenté dans l’analyse ${id}, repris sans reformulation automatique.`,
      importance: `Mécanisme documenté dans l’analyse ${id}, conservé avec son périmètre.`,
      uncertainty: `Incertitude documentée dans l’analyse ${id}, sans nouvel élément déduit.`,
    } } : {}),
  });
  const posts = [makePost('recent-credit', '15', ['private-credit']), makePost('second-credit', '14', ['private-credit']), makePost('macro', '13', ['macro']), makePost('crypto', '12', ['crypto']), makePost('energie', '11', ['énergie']), makePost('sans-fiche', '15', ['macro'], false), makePost('future', '17', ['macro']), makePost('trop-ancien', '01', ['macro'])];
  const edition = createAutomatedWeeklyEdition({ issue: 3, editionDate: '2026-08-16', generatedAt: '2026-08-16T06:35:00Z', posts });
  assert.equal(edition.briefs.length, 4);
  assert.equal(edition.briefs[0].href, '/posts/recent-credit/');
  assert.ok(edition.briefs.some((item) => item.href === '/posts/macro/'));
  assert.ok(edition.briefs.some((item) => item.href === '/posts/crypto/'));
  assert.ok(edition.briefs.every((item) => !['/posts/future/', '/posts/trop-ancien/', '/posts/sans-fiche/'].includes(item.href)));
  for (const item of edition.briefs) {
    const post = posts.find((post) => item.href === `/posts/${post.id}/`);
    assert.equal(item.fact, post.quickTake.fact);
    assert.equal(item.importance, post.quickTake.importance);
    assert.equal(item.uncertainty, post.quickTake.uncertainty);
  }
  assert.throws(() => createAutomatedWeeklyEdition({ issue: 3, editionDate: '2026-08-16', generatedAt: '2026-08-16T06:35:00Z', posts: [{ ...posts[0], tags: 'macro' }] }), /Sujets invalides/);
  assert.throws(() => createAutomatedWeeklyEdition({ issue: 3, editionDate: '2026-08-16', generatedAt: '2026-08-16T06:35:00Z', posts: [{ ...posts[0], quickTake: { fact: posts[0].quickTake.fact, importance: posts[0].quickTake.importance } }] }), /Fiche structurée invalide/);
});

test('la revue éditoriale conserve la fenêtre, les sources et les dates des éditions figées', async () => {
  const frozen = JSON.parse(await source('src/config/weekly-editions.generated.json'));
  const reviewed = weeklyEditions.filter((edition) => edition.editorial);
  assert.ok(reviewed.length > 0);
  for (const edition of reviewed) {
    const original = frozen.find((item) => item.slug === edition.slug);
    assert.equal(edition.publishedAt, original.publishedAt);
    assert.deepEqual(edition.automation, original.automation);
    assert.deepEqual(edition.includedAnalyses, original.includedAnalyses);
    assert.ok(Date.parse(edition.editorial.reviewedAt) >= Date.parse(edition.publishedAt));
    assert.ok(edition.editorial.readings.length >= 3 && edition.editorial.readings.length <= 4);
    assert.equal(new Set(edition.editorial.readings.map((item) => item.href)).size, edition.editorial.readings.length);
    for (const reading of edition.editorial.readings) {
      assert.ok(edition.includedAnalyses.some((item) => item.href === reading.href));
      assert.match(reading.href, /^\/posts\/[a-z0-9-]+\/$/);
      assert.ok(reading.uncertainty.length > 40);
      assert.ok(reading.source);
      const url = new URL(reading.source.href);
      assert.equal(url.protocol, 'https:');
      assert.equal(url.username + url.password, '');
      const slug = reading.href.split('/')[2];
      const body = await source(`src/content/posts/${slug}.mdx`).catch(() => source(`src/content/posts/${slug}.md`));
      assert.ok(body.includes(reading.source.href), `${slug}: source primaire absente du dossier`);
    }
    const thread = buildWeeklyThreadText(edition).trim().split('\n\n');
    assert.ok(thread.every((post) => [...post].length <= 280));
    assert.match(buildWeeklyLinkedInText(edition), new RegExp(edition.editorial.title));
    assert.match(buildWeeklyCitationText(edition), /revue du/);
  }
});

test('le SVG, le CSV et les textes sont générés depuis la même édition', () => {
  const edition = latestWeeklyEdition();
  const dimensions = weeklyChartDimensions(edition);
  const svg = buildWeeklyChartSvg(edition);
  const csv = buildWeeklyCsv(edition);
  const citation = buildWeeklyCitationText(edition);
  const linkedin = buildWeeklyLinkedInText(edition);
  const thread = buildWeeklyThreadText(edition);

  assert.match(svg, new RegExp(`<svg[^>]+viewBox="0 0 ${dimensions.width} ${dimensions.height}"`));
  assert.match(svg, /LA SEMAINE EN CHIFFRES/);
  assert.doesNotMatch(svg, /COMPTER, PAS CLASSER/);
  assert.match(svg, /Source :/);
  assert.match(svg, /CC BY 4\.0/);
  assert.doesNotMatch(svg, /<(?:script|image|foreignObject)\b/i);
  assert.equal(csv.trim().split('\n').length, edition.chart.points.length + 1);
  assert.match(csv, /published_analyses/);
  assert.match(csv, /true/);
  assert.match(citation, new RegExp(edition.slug));
  assert.match(linkedin, /l0g\.fr/);
  assert.match(thread, /https:\/\/l0g\.fr\/hebdo\//);

  const manual = manualWeeklyEditions[0];
  assert.match(buildWeeklyChartSvg(manual), /viewBox="0 0 1200 700"/);
  assert.match(buildWeeklyChartSvg(manual), /NE PAS ADDITIONNER/);
  assert.match(buildWeeklyCsv(manual), /value_usd_billions/);
});

test('le graphique hebdomadaire conserve une largeur nulle pour une valeur nulle', () => {
  const edition = latestWeeklyEdition();
  const fixture = {
    ...edition,
    chart: {
      ...edition.chart,
      points: [0, 1, 6].map((value) => ({
        ...edition.chart.points[0], value, valueLabel: String(value),
      })),
    },
  };
  const widths = (svg) => [...svg.matchAll(/<rect x="370"[^>]*width="(\d+)"[^>]*opacity="0\.86"/g)].map((match) => Number(match[1]));
  assert.deepEqual(widths(buildWeeklyChartSvg(fixture)), [0, 120, 720]);
  fixture.chart.points = fixture.chart.points.map((point) => ({ ...point, value: 0, valueLabel: '0' }));
  assert.deepEqual(widths(buildWeeklyChartSvg(fixture)), [0, 0, 0]);
});

test('les CTA, les archives et les formats journalistes couvrent toutes les surfaces', async () => {
  const [home, article, now, press, archive, issue, feed] = await Promise.all([
    source('src/pages/[...page].astro'),
    source('src/pages/posts/[...slug].astro'),
    source('src/pages/maintenant.astro'),
    source('src/pages/ressources-journalistes.astro'),
    source('src/pages/hebdo.astro'),
    source('src/pages/hebdo/[slug].astro'),
    source('src/pages/hebdo/rss.xml.ts'),
  ]);

  for (const page of [article, now]) assert.match(page, /WeeklyCta/);
  const homeSidebar = await source('src/components/HomeSidebar.astro');
  assert.match(home, /<HomeSidebar slot="sidebar"/);
  assert.doesNotMatch(home, /WeeklyCta/);
  assert.match(homeSidebar, /<WeeklyCta variant="home"/);
  const reuse = await source('src/components/WeeklyReuse.astro');
  const weeklyIssue = await source('src/components/WeeklyIssue.astro');
  const pressEn = await source('src/pages/en/press-resources/index.astro');
  for (const page of [press, pressEn]) assert.match(page, /<WeeklyReuse edition=\{weekly\} press>/);
  assert.match(weeklyIssue, /<WeeklyReuse edition=\{edition\}/);
  for (const extension of ['graphique.svg', 'donnees.csv']) assert.ok(press.includes(extension));
  for (const extension of ['chart.svg', 'data.csv']) assert.ok(pressEn.includes(extension));
  for (const extension of ['citation.txt', 'linkedin.txt', 'thread-x.txt']) assert.ok(reuse.includes(extension));
  assert.match(reuse, /buildWeeklyCitationText\(edition\)/);
  assert.match(reuse, /data-copy-value=\{citation\}/);
  assert.match(reuse, /chart\.points\.map/);
  assert.match(press, /édition web/);
  assert.match(archive, /<WeeklyMasthead home/);
  const masthead = await source('src/components/WeeklyMasthead.astro');
  assert.match(masthead, /\/hebdo\/rss\.xml/);
  assert.match(issue, /rel="prev"/);
  assert.match(issue, /rel="next"/);
  assert.match(feed, /weeklyEditions/);
});

test('le workflow planifié ne peut modifier que le registre figé', async () => {
  const workflow = await source('.github/workflows/weekly-edition.yml');
  assert.match(workflow, /cron: '30 6,7 \* \* 0'/);
  assert.match(workflow, /github\.repository == 'bluetouff\/l0g'/);
  assert.match(workflow, /npm run weekly:update/);
  assert.match(workflow, /test "\$\(git diff --name-only\)" = "src\/config\/weekly-editions\.generated\.json"/);
  assert.match(workflow, /git add -- src\/config\/weekly-editions\.generated\.json/);
  assert.match(workflow, /gh workflow run build\.yml/);
});

test('la politique de sécurité ne permet aucun envoi de formulaire externe', async () => {
  const [meta, apache] = await Promise.all([
    source('src/components/CspMeta.astro'),
    source('deploy/l0g.fr.apache.conf'),
  ]);
  for (const policy of [meta, apache]) {
    assert.match(policy, /form-action 'self'/);
    assert.doesNotMatch(policy, /form-action 'self' https:/);
  }
});

test('les pages publiques ne reprennent pas le vocabulaire de fabrication', async () => {
  const paths = [
    'src/pages/hebdo.astro',
    'src/pages/hebdo/[slug].astro',
    'src/components/WeeklyCta.astro',
    'src/components/WeeklyIssue.astro',
    'src/components/WeeklyReuse.astro',
    'src/pages/ressources-journalistes.astro',
  ];
  const forbidden = [/paquet signature/i, /chaîne éditoriale/i, /seuil opératoire/i, /l’hebdo devient un produit/i, /édition e-mail/i];
  for (const path of paths) {
    const text = await source(path);
    for (const pattern of forbidden) assert.doesNotMatch(text, pattern, path);
  }
});

test('les composants et éditions de l’Hebdo respectent l’interdiction du tiret cadratin', async () => {
  const paths = [
    'src/components/WeeklyCta.astro',
    'src/components/WeeklyIssue.astro',
    'src/components/WeeklyReuse.astro',
    'src/config/weekly-editions.ts',
    'src/config/weekly-editorial.ts',
    'src/config/weekly-editions.generated.json',
    'src/lib/weekly-generation.ts',
    'src/lib/weekly-package.ts',
    'src/lib/weekly-schedule.ts',
    'src/pages/hebdo.astro',
    'src/pages/hebdo/[slug].astro',
  ];
  for (const path of paths) assert.doesNotMatch(await source(path), /\u2014/, path);
});


test('la maquette retrouve les illustrations du corpus sans images externes ni cartes textuelles', () => {
  const posts = [
    { id: 'illustrated', data: { ogImage: '/illustrations/news/cover-v1.jpg' } },
    { id: 'text-card', data: { ogImage: '/og/title.png' } },
    { id: 'remote', data: { ogImage: 'https://example.com/image.jpg' } },
    { id: 'draft', data: { draft: true, ogImage: '/illustrations/news/cover-v1.jpg' } },
    { id: 'missing', data: {} },
  ];
  const images = weeklyIllustrations(posts);
  assert.deepEqual([...images], [['/posts/illustrated/', '/illustrations/news/cover-v1.jpg']]);
  for (const invalid of [undefined, null, '/illustrations/../private.jpg', '//example.com/illustrations/x.jpg', '/illustrations/a.svg', '/illustrations/x.jpg?x=1', 'javascript:alert(1)']) assert.equal(isWeeklyIllustration(invalid), false);
  const edition = { ...latestWeeklyEdition(), editorial: undefined, briefs: undefined, analysis: { ...latestWeeklyEdition().analysis, href: '/posts/illustrated/' } };
  assert.equal(weeklyReadings(edition).length, 1);
  assert.equal(weeklyReadings(edition)[0].fact, edition.lead);
  assert.equal(weeklyCoverImage(edition, images), '/illustrations/news/cover-v1.jpg');
  assert.equal(weeklyCoverImage(edition, new Map()), undefined);
  assert.equal(weeklyDate('2026-10-31T23:30:00Z'), '1er novembre 2026');
  for (const issue of weeklyEditions) assert.doesNotMatch(weeklyCoverTitle(issue), /\bce\s+qu(?:e|i|[’'](?:on|il))\b/i);
});

test('les anciennes et futures éditions conservent les faits, les mécanismes et les limites dans la maquette', () => {
  for (const edition of weeklyEditions) {
    assert.deepEqual(weeklyReadings(edition), edition.editorial?.readings ?? edition.briefs ?? [{
      title: edition.analysis.title, href: edition.analysis.href, topic: 'Le dossier',
      fact: edition.lead, importance: edition.mechanism, uncertainty: edition.test,
    }]);
  }
  const reviewed = weeklyEditions.find((edition) => edition.editorial);
  assert.equal(weeklyCoverTitle(reviewed), reviewed.editorial.title);
  assert.equal(weeklyCoverImage(reviewed, new Map()), reviewed.editorial.cover.src);
});
