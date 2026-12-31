import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { load } from 'js-yaml';
import { createGuideNavigation, examples, groupGuides, guidePaths, guideSubjects, variants } from '../src/config/guide-library.ts';
import { guideDocument, guideQuery, guideScore } from '../src/lib/guide-search.ts';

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
