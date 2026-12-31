import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';
import { isRiskSignalUnavailable, retainedYen } from '../src/config/risk-signals.ts';

const code = await readFile(new URL('../src/scripts/risk.js', import.meta.url), 'utf8');

test('Yen: only a bounded, labelled, verified reading survives a delay; no renewed deadline', async (t) => {
  const start = Date.parse('2026-12-28T15:16:56Z');
  let now;
  t.mock.method(Date, 'now', () => now);
  const held = {
    key: 'yen', value: 10, scale: 100, level: 'Faible', tone: 'calm', sourceStatus: 'fallback',
    fallbackUsed: true, fallbackLayer: 'aggregator', qualityStatus: 'degraded', timelinessStatus: 'fresh',
    sourceCheckedAt: '2026-12-28T15:16:56Z', sourcePublishedAt: '2026-12-28T13:15:39Z',
    observedAt: '2026-12-24T00:00:00Z', validUntil: '2026-12-29T03:16:56Z',
  };
  for (const lang of ['fr', 'en']) {
    now = start + 3 * 3600_000;
    const fields = Object.fromEntries(['value', 'level', 'status', 'fill'].map(name => [name, { style: {} }]));
    const tile = { dataset: {}, querySelector: key => fields[key.slice(6, -1)] };
    const document = { readyState: 'complete', documentElement: { lang }, addEventListener() {},
      getElementById: () => null, querySelector: selector => selector.includes('yen') ? tile : null };
    const timers = new Map();
    let response = held;
    vm.runInNewContext(code, { document, Date, fetch: async () => ({ ok: true, json: async () => (
      { indices: [response, { key: 'debt', value: 50 }] }
    ) }), window: { setTimeout: fn => fn(), setInterval: (fn, ms) => timers.set(ms, fn) } });
    const flush = () => new Promise(resolve => setImmediate(resolve));
    await flush();
    assert.equal(retainedYen(held), true);
    assert.equal(isRiskSignalUnavailable(held), true, 'not available for comparison');
    assert.equal(fields.value.textContent, 10);
    assert.equal(fields.level.textContent, lang === 'fr' ? 'En attente' : 'Update pending');
    assert.match(fields.status.textContent, lang === 'fr' ? /Dernier score vérifié/ : /Last verified score/);
    assert.match(fields.status.textContent, /28\/12.*14:15/);
    assert.equal(tile.dataset.degraded, 'true');
    for (const bad of [{ value: null }, { value: 101 }, { value: '10' }, { validUntil: null },
      { sourceCheckedAt: null }, { observedAt: 'bad' }, { fallbackLayer: 'site-build' },
      { timelinessStatus: 'stale' }, { validUntil: '2026-12-29T03:16:57Z' }]) {
      response = { ...held, ...bad };
      timers.get(900_000)();
      await flush();
      assert.equal(retainedYen(response), false);
      assert.equal(fields.value.textContent, '—');
    }
    response = { ...held, value: 0 };
    timers.get(900_000)();
    await flush();
    assert.equal(fields.value.textContent, 0);
    now = Date.parse(held.validUntil);
    timers.get(60_000)();
    assert.equal(fields.value.textContent, '—');
    assert.equal(retainedYen(held), false);
    response = { ...held, value: 12, sourceStatus: 'ok', qualityStatus: 'nominal', fallbackLayer: null,
      validUntil: null, fallbackUsed: false };
    timers.get(900_000)();
    await flush();
    assert.equal(fields.value.textContent, 12);
    assert.equal(tile.dataset.degraded, 'false');
  }
});

test('cached debt remains labelled, expires in an open tab and recovers through static polling', async () => {
  let now = Date.parse('2026-10-10T18:00:00Z');
  const signal = { key: 'debt', value: 54, scale: 100, level: 'Elevated', tone: 'elevated',
    methodologyVersion: '2.0', validUntil: '2026-10-10T18:30:00Z', sourceStatus: 'ok',
    qualityStatus: 'degraded', cacheUsed: true, fallbackUsed: true, fallbackLayer: 'producer',
    sourceUpdatedAt: '2026-10-10T18:00:00Z' };
  const elements = Object.fromEntries(['value', 'level', 'fill', 'status'].map((name) => [name, { style: {}, textContent: '' }]));
  const tile = { dataset: {}, querySelector: (selector) => elements[selector.slice(6, -1)] };
  const timers = new Map();
  const listeners = new Map();
  let requests = 0;
  class Clock extends Date { static now() { return now; } }
  const document = { readyState: 'complete', hidden: false,
    querySelector: () => tile, getElementById: () => null,
    addEventListener: (name, fn) => listeners.set(name, fn) };
  vm.runInNewContext(code, { Date: Clock, document,
    fetch: async (url) => {
      assert.equal(url, '/risk.json');
      requests += 1;
      return { ok: true, json: async () => ({ indices: [{ ...signal }] }) };
    },
    window: { setTimeout: (fn) => fn(), setInterval: (fn, ms) => timers.set(ms, fn) },
  });
  const flush = () => new Promise((resolve) => setImmediate(resolve));
  await flush();
  assert.equal(elements.value.textContent, 54);
  assert.match(elements.status.textContent, /cache source validé/);
  assert.equal(requests, 1);
  now += 30 * 60_000;
  timers.get(60_000)();
  assert.equal(elements.level.textContent, 'INDISPONIBLE');
  assert.match(elements.status.textContent, /publication expirée/);
  assert.equal(requests, 1);
  document.hidden = true;
  timers.get(900_000)();
  assert.equal(requests, 1);
  signal.validUntil = '2026-10-10T19:00:00Z';
  signal.cacheUsed = false;
  signal.fallbackUsed = false;
  signal.fallbackLayer = null;
  signal.qualityStatus = 'nominal';
  document.hidden = false;
  listeners.get('visibilitychange')();
  await flush();
  assert.equal(requests, 2);
  assert.equal(elements.value.textContent, 54);
  assert.doesNotMatch(elements.status.textContent, /cache|expirée/);
});

test('static rendering rejects absent or expired debt deadlines without affecting other instruments', () => {
  const signal = { key: 'debt', methodologyVersion: '2.0', sourceStatus: 'ok' };
  assert.equal(isRiskSignalUnavailable(signal), true);
  assert.equal(isRiskSignalUnavailable({ ...signal, validUntil: '2020-01-01T00:00:00Z' }), true);
  assert.equal(isRiskSignalUnavailable({ ...signal, validUntil: new Date(Date.now() + 60_000).toISOString() }), false);
  assert.equal(isRiskSignalUnavailable({ ...signal, key: 'us' }), false);
  assert.equal(isRiskSignalUnavailable({ key: 'us', qualityStatus: 'official-delayed' }), true);
  assert.equal(isRiskSignalUnavailable({
    key: 'us', qualityStatus: 'official-delayed', validUntil: new Date(Date.now() + 60_000).toISOString(),
  }), false);
});

test('English readings stay localised after refresh and never assign a score to a missing value', async () => {
  const values = {};
  const tiles = {};
  for (const key of ['eu', 'energie']) {
    values[key] = Object.fromEntries(['value', 'level', 'status', 'fill'].map(name => [name, { style: {} }]));
    tiles[key] = { dataset: {}, querySelector: selector => values[key][selector.slice(6, -1)] };
  }
  const time = { dataset: { levels: JSON.stringify([['Neutre', 'Neutral']]) } };
  const document = {
    readyState: 'complete', documentElement: { lang: 'en' }, addEventListener() {},
    getElementById: () => time,
    querySelector: selector => tiles[selector.slice(12, -2)],
  };
  const snapshot = { aggregateGeneratedAt: '2026-10-10T18:00:00Z', indices: [
    { key: 'eu', value: 0, level: 'Neutre' },
    { key: 'energie', value: null, level: 'Neutre', qualityStatus: 'official-delayed' },
    { key: 'debt', value: 50 },
  ] };
  vm.runInNewContext(code, { document, fetch: async () => ({ ok: true, json: async () => snapshot }),
    window: { setTimeout: fn => fn(), setInterval() {} } });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(values.eu.level.textContent, 'Neutral');
  assert.equal(values.eu.value.textContent, 0);
  assert.equal(values.energie.level.textContent, 'UNAVAILABLE');
  assert.equal(values.energie.fill.style.width, '0%');
  assert.match(values.energie.status.textContent, /Delayed EIA/);
  assert.match(time.textContent, /Assembled/);
});

test('energy tile distinguishes a delay, a technical fallback, exclusion and recovery', async () => {
  for (const lang of ['fr', 'en']) {
    const fields = Object.fromEntries(['value', 'level', 'status', 'fill'].map(name => [name, { style: {} }]));
    const tile = { dataset: {}, querySelector: key => fields[key.slice(6, -1)] };
    const document = { readyState: 'complete', documentElement: { lang }, addEventListener() {},
      getElementById: () => null, querySelector: () => tile };
    const energy = { key: 'energie', value: 47, level: 'Normal', qualityStatus: 'official-delayed',
      componentDates: { brent: '2026-12-10', wti: '2026-12-09' } };
    let refresh;
    vm.runInNewContext(code, { document, fetch: async () => ({ ok: true, json: async () => ({ indices: [energy] }) }),
      window: { setTimeout: fn => fn(), setInterval(fn, ms) { if (ms === 900_000) refresh = fn; } } });
    const check = async (label, degraded) => {
      await new Promise(resolve => setImmediate(resolve));
      assert.match(fields.status.textContent, label);
      assert.equal(tile.dataset.degraded, String(degraded));
    };
    await check(/Brent 10\/12 · WTI 09\/12/, false);
    Object.assign(energy, { qualityStatus: 'degraded', fallbackUsed: true });
    refresh();
    await check(lang === 'fr' ? /repli/ : /retained/, true);
    energy.componentSources = { energy: { brent: { status: 'cached-current' }, wti: { status: 'nominal' } } };
    refresh();
    await check(/(?:repli|Fallback) · Brent 10\/12 · WTI 09\/12/, true);
    energy.componentDates.wti = energy.componentDates.brent;
    refresh();
    await check(/(?:repli · Brent et WTI au|Fallback · Brent & WTI) 10\/12/, true);
    energy.componentSources = { energy: { henry_hub: { status: 'stale' } } };
    refresh();
    await check(lang === 'fr' ? /exclue/ : /excluded/, true);
    Object.assign(energy, { qualityStatus: 'nominal', fallbackUsed: false, componentSources: {} });
    refresh();
    await check(/source/i, false);
  }
});

test('public energy health uses calendar days, rejects bad dates and prioritises incidents', async () => {
  const script = await readFile(new URL('../public/status-live.js', import.meta.url), 'utf8');
  class Clock extends Date { static now() { return Date.parse('2026-12-16T23:59:59Z'); } }
  async function tone(day, overrides = {}) {
    let result;
    const element = { classList: { remove() {}, add(value) { result = value; } }, querySelector: () => null };
    const document = { documentElement: { lang: 'fr' }, getElementById: () => ({}),
      querySelector: key => key.includes('"energy"') ? element : null };
    const row = { key: 'energie', value: 47, qualityStatus: 'nominal',
      componentDates: { brent: day, wti: '2026-12-15' }, ...overrides };
    vm.runInNewContext(script, { Date: Clock, document,
      fetch: async () => ({ ok: true, json: async () => ({ indices: [row] }) }) });
    await new Promise(resolve => setImmediate(resolve));
    return result;
  }
  assert.equal(await tone('2026-12-11'), 'ok');
  assert.equal(await tone('2026-12-06', { qualityStatus: 'official-delayed' }), 'warn');
  for (const day of ['2026-12-05', '2026-12-17', '2026-02-31', 'unknown', null]) {
    assert.equal(await tone(day), 'fail');
  }
  assert.equal(await tone('2026-12-15', { fallbackUsed: true }), 'fail');
  assert.equal(await tone('2026-12-15', { componentSources: { energy: { henry_hub: { status: 'stale' } } } }), 'fail');
});

test('dashboards keep a single card for each reading and a local drawing for each instrument in both languages', async () => {
  const { dashboardCards } = await import('../src/config/dashboard-copy.ts');
  const { dashboardSprite } = await import('../src/lib/dashboard-art.ts');
  const { riskReadings } = await import('../src/lib/risk-readings.ts');
  const { SIGNAL_KEYS } = await import('../src/config/risk-signals.ts');
  const svg = dashboardSprite();
  const ids = [...svg.matchAll(/<g id="([^"]+)"/g)].map(([, id]) => id).filter(id => id !== 'circuit');
  assert.doesNotMatch(svg, /<script|<foreignObject|\son\w+=|href="(?!#circuit")|\b(?:NaN|Infinity|undefined)\b/i);
  assert.equal(new Set(ids).size, 7);
  for (const english of [false, true]) {
    const cards = dashboardCards(english);
    assert.deepEqual(cards.map(card => card.slug), ids);
    assert.deepEqual(cards.filter(card => card.key).map(card => card.key), [...SIGNAL_KEYS]);
    assert.deepEqual(cards.filter(card => !card.key).map(card => card.slug), ['13flow', 'orbit']);
    assert.equal(cards.find(card => card.slug === '13flow').l0gEntry.href, english ? '/en/confluence/' : '/confluence/');
    const { items, statusText, isDegraded } = riskReadings(english);
    assert.deepEqual(items.map(item => item.key), [...SIGNAL_KEYS]);
    const expired = { key: 'debt', methodologyVersion: '2.0', validUntil: '2020-01-01T00:00:00Z' };
    assert.match(statusText(expired), english ? /Expired/ : /expirée/);
    const stale = { key: 'eu', timelinessStatus: 'stale' };
    assert.ok(isDegraded(stale));
    assert.match(statusText(stale), english ? /Stale data/ : /source ancienne/);
  }
});
