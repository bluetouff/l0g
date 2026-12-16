// ACER, Figure 8 (2026-10-19), national maximum withdrawals in GWh/day.
// https://aegis.acer.europa.eu/chest/dataitems/1320/view
export const GAS = Object.freeze({
  BE: Object.freeze({ 80: 169.66, 60: 169.66, 30: 33.93 }),
  DK: Object.freeze({ 80: 156, 60: 156, 30: 156 }),
});

export const CARRY_USD = 100;
export const INVOICE_USD = 1_000_000;
export const CREDIT_TERMS = Object.freeze([0, 30, 90, 180, 364]);

export function gas(level, need) {
  if (![80, 60, 30].includes(level) || !Number.isInteger(need) || need < 10 || need > 180) {
    throw new RangeError('Invalid storage level or withdrawal');
  }
  // One day only. Subtract the requested GWh in hundredths, at source precision.
  const balance = capacity => ({ capacity, gap: (Math.round(capacity * 100) - need * 100) / 100 });
  return { BE: balance(GAS.BE[level]), DK: balance(GAS.DK[level]) };
}

export function carry(move, leverage) {
  if (!Number.isFinite(move) || move < -10 || move > 10 || !Number.isInteger(move * 10)
    || !Number.isInteger(leverage) || leverage < 1 || leverage > 20) {
    throw new RangeError('Invalid yen move or leverage');
  }
  // Hypothetical one-year loan at 1%, investment at 4%. One tenth of a
  // percentage point in the dollar value of the yen is one part per thousand.
  const loan = CARRY_USD * 101 / 100;
  const proceeds = CARRY_USD * 104 / 100;
  const repaymentMills = loan * (1000 + move * 10);
  const profitMills = proceeds * 1000 - repaymentMills;
  return {
    repayment: repaymentMills / 1000,
    profit: profitMills / 1000,
    equity: CARRY_USD / leverage,
    returnPct: profitMills * leverage * 100 / (1000 * CARRY_USD),
    breakEvenPct: (proceeds - loan) / loan * 100,
  };
}

export function credit(days, day) {
  if (!CREDIT_TERMS.includes(days) || !Number.isInteger(day) || day < 0 || day > 694) {
    throw new RangeError('Invalid payment term or observation day');
  }
  // Twelve hypothetical invoices. Each is settled in full on its due date.
  let billed = 0;
  let received = 0;
  const invoices = Array.from({ length: 12 }, (_, index) => {
    const issuedAt = index * 30;
    const dueAt = issuedAt + days;
    const status = day < issuedAt ? 'future' : day < dueAt ? 'pending' : 'paid';
    if (status !== 'future') billed += INVOICE_USD;
    if (status === 'paid') received += INVOICE_USD;
    return { issuedAt, dueAt, status };
  });
  return { billed, received, outstanding: billed - received, invoices };
}
