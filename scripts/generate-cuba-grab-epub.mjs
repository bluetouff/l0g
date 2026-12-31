import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontmatter } from '@astrojs/markdown-remark';
import { fromHtml } from 'hast-util-from-html';
import { XMLValidator } from 'fast-xml-parser';
import { cubaGrabEditions } from '../src/config/cuba-grab-publication.mjs';
import { cubaGuaranteesFigure } from './cuba-grab-figure.mjs';
import { cubaGrabBookText, cubaGrabNotes } from '../src/publication-text/cuba-grab-book.mjs';
import { escapeXml as xml, plainText, sanitizeSvg, xhtmlDocument } from './generate-e-invoicing-epub-lib.mjs';
import { renderOilMarkdown, standaloneSvg } from './generate-oil-epub.mjs';
import { assertPassiveTree, prepareReadingHtml } from './generate-scpi-epub.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const site = 'https://l0g.fr';
const licence = 'https://creativecommons.org/licenses/by/4.0/';
const bibliographyCounts = [27, 25, 24, 26, 31, 19, 17, 23];
const palette = {
  amber: '#f5b13d', bright: '#f5f6f8', 'line-strong': '#4e5964', muted: '#aeb8c2',
  paper: '#e7e9ee', signal: '#5eead4', surface: '#121419',
};
const svgElements = new Set(['svg', 'title', 'desc', 'g', 'path', 'rect', 'circle', 'text', 'tspan', 'line']);

const styles = `
html, body { background: #0c0d10; color: #e7e9ee; }
body { margin: 0 auto; padding: .9em; max-width: 39em; font-family: Georgia, serif; line-height: 1.65; }
h1, h2, h3 { font-family: sans-serif; color: #f5f6f8; line-height: 1.22; page-break-after: avoid; break-after: avoid; }
h1 { font-size: 1.75em; font-weight: 650; margin: .25em 0 .65em; }
h2 { font-size: 1.32em; margin: 1.7em 0 .5em; }
p { margin: .7em 0; orphans: 2; widows: 2; }
a { color: #77e7da; overflow-wrap: anywhere; }
a:focus { outline: 2px solid #f5b13d; }
.kicker, .edition, .chapter-meta, .source-meta, figcaption, .figure-open, .chapter-links { font-family: sans-serif; font-size: .88em; color: #b7c0c9; }
.kicker { color: #77e7da; letter-spacing: .06em; text-transform: uppercase; }
.subtitle, .chapter-dek { font-family: sans-serif; font-size: 1.08em; color: #d7e6e8; }
.titlepage { padding-top: 1.7em; }
.titlepage h1 { font-size: 2.45em; }
.titlepage img { margin-top: 1em; }
.cover-page { padding: 0; max-width: none; text-align: center; }
.cover-page img { vertical-align: middle; max-height: 98vh; width: auto; }
img { display: block; max-width: 100%; height: auto; margin: 0 auto; }
figure { margin: 1.5em 0; page-break-inside: avoid; break-inside: avoid; }
figure img { width: 100%; }
.infographic-image { max-width: 440px; }
.next { margin: 1.5em 0; border-top: 1px solid #43515a; padding-top: .8em; }
.next, .return { font-family: sans-serif; font-size: .88em; }
.return { display: block; padding: .25em 0; }
.notes li { margin-bottom: 1.3em; }
.sources-list a { overflow-wrap: anywhere; word-break: break-word; }
figcaption, .figure-open { padding: .5em 0 0; }
.figure-open { margin: 0 0 .3em; }
.sources-list { padding-left: 1.5em; }
.sources-list li { margin: .75em 0 1.2em; }
.sources-list section { margin: .3em 0; }
.source-meta { display: block; }
.reading-box-title { color: #b7c0c9; font-size: .86em; }
ol ol { padding-left: 1.5em; }
nav li { margin: .45em 0; }
.glossary dt { font-weight: bold; color: #f5f6f8; margin-top: 1em; }
.glossary dd { margin: .15em 0 .8em; }
`;

function prepareFigure(source) {
  if (XMLValidator.validate(source) !== true || /<!DOCTYPE|<!ENTITY|url\(|@import/iu.test(source)) throw new Error('Invalid standalone SVG');
  const tree = fromHtml(source, { fragment: true });
  assertPassiveTree(tree);
  function check(node) {
    if (node.type === 'element' && (!svgElements.has(node.tagName) ||
      ['href', 'src', 'xLinkHref'].some(key => Object.hasOwn(node.properties, key)))) {
      throw new Error(`Unexpected EPUB SVG element or reference: ${node.tagName}`);
    }
    node.children?.forEach(check);
  }
  check(tree);
  const title = plainText(source.match(/<title[^>]*>([\s\S]*?)<\/title>/u)?.[1] ?? '');
  const description = plainText(source.match(/<desc[^>]*>([\s\S]*?)<\/desc>/u)?.[1] ?? '');
  if (!title || !description) throw new Error('Missing EPUB SVG text alternative');
  const resolved = source
    .replace(/var\(--color-([a-z-]+)\)/gu, (_, name) => {
      if (!Object.hasOwn(palette, name)) throw new Error(`Unknown EPUB SVG colour: ${name}`);
      return palette[name];
    })
    .replaceAll('var(--font-read,system-ui,sans-serif)', 'sans-serif')
    .replace(/(<svg\b[^>]*?) style="[^"]*"/u, '$1');
  return { title, description, svg: sanitizeSvg(standaloneSvg(resolved), title) };
}

const articleFile = number => `chapter-${number}.xhtml`;
const articleAnchor = number => `article-${number}`;
const articleLink = number => `${articleFile(number)}#${articleAnchor(number)}`;
const digest = value => createHash('sha256').update(value).digest('hex');
const navList = entries => `<ol>${entries.map(entry =>
  `<li><a href="${xml(entry.href)}">${xml(entry.title)}</a>${entry.children?.length ? navList(entry.children) : ''}</li>`
).join('')}</ol>`;

export async function generateCubaGrabEpub(lang) {
  const book = cubaGrabEditions[lang];
  const copy = cubaGrabBookText[lang];
  if (!['fr', 'en'].includes(lang) || !book || !copy) throw new Error('Unsupported cuba-grab edition language');
  const tr = (fr, en) => lang === 'fr' ? fr : en;
  const collection = tr('posts', 'posts-en');
  const routes = new Map(book.chapters.map(chapter => [chapter.route, articleLink(chapter.number)]));
  const files = new Map();
  const manifest = [];
  const spine = [];
  const contents = [];
  const figures = [];
  const provenance = [];
  const citations = cubaGrabNotes.map(() => []);
  const ref = index => 'E' + String(index).padStart(2, '0');
  const chapterReferences = numbers => numbers.length ? ` <span class="chapter-links">[Ch. ${numbers.map(number =>
    `<a href="${articleLink(number)}" aria-label="${tr('Chapitre', 'Chapter')} ${number}">${number}</a>`
  ).join(', ')}]</span>` : '';
  function noteLinks(numbers, page, anchor) {
    return numbers.map(index => {
      const code = ref(index);
      citations[index - 1].push(`${page}.xhtml#${anchor}`);
      return ` <a class="chapter-links" href="notes.xhtml#${code}">[${code}]</a>`;
    }).join('');
  }
  function passage(page, id, [body, first = [], second = []]) {
    const [chapters, notes] = page === 'epilogue' ? [second, first] : [first, second];
    return `<p id="${id}">${xml(body)}${chapterReferences(chapters)}${noteLinks(notes, page, id)}</p>`;
  }
  const paragraphs = items => items.map(item => `<p>${xml(item)}</p>`).join('\n');
  const date = value => new Intl.DateTimeFormat(book.locale, { dateStyle: 'long', timeZone: 'Europe/Paris' }).format(new Date(value));

  function addXml(path, value) {
    const result = XMLValidator.validate(value);
    if (result !== true) throw new Error(`${path}: ${JSON.stringify(result)}`);
    files.set(path, value);
  }

  function register(id, path, type, properties = '') {
    manifest.push(`<item id="${xml(id)}" href="${xml(path)}" media-type="${xml(type)}"${properties ? ` properties="${xml(properties)}"` : ''} />`);
  }

  function media(id, type, name, bytes, properties) {
    const path = `media/${name}`;
    files.set(`EPUB/${path}`, bytes);
    register(id, path, type, properties);
  }

  function addPage(id, title, body, { type = 'bodymatter', label = title, children = [], linear = true } = {}) {
    const path = `text/${id}.xhtml`;
    let doc = xhtmlDocument(book, { title, body, bodyType: type });
    if (id === 'cover') doc = doc.replace('<body ', '<body class="cover-page" ');
    addXml(`EPUB/${path}`, doc);
    register(id, path, 'application/xhtml+xml');
    spine.push(`<itemref idref="${id}"${linear ? '' : ' linear="no"'} />`);
    if (label) contents.push({ title: label, href: path, children });
  }

  files.set('mimetype', 'application/epub+zip');
  addXml('META-INF/container.xml', '<?xml version="1.0" encoding="UTF-8"?><container xmlns="urn:oasis:names:tc:opendocument:xmlns:container" version="1.0"><rootfiles><rootfile full-path="EPUB/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>');
  files.set('EPUB/styles/stylesheet1.css', styles);
  register('styles', 'styles/stylesheet1.css', 'text/css');
  media('cover-image', 'image/jpeg', 'cover.jpg', readFileSync(join(root, 'public', book.cover)), 'cover-image');
  media('panorama', 'image/jpeg', 'panorama.jpg', readFileSync(join(root, 'public', book.panorama)));
  addPage('cover', tr('Couverture', 'Cover'), `<img src="../media/cover.jpg" alt="${xml(book.coverAlt)}" />`, { type: 'frontmatter cover', label: null });
  addPage('title_page', book.title, `<section class="titlepage" epub:type="titlepage"><p class="kicker">${tr('Éditions l0g', 'l0g publications')}</p><h1>${xml(book.title)}</h1><p class="subtitle">${xml(book.subtitle)}</p><p class="edition">${xml(date(book.date))} · ${tr('Édition française', 'English edition')}</p><img src="../media/panorama.jpg" alt="${xml(book.panoramaAlt)}" /></section>`, { type: 'frontmatter titlepage', label: null });
  spine.push('<itemref idref="contents" />');

  addPage('introduction', copy.introTitle, `<section id="introduction" epub:type="introduction"><p class="kicker">Introduction</p><h1>${xml(copy.introTitle)}</h1>${copy.intro.map((item, i) => passage('introduction', 'intro-' + i, item)).join('\n')}<p class="next"><a href="https://www.youtube.com/watch?v=b382fprvK4A&amp;t=6988s">${tr('Voir l’enquête de Maintenant Media dans La Chute', 'Watch the original Maintenant Media investigation on La Chute (in French)')}</a> · ${tr('29 décembre 2026', '29 December 2026')}</p></section>`, {
    type: 'frontmatter introduction', label: 'Introduction',
  });

  for (const chapter of book.chapters) {
    const file = `src/content/${collection}/${chapter.slug}.md`;
    const source = readFileSync(join(root, file), 'utf8');
    const { content, frontmatter: meta } = parseFrontmatter(source);
    if (meta.title !== chapter.articleTitle || meta.ogImage !== chapter.image || meta.draft || !meta.description) {
      throw new Error(`Cuba chapter metadata drift: ${chapter.slug}`);
    }
    const assets = [];
    const markdown = content.replace(/<svg\b[\s\S]*?<\/svg>/gu, raw => {
      const prepared = prepareFigure(raw);
      const index = assets.length;
      const figureId = `figure-${String(index + 1).padStart(2, '0')}`;
      const number = figures.length + 1;
      const name = `file${number}.svg`;
      const caption = tr('Ouvrir la planche', 'Open the figure page');
      media(`figure-image-${number}`, 'image/svg+xml', name, prepared.svg);
      assets.push(`<img src="../media/${name}" class="infographic-image" alt="${xml(prepared.description)}" /><p class="figure-open"><a href="figure-${number}.xhtml">${caption}</a></p>`);
      figures.push({
        title: prepared.title, description: prepared.description, image: name, number,
        href: `${articleFile(chapter.number)}#${figureId}`,
      });
      return `<div data-cuba-grab-figure="${index}"></div>`;
    });
    const reading = prepareReadingHtml(await renderOilMarkdown(markdown), routes, chapter.number);
    const bibliographyCount = [...reading.html.matchAll(/id="source-S\d\d"/gu)].length;
    if (assets.length !== (chapter.number <= 2 ? 3 : 2) || bibliographyCount !== bibliographyCounts[chapter.number - 1]) {
      throw new Error(`Cuba chapter assets or source counts drift: ${chapter.slug}`);
    }
    let article = reading.html.replace(/<div data-cuba-grab-figure="(\d+)"><\/div>/gu, (_, index) => assets[Number(index)]);
    if (article.includes('data-cuba-grab-figure') || !article.includes('id="figure-02"')) throw new Error('Unresolved chapter figures');
    // A one-tap route around the long bibliographies, with a way back from each source.
    const next = chapter.number < book.chapters.length
      ? [articleLink(chapter.number + 1), book.chapters[chapter.number].title]
      : ['conclusion.xhtml', copy.conclusionTitle];
    const skip = `<p class="next"><a href="${next[0]}">${tr('Poursuivre la lecture', 'Continue reading')} · ${xml(next[1])} →</a></p>`;
    const lastHeading = reading.headings.at(-1);
    const marker = `<h2 id="${lastHeading.id}">`;
    if (!article.includes(marker)) throw new Error('Chapter has no source heading');
    article = article.replace(marker, skip + marker);
    const refs = new Set();
    article = article.replace(/<a href="#(source-S\d\d)"/gu, (link, key) => {
      if (refs.has(key)) return link;
      refs.add(key);
      return `<a id="ref-${key}" href="#${key}"`;
    });
    article = article.replace(/<li\b[^>]*\bid="(source-S\d\d)"[^>]*>[\s\S]*?<\/li>/gu, (item, key) => refs.has(key)
      ? item.replace('</li>', `<a class="return" href="#ref-${key}">↩ ${tr('Retour à la première citation', 'Back to first citation')}</a></li>`)
      : item);
    const imageName = `chapter-${chapter.number}.jpg`;
    media(`chapter-image-${chapter.number}`, 'image/jpeg', imageName, readFileSync(join(root, 'public', chapter.image)));
    const online = `<a href="${site}${chapter.route}">${tr('Version en ligne', 'Online edition')}</a>`;
    const heading = `<p class="kicker">${chapter.number} · ${xml(chapter.theme)}</p><h1>${xml(chapter.title)}</h1><p class="chapter-dek">${xml(meta.description)}</p><p class="chapter-meta">${xml(date(meta.pubDate))} · ${online}</p>`;
    const visual = `<figure><img src="../media/${imageName}" alt="${xml(chapter.imageAlt)}" /></figure>`;
    const id = `chapter-${chapter.number}`;
    addPage(id, chapter.title, `<section id="${articleAnchor(chapter.number)}" epub:type="chapter">${heading}${visual}${article}${skip}</section>`, {
      type: 'bodymatter chapter',
      label: `${chapter.number}. ${chapter.title}`,
      children: reading.headings.map(item => ({ title: item.title, href: `text/${id}.xhtml#${item.id}` })),
    });
    provenance.push({ file, canonical: site + chapter.route, sha256: digest(source), references: bibliographyCount });
  }
  addPage('conclusion', copy.conclusionTitle, `<section id="conclusion" epub:type="conclusion"><p class="kicker">Conclusion</p><h1>${xml(copy.conclusionTitle)}</h1>${copy.conclusion.map((p, i) =>
    passage('conclusion', 'end-' + i, p)
  ).join('\n')}</section>`, { type: 'bodymatter conclusion', label: 'Conclusion' });

  const number = figures.length + 1;
  const graph = prepareFigure(cubaGuaranteesFigure(lang));
  const filename = `file${number}.svg`;
  media(`figure-image-${number}`, 'image/svg+xml', filename, graph.svg);
  figures.push({ title: graph.title, description: graph.description, image: filename, number, href: 'epilogue.xhtml#guarantees' });
  if (number !== book.figureCount) throw new Error('Cuba figure count drift');
  const figure = `<figure id="guarantees"><img class="infographic-image" src="../media/${filename}" alt="${xml(graph.description)}"/><figcaption>${tr(
    'Le plafond des garanties de SB Energy est compris dans les 118 milliards. Les montants susceptibles d’être versés dépendent des baux en vigueur et des défaillances prévues par les contrats.',
    'The $118 billion includes the SB Energy ceiling. Any payouts depend on which leases have started and whether a covered default occurs.',
  )}${noteLinks([14], 'epilogue', 'guarantees')}</figcaption></figure><p class="figure-open"><a href="figure-${number}.xhtml">${tr('Ouvrir la planche', 'Open the figure page')}</a></p>`;
  const epilogue = copy.parts.map(([title, items], i) =>
    `<h2 id="part-${i}">${xml(title)}</h2>` + items.map((item, j) =>
      passage('epilogue', `ep-${i}-${j}`, item) + (i === 2 && j === 2 ? figure : '')
    ).join('\n')
  ).join('\n');
  const epilogueLabel = tr('Épilogue', 'Epilogue');
  addPage('epilogue', copy.epilogueTitle,
    `<section epub:type="epilogue"><p class="kicker">${epilogueLabel}</p><h1>${xml(copy.epilogueTitle)}</h1>${epilogue}</section>`,
    { type: 'bodymatter epilogue', label: epilogueLabel + ' · ' + copy.epilogueTitle,
      children: copy.parts.map(([title], i) => ({ title, href: `text/epilogue.xhtml#part-${i}` })) });

  const notesTitle = tr('Pièces de la conclusion et de l’épilogue', 'Documents for the conclusion and epilogue');
  const notes = cubaGrabNotes.map(([fr, en, issued, link, frTitle, enTitle, frScope, enScope], i) => {
    const code = ref(i + 1);
    const target = Array.isArray(link) ? tr(...link) : link;
    if (new URL(target).protocol !== 'https:' || !citations[i].length) throw new Error('Invalid or unused note ' + code);
    const back = citations[i].map((href, j) => `<a href="${href}">${j + 1}</a>`).join(' · ');
    const issuer = [code, tr(fr, en), issued && date(issued)].filter(Boolean).join(' · ');
    return `<li id="${code}"><span class="source-meta">${xml(issuer)}</span><a href="${xml(target)}">${xml(tr(frTitle, enTitle))}</a><p>${xml(tr(frScope, enScope))}</p><span class="return">${tr('Retour au texte', 'Back to text')} ↩ ${back}</span></li>`;
  }).join('\n');
  addPage('notes', notesTitle, `<section><h1>${xml(notesTitle)}</h1><p>${tr('Documents consultés le 31 décembre 2026. Les renvois aux chapitres conduisent à leurs enquêtes et à leurs sources.', 'Documents consulted on 31 December 2026. Chapter links lead to the investigations and their sources.')}</p><ol class="notes">${notes}</ol></section>`, { type: 'backmatter' });

  addPage('glossary', copy.glossaryTitle, `<section epub:type="glossary"><h1>${xml(copy.glossaryTitle)}</h1><dl class="glossary">${copy.glossary.map(([name, definition, number]) =>
    `<dt>${xml(name)}</dt><dd>${xml(definition)}${chapterReferences([number])}</dd>`
  ).join('\n')}</dl></section>`, { type: 'backmatter glossary' });
  const figuresTitle = tr('Table des figures', 'List of figures');
  addPage('figures', figuresTitle, `<section><h1>${figuresTitle}</h1>${navList(figures)}</section>`, { type: 'backmatter' });

  const editionTitle = tr('À propos de cette édition', 'About this edition');
  addPage('colophon', editionTitle, `<section epub:type="colophon"><h1>${editionTitle}</h1>${paragraphs([
    tr('Éditions l0g, 31 décembre 2026. Première édition numérique. Les huit enquêtes du 30 décembre sont réunies dans l’ordre de leur publication, sous des titres courts. Les montants en dollars sont américains sauf mention contraire.',
      'l0g publications, 31 December 2026. First digital edition. The eight investigations of 30 December appear in their original order with shorter titles. Dollar amounts are in US currency unless otherwise stated.'),
    tr('Cette enquête prolonge le travail de Maintenant Media dans La Chute du 29 décembre. L’introduction, la conclusion, l’épilogue, la planche sur les garanties de NVIDIA et le lexique ont été conçus pour le livre.',
      'The reporting builds on the 29 December investigation by Maintenant Media on La Chute. The introduction, conclusion, epilogue, chart of NVIDIA’s guarantees and glossary are original to this edition.'),
    tr('Le texte, les figures et les notes se lisent hors ligne. Les liens externes nécessitent une connexion. La couverture et les illustrations évoquent les lieux et les enjeux des enquêtes. Les documents originaux figurent en référence.',
      'The text, figures and notes work offline. External links require a connection. The cover and illustrations evoke the places and stories in the book. Original records are listed in the sources.'),
  ])}<p><a href="${site}${book.path}">${tr('Page de l’édition et corrections', 'Edition page and corrections')}</a></p><p><a href="${licence}">Creative Commons Attribution 4.0 International</a> · l0g.fr</p></section>`, { type: 'backmatter colophon' });

  for (const figure of figures) {
    addPage(`figure-${figure.number}`, figure.title,
      `<section><h1>${xml(figure.title)}</h1><figure><img src="../media/${figure.image}" alt="${xml(figure.description)}" /></figure><p>${xml(figure.description)}</p><p><a href="${xml(figure.href)}">${tr('Revenir au chapitre', 'Back to the chapter')}</a></p></section>`,
      { type: 'backmatter', label: null, linear: false });
  }

  const navTitle = tr('Sommaire', 'Contents');
  const landmarks = `<nav epub:type="landmarks" hidden="hidden"><ol><li><a epub:type="cover" href="text/cover.xhtml">${tr('Couverture', 'Cover')}</a></li><li><a epub:type="bodymatter" href="text/chapter-1.xhtml">${tr('Premier chapitre', 'First chapter')}</a></li></ol></nav>`;
  addXml('EPUB/nav.xhtml', xhtmlDocument(book, { title: navTitle, bodyType: 'frontmatter', body:
    `<nav epub:type="toc" id="toc"><h1>${navTitle}</h1>${navList(contents)}</nav>${landmarks}`,
  }).replace('../styles/stylesheet1.css', 'styles/stylesheet1.css'));
  register('contents', 'nav.xhtml', 'application/xhtml+xml', 'nav');
  files.set('EPUB/provenance.json', JSON.stringify({ edition: site + book.path, lang, chapters: provenance }, null, 2) + '\n');
  register('provenance', 'provenance.json', 'application/json');
  addXml('EPUB/content.opf', `<?xml version="1.0" encoding="UTF-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="book-id" xml:lang="${lang}">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="book-id">${site}${book.path}</dc:identifier>
    <dc:title>${xml(book.title)}</dc:title>
    <dc:language>${lang}</dc:language>
    <dc:creator>l0g</dc:creator><dc:publisher>l0g.fr</dc:publisher>
    <dc:date>${book.date}</dc:date><dc:description>${xml(book.description)}</dc:description>
    <dc:rights>Creative Commons Attribution 4.0 International</dc:rights>
    <dc:source>${site}${book.path}</dc:source>
    <meta property="dcterms:modified">${book.modified}</meta>
    <meta property="schema:accessMode">textual</meta><meta property="schema:accessMode">visual</meta>
    <meta property="schema:accessibilityFeature">alternativeText</meta>
    <meta property="schema:accessibilityFeature">tableOfContents</meta>
    <meta property="schema:accessibilityFeature">readingOrder</meta>
  </metadata>
  <manifest>${manifest.join('\n')}</manifest>
  <spine>${spine.join('\n')}</spine>
</package>\n`);
  for (const [file, value] of files) {
    const path = join(root, 'src/epub', book.directory, file);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, value);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  for (const lang of ['fr', 'en']) await generateCubaGrabEpub(lang);
}
