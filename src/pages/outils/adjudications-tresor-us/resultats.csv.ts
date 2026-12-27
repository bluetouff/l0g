import type { APIRoute } from 'astro';
import { snapshot } from '../../../lib/treasury-auctions.ts';
import { auctionCsvLine, csvFileName, csvHeader } from '../../../lib/treasury-auction-row.ts';

export const GET: APIRoute = () => new Response(
  [csvHeader, ...snapshot.rows.map(auctionCsvLine), ''].join('\r\n'),
  {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="${csvFileName}"`,
    },
  },
);
