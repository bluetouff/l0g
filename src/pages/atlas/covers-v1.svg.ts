import type { APIRoute } from 'astro';
import { atlasCovers } from '../../lib/atlas-cover-art';

// Same-origin references inherit the selected theme. Use heavier lines at thumbnail size.
export const GET: APIRoute = () => {
  const drawings = Object.entries(atlasCovers).map(([theme, draw]) => {
    const paths = draw().replace(/ stroke-width="[\d.]+"/g, '');
    return `<g id="${theme}" stroke-width="2.45">${paths}</g>`;
  });
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 310"><defs>${drawings.join('')}</defs></svg>`,
    { headers: { 'Content-Type': 'image/svg+xml' } },
  );
};
