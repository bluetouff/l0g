import assert from 'node:assert/strict';
import test from 'node:test';
import { buildPaginationItems } from '../src/lib/pagination.ts';
import { publicationEntries, publicationPage, publicationPageHref, PUBLICATIONS_PER_PAGE } from '../src/config/publication-catalog.mjs';

import { archiveFigure } from '../src/lib/archive-figure.ts';
import { archiveArtwork, archivePages } from '../src/lib/analysis-archives.ts';

const compact = (currentPage, totalPages) => buildPaginationItems(currentPage, totalPages)
  .map((item) => item.type === 'page' ? item.page : '…');

test('keeps short archives fully navigable', () => {
  assert.deepEqual(compact(4, 7), [1, 2, 3, 4, 5, 6, 7]);
});

test('shows the leading window and final page on the first page', () => {
  assert.deepEqual(compact(1, 17), [1, 2, 3, 4, 5, '…', 17]);
});

test('keeps the current page in a compact middle window', () => {
  assert.deepEqual(compact(9, 17), [1, '…', 8, 9, 10, '…', 17]);
});

test('shows the trailing window and first page on the last page', () => {
  assert.deepEqual(compact(17, 17), [1, '…', 13, 14, 15, 16, 17]);
});

test('stays bounded for very large archives', () => {
  const items = compact(2_500, 5_000);
  assert.deepEqual(items, [1, '…', 2_499, 2_500, 2_501, '…', 5_000]);
  assert.equal(items.length, 7);
});

test('rejects impossible archive states', () => {
  assert.throws(() => buildPaginationItems(0, 17), /Invalid pagination state/);
  assert.throws(() => buildPaginationItems(18, 17), /Invalid pagination state/);
});

for (const lang of ['fr', 'en']) {
  test(`${lang}: every publication appears once across bounded catalogue pages, in editorial order`, () => {
    const entries = publicationEntries(lang);
    const { totalPages } = publicationPage(lang);
    const pages = Array.from({ length: totalPages }, (_, index) => publicationPage(lang, index + 1));
    assert.deepEqual(pages.flatMap((page) => page.items), entries);
    assert.equal(new Set(entries.map((entry) => entry.id)).size, entries.length);
    for (const page of pages) {
      assert.ok(page.items.length > 0 && page.items.length <= PUBLICATIONS_PER_PAGE);
      assert.equal(page.end - page.start + 1, page.items.length);
      assert.equal(page.total, entries.length);
    }
    assert.equal(pages.at(-1).end, entries.length);
  });

  test(`${lang}: page one retains its canonical catalogue URL`, () => {
    const base = lang === 'en' ? '/en/publications/' : '/publications/';
    assert.equal(publicationPageHref(lang, 1), base);
    assert.equal(publicationPageHref(lang, 2), `${base}page/2/`);
  });

  test(`${lang}: invalid or out-of-range catalogue pages are rejected`, () => {
    const { totalPages } = publicationPage(lang);
    for (const page of [0, -1, 1.5, NaN, Infinity, '2', totalPages + 1]) {
      assert.throws(() => publicationPage(lang, page), /Invalid publication page/);
    }
    for (const page of [0, -1, 1.5, NaN, Infinity]) {
      assert.throws(() => publicationPageHref(lang, page), /Invalid publication page/);
    }
  });
}

test('English pagination includes every French title and preserves the complete final slice', () => {
  const fr = publicationEntries('fr').map((entry) => entry.id);
  const en = publicationEntries('en').map((entry) => entry.id);
  assert.deepEqual(en, fr);
  const { totalPages } = publicationPage('en');
  const last = publicationPage('en', totalPages);
  assert.deepEqual(last.items.map((entry) => entry.id), en.slice((totalPages - 1) * PUBLICATIONS_PER_PAGE));
  assert.equal(last.items.length, en.length % PUBLICATIONS_PER_PAGE || PUBLICATIONS_PER_PAGE);
  assert.throws(() => publicationEntries('de'), /Unsupported publication language/);
  assert.throws(() => publicationPageHref('de', 1), /Unsupported publication language/);
});

const sample = '<figure id="figure-01"><svg viewBox="0 0 420 258"><title>A &amp; B</title><desc>Scope</desc><g><text x="1" y="12" fill="var(--color-bright)">12 %</text></g></svg><figcaption>Example. <a href="#source-S01">S01</a></figcaption></figure>';

test('archive figures preserve readable text and reject non-portable drawings', () => {
  const fig = archiveFigure(sample);
  assert.equal(fig.title, 'A & B');
  assert.equal(fig.note, 'Example.');
  for (const refs of ['[S02] [S03]', 'S05 · S11 · S13', 'S01 S02.']) {
    assert.equal(archiveFigure(sample.replace(/<a .*?<\/a>/, refs)).note, 'Example.');
  }
  assert.equal(fig.parts[0].children[0].children[0], '12 %');
  for (const edited of [
    sample.replace('figure-01', 'invalid anchor'),
    sample.replace('420 258', '0 258'),
    sample.replace('var(--color-bright)', 'url(#paint)'),
    sample.replace('<g>', '<g style="opacity:0">'),
    sample.replace('<g>', '<g onload="invalid">'),
    sample.replace('<g>', '<g><image href="/other.png"/>'),
    sample.replace('<g>', '<g><foreignObject/>'),
  ]) assert.equal(archiveFigure(edited), undefined);
  for (const name of ['/illustrations/news/../image.jpg', 'https://other.invalid/img.jpg', '/illustrations/news/test.svg']) {
    assert.equal(archiveArtwork(name), undefined);
  }
});

test('archive selection follows the article across page boundaries, excludes drafts and keeps related charts distinct', () => {
  const item = (id, body, tags = []) => ({ id, body, data: { pubDate: new Date(), title: id, tags } });
  const a = item('one', '', ['First Brands', 'Affacturage']);
  const b = item('two', sample, ['Affacturage']);
  const draft = item('draft', sample, ['Affacturage']);
  draft.data.draft = true;
  const c = item('three', '[](/posts/one/)', ['Affacturage']);
  const slices = archivePages([draft, a, b, c], 'fr', 2);
  assert.equal(slices[0].related.href, '/posts/three/');
  assert.equal(slices[0].charts.length, 1);
  assert.equal(slices[0].charts[0].context, false);
  assert.equal(slices[0].charts[0].position, 1);
  assert.equal(slices[1].charts[0].context, true);
  assert.equal(slices[1].charts[0].href, '/posts/two/');
  const [last] = archivePages([item('last', '')], 'en', 20);
  assert.equal(last.charts.length, 0);
  assert.equal(last.related, undefined);
  assert.throws(() => archivePages([], 'en', 0), RangeError);
});