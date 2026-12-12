import { strict as assert } from 'node:assert';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { load, JSON_SCHEMA } from 'js-yaml';
import { editionPath, pairedPages } from '../src/lib/edition-links.ts';
import { sitemapLastmod } from '../src/config/sitemap-lastmod.mjs';
import { searchContentType } from '../src/lib/search-metadata.ts';

function published(section) {
  const dir = new URL('../src/content/' + section + '/', import.meta.url);
  return readdirSync(dir).filter(name => /\.mdx?$/.test(name)).map(name => {
    const source = readFileSync(new URL(name, dir), 'utf8');
    const header = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(source);
    assert.ok(header, section + '/' + name);
    const data = load(header[1], { schema: JSON_SCHEMA });
    return { data, slug: name.replace(/\.mdx?$/, '') };
  }).filter(({ data }) => !data.draft);
}

for (const [section, key] of [['posts', 'sourceArticle'], ['guides', 'sourceGuide']]) {
  test(section + ' have one published English edition per French original', () => {
    const french = published(section).map(entry => entry.slug).sort();
    const english = published(section + '-en').map(({ data }) => data[key]).sort();
    assert.ok(french.length);
    assert.deepEqual(english, french);
  });
}

test('every published French quick take has a complete English counterpart', () => {
  const summaries = new Map(
    published('posts-en').map(({ data }) => [data.sourceArticle, data.quickTake]),
  );
  for (const { data, slug } of published('posts')) {
    if (!data.quickTake) continue;
    const translated = summaries.get(slug);
    for (const key of ['fact', 'importance', 'uncertainty']) {
      assert.ok(translated?.[key]?.trim(), `${slug}: missing English quickTake.${key}`);
    }
  }
});

test('the language switch follows the declared local translation', () => {
  const links = pairedPages('/posts/exemple/', '/en/analysis/example/');
  assert.equal(editionPath(links, 'fr'), '/posts/exemple/');
  assert.equal(editionPath(links, 'en'), '/en/analysis/example/');
  assert.equal(editionPath([], 'fr'), '/');
  for (const href of ['//example.com/en/test/', 'javascript:alert(1)', 'https://l0g.fr//example.com/', 'blob:https://l0g.fr/id', 'https://user@l0g.fr/en/test/', '/glossaire/']) {
    assert.equal(editionPath([{ hreflang: 'en', href }], 'en'), '/en/', href);
    assert.equal(editionPath([{ hreflang: 'en', href }, ...links], 'en'), '/en/analysis/example/');
  }
});

test('English reference pages have source-backed sitemap dates and topics are searchable as dossiers', () => {
  for (const route of ['sources/sec-edgar', 'methodology/13flow', 'subjects/crypto', 'series/indice-tension-energie']) {
    assert.ok(Number.isFinite(Date.parse(sitemapLastmod('https://l0g.fr/en/' + route + '/'))), route);
  }
  assert.equal(searchContentType('/en/subjects/crypto/'), 'dossier');
});
