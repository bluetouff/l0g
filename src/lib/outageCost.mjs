// All inputs are decimal strings. The calculation keeps rational hundredths until display.
export const scenarios = {
  shop:   { minutes: '60', rate: '1000', up: '40', later: '75', margin: '60', repair: '40', extra: '15' },
  clinic: { minutes: '60', rate: '20', up: '60', later: '75', repair: '120', extra: '180' },
  bank:   { minutes: '60', rate: '2000', up: '25', later: '100', repair: '300', extra: '560' },
  city:   { minutes: '60', rate: '60', up: '40', later: '100', repair: '10', extra: '90' },
  france: { minutes: '60', up: '90', later: '80' },
};
for (const values of Object.values(scenarios)) Object.freeze(values);
Object.freeze(scenarios);

const whole = 10000n; // 100.00 percent
// INSEE, Valeur ajoutée par branche, 2025 provisional total at current prices (EUR).
const annualValueAdded = 2664900000000n;

export function parseInput(key, raw) {
  if (typeof raw !== 'string' || raw.length > 12) throw new RangeError('Invalid input');
  if (key === 'minutes') {
    if (!/^[0-9]{1,4}$/.test(raw) || BigInt(raw) < 1n || BigInt(raw) > 1440n) throw new RangeError('Invalid duration');
    return BigInt(raw);
  }
  if (!/^[0-9]{1,9}(?:[.,][0-9]{1,2})?$/.test(raw)) throw new RangeError('Invalid decimal');
  const [integer, fraction = ''] = raw.split(/[.,]/);
  const value = BigInt(integer) * 100n + BigInt(fraction.padEnd(2, '0'));
  if (['up', 'later', 'margin'].includes(key)) {
    if (value > whole) throw new RangeError('Invalid percentage');
  } else if (!['rate', 'repair', 'extra'].includes(key)) throw new RangeError('Unknown field');
  return value;
}

export function estimateOutage(kind, values) {
  if (typeof kind !== 'string' || !Object.hasOwn(scenarios, kind) ||
      !values || typeof values !== 'object' || Array.isArray(values)) throw new RangeError('Invalid scenario');
  const fields = Object.keys(scenarios[kind]);
  if (Object.keys(values).length !== fields.length || !fields.every(k => Object.hasOwn(values, k))) {
    throw new RangeError('Unexpected fields');
  }
  const v = Object.fromEntries(fields.map(k => [k, parseInput(k, values[k])]));
  const national = kind === 'france';
  const base = (national ? annualValueAdded * 100n : v.rate) * v.minutes;
  const divisor = (national ? 8760n : 1n) * 60n * whole ** 3n;
  const normal = base * whole ** 3n;
  const blocked = base * (whole - v.up) * whole ** 2n;
  const recovered = base * (whole - v.up) * v.later * whole;
  const residual = blocked - recovered;
  const results = { normal, kept: normal - blocked, blocked, recovered, residual };
  if (national) results.cost = residual;
  else {
    if (kind === 'shop') results.lostMargin = (residual / whole) * v.margin;
    results.cost = (v.repair + v.extra) * divisor + (results.lostMargin ?? 0n);
  }
  return Object.fromEntries(Object.entries(results).map(([k, x]) => [k, (x + divisor / 2n) / divisor]));
}

export function printOutage(value, lang, money = true) {
  // At most one day of French GVA, well within safe integer cents.
  if (typeof value !== 'bigint' || value < 0n || value > BigInt(Number.MAX_SAFE_INTEGER)) throw new RangeError('Invalid result');
  return new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', {
    ...(money ? { style: 'currency', currency: 'EUR' } : {}),
    minimumFractionDigits: 0, maximumFractionDigits: 2,
  }).format(Number(value) / 100);
}
