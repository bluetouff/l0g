import type { APIRoute } from 'astro';
import { guideDrawings } from '../../lib/guide-cover-art.ts';

// Only the fixed drawings from the gallery. The home supplies colour and line weight.
export const GET: APIRoute = () => {
  const drawings = guideDrawings.map(({ id, transform, shapes }) => {
    const paths = shapes.replace(/ stroke-width="var\(--guide-line, [\d.]+\)"/g, '');
    return `<g id="${id}"${transform ? ` transform="${transform}"` : ''}>${paths}</g>`;
  });
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 310"><defs>${drawings.join('')}</defs></svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } },
  );
};
