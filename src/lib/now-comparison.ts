import type { buildRiskDiffSurface } from './risk-diff.ts';
import { isRiskSignalUnavailable, type RiskSignalHealth } from '../config/risk-signals.ts';

type Period = ReturnType<typeof buildRiskDiffSurface>['windows'][number];
type Reading = RiskSignalHealth & { key: string; value?: number | null };

// An archived number alone does not make a current signal publishable.
export function nowComparison(windows: Period[], readings: Reading[]) {
  const available = new Set(readings.filter((signal) =>
    Number.isFinite(signal.value) && !isRiskSignalUnavailable(signal)).map(({ key }) => key));

  function compare(selected: Period) {
    const { rising, falling, flat } = selected.signalMoves;
    const comparable = (item: typeof rising[number]) =>
      available.has(item.instrument) && item.limitations.length === 0 &&
      item.delta != null && item.current?.value != null && item.current.seriesDate > selected.since &&
      item.baseline?.value != null;
    const moves = [...rising, ...falling].filter(comparable)
      .sort((a, b) => Math.abs(b.delta ?? 0) - Math.abs(a.delta ?? 0));
    const stable = flat.filter(comparable);
    return { selected, moves, example: moves[0] ?? stable[0], count: moves.length + stable.length };
  }

  const week = compare(windows.find((period) => period.window === '7d') ?? windows[0]);
  const day = windows.find((period) => period.window === '1d');
  if (week.count || !day) return week;
  const daily = compare(day);
  return daily.count ? daily : week;
}
