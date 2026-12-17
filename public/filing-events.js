/* Journal public : texte via le DOM, liens SEC reconstruits depuis des identifiants stricts. */
const KINDS = {
  baseline: 'État initial',
  filing_observed: 'Dépôt observé',
  amendment_observed: 'Amendement observé',
  data_revised: 'Données révisées',
};
const COMPOSITION = {
  complete: 'Composition complète',
  missing_base: 'Dépôt initial manquant',
  missing_amendment: 'Amendement manquant',
  unknown_amendment: 'Amendement non classé',
  unreconciled_table: 'Écart entre le tableau et les totaux déclarés',
  omitted_holdings: 'Positions omises dans le dépôt',
  overlapping_amendment: 'Chevauchement entre les positions déclarées et l’amendement',
};

const KINDS_EN = {
  baseline: 'First observation',
  filing_observed: 'Filing observed',
  amendment_observed: 'Amendment observed',
  data_revised: 'Revised data',
};
const COMPOSITION_EN = {
  complete: 'Complete holdings',
  missing_base: 'Original filing missing',
  missing_amendment: 'Amendment missing',
  unknown_amendment: 'Unclassified amendment',
  unreconciled_table: 'Holdings table does not match reported totals',
  omitted_holdings: 'Holdings omitted from the filing',
  overlapping_amendment: 'Amendment overlaps previously reported holdings',
};

export function secSourceUrl(cik, source) {
  if (typeof cik !== 'string' || typeof source?.accession !== 'string' || !/^[0-9]{10}$/.test(cik) || Number(cik) === 0 ||
      !/^[0-9]{10}-[0-9]{2}-[0-9]{6}$/.test(source?.accession)) return null;
  const expected = `https://www.sec.gov/Archives/edgar/data/${Number(cik)}/${source.accession.replaceAll('-', '')}/`;
  return source.url === expected ? expected : null;
}

function timestamp(value, en) {
  const date = typeof value === 'string' ? new Date(value) : null;
  return date && Number.isFinite(date.getTime())
    ? date.toLocaleString(en ? 'en-GB' : 'fr-FR', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Paris' })
    : en ? 'date unavailable' : 'date indisponible';
}

export function stateSummary(state, en = false) {
  const t = (fr, english) => en ? english : fr;
  const labels = en ? COMPOSITION_EN : COMPOSITION;
  if (!state) return t('Aucune observation antérieure dans ce journal.', 'No earlier entry in this log.');
  const status = Object.hasOwn(labels, state.composition_status) ? labels[state.composition_status] : t('Composition inconnue', 'Holdings unknown');
  if (state.composition_status !== 'complete') return en ? `${status}. Combined total unavailable.` : `${status} ; total reconstitué indisponible.`;
  const positions = Number.isSafeInteger(state.positions) && state.positions >= 0 ? `${state.positions} ${en && state.positions === 1 ? 'position' : 'positions'}` : t('nombre de positions indisponible', 'position count unavailable');
  const value = typeof state.portfolio_value_usd === 'number' && Number.isFinite(state.portfolio_value_usd) && state.portfolio_value_usd >= 0
    ? state.portfolio_value_usd.toLocaleString(en ? 'en-GB' : 'fr-FR', { maximumFractionDigits: 20 }) + ' USD'
    : t('valeur indisponible', 'value unavailable');
  return en ? `${status} · ${positions} · ${value}.` : `${status} : ${positions} ; ${value}.`;
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text != null) node.textContent = text;
  if (className) node.className = className;
  return node;
}

export function renderFilingEvents(feed) {
  const en = document.documentElement.lang === 'en';
  const t = (fr, english) => en ? english : fr;
  const kinds = en ? KINDS_EN : KINDS;
  const root = document.querySelector('[data-filing-events]');
  if (!root) return;
  const status = root.querySelector('[data-filing-status]');
  const list = root.querySelector('[data-filing-list]');
  const valid = feed?.version === 1 && Array.isArray(feed.events) &&
    ['ok', 'catching_up', 'unavailable'].includes(feed.status);
  list.replaceChildren();
  if (!valid) {
    status.textContent = t('Journal indisponible : aucune observation datée reçue.', 'No dated entries received. The filing history is unavailable.');
    return;
  }
  const lastSuccess = Date.parse(feed.lastSuccessAt);
  const stale = !Number.isFinite(lastSuccess) || Date.now() - lastSuccess > 26 * 3600 * 1000;
  const parts = [feed.status === 'unavailable' || stale
    ? t('Collecte indisponible ou ancienne : observations conservées.', 'The feed is unavailable or out of date. Showing the saved entries.')
    : feed.status === 'catching_up' ? t('Rattrapage du journal en cours.', 'The log is catching up.') : t('Journal reçu.', 'Log received.')];
  parts.push(t('Dernière collecte réussie : ', 'Last successful update (Paris time) ') + timestamp(feed.lastSuccessAt, en) + '.');
  if (feed.startedAt) parts.push(t('Journal commencé le ', 'Tracking started on ') + timestamp(feed.startedAt, en) + '.');
  if (feed.historyResetAt) parts.push(t('Historique repris après changement du flux le ', 'Tracking resumed after the feed changed on ') + timestamp(feed.historyResetAt, en) + '.');
  const events = feed.events.filter(event => event && Object.hasOwn(KINDS, event.kind) && event.fund && event.after)
    .slice(-12).reverse();
  parts.push(en ? `Showing ${events.length} of ${feed.events.length} entries stored here (up to 100).` : `${events.length} observations affichées sur ${feed.events.length} conservées ici (100 au maximum).`);
  status.textContent = parts.join(' ');
  if (!events.length) list.append(element('p', t('Aucune observation disponible dans cette fenêtre.', 'There are no entries for this period.')));
  for (const event of events) {
    const detail = element('details', null, 'filing-event');
    detail.append(element('summary', `${event.fund.label} · ${kinds[event.kind]} · ${t('positions au', 'holdings as of')} ${event.report_date}`));
    const content = element('div', null, 'filing-event-content');
    content.append(element('p', t('Avant : ', 'Before: ') + stateSummary(event.before, en)));
    content.append(element('p', t('Après : ', 'After: ') + stateSummary(event.after, en)));
    if (Array.isArray(event.changed_fields) && event.changed_fields.includes('holdings_hash')) {
      content.append(element('p', t('Le contenu des positions ou leurs identifiants a changé.', 'The holdings or their identifiers have changed.')));
    }
    const amendment = event.after.amendment_type;
    if (amendment === 'NEW HOLDINGS' || amendment === 'RESTATEMENT') {
      content.append(element('p', amendment === 'NEW HOLDINGS'
        ? t('NEW HOLDINGS : ajout de lignes à la déclaration du trimestre.', 'NEW HOLDINGS adds positions to the quarterly filing.')
        : t('RESTATEMENT : remplacement de la déclaration du trimestre.', 'RESTATEMENT replaces the quarterly filing.')));
    }
    content.append(element('p', en
      ? `SEC publication date: ${event.after.published_on} (day only). Recorded by 13FLOW: ${timestamp(event.recorded_at, en)}. Received by l0g: ${timestamp(event.firstSeenAt, en)} (Paris time).`
      : `Publication SEC : ${event.after.published_on} (précision au jour). Observé par 13FLOW : ${timestamp(event.recorded_at)}. Reçu par l0g : ${timestamp(event.firstSeenAt)}.`, 'text-muted'));
    const sources = element('p', t('Sources du nouvel état : ', 'Sources for the updated figures: '));
    for (const source of (Array.isArray(event.after.sources) ? event.after.sources : []).slice(0, 100)) {
      const url = secSourceUrl(event.fund.cik, source);
      if (!url) continue;
      const link = element('a', source.accession, 'link-term');
      link.href = url;
      sources.append(link, document.createTextNode(' '));
    }
    content.append(sources);
    detail.append(content);
    list.append(detail);
  }
}
