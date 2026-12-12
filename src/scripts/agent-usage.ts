import { totalHttpRequests } from '../lib/traffic-summary.mjs';
const en = document.documentElement.lang === 'en';
const t = (fr: string, english: string) => en ? english : fr;
const locale = en ? 'en-GB' : 'fr-FR';
const noData = t('n.d.', 'n/a');
const root = document.querySelector<HTMLElement>('[data-mcp-usage]');
const status = root?.querySelector<HTMLElement>('[data-usage-status]');
const endpoints = root?.querySelector<HTMLTableSectionElement>('[data-usage-endpoints]');
const daily = root?.querySelector<HTMLTableSectionElement>('[data-usage-daily]');
const clients = root?.querySelector<HTMLTableSectionElement>('[data-usage-clients]');
const secondaryTools = root?.querySelector<HTMLTableSectionElement>('[data-usage-secondary-tools]');
const taxonomyStatus = root?.querySelector<HTMLElement>('[data-taxonomy-status]');
const count = new Intl.NumberFormat(locale);
const percent = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 });

function addRow(target: HTMLTableSectionElement | null | undefined, label: string, value: number | string) {
  if (!target) return;
  const row = document.createElement('tr');
  const name = document.createElement('td');
  const total = document.createElement('td');
  name.textContent = label;
  total.textContent = typeof value === 'number' ? count.format(value) : value;
  row.append(name, total);
  target.append(row);
}

function addEmpty(target: HTMLTableSectionElement | null | undefined, message: string) {
  if (!target || target.children.length) return;
  const row = document.createElement('tr');
  const cell = document.createElement('td');
  cell.colSpan = 2;
  cell.textContent = message;
  row.append(cell);
  target.append(row);
}

try {
  const response = await fetch('/api/mcp/usage', { headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error('usage_report_unavailable');
  const report = await response.json();
  if (!report.enabled) throw new Error('usage_collection_disabled');

  for (const element of root?.querySelectorAll<HTMLElement>('[data-usage-stat]') ?? []) {
    const key = element.dataset.usageStat ?? '';
    const value = report.totals?.[key];
    element.textContent = key.endsWith('_rate')
      ? (typeof value === 'number' ? percent.format(value) : noData)
      : (typeof value === 'number' ? count.format(value) : noData);
  }

  const product = report.product_kpi ?? {};
  for (const element of root?.querySelectorAll<HTMLElement>('[data-product-stat]') ?? []) {
    const key = element.dataset.productStat ?? '';
    const value = key === 'latency_p95'
      ? product.latency_ms?.p95
      : key === 'active_days' || key === 'repeat_active_days'
        ? product.recurring_usage?.[key]
        : product[key];
    element.textContent = key === 'latency_p95'
      ? (typeof value === 'number' ? `${count.format(value)} ms` : t('À mesurer', 'Not yet measured'))
      : key.endsWith('_rate') || key.startsWith('share_')
        ? (typeof value === 'number' ? percent.format(value) : t('À mesurer', 'Not yet measured'))
        : (typeof value === 'number' ? count.format(value) : noData);
  }

  for (const row of report.endpoints ?? []) {
    const success = typeof row.success_rate === 'number' ? percent.format(row.success_rate) : t('historique partiel', 'partial history');
    const p95 = typeof row.latency_ms?.p95 === 'number' ? `${count.format(row.latency_ms.p95)} ms` : t('p95 à mesurer', 'p95 unavailable');
    addRow(endpoints, row.endpoint, `${count.format(row.requests)} · ${success} · ${p95}`);
  }
  for (const row of (report.daily ?? []).slice(-14).reverse()) {
    addRow(daily, `${row.date} · ${row.endpoint}`, `${count.format(row.requests)} · ${typeof row.events?.tool_calls === 'number' ? count.format(row.events.tool_calls) : noData}`);
  }
  for (const row of (report.clients ?? []).slice(0, 10)) addRow(clients, row.family, row.count);
  let secondaryCount = 0;
  for (const row of report.tools ?? []) {
    if (row.name === 'get_risk_state' || secondaryCount >= 8) continue;
    addRow(secondaryTools, row.name, row.count);
    secondaryCount += 1;
  }
  addEmpty(endpoints, t('Aucune surface au-dessus du seuil.', 'No endpoint reached the reporting threshold.'));
  addEmpty(daily, t('Aucun jour au-dessus du seuil.', 'No day reached the reporting threshold.'));
  addEmpty(clients, t('Cohortes encore inférieures au seuil public.', 'Client groups remain below the public reporting threshold.'));
  addEmpty(secondaryTools, t('Aucun parcours secondaire agrégé.', 'No other tools to report.'));

  if (taxonomyStatus) {
    const otherShare = report.taxonomy?.other_share;
    const share = typeof otherShare === 'number' ? percent.format(otherShare) : t('indisponible', 'unavailable');
    taxonomyStatus.textContent = report.taxonomy?.decision_ready
      ? t(`Taxonomie décisionnelle. Part de other : ${share}.`, `The client breakdown meets the criteria for use. Share classified as other: ${share}.`)
      : t(`Taxonomie non décisionnelle. Part de other : ${share}. Diagnostic privé de 7 jours en cours.`, `The client breakdown is still provisional. Share classified as other: ${share}. The private seven-day review is under way.`);
  }

  if (status) {
    const freshness = report.updated_at
      ? t('Rapport mis à jour le ', 'Report last updated ') + `${new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeStyle: 'short' }).format(new Date(report.updated_at))}.`
      : t('Instrumentation active, aucun événement agrégé à ce stade.', 'Tracking is active. No aggregate data is available yet.');
    status.textContent = report.storage_healthy === false
      ? freshness + t(' La dernière écriture de l’agrégat a échoué.', ' The most recent attempt to save the aggregate failed.')
      : freshness;
  }
} catch {
  if (status) status.textContent = t('Le rapport d’usage est momentanément indisponible. Aucun chiffre de remplacement n’est estimé.', 'The usage report is temporarily unavailable.');
  for (const element of root?.querySelectorAll<HTMLElement>('[data-usage-stat]') ?? []) element.textContent = noData;
  for (const element of root?.querySelectorAll<HTMLElement>('[data-product-stat]') ?? []) element.textContent = noData;
  addEmpty(endpoints, t('Rapport indisponible.', 'Report unavailable.'));
  addEmpty(daily, t('Rapport indisponible.', 'Report unavailable.'));
  addEmpty(clients, t('Rapport indisponible.', 'Report unavailable.'));
  addEmpty(secondaryTools, t('Rapport indisponible.', 'Report unavailable.'));
}

const httpTotal = document.querySelector<HTMLElement>('[data-http-total]');
const httpStatus = document.querySelector<HTMLElement>('[data-http-status]');
const humanRoot = document.querySelector<HTMLElement>('[data-human-traffic]');
const humanStatus = humanRoot?.querySelector<HTMLElement>('[data-human-status]');
const humanPages = humanRoot?.querySelector<HTMLTableSectionElement>('[data-human-pages]');
const humanReferrers = humanRoot?.querySelector<HTMLTableSectionElement>('[data-human-referrers]');
try {
  const response = await fetch('/api/v1/human-traffic.json', { headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error('human_traffic_unavailable');
  const report = await response.json();
  for (const element of humanRoot?.querySelectorAll<HTMLElement>('[data-human-stat]') ?? []) {
    const value = report.totals?.[element.dataset.humanStat ?? ''];
    element.textContent = typeof value === 'number' ? count.format(value) : noData;
  }
  const pages = new Map<string, number>();
  const referrers = new Map<string, number>();
  for (const day of report.daily ?? []) {
    for (const row of day.pages ?? []) pages.set(row.page, (pages.get(row.page) ?? 0) + row.count);
    for (const row of day.referrers ?? []) referrers.set(row.domain, (referrers.get(row.domain) ?? 0) + row.count);
  }
  for (const [page, total] of [...pages].sort((a, b) => b[1] - a[1]).slice(0, 10)) addRow(humanPages, page, total);
  for (const [domain, total] of [...referrers].sort((a, b) => b[1] - a[1]).slice(0, 10)) addRow(humanReferrers, domain, total);
  addEmpty(humanPages, t('Aucune page au-dessus du seuil.', 'No page reached the reporting threshold.'));
  addEmpty(humanReferrers, t('Aucun référent au-dessus du seuil.', 'No referrer reached the reporting threshold.'));
  const filterVersion = typeof report.measurement?.filter_version === 'string'
    ? report.measurement.filter_version : t('non renseignée', 'unknown');
  if (humanStatus) humanStatus.textContent = t('Rapport généré le ', 'Report generated ') + `${new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeStyle: 'short' }).format(new Date(report.generated_at))}. ${t('Version du filtre : ', 'Filter version ')}${filterVersion}.`;
  const requests = totalHttpRequests(report);
  if (httpTotal) httpTotal.textContent = requests === null ? noData : count.format(requests);
  if (httpStatus) httpStatus.textContent = requests === null
    ? t('Total indisponible : au moins une catégorie HTTP est absente ou invalide.', 'The total is unavailable because at least one HTTP category is missing or invalid.')
    : typeof report.measurement?.coverage === 'string'
      ? en && report.measurement.coverage === 'Recalcul à partir des journaux encore disponibles. retention_days est un plafond de sélection, pas un historique garanti ; les agrégats antérieurs ne sont pas cumulés.'
        ? 'The report uses only the logs still available. The retention_days setting limits the period covered. It cannot guarantee a complete history. The total excludes earlier aggregates.'
        : report.measurement.coverage
      : t('Couverture détaillée non renseignée ; seuls les journaux disponibles alimentent ce total.', 'The total covers available logs only. No further detail is available.');
} catch {
  if (humanStatus) humanStatus.textContent = t('Le rapport de lectures HTML est momentanément indisponible. Aucun chiffre de remplacement n’est estimé.', 'The report on HTML requests is temporarily unavailable.');
  if (httpTotal) httpTotal.textContent = noData;
  if (httpStatus) httpStatus.textContent = t('Rapport Apache indisponible. Aucun total de remplacement n’est estimé.', 'The Apache report is unavailable, so we cannot provide a total.');
  for (const element of humanRoot?.querySelectorAll<HTMLElement>('[data-human-stat]') ?? []) element.textContent = noData;
  addEmpty(humanPages, t('Rapport indisponible.', 'Report unavailable.'));
  addEmpty(humanReferrers, t('Rapport indisponible.', 'Report unavailable.'));
}
