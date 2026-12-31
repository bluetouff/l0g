import type { APIRoute } from 'astro';
import { toolSprite } from '../../lib/tool-cover-art.ts';

export const GET: APIRoute = () =>
  new Response(toolSprite(), { headers: { 'Content-Type': 'image/svg+xml' } });
