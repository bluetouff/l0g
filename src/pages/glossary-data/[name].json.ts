import type { APIRoute } from 'astro';
import { glossaryDetails, publishedGlossary } from '../../lib/glossary-collection.ts';

export async function getStaticPaths() {
  return Promise.all((['fr', 'en'] as const).map(async lang => {
    const { entries } = await publishedGlossary(lang);
    const { json, digest } = glossaryDetails(entries);
    return { params: { name: lang + '-' + digest }, props: { json } };
  }));
}

export const GET: APIRoute = ({ props }) =>
  new Response(props.json, { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
