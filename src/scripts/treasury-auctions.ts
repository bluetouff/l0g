import type { TreasuryAuction } from '../lib/treasury-auctions.ts';
import {
  auctionCsvLine, auctionResultUrl, auctionSource, csvFileName, csvHeader, filteredCsvFileName, isTreasuryAuction,
  validAuctionDate,
} from '../lib/treasury-auction-row.ts';
import { maturities } from '../lib/treasury-tenors.mjs';
import { treasuryCopy, treasuryFormat, treasuryLanguage, type TreasuryLanguage } from '../lib/treasury-copy.ts';
import { isLiveTreasuryBundle, liveTreasuryCsv, liveTreasuryJson } from '../lib/treasury-live.ts';
import { refreshTreasuryCharts, updateTreasuryTime } from './treasury-live-chart.ts';
import { setupTreasuryPivot } from './treasury-pivots.ts';

const explorer = document.querySelector<HTMLElement>('[data-treasury-explorer]');
const lang = treasuryLanguage(explorer?.dataset.language);
const copy = treasuryCopy[lang];
const format = treasuryFormat(lang);
const setPivots = explorer && setupTreasuryPivot(explorer, lang);
const rangePicker = explorer?.querySelector<HTMLElement>('[data-chart-ranges]');
if (explorer && rangePicker) {
  const charts = [...explorer.querySelectorAll<HTMLElement>('[data-treasury-window]')];
  const buttons = [...rangePicker.querySelectorAll<HTMLButtonElement>('[data-chart-range]')];
  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const chart of charts) chart.hidden = chart.dataset.treasuryWindow !== button.dataset.chartRange;
      for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
    });
  }
  rangePicker.hidden = false;
}

const legend = explorer?.querySelector<HTMLElement>('[data-chart-tenors]');
if (explorer && legend) {
  const buttons = [...legend.querySelectorAll<HTMLButtonElement>('[data-chart-tenor]')];
  const series = [...explorer.querySelectorAll<SVGElement>('[data-chart-maturity]')];
  for (const button of buttons) {
    button.disabled = false;
    button.addEventListener('click', () => {
      const active = button.getAttribute('aria-pressed') === 'true';
      if (active && buttons.every((other) => other === button || other.getAttribute('aria-pressed') === 'false')) return;
      button.setAttribute('aria-pressed', String(!active));
      for (const line of series) {
        if (line.dataset.chartMaturity === button.dataset.chartTenor) line.toggleAttribute('data-muted', active);
      }
    });
  }
}

function shortOffering(amount: string, language: TreasuryLanguage) {
  const amountFormat = treasuryFormat(language);
  const usd = BigInt(amount);
  if (usd % 1_000_000_000n === 0n) {
    const billions = amountFormat.integer(String(usd / 1_000_000_000n));
    return language === 'fr' ? `${billions} Md$` : `$${billions}bn`;
  }
  return language === 'fr' ? `${amountFormat.integer(amount)} $` : `$${amountFormat.integer(amount)}`;
}

function downloadCsv(rows: TreasuryAuction[], filename: string) {
  const csv = [csvHeader, ...rows.map(auctionCsvLine), ''].join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

function renderAuctionRow(template: HTMLTemplateElement, row: TreasuryAuction) {
  const element = template.content.firstElementChild!.cloneNode(true) as HTMLTableRowElement;
  const time = element.querySelector('time')!;
  time.dateTime = row.auctionDate;
  time.textContent = format.date(row.auctionDate);
  element.querySelector('.cusip')!.textContent = row.cusip;
  element.querySelector('.auction-maturity')!.textContent = `${row.maturity} ${copy.yearUnit}`;
  element.querySelector('.table-yield')!.textContent = format.yield(row.highYieldPct);
  element.querySelector('.bid-to-cover')!.textContent = format.decimal(row.bidToCover);
  element.querySelector('.offering-amount')!.textContent = format.integer(row.offeringUsd);
  const issueKind = element.querySelector('.auction-kind')!;
  issueKind.classList.toggle('reopening', row.reopening);
  issueKind.textContent = row.reopening ? copy.reopening : copy.newIssue;
  element.querySelector('.auction-term')!.textContent = row.reopening ? format.term(row.term) : '';
  const link = element.querySelector<HTMLAnchorElement>('.auction-report')!;
  const pdf = auctionResultUrl(row);
  link.href = pdf ?? auctionSource;
  link.textContent = pdf ? 'PDF' : copy.archive;
  if (pdf) link.setAttribute('aria-label', `${copy.officialPdf} ${format.date(row.auctionDate)} (PDF)`);
  return element;
}

const history = explorer?.querySelector<HTMLElement>('[data-auction-history]');
const filters = history?.querySelector<HTMLFormElement>('form');
const from = filters?.querySelector<HTMLInputElement>('[name=from]');
const to = filters?.querySelector<HTMLInputElement>('[name=to]');
const kind = filters?.querySelector<HTMLSelectElement>('[name=kind]');
const maturity = filters?.querySelector<HTMLSelectElement>('[name=maturity]');
const cusip = filters?.querySelector<HTMLInputElement>('[name=cusip]');
const resultStatus = history?.querySelector<HTMLElement>('[role=status]');
const exportButton = filters?.querySelector<HTMLButtonElement>('[data-filtered-export]');
const results = history?.querySelector<HTMLElement>('[data-results]');
const body = history?.querySelector<HTMLTableSectionElement>('[data-auction-body]');
const rowTemplate = history?.querySelector<HTMLTemplateElement>('[data-auction-row]');
const pages = history?.querySelector<HTMLElement>('[data-auction-pages]');
const prev = pages?.querySelector<HTMLButtonElement>('[data-auction-prev]');
const next = pages?.querySelector<HTMLButtonElement>('[data-auction-next]');

if (history && filters && from && to && kind && maturity && cusip && resultStatus && results &&
  body && rowTemplate && exportButton && pages && prev && next) {
  const pageSize = Number(history.dataset.pageSize);
  const totalRows = Number(history.dataset.auctionCount);
  const liveStatus = explorer?.querySelector<HTMLElement>('[data-treasury-update]');
  const liveTimestamp = liveStatus?.querySelector('time')?.textContent ?? '';
  let page = 0;
  let version = 0;
  let observations: Promise<TreasuryAuction[]> | undefined;

  const getObservations = () => {
    observations ??= fetch('./observations.json', { redirect: 'error' }).then(async (response) => {
      if (!response.ok) throw new Error('Données indisponibles.');
      const rows: unknown = await response.json();
      if (!Array.isArray(rows) || rows.length !== totalRows || !rows.every(isTreasuryAuction)) {
        throw new Error('Instantané invalide.');
      }
      return rows;
    }).catch((error: unknown) => {
      observations = undefined;
      throw error;
    });
    return observations;
  };

  function getSelection() {
    const selection = {
      from: from!.value,
      to: to!.value,
      kind: kind!.value,
      maturity: maturity!.value,
      cusip: cusip!.value.trim().toUpperCase(),
    };
    if ((selection.from && !validAuctionDate(selection.from)) || (selection.to && !validAuctionDate(selection.to)) ||
      (selection.from && selection.to && selection.from > selection.to)) {
      return { error: copy.invalidDate };
    }
    if (!['', 'new', 'reopening'].includes(selection.kind) ||
      (selection.maturity && !maturities.some((tenor) => String(tenor) === selection.maturity)) ||
      !/^[0-9A-Z]{0,9}$/.test(selection.cusip)) {
      return { error: copy.invalidCusip };
    }
    return { selection };
  }

  const matching = (rows: TreasuryAuction[], selection: NonNullable<ReturnType<typeof getSelection>['selection']>) =>
    rows.filter((row) =>
      (!selection.from || row.auctionDate >= selection.from) &&
      (!selection.to || row.auctionDate <= selection.to) &&
      (!selection.maturity || String(row.maturity) === selection.maturity) &&
      (!selection.kind || row.reopening === (selection.kind === 'reopening')) &&
      row.cusip.includes(selection.cusip),
    );

  const refresh = async (target: number) => {
    const request = ++version;
    const { error, selection } = getSelection();
    if (!selection) {
      resultStatus.textContent = error;
      results.hidden = true;
      prev.disabled = next.disabled = exportButton.disabled = true;
      return;
    }
    prev.disabled = next.disabled = exportButton.disabled = true;
    resultStatus.textContent = copy.loading;
    try {
      const rows = matching(await getObservations(), selection);
      if (request !== version) return;
      const count = rows.length;
      page = Math.min(Math.max(0, target), Math.max(0, Math.ceil(count / pageSize) - 1));
      const start = page * pageSize;
      const end = Math.min(start + pageSize, count);
      body.replaceChildren(...rows.slice(start, end).map((row) => renderAuctionRow(rowTemplate, row)));
      results.scrollTop = 0;
      results.hidden = count === 0;
      exportButton.disabled = count === 0;
      prev.disabled = page === 0;
      next.disabled = end >= count;
      resultStatus.textContent = count
        ? `${format.integer(count)} ${copy.numberOfAuctions} · ${format.integer(start + 1)}–${format.integer(end)} ${copy.showing}`
        : copy.empty;
    } catch {
      if (request !== version) return;
      results.hidden = true;
      resultStatus.textContent = copy.tableUnavailable;
    }
  };

  filters.hidden = false;
  pages.hidden = false;
  filters.addEventListener('input', () => void refresh(0));
  filters.addEventListener('submit', (event) => {
    event.preventDefault();
    void refresh(0);
  });
  filters.addEventListener('reset', (event) => {
    event.preventDefault();
    for (const control of [from, to, kind, maturity, cusip]) control.value = '';
    void refresh(0);
  });
  prev.addEventListener('click', () => void refresh(page - 1));
  next.addEventListener('click', () => void refresh(page + 1));
  exportButton.addEventListener('click', async () => {
    const { selection } = getSelection();
    if (!selection) return;
    try {
      const rows = matching(await getObservations(), selection);
      if (!rows.length) return;
      downloadCsv(rows, filteredCsvFileName);
    } catch {
      resultStatus.textContent = copy.exportUnavailable;
    }
  });

  if (explorer && liveStatus) {
    const root = explorer;
    const indicator = liveStatus;
    void (async () => {
      try {
        const response = await fetch(liveTreasuryJson, { redirect: 'error', signal: AbortSignal.timeout(8000) });
        if (!response.ok) throw new Error('Treasury status unavailable.');
        const bundle: unknown = await response.json();
        if (!isLiveTreasuryBundle(bundle)) throw new Error('Invalid Treasury bundle.');

        const rows = bundle.snapshot.rows;
        observations = Promise.resolve(rows);
        const earliest = rows.at(-1)!.auctionDate;
        const latest = rows[0].auctionDate;
        from.min = to.min = earliest;
        from.max = to.max = latest;
        updateTreasuryTime(root.querySelector('[data-history-start]'), earliest, format.date(earliest));
        updateTreasuryTime(root.querySelector('[data-history-end]'), latest, format.date(latest));
        const { Note, Bond } = bundle.snapshot.sources;
        updateTreasuryTime(root.querySelector('[data-source-note]'), Note.retrievedAt, format.date(Note.retrievedAt));
        updateTreasuryTime(root.querySelector('[data-source-bond]'), Bond.retrievedAt, format.date(Bond.retrievedAt));

        const seven = rows.find((row) => row.maturity === 7)!;
        updateTreasuryTime(root.querySelector('[data-latest-date]'), seven.auctionDate, format.date(seven.auctionDate));
        root.querySelector('[data-latest-yield]')!.textContent = format.decimal(seven.highYieldPct);
        root.querySelector<HTMLElement>('[data-latest-yield-unit]')!.hidden = seven.highYieldPct === null;
        root.querySelector('[data-latest-cover]')!.textContent = format.decimal(seven.bidToCover);
        root.querySelector<HTMLElement>('[data-latest-cover-unit]')!.hidden = seven.bidToCover === null;
        root.querySelector('[data-latest-offer]')!.textContent = shortOffering(seven.offeringUsd, lang);
        root.querySelector<HTMLAnchorElement>('[data-latest-report]')!.href = auctionResultUrl(seven) ?? auctionSource;

        refreshTreasuryCharts(root, bundle, lang);
        setPivots?.(bundle.pivots);
        void refresh(0);

        const link = root.querySelector<HTMLAnchorElement>('[data-full-csv]')!;
        link.href = liveTreasuryCsv;
        link.querySelector('[data-full-csv-label]')!.textContent = copy.fullCsv;
        link.addEventListener('click', (event) => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          downloadCsv(rows, csvFileName);
        });

        const tooOld = Date.now() - Date.parse(bundle.attemptedAt) > 4 * 86_400_000;
        const label = bundle.status === 'unavailable' ? copy.liveUnavailable : tooOld ? copy.stale : copy.live;
        const checked = bundle.status === 'ok' ? bundle.attemptedAt : Note.retrievedAt;
        indicator.textContent = `${label} · ${format.date(checked)}`;
      } catch {
        indicator.textContent = `${copy.liveUnavailable} · ${liveTimestamp}`;
      }
    })();
  }
}
