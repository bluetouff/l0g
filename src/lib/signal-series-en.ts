import { englishDashboard } from './dashboard-en.ts';
import type { SignalSeriesMetadata } from './signal-history.ts';

export const signalNamesEn = {
  us: {
    name: 'l0g US macroeconomic stress index',
    shortName: 'US macro stress',
    description: 'This index tracks stress in the US economy using the score published by US Macro Dashboard. The scale runs from 0 to 100.',
  },
  eu: {
    name: 'l0g euro area macroeconomic stress index',
    shortName: 'Euro area macro stress',
    description: 'This index tracks stress in the euro area economy using the score published by EU Macro Dashboard. The scale runs from 0 to 100.',
  },
  yen: {
    name: 'l0g yen carry trade risk index',
    shortName: 'Yen carry trade',
    description: 'Investors in the yen carry trade borrow yen to buy assets that pay a higher return. Yen Carry Monitor tracks the vulnerability of this trade on a scale of 0 to 100.',
  },
  energie: {
    name: 'l0g energy market stress index',
    shortName: 'Energy markets',
    description: 'This index uses the score published by Energie Monitor to track pressure on energy markets on a scale of 0 to 100.',
  },
  debt: {
    name: 'l0g debt stress index',
    shortName: 'Debt stress',
    description: 'Debt Risk Radar measures stress in public and private debt markets. The index puts that reading on a scale of 0 to 100.',
  },
};

// Localise the presentation while retaining the series ID and methodology version.
export function englishSeries(series: SignalSeriesMetadata) {
  const identity = signalNamesEn[series.key];
  const page = `https://l0g.fr/en/series/${series.slug}/`;
  return {
    ...series,
    ...identity,
    page,
    source: englishDashboard(series.source),
    dashboardLabel: identity.shortName,
    label: identity.shortName,
    downloads: {
      json: `${page}history.json`,
      ndjson: `${page}history.ndjson`,
      csv: `${page}history.csv`,
      svg: `${page}chart.svg`,
    },
    methodology: series.methodology.replace('/methodologie/', '/en/methodology/'),
    methodologyChangelog: 'https://l0g.fr/en/editorial-changelog/',
    citationName: identity.name,
    recommendedCitation: `l0g.fr, “${identity.name}”, ${series.seriesId}, methodology v${series.methodologyVersion}, CC BY 4.0, ${page}`,
  };
}
