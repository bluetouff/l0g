import { createHash } from 'node:crypto';
import pivots from '../data/treasury-pivots.json' with { type: 'json' };
import snapshot from '../data/treasury-auctions.json' with { type: 'json' };

if (createHash('sha256').update(JSON.stringify(snapshot)).digest('hex') !== pivots.sourceHash) {
  throw new Error('Les tableaux croisés doivent être recalculés après la mise à jour des adjudications.');
}

export { pivots };
