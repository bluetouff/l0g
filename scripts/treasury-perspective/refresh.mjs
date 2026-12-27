import { chmod, mkdir, mkdtemp, readFile, readdir, readlink, rename, rm, symlink, writeFile } from 'node:fs/promises';
import { basename, isAbsolute, join } from 'node:path';
import { treasurySnapshot, treasurySourceUrls } from '../import-treasury-auctions.mjs';
import { auctionCsvLine, csvHeader, isTreasuryAuction } from '../../src/lib/treasury-auction-row.ts';
import { treasuryPivots, treasurySourceHash } from './generate.mjs';

const releaseName = /^release-[a-zA-Z0-9]{6}$/;
const seedSnapshot = new URL('../../src/data/treasury-auctions.json', import.meta.url);
const seedPivots = new URL('../../src/data/treasury-pivots.json', import.meta.url);
const limits = { Note: 25_000_000, Bond: 12_000_000 };

async function requestTreasury(type, fetcher) {
  const response = await fetcher(treasurySourceUrls[type], {
    headers: { Accept: 'application/json' },
    redirect: 'error',
    signal: AbortSignal.timeout(25_000),
  });
  if (!response.ok || !response.body || !/^application\/json(?:\s*;|$)/i.test(response.headers.get('content-type') ?? '')) {
    await response.body?.cancel();
    throw new Error(`Réponse TreasuryDirect invalide pour ${type}.`);
  }
  const chunks = [];
  let bytes = 0;
  for await (const chunk of response.body) {
    bytes += chunk.byteLength;
    if (bytes > limits[type]) throw new Error(`Réponse TreasuryDirect trop volumineuse pour ${type}.`);
    chunks.push(chunk);
  }
  try {
    const content = new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks));
    return { data: JSON.parse(content), retrievedAt: new Date().toISOString() };
  } catch {
    throw new Error(`JSON TreasuryDirect invalide pour ${type}.`);
  }
}

async function previousRelease(directory) {
  try {
    const previous = await readlink(join(directory, 'current'));
    if (!releaseName.test(previous)) throw new Error('Nom de version Treasury invalide.');
    const previousData = JSON.parse(await readFile(join(directory, previous, 'treasury-auctions.json'), 'utf8'));
    return { previous, snapshot: previousData.snapshot, pivots: previousData.pivots };
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error;
    const snapshot = JSON.parse(await readFile(seedSnapshot, 'utf8'));
    const pivots = JSON.parse(await readFile(seedPivots, 'utf8'));
    return { previous: null, snapshot, pivots };
  }
}

function validateCoverage(before, after) {
  const key = (row) => `${row.auctionDate}:${row.cusip}:${row.maturity}`;
  const retained = new Set(after.rows.map(key));
  if (before.rows.some((row) => !retained.has(key(row)))) {
    throw new Error('TreasuryDirect a retiré des observations déjà validées.');
  }
}

async function publishRelease(directory, bundle, previous) {
  const temporary = await mkdtemp(join(directory, 'release-'));
  const latest = basename(temporary);
  const pointer = join(directory, `.${latest}`);
  let activated = false;
  try {
    await writeFile(join(temporary, 'treasury-auctions.json'), `${JSON.stringify(bundle)}\n`, { mode: 0o644 });
    const csv = [csvHeader, ...bundle.snapshot.rows.map(auctionCsvLine), ''].join('\r\n');
    await writeFile(join(temporary, 'treasury-auctions.csv'), csv, { mode: 0o644 });
    await chmod(temporary, 0o755);
    await symlink(latest, pointer);
    await rename(pointer, join(directory, 'current'));
    activated = true;
  } finally {
    await rm(pointer, { force: true });
    if (!activated) await rm(temporary, { recursive: true, force: true });
  }
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.isDirectory() && releaseName.test(entry.name) && entry.name !== previous && entry.name !== latest) {
      await rm(join(directory, entry.name), { recursive: true, force: true });
    }
  }
}

export async function refreshTreasury(directory, fetcher = fetch) {
  if (!isAbsolute(directory)) throw new Error('Le répertoire Treasury doit être absolu.');
  await mkdir(directory, { recursive: true });
  const lock = join(directory, '.refresh.lock');
  await mkdir(lock);
  try {
    const previous = await previousRelease(directory);
    if (!previous.snapshot?.rows?.length || !previous.snapshot.rows.every(isTreasuryAuction) ||
      treasurySourceHash(previous.snapshot) !== previous.pivots?.sourceHash) {
      throw new Error('La version Treasury précédente est incohérente.');
    }
    let snapshot = previous.snapshot;
    let pivots = previous.pivots;
    let status = 'unavailable';
    let failure;
    try {
      const inputs = await Promise.all(Object.keys(treasurySourceUrls).map(async (type) =>
        [type, await requestTreasury(type, fetcher)],
      ));
      const candidate = treasurySnapshot(Object.fromEntries(inputs));
      validateCoverage(previous.snapshot, candidate);
      const sameRows = JSON.stringify(previous.snapshot.rows) === JSON.stringify(candidate.rows);
      pivots = sameRows
        ? { ...previous.pivots, sourceHash: treasurySourceHash(candidate) }
        : await treasuryPivots(candidate);
      snapshot = candidate;
      status = 'ok';
    } catch (error) {
      failure = error;
    }

    await publishRelease(directory, {
      schema: 1, status, attemptedAt: new Date().toISOString(), snapshot, pivots,
    }, previous.previous);
    if (failure) throw new Error('Actualisation Treasury indisponible. Archive validée conservée.', { cause: failure });
    return { count: snapshot.rows.length, latest: snapshot.rows[0].auctionDate };
  } finally {
    await rm(lock, { recursive: true, force: true });
  }
}

if (import.meta.main) {
  const [flag, directory, ...rest] = process.argv.slice(2);
  if (flag !== '--state-dir' || !directory || rest.length) {
    throw new Error('Usage: node scripts/treasury-perspective/refresh.mjs --state-dir <répertoire absolu>');
  }
  try {
    const { count, latest } = await refreshTreasury(directory);
    console.log(`${count} résultats du Trésor validés. Dernière adjudication dans la source : ${latest}.`);
  } catch (error) {
    console.error(error instanceof Error && error.code === 'EEXIST'
      ? 'Une actualisation Treasury est déjà en cours ou son verrou doit être contrôlé.'
      : 'Échec de l’actualisation Treasury. Vérifier la dernière version publique et l’état du service.');
    process.exitCode = 1;
  }
}
