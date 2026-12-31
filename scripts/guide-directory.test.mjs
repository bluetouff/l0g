import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { load } from 'js-yaml';
import { createGuideNavigation, examples, groupGuides, guidePaths, guideSubjects, variants } from '../src/config/guide-library.ts';
import { guideOverview, guideSections } from '../src/lib/guide-overview.ts';
import { GET as getGuideCovers } from '../src/pages/guides/covers-v1.svg.ts';
import { guideDrawings } from '../src/lib/guide-cover-art.ts';
import { guideDocument, guideQuery, guideScore } from '../src/lib/guide-search.ts';

test('home thumbnails share the gallery geometry and inherit the thumbnail stroke', async () => {
  const response = await getGuideCovers();
  assert.equal(response.headers.get('Content-Type'), 'image/svg+xml');
  const svg = await response.text();
  assert.deepEqual([...svg.matchAll(/<g id="([^"]+)"/g)].map(m => m[1]), guideDrawings.map(d => d.id));
  assert.doesNotMatch(svg, /<script|<foreignObject|<image|href=|\son\w+=|stroke-width=|NaN|Infinity/i);
  for (const { id, transform, shapes } of guideDrawings) {
    const group = '<g id="' + id + '"' + (transform ? ' transform="' + transform + '"' : '') + '>';
    assert.ok(svg.includes(group + shapes.replace(/ stroke-width="[^"]+"/g, '') + '</g>'));
  }
});

function collection(lang) {
  const dir = new URL('../src/content/' + (lang === 'fr' ? 'guides/' : 'guides-en/'), import.meta.url);
  return readdirSync(dir).filter(name => /\.mdx?$/.test(name)).map(name => {
    const id = name.replace(/\.mdx?$/, '');
    const data = load(readFileSync(new URL(name, dir), 'utf8').split(/^---\s*$/m)[1]);
    return { id, data, source: data.sourceGuide ?? id, category: data.category };
  }).filter(g => !g.data.draft);
}

for (const lang of ['fr', 'en']) {
  const entries = collection(lang);
  const groups = groupGuides(entries);
  const docs = groups.flatMap(c => c.subjects.flatMap(s => s.items.map(({ data, source }) => ({
    source, doc: guideDocument(data.title, data.description,
      [c[lang], s[lang], ...(data.tags ?? []), data.summary, variants.get(source), examples.get(source)?.[lang]].join(' ')),
  }))));
  function results(term) {
    const query = guideQuery(term);
    return docs.map(({ source, doc }) => [source, guideScore(doc, query)])
      .filter(([, score]) => score).sort((a, b) => b[1] - a[1]).map(([id]) => id);
  }

  test(lang + ' guide index covers the entire published collection once, including future guides', () => {
    assert.equal(new Set(docs.map(g => g.source)).size, entries.length);
    assert.deepEqual(docs.map(g => g.source).sort(), entries.map(g => g.source).sort());
    const ids = guideSubjects.flatMap(s => s.guides);
    assert.equal(new Set(ids).size, ids.length);
    const category = new Map(entries.map(g => [g.source, g.category ?? 'other']));
    for (const s of guideSubjects) for (const id of s.guides) assert.equal(category.get(id), s.category, id);
    for (const g of entries) assert.equal(results(g.data.title)[0], g.source);
    const future = groupGuides([{ source: 'new', category: 'macro' }, { source: 'uncategorised' }]);
    assert.deepEqual(future.map(c => [c.id, c.subjects[0].items[0].source]), [['macro', 'new'], ['other', 'uncategorised']]);
  });

  test(lang + ' guided reading follows published local URLs and skips unavailable steps', () => {
    const index = createGuideNavigation(entries, lang);
    const seen = new Set();
    for (const path of guidePaths) {
      for (const [position, { id }] of path.steps.entries()) {
        assert(!seen.has(id), id);
        seen.add(id);
        const trail = index(id);
        assert.equal(trail.current, position);
        assert.equal(trail.path.label, path[lang]);
        assert.equal(trail.items.length, path.steps.length);
        for (const [i, item] of trail.items.entries()) {
          const entry = entries.find(g => g.source === path.steps[i].id);
          assert.equal(item.href, (lang === 'fr' ? '/guides/' : '/en/guides/') + entry.id + '/');
          assert.equal(item.current, i === position);
        }
      }
    }
    const [first, second, third] = guidePaths[0].steps;
    const reduced = createGuideNavigation(entries.filter(g => g.source !== second.id), lang);
    assert.equal(reduced(first.id).items[1].label, third[lang]);
  });

  test(lang + ' home links follow the published guide categories without reading times', () => {
    const home = guideSections(entries, lang);
    const gallery = guideOverview(entries.map(g => ({ ...g, minutes: 1 })), lang);
    const keys = g => [g.id, g.art, g.label, g.count, g.single?.id, g.paths.map(p => p.id)];
    assert.deepEqual(home.map(keys), gallery.map(keys));
    const identity = home.find(g => g.art === 'identity');
    assert.equal(identity.single.id, entries.find(g => g.source === 'verifier-un-service-d-identite-numerique').id);
    assert.deepEqual(guideSections([identity.single], lang)[0].paths, []);
    const other = guideSections([identity.single, { source: 'new-topic' }], lang)[0];
    assert.equal(other.art, 'other');
    assert.equal(other.single, undefined);
    assert.equal(other.count, 2);
    assert.deepEqual(guideSections([], lang), []);
  });

  test(lang + ' guide home uses published translations, counts and reading times', () => {
    const timed = entries.map((g, index) => ({ ...g, minutes: index + 1 }));
    const sections = guideOverview(timed, lang);
    const paths = sections.flatMap(g => g.paths);
    assert.deepEqual(paths.map(p => p.id).sort(), guidePaths.map(p => p.id).sort());
    assert.equal(sections.reduce((sum, g) => sum + g.count, 0), entries.length);
    for (const section of sections) {
      assert.ok(guideDrawings.some(art => art.id === section.art));
      if (section.question) assert.equal(section.links.length, 2);
      for (const link of section.links) {
        assert.equal(link.guide.category, section.id);
        assert.ok(entries.some(g => g.id === link.guide.id));
        assert.ok(section.subjects.find(s => s.id === link.icon).items.includes(link.guide));
      }
    }
    for (const path of paths) {
      const expected = guidePaths.find(p => p.id === path.id);
      assert.equal(path.label, expected[lang]);
      assert.deepEqual(path.steps.map(s => s.label), expected.steps.map(s => s[lang]));
      assert.deepEqual(path.steps.map(s => s.guide.source), expected.steps.map(s => s.id));
      assert.equal(path.minutes, expected.steps.reduce((n, s) => n + timed.find(g => g.source === s.id).minutes, 0));
    }
    const partial = guideOverview(timed.filter(g => g.source !== 'lire-le-cpi-inflation-us'), lang);
    const macro = partial.find(s => s.id === 'macro');
    assert.equal(macro.links.length, 1);
    assert.equal(macro.paths[0].steps[0].guide.source, 'lire-le-pce-inflation-fed');
    const future = guideOverview([...timed, { source: 'uncategorised', minutes: 3 }], lang);
    assert.equal(future.find(g => g.id === 'other').single, undefined);
    assert.equal(future.find(g => g.id === 'other').art, 'other');
    assert.deepEqual(guideOverview([], lang), []);
  });


  test(lang + ' exact financial notation, query intent and unmatched terms', () => {
    const cases = [
      ['calculer-rendement-etf-levier-x2', 'ETF 2x', 'ETF ×2', 'perte ETF x2', '2x ETF loss',
        'Pourquoi mon ETF x2 baisse-t-il si l’indice finit à l’équilibre ?', 'Why can a 2x ETF lose money when the index ends flat?'],
      ['lire-credit-bancaire-americain-h8-sloos', 'H8 SLOOS', 'h.8 & sloos', 'crédit bancaire 2020', 'US lending standards 2020'],
      ['calculer-effet-report-fusion-rendement-annualise', 'coût report fusion 90 jours', '90 day merger delay'],
      ['calculer-beta-depots-banque', 'beta depots', 'deposit beta'],
      ['calculer-remboursement-autocall-barriere-protection', 'barrière autocall', 'autocall protection barrier'],
      ['lire-h41-bilan-fed', 'H 4 1 Fed'],
      ['analyser-13f-sec', '13-F SEC'],
    ];
    for (const [id, ...terms] of cases) for (const term of terms) assert.equal(results(term)[0], id, term);
    const questions = lang === 'fr' ? [
      ['Le stress vient-il des actions ou des obligations ?', 'lire-la-volatilite-vix-move'],
      ['Quelle part de la hausse des taux revient aux déposants ?', 'calculer-beta-depots-banque'],
      ['Pourquoi les prêts augmentent-ils quand les banques durcissent le crédit ?', 'lire-credit-bancaire-americain-h8-sloos'],
      ['Combien coûtent 90 jours de retard sur une fusion ?', 'calculer-effet-report-fusion-rendement-annualise'],
    ] : [
      ['Is stress coming from stocks or bonds?', 'lire-la-volatilite-vix-move'],
      ['How much of a rate rise does a bank pass on to depositors?', 'calculer-beta-depots-banque'],
      ['Why can loans rise when banks tighten credit?', 'lire-credit-bancaire-americain-h8-sloos'],
      ['How much does a 90-day merger delay cost?', 'calculer-effet-report-fusion-rendement-annualise'],
    ];
    for (const [question, id] of questions) assert.equal(results(question)[0], id, question);
    assert.ok(results('Exxon Pioneer').length >= 4);
    for (const term of ['   ', 'ETF x3', '13F xyz999', '<img onerror=alert(1)>', '.*']) assert.deepEqual(results(term), []);
    assert.equal(guideQuery('a'.repeat(10000)).phrase.length, 160);
  });
}

test('word boundaries reject misleading fragments and keep short financial codes distinct', () => {
  const unrelated = guideDocument('Paiements fractionnés', 'La créance devient une obligation', '');
  for (const word of ['actions', 'vient']) assert.equal(guideScore(unrelated, guideQuery(word)), 0);
  assert.equal(guideScore(guideDocument('H.4.1', '2020', ''), guideQuery('20')), 0);
  assert.ok(guideScore(guideDocument('ETFs', '', ''), guideQuery('ETF')) > 0);
});

test('guide symbols contain only local drawing primitives', () => {
  assert.deepEqual(guideDrawings.map(art => art.id), ['macro', 'fed', 'marches', 'crypto', 'identity']);
  for (const { shapes, transform } of guideDrawings) {
    assert.match(transform, /^[\w .(),-]*$/);
    assert.doesNotMatch(shapes, /<(?!\/?(?:g|path|ellipse)\b)|\b(?:on\w+|style|href)\s*=|url\s*\(|NaN|Infinity|undefined/i);
    assert.match(shapes, /<path /);
  }
});
