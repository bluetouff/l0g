import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join, posix } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { XMLParser, XMLValidator } from 'fast-xml-parser';
import { fromHtml } from 'hast-util-from-html';
import { readEpubEntries } from './epub-test-archive.mjs';
import { cubaGrabEditions } from '../src/config/cuba-grab-publication.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const parser = new XMLParser({ ignoreAttributes: false, parseTagValue: false });
const visit = node => [node, ...(node.children ?? []).flatMap(visit)];
const xmlFiles = entry => /\.(?:xml|opf|xhtml|svg)$/u.test(entry);

for (const book of Object.values(cubaGrabEditions)) {
  test(`${book.lang}: cuba-grab EPUB has all chapters, figures, references and working offline links`, () => {
    const entries = readEpubEntries(join(root, 'public', book.epub));
    const text = entry => entries.get(entry).toString('utf8');
    for (const entry of entries.keys()) {
      if (xmlFiles(entry)) assert.equal(XMLValidator.validate(text(entry)), true, entry);
    }
    const opf = parser.parse(text('EPUB/content.opf')).package;
    assert.equal(opf.metadata['dc:language'], book.lang);
    assert.equal(opf.metadata['dc:title'], book.title);
    assert.equal(opf.metadata['dc:source'], 'https://l0g.fr' + book.path);
    const manifest = new Map(opf.manifest.item.map(item => [item['@_id'], item['@_href']]));
    for (const file of manifest.values()) assert.ok(entries.has(`EPUB/${file}`), file);
    const order = opf.spine.itemref.filter(item => item['@_linear'] !== 'no').map(item => item['@_idref']);
    assert.equal(opf.spine.itemref.filter(item => item['@_linear'] === 'no').length, book.figureCount);
    assert.deepEqual(order, [
      'cover', 'title_page', 'contents', 'introduction',
      ...book.chapters.map(({ number }) => `chapter-${number}`),
      'conclusion', 'epilogue', 'notes', 'glossary', 'figures', 'colophon',
    ]);
    assert.ok(entries.get('EPUB/media/cover.jpg').equals(readFileSync(join(root, 'public', book.cover))));
    const provenance = JSON.parse(text('EPUB/provenance.json'));
    assert.equal(provenance.chapters.length, 8);
    assert.equal(provenance.chapters.reduce((sum, chapter) => sum + chapter.references, 0), 192);
    for (const [index, chapter] of book.chapters.entries()) {
      const reading = text(`EPUB/text/chapter-${chapter.number}.xhtml`);
      const source = provenance.chapters[index];
      assert.equal(source.canonical, 'https://l0g.fr' + chapter.route);
      assert.equal(source.sha256, createHash('sha256').update(readFileSync(join(root, source.file))).digest('hex'));
      assert.equal([...reading.matchAll(/class="infographic-image"/gu)].length, index < 2 ? 3 : 2);
      assert.equal([...reading.matchAll(/id="source-S\d\d"/gu)].length, source.references);
      assert.equal([...reading.matchAll(/id="ref-source-S\d\d"/gu)].length, source.references);
      assert.equal([...reading.matchAll(/class="return"/gu)].length, source.references);
      assert.ok(reading.includes('b382fprvK4A'), chapter.slug);
      const next = index === 7 ? 'conclusion.xhtml' : `chapter-${index + 2}.xhtml#article-${index + 2}`;
      assert.ok(reading.includes(`href="${next}"`), chapter.slug);
      assert.ok(reading.indexOf('class="next"') < reading.indexOf('id="source-S01"'));
    }
    assert.equal([...entries.keys()].filter(name => /^EPUB\/media\/file\d+\.svg$/u.test(name)).length, book.figureCount);

    const epilogue = text('EPUB/text/epilogue.xhtml');
    const notes = text('EPUB/text/notes.xhtml');
    assert.match(epilogue, /NVIDIA/u);
    assert.ok(epilogue.includes('file19.svg'));
    assert.match(notes, /BILLS-119s6088enr/u);
    assert.match(notes, /nvda-20261025\.htm/u);
    assert.equal([...notes.matchAll(/<li id="E\d+">/gu)].length, 19);
    assert.ok(text('EPUB/nav.xhtml').includes('text/epilogue.xhtml#part-3'));
    assert.ok(text('EPUB/media/file19.svg').includes('118'));
    const documents = new Map([...entries.keys()].filter(name => name.endsWith('.xhtml')).map(name => [
      name, visit(fromHtml(text(name))),
    ]));
    for (const [file, nodes] of documents) for (const node of nodes) {
      assert.ok(!['script', 'iframe', 'object', 'embed'].includes(node.tagName), file);
      const properties = node.properties ?? {};
      if (node.tagName === 'img') assert.ok(properties.alt?.trim(), file);
      for (const [attribute, value] of Object.entries(properties)) {
        assert.doesNotMatch(attribute, /^on/u, file);
        if (!['href', 'src'].includes(attribute)) continue;
        if (/^https?:\/\//u.test(value)) {
          assert.equal(node.tagName, 'a', file);
          continue;
        }
        assert.doesNotMatch(value, /^(?:[a-z]+:|\/)/iu, file);
        const [path, fragment] = value.split('#');
        const target = path ? posix.normalize(posix.join(posix.dirname(file), path)) : file;
        assert.ok(entries.has(target), `${file}: ${value}`);
        if (fragment) assert.ok(documents.get(target)?.some(item => item.properties?.id === decodeURIComponent(fragment)), `${file}: ${value}`);
      }
    }
  });
}
