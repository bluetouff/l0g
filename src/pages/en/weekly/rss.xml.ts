import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { englishWeeklyEditions } from '../../../config/weekly-editions-en.ts';
import { PUBLICATION_NAME } from '../../../config/entities.ts';

export const GET: APIRoute = async (context) => rss({
  title: `${PUBLICATION_NAME} Weekly`,
  description: 'A Sunday selection of the week’s reporting on economics, finance and politics.',
  site: context.site ?? new URL('https://l0g.fr'),
  items: englishWeeklyEditions(await getCollection('postsEn'))
    .sort((left, right) => right.publishedAt.localeCompare(left.publishedAt))
    .map((edition) => ({
      title: edition.title,
      description: edition.description,
      pubDate: new Date(edition.publishedAt),
      link: `/en/weekly/${edition.slug}/`,
      categories: ['weekly'],
    })),
  customData: '<language>en</language>',
});
