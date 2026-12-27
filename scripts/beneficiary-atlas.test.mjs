import assert from 'node:assert/strict';
import test from 'node:test';
import { DatabaseSync } from 'node:sqlite';
import source from '../src/data/beneficiary-atlas.json' with { type: 'json' };
import { minor, movementsCsv, project } from '../src/lib/beneficiary-atlas.ts';
import { record } from './beneficiary-register.mjs';

test('Direct orders retain every action, zero and negative, without summing parent levels', () => {
  const view = project(source);
  const orders = view.contracts.flatMap(c => c.orders);
  assert.deepEqual([orders.length, view.events, view.negatives], [7, 60, 4]);
  assert.equal(orders.reduce((sum,o) => sum + o.net, 0), 9993041407);
  assert.deepEqual(orders.filter(o => !o.net).map(o => o.actions.map(t => t.delta)), Array(4).fill([10000000,-10000000]));
  assert.deepEqual(view.contracts[2].orders[0].actions.map(t => t.date), ['2022-12-07','2023-01-24']);
  assert.ok(orders.some(o => o.actions.some(a => a.delta === 0)));
  const lines = movementsCsv(view).trimEnd().split('\r\n');
  assert.equal(lines.length, 61);
  const rows = lines.slice(1).map(l => l.split(','));
  assert.ok(rows.every(r => r.length === 8 && r[7] === 'USD' && /^-?\d+\.\d\d$/.test(r[6])));
  assert.deepEqual(rows.map(r => [r[4],r[5],minor(r[6])]),
    orders.flatMap(o => o.actions.map(t => [t.id,t.date,t.delta])));
  assert.equal(new Set(rows.map(r => r[4])).size,60);
});

test('DataSud roles and amount categories are distinct', () => {
  const { fr } = project(source);
  assert.equal(fr.fixed + fr.limit, fr.result);
  assert.equal(fr.result, 22840000);
  assert.equal(fr.subcontract, 7000000);
  assert.equal(fr.subcontractor, null);
  assert.equal(fr.portal.host, 'ATARAXIE');
  assert.equal(fr.portal.published, null);
});

test('Bounded exact decimal parsing', () => {
  assert.equal(minor('-0.01'), -1);
  assert.equal(minor('9.9'), 990);
  for (const x of ['9e9', '90.000', '1000000000000', 'NaN', ' 5', '12\n', null, 2, '=9', '+4', '0x10']) {
    assert.throws(() => minor(x));
  }
});

for (const [label, change] of Object.entries({
  'missing parent': x => x.jwcc.cadres.pop(),
  'page of orders missing': (_, c) => c.hasNext = true,
  'page of actions missing': (_, c, o) => o.hasNext = true,
  'duplicate': (_, c, o) => o.transactions.push(o.transactions[0]),
  'invalid affiliation': (_, c) => c.uei = 'FKUCYGRK1EQ3',
  'wrong parent': (_, c, o) => o.id = o.id.replace('D0017','D0018'),
  'malformed key': (_, c, o, t) => t.id = '=WEBSERVICE()',
  'impossible day': (_, c, o, t) => t.date = '2023-02-29',
  'late action': (_, c, o, t) => t.date = '2027-01-01',
  'lost reversal': (_, c) => c.orders[1].transactions[1].delta = '100000.00',
  'reconciliation': (_, c) => c.net = '0',
  'precision': (_, c, o, t) => t.delta = '0.001',
  'missing delta': (_, c, o, t) => t.delta = null,
  'currency': x => x.jwcc.currency = 'EUR',
  'shared ceiling': x => x.jwcc.commonCeiling = '36000000000',
  'triple renewal': x => x.datasud.result = '685200.00',
  'subcontract double counted': x => x.datasud.result = '298400.00',
  'host as payee': x => x.datasud.subcontractor = 'ATARAXIE',
  'invented identity': x => x.datasud.siret = '123',
  'URL injection': x => x.datasud.portal.url = 'javascript:void(0)',
  'unreviewed date': (_, c, o, t) => t.date = '2022-12-09',
})) test('Reject / ' + label, () => {
  const x = structuredClone(source), c = x.jwcc.cadres[0], o = c.orders[0];
  change(x,c,o,o.transactions[0]);
  assert.throws(() => project(x), /Atlas/);
});

test('Local register replays idempotently and keeps unresolved assertions out of amount links', () => {
  const db = new DatabaseSync(':memory:');
  try {
    record(db, source);
    record(db, source);
    const get = sql => db.prepare(sql).get();
    assert.equal(get('SELECT count(*) n FROM snapshot').n, 1);
    assert.equal(get("SELECT count(*) n FROM amount_event WHERE kind='obligation'").n, 60);
    assert.equal(get("SELECT count(*) n FROM assertion WHERE verdict='unresolved'").n, 3);
    assert.equal(get("SELECT entity FROM assertion WHERE role='subcontractor'").entity, null);
    assert.equal(get("SELECT count(*) n FROM amount_event WHERE instrument='datasud.fr'").n, 0);
    assert.equal(get("SELECT count(*) n FROM amount_event WHERE kind='common-ceiling'").n, 1);
    assert.deepEqual(db.prepare('PRAGMA foreign_key_check').all(), []);
    assert.throws(() => db.exec("UPDATE amount_event SET minor_units=0"), /immutable/);
    assert.throws(() => db.exec("DELETE FROM evidence"), /immutable/);
  } finally { db.close(); }
});
