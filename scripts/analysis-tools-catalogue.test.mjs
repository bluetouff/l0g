import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import * as yaml from 'js-yaml';
import { analysisTools } from '../src/config/analysis-tools.ts';
import { scanHtmlElements } from '../src/lib/html-utils.ts';
import { discoveryTool } from '../src/lib/reading-discovery.ts';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const frontmatter = path => yaml.load(read(path).split('---')[1]);

function sourcePath(href, language, placement = 'article') {
  assert.ok(placement === 'article' || placement === 'guide', placement);
  const url = new URL(href, 'https://l0g.fr');
  assert.equal(url.origin, 'https://l0g.fr');
  assert.equal(url.search, '');
  const guide = placement === 'guide';
  const prefix = guide
    ? (language === 'fr' ? '/guides/' : '/en/guides/')
    : (language === 'fr' ? '/posts/' : '/en/analysis/');
  assert.ok(url.pathname.startsWith(prefix));
  const slug = url.pathname.slice(prefix.length).replace(/\/$/, '');
  assert.match(slug, /^[a-z0-9-]+$/);
  const base = `src/content/${guide ? 'guides' : 'posts'}${language === 'en' ? '-en' : ''}/${slug}`;
  const path = ['mdx', 'md'].map(extension => `${base}.${extension}`).find(path => existsSync(new URL(`../${path}`, import.meta.url)));
  assert.ok(path, `${href}: ${placement} not found`);
  return { path, slug, hash: url.hash.slice(1) };
}

test('the catalogue has unique identities and valid local standalone routes', () => {
  assert.equal(new Set(analysisTools.map(tool => tool.id)).size, analysisTools.length);
  for (const tool of analysisTools) {
    if (tool.artwork !== undefined) {
      assert.match(tool.artwork, /^\/illustrations\/news\/[a-z0-9-]+\.(?:jpg|webp|png)$/);
      assert.ok(existsSync(new URL(`../public${tool.artwork}`, import.meta.url)), tool.artwork);
    }
    for (const language of ['fr', 'en']) {
      const copy = tool[language];
      for (const field of ['title', 'question', 'description']) assert.ok(copy[field]?.trim(), `${tool.id}/${language}/${field}`);
      if (tool.placement === 'article' || tool.placement === 'guide') continue;
      const url = new URL(copy.href, 'https://l0g.fr');
      assert.equal(url.origin, 'https://l0g.fr');
      if (existsSync(new URL(`../src/pages${url.pathname.replace(/\/$/, '')}.astro`, import.meta.url))) continue;
      assert.match(copy.href, language === 'fr' ? /^\/outils\/[a-z0-9-]+\/$/ : /^\/en\/tools\/[a-z0-9-]+\/$/);
      assert.ok(existsSync(new URL(`../public${copy.href}index.html`, import.meta.url)), copy.href);
    }
  }
});

test('standalone HTML calculators share assets, inputs, CSP and paired article links', () => {
  const calculators = analysisTools.filter(tool => tool.placement === undefined && existsSync(new URL(`../public${tool.fr.href}index.html`, import.meta.url)));
  assert.ok(calculators.length >= 4);
  for (const tool of calculators) {
    const french = sourcePath(tool.fr.articleHref, 'fr');
    const english = sourcePath(tool.en.articleHref, 'en');
    assert.equal(frontmatter(english.path).sourceArticle, french.slug, tool.id);
    const versions = [french, english].map((article, index) => {
      const lang = index === 0 ? 'fr' : 'en';
      const href = tool[lang].href;
      const url = new URL(href, 'https://l0g.fr');
      const html = scanHtmlElements(read(`public${href}index.html`));
      const tags = name => html.filter(el => el.name === name).map(el => el.attributes);
      assert.equal(tags('html')[0].get('lang'), lang, href);
      assert.equal(tags('link').find(el => el.get('rel') === 'canonical')?.get('href'), url.href, href);
      for (const locale of ['fr', 'en']) {
        const alternate = tags('link').find(el => el.get('rel') === 'alternate' && el.get('hreflang') === locale);
        assert.equal(alternate?.get('href'), 'https://l0g.fr' + tool[locale].href, href);
      }
      assert.ok(read(article.path).includes(href), href);
      const policy = tags('meta').find(el => el.get('http-equiv') === 'Content-Security-Policy')?.get('content');
      assert.match(policy, /script-src-attr 'none'/, href);
      assert.match(policy, tool.id === 'aluminium-scrap' ? /connect-src 'self';/ : /connect-src 'none';/, href);
      const scripts = tags('script').map(el => el.get('src'));
      const styles = tags('link').filter(el => el.get('rel') === 'stylesheet').map(el => el.get('href'));
      const assets = [...scripts, ...styles].map(path => {
        assert.ok(path);
        const asset = new URL(path, url);
        assert.equal(asset.origin, url.origin);
        assert.ok(existsSync(new URL(`../public${asset.pathname}`, import.meta.url)), path);
        return asset.href;
      });
      const inputs = tags('input').map(el => ['id', 'name', 'min', 'max', 'step', 'value'].map(attr => el.get(attr)));
      return { inputs, assets, policy };
    });
    assert.deepEqual(versions[0], versions[1], tool.id);
  }
});

test('the three bilingual experiments open their own anchors from the catalogue and reading links', () => {
  for (const [id, placement, component] of [
    ['angle-mort-gaz', 'article', 'GasExperiment'],
    ['angle-mort-yen', 'guide', 'YenExperiment'],
    ['angle-mort-ia', 'article', 'CreditExperiment'],
  ]) {
    const tool = analysisTools.find(item => item.id === id);
    assert.equal(tool?.placement, placement, id);
    assert.equal(tool.embeddedComponent, component, id);
    for (const language of ['fr', 'en']) {
      const { articleHref, href } = tool[language];
      assert.equal(href, `${articleHref}#${id}`);
      assert.equal(discoveryTool(articleHref, language), href);
    }
  }
});

test('embedded tools link to published FR/EN counterparts that render the same component', () => {
  for (const tool of analysisTools.filter(tool => tool.placement !== undefined)) {
    const french = sourcePath(tool.fr.articleHref, 'fr', tool.placement);
    const english = sourcePath(tool.en.articleHref, 'en', tool.placement);
    const sourceField = tool.placement === 'guide' ? 'sourceGuide' : 'sourceArticle';
    assert.equal(frontmatter(english.path)[sourceField], french.slug, tool.id);
    assert.notEqual(frontmatter(french.path).draft, true, tool.id);
    assert.notEqual(frontmatter(english.path).draft, true, tool.id);
    assert.equal(tool.modelHref, undefined, `${tool.id}: do not invent a standalone model endpoint`);
    for (const [language, article] of [['fr', french], ['en', english]]) {
      const source = read(article.path);
      assert.match(source, new RegExp(`<${tool.embeddedComponent}\\s[^>]*lang=["']${language}["']`), `${tool.id}: component locale`);
      const target = sourcePath(tool[language].href, language, tool.placement);
      assert.equal(article.hash, '', tool.id);
      assert.equal(target.slug, article.slug);
      assert.ok(target.hash && !target.hash.startsWith('source-'), `${tool.id}: direct tool anchor missing`);
      const component = read(`src/components/${tool.embeddedComponent}.astro`);
      if (tool.id.startsWith('angle-mort-')) {
        assert.ok(component.includes(`id="${target.hash}"`), `${tool.id}: stable anchor missing`);
      }
      const literal = target.hash.replace(`-${language}`, '-${lang}');
      // Components either expose a stable root, a generated title, or the
      // medicine renderer's explicit title. The rendered internal-link audit
      // checks the final HTML after the build as well.
      if (tool.embeddedComponent === 'MedicineSupplyLab') {
        assert.match(read('src/lib/medicineSupplyView.mjs'), /id=`medicine-lab-\$\{lang\}`/);
        assert.match(read('src/lib/medicineSupplyView.mjs'), /id="\$\{id\}-title"/);
      } else {
        const prefix = literal.replace(/-title$/, '');
        assert.ok(component.includes(`id="${target.hash}"`) || component.includes(literal) || component.includes(literal.replace('-embed', '-${mode}')) || component.includes(prefix.replace('${lang}', "'+lang")) || (component.includes(prefix) && component.includes('id={`${id}-title`}')) || (component.includes(prefix) && component.includes('id={id}')), `${tool.id}: unknown component anchor ${target.hash}`);
      }
    }
  }
});

test('the bilingual atlas covers each tool once and provides local artwork and working shortcuts', async () => {
  const { toolTopics, quickTools, toolById, coverUrl, thumbnailUrl } = await import('../src/config/tool-topics.ts');
  const ids = toolTopics.flatMap(topic => topic.ids);
  assert.deepEqual([...ids].sort(), analysisTools.map(tool => tool.id).sort());
  assert.equal(new Set(toolTopics.map(topic => topic.id)).size, toolTopics.length);
  assert.equal(new Set(quickTools).size, quickTools.length);
  assert.ok(quickTools.every(id => ids.includes(id)));
  const paths = [...ids.map(thumbnailUrl), ...toolTopics.map(topic => coverUrl(topic.id))];
  assert.equal(new Set(paths).size, paths.length);
  for (const path of paths) assert.match(path, /^\/illustrations\/tools\/[a-z0-9-]+\.webp$/);
  for (const topic of toolTopics) {
    assert.ok(topic.fr && topic.en && topic.ids.length > 0);
    assert.ok(!['all', 'saved', 'atlas'].includes(topic.id));
    assert.match(topic.cover, /^[a-z0-9-]+$/);
    assert.ok(existsSync(new URL('../public/illustrations/news/' + topic.cover + '.jpg', import.meta.url)));
    assert.deepEqual(topic.ids.map(toolById).map(tool => tool.id), topic.ids);
  }
  assert.throws(() => toolById('__proto__'), /Unknown catalogue tool/);
});

test('the catalogue keeps its direct links without JS and filters locally', () => {
  const card = read('src/components/AnalysisToolCard.astro');
  const view = read('src/components/AnalysisToolsCatalogue.astro');
  const client = read('src/scripts/tool-catalogue.ts');
  assert.match(card, /<a [^>]*href=\{copy.href\}/);
  assert.match(card, /href=\{copy.articleHref\}/);
  assert.match(view, /href=\{'#tools-' \+ id\}/);
  assert.match(view, /id=\{'tools-' \+ topic.id\}/);
  assert.doesNotMatch(client, /innerHTML|insertAdjacentHTML|fetch\(|localStorage|eval\(/);
});
