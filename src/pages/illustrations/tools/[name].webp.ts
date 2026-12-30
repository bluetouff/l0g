import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import sharp from 'sharp';
import { readArticleIllustration } from '../../../lib/article-social.mjs';
import { analysisTools } from '../../../config/analysis-tools.ts';
import { toolTopics } from '../../../config/tool-topics.ts';

// Only the original artwork is tracked. Both editions share the same small derivatives.
const illustrations = new Map([
  ['crisis-replay', '/illustrations/crisis-replay/gilts-960.webp'],
  ['us-treasury-auctions', '/illustrations/news/treasury-seven-year-reopenings-v1.jpg'],
  ['thermal-discharge-thresholds', '/illustrations/news/power-plant-cooling-drought-v1.jpg'],
  ['wet-megawatt-counter', '/illustrations/news/adequacy-model-pumped-storage-v1.jpg'],
  ['danube-centimetre-value', '/illustrations/news/el-nino-water-dependencies-v1.jpg'],
  ['digital-euro-cost', '/illustrations/news/stablecoin-dollar-redemption-2026-v1.jpg'],
]);

export async function getStaticPaths() {
  const posts = await getCollection('posts', post => !post.data.draft);
  const artwork = new Map(posts.map(post => ['/posts/' + post.id + '/', post.data.ogImage]));
  return [
    ...toolTopics.map(topic => ({
      params: { name: 'topic-' + topic.id },
      props: { source: '/illustrations/news/' + topic.cover + '.jpg', width: 720 },
    })),
    ...analysisTools.map(tool => ({
      params: { name: tool.id },
      props: { source: tool.artwork ?? illustrations.get(tool.id) ?? artwork.get(tool.fr.articleHref), width: 224 },
    })),
  ];
}

export const GET: APIRoute = async ({ props, params }) => {
  const { source, width } = props;
  if (typeof source !== 'string' || !/^\/illustrations\/(news|crisis-replay)\/[a-z0-9-]+\.(jpg|webp|png)$/.test(source)) {
    throw new Error('Missing or invalid catalogue artwork for ' + params.name);
  }
  const image = source === '/illustrations/crisis-replay/gilts-960.webp'
    ? 'public/illustrations/crisis-replay/gilts-960.webp'
    : readArticleIllustration(source);
  const bytes = await sharp(image).resize({ width, withoutEnlargement: true }).webp({ quality: 83 }).toBuffer();
  return new Response(new Uint8Array(bytes), { headers: { 'Content-Type': 'image/webp' } });
};
