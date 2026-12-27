import type { APIRoute } from 'astro';
import { snapshot } from '../../../lib/treasury-auctions.ts';

export const GET: APIRoute = () => Response.json(snapshot.rows);
