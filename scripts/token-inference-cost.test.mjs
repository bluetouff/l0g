import test from 'node:test';
import assert from 'node:assert/strict';
import { TOKEN_DEFAULTS, TOKEN_PRESETS, calculateTokenCost, parseTokenInput } from '../src/lib/tokenInferenceCost.mjs';

const close = (actual, expected, tolerance = 1e-10) => assert.ok(Math.abs(actual - expected) < tolerance, `${actual} ≠ ${expected}`);

test('amortises the whole server across calendar hours and charges for idle power', () => {
  const x = calculateTokenCost(TOKEN_DEFAULTS);
  close(x.volume, 18.589032);
  close(x.hourly, 60000 / 26280 + 0.4 + (0.7 * 1.25 + 0.3 * 0.4) * 1.25 * 0.1 + 18.589032 * 0.01);
  close(x.cost, 0.16102884447296933);
  close(x.cost, x.capital + x.infrastructure + x.power + x.network);
  close(x.revenue, 0.20);
  close(x.breakEven, 55.333356038729555);
  close(calculateTokenCost({ ...TOKEN_DEFAULTS, usage: x.breakEven }).surplus, 0);
});

test('same machine, lower load and lower price have different effects', () => {
  const low = calculateTokenCost({ ...TOKEN_DEFAULTS, usage: 20 });
  close(low.cost, 0.5285984175996187);
  const halfRate = calculateTokenCost({ ...TOKEN_DEFAULTS, outputPrice: 0.06, inputPrice: 0.02 });
  assert.ok(halfRate.breakEven > 100);
  close(halfRate.cost, calculateTokenCost(TOKEN_DEFAULTS).cost);
  assert.equal(calculateTokenCost({ ...TOKEN_DEFAULTS, outputPrice: 0, inputPrice: 0 }).breakEven, null);
});

test('cached input affects receipts on the output denominator', () => {
  const x = calculateTokenCost({ ...TOKEN_DEFAULTS, cacheShare: 75 });
  close(x.revenue, 0.12 + 2 * (0.25 * 0.04 + 0.75 * 0.01));
  close(x.cost, calculateTokenCost(TOKEN_DEFAULTS).cost);
});

test('idle-only, inclusive boundaries and presets remain finite', () => {
  const idle = calculateTokenCost({ ...TOKEN_DEFAULTS, usage: 0 });
  assert.equal(idle.cost, null);
  assert.equal(idle.surplus, null);
  close(idle.hourly, 60000 / 26280 + 0.4 + 0.4 * 1.25 * 0.1);
  for (const preset of Object.values(TOKEN_PRESETS)) {
    assert.ok(Number.isFinite(calculateTokenCost({ ...TOKEN_DEFAULTS, ...preset, usage: 100 }).cost));
  }
});

test('rejects invalid numbers, missing inputs, excessive power at idle and oversized strings', () => {
  assert.equal(parseTokenInput('outputPrice', '0,003'), 0.003);
  for (const raw of ['', 'NaN', '1e5', 'Infinity', '-1', '1.0000001', '1 234', '0x10', '✕', '1'.repeat(1000), true, null, {}, undefined]) {
    assert.equal(parseTokenInput('outputPrice', raw), null);
  }
  assert.equal(parseTokenInput('__proto__', 1), null);
  assert.throws(() => calculateTokenCost({ ...TOKEN_DEFAULTS, usage: 101 }), RangeError);
  assert.throws(() => calculateTokenCost({ ...TOKEN_DEFAULTS, idleKw: 2 }), RangeError);
  assert.throws(() => calculateTokenCost({ ...TOKEN_DEFAULTS, tps: 0 }), RangeError);
  assert.throws(() => calculateTokenCost({}), RangeError);
  assert.throws(() => calculateTokenCost(Object.create(TOKEN_DEFAULTS)), RangeError);
});
