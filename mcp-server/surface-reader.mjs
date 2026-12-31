import { createHash } from 'node:crypto';
import { constants } from 'node:fs';
import { open } from 'node:fs/promises';
import { join } from 'node:path';

// jsonResponse in agent-surface.ts emits JSON.stringify(value, null, 2).
// Literal newlines cannot occur in a JSON string. Delimit the objects in
// one top-level array, then let JSON.parse validate each record and envelope.
// Avoid buffering the whole UTF-8 input and a UTF-16 copy during release changes.
const end = Buffer.from('\n    }');
const separator = Buffer.from(',\n');
const close = Buffer.from('\n  ]');
const ranges = new WeakMap();
const maxRecord = 1024 * 1024;
const flags = constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK;
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const decode = bytes => JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));

async function readSurface(path, field, project) {
  const first = Buffer.from('\n  "' + field + '": [\n');
  const file = await open(path, flags);
  try {
    const stat = await file.stat();
    if (!stat.isFile() || stat.size > 512 * 1024 * 1024) throw new Error('Invalid archive size');
    let header, pending = Buffer.alloc(0), offset = 0, finished = false;
    const rows = [];
    for await (const chunk of file.createReadStream({ autoClose: false, highWaterMark: 256 * 1024 })) {
      pending = pending.length ? Buffer.concat([pending, chunk]) : chunk;
      if (!header) {
        const start = pending.indexOf(first);
        if (start >= 0) {
          offset = start + first.length;
          header = pending.subarray(0, offset);
          pending = pending.subarray(offset);
        }
      }
      while (header && !finished) {
        const stop = pending.indexOf(end);
        if (stop < 0) break;
        const size = stop + end.length;
        if (size > maxRecord || rows.length >= 100_000) throw new Error('Archive record limit');
        if (pending.length < size + close.length) break;
        const raw = pending.subarray(0, size);
        const record = decode(raw);
        if (!record || typeof record !== 'object' || Array.isArray(record)) throw new Error('Invalid surface row');
        rows.push(project ? project(record, path, offset, raw) : record);
        finished = pending.subarray(size, size + close.length).equals(close);
        if (!finished && !pending.subarray(size, size + separator.length).equals(separator)) throw new Error('Invalid archive delimiter');
        const consumed = size + (finished ? 0 : separator.length);
        offset += consumed;
        pending = pending.subarray(consumed);
      }
      if (pending.length > maxRecord + close.length) throw new Error('Oversized archive section');
    }
    // Empty and small legacy files can be read directly.
    if (!header) {
      const payload = decode(pending);
      if (!Array.isArray(payload[field])) throw new Error('Missing surface rows');
      return payload;
    }
    if (!finished) throw new Error('Incomplete surface');
    const surface = decode(Buffer.concat([header, pending]));
    const count = surface.coverage?.[field] ?? surface.counts?.[field];
    if (!Array.isArray(surface[field]) || surface[field].length || (count != null && count !== rows.length)) {
      throw new Error('Inconsistent surface');
    }
    return { ...surface, [field]: rows };
  } finally {
    await file.close();
  }
}

export function readSearchIndex(dataDir) {
  return readSurface(join(dataDir, 'api/v1/search-index.json'), 'documents');
}

export function readSignalHistory(dataDir) {
  return readSurface(join(dataDir, 'api/v1/signals/history.json'), 'observations');
}

export function readBlackBox(dataDir) {
  return readSurface(join(dataDir, 'api/v1/black-box.json'), 'frames', (record, path, offset, raw) => {
    const { date, frameId, frameHash } = record;
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)
      || typeof frameId !== 'string' || frameId.length > 256
      || typeof frameHash !== 'string' || frameHash.length > 128) throw new Error('Invalid archive record');
    const summary = { date, frameId, frameHash };
    ranges.set(summary, { path, offset, size: raw.length, hash: digest(raw) });
    return summary;
  });
}

// Only re-open the immutable release path captured at indexing. Verify the
// exact bytes again to avoid mixing revisions during a deployment or rollback.
export async function readFrames(rows) {
  if (rows.length > 30) throw new Error('Archive window limit');
  const firstRange = ranges.get(rows[0]);
  if (!firstRange) return rows;
  let file;
  try {
    file = await open(firstRange.path, flags);
    const result = [];
    let total = 0;
    for (const row of rows) {
      const range = ranges.get(row);
      if (range?.path !== firstRange.path || (total += range.size) > 4 * maxRecord) throw new Error('Invalid archive window');
      const raw = Buffer.alloc(range.size);
      const { bytesRead } = await file.read(raw, 0, raw.length, range.offset);
      if (bytesRead !== raw.length || digest(raw) !== range.hash) throw new Error('Archive changed');
      result.push(decode(raw));
    }
    return result;
  } catch {
    // Never return filesystem paths or JSON parse excerpts over MCP.
    throw new Error('Archive window unavailable');
  } finally {
    await file?.close();
  }
}
