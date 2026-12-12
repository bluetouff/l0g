import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import * as yaml from 'js-yaml';
import { analysisTools } from '../src/config/analysis-tools.ts';
import { scanHtmlElements } from '../src/lib/html-utils.ts';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const frontmatter = path => yaml.load(read(path).split('---')[1]);

function articlePath(href, language) {
  const url = new URL(href, 'https://l0g.fr');
  assert.equal(url.origin, 'https://l0g.fr');
  assert.equal(url.search, '');
  const prefix = language === 'fr' ? '/posts/' : '/en/analysis/';
  assert.ok(url.pathname.startsWith(prefix));
  const slug = url.pathname.slice(prefix.length).replace(/\/$/, '');
  assert.match(slug, /^[a-z0-9-]+$/);
  const base = `src/content/${language === 'fr' ? 'posts' : 'posts-en'}/${slug}`;
  const path = ['mdx', 'md'].map(extension => `${base}.${extension}`).find(path => existsSync(new URL(`../${path}`, import.meta.url)));
  assert.ok(path, `${href}: article not found`);
  return { path, slug, hash: url.hash.slice(1) };
}

test('the catalogue has unique identities and valid local standalone routes', () => {
  assert.equal(new Set(analysisTools.map(tool => tool.id)).size, analysisTools.length);
  for (const tool of analysisTools) {
    for (const language of ['fr', 'en']) {
      const copy = tool[language];
      for (const field of ['title', 'question', 'description']) assert.ok(copy[field]?.trim(), `${tool.id}/${language}/${field}`);
      if (tool.placement === 'article') continue;
      const url = new URL(copy.href, 'https://l0g.fr');
      assert.equal(url.origin, 'https://l0g.fr');
      if (existsSync(new URL(`../src/pages${url.pathname.replace(/\/$/, '')}.astro`, import.meta.url))) continue;
      assert.match(copy.href, language === 'fr' ? /^\/outils\/[a-z0-9-]+\/$/ : /^\/en\/tools\/[a-z0-9-]+\/$/);
      assert.ok(existsSync(new URL(`../public${copy.href}index.html`, import.meta.url)), copy.href);
    }
  }
});

test('standalone HTML calculators share assets, inputs, CSP and paired article links', () => {
  const calculators = analysisTools.filter(tool => tool.placement !== 'article' && existsSync(new URL(`../public${tool.fr.href}index.html`, import.meta.url)));
  assert.ok(calculators.length >= 4);
  for (const tool of calculators) {
    const french = articlePath(tool.fr.articleHref, 'fr');
    const english = articlePath(tool.en.articleHref, 'en');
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

test('embedded tools link to published FR/EN counterparts that render the same component', () => {
  for (const tool of analysisTools.filter(tool => tool.placement === 'article')) {
    const french = articlePath(tool.fr.articleHref, 'fr');
    const english = articlePath(tool.en.articleHref, 'en');
    assert.equal(frontmatter(english.path).sourceArticle, french.slug, tool.id);
    assert.notEqual(frontmatter(french.path).draft, true, tool.id);
    assert.notEqual(frontmatter(english.path).draft, true, tool.id);
    assert.equal(tool.modelHref, undefined, `${tool.id}: do not invent a standalone model endpoint`);
    for (const [language, article] of [['fr', french], ['en', english]]) {
      const source = read(article.path);
      assert.match(source, new RegExp(`<${tool.embeddedComponent}\\s[^>]*lang=["']${language}["']`), `${tool.id}: component locale`);
      const target = articlePath(tool[language].href, language);
      assert.equal(target.slug, article.slug);
      assert.ok(target.hash && !target.hash.startsWith('source-'), `${tool.id}: direct tool anchor missing`);
      const component = read(`src/components/${tool.embeddedComponent}.astro`);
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
