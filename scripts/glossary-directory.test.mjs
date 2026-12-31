import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { load } from 'js-yaml';
import { glossaryEntries } from '../src/config/glossary.ts';
import { glossaryEntriesEn } from '../src/config/glossary-atlas-en.ts';
import { comparisons, exercises, guideTerms, topics } from '../src/config/glossary-library.ts';
import { glossaryLibrary, guideGlossary } from '../src/lib/glossary-library.ts';
import { glossaryDocument, glossaryQuery, glossaryScore } from '../src/lib/glossary-search.ts';

for (const lang of ['fr', 'en']) {
  const fr = lang === 'fr';
  const base = fr ? '/glossaire/' : '/en/glossary/';
  const folder = new URL('../src/content/' + (fr ? 'guides/' : 'guides-en/'), import.meta.url);
  const guides = readdirSync(folder).filter(name => /\.mdx?$/.test(name)).map(file => {
    const body = readFileSync(new URL(file, folder), 'utf8');
    const data = load(body.split(/^---\s*$/m)[1]);
    const id = file.replace(/\.mdx?$/, '');
    return { id, source: data.sourceGuide ?? id, title: data.title, draft: data.draft, body, minutes: 0 };
  }).filter(item => !item.draft);
  const { entries, categories } = glossaryLibrary(lang, guides);
  const slugs = new Set(entries.map(row => row.slug));
  const documents = entries.map(row => ({
    slug: row.slug, fields: glossaryDocument(row.label, row.name, row.aliases, row.definition,
      [row.links[0]?.title, row.tool?.title].join(' ')),
  }));
  function results(text) {
    const query = glossaryQuery(text);
    return documents.map(({ slug, fields }) => ({ slug, score: glossaryScore(fields, query) }))
      .filter(row => row.score > 0).sort((a, b) => b.score - a.score).map(row => row.slug);
  }

  test(lang + ' directory preserves every entry and groups both editions under the same topic IDs', () => {
    assert.equal(slugs.size, entries.length);
    assert.deepEqual(slugs, new Set((fr ? glossaryEntries : glossaryEntriesEn).map(item => item.slug)));
    assert.equal(categories.reduce((sum, item) => sum + item.count, 0), entries.length);
    for (const topic of topics) for (const slug of topic.terms) {
      assert.equal(entries.find(row => row.slug === slug)?.category.id, topic.id);
    }
    for (const entry of entries) {
      assert.equal(entry.href, base + entry.slug + '/');
      for (const link of entry.links) assert.ok(link.href.startsWith(fr ? '/guides/' : '/en/guides/'));
      if (entry.tool) assert.equal(entry.tool.href.startsWith('/en/'), !fr);
    }
  });

  test(lang + ' comparisons, exercises and guide previews resolve to the intended entries', () => {
    for (const [source, terms] of guideTerms) {
      assert.ok(guides.some(guide => guide.source === source), source);
      for (const slug of terms) assert(slugs.has(slug), slug);
    }
    for (const item of [...exercises, ...comparisons]) {
      for (const slug of item.terms) {
        const term = entries.find(candidate => candidate.slug === slug);
        assert.ok(term?.links[0], slug);
        if ('tool' in item) assert.ok(term.tool, slug);
      }
    }
    for (const guide of guides) {
      const notes = guideGlossary(guide.source, guide.id, guide.body, lang);
      assert.doesNotMatch(guide.body, /\/(?:glossaire|en\/glossary)\/#[a-z0-9-]+/);
      for (const [href] of guide.body.matchAll(/\/(?:glossaire|en\/glossary)\/[a-z0-9-]+\//g)) {
        assert.ok(notes.some(term => term.href === href), guide.id + ': ' + href);
      }
    }
    const pik = entries.find(term => term.slug === 'pik');
    assert.ok(pik.tool.href.endsWith('#pik-' + lang + '-title'));
    assert.equal(pik.links[0].href, fr ? '/guides/analyser-credit-prive/' : '/en/guides/read-private-credit-risk/');
  });

  test(lang + ' searches accept ordinary questions, bilingual names, accents and numeric variants', () => {
    for (const item of exercises) assert.equal(results(item[lang])[0], item.terms[0], item[lang]);
    for (const [question, slug] of [
      ['H8', 'h-8'], ['H.8', 'h-8'], ['perte ETF ×2', 'etf'], ['2x ETF loss', 'etf'],
      ['beta des depots', 'beta-des-depots'], ['deposit beta', 'beta-des-depots'],
      ['interets ajoutes a la dette', 'pik'], ['interest added to debt', 'pik'],
      ['décote repo appel de marge', 'haircut-repo'], ['repo haircut margin call', 'haircut-repo'],
      ['demande lors d’une adjudication', 'bid-to-cover'], ['intérêts des réserves du stablecoin', 'stablecoin'],
    ]) assert.equal(results(question)[0], slug, question);
    for (const slug of ['h-8', 'sloos']) assert.ok(results('H.8 vs SLOOS').slice(0, 2).includes(slug));
    for (const query of ['', '()', 'zzzqqq', '<script>alert(97165)</script>']) assert.deepEqual(results(query), []);
    assert.deepEqual(glossaryQuery('x'.repeat(10000)), glossaryQuery('x'.repeat(160)));
  });
}
