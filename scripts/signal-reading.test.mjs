import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { fromHtml } from 'hast-util-from-html';
import { methodologyPages } from '../src/config/methodology.ts';
import { methodologyPagesEn } from '../src/config/methodology-en.ts';
import { SIGNAL_KEYS, riskSignalMeta } from '../src/config/risk-signals.ts';
import { signalReading } from '../src/config/signal-reading.ts';

function elements(root) {
  const result = [];
  function visit(node) {
    if (node.type === 'element') result.push(node);
    node.children?.forEach(visit);
  }
  visit(root);
  return result;
}

function unique(nodes, match, description) {
  const found = nodes.filter(match);
  assert.equal(found.length, 1, description);
  return found[0];
}

function pagePair(fr, en) {
  const paths = { fr: fr.split('#')[0], en: en.split('#')[0] };
  function page(lang) {
    const path = paths[lang];
    const nodes = elements(fromHtml(readFileSync(`dist${path}index.html`, 'utf8')));
    unique(nodes, n => n.tagName === 'html' && n.properties.lang === lang, path);
    for (const [locale, target] of Object.entries(paths)) {
      const alternate = unique(nodes, n => n.tagName === 'link' && n.properties.rel?.includes('alternate')
        && n.properties.hrefLang === locale, `${path} hreflang ${locale}`);
      assert.equal(alternate.properties.href, `https://l0g.fr${target}`, path);
    }
    return nodes;
  }
  return { fr: page('fr'), en: page('en') };
}

function chapter(nodes, href) {
  const id = decodeURIComponent(new URL(href, 'https://l0g.fr').hash.slice(1));
  assert.ok(id, href);
  const title = unique(nodes, n => n.properties.id === id, href);
  const body = unique(nodes, n => n.properties.id === 'guide-content', href);
  const children = body.children.filter(n => n.type === 'element');
  const start = children.indexOf(title);
  assert.ok(start >= 0 && title.tagName === 'h2', href);
  const end = children.findIndex((n, i) => i > start && n.tagName === 'h2');
  return children.slice(start + 1, end === -1 ? undefined : end);
}

function links(root) {
  return elements(root).filter(n => n.tagName === 'a').map(n => decodeURI(n.properties.href));
}

for (const key of SIGNAL_KEYS) {
  test(`Bilingual series and guide links for ${key}`, () => {
    const { fr, en } = signalReading[key];
    const path = `/series/${riskSignalMeta[key].identity.slug}/`;
    const series = pagePair(path, '/en' + path);
    const guides = pagePair(fr.guide.href, en.guide.href);
    pagePair(fr.analysis.href, en.analysis.href);

    for (const [lang, { guide, analysis }] of Object.entries({ fr, en })) {
      const nav = unique(series[lang], n => n.tagName === 'nav' && n.properties.className?.includes('signal-reading'), path);
      const name = nav.properties.ariaLabelledBy?.[0];
      assert.ok(name, path);
      unique(elements(nav), n => n.tagName === 'h2' && n.properties.id === name, path);
      assert.deepEqual(links(nav), [guide.href, analysis.href]);
      const aside = unique(chapter(guides[lang], guide.href), n => n.tagName === 'aside'
        && n.properties.className?.includes('guide-signal'), guide.href);
      assert.deepEqual(links(aside), [lang === 'en' ? '/en' + path : path]);
    }
  });
}

const readingPairs = [
  [
    ['/posts/or-argentin-londres-couverture-bcra/', '/guides/lire-le-marche-de-l-or/#où-se-forme-le-prix--londres-et-le-comex'],
    ['/en/analysis/argentina-gold-london-hedge-bcra/', '/en/guides/read-gold-market/#where-price-is-formed-london-and-comex'],
  ],
  [
    ['/posts/dette-francaise-hedge-funds-repo-mars-2026/', '/guides/comprendre-les-appels-de-marge-et-le-collateral/#construire-un-échéancier-de-liquidité-utilisable'],
    ['/en/analysis/french-government-bonds-hedge-funds-repo-march-2026/', '/en/guides/understand-margin-calls-and-collateral/#build-a-usable-liquidity-schedule'],
  ],
  [
    ['/posts/hedge-funds-basis-trade-crise-dette-americaine/', '/guides/lire-le-marche-du-repo-sofr/#la-construction-du-sofr'],
    ['/en/analysis/hedge-funds-basis-trade-us-treasury-market-risk/', '/en/guides/read-repo-market-sofr/#how-sofr-is-built'],
  ],
];

for (const [[articleFr, guideFr], [articleEn, guideEn]] of readingPairs) {
  test(`Analysis to guide chapters in both languages for ${articleFr}`, () => {
    const articles = pagePair(articleFr, articleEn);
    const guides = pagePair(guideFr, guideEn);
    for (const [lang, href] of Object.entries({ fr: guideFr, en: guideEn })) {
      const body = unique(articles[lang], n => 'dataReadingBody' in n.properties, href);
      assert.equal(links(body).filter(link => link === href).length, 1, href);
      chapter(guides[lang], href);
    }
  });
}

test('A renamed chapter, a duplicate ID or a match outside the guide cannot satisfy a deep link', () => {
  const href = '/guides/exemple/#march%C3%A9';
  const page = body => elements(fromHtml(`<div id="guide-content">${body}</div><h2 id="autre"></h2>`));
  assert.equal(chapter(page('<h2 id="marché"></h2><p></p><h2></h2>'), href).length, 1);
  assert.throws(() => chapter(page('<h2 id="prix"></h2>'), href), assert.AssertionError);
  assert.throws(() => chapter(page('<h2 id="marché"></h2><p id="marché"></p>'), href), assert.AssertionError);
  assert.throws(() => chapter(page(''), '#autre'), assert.AssertionError);
});

test('The yen carry guides show the three published weights and point to the matching method', () => {
  const guides = pagePair('/guides/lire-le-carry-trade/', '/en/guides/read-the-carry-trade/');
  for (const [lang, pages] of Object.entries({ fr: methodologyPages, en: methodologyPagesEn })) {
    const method = pages.find(page => page.slug === 'yen-carry');
    const weights = Array.from(method.formula.matchAll(/(0\.\d+) [x×] /g), m => Number(m[1]) * 100);
    assert.deepEqual(weights, [45, 35, 20], lang);
    const href = lang === 'fr' ? '/methodologie/yen-carry/' : '/en/methodology/yen-carry/';
    const figure = unique(guides[lang], n => n.tagName === 'figure' && links(n).includes(href), href);
    const rows = elements(figure).filter(n => n.properties.className?.includes('gf-bar-row'));
    assert.equal(rows.length, weights.length, href);
    rows.forEach((row, i) => {
      const nodes = elements(row);
      const label = unique(nodes, n => n.tagName === 'b', href);
      assert.equal(label.children[0]?.value?.replace(/\s/g, ''), String(weights[i]) + '%', href);
      const meter = unique(nodes, n => n.properties.className?.includes('gf-meter'), href);
      const bar = unique(meter.children, n => n.type === 'element', href);
      const width = bar.properties.style?.match(/(?:^|;)\s*--gf-width:\s*(\d+)%(?:;|$)/);
      assert.equal(Number(width?.[1]), weights[i], href);
    });
  }
});
