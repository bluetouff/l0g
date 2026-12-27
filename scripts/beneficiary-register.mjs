import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import snapshot from '../src/data/beneficiary-atlas.json' with { type: 'json' };
import { edition, project, sources } from '../src/lib/beneficiary-atlas.ts';

// Each edition is a complete, immutable observation. Never sum across editions.
const schema = [
  ['snapshot', 'observed TEXT NOT NULL, recorded_at TEXT NOT NULL, payload TEXT NOT NULL'],
  ['evidence', 'publisher TEXT NOT NULL, url TEXT NOT NULL, locator TEXT NOT NULL, published TEXT'],
  ['entity', 'scheme TEXT NOT NULL, identifier TEXT NOT NULL, label TEXT NOT NULL, UNIQUE(edition,scheme,identifier)'],
  ['instrument', 'jurisdiction TEXT NOT NULL, kind TEXT NOT NULL, parent TEXT, lot TEXT, FOREIGN KEY(edition,parent) REFERENCES instrument(edition,id)'],
  ['assertion', 'instrument TEXT NOT NULL, role TEXT NOT NULL, entity TEXT, since TEXT, evidence TEXT NOT NULL, verdict TEXT NOT NULL CHECK(verdict IN (\'documented\',\'unresolved\')), reason TEXT NOT NULL, FOREIGN KEY(edition,instrument) REFERENCES instrument(edition,id), FOREIGN KEY(edition,entity) REFERENCES entity(edition,id), FOREIGN KEY(edition,evidence) REFERENCES evidence(edition,id)'],
  ['amount_event', 'instrument TEXT NOT NULL, kind TEXT NOT NULL, minor_units INTEGER NOT NULL, currency TEXT NOT NULL CHECK(currency IN (\'USD\',\'EUR\')), action_date TEXT, evidence TEXT NOT NULL, FOREIGN KEY(edition,instrument) REFERENCES instrument(edition,id), FOREIGN KEY(edition,evidence) REFERENCES evidence(edition,id)'],
];

export function record(db, source) {
  const { observed, awarded, fr, contracts, ceiling } = project(source);
  db.exec('PRAGMA foreign_keys = ON; BEGIN IMMEDIATE;');
  try {
    const statements = new Map();
    for (const [table, columns] of schema) {
      // Table and column definitions are local constants, never input data.
      const fk = table === 'snapshot' ? ', UNIQUE(edition)' : ', FOREIGN KEY(edition) REFERENCES snapshot(edition)';
      db.exec('CREATE TABLE IF NOT EXISTS ' + table + '(edition TEXT NOT NULL, id TEXT NOT NULL, ' +
        columns + ', PRIMARY KEY(edition,id)' + fk + ') STRICT');
      for (const op of ['UPDATE', 'DELETE']) {
        db.exec('CREATE TRIGGER IF NOT EXISTS lock_' + table + op + ' BEFORE ' + op + ' ON ' + table +
          " BEGIN SELECT RAISE(ABORT,'immutable'); END");
      }
    }
    function add(table, ...fields) {
      if (!statements.has(table)) {
        const slots = ['?', ...fields.map(() => '?')].join(',');
        statements.set(table, db.prepare('INSERT INTO ' + table + ' VALUES (' + slots + ')'));
      }
      statements.get(table).run(edition, ...fields);
    }
    const previous = db.prepare('SELECT payload FROM snapshot WHERE edition=?').get(edition);
    if (previous) {
      if (previous.payload !== JSON.stringify(source)) throw new Error('Edition mismatch');
      db.exec('COMMIT');
      return;
    }
    add('snapshot', 'atlas', observed, new Date().toISOString(), JSON.stringify(source));
    for (const [id, passage] of [['split', 'p. 2'], ['terms', '§5.1.4'], ['result', '§6.1.2']]) {
      add('evidence', id, 'BOAMP', sources[id], fr.notice + ' / ' + passage, fr.noticeDate);
    }
    add('evidence', 'portal', 'DataSud', sources.portal, 'Hébergement / développement One Geo Suite', null);
    add('instrument', fr.contract, 'FR', 'market', null, fr.lot);
    add('instrument', 'datasud.fr', 'FR', 'portal', null, null);
    // A name in a document is local to that source. No inferred SIRET or cross-source merge.
    for (const [role, label, instrument, evidence, since] of [
      ['buyer', fr.buyer, fr.contract, 'result', fr.signed],
      ['winner', fr.winner, fr.contract, 'result', fr.signed],
      ['host', fr.portal.host, 'datasud.fr', 'portal', null],
      ['developer', fr.portal.developer, 'datasud.fr', 'portal', null],
    ]) {
      add('entity', role, 'source-label', evidence + '/' + role, label);
      add('assertion', role, instrument, role, role, since, evidence, 'documented', 'Named in source only');
    }
    add('assertion', 'sub', fr.contract, 'subcontractor', null, null, 'result', 'unresolved', 'No named recipient for this lot');
    for (const [kind, cents, evidence] of [['result', fr.result, 'result'], ['fixed', fr.fixed, 'split'],
      ['order-limit', fr.limit, 'split'], ['subcontract', fr.subcontract, 'result']]) {
      add('amount_event', fr.contract + '/' + kind, fr.contract, kind, cents, 'EUR', fr.signed, evidence);
    }
    add('evidence', 'cap', 'DoD', sources.cap, 'JWCC overall ceiling', '2022-03-30');
    add('evidence', 'award', 'DoD', sources.contract, 'JWCC / HQ003423D0017–20', awarded);
    add('evidence', 'scope', 'DoD', sources.scope, 'DISA / task orders aligned', '2024-03-22');
    add('instrument', 'JWCC', 'US', 'program', null, null);
    add('entity', 'DoD', 'source-label', 'award/DoD', 'Department of Defense');
    add('assertion', 'agency', 'JWCC', 'agency', 'DoD', awarded, 'award', 'documented', 'Program');
    add('assertion', 'coverage', 'JWCC', 'coverage', null, null, 'scope', 'unresolved', 'Aligned and direct orders use different scopes');
    add('amount_event', 'ceiling', 'JWCC', 'common-ceiling', ceiling, 'USD', null, 'cap');
    for (const c of contracts) {
      add('instrument', c.piid, 'US', 'IDV', 'JWCC', null);
      add('evidence', c.piid, 'USAspending', c.url, 'recipient / UEI', null);
      add('evidence', c.id, 'USAspending', c.scopeUrl, 'child_award_count / child_award_total_obligation', null);
      add('entity', c.uei, 'UEI', c.uei, c.observedName);
      add('assertion', c.piid, c.piid, 'recipient', c.uei, null, c.piid, 'documented', 'Recipient at observation');
      add('assertion', c.id, c.piid, 'part-of', null, awarded, 'award', 'documented', 'JWCC / PIID');
      if (c.piid === 'HQ003423D0017') {
        add('entity', 'original-17', 'source-label', 'award/D0017', 'Google Support Services LLC');
        add('assertion', 'original-17', c.piid, 'award-label', 'original-17', awarded, 'award', 'documented', 'Original notice only');
        add('assertion', 'continuity', c.piid, 'legal-continuity', null, null, 'award', 'unresolved', 'Different labels, same PIID');
      }
      for (const o of c.orders) {
        add('instrument', o.piid, 'US', 'order', c.piid, null);
        add('evidence', o.id, 'USAspending', o.url, 'transactions / federal_action_obligation / ' + o.id, null);
        add('assertion', o.piid, o.piid, 'direct-order', null, o.actions[0].date, o.id, 'documented', c.piid);
        for (const t of o.actions) add('amount_event', t.id, o.piid, 'obligation', t.delta, 'USD', t.date, o.id);
      }
    }
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  mkdirSync('.cache/beneficiaries', { recursive: true, mode: 0o700 });
  const db = new DatabaseSync('.cache/beneficiaries/register.sqlite');
  try {
    record(db, snapshot);
    console.table(db.prepare("SELECT instrument, role, reason FROM assertion WHERE edition=? AND verdict='unresolved'").all(edition));
  } finally { db.close(); }
}
