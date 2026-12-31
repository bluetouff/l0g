import type { SignalObservation } from './signal-history.ts';

export const DAY = 86_400_000;
export const utcDay = (time: number) => Math.floor(time / DAY) * DAY;
export const isoDay = (time: number) => new Date(time).toISOString().slice(0, 10);
export const monthStart = (time: number, offset = 0) => {
  const d = new Date(time);
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + offset, 1);
};

// A full month ending on 31 March starts on 1 March, even in a leap year.
export function trailingStart(end: number, months: 1 | 3) {
  const offset = new Date(end).getUTCDate() * DAY;
  return Math.min(monthStart(end, -months) + offset, monthStart(end, 1 - months));
}

export function parseDate(value: string, month = false): number | null {
  const iso = month ? value + '-01' : value;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const time = Date.parse(iso + 'T00:00:00Z');
  return Number.isFinite(time) && isoDay(time) === iso ? time : null;
}

// Keep the published time, not the economic observation date. Null is a gap,
// never a zero. Only projection fields needed by the reader leave the build.
export type Reading = [
  time: number, value: number | null,
  quality: 'ok' | 'partial' | 'fallback' | 'delayed' | 'unknown',
  version: string | null, origin: 'archive' | 'log' | 'snapshot',
];

export function projectReading(row: Pick<SignalObservation, 'seriesDate' | 'value' | 'scale' |
  'sourceStatus' | 'qualityStatus' | 'fallbackUsed' | 'methodologyVersion' | 'evidenceTier'>): Reading {
  const time = Date.parse(row.seriesDate);
  if (!Number.isFinite(time)) throw new Error('Invalid publication date');
  const score = row.scale === 100 && row.value != null && Number.isFinite(row.value)
    && row.value >= 0 && row.value <= 100 ? row.value : null;
  const quality = row.sourceStatus === 'fallback' ? 'fallback'
    : row.qualityStatus === 'official-delayed' ? 'delayed'
    : row.qualityStatus === 'unknown' || row.sourceStatus === 'unknown' ? 'unknown'
    : row.fallbackUsed || row.qualityStatus === 'degraded' ? 'partial' : 'ok';
  const origin = row.evidenceTier === 'attested-archive' ? 'archive'
    : row.evidenceTier === 'operational-archive' ? 'log' : 'snapshot';
  return [time, score, quality, row.methodologyVersion, origin];
}

export type Archive = Map<number, Reading[]>;

export function indexReadings(rows: Reading[]): Archive {
  const dates: Archive = new Map();
  for (const row of rows) {
    const key = utcDay(row[0]);
    const day = dates.get(key);
    if (day) day.push(row);
    else dates.set(key, [row]);
  }
  for (const day of dates.values()) day.sort((a, b) => a[0] - b[0]);
  return dates;
}

// Two different readings can share a timestamp. Preserve both in the log
// without picking an arbitrary winner for a daily score.
export function closing(rows: Reading[]): Reading | undefined {
  const last = rows.at(-1);
  if (!last || rows.some(r => r[0] === last[0] && r[1] !== last[1])) return;
  return last;
}

export function datesBetween(start: number, end: number): number[] {
  const length = (end - start) / DAY + 1;
  if (!Number.isSafeInteger(length) || length < 1 || length > 366) return [];
  return Array.from({ length }, (_, n) => start + n * DAY);
}

export function dailySeries(archive: Archive, dates: number[]) {
  const breaks = new Set<number>();
  let previous: Reading | undefined;
  let knownVersion: string | null = null;
  const readings = dates.map((date, index) => {
    const batch = archive.get(date) ?? [];
    // An unversioned intraday record is not a change of methodology.
    // Keep actual changes, including a same-day return to an earlier version.
    for (const [, , , version] of batch) {
      if (!version) continue;
      if (knownVersion && knownVersion !== version) breaks.add(index);
      knownVersion = version;
    }
    const row = closing(batch);
    if (row && previous && previous[3] !== row[3]) breaks.add(index);
    if (row) previous = row;
    return row;
  });
  return { readings, breaks };
}

export function bounds(rows: (Reading | undefined)[]) {
  let low: Reading | undefined, high: Reading | undefined;
  for (const row of rows) {
    if (row?.[1] == null) continue;
    if (row[1] < (low?.[1] ?? Infinity)) low = row;
    if (row[1] > (high?.[1] ?? -Infinity)) high = row;
  }
  return { low, high };
}

export const position = (x: number, min: number, max: number) =>
  min === max ? 50 : Number((100 * (x - min) / (max - min)).toFixed(4));

export function graphData(rows: (Reading | undefined)[], times: number[], stepped: boolean) {
  const { low, high } = bounds(rows);
  const dots: { x: number; y: number; index: number }[] = [];
  let line = '', fill = '', segment = '', left = 0, right = 0;
  function close() {
    if (segment) fill += segment + 'V100H' + left + 'Z';
    segment = '';
  }
  rows.forEach((row, index) => {
    if (row?.[1] == null) { close(); return; }
    const x = position(times[index], times[0], times[times.length - 1]);
    const y = Number((82 - .64 * position(row[1], low![1]!, high![1]!)).toFixed(3));
    if (segment && stepped && x === right) close();
    if (!segment) left = x;
    const path = !segment ? 'M' + x + ' ' + y : stepped ? 'H' + x + 'V' + y : 'L' + x + ' ' + y;
    right = x;
    line += path;
    segment += path;
    dots.push({ x, y, index });
  });
  close();
  return { line, fill, dots, low: low?.[1], high: high?.[1] };
}
