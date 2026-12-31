import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const source = path => readFile(new URL('../src/' + path, import.meta.url), 'utf8');

test('les trois vues partagent la visite locale et les liens directs dans les deux langues', async () => {
  const page = await source('pages/maintenant.astro');
  const script = await source('scripts/now.ts');
  assert.match(await source('pages/en/now/index.astro'), /<Overview english \/>/);
  assert.deepEqual([...page.matchAll(/data-view="([^"]+)"/g)].map(m => m[1]), ['brief', 'changes', 'verify', 'visit']);
  assert.match(page, /id=\{'signal-' \+ d\.key\}/);
  assert.match(page, /href="#since-last-visit" data-go="visit"/);
  assert.match(script, /mobile\.matches \? 'changes' : 'brief'/);
  assert.match(script, /'l0g:last-visit-v1'/);
  assert.doesNotMatch(script, /innerHTML|insertAdjacentHTML|document\.cookie|fetch\(/);
});

test('la preuve reste lisible sur une colonne et accessible sans script', async () => {
  const styles = await source('styles/now.css');
  const page = await source('pages/maintenant.astro');
  const provenance = await source('components/RiskProvenance.astro');
  assert.match(page, /class="proof block"[\s\S]*?<RiskProvenance english=\{english\} signal=\{d\.signal\} compact/);
  assert.match(styles, /\.detailgrid \{ grid-template-columns: minmax\(0, 1fr\);/);
  assert.match(styles, /:not\(\[data-ready\]\) :is\(\.two, \.detailgrid\) \{ display: block;/);
  assert.match(
    provenance,
    /\.is-compact \.proof-panel\s*\{[\s\S]*?width:\s*100%;/,
  );
  assert.doesNotMatch(
    provenance,
    /\.is-compact \.proof-panel\s*\{[\s\S]*?width:\s*min\(20rem,/,
  );
  assert.match(
    provenance,
    /\.proof-panel dd\s*\{[\s\S]*?overflow-wrap:\s*anywhere;/,
  );
  assert.match(
    provenance,
    /\.proof-formula li,[\s\S]*?\.proof-warnings li\s*\{\s*overflow-wrap:\s*anywhere;/,
  );
});
