export const TOKEN_BENCHMARK = 'https://github.com/mlcommons/inference_results_v6.1/blob/6623c6c8bac460c46a8768ac261bc0889c9c7f13/summary.csv';

export const TOKEN_PRESETS = Object.freeze({
  h200: Object.freeze({ label: 'H200 · 1 GPU', tps: 7376.6, hardware: 60000, loadKw: 1.25, idleKw: 0.4, fixedHourly: 0.4 }),
  cpu: Object.freeze({ label: 'Intel Xeon · 2 CPU', tps: 1139.51, hardware: 30000, loadKw: 0.9, idleKw: 0.3, fixedHourly: 0.25 }),
  mi355x: Object.freeze({ label: 'AMD MI355X · 8 GPU', tps: 148563, hardware: 380000, loadKw: 11, idleKw: 3.5, fixedHourly: 2 }),
});

export const TOKEN_FIELDS = Object.freeze({
  usage: [0, 100],
  outputPrice: [0, 10000],
  tps: [1, 10000000],
  hardware: [0, 100000000],
  years: [0.1, 15],
  fixedHourly: [0, 10000],
  loadKw: [0, 1000],
  idleKw: [0, 1000],
  pue: [1, 5],
  powerPrice: [0, 10],
  network: [0, 10000],
  inputsPerOutput: [0, 1000],
  inputPrice: [0, 10000],
  cacheShare: [0, 100],
  cachedPrice: [0, 10000],
});

export const TOKEN_DEFAULTS = Object.freeze({
  tps: TOKEN_PRESETS.h200.tps, hardware: TOKEN_PRESETS.h200.hardware,
  loadKw: TOKEN_PRESETS.h200.loadKw, idleKw: TOKEN_PRESETS.h200.idleKw,
  fixedHourly: TOKEN_PRESETS.h200.fixedHourly,
  years: 3, usage: 70, pue: 1.25, powerPrice: 0.1, network: 0.01,
  inputsPerOutput: 2, inputPrice: 0.04, cacheShare: 0, cachedPrice: 0.01, outputPrice: 0.12,
});

export function parseTokenInput(key, raw) {
  if (!Object.hasOwn(TOKEN_FIELDS, key)) return null;
  let value = raw;
  if (typeof raw === 'string') {
    if (raw.length > 16 || !/^\d{1,9}(?:[.,]\d{1,6})?$/u.test(raw.trim())) return null;
    value = Number(raw.trim().replace(',', '.'));
  }
  const [min, max] = TOKEN_FIELDS[key];
  return Number.isFinite(value) && value >= min && value <= max ? value : null;
}

export function calculateTokenCost(input) {
  if (!input || typeof input !== 'object') throw new RangeError('Missing cost inputs');
  const values = Object.fromEntries(Object.keys(TOKEN_FIELDS).map(key => {
    const value = Object.hasOwn(input, key) ? parseTokenInput(key, input[key]) : null;
    if (value === null) throw new RangeError(`Invalid parameter: ${key}`);
    return [key, value];
  }));
  const { tps, hardware, years, usage, fixedHourly, loadKw, idleKw, pue, powerPrice, network,
    inputsPerOutput, inputPrice, cacheShare, cachedPrice, outputPrice } = values;
  if (idleKw > loadKw) throw new RangeError('Idle power exceeds active power');

  const loadShare = usage / 100;
  const cachedShare = cacheShare / 100;
  const amortHourly = hardware / (years * 365 * 24);
  const energyAtIdle = idleKw * pue * powerPrice;
  const extraEnergyAtLoad = (loadKw - idleKw) * pue * powerPrice;
  const capacity = tps * 3600 / 1000000;
  const volume = capacity * loadShare;
  const revenue = outputPrice + inputsPerOutput * ((1 - cachedShare) * inputPrice + cachedShare * cachedPrice);
  const contribution = capacity * (revenue - network) - extraEnergyAtLoad;
  const base = amortHourly + fixedHourly + energyAtIdle;
  const breakEven = contribution > 0 ? 100 * base / contribution : base === 0 && contribution === 0 ? 0 : null;
  const hourly = base + loadShare * extraEnergyAtLoad + volume * network;

  if (volume === 0) {
    return { volume, hourly, revenue, breakEven, cost: null, surplus: null,
      capital: null, infrastructure: null, power: null, network: null };
  }
  const capital = amortHourly / volume;
  const infrastructure = fixedHourly / volume;
  const power = (energyAtIdle + loadShare * extraEnergyAtLoad) / volume;
  const cost = hourly / volume;
  return { volume, hourly, revenue, breakEven, cost, surplus: revenue - cost, capital, infrastructure, power, network };
}

export function formatTokenResult(key, value, lang) {
  const fr = lang === 'fr';
  if (value === null) return key === 'breakEven' ? fr ? 'Hors de portée' : 'Unattainable' : '—';
  if (key === 'breakEven' && value > 100.000000001) return fr ? 'Plus de 100 %' : 'Over 100%';
  const locale = fr ? 'fr-FR' : 'en-US';
  if (key === 'breakEven') return new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 }).format(value / 100);
  if (key === 'volume') return new Intl.NumberFormat(locale, { maximumFractionDigits: 3 }).format(value);
  return new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD', maximumFractionDigits: 4 }).format(value);
}
