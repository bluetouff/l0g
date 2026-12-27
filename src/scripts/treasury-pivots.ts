import archivedPivots from '../data/treasury-pivots.json' with { type: 'json' };
import { treasuryCopy, treasuryFormat, type TreasuryLanguage } from '../lib/treasury-copy.ts';
import type { TreasuryPivots } from '../lib/treasury-live.ts';
import { pivotAxes, pivotMetrics, pivotTypes } from '../lib/treasury-pivot-config.mjs';
import { pivotDisplay, type TreasuryMetric } from '../lib/treasury-pivot-display.ts';

export function setupTreasuryPivot(root: HTMLElement, lang: TreasuryLanguage) {
  const copy = treasuryCopy[lang];
  const format = treasuryFormat(lang);
  let pivots: TreasuryPivots = archivedPivots;
  const pivot = root.querySelector<HTMLElement>('[data-treasury-pivot]');
  const form = pivot?.querySelector<HTMLFormElement>('form');
  const body = pivot?.querySelector<HTMLTableSectionElement>('tbody');
  const status = pivot?.querySelector<HTMLElement>('[role=status]');
  const header = pivot?.querySelector<HTMLElement>('[data-pivot-axis]');
  const caption = pivot?.querySelector<HTMLTableCaptionElement>('caption');

  if (!form || !body || !status || !header || !caption) return undefined;
  form.addEventListener('submit', (event) => event.preventDefault());
  const render = () => {
    const values = new FormData(form);
    const period = String(values.get('period'));
    const axis = String(values.get('axis'));
    const issuance = String(values.get('issuance'));
    const metric = String(values.get('metric'));
    if (
      !Object.hasOwn(pivots.groups, period) || !Object.hasOwn(pivotAxes, axis) ||
      !Object.hasOwn(pivotTypes, issuance) || !Object.hasOwn(pivotMetrics, metric)
    ) {
      status.textContent = copy.invalid;
      body.replaceChildren();
      return;
    }

    const activePeriod = period as keyof typeof pivots.groups;
    const activeAxis = axis as keyof typeof pivotAxes;
    const activeIssuance = issuance as keyof typeof pivotTypes;
    const activeMetric = metric as TreasuryMetric;
    const [total, ...rows] = pivots.groups[activePeriod][activeAxis][activeIssuance];
    const ordered = total ? [...rows.reverse(), total] : [];
    const fragment = document.createDocumentFragment();
    for (const entry of ordered) {
      const row = document.createElement('tr');
      const label = document.createElement('th');
      label.scope = 'row';
      label.textContent = entry.label === null ? copy.entirePeriod : String(entry.label);
      if (entry.label === null) row.className = 'pivot-total';
      row.append(label);
      for (const values of entry.values) {
        const cell = document.createElement('td');
        cell.textContent = pivotDisplay(activeMetric, values, lang);
        row.append(cell);
      }
      fragment.append(row);
    }
    const { from, to } = pivots.windows[activePeriod];
    status.textContent = `${format.date(from)}${copy.rangeSeparator}${format.date(to)} · ${copy.types[activeIssuance]}`;
    header.textContent = copy.axes[activeAxis];
    caption.textContent = copy.measures[activeMetric];
    body.replaceChildren(fragment);
  };
  form.addEventListener('change', render);
  form.hidden = false;
  return (results: TreasuryPivots) => {
    pivots = results;
    render();
  };
}
