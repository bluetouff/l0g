import { analysisTools } from './analysis-tools.ts';

export const toolTopics = [
  {
    id: 'markets', fr: 'Marchés & devises', en: 'Markets & currencies', icon: 'chart',
    cover: 'bessent-yen-treasuries-v1',
    ids: ['angle-mort-yen', 'crisis-replay', 'asiadollartriple-article', 'koreafxhedge-article', 'asiausportfolio-article', 'frenchdebtrepo-article'],
  },
  {
    id: 'debt', fr: 'Dette & crédit', en: 'Debt & credit', icon: 'bank',
    cover: 'treasury-seven-year-reopenings-v1',
    ids: ['us-treasury-auctions', 'budget2027-article', 'sovereignrefinancing-article', 'pik-article', 'goldloan-article', 'transitionfirstloss-article', 'softwaredebt-article'],
  },
  {
    id: 'prices', fr: 'Prix & budget', en: 'Prices & budgets', icon: 'bag',
    cover: 'inflation-household-budget-v1',
    ids: ['inflationbasket-article', 'tempobill-article', 'car-depreciation', 'airfare-bots-article', 'pcaiprice-article', 'parcelfee-article'],
  },
  {
    id: 'companies', fr: 'Entreprises & IA', en: 'Companies & AI', icon: 'chip',
    cover: 'asml-installed-base-v1',
    ids: ['stellantiscash-article', 'tokeninference-article', 'gpudebt-article', 'serverusefullife-article', 'oraclecash-article', 'angle-mort-ia', 'learningtime-article', 'returnperiodrisk-article'],
  },
  {
    id: 'energy', fr: 'Eau & énergie', en: 'Water & energy', icon: 'wave',
    cover: 'el-nino-water-dependencies-v1',
    ids: ['angle-mort-gaz', 'reservoir-arbitrator', 'cooling-adaptation-quote', 'adequacy-pump-model', 'thermal-discharge-thresholds', 'wet-megawatt-counter', 'danube-centimetre-value'],
  },
  {
    id: 'commodities', fr: 'Matières premières', en: 'Commodities', icon: 'wheat',
    cover: 'wheat-hormuz-black-sea-v2',
    ids: ['wheatimport-article', 'cocoa-financing', 'europeancornbalance-article', 'aluminium-scrap', 'heliumlogistics-article'],
  },
  {
    id: 'industry', fr: 'Industrie & services', en: 'Industry & services', icon: 'factory',
    cover: 'aircraft-engine-shortage-leasing-v1',
    ids: ['aircraft-engine-lease', 'medicinesupply-article', 'cout-panne', 'asmlproductivity-article'],
  },
  {
    id: 'payments', fr: 'Paiements & fiscalité', en: 'Payments & taxes', icon: 'wallet',
    cover: 'stablecoin-reserve-income-v1',
    ids: ['stablecoinrevenue-article', 'digital-euro-cost', 'cumcumreform-article', 'invoice-platform-cost', 'invoice-data-access', 'invoice-incident-log', 'eudi-request-audit'],
  },
] as const;

export const quickTools = ['car-depreciation', 'cooling-adaptation-quote', 'eudi-request-audit'];
const byId = new Map(analysisTools.map(tool => [tool.id, tool]));

export function toolById(id: string) {
  const tool = byId.get(id);
  if (!tool) throw new Error('Unknown catalogue tool: ' + id);
  return tool;
}

export const coverUrl = (id: string) => '/illustrations/tools/topic-' + id + '.webp';
export const thumbnailUrl = (id: string) => '/illustrations/tools/' + id + '.webp';

export const catalogueTools = toolTopics.flatMap(topic => topic.ids.map(toolById));
