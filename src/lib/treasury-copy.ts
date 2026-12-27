export type TreasuryLanguage = 'fr' | 'en';

export const treasuryRoutes = {
  fr: '/outils/adjudications-tresor-us/',
  en: '/en/tools/us-treasury-auctions/',
};

const fr = {
  locale: 'fr-FR', dataHref: '/donnees/', data: 'Données', topic: 'Dette américaine',
  title: 'Adjudications du Trésor américain', tenors: 'de 2 à 30 ans',
  description: 'Comparez le rendement adjugé et la demande sur les titres nominaux du Trésor américain à 2, 5, 7, 10 et 30 ans.',
  lastSeven: 'Dernière adjudication à 7 ans', yield: 'Rendement', awarded: 'Rendement adjugé',
  cover: 'Bid-to-cover', offer: 'Offre', official: 'Résultat officiel',
  chart: 'Rendement et demande', chartPeriod: 'Période des graphiques', chartTenors: 'Maturités affichées',
  periods: { five: '5 ans', ten: '10 ans', all: 'Tout l’historique' },
  numberOfAuctions: 'adjudications', yearUnit: 'ans', rangeSeparator: ' au ', perMaturity: 'par maturité',
  percent: 'pourcentage', multiple: 'multiple', unavailable: 'Indisponible', noData: 'Données indisponibles pour cette période.',
  compare: 'Comparer les maturités', compareHelp: 'Les moyennes donnent le même poids à chaque adjudication renseignée. Les années et décennies peuvent être partielles.',
  compareOptions: 'Options du tableau croisé', period: 'Période', groupBy: 'Regrouper par', type: 'Type', measure: 'Mesure',
  axes: { year: 'Année', decade: 'Décennie' },
  types: { all: 'Tous les types', new: 'Nouvelles émissions', reopening: 'Réouvertures' },
  measures: { yield: 'Rendement moyen', cover: 'Bid-to-cover moyen', count: 'Nombre d’adjudications', offer: 'Montant annoncé cumulé' },
  entirePeriod: 'Période entière', pivotSource: 'Agrégats calculés avec Perspective à partir des résultats de TreasuryDirect. n.d. signifie indisponible.',
  history: 'Historique des adjudications', filter: 'Filtrer les adjudications', from: 'À partir du', to: 'Jusqu’au',
  originalTenor: 'Maturité d’origine', allTenors: 'Toutes', newIssue: 'Nouvelle émission', reopening: 'Réouverture',
  reset: 'Réinitialiser', exportSelection: 'Exporter la sélection', fullCsv: 'Télécharger le CSV complet',
  archiveCsv: 'Télécharger le CSV de l’archive', pages: 'Pages des adjudications', previous: 'Précédent', next: 'Suivant',
  caption: 'Résultats officiels, du plus récent au plus ancien', auction: 'Adjudication', tenor: 'Maturité',
  offeringUsd: 'Offre (USD)', source: 'Source', archive: 'Archive', officialPdf: 'Résultat officiel du',
  about: 'Périmètre et lecture',
  scope: 'La durée est celle du titre d’origine. Les maturités de 2 à 10 ans correspondent à des notes nominales, et le 30 ans à des obligations nominales. À la réouverture d’un titre, sa durée résiduelle peut être plus courte.',
  fields: 'Le rendement adjugé est celui de la dernière offre compétitive acceptée. Le bid-to-cover est le ratio publié par le Trésor entre les offres reçues et les offres acceptées. L’offre correspond au montant annoncé, en dollars américains.',
  gaps: 'Les courbes s’interrompent lorsque des données manquent ou que deux observations sont séparées de plus d’un an. Le CSV laisse les ratios indisponibles vides.',
  archives: 'Archives TreasuryDirect', notes: 'Notes (JSON)', bonds: 'Obligations (JSON)', retrieved: 'consultées le',
  invalid: 'Sélection invalide.', invalidDate: 'Choisis des dates valides, de la plus ancienne à la plus récente.',
  invalidCusip: 'Sélection invalide. Saisis un CUSIP avec des lettres ou des chiffres.',
  loading: 'Chargement des adjudications…', empty: 'Aucune adjudication pour ces filtres.',
  tableUnavailable: 'Le tableau est indisponible. Le lien du CSV reste accessible.',
  exportUnavailable: 'L’export de la sélection est indisponible.', showing: 'affichées',
  bundled: 'Archive intégrée', live: 'Dernier contrôle réussi', liveUnavailable: 'Actualisation indisponible · archive vérifiée',
  stale: 'Contrôle à renouveler · archive vérifiée',
};

const en: typeof fr = {
  locale: 'en-US', dataHref: '/en/data/', data: 'Data', topic: 'U.S. government debt',
  title: 'U.S. Treasury auctions', tenors: 'from 2 to 30 years',
  description: 'Compare auction yields and demand for 2-, 5-, 7-, 10- and 30-year nominal U.S. Treasury securities.',
  lastSeven: 'Latest 7-year auction', yield: 'Yield', awarded: 'High yield', cover: 'Bid-to-cover', offer: 'Offering',
  official: 'Official results', chart: 'Yield and demand', chartPeriod: 'Chart period', chartTenors: 'Maturities shown',
  periods: { five: '5 years', ten: '10 years', all: 'All history' },
  numberOfAuctions: 'auctions', yearUnit: 'years', rangeSeparator: ' to ', perMaturity: 'by maturity',
  percent: 'percent', multiple: 'multiple', unavailable: 'Unavailable', noData: 'Data unavailable for this period.',
  compare: 'Compare maturities', compareHelp: 'Each auction with a reported value carries equal weight in the averages. Years and decades may be partial.',
  compareOptions: 'Pivot table options', period: 'Period', groupBy: 'Group by', type: 'Type', measure: 'Measure',
  axes: { year: 'Year', decade: 'Decade' },
  types: { all: 'All types', new: 'New issues', reopening: 'Reopenings' },
  measures: { yield: 'Average yield', cover: 'Average bid-to-cover', count: 'Number of auctions', offer: 'Total offering amount' },
  entirePeriod: 'Entire period', pivotSource: 'Perspective calculates these aggregates from TreasuryDirect results. N/A indicates an unavailable value.',
  history: 'Auction history', filter: 'Filter auctions', from: 'From', to: 'To',
  originalTenor: 'Original maturity', allTenors: 'All maturities', newIssue: 'New issue', reopening: 'Reopening',
  reset: 'Reset', exportSelection: 'Export selection', fullCsv: 'Download full CSV',
  archiveCsv: 'Download archive CSV', pages: 'Auction pages', previous: 'Previous', next: 'Next',
  caption: 'Official results, newest first', auction: 'Auction', tenor: 'Maturity', offeringUsd: 'Offering (USD)',
  source: 'Source', archive: 'Archive', officialPdf: 'Official auction results for',
  about: 'Scope and definitions',
  scope: 'Maturities refer to the original security. The 2- through 10-year series cover nominal notes, and the 30-year series covers nominal bonds. A reopening can offer the same security with less time to maturity.',
  fields: 'The high yield is the yield of the last competitive bid accepted. Bid-to-cover is Treasury’s published ratio of bids received to bids accepted. The offering amount is the announced amount in U.S. dollars.',
  gaps: 'Lines break where observations are missing or more than a year apart. Unavailable ratios are blank in the CSV.',
  archives: 'TreasuryDirect archive', notes: 'Notes (JSON)', bonds: 'Bonds (JSON)', retrieved: 'retrieved',
  invalid: 'Invalid selection.', invalidDate: 'Choose valid dates in chronological order.',
  invalidCusip: 'Invalid selection. A CUSIP query can contain letters and numbers.',
  loading: 'Loading auctions…', empty: 'No auctions match these filters.',
  tableUnavailable: 'The table is temporarily unavailable. The CSV link is available.',
  exportUnavailable: 'The selected rows could not be exported.', showing: 'shown',
  bundled: 'Built-in archive', live: 'Last successful check', liveUnavailable: 'Update unavailable · verified archive',
  stale: 'Check overdue · verified archive',
};

export const treasuryCopy = { fr, en };

export function treasuryLanguage(value?: string): TreasuryLanguage {
  return value === 'en' ? 'en' : 'fr';
}

export function treasuryFormat(language: TreasuryLanguage) {
  const { locale, unavailable } = treasuryCopy[language];
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' });
  const integer = new Intl.NumberFormat(locale);
  const decimal = (value: string | null) => value === null ? unavailable : language === 'fr' ? value.replace('.', ',') : value;
  return {
    date: (value: string) => date.format(new Date(value)),
    integer: (value: string | number) => integer.format(typeof value === 'string' ? BigInt(value) : value),
    decimal,
    yield: (value: string | null) => value === null ? unavailable : language === 'fr' ? `${decimal(value)} %` : `${value}%`,
    term: (value: string) => {
      const [years, months] = value.match(/\d+/g) ?? [];
      return language === 'fr' ? `${years} ans${months ? ` ${months} mois` : ''}`
        : `${years} years${months ? ` ${months} months` : ''}`;
    },
  };
}
