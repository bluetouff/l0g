import { getCollection } from 'astro:content';
import { buildDiscoveryCatalog } from '../../../../lib/reading-discovery.ts';

export async function GET() {
  const [posts, originals] = await Promise.all([
    getCollection('postsEn', ({ data }) => !data.draft),
    getCollection('posts', ({ data }) => !data.draft),
  ]);
  return Response.json({ version: 1, entries: buildDiscoveryCatalog(posts, 'en', originals) });
}
