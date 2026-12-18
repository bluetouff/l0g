import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { load, JSON_SCHEMA } from 'js-yaml';
import sharp from 'sharp';
import { fromHtml } from 'hast-util-from-html';
import { organizationEntity, SITE_URL } from '../src/config/entities.ts';

function elementsIn(node) {
  return [...(node.type === 'element' ? [node] : []), ...(node.children ?? []).flatMap(elementsIn)];
}
import { articleSocialCard } from '../src/lib/article-social.mjs';

const origin = SITE_URL;
const imageUrl = image => typeof image === 'string' ? image : image?.contentUrl ?? image?.url;

export function validateArticleIdentity(elements, expected) {
  const graph = elements.filter(element => element.tagName === 'script' && element.properties.type === 'application/ld+json')
    .flatMap(element => { const json = JSON.parse(element.children.map(child => child.value ?? '').join('')); return json['@graph'] ?? [json]; });
  const article = graph.find(item => item['@type'] === 'NewsArticle');
  const canonical = elements.filter(element => element.tagName === 'link' && element.properties.rel?.includes('canonical'));
  const og = elements.filter(element => element.tagName === 'meta' && element.properties.property === 'og:url');
  if (canonical.length !== 1 || canonical[0].properties.href !== expected || og.length !== 1 || og[0].properties.content !== expected) {
    throw new Error(`Article SEO: inconsistent canonical or og:url (${expected}).`);
  }
  const blocked = elements.some(element => element.tagName === 'meta' && ['robots', 'googlebot'].includes(element.properties.name) && /\bnoindex\b/iu.test(element.properties.content ?? ''));
  if (blocked || !article || article.url !== expected || article.mainEntityOfPage?.['@id'] !== expected ||
      article.publisher?.['@id'] !== organizationEntity['@id'] || article.publisher?.name !== organizationEntity.name ||
      article.publisher?.logo !== organizationEntity.logo) {
    throw new Error(`Article SEO: inconsistent indexability or publisher (${expected}).`);
  }
  const x = elements.filter(element => element.tagName === 'a' && /^https:\/\/(?:twitter|x)\.com\/intent\/tweet\?/u.test(element.properties.href ?? ''));
  if (x.length !== 1 || new URL(x[0].properties.href).searchParams.get('url') !== expected) {
    throw new Error(`Article SEO: X must share the original URL (${expected}).`);
  }
  return article;
}

/** Fail closed on stale cards, mismatched languages, altered heroes or broken metadata. */
export async function auditArticleSocial(root = process.cwd()) {
  let count = 0, totalBytes = 0, largest = 0, identityChecks = 0;
  const alternateByUrl = new Map();
  await fs.access(path.join(root, 'dist', new URL(organizationEntity.logo).pathname));
  for (const [collection, lang, prefix] of [['posts', 'fr', 'posts'], ['posts-en', 'en', 'en/analysis']]) {
    for (const file of (await fs.readdir(path.join(root, 'src/content', collection))).filter(name => /\.mdx?$/u.test(name))) {
      const source = await fs.readFile(path.join(root, 'src/content', collection, file), 'utf8');
      const data = load(source.match(/^---\r?\n([\s\S]*?)\r?\n---/u)?.[1] ?? '', { schema: JSON_SCHEMA });
      const slug = file.replace(/\.mdx?$/u, '');
      if (data.draft) continue;
      const html = await fs.readFile(path.join(root, 'dist', prefix, slug, 'index.html'), 'utf8');
      const elements = elementsIn(fromHtml(html));
      const url = `${origin}/${prefix}/${slug}/`;
      const article = validateArticleIdentity(elements, url);
      if (article.inLanguage !== lang || Date.parse(article.datePublished) !== Date.parse(data.pubDate)) {
        throw new Error(`Article SEO: inconsistent publication date or language (${url}).`);
      }
      const links = elements.filter(element => element.tagName === 'link' && element.properties.rel?.includes('alternate') && element.properties.hrefLang);
      const alternate = new Map(links.map(element => [element.properties.hrefLang, element.properties.href]));
      if (alternate.size !== links.length || alternate.get(lang) !== url) {
        throw new Error(`Article SEO: invalid hreflang declarations (${url}).`);
      }
      alternateByUrl.set(url, { lang, alternate });
      identityChecks++;
      const card = articleSocialCard({ id: slug, data }, lang, { publicDirectory: path.join(root, 'public') });
      if (!card) continue;
      for (const [key, value] of [['og:image', origin + card.image], ['twitter:image', origin + card.image], ['og:image:alt', card.alt], ['twitter:image:alt', card.alt]]) {
        const metas = elements.filter(element => element.tagName === 'meta' && (element.properties.property ?? element.properties.name) === key);
        if (metas.length !== 1 || metas[0].properties.content !== value) throw new Error(`Article OG: stale or mismatched ${key} (${lang}/${slug}).`);
      }
      const hero = elements.find(element => element.tagName === 'img' && Object.hasOwn(element.properties, 'dataArticleImage'));
      if (!hero || new URL(hero.properties.src, origin).href !== origin + data.ogImage) throw new Error(`Article OG: original illustration changed (${lang}/${slug}).`);
      const images = Array.isArray(article?.image) ? article.image.map(imageUrl) : [imageUrl(article?.image)];
      if (images[0] !== origin + data.ogImage || !images.includes(origin + card.image)) throw new Error(`Article OG: inconsistent structured images (${lang}/${slug}).`);
      const bytes = await fs.readFile(path.join(root, 'dist', card.image));
      const meta = await sharp(bytes, { failOn: 'warning', limitInputPixels: 1200 * 630 }).metadata();
      if (meta.format !== 'jpeg' || meta.width !== 1200 || meta.height !== 630 || bytes.length > 400_000) throw new Error(`Article OG: invalid image budget (${lang}/${slug}).`);
      totalBytes += bytes.length; largest = Math.max(largest, bytes.length); count++;
    }
  }
  for (const [url, { lang, alternate }] of alternateByUrl) {
    const other = lang === 'fr' ? 'en' : 'fr';
    const target = alternate.get(other);
    if (target && alternateByUrl.get(target)?.alternate.get(lang) !== url) {
      throw new Error(`Article SEO: non-reciprocal hreflang (${url}).`);
    }
  }
  console.log(`Article SEO OK: ${identityChecks} original URLs and publisher identities.`);
  console.log(`Article OG OK: ${count} bilingual cards; ${(totalBytes / 1_000_000).toFixed(1)} MB; largest ${largest} bytes; original heroes preserved.`);
  return { count, totalBytes, largest };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) await auditArticleSocial();
