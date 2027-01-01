import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import sharp from 'sharp';
import { readArticleIllustration } from '../../../lib/article-social.mjs';
import { archivePages } from '../../../lib/analysis-archives.ts';
import { sortPostsByPublicationDate } from '../../../lib/content-order.mjs';

export async function getStaticPaths() {
  const sources = new Map<string, number>();
  for (const lang of ['fr', 'en'] as const) {
    const posts = await getCollection(lang === 'fr' ? 'posts' : 'postsEn', p => !p.data.draft);
    const pages = archivePages(sortPostsByPublicationDate(posts), lang, lang === 'fr' ? 10 : 20);
    for (const { related, images } of pages.slice(lang === 'fr' ? 1 : 0)) {
      if (related?.art) sources.set(related.art, 640);
      for (const file of images) if (!sources.has(file)) sources.set(file, 240);
    }
  }
  return [...sources].map(([name, width]) => ({ params: { name }, props: { name, width } }));
}

export const GET: APIRoute = async ({ props }) => {
  const source = readArticleIllustration('/illustrations/news/' + props.name);
  const bytes = await sharp(source).resize({ width: props.width, withoutEnlargement: true }).webp({ quality: 78 }).toBuffer();
  return new Response(new Uint8Array(bytes), { headers: { 'Content-Type': 'image/webp' } });
};
