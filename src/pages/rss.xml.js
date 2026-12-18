import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { PUBLICATION_NAME } from '../config/entities.ts';

export async function GET(context) {
  const posts = (await getCollection('posts', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime()
  );

  return rss({
    title: PUBLICATION_NAME,
    description: 'Macro, crypto, finance — analyses et signaux faibles. Par Bluetouff.',
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/posts/${post.id}/`,
      categories: post.data.tags,
    })),
    customData: '<language>fr-FR</language>',
  });
}
