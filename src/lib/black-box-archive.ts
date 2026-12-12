import { closeSync, constants, existsSync, fstatSync, openSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { hasValidFrameContent, publicArchiveFrame } from './black-box-frame.mjs';

export type ArchiveHash = {
  path: string;
  sha256: string;
  bytes: number;
  canonicalization: 'integrity-manifest-v1' | 'canonical-json-v1';
};

export type ArchiveFrame = {
  schemaVersion: '2';
  frameId: string;
  date: string;
  observedAt: string | null;
  retrievedAt: string | null;
  computedAt: string;
  gitSha: string;
  previousFrameHash: string | null;
  frameHash: string;
  redaction?: { publicContentSha256: string };
  attestation: { provider: string; reference: string; subjects: string[] };
  contemporaryHashes: ArchiveHash[];
  signals: Array<Record<string, unknown>>;
  freshness: Record<string, unknown>;
  changes: Record<string, unknown>;
  limitations: string[];
};

const DEFAULT_ARCHIVE_DIR = process.env.L0G_BLACK_BOX_ARCHIVE_DIR
  ? resolve(process.env.L0G_BLACK_BOX_ARCHIVE_DIR)
  : resolve(process.cwd(), '.black-box-archive');

function assertFrame(frame: ArchiveFrame, previous: ArchiveFrame | null, file: string) {
  if (frame.schemaVersion !== '2') throw new Error(`Black Box: schemaVersion invalide dans ${file}`);
  if (!/^[a-f0-9]{64}$/.test(frame.frameHash)) throw new Error(`Black Box: frameHash invalide dans ${file}`);
  if (!hasValidFrameContent(frame)) throw new Error(`Black Box: empreinte altérée dans ${file}`);
  const expectedPrevious = previous?.frameHash ?? null;
  if (frame.previousFrameHash !== expectedPrevious) throw new Error(`Black Box: chaîne rompue dans ${file}`);
  if (!Array.isArray(frame.contemporaryHashes) || !frame.contemporaryHashes.length) {
    throw new Error(`Black Box: hashes contemporains absents dans ${file}`);
  }
}

function readFrameNoFollow(path: string, file: string) {
  const descriptor = openSync(path, constants.O_RDONLY | constants.O_NOFOLLOW);
  try {
    const stat = fstatSync(descriptor);
    if (!stat.isFile() || stat.size > 5_000_000) throw new Error(`Black Box: fichier archive refusé ${file}`);
    return readFileSync(descriptor, 'utf8');
  } finally {
    closeSync(descriptor);
  }
}

export function loadBlackBoxArchive(directory = DEFAULT_ARCHIVE_DIR) {
  const framesDirectory = resolve(directory, 'frames');
  if (!existsSync(framesDirectory)) return { directory, available: false, frames: [] as ArchiveFrame[] };
  const files = readdirSync(framesDirectory).filter((file) => file.endsWith('.json')).sort();
  const frames: ArchiveFrame[] = [];
  for (const file of files) {
    const path = resolve(framesDirectory, file);
    const frame = JSON.parse(readFrameNoFollow(path, file)) as ArchiveFrame;
    assertFrame(frame, frames.at(-1) ?? null, file);
    if (frames.some((item) => item.frameId === frame.frameId)) throw new Error(`Black Box: frameId dupliqué ${frame.frameId}`);
    frames.push(publicArchiveFrame(frame) as ArchiveFrame);
  }
  return { directory, available: true, frames };
}
