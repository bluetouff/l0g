import { treasuryChart, treasuryTimeline, type TreasuryChartMeasure } from '../lib/treasury-auction-chart.ts';
import { treasuryCopy, treasuryFormat, type TreasuryLanguage } from '../lib/treasury-copy.ts';
import type { LiveTreasuryBundle } from '../lib/treasury-live.ts';

export function updateTreasuryTime(element: HTMLTimeElement | null, iso: string, text: string) {
  if (!element) return;
  element.dateTime = iso;
  element.textContent = text;
}

export function refreshTreasuryCharts(root: HTMLElement, bundle: LiveTreasuryBundle, lang: TreasuryLanguage) {
  const copy = treasuryCopy[lang];
  const format = treasuryFormat(lang);
  const number = new Intl.NumberFormat(copy.locale, { maximumFractionDigits: 2 });
  const chronological = [...bundle.snapshot.rows].reverse();
  for (const figure of root.querySelectorAll<HTMLElement>('[data-treasury-window]')) {
    const name = figure.dataset.treasuryWindow;
    if (!name || !Object.hasOwn(bundle.pivots.windows, name)) continue;
    const { from, to } = bundle.pivots.windows[name as keyof typeof bundle.pivots.windows];
    const rows = chronological.filter((row) => row.auctionDate >= from);
    const timeline = treasuryTimeline(from, to);
    updateTreasuryTime(figure.querySelector('[data-chart-from]'), from, format.date(from));
    updateTreasuryTime(figure.querySelector('[data-chart-to]'), to, format.date(to));
    figure.querySelector('[data-chart-count]')!.textContent = format.integer(rows.length);
    figure.querySelector('.chart-years')!.replaceChildren(...timeline.ticks.map((tick) => {
      const span = document.createElement('span');
      span.classList.toggle('year-start', tick.percent < 5);
      span.style.left = `${tick.percent}%`;
      span.textContent = String(tick.year);
      return span;
    }));

    for (const band of figure.querySelectorAll<HTMLElement>('[data-chart-measure]')) {
      const key = band.dataset.chartMeasure as TreasuryChartMeasure;
      const chart = treasuryChart(rows, key, timeline);
      band.querySelector<HTMLElement>('.chart-row')!.hidden = !chart.ticks.length;
      band.querySelector<HTMLElement>('.chart-unavailable')!.hidden = !!chart.ticks.length;
      band.querySelector('.chart-axis')!.replaceChildren(...chart.ticks.map((tick) => {
        const span = document.createElement('span');
        span.style.top = `${tick.percent}%`;
        span.textContent = number.format(tick.value);
        return span;
      }));
      const label = key === 'highYieldPct' ? `${copy.awarded} (%)` : `${copy.cover} (×)`;
      band.querySelector('svg')!.setAttribute('aria-label',
        `${label} ${copy.perMaturity} · ${format.date(from)}${copy.rangeSeparator}${format.date(to)}`);
      band.querySelector('[data-chart-vertical]')!.setAttribute('d', chart.vertical);
      band.querySelector('[data-chart-horizontal]')!.setAttribute('d', chart.horizontal);
      for (const { maturity, line, area, dots } of chart.series) {
        const group = band.querySelector(`[data-chart-maturity="${maturity}"]`)!;
        group.querySelector('[data-chart-line]')!.setAttribute('d', line);
        group.querySelector('[data-chart-area]')?.setAttribute('d', area);
        group.querySelector('[data-chart-dots]')!.setAttribute('d', dots);
      }
    }
  }
}
