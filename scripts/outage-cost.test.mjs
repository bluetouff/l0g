import test from 'node:test';
import assert from 'node:assert/strict';
import { scenarios, estimateOutage, parseInput, printOutage } from '../src/lib/outageCost.mjs';

const run = (k, changes = {}) => estimateOutage(k, { ...scenarios[k], ...changes });

test('one hour in the shop, in cents, including only margin and extra expenses', () => {
  assert.deepEqual(run('shop'), { normal:100000n, kept:40000n, blocked:60000n, recovered:45000n, residual:15000n, lostMargin:9000n, cost:14500n });
  assert.equal(run('shop', { minutes:'30' }).cost, 10000n);
  assert.equal(run('shop', { margin:'0' }).cost, 5500n);
  assert.equal(run('shop', { up:'100' }).cost, 5500n);
  assert.equal(run('shop', { later:'100' }).cost, 5500n);
  assert.equal(run('shop', { later:'0' }).cost, 41500n);
  assert.equal(run('shop', { rate:'0', repair:'0', extra:'0' }).cost, 0n);
});

test('outstanding work and expenditure have different units, with no price on a missed appointment', () => {
  for (const [k, blocked, recovered, cost] of [['clinic',8,6,300], ['bank',1500,1500,860], ['city',36,36,100]]) {
    const r = run(k);
    assert.equal(r.blocked, BigInt(blocked*100));
    assert.equal(r.recovered, BigInt(recovered*100));
    assert.equal(r.residual, BigInt((blocked-recovered)*100));
    assert.equal(r.cost, BigInt(cost*100));
    assert.equal(run(k, { later:'0', up:'0', rate:'999999999.99' }).cost, r.cost);
  }
});

test('French GVA uses all 8760 hours and no restoration or sales markup', () => {
  assert.equal(run('france').normal, 30421232877n);
  assert.equal(run('france').cost, 608424658n);
  assert.equal(run('france', { later:'0' }).cost, 3042123288n);
  assert.equal(run('france', { later:'100' }).cost, 0n);
  assert.equal(run('france', { minutes:'1440', up:'0', later:'0' }).cost, 730109589041n);
  assert.throws(() => run('france', { repair:'0' }), RangeError);
});

test('comma and dot, fractional throughput, independent rounding and upper bounds', () => {
  assert.equal(parseInput('up','3,25'),parseInput('up','3.25'));
  assert.equal(run('city', { minutes:'1', rate:'1' }).normal, 2n);
  assert.equal(run('shop', { up:'0', later:'0', margin:'50', rate:'0,01' }).lostMargin, 1n);
  const max = run('shop',{ up:'0', later:'0', margin:'100', rate:'999999999.99', minutes:'1440', repair:'999999999.99', extra:'999999999.99' });
  assert.equal(max.cost, 26n * 99999999999n);
  assert.match(printOutage(max.cost,'fr'),/999,74/);
  assert.match(printOutage(max.cost,'en'),/999\.74/);
  assert.doesNotMatch(printOutage(250n,'fr',false), /€/);
});

test('reject malformed, missing, oversized or inherited inputs without coercion', () => {
  for (const kind of Object.keys(scenarios)) {
    for (const key of Object.keys(scenarios[kind])) {
      for (const v of ['', ' ', '1 ', '1e2', '+2', '-1', '.1', '1,2.0', '1.000', 'NaN', 'Infinity', '<svg>', '1'.repeat(10000), 1, null, [], {}, undefined]) {
        assert.throws(() => run(kind, { [key]:v }), RangeError);
      }
    }
    assert.throws(() => estimateOutage(kind, Object.create(scenarios[kind])), RangeError);
  }
  for (const v of ['0','1441','1.5']) assert.throws(() => run('shop',{ minutes:v }), RangeError);
  for (const k of ['margin','up','later']) assert.throws(() => run('shop',{ [k]:'100.01' }), RangeError);
  for (const k of ['__proto__','constructor','toString','',null]) assert.throws(() => estimateOutage(k,{}), RangeError);
  assert.throws(() => parseInput('rate','1000000000'), RangeError);
  assert.throws(() => parseInput('unknown','2'), RangeError);
  assert.throws(() => printOutage(-1n,'en'), RangeError);
});
