import { DAY, dailySeries, indexReadings, trailingStart, utcDay, type Reading } from './history-view.ts';

export const sheetPeriods = ['7d', '1m', '3m', 'all'] as const;
export type SheetPeriod = (typeof sheetPeriods)[number];

export type SheetView = 'overview' | 'moves' | 'verify';

export function parseSheetLocation(hash: string, rows: readonly Reading[]): { view: SheetView; reading?: Reading } | null {
  if (hash === '#overview') return { view: 'overview' };
  if (hash === '#moves') return { view: 'moves' };
  if (hash === '#verify') return { view: 'verify' };
  const match = /^#verify\/(\d{10,15})\/(\d{1,4})$/.exec(hash);
  if (!match || match[0] !== hash) return null;
  const time = Number(match[1]);
  const ordinal = Number(match[2]);
  return { view: 'verify', reading: rows.filter(row => row[0] === time)[ordinal] };
}

export function sheetDays(rows: Reading[], period: SheetPeriod) {
  if (!rows.length) return { times: [], readings: [], breaks: new Set<number>() };
  const last = utcDay(rows[rows.length - 1][0]);
  const first = utcDay(rows[0][0]);
  const start = period === 'all' ? first : Math.max(first,
    period === '7d' ? last - 6 * DAY : trailingStart(last, period === '3m' ? 3 : 1));
  const times = Array.from({ length: (last - start) / DAY + 1 }, (_, index) => start + index * DAY);
  return { times, ...dailySeries(indexReadings(period === 'all' ? rows : rows.filter(row => row[0] >= start)), times) };
}

export function sheetMoves(rows: Reading[]) {
  const moves: number[] = [];
  for (let i = 1; i < rows.length; i++) {
    const [before, after] = [rows[i - 1], rows[i]];
    if (before[1] == null || after[1] == null || before[1] === after[1]) continue;
    // Do not infer a direction across an archive gap or an ambiguous timestamp.
    if (before[0] === after[0] || rows[i - 2]?.[0] === before[0] ||
      rows[i + 1]?.[0] === after[0] || utcDay(after[0]) - utcDay(before[0]) > DAY) continue;
    if (before[3] && after[3] && before[3] !== after[3]) continue;
    moves.push(i);
  }
  return moves.reverse();
}

export function moveTimeline(rows: Reading[], index: number) {
  const after = rows[index];
  const before = rows[index - 1];
  if (!after || !before) return [];
  const day = utcDay(after[0]);
  const start = before[0] < day ? before[0] : day;
  return rows.filter(row => row[0] >= start && row[0] < day + DAY);
}

export function readingLabel(english: boolean) {
  const t = (fr: string, en: string) => english ? en : fr;
  const locale = t('fr-FR', 'en-GB');
  const date = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format;
  const short = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', timeZone: 'UTC' }).format;
  const long = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format;
  const clock = (ms: number, seconds = false) => new Date(ms).toISOString().slice(11, seconds ? 19 : 16);
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 8 }).format;
  const value = (row?: Reading) => row?.[1] == null ? '·' : number(row[1]);
  const count = (n: number) => number(n) + ' ' + (n === 1 ? t('relevé', 'reading') : t('relevés', 'readings'));
  const delta = (n: number) => (n > 0 ? '+' : n < 0 ? '−' : '') + number(Math.abs(n)) + (Math.abs(n) > 1 ? ' pts' : ' pt');
  const quality = (row: Reading) => ({
    ok: t('Nominale', 'Normal'), partial: t('Réduite', 'Partial'), delayed: t('Différée', 'Delayed'),
    fallback: t('Source de repli', 'Fallback'), unknown: t('Inconnue', 'Unknown'),
  })[row[2]];
  const origin = (row: Reading) => ({
    archive: t('Archive attestée', 'Attested archive'), log: t('Journal opérationnel', 'Operational log'),
    snapshot: t('Publication courante', 'Current release'),
  })[row[4]];
  return { t, date, short, long, clock, number, value, count, delta, quality, origin };
}
