import type { SignalObservation } from './signal-history.ts';

type Observation = Pick<SignalObservation, 'seriesDate' | 'methodologyVersion' | 'value' | 'scale' | 'sourceStatus'>;
export type VisitPoint = [number, number | null, boolean];

export function validScore(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100;
}

export function markerTime(raw: string | null, now: number): number | null {
  if (raw?.length !== 24) return null;
  const time = Date.parse(raw);
  return Number.isFinite(time) && time > 0 && time <= now && new Date(time).toISOString() === raw ? time : null;
}

// Ascending series. Retain every change in value and the beginning of the
// current uninterrupted method, even if a version reverted to an earlier one.
export function visitPoints(history: Observation[]): VisitPoint[] {
  const points: VisitPoint[] = [];
  let same = true;
  const version = history.at(-1)?.methodologyVersion;
  for (let i = history.length - 1; i >= 0; i--) {
    const row = history[i];
    const value = row.scale === 100 && row.sourceStatus !== 'fallback' && validScore(row.value) ? row.value : null;
    same = same && row.methodologyVersion === version && row.scale === 100;
    const time = Date.parse(row.seriesDate);
    if (!Number.isFinite(time)) continue;
    const last = points.at(-1);
    if (last && last[1] === value && last[2] === same) last[0] = time;
    else points.push([time, value, same]);
  }
  return points.reverse();
}

export function sinceVisit(history: unknown, marker: number, asOf: number, current: number | null) {
  const absent = { baseline: null, delta: null };
  if (!Array.isArray(history) || !Number.isFinite(marker) || !Number.isFinite(asOf)) return absent;
  let previous: VisitPoint | undefined;
  for (const point of history) {
    if (!Array.isArray(point) || point.length !== 3) return absent;
    const [time, value, same] = point;
    if (!Number.isSafeInteger(time) || time > asOf || (previous && time <= previous[0]) ||
      (value !== null && !validScore(value)) || typeof same !== 'boolean') return absent;
    if (time > marker) break;
    previous = [time, value, same];
  }
  const baseline = previous?.[1] ?? null;
  const delta = previous?.[2] && marker < asOf && baseline !== null && validScore(current)
    ? Number((current - baseline).toFixed(8)) : null;
  return { baseline, delta };
}

export function deltaText(n: number | null, english: boolean) {
  if (n === null) return english ? 'N/C' : 'N.C.';
  if (n === 0) return english ? 'Flat' : 'Stable';
  const amount = Math.abs(n).toLocaleString(english ? 'en-GB' : 'fr-FR', { maximumFractionDigits: 8 });
  return (n > 0 ? '+' : '−') + amount + (Math.abs(n) > 1 ? ' pts' : ' pt');
}
