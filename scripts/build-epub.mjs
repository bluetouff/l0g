import { cpSync, mkdtempSync, mkdirSync, readdirSync, renameSync, rmSync, statSync, utimesSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { debtEditions } from '../src/config/debt-publication.mjs';
import { cyberRecoveryEditions } from '../src/config/cyber-recovery-publication.mjs';

import { insurancePromiseEditions } from '../src/config/insurance-promise-publication.mjs';
import { cumcumEditions } from '../src/config/cumcum-publication.mjs';
import { ordinaryMachinesEditions } from '../src/config/ordinary-machines-publication.mjs';
import { nvidiaEditions } from '../src/config/nvidia-publication.mjs';
import { englishCollectedEditions } from '../src/config/english-collected-editions.mjs';
import { nvidiaVolumeTwoEditions } from '../src/config/nvidia-volume-two-publication.mjs';
import { cubaGrabEditions } from '../src/config/cuba-grab-publication.mjs';
import { dependenceEditions } from '../src/config/dependence-publication.mjs';
import { shadowFleetEditions } from '../src/config/shadow-fleet-publication.mjs';
import { aiHeirsEditions } from '../src/config/ai-heirs-publication.mjs';
import { trumpWarChestEditions } from '../src/config/trump-war-chest-publication.mjs';
import { aiCreditorsEditions } from '../src/config/ai-creditors-publication.mjs';
import { encryptionBackdoorEditions } from '../src/config/encryption-backdoor-publication.mjs';

const ROOT = resolve(new URL('..', import.meta.url).pathname);
const FIXED_TIME = new Date('2026-08-09T17:32:00Z');
const BOOKS = [
  ...[...Object.values(cubaGrabEditions), ...Object.values(dependenceEditions)].map(book => ({
    source: join(ROOT, 'src/epub', book.directory),
    output: join(ROOT, 'public', book.epub),
    fixedTime: new Date(book.modified),
  })),
  ...[...Object.values(aiHeirsEditions), ...Object.values(trumpWarChestEditions)].map(book => ({
    source: join(ROOT, 'src/epub', book.directory),
    output: join(ROOT, 'public', book.epub),
    fixedTime: new Date(book.modified),
  })),
  ...Object.values(shadowFleetEditions).map(book => ({
    source: join(ROOT, 'src/epub', book.directory),
    output: join(ROOT, 'public', book.epub),
    fixedTime: new Date(book.modified),
  })),
  ...Object.values(aiCreditorsEditions).map(book => ({
    source: join(ROOT, 'src/epub', book.directory),
    output: join(ROOT, 'public', book.epub),
    fixedTime: new Date(book.modified),
  })),
  ...englishCollectedEditions.map(book => ({
    source: join(ROOT, 'src/epub', book.directory),
    output: join(ROOT, 'public', book.epub),
    fixedTime: new Date(book.modified),
  })),
  ...[...Object.values(nvidiaEditions), ...Object.values(nvidiaVolumeTwoEditions)].map(book => ({
    source: join(ROOT, 'src/epub', book.directory),
    output: join(ROOT, 'public', book.epub),
    fixedTime: new Date(book.modified),
  })),
  ...Object.values(encryptionBackdoorEditions).map(book => ({
    source: join(ROOT, 'src/epub', book.directory),
    output: join(ROOT, 'public', book.epub),
    fixedTime: new Date(book.modified),
  })),
  ...Object.values(ordinaryMachinesEditions).map(book => ({
    source: join(ROOT, 'src/epub', book.directory),
    output: join(ROOT, 'public', book.epub),
    fixedTime: new Date(book.modified),
  })),
  ...Object.values(cumcumEditions).map(book => ({
    source: join(ROOT, 'src/epub', book.directory),
    output: join(ROOT, 'public', book.epub),
    fixedTime: new Date(book.modified),
  })),
  ...Object.values(insurancePromiseEditions).map(book => ({
    source: join(ROOT, 'src/epub', book.directory),
    output: join(ROOT, 'public', book.epub),
    fixedTime: new Date(book.modified),
  })),
  ...Object.values(cyberRecoveryEditions).map(book => ({
    source: join(ROOT, 'src/epub', book.directory),
    output: join(ROOT, 'public', book.epub),
    fixedTime: new Date(book.modified),
  })),
  ...Object.values(debtEditions).flatMap(book => book.editions.map(edition => ({
    source: join(ROOT, 'src/epub', edition.directory),
    output: join(ROOT, 'public', edition.epub),
    fixedTime: new Date(book.modified),
  }))),
  ...['quitter-microsoft', 'leaving-microsoft'].map(directory => ({
    source: join(ROOT, 'src/epub', directory),
    output: join(ROOT, 'public/publications', `${directory}-l0g.epub`),
    fixedTime: new Date('2026-10-09T09:30:00Z'),
  })),
  ...['reserves-petrolieres', 'emergency-oil-reserves'].map(directory => ({
    source: join(ROOT, 'src/epub', directory),
    output: join(ROOT, 'public/publications', `${directory}-l0g.epub`),
    fixedTime: new Date('2026-10-04T05:56:27Z'),
  })),
  ...['le-prix-du-ralentissement', 'the-price-of-slowing-down'].map(directory => ({
    source: join(ROOT, 'src/epub', directory),
    output: join(ROOT, 'public/publications', `${directory}-l0g.epub`),
    fixedTime: new Date('2026-09-27T17:48:26Z'),
  })),
  {
    source: join(ROOT, 'src/epub/ai-debt-collection'),
    output: join(ROOT, 'public/publications/ai-debt-collection-l0g.epub'),
    fixedTime: new Date('2026-09-25T16:50:33Z'),
  },
  {
    source: join(ROOT, 'src/epub/ia-recouvrement'),
    output: join(ROOT, 'public/publications/ia-recouvrement-l0g.epub'),
    fixedTime: new Date('2026-09-25T15:01:00Z'),
  },
  {
    source: join(ROOT, 'src/epub/le-commerce-de-nos-traces'),
    output: join(ROOT, 'public/publications/le-commerce-de-nos-traces-l0g.epub'),
    fixedTime: new Date('2026-09-19T14:20:00Z'),
  },
  {
    source: join(ROOT, 'src/epub/scpi-liquidite-fantome'),
    output: join(ROOT, 'public/publications/scpi-liquidite-fantome-l0g.epub'),
    fixedTime: new Date('2026-09-13T19:53:36Z'),
  },
  {
    source: join(ROOT, 'src/epub/scpi-phantom-liquidity'),
    output: join(ROOT, 'public/publications/scpi-phantom-liquidity-l0g.epub'),
    fixedTime: new Date('2026-09-13T19:53:36Z'),
  },
  {
    source: join(ROOT, 'src/epub/banking-on-oil'),
    output: join(ROOT, 'public/publications/banking-on-oil-l0g.epub'),
    fixedTime: new Date('2026-09-08T20:23:06Z'),
  },
  {
    source: join(ROOT, 'src/epub/les-banquiers-du-baril'),
    output: join(ROOT, 'public/publications/les-banquiers-du-baril-l0g.epub'),
    fixedTime: new Date('2026-09-08T18:55:23Z'),
  },
  {
    source: join(ROOT, 'src/epub/votre-identite-dans-un-telephone'),
    output: join(ROOT, 'public/publications/votre-identite-dans-un-telephone-enquete-l0g.epub'),
    fixedTime: new Date('2026-08-29T08:53:27Z'),
  },
  {
    source: join(ROOT, 'src/epub/grand-peage-facture'),
    output: join(ROOT, 'public/publications/grand-peage-facture-enquete-l0g.epub'),
    fixedTime: new Date('2026-08-22T18:30:00Z'),
  },
  {
    source: join(ROOT, 'src/epub/great-e-invoicing-toll'),
    output: join(ROOT, 'public/publications/great-e-invoicing-toll-investigation-l0g.epub'),
    fixedTime: new Date('2026-08-22T18:30:00Z'),
  },
  {
    source: join(ROOT, 'src/epub/eau-electricite'),
    output: join(ROOT, 'public/publications/eau-electricite-europe-l0g.epub'),
    fixedTime: new Date('2026-08-21T15:30:00Z'),
  },
  {
    source: join(ROOT, 'src/epub/water-electricity'),
    output: join(ROOT, 'public/publications/water-electricity-europe-l0g.epub'),
    fixedTime: new Date('2026-08-21T15:30:00Z'),
  },
  {
    source: join(ROOT, 'src/epub/euro-numerique'),
    output: join(ROOT, 'public/publications/euro-numerique-enquete-l0g.epub'),
    fixedTime: new Date('2026-08-16T10:00:00Z'),
  },
  {
    source: join(ROOT, 'src/epub/digital-euro'),
    output: join(ROOT, 'public/publications/digital-euro-investigation-l0g.epub'),
    fixedTime: new Date('2026-08-16T10:00:00Z'),
  },
  {
    source: join(ROOT, 'src/epub/l-argent-d-epstein'),
    output: join(ROOT, 'public/publications/l-argent-d-epstein-l0g.epub'),
  },
  {
    source: join(ROOT, 'src/epub/epsteins-money'),
    output: join(ROOT, 'public/publications/epsteins-money-l0g.epub'),
  },
  {
    source: join(ROOT, 'src/epub/auditer-l-opacite'),
    output: join(ROOT, 'public/publications/auditer-l-opacite-bluetouff.epub'),
    fixedTime: new Date('2026-08-12T17:00:00Z'),
  },
];

function listFiles(directory) {
  return readdirSync(directory, { withFileTypes: true })
    .flatMap((entry) => {
      const path = join(directory, entry.name);
      return entry.isDirectory() ? listFiles(path) : [path];
    })
    .sort((a, b) => a.localeCompare(b, 'en'));
}

function runZip(cwd, args) {
  const result = spawnSync('zip', args, {
    cwd,
    encoding: 'utf8',
    env: { ...process.env, TZ: 'UTC' },
  });

  if (result.status !== 0) {
    throw new Error(`zip failed (${result.status}):\n${result.stdout}\n${result.stderr}`);
  }
}

const requestedBooks = process.argv.slice(2);
if (new Set(requestedBooks).size !== requestedBooks.length || requestedBooks.some(name => !BOOKS.some(book => basename(book.source) === name))) throw new Error('Unknown or duplicate EPUB selection');
const selectedBooks = requestedBooks.length ? BOOKS.filter(book => requestedBooks.includes(basename(book.source))) : BOOKS;

for (const [index, book] of selectedBooks.entries()) {
  const work = mkdtempSync(join(tmpdir(), `l0g-epub-build-${index}-`));
  const stagedSource = join(work, 'source');
  const stagedOutput = join(work, basename(book.output));

  try {
    cpSync(book.source, stagedSource, { recursive: true });

    for (const path of listFiles(stagedSource)) {
      const fixedTime = book.fixedTime ?? FIXED_TIME;
      utimesSync(path, fixedTime, fixedTime);
    }

    runZip(stagedSource, ['-X', '-0', stagedOutput, 'mimetype']);

    const contentFiles = listFiles(stagedSource)
      .map((path) => relative(stagedSource, path))
      .filter((path) => path !== 'mimetype');

    runZip(stagedSource, ['-X', '-9', '-D', stagedOutput, ...contentFiles]);

    mkdirSync(dirname(book.output), { recursive: true });
    renameSync(stagedOutput, book.output);

    const bytes = statSync(book.output).size;
    console.log(`EPUB construit : ${relative(ROOT, book.output)} (${bytes} octets)`);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}
