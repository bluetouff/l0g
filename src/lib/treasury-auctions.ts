import snapshot from '../data/treasury-auctions.json' with { type: 'json' };

export type TreasuryAuction = (typeof snapshot.rows)[number];

export { snapshot };
export const auctionPageSize = 50;
