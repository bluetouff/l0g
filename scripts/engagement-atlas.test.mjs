import assert from 'node:assert/strict';
import test from 'node:test';
import './atlas-security.test.mjs';
import './atlas-localization.test.mjs';
import { readFileSync } from 'node:fs';
import { assertAtlasDataset, atlasAt, atlasSelection, isAtlasDate } from '../src/lib/engagement-atlas.ts';
import { legacyAtlasDestination } from '../src/lib/atlas-legacy-links.ts';

test('legacy AI links retain the selected date, relation and scenario on the dedicated page', () => {
  assert.equal(legacyAtlasDestination('#date=2026-08-17&relation=openai-sb-lease&scenario=default'), '/atlas/financement-ia/#date=2026-08-17&relation=openai-sb-lease&scenario=default');
  assert.equal(legacyAtlasDestination('#preuve-nvidia-sb-guarantee'), '/atlas/financement-ia/#preuve-nvidia-sb-guarantee');
  assert.equal(legacyAtlasDestination('#atlas-relations'), '/atlas/financement-ia/#atlas-relations');
});

test('collection fragments and untrusted redirect targets cannot change the destination', () => {
  for (const hash of ['', '#collection', '#https://evil.example', '#relation=javascript:alert(1)', '#date=bad', '#scenario=default', '#date=' + '0'.repeat(1200)]) assert.equal(legacyAtlasDestination(hash), null);
  assert.equal(legacyAtlasDestination('#date=2026-08-17&next=https://evil.example&token=secret'), '/atlas/financement-ia/#date=2026-08-17');
});

const source = JSON.parse(readFileSync(new URL('../src/data/engagement-atlas.json', import.meta.url), 'utf8'));
const credit = JSON.parse(readFileSync(new URL('../src/data/private-credit-atlas.json', import.meta.url), 'utf8'));
const oil = JSON.parse(readFileSync(new URL('../src/data/oil-financing-atlas.json', import.meta.url), 'utf8'));
const documentaryRelation = ({ changed, ...relation }) => relation;

test('new guarantee, merger and oil prepayment disclosures respect publication cutoffs', () => {
  for (const [dataset, relationId, sourceId, previousDate, date] of [
    [source, 'nvidia-sb-guarantee', 'nvda-10q-20261209', '2026-08-26', '2026-12-09'],
    [credit, 'arcc-mfic-acquisition', 'arcc-mfic-ftc-20261203', '2026-11-25', '2026-12-03'],
    [oil, 'trafigura-gabon-prepayment', 'gabon-final-circular-20260805', '2026-04-15', '2026-08-05'],
  ]) {
    const priorDay = new Date(`${date}T00:00:00Z`);
    priorDay.setUTCDate(priorDay.getUTCDate() - 1);
    const before = atlasAt(dataset, priorDay.toISOString().slice(0, 10));
    const after = atlasAt(dataset, date);
    assert.equal(before.relations.find(item => item.id === relationId).observation.publishedOn, previousDate);
    assert.equal(before.sources.some(item => item.id === sourceId), false);
    assert.equal(after.relations.find(item => item.id === relationId).observation.publishedOn, date);
    assert.equal(after.sources.some(item => item.id === sourceId), true);
  }
});

test('Shanghai collateral enters at the reporting date, with asset value distinct from unidentified loans', () => {
  const before = atlasAt(source, '2026-11-12');
  assert.deepEqual([before.nodes.length, before.relations.length, before.sources.length], [24, 30, 15]);
  for (const id of ['shanghai-longjie-yaoteng', 'shanghai-unidentified-creditors']) {
    assert.equal(before.nodes.some(node => node.id === id), false);
  }
  assert.equal(before.sources.some(item => /shanghai|pboc-registration/.test(item.id)), false);
  const after = atlasAt(source, '2026-11-13');
  assert.deepEqual([after.nodes.length, after.relations.length, after.sources.length], [26, 31, 18]);
  const relation = after.relations.find(item => item.id === 'shanghai-collateral-registrations');
  assert.deepEqual([relation.from, relation.to], ['shanghai-longjie-yaoteng', 'shanghai-unidentified-creditors']);
  assert.equal(relation.observation.kind, 'press-report');
  assert.equal(relation.observation.publishedOn, '2026-11-13');
  assert.equal(relation.observation.recordedOn, '2026-11-13');
  assert.equal(relation.observation.amount, undefined, 'Equipment value must not become a guarantee cap or loan principal');
  for (const words of [/193 serveurs/, /janvier 2025/, /485 millions de yuans \(CNY\)/, /deux prêts/]) assert.match(relation.observation.claim, words);
  assert.match(relation.observation.limit, /dépôt individuel.*contrats.*obtenir/i);
  assert.match(relation.observation.limit, /Identités et nombre des créanciers/);
  assert.equal(relation.reading.href, '/posts/nvidia-shanghai-serveurs-garantie-lutnick-bessent/');
  for (const old of before.relations) assert.deepEqual(documentaryRelation(after.relations.find(item => item.id === old.id)), documentaryRelation(old));
});

test('Shanghai remains a separate reported circuit, without inferred counterparties or the Ohio default scenario', () => {
  const shanghai = new Set(['shanghai-longjie-yaoteng', 'shanghai-unidentified-creditors']);
  const links = source.relations.filter(item => shanghai.has(item.from) || shanghai.has(item.to));
  assert.equal(links.length, 1);
  assert.ok(links.every(item => shanghai.has(item.from) && shanghai.has(item.to)));
  assert.equal(source.nodes.some(item => /aperia|commerce|bessent/i.test(item.id)), false);
  assert.equal(atlasSelection(source, '#date=2026-11-13&relation=shanghai-collateral-registrations&scenario=default').scenario, false);
  assert.notEqual(atlasSelection(source, '#date=2026-11-10&relation=shanghai-collateral-registrations').relation, 'shanghai-collateral-registrations');
});

test('Shanghai cannot backdate its reporting or place CNY equipment values in the USD guarantee-cap field', () => {
  for (const mutate of [
    observation => { observation.publishedOn = '2025-01-01'; },
    observation => { observation.amount = { value: '485000000', currency: 'CNY', kind: 'conditional-cap', label: 'Valeur déclarée' }; },
  ]) {
    const candidate = structuredClone(source);
    mutate(candidate.relations.find(item => item.id === 'shanghai-collateral-registrations').observations[0]);
    assert.throws(() => assertAtlasDataset(candidate));
  }
});

test('Shanghai’s additional row remains bounded and oil does not gain a row', () => {
  assert.equal(Math.max(...source.nodes.map(item => item.row)), 6);
  for (const row of [-1, 7, 1000, 6.5]) {
    const candidate = structuredClone(source);
    candidate.nodes.find(item => item.id === 'shanghai-longjie-yaoteng').row = row;
    assert.throws(() => assertAtlasDataset(candidate), /position invalide/);
  }
  const overlap = structuredClone(source);
  const node = overlap.nodes.find(item => item.id === 'shanghai-longjie-yaoteng');
  node.column = 1;
  assert.throws(() => assertAtlasDataset(overlap), /positions superposées/);
  const oilCandidate = structuredClone(oil);
  oilCandidate.nodes[0].row = 6;
  assert.throws(() => assertAtlasDataset(oilCandidate), /position invalide/);
});

test('Anthropic supplier finance preserves disclosure cutoffs and separate purchase, equity and rent obligations', () => {
  const before = atlasAt(source, '2026-10-25');
  assert.equal(before.nodes.some(item => ['anthropic', 'google-ai', 'broadcom-ai', 'broadcom-spv'].includes(item.id)), false);
  const equipment = atlasAt(source, '2026-10-26');
  assert.equal(equipment.relations.some(item => item.id === 'broadcom-spv-anthropic-lease'), true);
  assert.equal(equipment.relations.some(item => item.id === 'broadcom-anthropic-rent-facility'), false);
  const rents = atlasAt(source, '2026-11-02');
  const facility = rents.relations.find(item => item.id === 'broadcom-anthropic-rent-facility');
  assert.equal(facility.observation.amount, undefined);
  assert.match(facility.observation.limit, /pas du cash libre.*conditions.*seuils sont masqués/);
  assert.equal(rents.relations.some(item => item.id === 'nvidia-anthropic-equity'), false);
  assert.equal(rents.sources.some(item => item.id === 'anthropic-s1a2-20261110'), false);
  const view = atlasAt(source, '2026-11-10');
  for (const id of ['nvidia-anthropic-equity', 'google-anthropic-equity', 'microsoft-anthropic-equity', 'broadcom-anthropic-equity']) {
    const item = view.relations.find(relation => relation.id === id);
    assert.equal(item.to, 'anthropic');
    assert.equal(item.observation.recordedOn, '2026-11-13');
    assert.equal(item.observation.amount, undefined);
    assert.equal(atlasSelection(source, `#date=2026-11-10&relation=${id}&scenario=default`).scenario, false);
  }
  for (const [id, supplier] of [['anthropic-google-compute', 'google-ai'], ['anthropic-microsoft-compute', 'microsoft']]) {
    const item = view.relations.find(relation => relation.id === id);
    assert.deepEqual([item.from, item.to], ['anthropic', supplier]);
  }
  for (const old of before.relations) assert.deepEqual(documentaryRelation(view.relations.find(item => item.id === old.id)), documentaryRelation(old));
});

test('SpaceX’s lease enters at disclosure as conditional principal, outside the Nvidia guarantee scenario', () => {
  const before = atlasAt(source, '2026-10-25');
  for (const id of ['apollo-ai', 'gpu-financiers', 'gpu-lessor', 'spacex']) {
    assert.equal(before.nodes.some(item => item.id === id), false);
  }
  const view = atlasAt(source, '2026-10-26');
  const lease = view.relations.find(item => item.id === 'gpu-lessor-spacex');
  assert.deepEqual([lease.from, lease.to], ['gpu-lessor', 'spacex']);
  assert.equal(lease.observation.recordedOn, '2026-10-31');
  assert.match(lease.observation.claim, /principal attendu.*40 milliards/);
  assert.match(lease.observation.limit, /soumise à conditions.*premier semestre 2027/);
  assert.equal(lease.observation.amount, undefined);
  assert.equal(atlasSelection(source, '#date=2026-10-26&relation=gpu-lessor-spacex&scenario=default').scenario, false);
  assert.equal(view.relations.some(item => ['aip', 'nvidia', 'blackrock', 'athene'].includes(item.from) && item.to === 'gpu-lessor'), false);
  for (const old of before.relations) assert.deepEqual(documentaryRelation(view.relations.find(item => item.id === old.id)), documentaryRelation(old));
});

test('FR and EN Atlas entry links have an archived relation and a valid dated interactive view', () => {
  const pages = [
    [source, 'atlas/financement-ia', 'en/atlas/ai-financing'],
    [credit, 'atlas/credit-prive', 'en/atlas/private-credit'],
    [oil, 'atlas/petrole', 'en/atlas/oil-financing'],
  ];
  for (const [dataset, ...paths] of pages) {
    for (const path of paths) {
      const page = readFileSync(new URL(`../src/pages/${path}.astro`, import.meta.url), 'utf8');
      const entries = page.match(/entryPoints=\{\[([\s\S]*?)\]\}/)?.[1].match(/\{[^{}]*\}/g);
      assert.ok(entries?.length, `${path}: missing entry points`);
      for (const entry of entries) {
        const relation = entry.match(/relation:\s*'([^']+)'/)?.[1];
        const dateExpression = entry.match(/date:\s*([^,}]+)/)?.[1].trim();
        const date = dateExpression?.match(/^'(\d{4}-\d{2}-\d{2})'$/)?.[1]
          ?? (['latestDate', 'dataset.milestones.at(-1)!.date'].includes(dateExpression) ? dataset.milestones.at(-1).date : undefined);
        assert.ok(dataset.relations.some(item => item.id === relation), `${path}: missing archived target ${relation}`);
        assert.ok(date && atlasAt(dataset, date).relations.some(item => item.id === relation), `${path}: ${relation} unavailable at ${dateExpression}`);
      }
    }
  }
});

test('Aligned ABS financing enters on disclosure without rewriting acquisition capital or implying spent proceeds', () => {
  const before = atlasAt(source, '2026-07-27');
  assert.equal(before.nodes.some(node => node.id === 'aligned-abs-investors'), false);
  assert.equal(before.sources.some(item => item.id === 'aligned-abs-20260728'), false);
  const disclosed = atlasAt(source, '2026-07-28');
  const relation = disclosed.relations.find(item => item.id === 'investors-aligned-abs');
  assert.deepEqual([relation.from, relation.to], ['aligned-abs-investors', 'aligned']);
  assert.equal(relation.observation.recordedOn, '2026-10-21');
  assert.equal(relation.observation.kind, 'announcement');
  assert.equal(relation.observation.amount, undefined);
  assert.match(relation.observation.claim, /1,183 milliard.*A-2-I.*B/);
  assert.match(relation.observation.claim, /destiné/);
  assert.match(relation.observation.limit, /ni les souscripteurs ni l’émetteur juridique/);
  assert.match(relation.observation.limit, /pas une échéance finale/);
  assert.deepEqual(disclosed.relations.filter(item => item.from === 'aligned-abs-investors' || item.to === 'aligned-abs-investors').map(item => item.id), ['investors-aligned-abs']);
  const observations = snapshot => snapshot.relations
    .filter(item => item.id !== relation.id).map(({ changed, ...item }) => item);
  assert.deepEqual(observations(disclosed), observations(before));
  assert.equal(disclosed.sources.some(item => item.id === 'sb-s1a2-20260921'), false);
});

test('Volare construction guarantees retain their documentary cutoff and are not treated as cash or bank credit', () => {
  const id = 'trafigura-volare-construction-guarantees';
  assert.equal(atlasAt(oil, '2026-10-04').relations.some(item => item.id === id), false);
  const disclosed = atlasAt(oil, '2026-10-05');
  const relation = disclosed.relations.find(item => item.id === id);
  assert.deepEqual([relation.from, relation.to], ['trafigura', 'volare-fleet']);
  assert.equal(relation.observation.recordedOn, '2026-10-21');
  assert.equal(relation.observation.kind, 'contract');
  assert.equal(relation.observation.amount, undefined);
  assert.deepEqual(relation.observation.sources, ['volare-information-20261005']);
  assert.match(relation.observation.claim, /Trafigura Group Pte\. Ltd\./);
  assert.match(relation.observation.claim, /731.*garanties ou à garantir.*huit/);
  assert.match(relation.observation.limit, /sans ventilation/);
  assert.match(relation.observation.limit, /ni un prêt bancaire ni des espèces versées/);
  assert.equal(disclosed.sources.some(item => item.id === 'volare-stabilisation-20261013'), false);
  assert.equal(oil.relations.some(item => ['ercf', 'usd-cnh-facilities', 'liquidity'].includes(item.from) && item.to === 'volare-fleet'), false);
});

test('PAID REV1 separates initial funding from projected revolving deployment and preserves earlier cuts', () => {
  const before = atlasAt(credit, '2026-09-21');
  assert.equal(before.nodes.some(node => ['paid-rev-investors', 'paid-2026-rev1'].includes(node.id)), false);
  assert.equal(before.sources.some(item => item.id === 'pagaya-rev1-20260922'), false);
  const announced = atlasAt(credit, '2026-09-22');
  const relation = announced.relations.find(item => item.id === 'investors-paid-rev1');
  assert.deepEqual([relation.from, relation.to], ['paid-rev-investors', 'paid-2026-rev1']);
  assert.equal(relation.observation.recordedOn, '2026-10-16');
  assert.equal(relation.observation.kind, 'announcement');
  assert.equal(relation.observation.amount, undefined);
  assert.match(relation.observation.claim, /460.*850.*24 mois/);
  assert.match(relation.observation.claim, /prévoit/);
  assert.match(relation.observation.limit, /cumulé/);
  assert.doesNotMatch(relation.observation.claim + relation.observation.limit, /VFN|ATLAS SP/);
  const latest = atlasAt(credit, '2026-10-12');
  for (const id of ['investors-paid-securitization', 'investors-rpm-securitization']) {
    assert.notEqual(latest.relations.find(item => item.id === id).from, relation.from);
  }
  assert.equal(latest.relations.some(item => ['bnp', 'athene', 'atlas-sp', 'pagaya-vfn'].includes(item.from) && item.to === 'paid-2026-rev1'), false);
  assert.deepEqual(latest.relations.find(item => item.id === 'arcc-hyland').observation, before.relations.find(item => item.id === 'arcc-hyland').observation);
});

test('Volare stabilisation identifies the option holder without inventing a cash loan or another share issuance', () => {
  const before = atlasAt(oil, '2026-10-04');
  assert.equal(before.nodes.some(node => node.id === 'clarksons'), false);
  assert.equal(before.sources.some(item => item.id === 'volare-stabilisation-20261005'), false);
  const granted = atlasAt(oil, '2026-10-05');
  const relation = granted.relations.find(item => item.id === 'volare-clarksons-option');
  assert.deepEqual([relation.from, relation.to], ['volare', 'clarksons']);
  assert.equal(relation.observation.kind, 'announcement');
  assert.equal(relation.observation.recordedOn, '2026-10-16');
  assert.match(relation.observation.claim, /4 604 829.*Trafigura Volare Holdings/);
  assert.match(relation.observation.limit, /pas un crédit en trésorerie/);
  assert.equal(granted.sources.some(item => item.id === 'volare-stabilisation-20261013'), false);
  const latest = atlasAt(oil, '2026-10-13');
  const exercised = latest.relations.find(item => item.id === 'volare-clarksons-option').observation;
  assert.equal(exercised.publishedOn, '2026-10-13');
  assert.equal(exercised.recordedOn, '2026-10-16');
  assert.match(exercised.claim, /300 000/);
  assert.match(exercised.limit, /même exercice/);
  assert.equal(exercised.amount, undefined);
  assert.equal(latest.relations.find(item => item.id === 'investors-volare').observation.recordedOn, '2026-10-14');
  assert.deepEqual(latest.relations.find(item => item.id === 'usd-cnh-trafigura-credit').observation, before.relations.find(item => item.id === 'usd-cnh-trafigura-credit').observation);
});

test('October securitizations respect publication cutoffs and do not imply VFN loan transfers', () => {
  const before = atlasAt(credit, '2026-10-04');
  assert.equal(before.nodes.some(node => ['paid-2026-6', 'rpm-2026-5', 'paid-investors', 'rpm-investors'].includes(node.id)), false);
  const personal = atlasAt(credit, '2026-10-05');
  assert.equal(personal.relations.some(relation => relation.id === 'investors-paid-securitization'), true);
  assert.equal(personal.nodes.some(node => node.id === 'rpm-2026-5'), false);
  assert.equal(personal.sources.some(item => item.id === 'pagaya-rpm-20261012'), false);
  const latest = atlasAt(credit, '2026-10-12');
  const paid = latest.relations.find(item => item.id === 'investors-paid-securitization');
  const rpm = latest.relations.find(item => item.id === 'investors-rpm-securitization');
  assert.notEqual(paid.from, rpm.from);
  for (const relation of [paid, rpm]) {
    assert.equal(relation.observation.recordedOn, '2026-10-14');
    assert.equal(relation.observation.amount, undefined);
    assert.equal(latest.relations.some(item => ['bnp', 'jpm', 'athene', 'atlas-sp', 'pagaya-vfn'].includes(item.from) && item.to === relation.to), false);
  }
  assert.deepEqual(latest.relations.find(item => item.id === 'atlas-pagaya-vfn').observation, before.relations.find(item => item.id === 'atlas-pagaya-vfn').observation);
  assert.deepEqual(latest.relations.find(item => item.id === 'arcc-hyland').observation, before.relations.find(item => item.id === 'arcc-hyland').observation);
});

test('Volare admission, leases and partial option exercise preserve their separate documentary states', () => {
  const before = atlasAt(oil, '2026-10-04');
  assert.equal(before.nodes.some(node => node.id === 'bocomm-leasing'), false);
  assert.equal(before.sources.some(item => item.id === 'volare-information-20261005'), false);
  const admitted = atlasAt(oil, '2026-10-05');
  const issue = admitted.relations.find(item => item.id === 'investors-volare').observation;
  assert.equal(issue.publishedOn, '2026-10-05');
  assert.match(issue.label, /livrées/);
  const shortfall = admitted.relations.find(item => item.id === 'volare-fleet-programme').observation;
  assert.equal(shortfall.kind, 'limitation');
  assert.equal(shortfall.amount, undefined);
  assert.match(shortfall.claim, /59 millions/);
  assert.match(shortfall.limit, /prévision/);
  const lease = admitted.relations.find(item => item.id === 'bocomm-volare-leasebacks');
  assert.deepEqual([lease.from, lease.to], ['bocomm-leasing', 'volare']);
  assert.equal(lease.observation.amount, undefined);
  assert.match(lease.observation.claim, /filiales/);
  assert.match(lease.observation.limit, /pas un prêt bancaire ordinaire/);
  const latest = atlasAt(oil, '2026-10-13');
  assert.equal(latest.relations.find(item => item.id === 'investors-volare').observation.publishedOn, '2026-10-13');
  assert.match(latest.relations.find(item => item.id === 'investors-volare').observation.limit, /pas exercée intégralement/);
  assert.equal(admitted.sources.some(item => item.id === 'volare-stabilisation-20261013'), false);
  assert.deepEqual(latest.relations.find(item => item.id === 'usd-cnh-trafigura-credit').observation, before.relations.find(item => item.id === 'usd-cnh-trafigura-credit').observation);
  assert.equal(oil.relations.some(item => ['ercf', 'usd-cnh-facilities', 'liquidity'].includes(item.from) && item.to === 'volare'), false);
  assert.equal(oil.relations.every(item => item.observations.every(observation => observation.amount === undefined)), true);
});

test('oil atlas uses publication dates, not transaction years, and excludes later facilities', () => {
  assertAtlasDataset(oil);
  assert.equal(atlasAt(oil, '2020-04-02').relations.length, 0);
  const sienna = atlasAt(oil, '2023-05-04');
  assert.equal(sienna.relations.length, 4);
  assert.deepEqual(sienna.sources.map(item => item.id), ['sienna-judgment-2023']);
  assert.equal(sienna.nodes.some(item => item.id === 'trafigura' || item.id === 'sht'), false);
  const chad = atlasAt(oil, '2025-12-30');
  assert.equal(chad.relations.length, 9);
  assert.equal(chad.sources.some(item => item.id === 'trafigura-facilities-2026'), false);
  const latest = atlasAt(oil, '2026-03-10');
  assert.equal(latest.relations.length, 14);
  assert.equal(latest.relations.find(item => item.id === 'unicredit-bp-payment').observation.publishedOn, '2023-05-04');
  assert.equal(atlasSelection(oil, '#date=2026-03-10&scenario=default', 'unicredit-bp-payment').scenario, false);
});

test('oil atlas preserves expected repayment, bank roles and the distinct escrow circuit', () => {
  const relation = id => oil.relations.find(item => item.id === id);
  assert.match(relation('buyers-unicredit-payment').observations[0].label, /prévu/);
  assert.match(relation('unicredit-ercf-coordination').observations[0].label, /Coordination/);
  assert.match(relation('liquidity-trafigura-buffer').observations[0].limit, /ni sa prolongation/);
  assert.match(relation('glencore-escrow-receipts').observations[0].limit, /indisponibles/);
  assert.equal(oil.relations.some(item => item.from === 'escrow' && item.to === 'sht'), false);
  assert.equal(oil.relations.some(item => item.from === 'trafigura' && ['gulf', 'glencore', 'sht'].includes(item.to)), false);
  assert.equal(oil.relations.every(item => item.observations.every(observation => observation.amount === undefined)), true);
});

test('oil source origins and reading links reject lookalikes, credentials and executable URLs', () => {
  for (const origin of ['https://eiti.org', 'https://www.trafigura.com', 'https://www.quadrantchambers.com']) {
    for (const url of [`${origin}.evil.example/document`, `${origin}@evil.example/document`, `${origin}/document?token=secret`]) {
      const candidate = structuredClone(oil);
      candidate.sources[0].url = url;
      assert.throws(() => assertAtlasDataset(candidate));
    }
  }
  for (const href of ['javascript:alert(1)', '//evil.example/path', '/posts/../admin/', '/posts/%2e%2e/', '/posts/article/?token=secret', '/posts/article/#fragment']) {
    const candidate = structuredClone(oil);
    candidate.relations[0].reading.href = href;
    assert.throws(() => assertAtlasDataset(candidate));
  }
  const snapshot = atlasAt(oil, '2023-05-04');
  assert.equal(snapshot.relations.find(item => item.id === 'unicredit-bp-payment').reading.href, '/posts/les-banquiers-du-baril-1-financement-cargaison-petrole/');
});

test('private credit historical cuts keep later filings out of the announced partnership', () => {
  assertAtlasDataset(credit);
  const earlier = atlasAt(credit, '2024-09-20');
  assert.deepEqual(earlier.relations.map(relation => relation.id), ['bnp-atlas', 'funds-atlas']);
  assert.equal(earlier.nodes.some(node => node.id === 'arcc' || node.id === 'athene'), false);
  assert.equal(earlier.sources.length, 1);
  const ares = atlasAt(credit, '2026-07-29');
  assert.equal(ares.relations.some(relation => relation.id === 'arcc-hyland'), true);
  assert.equal(ares.relations.some(relation => relation.id === 'athene-atlas'), false);
});

test('each atlas has a valid initial relation and shared links cannot import the other scenario', () => {
  const initial = atlasSelection(credit, '', 'arcc-hyland');
  assert.equal(initial.relation, 'arcc-hyland');
  assert.equal(initial.scenario, false);
  const foreign = atlasSelection(credit, '#date=2026-08-10&relation=nvidia-sb-guarantee&scenario=default', 'arcc-hyland');
  assert.deepEqual(foreign, { date: '2026-08-10', relation: 'arcc-hyland', scenario: false });
  assert.equal(atlasSelection(credit, '#date=2024-09-20', 'arcc-hyland').relation, 'funds-atlas');
});

test('private credit data does not infer a bank loan to Hyland or confuse investment with management', () => {
  assert.equal(credit.relations.some(relation => ['bnp', 'jpm'].includes(relation.from) && relation.to === 'hyland'), false);
  assert.equal(credit.relations.some(relation => relation.from === 'ares-manager' && relation.to === 'hyland'), false);
  assert.equal(credit.relations.find(relation => relation.id === 'ares-arcc').observations[0].label, 'Mandat de gestion');
  assert.equal(credit.relations.every(relation => relation.observations.every(observation => observation.amount === undefined)), true);
  for (const url of ['https://www.apollo.com.evil.example/news', 'https://www.apollo.com@evil.example/news', 'https://www.apollo.com/news?token=secret']) {
    const candidate = structuredClone(credit);
    candidate.sources[0].url = url;
    assert.throws(() => assertAtlasDataset(candidate));
  }
});
const copy = () => structuredClone(source);

test('published corpus validates and retains exact monetary meaning', () => {
  assertAtlasDataset(source);
  const amount = atlasAt(source, '2026-08-26').relations.find(item => item.id === 'nvidia-sb-guarantee').observation.amount;
  assert.deepEqual(amount, { value: '105000000000', currency: 'USD', kind: 'conditional-cap', label: '105 Md$ · plafond initial cumulé' });
});

test('historical cuts exclude future actors, sources and revised interpretations', () => {
  const initial = atlasAt(source, '2024-09-17');
  assert.equal(initial.relations.length, 5);
  assert.equal(initial.nodes.some(item => ['xai', 'openai-tenant', 'sb-energy'].includes(item.id)), false);
  assert.deepEqual(initial.sources.map(item => item.id), ['aip-2024']);
  assert.equal(initial.relations.find(item => item.id === 'nvidia-aip').observation.label, 'Soutien technique');
  const expanded = atlasAt(source, '2025-03-19');
  assert.equal(expanded.relations.find(item => item.id === 'nvidia-aip').observation.label, 'Partenaire et conseil technique');
  const august = atlasAt(source, '2026-08-17');
  assert.equal(august.sources.some(item => item.id === 'nvda-ex101-20260826'), false);
  assert.equal(august.relations.find(item => item.id === 'nvidia-sb-guarantee').observation.kind, 'contract');
  assert.equal(atlasAt(source, '2026-08-26').relations.find(item => item.id === 'nvidia-sb-guarantee').observation.kind, 'limitation');
  assert.equal(atlasAt(source, '2024-09-16').nodes.length, 0);
});

test('reviewed proposals cannot enter a historical cut through an unreviewed revision', () => {
  const data = copy();
  const relation = data.relations.find(item => item.id === 'nvidia-sb-guarantee');
  const proposal = relation.observations.at(-1);
  const prior = relation.observations.at(-2);
  proposal.review = 'proposed';
  assert.throws(() => assertAtlasDataset(data), /non relue/);
  assert.doesNotThrow(() => assertAtlasDataset(data, true));
  assert.equal(atlasAt(data, proposal.publishedOn).relations.find(item => item.id === relation.id).observation.publishedOn, prior.publishedOn);
});

test('future evidence, missing references, backdating and ambiguous ordering fail closed', () => {
  for (const mutate of [
    d => { d.relations[0].observations[0].sources = ['nvda-8k-20260817']; },
    d => { d.relations[0].observations[0].sources = ['missing']; },
    d => { d.relations[0].observations[0].recordedOn = '2024-09-16'; },
    d => { d.relations[4].observations.reverse(); },
    d => { d.relations[0].from = 'missing'; },
    d => { d.sources[1].id = d.sources[0].id; },
    d => { d.milestones[0].date = '2024-09-18'; },
    d => { d.relations[0].observations[0].publishedOn = '2024-09-18'; },
    d => { d.nodes[1].row = d.nodes[0].row; },
  ]) { const data = copy(); mutate(data); assert.throws(() => assertAtlasDataset(data)); }
});

test('proposals reject executable, impersonated or credential-bearing sources and unknown fields', () => {
  for (const url of [
    'javascript:alert(1)', 'https://www.sec.gov.evil.example/x.htm', 'https://www.sec.gov@evil.example/x.htm',
    'https://user:pass@www.sec.gov/Archives/edgar/data/1/2/a.htm', 'http://www.sec.gov/Archives/edgar/data/1/2/a.htm',
    'https://www.sec.gov/Archives/edgar/data/1/2/a.htm?key=private', 'https://www.sec.gov/../internal',
  ]) { const data = copy(); data.sources[0].url = url; assert.throws(() => assertAtlasDataset(data, true)); }
  for (const mutate of [
    d => { d.nodes[0].label = '<img src=x onerror=alert(1)>'; },
    d => { d.internal = 'private'; },
    d => { d.sources[0].token = 'private'; },
    d => { d.relations[0].observations[0].confidence = 99; },
    d => { d.relations[7].observations[0].amount.value = 105000000000; },
    d => { d.relations[7].observations[0].amount.kind = 'estimated-loss'; },
  ]) { const data = copy(); mutate(data); assert.throws(() => assertAtlasDataset(data, true)); }
});

test('shared links select only known dates and relations and cannot enable an anachronistic scenario', () => {
  assert.deepEqual(atlasSelection(source, '#date=2024-09-17&relation=nvidia-sb-guarantee&scenario=default'), { date: '2024-09-17', relation: 'nvidia-aip', scenario: false });
  assert.deepEqual(atlasSelection(source, '#date=2026-08-17&relation=openai-sb-lease&scenario=default'), { date: '2026-08-17', relation: 'openai-sb-lease', scenario: true });
  assert.equal(atlasSelection(source, '#date=2027-01-01&relation=%3Cscript%3E').date, source.milestones.at(-1).date);
  assert.equal(atlasSelection(source, '#date=2026-08-26&relation=blackrock-aip&scenario=default').scenario, false);
  assert.equal(isAtlasDate('2026-02-30'), false);
  assert.equal(isAtlasDate('2024-02-29'), true);
  assert.throws(() => atlasAt(source, '2026-02-30'));
});

test('links never imply a financing contract from the shared Nvidia node', () => {
  assert.equal(source.relations.some(item => item.from === 'aip' && ['sb-energy', 'openai-tenant'].includes(item.to)), false);
  const cappedRelations = source.relations.filter(item => item.observations.some(observation => observation.amount));
  assert.deepEqual(cappedRelations.map(item => item.id).sort(), ['broadcom-spv-residual-support', 'nvidia-sb-guarantee']);
});

test('December filings update separate contractual relations at their publication dates', () => {
  const broadcomId = 'broadcom-spv-residual-support';
  const novemberState = atlasAt(source, '2026-12-15').relations.find(item => item.id === broadcomId);
  const decemberState = atlasAt(source, '2026-12-16').relations.find(item => item.id === broadcomId);
  assert.equal(novemberState.observation.amount, undefined);
  assert.equal(decemberState.observation.amount.value, '43000000000');
  assert.equal(atlasSelection(source, '#date=2026-12-16&relation=broadcom-spv-residual-support&scenario=default').scenario, false);

  const cloId = 'investors-arcc-clo11';
  assert.equal(atlasAt(credit, '2026-12-14').relations.some(item => item.id === cloId), false);
  const clo = atlasAt(credit, '2026-12-15').relations.find(item => item.id === cloId);
  assert.equal(clo.to, 'arcc-clo11');
  assert.equal(clo.observation.amount, undefined);
  assert.deepEqual(clo.observation.sources, ['arcc-clo11-8k-20261215', 'arcc-clo11-indenture-20261215']);

  const cvrId = 'trafigura-cvr-support';
  assert.equal(atlasAt(oil, '2026-12-14').relations.find(item => item.id === cvrId).observation.publishedOn, '2026-12-08');
  const closing = atlasAt(oil, '2026-12-15').relations.find(item => item.id === cvrId);
  assert.equal(closing.observation.publishedOn, '2026-12-15');
  assert.equal(closing.observation.amount, undefined);
});

test('new AI investments enter on publication, separately from the lease guarantee', () => {
  const beforeAcquisition = atlasAt(source, '2026-07-20');
  assert.equal(beforeAcquisition.nodes.some(node => ['aligned', 'aligned-consortium'].includes(node.id)), false);
  const acquisition = atlasAt(source, '2026-07-21');
  assert.deepEqual(acquisition.relations.filter(relation => relation.to === 'aligned-consortium').map(relation => relation.from).sort(), ['aip', 'gip', 'mgx']);
  assert.equal(acquisition.relations.find(relation => relation.id === 'consortium-aligned-acquisition').observation.amount, undefined);
  assert.equal(atlasAt(source, '2026-08-31').nodes.some(node => node.id === 'se-global'), false);
  const equity = atlasAt(source, '2026-09-01').relations.find(relation => relation.id === 'nvidia-se-global-equity');
  assert.equal(equity.to, 'se-global');
  assert.equal(equity.observation.amount, undefined); // Equity commitment is not a guarantee cap.
  assert.equal(equity.observation.recordedOn, '2026-09-22');
  assert.equal(atlasSelection(source, '#date=2026-09-01&relation=nvidia-se-global-equity&scenario=default').scenario, false);
});

test('ARCC financing evolves from announcement to closing without rewriting the earlier cut', () => {
  assert.equal(atlasAt(credit, '2026-09-07').nodes.some(node => node.id === 'arcc-noteholders'), false);
  const announcement = atlasAt(credit, '2026-09-14');
  assert.equal(announcement.relations.find(relation => relation.id === 'noteholders-arcc').observation.kind, 'announcement');
  assert.equal(announcement.sources.some(source => source.id === 'arcc-notes-close-20260915'), false);
  const closed = atlasAt(credit, '2026-09-15').relations.find(relation => relation.id === 'noteholders-arcc');
  assert.equal(closed.observation.kind, 'contract');
  assert.deepEqual(closed.observation.sources, ['arcc-notes-close-20260915']);
  assert.equal(credit.relations.some(relation => relation.from === 'arcc-noteholders' && relation.to !== 'arcc'), false);
});

test('Volare appears as a proposed funding circuit with no inferred bank guarantee or payment', () => {
  const earlier = atlasAt(oil, '2026-09-20');
  assert.equal(earlier.nodes.some(node => node.id.startsWith('volare')), false);
  assert.equal(earlier.sources.some(source => source.id === 'volare-launch-20260921'), false);
  const latest = atlasAt(oil, '2026-09-21');
  const newRelations = latest.relations.filter(relation => relation.observation.publishedOn === '2026-09-21');
  assert.equal(newRelations.length, 3);
  assert.ok(newRelations.every(relation => relation.observation.kind === 'announcement' && relation.observation.amount === undefined));
  assert.equal(oil.relations.some(relation => ['unicredit', 'socgen', 'ercf', 'liquidity'].includes(relation.from) && relation.to.startsWith('volare')), false);
  assert.equal(atlasSelection(oil, '#date=2026-09-21&relation=investors-volare&scenario=default').scenario, false);
});

test('Nvidia prepayment enters on disclosure and follows one payment through the intermediary', () => {
  const earlier = atlasAt(source, '2026-09-20');
  assert.equal(earlier.nodes.some(node => node.id === 'energy-global'), false);
  assert.equal(earlier.sources.some(item => item.id === 'sb-s1a2-20260921'), false);
  assert.equal(earlier.relations.find(item => item.id === 'nvidia-se-global-equity').observation.publishedOn, '2026-09-01');
  const latest = atlasAt(source, '2026-09-21');
  const payment = latest.relations.find(item => item.id === 'nvidia-energy-global-prepayment');
  const contribution = latest.relations.find(item => item.id === 'energy-global-se-global-contribution');
  assert.deepEqual([payment.from, payment.to, contribution.from, contribution.to], ['nvidia', 'energy-global', 'energy-global', 'se-global']);
  for (const relation of [payment, contribution]) {
    assert.equal(relation.observation.recordedOn, '2026-09-23');
    assert.equal(relation.observation.amount, undefined);
    assert.deepEqual(relation.observation.sources, ['sb-s1a2-20260921']);
  }
  assert.match(contribution.observation.limit, /ne représentent pas deux investissements/);
  assert.match(latest.relations.find(item => item.id === 'nvidia-se-global-equity').observation.limit, /n’est pas un versement déjà attesté/);
  assert.equal(atlasSelection(source, '#date=2026-09-21&relation=nvidia-energy-global-prepayment&scenario=default').scenario, false);
});

test('Volare allocation preserves the earlier proposal and does not imply settled proceeds or bank finance', () => {
  const before = atlasAt(oil, '2026-09-22');
  assert.equal(before.sources.some(item => item.id === 'volare-placement-20260923'), false);
  assert.match(before.relations.find(item => item.id === 'investors-volare').observation.label, /envisagé/);
  const current = atlasAt(oil, '2026-09-23');
  const changed = current.relations.filter(item => item.changed);
  assert.deepEqual(changed.map(item => item.id), ['trafigura-volare', 'investors-volare', 'volare-fleet-programme']);
  for (const relation of changed) {
    assert.equal(relation.observation.kind, 'announcement');
    assert.equal(relation.observation.recordedOn, '2026-09-23');
    assert.equal(relation.observation.amount, undefined);
  }
  assert.match(changed.find(item => item.id === 'investors-volare').observation.limit, /Aucun encaissement n’est attesté/);
  assert.match(changed.find(item => item.id === 'trafigura-volare').observation.limit, /prospectif et conditionnel/);
  assert.equal(current.relations.filter(item => item.to === 'volare').every(item => ['trafigura', 'volare-investors'].includes(item.from)), true);
});

test('Pagaya warehouse enters on publication without turning targeted capacity into drawn cash', () => {
  const before = atlasAt(credit, '2026-09-28');
  assert.equal(before.nodes.some(item => item.id === 'pagaya-vfn'), false);
  assert.equal(before.sources.some(item => item.id === 'pagaya-atlas-vfn-20260929'), false);
  const current = atlasAt(credit, '2026-09-29');
  const facility = current.relations.find(item => item.id === 'atlas-pagaya-vfn');
  assert.deepEqual([facility.from, facility.to], ['atlas-sp', 'pagaya-vfn']);
  assert.equal(facility.observation.kind, 'announcement');
  assert.equal(facility.observation.recordedOn, '2026-10-04');
  assert.equal(facility.observation.amount, undefined);
  assert.deepEqual(facility.observation.sources, ['pagaya-atlas-vfn-20260929']);
  assert.match(facility.observation.claim, /capacité ciblée/);
  assert.match(facility.observation.limit, /ne nomme pas juridiquement le véhicule/);
  assert.equal(credit.relations.some(item => ['bnp', 'athene'].includes(item.from) && item.to === 'pagaya-vfn'), false);
  assert.equal(atlasSelection(credit, '#date=2026-09-29&relation=atlas-pagaya-vfn&scenario=default').scenario, false);
});

test('October oil disclosures preserve the conditional placement and separate Trafigura refinancing', () => {
  const before = atlasAt(oil, '2026-09-30');
  assert.equal(before.nodes.some(item => ['ocbc', 'usd-cnh-facilities'].includes(item.id)), false);
  assert.equal(before.sources.some(item => item.publishedOn === '2026-10-01'), false);
  assert.equal(before.relations.find(item => item.id === 'investors-volare').observation.kind, 'announcement');
  const current = atlasAt(oil, '2026-10-01');
  const placement = current.relations.find(item => item.id === 'investors-volare');
  assert.equal(placement.observation.kind, 'contract');
  assert.equal(placement.observation.recordedOn, '2026-10-04');
  assert.deepEqual(placement.observation.sources, ['volare-capital-20261001', 'volare-placement-20260923']);
  assert.match(placement.observation.claim, /30 698 864/);
  assert.match(placement.observation.limit, /ne confirme pas le règlement-livraison/);
  assert.equal(placement.observation.amount, undefined);
  const coordination = current.relations.find(item => item.id === 'ocbc-facilities-coordination');
  const financing = current.relations.find(item => item.id === 'usd-cnh-trafigura-credit');
  assert.deepEqual([coordination.from, coordination.to, financing.from, financing.to], ['ocbc', 'usd-cnh-facilities', 'usd-cnh-facilities', 'trafigura']);
  assert.match(coordination.observation.limit, /ne signifie pas qu’OCBC finance seule/);
  assert.match(financing.observation.claim, /équivalent dollars.*CNH/);
  assert.equal(financing.observation.amount, undefined);
  assert.equal(oil.relations.some(item => ['ocbc', 'usd-cnh-facilities'].includes(item.from) && item.to.startsWith('volare')), false);
  assert.equal(atlasSelection(oil, '#date=2026-10-01&relation=investors-volare&scenario=default').scenario, false);
});

test('Nebius appears at publication as one facility to grouped co-borrowers without implying drawdowns', () => {
  assert.equal(atlasAt(source, '2026-10-21').relations.some(item => item.id === 'citi-nebius-facility'), false);
  const view = atlasAt(source, '2026-10-22');
  const loan = view.relations.find(item => item.id === 'citi-nebius-facility');
  assert.deepEqual([loan.from, loan.to], ['citi-nebius', 'nebius-borrowers']);
  assert.equal(view.relations.filter(item => item.to === 'nebius-borrowers').length, 1);
  assert.equal(loan.observation.recordedOn, '2026-10-28');
  assert.equal(loan.observation.kind, 'contract');
  assert.equal(loan.observation.amount, undefined, 'A loan principal must not enter the conditional guarantee-cap field');
  assert.match(loan.observation.claim, /3,5 milliards.*17 octobre/);
  assert.match(loan.observation.claim, /16 octobre 2027/);
  assert.match(loan.observation.limit, /ne prouve pas un tirage intégral/);
  assert.deepEqual(loan.observation.sources, ['nebius-citi-20261022']);
  assert.equal(loan.reading.href, '/posts/nebius-citi-credit-364-jours-gpu/');
  assert.equal(atlasSelection(source, '#date=2026-10-22&relation=citi-nebius-facility&scenario=default').scenario, false);
});

test('Partners Group keeps insurer subscriptions and strategy access separate from the older funding chains', () => {
  const before = atlasAt(credit, '2026-10-21');
  assert.equal(before.nodes.some(item => item.id.startsWith('pg-')), false);
  const view = atlasAt(credit, '2026-10-22');
  const funding = view.relations.find(item => item.id === 'insurers-pg-rated-feeder');
  const access = view.relations.find(item => item.id === 'pg-feeder-evergreen');
  assert.deepEqual([funding.from, funding.to, access.from, access.to], ['pg-insurers', 'pg-rated-feeder', 'pg-rated-feeder', 'pg-evergreen']);
  for (const relation of [funding, access]) {
    assert.equal(relation.observation.recordedOn, '2026-10-28');
    assert.equal(relation.observation.amount, undefined);
    assert.deepEqual(relation.observation.sources, ['pg-rated-feeder-20261022']);
  }
  assert.match(funding.observation.claim, /510 millions/);
  assert.match(funding.observation.claim, /certains ont aussi investi au capital/);
  assert.match(funding.observation.limit, /ventilation des tranches/);
  assert.match(access.observation.limit, /pas l’allocation à un prêt précis/);
  for (const old of before.relations) assert.deepEqual(documentaryRelation(view.relations.find(item => item.id === old.id)), documentaryRelation(old));
  assert.equal(view.relations.some(item => ['bnp', 'athene', 'atlas-sp'].includes(item.from) && item.to.startsWith('pg-')), false);
});

test('Volare’s later stabilisation purchases cannot replace or duplicate the earlier share issuance', () => {
  const before = atlasAt(oil, '2026-10-22');
  const view = atlasAt(oil, '2026-10-23');
  const previous = before.relations.find(item => item.id === 'volare-clarksons-option');
  const updated = view.relations.find(item => item.id === previous.id);
  assert.equal(previous.observation.publishedOn, '2026-10-13');
  assert.equal(updated.observation.publishedOn, '2026-10-23');
  assert.equal(updated.observation.recordedOn, '2026-10-28');
  assert.match(updated.observation.limit, /ne sont pas une nouvelle levée/);
  assert.match(updated.observation.limit, /300 000 actions.*événement distinct/);
  assert.equal(updated.observation.amount, undefined);
  assert.equal(view.sources.find(item => item.id === 'volare-stabilisation-report-20261023').publishedOn, '2026-10-23');
  for (const old of before.relations.filter(item => item.id !== previous.id)) assert.deepEqual(documentaryRelation(view.relations.find(item => item.id === old.id)), documentaryRelation(old));
});

test('the additional private-credit row remains bounded and cannot overlap another actor', () => {
  assertAtlasDataset(credit);
  assert.equal(Math.max(...credit.nodes.map(item => item.row)), 6);
  for (const row of [-1, 7, 1000, 6.5]) {
    const changed = structuredClone(credit);
    changed.nodes.find(item => item.id === 'pg-insurers').row = row;
    assert.throws(() => assertAtlasDataset(changed), /position invalide/);
  }
  const overlap = structuredClone(credit);
  overlap.nodes.find(item => item.id === 'pg-evergreen').column = 1;
  assert.throws(() => assertAtlasDataset(overlap), /positions superposées/);
});
