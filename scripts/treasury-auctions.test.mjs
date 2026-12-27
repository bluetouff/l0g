import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { assertLocalForms } from './form-security.mjs';
import { treasuryResults } from './import-treasury-auctions.mjs';
import { scanHtmlElements } from '../src/lib/html-utils.ts';
import { treasuryPlot, treasuryScale, treasuryTimeline } from '../src/lib/treasury-auction-chart.ts';
import { snapshot } from '../src/lib/treasury-auctions.ts';
import { auctionCsvLine, csvHeader, isTreasuryAuction } from '../src/lib/treasury-auction-row.ts';
import { pivots } from '../src/lib/treasury-pivots.ts';
import { maturities } from '../src/lib/treasury-tenors.mjs';

test('auction filters and pivot controls keep inputs local without client scripts', () => {
  for (const file of ['TreasuryAuctions.astro', 'TreasuryAuctionComparison.astro']) {
    const component = readFileSync(new URL(`../src/components/${file}`, import.meta.url), 'utf8');
    const forms = scanHtmlElements(component).filter(({ name }) => name === 'form');
    assert.equal(forms.length, 1, file);
    assertLocalForms(file, forms);
  }
});

function sourceRow(overrides = {}) {
  return {
    securityType: 'Note', originalSecurityTerm: '7-Year', securityTerm: '7-Year',
    inflationProtected: 'No', floatingRate: 'No', reopening: 'No',
    competitiveAuctionCloseDate: '2024-01-25T00:00:00',
    cusip: '000000001', highYield: '4.125', bidToCoverRatio: '2.40',
    offeringAmount: '41000000000', treasuryAuctionResultsPressReleaseFileName: 'R_20240125_1.pdf',
    ...overrides,
  };
}

test('keeps five original nominal maturities and excludes announcement-only rows', () => {
  const rows = treasuryResults([
    sourceRow(),
    sourceRow({ competitiveAuctionCloseDate: '2026-01-25T00:00:00', reopening: 'Yes', securityTerm: '5-Year' }),
    sourceRow({ cusip: '000000010', originalSecurityTerm: '10-Year', securityTerm: '9-Year 11-Month', reopening: 'Yes' }),
    sourceRow({ originalSecurityTerm: '3-Year' }),
    sourceRow({ originalSecurityTerm: '30-Year' }),
    sourceRow({ securityType: 'Bond' }),
    sourceRow({ inflationProtected: 'Yes' }),
    sourceRow({ floatingRate: 'Yes' }),
    sourceRow({ highYield: '', bidToCoverRatio: '', treasuryAuctionResultsPressReleaseFileName: '' }),
  ], 'Note');
  assert.deepEqual(rows.map(({ maturity, term, reopening }) => [maturity, term, reopening]), [
    [7, '7-Year', false],
    [7, '5-Year', true],
    [10, '9-Year 11-Month', true],
  ]);
  const [bond] = treasuryResults([sourceRow({
    securityType: 'Bond', originalSecurityTerm: '30-Year', securityTerm: '29-Year 11-Month', reopening: 'Yes',
  })], 'Bond');
  assert.equal(bond.maturity, 30);
  assert.equal(bond.term, '29-Year 11-Month');
});

test('preserves decimals and keeps absent values empty in CSV', () => {
  const [row] = treasuryResults([sourceRow({
    bidToCoverRatio: '', treasuryAuctionResultsPressReleaseFileName: '',
  })], 'Note');
  assert.equal(auctionCsvLine(row), '2024-01-25,000000001,7-Year,7-Year,No,4.125,,41000000000,');
  assert.equal(auctionCsvLine(row).split(',').length, csvHeader.split(',').length);
});

test('rejects duplicate results, invalid dates and unsafe CSV or link inputs', () => {
  assert.throws(() => treasuryResults([sourceRow(), sourceRow()], 'Note'), /Duplicate/);
  for (const overrides of [
    { competitiveAuctionCloseDate: '2024-02-31T00:00:00' },
    { cusip: '=SUM(A:A)' },
    { highYield: '4,125' },
    { bidToCoverRatio: undefined },
    { offeringAmount: '1e10' },
    { treasuryAuctionResultsPressReleaseFileName: '../archive.pdf' },
  ]) {
    assert.throws(() => treasuryResults([sourceRow(overrides)], 'Note'), /Invalid/);
  }
  assert.throws(() => treasuryResults([], 'Note'), /No published results/);
});

test('the exported snapshot is non-empty, ordered and has one row per auction and CUSIP', () => {
  const keys = snapshot.rows.map(({ auctionDate, cusip }) => `${auctionDate}:${cusip}`);
  assert.ok(keys.length > 0);
  assert.equal(new Set(keys).size, keys.length);
  assert.deepEqual([...new Set(snapshot.rows.map(({ maturity }) => maturity))].sort((a, b) => a - b), maturities);
  assert.deepEqual(snapshot.rows.map(({ auctionDate }) => auctionDate),
    snapshot.rows.map(({ auctionDate }) => auctionDate).sort().reverse());
  for (const row of snapshot.rows) {
    assert.ok(isTreasuryAuction(row));
    assert.equal(auctionCsvLine(row).split(',').length, csvHeader.split(',').length);
  }
  assert.equal(isTreasuryAuction({ ...snapshot.rows[0], resultPdf: '../../archive.pdf' }), false);
  assert.equal(isTreasuryAuction({ ...snapshot.rows[0], cusip: '=SUM(A:A)' }), false);
});

test('chart segments stop at missing values and interruptions in the archive', () => {
  const timeline = treasuryTimeline('1991-01-01', '2009-04-30');
  const plot = treasuryPlot([
    { date: '1991-01-15', value: '7.23' },
    { date: '1991-04-15', value: '7.00' },
    { date: '1991-07-15', value: null },
    { date: '1991-10-15', value: '6.65' },
    { date: '2009-02-26', value: '2.75' },
    { date: '2009-04-30', value: '2.95' },
  ], timeline);
  assert.equal(plot.paths.length, 3);
  assert.equal(plot.isolated.length, 1);
  assert.equal(plot.latest.left, 98.5);
  assert.ok(plot.ticks.some(({ value }) => value >= 7.23));
  assert.ok(plot.ticks.some(({ value }) => value <= 2.75));
});

test('charts preserve the viewport with a flat negative series and omit an unavailable series', () => {
  const timeline = treasuryTimeline('2024-01-01', '2025-01-01');
  assert.equal(treasuryPlot([{ date: '2024-03-01', value: null }], timeline), null);
  const flat = treasuryPlot([{ date: '2024-03-01', value: '-0.25' }], timeline);
  assert.ok(flat.latest.top > 0 && flat.latest.top < 100);
  assert.ok(flat.latest.left > 0 && flat.latest.left < 100);
});

test('all maturities use the same vertical scale when overlaid', () => {
  const timeline = treasuryTimeline('2024-01-01', '2025-01-01');
  const scale = treasuryScale([2, 4, 5]);
  const short = treasuryPlot([{ date: '2024-03-01', value: '2' }], timeline, scale);
  const long = treasuryPlot([{ date: '2024-03-01', value: '5' }], timeline, scale);
  assert.deepEqual(short.ticks, long.ticks);
  assert.equal(short.latest.left, long.latest.left);
  assert.ok(short.latest.top > long.latest.top);
});

test('the Perspective matrices match independent aggregates for every displayed grouping', () => {
  for (const [period, axes] of Object.entries(pivots.groups)) {
    const { from, to } = pivots.windows[period];
    const range = snapshot.rows.filter((row) => row.auctionDate >= from && row.auctionDate <= to);
    for (const [axis, types] of Object.entries(axes)) {
      const group = (date) => {
        const year = Number(date.slice(0, 4));
        return axis === 'year' ? year : Math.floor(year / 10) * 10;
      };
      for (const [type, results] of Object.entries(types)) {
        const typeRows = range.filter(({ reopening }) => type === 'all' || reopening === (type === 'reopening'));
        assert.equal(results.length, new Set(typeRows.map(({ auctionDate }) => group(auctionDate))).size + 1);
        for (const { label, values } of results) {
          for (const [index, maturity] of maturities.entries()) {
            const cell = typeRows.filter((row) => row.maturity === maturity &&
              (label === null || group(row.auctionDate) === label));
            const [yieldMean, coverMean, count, offer] = values[index];
            assert.equal(count ?? 0, cell.length);
            assert.equal(offer ?? 0, cell.reduce((sum, row) => sum + Number(row.offeringUsd), 0));
            for (const [field, actual] of [['highYieldPct', yieldMean], ['bidToCover', coverMean]]) {
              const inputs = cell.flatMap((row) => row[field] === null ? [] : [Number(row[field])]);
              if (!inputs.length) assert.equal(actual, null);
              else assert.ok(Math.abs(actual - inputs.reduce((a, b) => a + b, 0) / inputs.length) < 1e-10);
            }
          }
        }
      }
    }
  }
});
