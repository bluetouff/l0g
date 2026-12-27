import { pivotMetrics } from './treasury-pivot-config.mjs';
import { treasuryCopy, type TreasuryLanguage } from './treasury-copy.ts';

export type TreasuryMetric = keyof typeof pivotMetrics;

const order = Object.keys(pivotMetrics);

export function pivotDisplay(metric: TreasuryMetric, values: (number | null)[], lang: TreasuryLanguage) {
  const value = values[order.indexOf(metric)];
  if (value == null) return metric === 'count' ? '0' : lang === 'fr' ? 'n.d.' : 'N/A';
  const { locale } = treasuryCopy[lang];
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  const ratio = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (metric === 'yield') return `${ratio.format(value)}${lang === 'fr' ? ' %' : '%'}`;
  if (metric === 'cover') return `${ratio.format(value)} ×`;
  if (metric === 'offer') return lang === 'fr' ? `${number.format(value / 1e9)} Md$` : `$${number.format(value / 1e9)}bn`;
  return number.format(value);
}
