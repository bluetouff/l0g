export const locations = ['ozans', 'plan-de-campagne', 'datasud', 'voiture-electrique'] as const;
export type LocationId = typeof locations[number];
export type Edition = 'fr' | 'en';
export function pathFor(language: Edition, site?: LocationId) {
  const base = language === 'fr' ? '/terrain/' : '/en/fieldwork/';
  return site ? base + site + '/' : base;
}
export function languageLinks(site?: LocationId) {
  return ['fr', 'en', 'x-default'].map(hreflang => ({
    hreflang, href: 'https://l0g.fr' + pathFor(hreflang === 'en' ? 'en' : 'fr', site),
  }));
}
export const policy = {
  heat: 'https://polradar.fr/mesures/glucksmann-climat-recuperation-chaleur/',
  queue: 'https://polradar.fr/mesures/agnelli-pr-0b0442/',
  ev: {
    attal: 'https://polradar.fr/mesures/attal-bonus-voiture-electrique-occasion/',
    roussel: 'https://polradar.fr/mesures/roussel-voitures-electriques-abordables/',
  },
  statute: {
    fr: 'https://polradar.com/fr/tracker/federal-permitting-reform/#provision-trail',
    en: 'https://polradar.com/tracker/federal-permitting-reform/#provision-trail',
  },
};
export const articles = {
  ozans: { fr: 'google-ozans-qui-finance-les-infrastructures', en: 'google-ozans-who-pays-for-the-infrastructure' },
  'plan-de-campagne': { fr: 'data-centers-france-prix-place-reseau-electrique', en: 'france-data-centres-grid-capacity-cost' },
};
export function caseForArticle(id: string, language: Edition) {
  if (id === articles.ozans[language]) return pathFor(language, 'ozans');
  if (id === articles['plan-de-campagne'][language]) return pathFor(language, 'plan-de-campagne');
}
export const questions = {
  fr: {
    ozans: 'Qui utilisera la chaleur des serveurs ?',
    'plan-de-campagne': 'Qui paiera les capacités inutilisées ?',
    datasud: 'Qui assure le service au quotidien ?',
    'voiture-electrique': 'À 10 000 €, qui finance la différence ?',
  },
  en: {
    ozans: 'Who will use the waste heat?',
    'plan-de-campagne': 'Who pays for unused grid capacity?',
    datasud: 'Who provides the service day to day?',
    'voiture-electrique': 'A €10,000 car: who pays the difference?',
  },
};
export const names = { ozans: 'Ozans', 'plan-de-campagne': 'Plan de Campagne', datasud: 'DataSud', 'voiture-electrique': 'Auto électrique' };
export function nameFor(language: Edition, site: LocationId) {
  return language === 'en' && site === 'voiture-electrique' ? 'Electric cars' : names[site];
}
