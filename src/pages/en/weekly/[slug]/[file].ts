import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { englishWeeklyEditions } from '../../../../config/weekly-editions-en.ts';
import {
  buildWeeklyChartSvg, buildWeeklyCitationText, buildWeeklyCsv, buildWeeklyLinkedInText, buildWeeklyThreadText,
} from '../../../../lib/weekly-package.ts';

export async function getStaticPaths() {
  const editions = englishWeeklyEditions(await getCollection('postsEn'));
  return editions.flatMap(edition => [
    { file: 'citation.txt', body: `${buildWeeklyCitationText(edition)}\n`, type: 'text/plain' },
    { file: 'linkedin.txt', body: buildWeeklyLinkedInText(edition), type: 'text/plain' },
    { file: 'thread-x.txt', body: buildWeeklyThreadText(edition), type: 'text/plain' },
    { file: 'chart.svg', body: buildWeeklyChartSvg(edition), type: 'image/svg+xml' },
    { file: 'data.csv', body: buildWeeklyCsv(edition), type: 'text/csv' },
  ].map(({ file, body, type }) => ({
    params: { slug: edition.slug, file },
    props: { body, type, slug: edition.slug },
  })));
}

export const GET: APIRoute = ({ props }) => new Response(props.body, {
  headers: {
    'Content-Type': `${props.type}; charset=utf-8`,
    ...(props.type === 'text/csv' && { 'Content-Disposition': `attachment; filename="l0g-weekly-${props.slug}.csv"` }),
    'Cache-Control': 'public, max-age=300, must-revalidate',
  },
});
