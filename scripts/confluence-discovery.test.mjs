import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const root = new URL('../', import.meta.url);

test('la confluence 13FLOW reste accessible sans connaître son URL', async () => {
  const [entry, home, dashboards, sidebarConfig, confluence, navigation] = await Promise.all([
    readFile(new URL('src/components/ConfluenceEntry.astro', root), 'utf8'),
    readFile(new URL('src/pages/[...page].astro', root), 'utf8'),
    readFile(new URL('src/components/DashboardIndex.astro', root), 'utf8'),
    readFile(new URL('src/config/sidebar.ts', root), 'utf8'),
    readFile(new URL('src/pages/confluence.astro', root), 'utf8'),
    readFile(new URL('src/components/SiteNavigation.astro', root), 'utf8'),
  ]);

  assert.match(entry, /<aside[^>]+class="confluence-entry card"[^>]+data-pagefind-ignore/);
  assert.match(entry, /<h2 id="confluence-entry-title">Confluence 13F × Form 4<\/h2>/);
  assert.match(entry, /href="\/confluence\/"[\s\S]*Voir toutes les confluences/);
  assert.match(entry, /href="\/methodologie\/13flow\/"/);
  assert.ok(home.includes("import ConfluenceEntry from '../components/ConfluenceEntry.astro'"),
    'La page d’accueil doit importer sa carte Confluence autonome');
  const feedIndex = home.indexOf('id="dernieres-analyses"');
  const paginationIndex = home.indexOf('<AnalysisPagination');
  const confluenceIndex = home.indexOf('<ConfluenceEntry');
  assert.ok(feedIndex >= 0 && paginationIndex > feedIndex && confluenceIndex > paginationIndex,
    'La carte Confluence doit suivre les analyses et leur pagination');
  assert.equal((home.match(/<ConfluenceEntry\b/gu) ?? []).length, 1);

  assert.match(sidebarConfig, /l0gEntry:\s*\{[\s\S]*href: '\/confluence\/'/);
  assert.match(sidebarConfig, /label: 'Voir les confluences'/);
  assert.match(dashboards, /href=\{d\.l0gEntry\.href\}/);
  assert.match(dashboards, /href=\{d\.href\}/);
  assert.match(dashboards, /Ouvrir 13FLOW/);

  assert.match(navigation, /\{ href: '\/confluence\/', label: 'Signaux croisés'/);
  assert.doesNotMatch(confluence, /<section data-pagefind-ignore>/);
  assert.match(confluence, /<div[^>]+data-pagefind-ignore>/);
});

test('les tuiles et leur note de méthode restent réunies dans RiskBand', async () => {
  const riskBand = await readFile(new URL('src/components/RiskBand.astro', root), 'utf8');
  assert.doesNotMatch(riskBand, /confluence-entry|\/confluence\//);
  assert.match(riskBand, /<section[^>]+data-pagefind-ignore>[\s\S]*class="risk-tile card[\s\S]*<p class="risk-caveat">[\s\S]*Scores sur 100 · Méthode et horizon propres à chaque indicateur · Heure de Paris\.[\s\S]*id="risk-updated"[\s\S]*<\/section>/);
});


test('les liens du journal restent sur les dépôts SEC attendus', async () => {
  const { secSourceUrl } = await import('../public/filing-events.js');
  const cik = '0001998597';
  const source = { accession: '0000902664-26-000001', url: 'https://www.sec.gov/Archives/edgar/data/1998597/000090266426000001/' };
  assert.equal(secSourceUrl(cik, source), source.url);
  for (const url of ['javascript:alert(1)', 'https://www.sec.gov.evil.test/', '//evil.test', source.url + '?redirect=evil']) {
    assert.equal(secSourceUrl(cik, { ...source, url }), null);
  }
  assert.equal(secSourceUrl('0000000000', source), null);
  assert.equal(secSourceUrl(cik, { ...source, accession: [source.accession] }), null);
  assert.equal(secSourceUrl(cik, null), null);
  assert.equal(secSourceUrl('../1998597', source), null);
  assert.equal(secSourceUrl(cik, { ...source, accession: '<img src=x onerror=alert(1)>' }), null);
});

test('un état incomplet ne produit pas un faux total exploitable', async () => {
  const { stateSummary } = await import('../public/filing-events.js');
  assert.match(stateSummary(null), /Aucune observation antérieure/);
  assert.match(stateSummary({ composition_status: 'missing_base', positions: 9, portfolio_value_usd: 123 }), /total reconstitué indisponible/);
  assert.doesNotMatch(stateSummary({ composition_status: 'missing_base', portfolio_value_usd: 123 }), /123/);
  assert.match(stateSummary({ composition_status: 'complete', positions: 1, portfolio_value_usd: 123.125 }), /123,125 USD/);
  assert.match(stateSummary({ composition_status: 'complete', positions: 1, portfolio_value_usd: null }), /valeur indisponible/);
});

test('les motifs de quarantaine sont lisibles dans les deux langues sans publier de faux total', async () => {
  const { stateSummary } = await import('../public/filing-events.js');
  for (const composition_status of ['unreconciled_table', 'omitted_holdings', 'overlapping_amendment']) {
    const state = { composition_status, positions: 1, portfolio_value_usd: 10000 };
    for (const en of [false, true]) {
      const summary = stateSummary(state, en);
      assert.match(summary, en ? /Combined total unavailable/ : /total reconstitué indisponible/);
      assert.doesNotMatch(summary, /inconnue|unknown|10/);
    }
  }
});

test('English 13F summaries preserve precision and withhold unverified totals', async () => {
  const { stateSummary } = await import('../public/filing-events.js');
  assert.match(stateSummary(null, true), /No earlier entry/);
  for (const composition_status of ['missing_base', 'missing_amendment', 'unknown_amendment', 'constructor', '__proto__']) {
    const summary = stateSummary({ composition_status, positions: 1, portfolio_value_usd: 10000.125 }, true);
    assert.match(summary, /Combined total unavailable/);
    assert.doesNotMatch(summary, /10,?000/);
  }
  assert.equal(stateSummary({ composition_status: 'complete', positions: 1, portfolio_value_usd: 10000.125 }, true),
    'Complete holdings · 1 position · 10,000.125 USD.');
  assert.match(stateSummary({ composition_status: 'complete', positions: -1, portfolio_value_usd: null }, true),
    /position count unavailable · value unavailable/);
});
