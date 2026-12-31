import test from 'node:test';
import assert from 'node:assert/strict';
import { grid, scenario } from '../src/lib/grid-contribution.ts';
import { policy, languageLinks, locations, caseForArticle, pathFor, nameFor } from '../src/lib/fieldwork.ts';

test('Initial contribution applies to the remaining capacity, including both endpoints', () => {
  assert.deepEqual(scenario(380), { mw: 380, remaining: 170, euros: 15725000 });
  assert.deepEqual(scenario(465), { mw: 465, remaining: 85, euros: 7862500 });
  assert.deepEqual(scenario(550), { mw: 550, remaining: 0, euros: 0 });
  for (let mw = 380; mw < 550; mw++) {
    assert.equal(scenario(mw).euros - scenario(mw+1).euros, 92500);
  }
  assert.equal(grid.requests - grid.initial, 60);
});

test('Reject missing, non-numeric, fractional or out-of-scope capacity', () => {
  for (const x of [undefined, null, '380', true, {}, NaN, Infinity, -1, 379, 380.5, 551, 1e100]) {
    assert.throws(() => scenario(x), RangeError);
  }
});

test('Fieldwork links are explicit, language-paired and never resolved by keyword', () => {
  for (const site of [undefined,...locations]) {
    const [fr, en, fallback] = languageLinks(site);
    assert.equal(fr.href, 'https://l0g.fr' + pathFor('fr',site));
    assert.equal(en.href, 'https://l0g.fr' + pathFor('en',site));
    assert.equal(fallback.href, fr.href);
  }
  assert.equal(caseForArticle('google-ozans-qui-finance-les-infrastructures','fr'), '/terrain/ozans/');
  assert.equal(caseForArticle('france-data-centres-grid-capacity-cost','en'), '/en/fieldwork/plan-de-campagne/');
  assert.equal(caseForArticle('google-ozans','fr'), undefined);
  assert.equal(new URL(policy.heat).hostname, 'polradar.fr');
  assert.equal(new URL(policy.queue).hostname, 'polradar.fr');
  assert.equal(new URL(policy.statute.fr).pathname, '/fr/tracker/federal-permitting-reform/');
  assert.equal(new URL(policy.statute.en).pathname, '/tracker/federal-permitting-reform/');
});

test('The EV field report is linked in both languages and has explicit policy sources', () => {
  assert.ok(locations.includes('voiture-electrique'));
  assert.equal(pathFor('fr', 'voiture-electrique'), '/terrain/voiture-electrique/');
  assert.equal(pathFor('en', 'voiture-electrique'), '/en/fieldwork/voiture-electrique/');
  assert.equal(nameFor('en','voiture-electrique'), 'Electric cars');
  assert.equal(new URL(policy.ev.attal).pathname, '/mesures/attal-bonus-voiture-electrique-occasion/');
  assert.equal(new URL(policy.ev.roussel).pathname, '/mesures/roussel-voitures-electriques-abordables/');
});
