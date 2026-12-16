export const SIGNAL_CHART_DAY_MS = 86_400_000;

export type SignalChartPoint = {
  date: string;
  value: number;
  evidence: 'attested-archive' | 'operational-archive' | 'current-snapshot';
  methodologyVersion: string | null;
};

export type SignalChartSeries = {
  key: string;
  name: string;
  color: string;
  dashPattern?: string;
  points: SignalChartPoint[];
};

export type SignalChartMove = {
  key: string;
  name: string;
  baseline: SignalChartPoint | null;
  latest: SignalChartPoint | null;
  delta: number | null;
  direction: 'up' | 'down' | 'flat' | 'missing';
};

export type SignalChartSnapshot = {
  start: number;
  end: number;
  series: Array<SignalChartSeries & { visiblePoints: SignalChartPoint[] }>;
  moves: SignalChartMove[];
  counts: { up: number; down: number; flat: number; missing: number };
  strongest: SignalChartMove | null;
};

function sortedNumericPoints(points: SignalChartPoint[]) {
  return points
    .filter((point) => Number.isFinite(point.value) && Number.isFinite(Date.parse(point.date)))
    .sort((left, right) => Date.parse(left.date) - Date.parse(right.date));
}
export function directionForDelta(delta: number | null): SignalChartMove['direction'] {
  if (delta == null || !Number.isFinite(delta)) return 'missing';
  if (delta > 0.5) return 'up';
  if (delta < -0.5) return 'down';
  return 'flat';
}

export function buildSignalChartSnapshot(
  series: SignalChartSeries[],
  start: number,
  end: number,
): SignalChartSnapshot {
  const safeStart = Math.min(start, end);
  const safeEnd = Math.max(start, end);
  const moves: SignalChartMove[] = [];

  const visibleSeries = series.map((item) => {
    const points = sortedNumericPoints(item.points).filter((point) => Date.parse(point.date) <= safeEnd);
    const baseline = points.filter((point) => Date.parse(point.date) <= safeStart).at(-1) ?? null;
    const inWindow = points.filter((point) => {
      const time = Date.parse(point.date);
      return time > safeStart && time <= safeEnd;
    });
    const latest = inWindow.at(-1) ?? null;
    const visiblePoints = baseline ? [baseline, ...inWindow] : inWindow;
    const sameMethod = baseline && latest && visiblePoints.every(
      (point) => point.methodologyVersion === baseline.methodologyVersion,
    );
    const delta = baseline && latest && sameMethod ? latest.value - baseline.value : null;
    moves.push({
      key: item.key,
      name: item.name,
      baseline,
      latest,
      delta,
      direction: directionForDelta(delta),
    });
    return { ...item, visiblePoints };
  });

  const counts = {
    up: moves.filter((move) => move.direction === 'up').length,
    down: moves.filter((move) => move.direction === 'down').length,
    flat: moves.filter((move) => move.direction === 'flat').length,
    missing: moves.filter((move) => move.direction === 'missing').length,
  };
  const strongest = moves
    .filter((move): move is SignalChartMove & { delta: number } => move.delta != null)
    .sort((left, right) => Math.abs(right.delta) - Math.abs(left.delta))[0] ?? null;

  return { start: safeStart, end: safeEnd, series: visibleSeries, moves, counts, strongest };
}

/** One version for the first render and subsequent browser date selections. */
export function frenchChartSummary({ counts, strongest }: SignalChartSnapshot) {
  if (!counts.up && !counts.down && !counts.flat) return 'Aucune série ne dispose de deux publications comparables sur cette période.';
  const movements = [
    counts.up && (counts.up === 1 ? 'un score monte' : counts.up + ' scores montent'),
    counts.down && (counts.down === 1 ? 'un score baisse' : counts.down + ' scores baissent'),
    counts.flat && (counts.flat === 1 ? 'un score reste stable' : counts.flat + ' scores restent stables'),
  ].filter(Boolean).join(', ');
  const largest = strongest?.delta
    ? ' Le plus grand écart concerne ' + strongest.name + ' (' + (strongest.delta > 0 ? '+' : '') +
      strongest.delta.toFixed(1).replace(/\.0$/, '').replace('.', ',') + (Math.abs(strongest.delta) === 1 ? ' point).' : ' points).')
    : '';
  const gaps = counts.missing ? ' Comparaison indisponible pour ' + counts.missing + (counts.missing === 1 ? ' série.' : ' séries.') : '';
  return movements[0].toUpperCase() + movements.slice(1) + '.' + largest + gaps;
}

export function englishChartSummary(snapshot: SignalChartSnapshot) {
  const { counts, strongest } = snapshot;
  const comparable = counts.up + counts.down + counts.flat;
  const movement = comparable
    ? `${counts.up} rose, ${counts.down} fell and ${counts.flat} stayed within half a point of their starting value.`
    : 'No series has comparable readings for this period.';
  const largest = strongest?.delta != null && strongest.delta !== 0
    ? ` The biggest move was in ${strongest.name} (${strongest.delta > 0 ? '+' : ''}${Number(strongest.delta.toFixed(1))} ${Math.abs(strongest.delta) === 1 ? 'point' : 'points'}).`
    : '';
  const missing = counts.missing && comparable
    ? ` A like-for-like comparison is unavailable for ${counts.missing} ${counts.missing === 1 ? 'indicator' : 'indicators'}.`
    : '';
  return movement + largest + missing;
}

export function englishChartPeriod(start: number, end: number) {
  const date = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });
  return `${date.format(start)} to ${date.format(end)} (UTC). We compare the latest reading with the last one published at or before the start of the period.`;
}

/** Restore only chart controls. A custom period includes both UTC calendar days. */
export function chartSelection(
  query: URLSearchParams, keys: string[], first: number, last: number,
) {
  const requested = query.get('window');
  const signal = query.get('signal');
  const isolatedKey = signal && keys.includes(signal) ? signal : null;
  if (requested === 'free') {
    const day = (field: string) => {
      const raw = query.get(field) ?? '';
      if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return NaN;
      const parsed = Date.parse(raw + 'T00:00:00Z');
      return Number.isFinite(parsed) && new Date(parsed).toISOString().slice(0, 10) === raw ? parsed : NaN;
    };
    const start = Math.max(first, day('from'));
    const end = Math.min(last, day('to') + SIGNAL_CHART_DAY_MS - 1);
    if (start <= end) return { isolatedKey, activeWindow: 'free', start, end };
  }
  const activeWindow = requested === '1' || requested === '30' ? requested : '7';
  return { isolatedKey, activeWindow, start: last - Number(activeWindow) * SIGNAL_CHART_DAY_MS, end: last };
}
