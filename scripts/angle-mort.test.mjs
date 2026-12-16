import assert from 'node:assert/strict';
import test from 'node:test';
import { carry, credit, gas } from '../src/lib/angle-mort.mjs';

test('ACER Figure 8 uses only the three published levels and one day of demand', () => {
  for (const level of [80, 60]) {
    assert.deepEqual(gas(level, 100), {
      BE: { capacity: 169.66, gap: 69.66 },
      DK: { capacity: 156, gap: 56 },
    });
  }
  assert.deepEqual(gas(30, 100), {
    BE: { capacity: 33.93, gap: -66.07 },
    DK: { capacity: 156, gap: 56 },
  });
  assert.equal(gas(30, 156).DK.gap, 0);
  assert.equal(gas(30, 10).BE.gap, 23.93);
  assert.equal(gas(80, 180).BE.gap, -10.34);
});

test('one-year carry uses USD per yen and changes the equity at risk, not the loan', () => {
  assert.deepEqual(carry(5, 10), {
    repayment: 106.05, profit: -2.05, equity: 10, returnPct: -20.5, breakEvenPct: 3 / 101 * 100,
  });
  assert.equal(carry(0, 1).profit, 3);
  assert.equal(carry(2.9, 10).profit, 0.071);
  assert.equal(carry(3, 10).profit, -0.03);
  assert.equal(carry(-10, 1).repayment, 90.9);
  assert.equal(carry(10, 20).returnPct, -142);
  assert.equal(carry(5, 1).profit, carry(5, 20).profit);
});

test('invoices are issued every 30 days and settle on the due day, including day zero', () => {
  const cash = credit(0, 0);
  assert.equal(cash.billed, 1_000_000);
  assert.equal(cash.received, cash.billed);
  assert.equal(cash.outstanding, 0);
  assert.deepEqual(cash.invoices[0], { issuedAt: 0, dueAt: 0, status: 'paid' });
  assert.deepEqual(cash.invoices[1], { issuedAt: 30, dueAt: 30, status: 'future' });
  const firstPayment = credit(30, 30);
  assert.equal(firstPayment.billed, 2_000_000);
  assert.equal(firstPayment.received, 1_000_000);
  assert.deepEqual(firstPayment.invoices[1], { issuedAt: 30, dueAt: 60, status: 'pending' });
  assert.equal(credit(30, 360).outstanding, 0);
});

test('364 days is a term from each issue date, with only one receipt by day 365', () => {
  const before = credit(364, 363);
  assert.equal(before.billed, 12_000_000);
  assert.equal(before.received, 0);
  assert.equal(before.outstanding, 12_000_000);
  for (const day of [364, 365]) {
    const result = credit(364, day);
    assert.equal(result.received, 1_000_000);
    assert.equal(result.outstanding, 11_000_000);
    assert.equal(result.invoices[0].status, 'paid');
    assert.deepEqual(result.invoices[11], { issuedAt: 330, dueAt: 694, status: 'pending' });
  }
  assert.equal(credit(364, 693).outstanding, 1_000_000);
  const last = credit(364, 694);
  assert.equal(last.outstanding, 0);
  assert.equal(last.received, 12_000_000);
  assert.ok(last.invoices.every(invoice => invoice.status === 'paid'));
});

test('all payment schedules reconcile billed sales, cash and unpaid balances', () => {
  for (const days of [0, 30, 90, 180, 364]) {
    for (let day = 0; day <= 694; day++) {
      const row = credit(days, day);
      assert.equal(row.invoices.length, 12);
      assert.equal(row.billed, Math.min(12, Math.floor(day / 30) + 1) * 1_000_000);
      assert.equal(row.received, Math.max(0, Math.min(12, Math.floor((day - days) / 30) + 1)) * 1_000_000);
      assert.equal(row.outstanding, row.billed - row.received);
    }
  }
});

test('unsupported steps, extrapolation and non-numeric inputs are rejected', () => {
  for (const [model, left, right, invalidLeft, invalidRight] of [
    [gas, 30, 100, [0, 40, 100, '30', '__proto__'], [9, 10.1, 181, '100']],
    [carry, 5, 10, [-10.1, 10.1, 0.01, '5'], [0, 1.5, 21, '10']],
    [credit, 90, 30, [-1, 1, 365, '90'], [-1, 30.5, 695, '30']],
  ]) {
    const invalid = [NaN, Infinity, -Infinity, undefined, null, '', true, false, {}, [], 1n, Symbol()];
    for (const value of [...invalid, ...invalidLeft]) assert.throws(() => model(value, right), RangeError);
    for (const value of [...invalid, ...invalidRight]) assert.throws(() => model(left, value), RangeError);
  }
});
