import type { APIRoute } from 'astro';
import { topics, comparisons, exercises } from '../../../config/glossary-library.ts';
import sharp from 'sharp';
import { guideCategories, guidePaths, subjectCovers } from '../../../config/guide-library.ts';
import { readArticleIllustration } from '../../../lib/article-social.mjs';

export function getStaticPaths() {
  const covers = new Set([...guideCategories, ...guidePaths].map(item => item.cover).filter(Boolean));
  for (const item of [...topics, ...exercises]) covers.add(item.cover);
  for (const pair of comparisons) for (const name of pair.covers) covers.add(name);
  for (const name of subjectCovers.values()) covers.add(name);
  return [...covers].map(name => ({ params: { name }, props: { name } }));
}

export const GET: APIRoute = async ({ props }) => {
  const source = readArticleIllustration('/illustrations/news/' + props.name + '.jpg');
  const bytes = await sharp(source).resize({ width: 640, withoutEnlargement: true }).webp({ quality: 83 }).toBuffer();
  return new Response(new Uint8Array(bytes), { headers: { 'Content-Type': 'image/webp' } });
};
