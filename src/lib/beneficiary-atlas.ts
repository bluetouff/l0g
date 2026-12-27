// Build-time projection. Never send the source register or accept a runtime data URL.
import { createHash } from 'node:crypto';
import type snapshot from '../data/beneficiary-atlas.json';

type Snapshot = typeof snapshot;
export const edition = '335a31e7071e1a20c2fc2031f025736787f32b81ca2223511277c267b688d7e5';
const identities = new Map([
  ['HQ003423D0017', ['N424F1LU4FK3', 'GOOGLE PUBLIC SECTOR LLC', 'Google Public Sector LLC']],
  ['HQ003423D0018', ['FKUCYGRK1EQ3', 'ORACLE AMERICA, INC', 'Oracle America, Inc.']],
  ['HQ003423D0019', ['NQEWN6C1LSU5', 'AMAZON WEB SERVICES, INC.', 'Amazon Web Services, Inc.']],
  ['HQ003423D0020', ['FMVPEWNJGLM1', 'MICROSOFT CORPORATION', 'Microsoft Corporation']],
]);
const boamp = 'https://www.boamp.fr/telechargements/FILES/PDF/2024/12/24-138487.pdf';
export const sources = {
  split: boamp + '#page=2',
  terms: boamp + '#page=3',
  result: boamp + '#page=4',
  portal: 'https://www.datasud.fr/portal/mentions-legales/',
  contract: 'https://www.war.gov/News/Contracts/Contract/Article/3239197/contracts-for-dec-7-2022/',
  cap: 'https://www.war.gov/News/Transcripts/Transcript/Article/2982986/dod-officials-hold-a-press-briefing-on-the-joint-warfighting-cloud-capability-p/',
  scope: 'https://www.war.gov/News/News-Stories/Article/Article/3716413/pentagon-technology-officials-focus-on-maintaining-us-edge/',
  api: 'https://api.usaspending.gov/docs/endpoints/',
};
const federal = 'https://api.usaspending.gov/api/v2/';

function check(ok: unknown, issue: string): asserts ok {
  if (!ok) throw new Error('Atlas / ' + issue);
}

export function minor(value: string) {
  check(typeof value === 'string' && /^-?(?:0|[1-9]\d{0,11})(?:\.\d{1,2})?$/.test(value), 'decimal');
  const [whole, fraction = ''] = value.split('.');
  const cents = Number(whole + fraction.padEnd(2, '0'));
  check(Number.isSafeInteger(cents), 'precision');
  return cents;
}

function date(value: string) {
  check(typeof value === 'string' && /^\d{4}-\d\d-\d\d$/.test(value)
    && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value, 'date');
  return value;
}

export function project(data: Snapshot) {
  const { observed, datasud: fr, jwcc: us } = data;
  check(date(observed) === '2026-12-27' && date(us.awarded) === '2022-12-07', 'period');
  check(fr.currency === 'EUR' && us.currency === 'USD', 'currency');
  check(fr.contract === '2024241198' && fr.lot === 'LOT-0000' && fr.notice === '24-138487'
    && date(fr.signed) <= date(fr.noticeDate) && date(fr.starts) <= observed, 'contract');
  check(fr.winner === 'NEOGEO TECHNOLOGIES' && fr.subcontractor === null && fr.portal.host === 'ATARAXIE'
    && fr.portal.published === null && fr.portal.developer === fr.winner, 'role');
  const result = minor(fr.result), fixed = minor(fr.fixed), limit = minor(fr.orderLimit);
  const subcontract = minor(fr.subcontract);
  check(result === 22840000 && fixed + limit === result && fixed > 0 && limit > 0
    && subcontract === 7000000, 'result');
  const ceiling = minor(us.commonCeiling);
  check(ceiling === 900000000000 && us.cadres.length === identities.size, 'program');

  const seen = new Set<string>();
  function unique(key: string) {
    check(!seen.has(key), 'duplicate');
    seen.add(key);
  }
  let ordersSeen = 0, events = 0, negatives = 0, auditOnly = 0;
  const contracts = us.cadres.map(c => {
    unique(c.piid);
    const identity = identities.get(c.piid);
    check(identity && c.id === 'CONT_IDV_' + c.piid + '_9700' && c.uei === identity[0]
      && c.nom_observe === identity[1], 'identity');
    check(c.hasNext === false && c.count === c.orders.length && c.count >= 1 && c.count <= 2, 'order page');
    const orders = c.orders.map(o => {
      unique(o.piid);
      check(/^H(?:C1050|Q0034)23F\d{4}$/.test(o.piid)
        && o.id === 'CONT_AWD_' + o.piid + '_9700_' + c.piid + '_9700', 'parent');
      check(o.hasNext === false && o.transactions.length > 0 && o.transactions.length <= 60, 'action page');
      let balance = 0, last = us.awarded;
      const actions = o.transactions.map(t => {
        unique(t.id);
        const modification = t.id.split('_')[5];
        check(/^(?:0|P\d{5})$/.test(modification) &&
          t.id === 'CONT_TX_9700_9700_' + o.piid + '_' + modification + '_' + c.piid + '_0', 'action key');
        check(date(t.date) >= last && t.date <= observed, 'chronology');
        last = t.date;
        const delta = minor(t.delta);
        balance += delta;
        check(Number.isSafeInteger(balance), 'precision');
        events++;
        if (delta < 0) negatives++;
        return { id: t.id, date: t.date, modification, delta, balance };
      });
      check(balance === minor(o.net), 'action reconciliation');
      ordersSeen++;
      // USAspending spells "PROGAM" without the second R in one record.
      const purpose: 'management' | 'program' | 'offerings' = / PROGR?AM MANAGEMENT$/.test(o.description)
        ? 'management' : o.description.startsWith('CLOUD SERVICE PROVIDER CONTROLLED') ? 'offerings' : 'program';
      return { piid: o.piid, id: o.id, purpose, net: balance, actions, url: federal + 'awards/' + o.id + '/' };
    });
    const direct = orders.reduce((n, o) => n + o.net, 0);
    check(direct === minor(c.net), 'order reconciliation');
    auditOnly += direct;
    return {
      id: c.id, piid: c.piid, name: identity[2], uei: c.uei, observedName: c.nom_observe, orders,
      url: federal + 'awards/' + c.id + '/', scopeUrl: federal + 'idvs/amounts/' + c.id + '/',
    };
  });
  check(ordersSeen === 7 && events === 60 && negatives === 4 && auditOnly === 9993041407, 'coverage');
  // Explicit change gate, including new fields or changes that leave the arithmetic intact.
  check(createHash('sha256').update(JSON.stringify(data)).digest('hex') === edition, 'unreviewed edition');
  return {
    observed, awarded: us.awarded, ceiling, contracts, ordersSeen, events, negatives,
    fr: { ...fr, result, fixed, limit, subcontract },
  };
}

export type Atlas = ReturnType<typeof project>;

export function movementsCsv(atlas: Atlas) {
  const lines = ['observed_date,contract_piid,contract_uei,order_piid,transaction_id,action_date,obligation_delta,currency'];
  for (const c of atlas.contracts) {
    for (const o of c.orders) {
      for (const t of o.actions) {
        const abs = Math.abs(t.delta);
        const amount = (t.delta < 0 ? '-' : '') + Math.floor(abs / 100) + '.' + String(abs % 100).padStart(2, '0');
        lines.push([atlas.observed, c.piid, c.uei, o.piid, t.id, t.date, amount, 'USD'].join(','));
      }
    }
  }
  return lines.join('\r\n') + '\r\n';
}
