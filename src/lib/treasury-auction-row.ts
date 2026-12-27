import type { TreasuryAuction } from './treasury-auctions.ts';
import { maturities } from './treasury-tenors.mjs';

export const auctionSource = 'https://www.treasurydirect.gov/auctions/auction-query/';
export const csvFileName = 'l0g-adjudications-us-2-5-7-10-30-ans.csv';
export const filteredCsvFileName = 'l0g-adjudications-us-selection.csv';
export const csvHeader = 'auction_date,cusip,original_security_term,security_term,reopening,high_yield_pct,bid_to_cover_ratio,offering_usd,result_pdf_url';

const releasePattern = /^(?:R_\d{8}_\d{1,3}|of[a-z0-9]{4,16})\.pdf$/;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const dateFormat = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeZone: 'UTC' });
const quantityFormat = new Intl.NumberFormat('fr-FR');

export function validAuctionDate(value: string) {
  if (!datePattern.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function isText(value: unknown, pattern: RegExp) {
  return typeof value === 'string' && pattern.test(value);
}

export function isTreasuryAuction(value: unknown): value is TreasuryAuction {
  if (!value || typeof value !== 'object') return false;
  const row = value as Record<string, unknown>;
  return typeof row.auctionDate === 'string' && validAuctionDate(row.auctionDate) &&
    isText(row.cusip, /^[0-9A-Z]{9}$/) &&
    typeof row.maturity === 'number' && maturities.includes(row.maturity) &&
    isText(row.term, /^\d{1,2}-Year(?: \d{1,2}-Month)?$/) &&
    typeof row.reopening === 'boolean' &&
    (row.highYieldPct === null || isText(row.highYieldPct, /^-?\d{1,2}(?:\.\d{1,6})?$/)) &&
    (row.bidToCover === null || isText(row.bidToCover, /^\d{1,2}(?:\.\d{1,6})?$/)) &&
    isText(row.offeringUsd, /^[1-9]\d{0,11}$/) &&
    (row.resultPdf === null || isText(row.resultPdf, releasePattern));
}

export const displayDate = (date: string) => dateFormat.format(new Date(date));
export const displayAmount = (value: string) => quantityFormat.format(BigInt(value));
export const displayCount = (value: number) => quantityFormat.format(value);
export const displayDecimal = (value: string | null) => value?.replace('.', ',') ?? 'Indisponible';
export const displayYield = (value: string | null) => value === null ? 'Indisponible' : `${displayDecimal(value)} %`;
export const displayTerm = (term: string) => term.replace('-Year', ' ans').replace('-Month', ' mois');

export function auctionResultUrl(auction: TreasuryAuction) {
  if (!auction.resultPdf || !releasePattern.test(auction.resultPdf) || !validAuctionDate(auction.auctionDate)) return null;
  const year = auction.auctionDate.slice(0, 4);
  return `https://www.treasurydirect.gov/instit/annceresult/press/preanre/${year}/${auction.resultPdf}`;
}

export function auctionCsvLine(auction: TreasuryAuction) {
  return [
    auction.auctionDate,
    auction.cusip,
    `${auction.maturity}-Year`,
    auction.term,
    auction.reopening ? 'Yes' : 'No',
    auction.highYieldPct,
    auction.bidToCover,
    auction.offeringUsd,
    auctionResultUrl(auction),
  ].join(',');
}
