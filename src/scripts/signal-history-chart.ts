import {
  buildSignalChartSnapshot, chartSelection, frenchChartSummary, englishChartSummary, englishChartPeriod,
  SIGNAL_CHART_DAY_MS,
  type SignalChartPoint,
  type SignalChartSeries,
} from '../lib/signal-chart.ts';

const SVG_NS = 'http://www.w3.org/2000/svg';
const HEIGHT = 360;
const PAD_X = 50;
const PAD_TOP = 32;
const PAD_BOTTOM = 48;
const PLOT_HEIGHT = HEIGHT - PAD_TOP - PAD_BOTTOM;
const english = document.documentElement.lang === 'en';
const EVIDENCE_LABELS: Record<SignalChartPoint['evidence'], string> = {
  'operational-archive': english ? 'operational log' : 'historique opérationnel',
  'attested-archive': english ? 'attested archive' : 'archive attestée',
  'current-snapshot': english ? 'current snapshot' : 'point courant',
};

function svgElement<K extends keyof SVGElementTagNameMap>(name: K, attributes: Record<string, string | number> = {}) {
  const element = document.createElementNS(SVG_NS, name);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, String(value));
  return element;
}

function formatDate(value: string | number) {
  return new Intl.DateTimeFormat(english ? 'en-GB' : 'fr-FR', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'UTC',
  }).format(new Date(value));
}

function formatAxisDate(value: number) {
  return new Intl.DateTimeFormat(english ? 'en-GB' : 'fr-FR', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(new Date(value));
}

function methodLabel(version: string | null) {
  if (english) return version ? `Method v${version}` : 'Method version unavailable';
  return version ? `méthode v${version}` : 'méthode non versionnée';
}

document.querySelectorAll<HTMLElement>('[data-signal-history-chart]').forEach((root) => {
  if (root.dataset.ready === 'true') return;
  const dataNode = root.querySelector<HTMLElement>('[data-chart-data]');
  const layer = root.querySelector<SVGGElement>('[data-series-layer]');
  const startLabel = root.querySelector<SVGTextElement>('[data-axis-start]');
  const endLabel = root.querySelector<SVGTextElement>('[data-axis-end]');
  const summary = root.querySelector<HTMLElement>('[data-chart-summary]');
  const subtitle = root.querySelector<HTMLElement>('[data-chart-subtitle]');
  const tooltip = root.querySelector<HTMLElement>('[data-chart-tooltip]');
  const tooltipDate = root.querySelector<HTMLElement>('[data-tooltip-date]');
  const tooltipName = root.querySelector<HTMLElement>('[data-tooltip-name]');
  const tooltipValue = root.querySelector<HTMLElement>('[data-tooltip-value]');
  const tooltipEvidence = root.querySelector<HTMLElement>('[data-tooltip-evidence]');
  const tooltipMethod = root.querySelector<HTMLElement>('[data-tooltip-method]');
  const plot = root.querySelector<SVGSVGElement>('[data-chart-plot]');
  const freeRange = root.querySelector<HTMLElement>('[data-free-range]');
  const startInput = root.querySelector<HTMLInputElement>('[data-range-start]');
  const endInput = root.querySelector<HTMLInputElement>('[data-range-end]');
  if (!dataNode || !layer || !startLabel || !endLabel || !summary || !subtitle || !tooltip || !plot || !freeRange || !startInput || !endInput) return;
  const chartLayer = layer;
  const chartStartLabel = startLabel;
  const chartEndLabel = endLabel;
  const chartSummary = summary;
  const chartSubtitle = subtitle;
  const chartTooltip = tooltip;
  const chartPlot = plot;
  let width = chartPlot.viewBox.baseVal.width;

  let series: SignalChartSeries[];
  try {
    series = JSON.parse(dataNode.textContent || '[]') as SignalChartSeries[];
  } catch {
    return;
  }
  const allDates = series.flatMap((item) => item.points.map((point) => Date.parse(point.date))).filter(Number.isFinite);
  if (!allDates.length) return;
  const absoluteStart = Math.min(...allDates);
  const until = Number(root.dataset.until);
  const absoluteEnd = Number.isFinite(until) ? until : Math.max(...allDates);
  const keys = series.map(item => item.key);
  let { start, end, isolatedKey, activeWindow } = chartSelection(
    new URLSearchParams(location.search), keys, absoluteStart, absoluteEnd,
  );

  function saveSelection() {
    const url = new URL(location.href);
    url.searchParams.set('window', activeWindow);
    if (isolatedKey) url.searchParams.set('signal', isolatedKey);
    else url.searchParams.delete('signal');
    if (activeWindow === 'free') {
      url.searchParams.set('from', new Date(start).toISOString().slice(0, 10));
      url.searchParams.set('to', new Date(end).toISOString().slice(0, 10));
    } else {
      url.searchParams.delete('from');
      url.searchParams.delete('to');
    }
    // Keep the chart usable if browser policy disables URL updates.
    try { history.replaceState(history.state, '', url); } catch { /* selection remains local */ }
  }

  startInput.min = new Date(absoluteStart).toISOString().slice(0, 10);
  startInput.max = new Date(absoluteEnd).toISOString().slice(0, 10);
  startInput.value = new Date(Math.max(start, absoluteStart)).toISOString().slice(0, 10);
  endInput.min = startInput.min;
  endInput.max = startInput.max;
  endInput.value = new Date(end).toISOString().slice(0, 10);

  function xFor(date: string) {
    const ratio = Math.max(0, Math.min(1, (Date.parse(date) - start) / Math.max(1, end - start)));
    return PAD_X + ratio * (width - 2 * PAD_X);
  }

  function yFor(value: number) {
    return HEIGHT - PAD_BOTTOM - (value / 100) * PLOT_HEIGHT;
  }

  function hideTooltip() {
    chartTooltip.hidden = true;
  }

  function showTooltip(point: SignalChartPoint, item: SignalChartSeries, x: number, y: number) {
    if (tooltipDate) tooltipDate.textContent = formatDate(point.date) + ' UTC';
    if (tooltipName) tooltipName.textContent = item.name;
    if (tooltipValue) tooltipValue.textContent = `${point.value}/100`;
    if (tooltipEvidence) tooltipEvidence.textContent = EVIDENCE_LABELS[point.evidence];
    if (tooltipMethod) tooltipMethod.textContent = methodLabel(point.methodologyVersion);
    chartTooltip.hidden = false;
    const plotRect = chartPlot.getBoundingClientRect();
    const rootRect = chartPlot.parentElement!.getBoundingClientRect();
    const cssX = plotRect.left - rootRect.left + (x / width) * plotRect.width;
    const cssY = plotRect.top - rootRect.top + (y / HEIGHT) * plotRect.height;
    const tooltipWidth = chartTooltip.offsetWidth;
    const left = Math.max(8, Math.min(rootRect.width - tooltipWidth - 8, cssX - tooltipWidth / 2));
    chartTooltip.style.left = `${left}px`;
    chartTooltip.style.top = `${Math.max(8, cssY - chartTooltip.offsetHeight - 16)}px`;
  }

  function renderSummary(snapshot: ReturnType<typeof buildSignalChartSnapshot>) {
    if (english) {
      chartSummary.textContent = englishChartSummary(snapshot);
      chartSubtitle.textContent = englishChartPeriod(start, end);
      return;
    }
    chartSummary.textContent = frenchChartSummary(snapshot);
    chartSubtitle.textContent = `Fenêtre du ${formatDate(start)} au ${formatDate(end)} UTC. La comparaison prend le dernier point publié au plus tard au début de la période.`;
  }

  function renderLegendState(moves: ReturnType<typeof buildSignalChartSnapshot>['moves']) {
    root.querySelectorAll<HTMLButtonElement>('[data-series-toggle]').forEach((button) => {
      const selected = isolatedKey === button.dataset.seriesToggle;
      button.setAttribute('aria-pressed', String(selected));
      button.classList.toggle('is-selected', selected);
      if (!button.querySelector('[data-series-score]')) return;
      const move = moves.find(item => item.key === button.dataset.seriesToggle);
      const unavailable = english ? 'n/a' : 'n/d';
      const delta = move?.delta;
      button.querySelector('[data-series-score]')!.textContent = (move?.baseline?.value ?? unavailable) + ' → ' + (move?.latest?.value ?? unavailable);
      button.querySelector('[data-series-delta]')!.textContent = delta == null
        ? unavailable : (delta > 0 ? '+' : '') + String(delta);
    });
  }

  function renderChart() {
    hideTooltip();
    const snapshot = buildSignalChartSnapshot(series, start, end);
    chartLayer.replaceChildren();
    chartStartLabel.textContent = formatAxisDate(start);
    chartEndLabel.textContent = formatAxisDate(end);

    for (const item of snapshot.series) {
      if (isolatedKey && isolatedKey !== item.key) continue;
      const points = item.visiblePoints;
      if (!points.length) continue;
      const coordinates = points.map((point) => ({ point, x: xFor(point.date), y: yFor(point.value) }));
      const pathData = coordinates.map(({ point, x, y }, index) => {
        const continuous = index > 0 && !point.breakBefore;
        return `${continuous ? 'L' : 'M'} ${x.toFixed(2)} ${y.toFixed(2)}`;
      }).join(' ');

      const path = svgElement('path', {
        d: pathData,
        fill: 'none',
        stroke: item.color,
        'stroke-width': isolatedKey ? 3.6 : 2.8,
        'stroke-dasharray': item.dashPattern || '',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
      });
      chartLayer.append(path);

      for (const coordinate of coordinates) {
        const { point, x, y } = coordinate;
        const group = svgElement('g', { transform: `translate(${x} ${y})` });
        group.classList.add('chart-point');
        const title = svgElement('title');
        title.textContent = `${item.name} · ${formatDate(point.date)} UTC · ${point.value}/100 · ${EVIDENCE_LABELS[point.evidence]} · ${methodLabel(point.methodologyVersion)}`;
        group.append(title);
        if (point.evidence === 'current-snapshot') {
          group.append(svgElement('rect', {
            x: -4,
            y: -4,
            width: 8,
            height: 8,
            rx: 1,
            fill: item.color,
            stroke: '#f8fafc',
            'stroke-width': 1.2,
          }));
        } else {
          group.append(svgElement('circle', {
            cx: 0,
            cy: 0,
            r: 3.6,
            fill: point.evidence === 'attested-archive' ? item.color : 'var(--color-surface)',
            stroke: item.color,
            'stroke-width': point.evidence === 'attested-archive' ? 1 : 1.7,
          }));
        }
        const hit = svgElement('circle', {
          cx: 0,
          cy: 0,
          r: 12,
          fill: 'transparent',
          stroke: 'transparent',
          tabindex: 0,
          role: 'button',
          'aria-label': `${item.name}, ${formatDate(point.date)} UTC, ${point.value} ${english ? 'out of' : 'sur'} 100, ${EVIDENCE_LABELS[point.evidence]}, ${methodLabel(point.methodologyVersion)}`,
        });
        hit.addEventListener('pointerenter', () => showTooltip(point, item, x, y));
        hit.addEventListener('pointerdown', (event) => {
          event.preventDefault();
          showTooltip(point, item, x, y);
        });
        hit.addEventListener('focus', () => showTooltip(point, item, x, y));
        hit.addEventListener('blur', hideTooltip);
        group.append(hit);
        chartLayer.append(group);
      }
    }
    renderSummary(snapshot);
    renderLegendState(snapshot.moves);
    root.querySelectorAll<HTMLElement>('[data-series-links]').forEach(links => {
      links.hidden = links.dataset.seriesLinks !== isolatedKey;
    });
  }

  root.querySelectorAll<HTMLButtonElement>('[data-window]').forEach((button) => {
    const current = button.dataset.window === activeWindow;
    button.classList.toggle('is-active', current);
    button.setAttribute('aria-pressed', String(current));
    freeRange.hidden = activeWindow !== 'free';
    button.addEventListener('click', () => {
      const days = button.dataset.window;
      activeWindow = days || '7';
      root.querySelectorAll<HTMLButtonElement>('[data-window]').forEach((item) => {
        const selected = item === button;
        item.setAttribute('aria-pressed', String(selected));
        item.classList.toggle('is-active', selected);
      });
      const isFree = days === 'free';
      freeRange.hidden = !isFree;
      if (!isFree) {
        end = absoluteEnd;
        start = end - Number(days) * SIGNAL_CHART_DAY_MS;
        startInput.value = new Date(Math.max(start, absoluteStart)).toISOString().slice(0, 10);
        endInput.value = new Date(end).toISOString().slice(0, 10);
        saveSelection();
        renderChart();
      }
    });
  });

  root.querySelector<HTMLButtonElement>('[data-range-apply]')?.addEventListener('click', () => {
    const parsedStart = Date.parse(`${startInput.value}T00:00:00Z`);
    const parsedEnd = Date.parse(`${endInput.value}T23:59:59.999Z`);
    startInput.setCustomValidity('');
    if (!startInput.reportValidity() || !endInput.reportValidity()) return;
    if (!Number.isFinite(parsedStart) || !Number.isFinite(parsedEnd) || parsedStart > parsedEnd) {
      startInput.setCustomValidity(english ? 'Choose a start date no later than the end date.' : 'La date de début doit précéder la date de fin.');
      startInput.reportValidity();
      return;
    }
    start = Math.max(absoluteStart, parsedStart);
    end = Math.min(absoluteEnd, parsedEnd);
    saveSelection();
    renderChart();
  });

  root.querySelectorAll<HTMLButtonElement>('[data-series-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      isolatedKey = isolatedKey === button.dataset.seriesToggle ? null : button.dataset.seriesToggle || null;
      saveSelection();
      renderChart();
    });
  });

  chartPlot.addEventListener('pointerleave', (event) => {
    if (!(event.relatedTarget instanceof Element) || !chartTooltip.contains(event.relatedTarget)) hideTooltip();
  });
  chartPlot.addEventListener('pointerdown', (event) => {
    if (event.target === chartPlot) hideTooltip();
  });
  // Keep the text and point markers at their intended size on narrow plots.
  if ('ResizeObserver' in window) {
    new ResizeObserver(([entry]) => {
      const nextWidth = Math.round(entry.contentRect.width);
      if (nextWidth < 2 * PAD_X || nextWidth === width) return;
      width = nextWidth;
      chartPlot.setAttribute('viewBox', '0 0 ' + width + ' ' + HEIGHT);
      chartPlot.querySelector('[data-grid-background]')?.setAttribute('width', String(width - 2 * PAD_X));
      chartPlot.querySelectorAll('.grid-line').forEach(line => line.setAttribute('x2', String(width - PAD_X)));
      chartEndLabel.setAttribute('x', String(width - PAD_X));
      renderChart();
    }).observe(chartPlot);
  }
  root.dataset.ready = 'true';
  renderChart();
});
