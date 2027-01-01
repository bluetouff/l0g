// Display copy only. Tool links, parameters and totals come from the shared catalogue.
import { toolTopics } from './tool-topics.ts';

export const gallery = {
  markets: {
    cover: 'angle-mort-yen',
    shortcuts: [
      {
        id: 'crisis-replay',
        icon: 'time',
      },
      {
        id: 'angle-mort-yen',
        icon: 'rates',
      },
    ],
  },
  debt: {
    cover: 'us-treasury-auctions',
    shortcuts: [
      {
        id: 'us-treasury-auctions',
        icon: 'policy',
      },
      {
        id: 'sovereignrefinancing-article',
        icon: 'time',
      },
    ],
  },
  prices: {
    cover: 'inflationbasket-article',
    shortcuts: [
      {
        id: 'inflationbasket-article',
        icon: 'inflation',
      },
      {
        id: 'tempobill-article',
        icon: 'power',
      },
    ],
  },
  companies: {
    cover: 'gpudebt-article',
    shortcuts: [
      {
        id: 'gpudebt-article',
        icon: 'chip',
      },
      {
        id: 'serverusefullife-article',
        icon: 'server',
      },
    ],
  },
  energy: {
    cover: 'reservoir-arbitrator',
    shortcuts: [
      {
        id: 'angle-mort-gaz',
        icon: 'commodities',
      },
      {
        id: 'reservoir-arbitrator',
        icon: 'water',
      },
    ],
  },
  commodities: {
    cover: 'wheatimport-article',
    shortcuts: [
      {
        id: 'wheatimport-article',
        icon: 'wheat',
      },
      {
        id: 'cocoa-financing',
        icon: 'money',
      },
    ],
  },
  industry: {
    cover: 'aircraft-engine-lease',
    shortcuts: [
      {
        id: 'aircraft-engine-lease',
        icon: 'fan',
      },
      {
        id: 'cout-panne',
        icon: 'volatility',
      },
    ],
  },
  payments: {
    cover: 'digital-euro-cost',
    shortcuts: [
      {
        id: 'digital-euro-cost',
        icon: 'coin',
      },
      {
        id: 'invoice-data-access',
        icon: 'accounts',
      },
    ],
  },
} as const;

export const toolQuestions = [
  {
    topic: 'prices',
    tool: 'inflationbasket-article',
    fr: {
      label: 'Budget',
      title: 'Quel est mon taux d’inflation ?',
      summary:
        'Adaptez le poids du logement, des transports ou de l’alimentation à vos dépenses pour comparer votre panier à celui de référence.',
      action: 'Tester mon panier',
    },
    en: {
      label: 'Budget',
      title: 'What’s my personal inflation rate?',
      summary:
        'Adjust the weights of housing, transport and food to see how your own basket compares with the reference basket.',
      action: 'Try my basket',
    },
    related: ['tempobill-article', 'car-depreciation', 'parcelfee-article'],
  },
  {
    topic: 'markets',
    tool: 'angle-mort-yen',
    fr: {
      label: 'Marchés',
      title: 'Quelle hausse du yen efface un an de portage ?',
      summary: 'Faites varier le change et le levier pour tester un placement financé en yens.',
      action: 'Tester le portage',
    },
    en: {
      label: 'Markets',
      title: 'How far can the yen rise before a year of carry is gone?',
      summary: 'Change the exchange rate and leverage to test a yen-funded investment.',
      action: 'Test the carry trade',
    },
    related: ['crisis-replay', 'asiadollartriple-article', 'koreafxhedge-article'],
  },
  {
    topic: 'debt',
    tool: 'us-treasury-auctions',
    fr: {
      label: 'Dette',
      title: 'Quelle demande pour la dette américaine ?',
      summary:
        'Comparez la demande et les rendements adjugés à 2, 5, 7, 10 et 30 ans dans les résultats du Trésor américain.',
      action: 'Comparer les maturités',
    },
    en: {
      label: 'Debt',
      title: 'How strong is demand for US debt?',
      summary: 'Compare bids and yields across 2-, 5-, 7-, 10- and 30-year US Treasury auctions.',
      action: 'Compare maturities',
    },
    related: ['sovereignrefinancing-article', 'budget2027-article', 'goldloan-article'],
  },
  {
    topic: 'companies',
    tool: 'gpudebt-article',
    fr: {
      label: 'IA',
      title: 'Combien doit rapporter un GPU pour couvrir sa dette ?',
      summary: 'Faites varier le prix de l’heure de calcul et le taux d’utilisation du parc.',
      action: 'Tester la couverture',
    },
    en: {
      label: 'AI',
      title: 'Can a GPU earn enough to service its debt?',
      summary: 'Change the hourly rate and fleet utilisation to test debt coverage.',
      action: 'Test debt coverage',
    },
    related: ['serverusefullife-article', 'oraclecash-article', 'angle-mort-ia'],
  },
  {
    topic: 'energy',
    tool: 'reservoir-arbitrator',
    fr: {
      label: 'Énergie',
      title: 'Faut-il turbiner l’eau ou la garder en réserve ?',
      summary: 'Comparez la valeur de l’eau stockée à celle de la production immédiate.',
      action: 'Tester l’arbitrage',
    },
    en: {
      label: 'Energy',
      title: 'Is it better to generate power now or save water?',
      summary: 'Compare the value of water in storage with the power it can produce today.',
      action: 'Compare options',
    },
    related: ['angle-mort-gaz', 'cooling-adaptation-quote', 'danube-centimetre-value'],
  },
  {
    topic: 'commodities',
    tool: 'wheatimport-article',
    fr: {
      label: 'Matières premières',
      title: 'Combien coûte une tonne de blé importée ?',
      summary: 'Mesurez l’effet du prix du blé, du fret et du change sur la facture.',
      action: 'Estimer le coût',
    },
    en: {
      label: 'Commodities',
      title: 'How much does a tonne of imported wheat cost?',
      summary: 'Explore how the price of wheat, shipping and exchange rates affect the bill.',
      action: 'Estimate the cost',
    },
    related: ['cocoa-financing', 'europeancornbalance-article', 'heliumlogistics-article'],
  },
  {
    topic: 'industry',
    tool: 'aircraft-engine-lease',
    fr: {
      label: 'Industrie',
      title: 'Faut-il louer un moteur ou laisser l’avion au sol ?',
      summary: 'Comparez le coût de l’immobilisation au loyer et aux frais de remise en service.',
      action: 'Comparer les coûts',
    },
    en: {
      label: 'Industry',
      title: 'Should you lease an engine or ground the aircraft?',
      summary: 'Weigh the cost of grounding against lease and installation charges.',
      action: 'Compare costs',
    },
    related: ['medicinesupply-article', 'cout-panne', 'asmlproductivity-article'],
  },
  {
    topic: 'payments',
    tool: 'digital-euro-cost',
    fr: {
      label: 'Paiements',
      title: 'Qui paie pour l’euro numérique ?',
      summary:
        'Faites varier la part des paiements en euros numériques et les frais facturés pour estimer leur coût.',
      action: 'Tester la commission',
    },
    en: {
      label: 'Payments',
      title: 'Who pays for the digital euro?',
      summary: 'Vary adoption and payment fees to estimate the cost of the digital euro.',
      action: 'Test a fee',
    },
    related: ['stablecoinrevenue-article', 'invoice-platform-cost', 'invoice-data-access'],
  },
] as const;

export const toolLabels: Record<string, { fr: string; en: string }> = {
  'angle-mort-yen': {
    fr: 'Yen et portage',
    en: 'Yen carry trade',
  },
  'crisis-replay': {
    fr: 'Replay des crises',
    en: 'Crisis replay',
  },
  'asiadollartriple-article': {
    fr: 'Appels de marge',
    en: 'Margin calls',
  },
  'koreafxhedge-article': {
    fr: 'Couverture de change',
    en: 'Currency hedging',
  },
  'us-treasury-auctions': {
    fr: 'Adjudications US',
    en: 'Treasury auctions',
  },
  'budget2027-article': {
    fr: 'Coût de la dette',
    en: 'Cost of public debt',
  },
  'sovereignrefinancing-article': {
    fr: 'Refinancement',
    en: 'Refinancing',
  },
  'goldloan-article': {
    fr: 'Prêt sur or',
    en: 'Gold-backed loans',
  },
  'inflationbasket-article': {
    fr: 'Panier d’inflation',
    en: 'Personal inflation',
  },
  'tempobill-article': {
    fr: 'Électricité Tempo',
    en: 'Tempo electricity bill',
  },
  'car-depreciation': {
    fr: 'Décote en leasing',
    en: 'Car depreciation',
  },
  'parcelfee-article': {
    fr: 'Frais sur les colis',
    en: 'Small parcel fees',
  },
  'tokeninference-article': {
    fr: 'Coût des tokens',
    en: 'Token costs',
  },
  'gpudebt-article': {
    fr: 'Dette des GPU',
    en: 'GPU debt',
  },
  'serverusefullife-article': {
    fr: 'Amortissement serveur',
    en: 'Server depreciation',
  },
  'oraclecash-article': {
    fr: 'Avances chez Oracle',
    en: 'Oracle prepayments',
  },
  'angle-mort-ia': {
    fr: 'Puces vendues à crédit',
    en: 'Chips sold on credit',
  },
  'angle-mort-gaz': {
    fr: 'Gaz en stock',
    en: 'Gas storage',
  },
  'reservoir-arbitrator': {
    fr: 'Arbitrage du réservoir',
    en: 'Reservoir management',
  },
  'cooling-adaptation-quote': {
    fr: 'Coût du refroidissement',
    en: 'Cooling costs',
  },
  'danube-centimetre-value': {
    fr: 'Niveau du Danube',
    en: 'Danube water levels',
  },
  'wheatimport-article': {
    fr: 'Importation de blé',
    en: 'Wheat imports',
  },
  'cocoa-financing': {
    fr: 'Financement du cacao',
    en: 'Cocoa financing',
  },
  'europeancornbalance-article': {
    fr: 'Bilan du maïs',
    en: 'Corn balance',
  },
  'heliumlogistics-article': {
    fr: 'Transport de l’hélium',
    en: 'Helium logistics',
  },
  'aircraft-engine-lease': {
    fr: 'Location d’un réacteur',
    en: 'Engine leasing',
  },
  'medicinesupply-article': {
    fr: 'Stock de médicaments',
    en: 'Medicine stocks',
  },
  'cout-panne': {
    fr: 'Coût d’une panne Internet',
    en: 'Internet outage cost',
  },
  'asmlproductivity-article': {
    fr: 'Arrêt d’une machine',
    en: 'Machine downtime',
  },
  'stablecoinrevenue-article': {
    fr: 'Revenu des stablecoins',
    en: 'Stablecoin income',
  },
  'digital-euro-cost': {
    fr: 'Euro numérique',
    en: 'Digital euro',
  },
  'invoice-platform-cost': {
    fr: 'Plateformes de facturation',
    en: 'Invoicing platforms',
  },
  'invoice-data-access': {
    fr: 'Accès aux factures',
    en: 'Invoice access',
  },
  'eudi-request-audit': {
    fr: 'Identité numérique',
    en: 'Digital identity',
  },
};

export function topicForTool(id: string) {
  const topic = toolTopics.find((t) => t.ids.some((key) => key === id));
  if (!topic) throw new Error('Tool missing from topics: ' + id);
  return topic;
}
