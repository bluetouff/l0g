import type { APIRoute } from 'astro';
import { dashboardSprite } from '../../lib/dashboard-art.ts';

export const GET: APIRoute = () =>
  new Response(dashboardSprite(), { headers: { 'Content-Type': 'image/svg+xml' } });
