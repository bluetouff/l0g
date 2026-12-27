import { createHash } from 'node:crypto';
import { readFile, rename, rm, writeFile } from 'node:fs/promises';
import perspective from '@perspective-dev/client';
import { comparisonWindows, maturities, windowStart } from '../../src/lib/treasury-tenors.mjs';
import { pivotAxes, pivotMetrics, pivotTypes } from '../../src/lib/treasury-pivot-config.mjs';

const sourceFile = new URL('../../src/data/treasury-auctions.json', import.meta.url);
const target = new URL('../../src/data/treasury-pivots.json', import.meta.url);
import { isTreasuryAuction } from '../../src/lib/treasury-auction-row.ts';

function engineRow(row) {
  const year = Number(row.auctionDate.slice(0, 4));
  return {
    date: row.auctionDate,
    year,
    decade: Math.floor(year / 10) * 10,
    maturity: String(row.maturity),
    issuance: row.reopening ? 'reopening' : 'new',
    yield: row.highYieldPct === null ? null : Number(row.highYieldPct),
    cover: row.bidToCover === null ? null : Number(row.bidToCover),
    count: 1,
    offer: Number(row.offeringUsd),
  };
}

const schema = {
  date: 'string', year: 'integer', decade: 'integer', maturity: 'string', issuance: 'string',
  yield: 'float', cover: 'float', count: 'integer', offer: 'float',
};
const columns = Object.values(pivotMetrics).map(({ column }) => column);
const aggregates = Object.fromEntries(Object.values(pivotMetrics).map(({ column, aggregate }) => [column, aggregate]));
export function treasurySourceHash(snapshot) {
  return createHash('sha256').update(JSON.stringify(snapshot)).digest('hex');
}

export async function treasuryPivots(snapshot) {
  const { rows } = snapshot;
  if (!Array.isArray(rows) || rows.length === 0 || rows.length > 5000 || !rows.every(isTreasuryAuction)) {
    throw new Error('Invalid Treasury results for Perspective.');
  }
  const latest = rows[0].auctionDate;
  const earliest = rows.at(-1).auctionDate;
  const output = { sourceHash: treasurySourceHash(snapshot), windows: {}, groups: {} };
  const engine = await perspective.table(schema);
  try {
    await engine.update(rows.map(engineRow));
    for (const { id, years } of comparisonWindows) {
      const from = windowStart(latest, earliest, years);
      output.windows[id] = { from, to: latest };
      output.groups[id] = {};
      for (const axis of Object.keys(pivotAxes)) {
        output.groups[id][axis] = {};
        for (const issuance of Object.keys(pivotTypes)) {
          const filter = [['date', '>=', from]];
          if (issuance !== 'all') filter.push(['issuance', '==', issuance]);
          const view = await engine.view({ group_by: [axis], split_by: ['maturity'], columns, aggregates, filter });
          try {
            output.groups[id][axis][issuance] = (await view.to_json()).map((row) => ({
              label: row.__ROW_PATH__[0] ?? null,
              values: maturities.map((maturity) => columns.map((column) => {
                const value = row[`${maturity}|${column}`];
                return Number.isFinite(value) ? value : null;
              })),
            }));
          } finally {
            await view.delete();
          }
        }
      }
    }
  } finally {
    await engine.delete();
  }
  return output;
}

if (import.meta.main) {
  const snapshot = JSON.parse(await readFile(sourceFile, 'utf8'));
  const output = await treasuryPivots(snapshot);
  const temporary = new URL(`./.treasury-pivots-${process.pid}.tmp`, target);
  try {
    await writeFile(temporary, `${JSON.stringify(output)}\n`);
    await rename(temporary, target);
  } finally {
    await rm(temporary, { force: true });
  }
}
