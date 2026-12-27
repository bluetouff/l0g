// CRE 2025-274, pp. 3–4 and 7–8. Whole MW, nominal euros, initial tariff only.
export const grid = { initial: 320, requests: 380, capacity: 550, perMW: 92500 } as const;

export function scenario(mw: number) {
  if (!Number.isSafeInteger(mw) || mw < grid.requests || mw > grid.capacity) {
    throw new RangeError('Outside the Plan de Campagne scenario');
  }
  const remaining = grid.capacity - mw;
  return { mw, remaining, euros: remaining * grid.perMW };
}
