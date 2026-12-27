import { readFile, rename, rm, stat, writeFile } from 'node:fs/promises';
import { maturities } from '../src/lib/treasury-tenors.mjs';

export const treasurySourceUrls = Object.freeze({
  Note: 'https://www.treasurydirect.gov/TA_WS/securities/search?format=json&type=Note',
  Bond: 'https://www.treasurydirect.gov/TA_WS/securities/search?format=json&type=Bond',
});
const snapshotFile = new URL('../src/data/treasury-auctions.json', import.meta.url);
const originalTerms = new Map(maturities.map((maturity) => [`${maturity}-Year`, maturity]));
const auctionDatePattern = /^\d{4}-\d{2}-\d{2}T00:00:00$/;
const yieldPattern = /^-?\d{1,2}(?:\.\d{1,6})?$/;
const ratioPattern = /^\d{1,2}(?:\.\d{1,6})?$/;
const releasePattern = /^(?:R_\d{8}_\d{1,3}|of[a-z0-9]{4,16})\.pdf$/;

function isDate(value) {
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function isField(value, pattern) {
  return typeof value === 'string' && pattern.test(value);
}

export function treasuryResults(source, securityType) {
  if (!Array.isArray(source)) throw new Error('Expected the TreasuryDirect JSON array.');
  if (securityType !== 'Note' && securityType !== 'Bond') throw new Error('Invalid Treasury security type.');

  const rows = [];
  const seen = new Set();
  for (const entry of source) {
    const maturity = originalTerms.get(entry?.originalSecurityTerm);
    if (!maturity || entry.securityType !== securityType || (maturity === 30 ? securityType !== 'Bond' : securityType !== 'Note')) continue;
    if (entry.inflationProtected === 'Yes' || entry.floatingRate === 'Yes') continue;

    const {
      competitiveAuctionCloseDate: closeDate, cusip, securityTerm: term,
      reopening, inflationProtected, floatingRate, highYield, bidToCoverRatio,
      offeringAmount, treasuryAuctionResultsPressReleaseFileName: pdf,
    } = entry;
    if (
      !isField(closeDate, auctionDatePattern) || !isDate(closeDate.slice(0, 10)) ||
      !isField(cusip, /^[0-9A-Z]{9}$/) ||
      !isField(term, /^\d{1,2}-Year(?: \d{1,2}-Month)?$/) ||
      !['Yes', 'No'].includes(reopening) || inflationProtected !== 'No' || floatingRate !== 'No' ||
      (highYield !== '' && !isField(highYield, yieldPattern)) ||
      (bidToCoverRatio !== '' && !isField(bidToCoverRatio, ratioPattern)) ||
      !isField(offeringAmount, /^[1-9]\d{0,11}$/) ||
      (pdf !== '' && !isField(pdf, releasePattern))
    ) {
      throw new Error(`Invalid TreasuryDirect field in a ${maturity}-year ${securityType}.`);
    }

    // Announcements can supply an offering amount before any result is published.
    if (highYield === '' && bidToCoverRatio === '' && pdf === '') continue;

    const auctionDate = closeDate.slice(0, 10);
    const key = `${auctionDate}:${cusip}`;
    if (seen.has(key)) throw new Error(`Duplicate TreasuryDirect auction: ${key}`);
    seen.add(key);
    rows.push({
      auctionDate, cusip, maturity, term, reopening: reopening === 'Yes',
      highYieldPct: highYield || null, bidToCover: bidToCoverRatio || null,
      offeringUsd: offeringAmount, resultPdf: pdf || null,
    });
  }

  if (!rows.length) throw new Error(`No published results for Treasury ${securityType}.`);
  return rows;
}

export function treasurySnapshot(inputs) {
  const sources = {};
  const rows = [];
  for (const [type, url] of Object.entries(treasurySourceUrls)) {
    rows.push(...treasuryResults(inputs[type].data, type));
    sources[type] = { url, retrievedAt: new Date(inputs[type].retrievedAt).toISOString() };
  }
  if (new Set(rows.map(({ maturity }) => maturity)).size !== maturities.length) {
    throw new Error('At least one requested original maturity has no published results.');
  }
  const keys = new Set();
  for (const { auctionDate, cusip } of rows) {
    const key = `${auctionDate}:${cusip}`;
    if (keys.has(key)) throw new Error(`Duplicate result across Treasury sources: ${key}`);
    keys.add(key);
  }
  rows.sort((a, b) => b.auctionDate.localeCompare(a.auctionDate) || a.maturity - b.maturity || a.cusip.localeCompare(b.cusip));
  return { sources, rows };
}

if (import.meta.main) {
  const [noteFile, bondFile] = process.argv.slice(2);
  if (!noteFile || !bondFile) {
    throw new Error('Usage: node scripts/import-treasury-auctions.mjs <TreasuryDirect Note JSON> <TreasuryDirect Bond JSON>');
  }
  const inputs = {};
  for (const [type, file] of [['Note', noteFile], ['Bond', bondFile]]) {
    const contents = await readFile(file, 'utf8');
    const { mtime } = await stat(file);
    inputs[type] = { data: JSON.parse(contents), retrievedAt: mtime };
  }
  const { sources, rows } = treasurySnapshot(inputs);
  const output = [
    '{',
    `  "sources": ${JSON.stringify(sources)},`,
    '  "rows": [',
    rows.map((row) => `    ${JSON.stringify(row)}`).join(',\n'),
    '  ]',
    '}',
    '',
  ].join('\n');
  const temporary = new URL(`./.treasury-auctions-${process.pid}.tmp`, snapshotFile);
  try {
    await writeFile(temporary, output);
    await rename(temporary, snapshotFile);
  } finally {
    await rm(temporary, { force: true });
  }
}
