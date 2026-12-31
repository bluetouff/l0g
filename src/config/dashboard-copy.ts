import type { RiskSignalKey } from './risk-signals.ts';
import { dashboards, type Dashboard } from './sidebar.ts';

type CardCopy = Pick<Dashboard, 'cadence'> & Partial<Pick<Dashboard, 'label' | 'stack' | 'sources' | 'l0gEntry'>>;
const englishCards: Record<string, CardCopy> = {
  'us-macro': {
    sources: ['FRED (Federal Reserve Bank of St. Louis)'],
    cadence: 'FRED data on each visit',
  },
  'eu-macro': {
    sources: ['ECB Statistical Data Warehouse', 'Eurostat'],
    cadence: 'Static snapshot, no API key required',
    stack: 'Python · static snapshots',
  },
  'yen-carry': {
    sources: ['CFTC Commitments of Traders', 'ECB', 'FRED'],
    cadence: 'CFTC positions on Wednesdays and Fridays, subject to schedule changes',
    stack: 'Static snapshots · MIT licence',
  },
  energie: {
    label: 'Energy Monitor',
    sources: ['Primary data on oil, gas and electricity'],
    cadence: 'Static snapshot',
    stack: 'Python · hardened build using the standard library',
  },
  'debt-risk-radar': {
    cadence: 'Public APIs and market data on each visit',
  },
  '13flow': {
    l0gEntry: { href: '/en/confluence/', label: 'Compare filings' },
    sources: ['SEC EDGAR (13F-HR and Form 4)', 'OpenFIGI (CUSIP mapping)'],
    cadence: 'Static snapshot. Quarterly 13F filings. Form 4 for insider transactions.',
    stack: 'Python · EDGAR data · static snapshots',
  },
  orbit: {
    sources: ['CoinGecko (prices and market data)', 'FRED (10-year yield and US dollar)'],
    cadence: 'Snapshot refreshed every two minutes',
    stack: 'Python standard library · static snapshots',
  },
};

interface Guide {
  signal?: RiskSignalKey;
  label: [string, string];
  short: [string, string];
  sub: [string, string];
  question: [string, string];
  explain: [string, string];
}
const guides: Record<string, Guide> = {
  'us-macro': {
    signal: 'us',
    label: ['États-Unis', 'United States'],
    short: ['Macro US', 'US macro'],
    sub: ['Emploi, prix et croissance', 'Jobs, prices and growth'],
    question: [
      'Où apparaissent les premières tensions dans l’économie américaine ?',
      'Where are the first signs of strain in the US economy?',
    ],
    explain: [
      'Suivez l’emploi, les prix et les conditions financières pour situer les tensions qui pèsent sur la croissance.',
      'Track jobs, prices and financial conditions to identify where growth is coming under pressure.',
    ],
  },
  'eu-macro': {
    signal: 'eu',
    label: ['Zone euro', 'Euro area'],
    short: ['Zone euro', 'Euro area'],
    sub: ['Crédit et activité en zone euro', 'Euro area credit and activity'],
    question: [
      'Le crédit et l’activité se dégradent-ils dans la zone euro ?',
      'Are credit conditions and activity weakening in the euro area?',
    ],
    explain: [
      'Examinez les indicateurs de la BCE et d’Eurostat pour distinguer les pressions sur les prix et le crédit.',
      'Use ECB and Eurostat releases to distinguish price pressures from tightening credit conditions.',
    ],
  },
  'yen-carry': {
    signal: 'yen',
    label: ['Japon', 'Japan'],
    short: ['Portage en yens', 'Yen carry trade'],
    sub: ['Positions spéculatives sur le yen', 'Speculative positions in the yen'],
    question: [
      'Les positions sur le yen sont-elles vulnérables à un retournement ?',
      'How exposed are yen positions to a sudden reversal?',
    ],
    explain: [
      'Emprunter en yens pour investir dans une devise mieux rémunérée expose à une remontée du yen. Le moniteur permet de suivre le positionnement spéculatif.',
      'Borrowing yen to invest in a higher-yielding currency leaves investors exposed to a stronger yen. Track how speculative positions are evolving.',
    ],
  },
  energie: {
    signal: 'energie',
    label: ['Énergie', 'Energy'],
    short: ['Énergie', 'Energy'],
    sub: ['Pétrole, gaz et électricité', 'Oil, gas and power'],
    question: ['Quels marchés de l’énergie sont sous tension ?', 'Which energy markets are under pressure?'],
    explain: [
      'Retrouvez les signaux du pétrole, du gaz et de l’électricité qui entrent dans la lecture de la tension énergétique.',
      'Review the oil, gas and electricity signals behind the energy market stress reading.',
    ],
  },
  'debt-risk-radar': {
    signal: 'debt',
    label: ['Dette US', 'US debt'],
    short: ['Dette US', 'US debt'],
    sub: ['Dette et conditions de crédit', 'Debt and credit conditions'],
    question: [
      'Où les conditions de financement se durcissent-elles ?',
      'Where are borrowing conditions tightening?',
    ],
    explain: [
      'Examinez les projections budgétaires américaines et les écarts de taux sur les marchés du crédit.',
      'Explore US budget projections alongside spreads in credit markets.',
    ],
  },
  '13flow': {
    label: ['Fonds et initiés', 'Funds & insiders'],
    short: ['13FLOW', '13FLOW'],
    sub: ['Déclarations 13F et Form 4', '13F and Form 4 filings'],
    question: [
      'Quels titres les fonds renforcent-ils pendant que des initiés achètent ?',
      'Which stocks are both funds and insiders buying?',
    ],
    explain: [
      'Croisez les positions trimestrielles déclarées par les fonds et les achats d’initiés. Vérifiez la date de chaque transaction avant d’interpréter un rapprochement.',
      'Match quarterly fund disclosures with insider purchases. Check the transaction dates before drawing conclusions.',
    ],
  },
  orbit: {
    label: ['Crypto', 'Crypto'],
    short: ['Orbit', 'Orbit'],
    sub: ['Carte du marché crypto', 'Crypto market heatmap'],
    question: [
      'Où se concentrent les mouvements inhabituels du marché crypto ?',
      'Where are unusual moves clustering in crypto markets?',
    ],
    explain: [
      'Repérez les hausses et les baisses sur la carte des actifs, puis ouvrez le marché qui vous intéresse.',
      'Locate gains and losses on the market map and explore individual assets.',
    ],
  },
};
export function dashboardCards(english: boolean) {
  const lang = english ? 1 : 0;
  return dashboards.map((source, index) => {
    const guide = guides[source.slug];
    const translation = englishCards[source.slug];
    if (!guide || !translation) throw new Error('Missing dashboard copy for ' + source.slug);
    const card = english ? { ...source, ...translation } : source;
    return {
      ...card,
      index,
      key: guide.signal,
      topic: guide.label[lang],
      short: guide.short[lang],
      sub: guide.sub[lang],
      question: guide.question[lang],
      explain: guide.explain[lang],
    };
  });
}
