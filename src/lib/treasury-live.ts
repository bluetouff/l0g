import type { TreasuryAuction } from './treasury-auctions.ts';
import type pivots from '../data/treasury-pivots.json';
import { isTreasuryAuction, validAuctionDate } from './treasury-auction-row.ts';
import { comparisonWindows, maturities } from './treasury-tenors.mjs';
import { pivotAxes, pivotMetrics, pivotTypes } from './treasury-pivot-config.mjs';

type Source = { retrievedAt: string };
export type TreasuryPivots = typeof pivots;
export interface LiveTreasuryBundle {
  schema: 1;
  status: 'ok' | 'unavailable';
  attemptedAt: string;
  snapshot: { rows: TreasuryAuction[]; sources: { Note: Source; Bond: Source } };
  pivots: TreasuryPivots;
}

export const liveTreasuryJson = '/api/v1/treasury-auctions.json';
export const liveTreasuryCsv = '/api/v1/treasury-auctions.csv';

function isObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isTime(value: unknown): value is string {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString() === value;
}

function isPivotRow(value: unknown) {
  return isObject(value) && (value.label === null || Number.isInteger(value.label)) && Array.isArray(value.values) &&
    value.values.length === maturities.length && value.values.every((measurements: unknown) =>
      Array.isArray(measurements) && measurements.length === Object.keys(pivotMetrics).length &&
      measurements.every((number: unknown) => number === null || (typeof number === 'number' && Number.isFinite(number))),
    );
}

export function isLiveTreasuryBundle(input: unknown): input is LiveTreasuryBundle {
  if (!isObject(input) || input.schema !== 1 || (input.status !== 'ok' && input.status !== 'unavailable') ||
    !isTime(input.attemptedAt) || !isObject(input.snapshot) || !isObject(input.pivots)) return false;
  const { rows, sources } = input.snapshot;
  const { groups, windows } = input.pivots;
  if (!Array.isArray(rows) || rows.length < 1 || rows.length > 5000 || !rows.every(isTreasuryAuction) ||
    !isObject(sources) || !isObject(groups) || !isObject(windows)) return false;
  if (!['Note', 'Bond'].every((name) => {
    const source = sources[name];
    return isObject(source) && isTime(source.retrievedAt);
  })) return false;
  if (!maturities.every((maturity) => rows.some((row) => row.maturity === maturity))) return false;
  for (const { id } of comparisonWindows) {
    const window = windows[id];
    const period = groups[id];
    if (!isObject(window) || typeof window.from !== 'string' || typeof window.to !== 'string' || !validAuctionDate(window.from) ||
      window.to !== rows[0].auctionDate || window.from > window.to || !isObject(period)) return false;
    for (const axis of Object.keys(pivotAxes)) {
      const byAxis = period[axis];
      if (!isObject(byAxis)) return false;
      for (const type of Object.keys(pivotTypes)) {
        const entries = byAxis[type];
        if (!Array.isArray(entries) || entries.length > 150 || !entries.every(isPivotRow)) return false;
      }
    }
  }
  return true;
}
