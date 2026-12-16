import assert from 'node:assert/strict';
import test from 'node:test';
import { articleToolUrl, articleReferenceId, articleReferenceText, articleExcerpt } from '../src/lib/article-tools.ts';
import { figureReference, exportableNode } from '../src/lib/figure-citation.ts';

const page = 'https://l0g.fr/posts/example/';

test('figure links preserve language, stable anchors and credit only reviewed originals for reuse', () => {
  const args = ['Title', 'Article', '2026-09-10'];
  const plain = figureReference('/posts/example/', 'l0g-figure-03', ...args);
  assert.equal(plain.url, page + '#l0g-figure-03');
  assert.equal(plain.reusable, false);
  assert.doesNotMatch(plain.text, /CC BY/);
  const original = figureReference('/en/analysis/example/', 'fig-scope', ...args, 'Senate · 2019 / 2023');
  assert.equal(original.url, 'https://l0g.fr/en/analysis/example/#fig-scope');
  assert.ok(original.reusable);
  for (const value of [...args, original.url, 'Olivier Laurelli', 'Senate · 2019 / 2023', 'CC BY 4.0']) assert.ok(original.text.includes(value));
  for (const path of ['//example.org/', '/posts/a/?utm=test', '/posts/../', '/posts/a/#unsafe', 'javascript:alert(1)']) {
    assert.throws(() => figureReference(path, 'l0g-figure-01', ...args));
  }
  for (const fragment of ['fig-scope', 'l0g-figure-1', 'l0g-figure-01#other', '']) {
    assert.throws(() => figureReference('/posts/a/', fragment, ...args));
  }
});

test('figure export rejects embedded content, event handlers, remote resources and CSS', () => {
  assert.ok(exportableNode('rect', [{ name: 'fill', value: '#0c0d10' }]));
  for (const tag of ['a','script','animate','foreignObject','style','image','use']) assert.equal(exportableNode(tag, []), false);
  for (const name of ['onload','style','href','xlink:href','fill','stroke']) {
    assert.equal(exportableNode('text', [{ name, value: 'url(https://example.org/a)' }]), false);
  }
});
test('reading previews reject active schemes, credentials, malformed URLs and control characters', () => {
  for (const value of ['javascript:alert(1)', 'data:text/html,<script>', 'file:///tmp/source', 'https://name:secret@example.org/', 'https://[', '\nhttps://example.org/', 'java\tscript:alert(1)']) {
    assert.equal(articleToolUrl(value, page), null, value);
  }
  assert.equal(articleToolUrl('https://ecb.europa.eu/report.pdf#page=3', page)?.href, 'https://ecb.europa.eu/report.pdf#page=3');
  assert.equal(articleToolUrl('/glossaire/#repo', page)?.href, 'https://l0g.fr/glossaire/#repo');
});

test('only same-document source and footnote anchors become source previews', () => {
  for (const id of ['source-s01', 'source-12', 'source-m1', 'ref-2', 'user-content-fn-1', 'fn-note', 'S03', 'aid26-fr-s2', 'bdb7-en-s102']) {
    assert.equal(articleReferenceId(`#${id}`, page), id);
  }
  for (const href of ['https://other.org/posts/example/#source-1', '/posts/elsewhere/#source-1', '?page=2#source-1', '#section-1', '#aid26-it-s1', '#aid26-fr-s1-more', '#aid26-fr-s1234', '#en-s2', '#user-content-fnref-1', '#%E0%A4%A']) {
    assert.equal(articleReferenceId(href, page), null, href);
  }
});

test('copied excerpts preserve wording and link to an existing section without tracking parameters', () => {
  const copied = articleExcerpt('  Premier paragraphe.\n\nSecond paragraphe.  ', 'Titre de l’analyse', `${page}?tracking=1#old`, 'échelle-et-risque');
  assert.equal(copied, `« Premier paragraphe.\n\nSecond paragraphe. »\n\nTitre de l’analyse\n${page}#%C3%A9chelle-et-risque`);
  assert.equal(articleExcerpt('A quotation.', 'Analysis', page, '', true), `“A quotation.”\n\nAnalysis\n${page}`);
});

test('empty or oversized selections fail without silent truncation', () => {
  assert.equal(articleExcerpt('   ', 'Title', page, ''), null);
  assert.equal(articleExcerpt('x'.repeat(12001), 'Title', page, ''), null);
  assert.equal(articleExcerpt('text', 'Title', 'javascript:alert(1)', ''), null);
});

test('citation previews keep MDX fields and closed disclosure paragraphs separate', () => {
  const card = {
    querySelector: selector => selector === ':scope > .source-meta',
    childNodes: [
      { textContent: 'S06 · ACER · 2026-12-12' },
      { textContent: '  Maximum daily withdrawals  ' },
      { textContent: '  ' },
      { nodeName: 'DETAILS', childNodes: [
        { textContent: 'Passages and scope' },
        { textContent: 'Figure 8.\n  Belgium and Denmark.' },
        { textContent: 'Capacities in GWh/day.' },
      ] },
    ],
  };
  assert.equal(articleReferenceText(card),
    'S06 · ACER · 2026-12-12\n\nMaximum daily withdrawals\n\nPassages and scope\nFigure 8. Belgium and Denmark.\nCapacities in GWh/day.');
  const legacy = { querySelector: () => null, textContent: '  Older  source\nwith inline markup. ' };
  assert.equal(articleReferenceText(legacy), 'Older source with inline markup.');
});
