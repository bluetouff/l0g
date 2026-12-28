// The data endpoints retain their canonical URLs in both languages.
export function englishDashboard(url: string) {
  if (/^https:\/\/(yct|euro)\.l0g\.fr\/?$/.test(url)) return new URL('/en/', url).href;
  return url.replace(/^https:\/\/(us|energie|debt)\.l0g\.fr\/?$/, 'https://$1.l0g.fr/?lang=en');
}

export const dashboardLevels = new Map([
  ['Très faible', 'Very low'], ['Faible', 'Low'], ['Modéré', 'Moderate'], ['Modérée', 'Moderate'],
  ['Élevé', 'High'], ['Élevée', 'High'], ['Très élevé', 'Very high'], ['Critique', 'Critical'],
  ['Extrême', 'Extreme'], ['Neutre', 'Neutral'], ['Tendu', 'Tight'], ['Vigilance', 'Watch'],
  ['Détendu', 'Calm'], ['Non suivi', 'Untracked'], ['INDISPONIBLE', 'UNAVAILABLE'],
]);

export function englishLevel(value: string | null) {
  return value && (dashboardLevels.get(value) ?? value);
}

export function englishFallback(text: string | null) {
  const delay = /^Actualisation (BCE|CFTC Legacy|CFTC TFF|FRED|YCT) en attente\.$/.exec(text || '');
  if (delay) return `${delay[1] === 'BCE' ? 'ECB' : delay[1]} update pending.`;
  return text === 'Brent et WTI utilisent le spot quotidien EIA officiel différé.'
    ? 'Brent and WTI use the EIA’s official daily spot prices, published with a delay.'
    : text;
}

export function englishWarning(text: string) {
  const translated = englishFallback(text);
  if (translated && translated !== text) return translated;
  if (text === 'Brent/WTI : source EIA quotidienne officielle, publication différée.') {
    return 'The EIA publishes official daily Brent and WTI prices with a delay.';
  }
  const price = /^(brent|wti): source EIA quotidienne officielle différée, dernier point (\d{4}-\d\d-\d\d) \((\d+) j\)\.?$/i.exec(text);
  if (price) {
    return `${price[1].toLowerCase() === 'brent' ? 'Brent' : 'WTI'} · Latest official EIA daily price from ${price[2]} (${price[3]} day${price[3] === '1' ? '' : 's'} ago). Publication is delayed.`;
  }
  // Retain every upstream notice, including new ones with no translation yet.
  return `Source notice · ${text}`;
}

export const calculationsEn: Record<string, { summary: string; formula: string[] }> = {
  us: {
    summary: 'The model aligns 47 FRED series so that higher readings indicate more stress, then combines them using a weighted average.',
    formula: [
      'z = rolling five-year z-score of the level, or of the year-on-year change for non-stationary series',
      'drift = deviation from the 2015–2019 average where that comparison is meaningful',
      'momentum = average of the annualised three-month change and the one-year change',
      'bounded component = clip(direction-adjusted component, -5, +5)',
      'series score = weighted mean of available components (50% z, 25% drift, 25% momentum)',
      'overall score = sum(series score × empirical weight) / sum(empirical weight)',
    ],
  },
  debt: {
    summary: 'Method 2.0 (us-debt-institutional) requires 31 US signals across seven groups. Four CBO projections form a separate structural measure. The model excludes the nine ETF signals.',
    formula: [
      'z = (value - window mean) / window standard deviation',
      'signed_z = z when direction=up and -z when direction=down',
      'risk_score = clip(50 + signed_z × 15, 0, 100)',
      'group score = weighted mean of risk scores if all required signals in the group qualify',
      'structural CBO score = group score for CBO projections',
      'current score = sum(group score × group coefficient) / 0.86 if all 31 current signals qualify, otherwise null',
    ],
  },
};
