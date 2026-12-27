export const maturities = Object.freeze([2, 5, 7, 10, 30]);
export const comparisonWindows = Object.freeze([
  { id: 'five', label: '5 ans', years: 5 },
  { id: 'ten', label: '10 ans', years: 10 },
  { id: 'all', label: 'Tout', years: null },
]);

export function windowStart(latest, earliest, years) {
  if (years === null) return earliest;
  const date = new Date(latest);
  date.setUTCFullYear(date.getUTCFullYear() - years);
  return date.toISOString().slice(0, 10);
}
