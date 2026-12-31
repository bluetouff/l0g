import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import sharp from 'sharp';
import { getSectionSocial } from '../src/config/section-social.mjs';

const sections = [
  ['atlas', 'atlas'], ['atlas/financement-ia', 'atlas/ai-financing'],
  ['atlas/credit-prive', 'atlas/private-credit'], ['atlas/petrole', 'atlas/oil-financing'],
  ['atlas/beneficiaires', 'atlas/beneficiaries'], ['guides', 'guides'],
  ['outils', 'tools'], ['donnees', 'data'], ['glossaire', 'glossary'],
  ['methodologie', 'methodology'], ['sources', 'sources'], ['series', 'series'],
  ['dashboards', 'dashboards'], ['demarrer', 'start'], ['sujets', 'subjects'],
];

test('each section and edition has a distinct, versioned landscape image', async () => {
  const images = new Set();
  for (const [fr, en] of sections) {
    for (const [lang, path] of [['fr', `/${fr}/`], ['en', `/en/${en}/`]]) {
      const card = getSectionSocial(path);
      assert.ok(card?.alt.trim(), path);
      assert.match(card.image, /^\/og\/rubriques\/[a-z0-9-]+\.jpg$/);
      const data = await readFile(new URL(`../public${card.image}`, import.meta.url));
      const hash = createHash('sha256').update(data).digest('hex');
      assert.equal(card.image, `/og/rubriques/${fr.replaceAll('/', '-')}-${lang}-${hash.slice(0, 10)}.jpg`);
      assert.ok(!images.has(hash), path);
      images.add(hash);
      const { format, width, height } = await sharp(data).metadata();
      assert.deepEqual([format, width, height], ['jpeg', 1200, 630]);
    }
  }
});

test('section covers never replace child pages or site defaults', () => {
  for (const path of ['/', '/en/', '/guides/article/', '/en/atlas/beneficiaries/jwcc/', '/atlas/../', '/en/tools/model-pump-adequacy/', '/atlas/?x', '__proto__']) {
    assert.equal(getSectionSocial(path), undefined);
  }
});
