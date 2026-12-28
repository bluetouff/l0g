export interface RiskSignalCalculation {
  summary: string;
  sourceCode?: string;
  sourceRevision?: string;
  formula?: string[];
  buckets?: Array<{ key: string; label: string; weight: number }>;
  thresholds?: Array<{ label: string; value: number }>;
  notes?: string[];
}

export const SIGNAL_KEYS = ['us', 'eu', 'yen', 'energie', 'debt'] as const;
export type RiskSignalKey = (typeof SIGNAL_KEYS)[number];

export interface RiskSignalHealth {
  key?: string;
  value?: number | null;
  scale?: number | null;
  fallbackUsed?: boolean;
  sourcePublishedAt?: string | null;
  sourceCheckedAt?: string | null;
  observedAt?: string | null;
  methodologyVersion?: string | null;
  validUntil?: string | null;
  qualityStatus?: string | null;
  sourceStatus?: string | null;
  fallbackLayer?: string | null;
  timelinessStatus?: string | null;
}

export function isRiskSignalExpired(signal: RiskSignalHealth) {
  const requiresDeadline = (signal.key === 'debt' && signal.methodologyVersion === '2.0')
    || (signal.key === 'us' && signal.qualityStatus === 'official-delayed');
  return requiresDeadline && !(Date.parse(signal.validUntil || '') > Date.now());
}

export function isRiskSignalUnavailable(signal?: RiskSignalHealth | null) {
  return Boolean(signal && (
    isRiskSignalExpired(signal)
    || signal.sourceStatus === 'fallback'
    || signal.fallbackLayer === 'aggregator'
    || signal.timelinessStatus === 'stale'
  ));
}

// Display only. A retained reading is still unavailable for comparisons.
// The standalone, CSP-safe risk.js client follows the same contract.
export function retainedYen(signal?: RiskSignalHealth | null) {
  if (!signal || signal.key !== 'yen') return false;
  const checked = Date.parse(signal.sourceCheckedAt || '');
  const published = Date.parse(signal.sourcePublishedAt || '');
  const until = Date.parse(signal.validUntil || '');
  const now = Date.now();
  return signal.sourceStatus === 'fallback' && signal.fallbackLayer === 'aggregator'
    && signal.qualityStatus === 'degraded' && signal.fallbackUsed === true
    && signal.timelinessStatus === 'fresh' && signal.scale === 100
    && typeof signal.value === 'number' && Number.isInteger(signal.value) && signal.value >= 0 && signal.value <= 100
    && Date.parse(signal.observedAt || '') <= published && published <= checked
    && checked <= now && now < until && until <= checked + 12 * 3600_000;
}

export interface RiskSignalIdentity {
  seriesId: string;
  slug: string;
  name: string;
  shortName: string;
  citationName: string;
  description: string;
  identityVersion: string;
  identityEffectiveFrom: string;
  methodologyVersion: string;
  methodologyEffectiveFrom: string;
  methodologyChangelog: string;
}

export interface RiskSignalMeta {
  label: string;
  source: string;
  methodology: string;
  identity: RiskSignalIdentity;
  calculation?: RiskSignalCalculation;
}

const VERSIONED_FROM = '2026-07-17';
const CHANGELOG = 'https://l0g.fr/changelog-editorial/';

export const riskSignalMeta: Record<RiskSignalKey, RiskSignalMeta> & Record<string, RiskSignalMeta> = {
  us: {
    label: 'US Macro Dashboard',
    source: 'https://us.l0g.fr',
    methodology: 'https://l0g.fr/methodologie/us-macro/',
    identity: {
      seriesId: 'l0g.signal.us-macro-stress',
      slug: 'barometre-stress-macro-us',
      name: 'Baromètre de stress macro américain l0g',
      shortName: 'Stress macro US l0g',
      citationName: 'Baromètre de stress macro américain l0g',
      description: 'Stress macroéconomique américain normalisé sur 0-100 à partir du signal publié par US Macro Dashboard.',
      identityVersion: '1.0.0',
      identityEffectiveFrom: VERSIONED_FROM,
      methodologyVersion: '2.0.0',
      methodologyEffectiveFrom: '2026-08-03',
      methodologyChangelog: CHANGELOG,
    },
    calculation: {
      summary:
        'Score composite de 47 séries FRED orientées dans le sens du stress, calculé par le moteur versionné puis agrégé par moyenne pondérée.',
      sourceCode: 'https://github.com/bluetouff/macro_dashboard',
      sourceRevision: '1e5ce9a394a3d8a1df0c34cc9e08070bde2138c0',
      formula: [
        'z = z-score glissant 5 ans du niveau, ou du vrai glissement annuel pour les séries non stationnaires',
        'drift = écart au niveau moyen 2015-2019, lorsque cette comparaison est pertinente',
        'momentum = moyenne de la variation 3 mois annualisée et de la variation 1 an',
        'composante_bornée = clip(composante orientée, -5, +5)',
        'score_série = moyenne pondérée des composantes disponibles : z 50 %, drift 25 %, momentum 25 %',
        'score_global = somme(score_série × poids_empirique) / somme(poids_empirique)',
      ],
      thresholds: [
        { label: 'Vigilance', value: 1.5 },
        { label: 'Critique', value: 2.5 },
      ],
      notes: [
        'Le score natif est un indicateur relatif, pas une probabilité de récession.',
        'La calibration est in-sample sur quatre récessions NBER et pénalise les faux positifs hors récession.',
        'La reconstruction utilise les vintages FRED actuels et ne constitue pas un historique point-in-time ALFRED.',
        'La méthode v2 crée une rupture au 3 août 2026 : le passage normalisé de 41 à 31 ne représente pas une détente macro en une journée.',
        'Les points antérieurs à la v2 restent des preuves legacy, mais ne sont pas comparables directement aux valeurs calculées par la v2.',
      ],
    },
  },
  eu: {
    label: 'EU Macro Dashboard',
    source: 'https://euro.l0g.fr',
    methodology: 'https://l0g.fr/methodologie/euro-macro/',
    identity: {
      seriesId: 'l0g.signal.euro-macro-stress',
      slug: 'barometre-stress-macro-euro',
      name: 'Baromètre de stress macro zone euro l0g',
      shortName: 'Stress macro euro l0g',
      citationName: 'Baromètre de stress macro zone euro l0g',
      description: 'Stress macroéconomique de la zone euro normalisé sur 0-100 à partir du signal publié par EU Macro Dashboard.',
      identityVersion: '1.0.0',
      identityEffectiveFrom: VERSIONED_FROM,
      methodologyVersion: '1.0.0',
      methodologyEffectiveFrom: VERSIONED_FROM,
      methodologyChangelog: CHANGELOG,
    },
  },
  yen: {
    label: 'Yen Carry Monitor',
    source: 'https://yct.l0g.fr',
    methodology: 'https://l0g.fr/methodologie/yen-carry/',
    identity: {
      seriesId: 'l0g.signal.yen-carry-fragility',
      slug: 'thermometre-fragilite-carry-yen',
      name: 'Thermomètre de fragilité du carry yen l0g',
      shortName: 'Fragilité carry yen l0g',
      citationName: 'Thermomètre de fragilité du carry yen l0g',
      description: 'Fragilité du carry trade financé en yen, normalisée sur 0-100 à partir du signal publié par Yen Carry Monitor.',
      identityVersion: '1.0.0',
      identityEffectiveFrom: VERSIONED_FROM,
      methodologyVersion: '1.0.0',
      methodologyEffectiveFrom: VERSIONED_FROM,
      methodologyChangelog: CHANGELOG,
    },
  },
  energie: {
    label: 'Energie Monitor',
    source: 'https://energie.l0g.fr',
    methodology: 'https://l0g.fr/methodologie/energie/',
    identity: {
      seriesId: 'l0g.signal.energy-market-stress',
      slug: 'indice-tension-energie',
      name: 'Indice de tension des marchés de l’énergie l0g',
      shortName: 'Tension énergie l0g',
      citationName: 'Indice de tension des marchés de l’énergie l0g',
      description: 'Tension relative des marchés de l’énergie, normalisée sur 0-100 à partir du signal publié par Energie Monitor.',
      identityVersion: '1.0.0',
      identityEffectiveFrom: VERSIONED_FROM,
      methodologyVersion: '1.0.0',
      methodologyEffectiveFrom: VERSIONED_FROM,
      methodologyChangelog: CHANGELOG,
    },
  },
  debt: {
    label: 'Debt Risk Radar',
    source: 'https://debt.l0g.fr',
    methodology: 'https://l0g.fr/methodologie/debt-risk-radar/',
    identity: {
      seriesId: 'l0g.signal.debt-stress',
      slug: 'thermometre-stress-dette',
      name: 'Thermomètre de stress de la dette l0g',
      shortName: 'Stress de la dette l0g',
      citationName: 'Thermomètre de stress de la dette l0g',
      description: 'Stress courant de la dette publique et privée normalisé sur 0-100 à partir du signal publié par Debt Risk Radar.',
      identityVersion: '1.0.0',
      identityEffectiveFrom: VERSIONED_FROM,
      methodologyVersion: '2.0',
      methodologyEffectiveFrom: '2026-10-08',
      methodologyChangelog: CHANGELOG,
    },
    calculation: {
      summary:
        'Méthode 2.0 us-debt-institutional : 31 signaux US requis dans sept familles institutionnelles. Les quatre projections CBO sont structurelles et séparées. Les neuf signaux ETF sont retirés.',
      sourceCode: 'https://github.com/bluetouff/debt-risk-radar',
      sourceRevision: '605e9e49de6a17b022da57ef48bad466cb08a283',
      formula: [
        'z = (valeur - moyenne_fenetre) / ecart_type_fenetre',
        'signed_z = z si direction=up, -z si direction=down',
        'risk_score = clip(50 + signed_z * 15, 0, 100)',
        'score_famille = moyenne ponderee des risk_score si tous les signaux requis de la famille sont eligibles',
        'score_structurel_cbo = score_famille des projections CBO',
        'score_courant = somme(score_famille * coefficient_famille) / 0.86 si les 31 signaux courants sont eligibles, sinon null',
      ],
      buckets: [
        { key: 'fiscal', label: 'Fiscal solvency', weight: 22 / 86 },
        { key: 'rates_market', label: 'Rates and market stress', weight: 18 / 86 },
        { key: 'private_leverage', label: 'Private leverage', weight: 12 / 86 },
        { key: 'liquidity', label: 'Liquidity plumbing', weight: 10 / 86 },
        { key: 'treasury_daily', label: 'Treasury daily debt', weight: 10 / 86 },
        { key: 'world_bank', label: 'World Bank US', weight: 4 / 86 },
        { key: 'global_credit', label: 'BIS US credit', weight: 10 / 86 },
        { key: 'cbo_projection', label: 'CBO projections (séparées)', weight: 0 },
      ],
      thresholds: [
        { label: 'Elevated', value: 50 },
        { label: 'Watch', value: 65 },
        { label: 'Stress', value: 80 },
      ],
      notes: [
        'La valeur publiee par l0g est importee depuis score.current_stress dans https://debt.l0g.fr/latest.json au moment du build.',
        'Le bucket cbo_projection est conserve dans la provenance, mais il ne contribue pas au score courant affiche.',
        'Une couverture courante incomplète suspend le score. Aucun zéro ou score 50 ne remplace une donnée manquante.',
        'Sources institutionnelles principales : Treasury Fiscal Data, FRED, BIS, CBO, World Bank.',
        'La méthode 2.0 ne collecte plus Massive. Les taux et spreads FRED gardent leurs définitions, sans substitution à des prix ETF.',
        'Le retrait permanent du poids ETF renormalise les coefficients courants sur 0,86. Les valeurs ne sont pas directement comparables avec la méthode précédente.',
        'Les historiques conservent la méthode et la révision originales. L’accès gratuit aux API ne vaut pas autorisation de redistribution des séries tierces.',
      ],
    },
  },
};
