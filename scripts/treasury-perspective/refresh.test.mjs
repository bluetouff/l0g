import assert from 'node:assert/strict';
import { mkdtemp, readFile, readlink, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { refreshTreasury } from './refresh.mjs';
import { treasurySourceHash } from './generate.mjs';
import { treasurySourceUrls } from '../import-treasury-auctions.mjs';

const seed = JSON.parse(await readFile(new URL('../../src/data/treasury-auctions.json', import.meta.url), 'utf8'));
const official = seed.rows.map((row) => ({
  securityType: row.maturity === 30 ? 'Bond' : 'Note', originalSecurityTerm: `${row.maturity}-Year`,
  securityTerm: row.term, inflationProtected: 'No', floatingRate: 'No', cusip: row.cusip,
  competitiveAuctionCloseDate: `${row.auctionDate}T00:00:00`, reopening: row.reopening ? 'Yes' : 'No',
  highYield: row.highYieldPct ?? '', bidToCoverRatio: row.bidToCover ?? '', offeringAmount: row.offeringUsd,
  treasuryAuctionResultsPressReleaseFileName: row.resultPdf ?? '',
}));

const forType = (url, rows) => rows.filter((row) => treasurySourceUrls[row.securityType] === url);
const respond = (rows = official) => async (url, options) => {
  assert.ok(Object.values(treasurySourceUrls).includes(url));
  assert.equal(options.redirect, 'error');
  return Response.json(forType(url, rows));
};

const readBundle = async (directory) => JSON.parse(await readFile(join(directory, 'current', 'treasury-auctions.json'), 'utf8'));
const readCsv = (directory) => readFile(join(directory, 'current', 'treasury-auctions.csv'), 'utf8');

async function localDirectory(t) {
  const directory = await mkdtemp(join(tmpdir(), 'l0g-treasury-test-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  return directory;
}

test('a new published result updates the grouped data and CSV in the same release', async (t) => {
  const directory = await localDirectory(t);
  await refreshTreasury(directory, respond());
  const first = await readlink(join(directory, 'current'));
  const [bond] = official;
  assert.equal(bond.securityType, 'Bond');
  await refreshTreasury(directory, respond([...official, {
    ...bond, cusip: '000000030', competitiveAuctionCloseDate: '2026-12-11T00:00:00',
  }]));
  const live = await readBundle(directory);
  assert.notEqual(await readlink(join(directory, 'current')), first);
  assert.equal(live.status, 'ok');
  assert.equal(live.snapshot.rows.length, seed.rows.length + 1);
  assert.equal(live.pivots.sourceHash, treasurySourceHash(live.snapshot));
  assert.equal(live.pivots.windows.five.to, '2026-12-11');
  assert.match(await readCsv(directory), /2026-12-11,000000030,30-Year/);
});

test('a partial or failed response publishes an unavailable status and the verified archive', async (t) => {
  const directory = await localDirectory(t);
  await refreshTreasury(directory, respond());
  const before = await readBundle(directory);
  const csvBefore = await readCsv(directory);
  await assert.rejects(refreshTreasury(directory, respond(official.slice(1))), /Archive validée/);
  const after = await readBundle(directory);
  assert.equal(after.status, 'unavailable');
  assert.deepEqual(after.snapshot, before.snapshot);
  assert.deepEqual(after.pivots, before.pivots);
  assert.equal(await readCsv(directory), csvBefore);
  await assert.rejects(refreshTreasury(directory, async () => new Response('<html>maintenance</html>', {
    headers: { 'content-type': 'text/html' },
  })), /Archive validée/);
  assert.deepEqual((await readBundle(directory)).snapshot, before.snapshot);
});

test('the state lock rejects another update while the active release is being prepared', async (t) => {
  const directory = await localDirectory(t);
  await refreshTreasury(directory, respond());
  const before = await readlink(join(directory, 'current'));
  let release;
  let started;
  const blocked = new Promise((resolve) => { release = resolve; });
  const firstRequest = new Promise((resolve) => { started = resolve; });
  const pending = refreshTreasury(directory, async (...args) => {
    started();
    await blocked;
    return respond()(...args);
  });
  await firstRequest;
  try {
    assert.equal(await readlink(join(directory, 'current')), before);
    await assert.rejects(refreshTreasury(directory, respond()), /EEXIST/);
  } finally {
    release();
    await pending;
  }
});
