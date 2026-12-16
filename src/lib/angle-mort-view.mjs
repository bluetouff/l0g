import { carry, credit, gas, INVOICE_USD } from './angle-mort.mjs';

// The same projection runs at build time and when a reader changes an input.
export function experimentView(kind, lang, first, second) {
  const fr = lang === 'fr';
  const unit = fr ? ' %' : '%';
  const number = (value, min, max = min, signed = false) => new Intl.NumberFormat(fr ? 'fr-FR' : 'en-GB', {
    minimumFractionDigits: min, maximumFractionDigits: max,
    signDisplay: signed ? 'exceptZero' : 'auto',
  }).format(value).replace('-', '−');
  /** @type {Record<string, string>} */
  const text = {};
  /** @type {Record<string, string>} */
  const tone = {};
  /** @type {Record<string, string>} */
  const styles = {};
  const view = { text, tone, styles };
  if (kind === 'gaz') {
    const data = gas(first, second);
    text.first = first + unit;
    text.second = second + ' GWh';
    styles.goal = second / 180 * 100 + '%';
    for (const [iso, { capacity, gap }] of Object.entries(data)) {
      text[iso] = number(capacity, 2);
      const volume = number(Math.abs(gap), 2) + ' GWh';
      text[iso + 'Gap'] = gap === 0 ? (fr ? 'Débit juste suffisant' : 'Exact match')
        : gap < 0 ? (fr ? 'Il manque ' + volume : volume + ' short')
        : (fr ? 'Marge de ' + volume : volume + ' to spare');
      tone[iso] = gap < 0 ? 'loss' : 'gain';
      styles[iso] = capacity / 180 * 100 + '%';
    }
  } else if (kind === 'yen') {
    const data = carry(first, second);
    text.first = number(first, 1, 1, true) + unit;
    text.second = second + '×';
    text.repayment = number(data.repayment, 2, 3) + ' USD';
    text.equity = number(data.equity, 2) + ' USD';
    text.profit = number(data.profit, 2, 3, true) + ' USD';
    text.returnPct = number(data.returnPct, 1, 3, true) + unit;
    text.breakEven = number(data.breakEvenPct, 2, 2, true) + unit;
    tone.position = data.profit < 0 ? 'loss' : 'gain';
    // Fixed scale from −150% to +300% of the capital allocated.
    styles.start = (150 + Math.min(0, data.returnPct)) / 450 * 100 + '%';
    styles.span = Math.abs(data.returnPct) / 450 * 100 + '%';
  } else if (kind === 'ia') {
    const data = credit(first, second);
    text.first = first === 0 ? (fr ? 'Comptant' : 'On delivery') : first + (fr ? ' jours' : ' days');
    text.second = (fr ? 'J' : 'Day ') + second;
    for (const key of ['billed', 'received', 'outstanding']) {
      const amount = data[key] / INVOICE_USD;
      text[key] = fr ? amount + ' M$' : '$' + amount + 'm';
    }
    for (const [i, invoice] of data.invoices.entries()) tone['lot' + i] = invoice.status;
    const next = data.invoices.find(invoice => invoice.status !== 'paid');
    text.next = next ? (fr ? 'Prochain encaissement à J' : 'Next payment on day ') + next.dueAt
      : (fr ? 'Les douze factures sont réglées.' : 'All twelve invoices have been paid.');
  } else {
    throw new RangeError('Unknown experiment');
  }
  return view;
}
