// The French source ID also identifies a guide in the English collection.
export type Edition = 'fr' | 'en';
type Label = Record<Edition, string>;

export const guideCategories = [
  { id: 'macro', fr: 'Macroéconomie', en: 'Macroeconomics', cover: 'fed-taux-longs-v1' },
  { id: 'fed', fr: 'Banques & liquidité', en: 'Banks & liquidity', cover: 'treasury-seven-year-reopenings-v1' },
  { id: 'marches', fr: 'Marchés & entreprises', en: 'Markets & companies', cover: 'sec-cat-wall-street-2026-11-23' },
  { id: 'crypto', fr: 'Crypto & régulation', en: 'Crypto & regulation', cover: 'crypto-banques-occ-2026-v1' },
  { id: 'other', fr: 'Autres guides', en: 'Other guides', cover: '' },
];

export const guideSubjects = [
  {
    id: 'inflation', category: 'macro', fr: 'Inflation & croissance', en: 'Inflation & growth',
    guides: [
      'lire-le-cpi-inflation-us',
      'lire-le-pce-inflation-fed',
      'lire-le-pib-croissance-contributions-revisions',
      'lire-la-productivite-et-les-couts-salariaux',
    ],
  },
  {
    id: 'jobs', category: 'macro', fr: 'Emploi & ménages', en: 'Jobs & households',
    guides: [
      'lire-le-rapport-emploi-nfp',
      'lire-le-rapport-jolts',
      'lire-le-rapport-dette-et-credit-des-menages',
    ],
  },
  {
    id: 'money', category: 'macro', fr: 'Monnaie & comptes publics', en: 'Money & public finances',
    guides: [
      'm2-masse-monetaire-risk-on',
      'lire-les-previsions-du-cbo',
      'lire-la-balance-des-paiements',
      'lire-les-reserves-de-change-cofer',
      'lire-un-programme-du-fmi',
    ],
  },
  {
    id: 'lending', category: 'fed', fr: 'Banques & crédit', en: 'Banks & lending',
    guides: [
      'lire-credit-bancaire-americain-h8-sloos',
      'calculer-beta-depots-banque',
      'lire-la-solidite-d-une-banque',
      'lire-un-stress-test-bancaire',
    ],
  },
  {
    id: 'policy', category: 'fed', fr: 'Politiques monétaires', en: 'Monetary policy',
    guides: [
      'lire-h41-bilan-fed',
      'lire-le-bilan-bce-target2',
      'lire-le-dot-plot-sep',
      'lire-les-tips-et-les-points-morts-inflation',
    ],
  },
  {
    id: 'liquidity', category: 'fed', fr: 'Liquidité & repo', en: 'Liquidity & repo',
    guides: [
      'liquidite-tresor-dts-tga-rrp',
      'lire-le-marche-du-repo-sofr',
      'lire-les-fonds-monetaires',
      'lire-les-donnees-tic',
    ],
  },
  {
    id: 'mergers', category: 'marches', fr: 'Fusions & acquisitions', en: 'Mergers & acquisitions',
    guides: [
      'calculer-valeur-offre-rachat-payee-en-actions',
      'calculer-rendement-arbitrage-fusion',
      'couvrir-arbitrage-fusion-paye-en-actions',
      'calculer-rendement-net-arbitrage-fusion',
      'calculer-effet-report-fusion-rendement-annualise',
    ],
  },
  {
    id: 'etf', category: 'marches', fr: 'ETF & produits structurés', en: 'ETFs & structured products',
    guides: [
      'calculer-rendement-etf-levier-x2',
      'lire-les-etf-creation-rachat-arbitrage',
      'calculer-remboursement-autocall-barriere-protection',
    ],
  },
  {
    id: 'accounts', category: 'marches', fr: 'Comptes & SEC', en: 'Accounts & SEC filings',
    guides: [
      'lire-le-10-k-sec',
      'du-benefice-au-cash-bfr-investissements',
      'lire-la-dette-d-une-entreprise',
      'analyser-13f-sec',
      '13d-vs-13g-sec',
      'analyser-form-4-sec',
    ],
  },
  {
    id: 'debt', category: 'marches', fr: 'Dette & crédit', en: 'Debt & credit',
    guides: [
      'lire-une-notation-de-credit',
      'lire-les-spreads-de-credit',
      'analyser-credit-prive',
      'lire-les-clo-et-prets-a-effet-de-levier',
      'lire-les-mbs-remboursement-anticipe-convexite',
      'lire-une-titrisation-de-credit-a-la-consommation',
      'lire-la-solidite-d-un-assureur-vie',
    ],
  },
  {
    id: 'rates', category: 'marches', fr: 'Taux & devises', en: 'Rates & currencies',
    guides: [
      'lire-le-marche-des-treasuries',
      'lire-la-dette-souveraine-europeenne',
      'lire-les-cds-souverains',
      'lire-les-swaps-de-taux',
      'lire-le-dollar-dxy-cross-currency-basis',
      'lire-le-carry-trade',
    ],
  },
  {
    id: 'volatility', category: 'marches', fr: 'Volatilité & positions', en: 'Volatility & positioning',
    guides: [
      'lire-la-volatilite-vix-move',
      'lire-le-gamma-des-dealers',
      'lire-cot-cftc',
      'comprendre-les-appels-de-marge-et-le-collateral',
    ],
  },
  {
    id: 'commodities', category: 'marches', fr: 'Matières premières', en: 'Commodities',
    guides: [
      'lire-le-marche-petrolier',
      'lire-le-marche-du-gaz-et-du-gnl',
      'lire-le-marche-de-l-or',
      'lire-le-marche-du-cuivre',
      'lire-le-marche-de-l-uranium',
    ],
  },
  {
    id: 'stablecoins', category: 'crypto', fr: 'Stablecoins', en: 'Stablecoins',
    guides: [
      'stablecoins-genius-act',
      'qui-applique-le-genius-act',
    ],
  },
  {
    id: 'regulation', category: 'crypto', fr: 'MiCA & sanctions', en: 'MiCA & sanctions',
    guides: [
      'mica-sigle-par-sigle',
      'ofac-sdn-list',
    ],
  },
  {
    id: 'blockchain', category: 'crypto', fr: 'Blockchain & monnaies', en: 'Blockchain & money',
    guides: [
      'lire-la-donnee-on-chain',
      'lire-une-cbdc-euro-numerique-parametre-par-parametre',
    ],
  },
  {
    id: 'identity', category: 'other', fr: 'Identité numérique', en: 'Digital identity',
    guides: [
      'verifier-un-service-d-identite-numerique',
    ],
  },
];

export const guidePaths = [
  {
    id: 'arbitrage', fr: 'Arbitrage de fusion', en: 'Merger arbitrage',
    cover: 'chine-rachats-actions-v1',
    steps: [
      { id: 'calculer-valeur-offre-rachat-payee-en-actions', fr: 'Parité d’échange', en: 'Exchange ratio' },
      { id: 'calculer-rendement-arbitrage-fusion', fr: 'Offre en numéraire', en: 'Cash offer' },
      { id: 'couvrir-arbitrage-fusion-paye-en-actions', fr: 'Couverture', en: 'Hedging' },
      { id: 'calculer-rendement-net-arbitrage-fusion', fr: 'Frais et dividendes', en: 'Fees and dividends' },
      { id: 'calculer-effet-report-fusion-rendement-annualise', fr: 'Calendrier', en: 'Closing date' },
    ],
  },
  {
    id: 'banking', fr: 'Le crédit bancaire', en: 'Bank lending',
    cover: 'treasury-seven-year-reopenings-v1',
    steps: [
      { id: 'lire-la-solidite-d-une-banque', fr: 'Bilan', en: 'Balance sheet' },
      { id: 'calculer-beta-depots-banque', fr: 'Dépôts', en: 'Deposits' },
      { id: 'lire-credit-bancaire-americain-h8-sloos', fr: 'Conditions de prêt', en: 'Lending standards' },
      { id: 'lire-un-stress-test-bancaire', fr: 'Scénario de crise', en: 'Stress scenario' },
    ],
  },
  {
    id: 'us-inflation', fr: 'Inflation américaine', en: 'US inflation',
    cover: 'inflation-household-budget-v1',
    steps: [
      { id: 'lire-le-cpi-inflation-us', fr: 'Prix à la consommation', en: 'Consumer prices' },
      { id: 'lire-le-pce-inflation-fed', fr: 'Dépenses des ménages', en: 'Household spending' },
      { id: 'lire-les-tips-et-les-points-morts-inflation', fr: 'Anticipations', en: 'Expectations' },
      { id: 'lire-le-dot-plot-sep', fr: 'Projections', en: 'Projections' },
    ],
  },
  {
    id: 'sec', fr: 'Dossiers de la SEC', en: 'SEC filings',
    cover: 'sec-cat-wall-street-2026-11-23',
    steps: [
      { id: 'lire-le-10-k-sec', fr: 'Rapport annuel', en: 'Annual report' },
      { id: 'analyser-13f-sec', fr: 'Portefeuilles', en: 'Holdings' },
      { id: '13d-vs-13g-sec', fr: 'Actionnariat', en: 'Ownership' },
      { id: 'analyser-form-4-sec', fr: 'Dirigeants', en: 'Insiders' },
    ],
  },
  {
    id: 'dollars', fr: 'Stablecoins en dollars', en: 'Dollar stablecoins',
    cover: 'crypto-banques-occ-2026-v1',
    steps: [
      { id: 'stablecoins-genius-act', fr: 'Réserves', en: 'Reserves' },
      { id: 'qui-applique-le-genius-act', fr: 'Supervision', en: 'Supervision' },
      { id: 'ofac-sdn-list', fr: 'Sanctions', en: 'Sanctions' },
    ],
  },
];

export const subjectCovers = new Map([
  ['etf', 'indices-decrement-v1'],
  ['mergers', 'chine-rachats-actions-v1'],
  ['inflation', 'inflation-household-budget-v1'],
  ['commodities', 'oil-reserves-2026-v1'],
  ['identity', 'france-identite-recu-identite-v1'],
]);

export const examples = new Map<string, Label>([
  ['calculer-beta-depots-banque', { fr: 'East West Bancorp · taux de la Fed', en: 'East West Bancorp · Fed rates' }],
  ['lire-credit-bancaire-americain-h8-sloos', { fr: 'Printemps 2020 · encours et critères de prêt', en: 'Spring 2020 · loan balances and standards' }],
  ['calculer-effet-report-fusion-rendement-annualise', { fr: 'Exxon–Pioneer · report de 30 ou 90 jours', en: 'Exxon–Pioneer · 30 or 90 extra days' }],
  ['calculer-rendement-net-arbitrage-fusion', { fr: 'Exxon–Pioneer · dividendes et frais d’emprunt', en: 'Exxon–Pioneer · dividends and borrow fees' }],
  ['couvrir-arbitrage-fusion-paye-en-actions', { fr: 'Exxon–Pioneer · vente à découvert', en: 'Exxon–Pioneer · short sale' }],
  ['calculer-rendement-arbitrage-fusion', { fr: 'EDF · offre en numéraire à 12 €', en: 'EDF · €12 cash offer' }],
  ['calculer-valeur-offre-rachat-payee-en-actions', { fr: 'Exxon–Pioneer · parité d’échange', en: 'Exxon–Pioneer · exchange ratio' }],
  ['calculer-remboursement-autocall-barriere-protection', { fr: 'EURO STOXX 50 · un point sous le seuil', en: 'EURO STOXX 50 · one point below the barrier' }],
  ['calculer-rendement-etf-levier-x2', { fr: 'Levier quotidien · indice de 100 à 110 puis 100', en: 'Daily leverage · index from 100 to 110 and back' }],
  ['lire-les-etf-creation-rachat-arbitrage', { fr: 'Prix et valeur liquidative · prime ou décote', en: 'Price and NAV · premium or discount' }],
]);

// Short expressions readers use in addition to the guide's title, tags and description.
export const variants = new Map([
  ['calculer-rendement-etf-levier-x2', 'perte perd perdre baisse argent revient retour plat stable indice finit équilibre départ volatilité capitalisation perte levier quotidien leveraged compounding flat index loss lose loses money ends returns volatility'],
  ['calculer-remboursement-autocall-barriere-protection', 'barrière barrier protection reste left seuil capital juste dessous dessus remboursement payoff capital below above'],
  ['calculer-beta-depots-banque', 'part revient bêta dépôts deposit beta rémunération épargne déposants hausse répercute passe coût rémunère depositor rate rise pass through interest paid'],
  ['lire-credit-bancaire-americain-h8-sloos', 'augmentent hausse crédit bancaire lending standards durcissement resserrement critères normes conditions prêt Fed US 2020 tighten tighter credit increase rise'],
  ['calculer-valeur-offre-rachat-payee-en-actions', 'worth prix cours offre échange OPA valeur parité shares stock price acquisition'],
  ['calculer-rendement-arbitrage-fusion', 'gain perte prix échec réussite spread takeover failure cash gain loss'],
  ['couvrir-arbitrage-fusion-paye-en-actions', 'short hedge couverture vente découvert position actions'],
  ['calculer-rendement-net-arbitrage-fusion', 'reste après left after net coût frais financement portage emprunt titres dividendes short funding borrowing costs fees dividends'],
  ['calculer-effet-report-fusion-rendement-annualise', 'fusion report retard délai coût surcoût coûtent clôture supplémentaire calendrier jours merger delay closing delayed timing extra day days cost annualised annualized'],
  ['lire-h41-bilan-fed', 'actif passif réserves bancaires Fed assets liabilities bank reserves'],
  ['analyser-13f-sec', 'échappent missing portefeuille fonds positions participations SEC EDGAR holdings portfolio hedge fund'],
  ['lire-le-marche-du-repo-sofr', 'tension réserves pénurie reserves shortage'],
  ['lire-la-solidite-d-une-banque', 'solvabilité banque solidité capital CET1 solvency bank'],
  ['lire-la-dette-d-une-entreprise', 'dette nette trésorerie disponible part company use endettement net debt available cash'],
  ['lire-le-cpi-inflation-us', 'IPC effet base inflation américaine accélération separate rising pressures hausse prix consumer prices base effect'],
  ['lire-le-rapport-emploi-nfp', 'créations emplois révisions change picture payrolls revisions'],
  ['analyser-form-4-sec', 'insiders dirigeants transactions actions executives trades'],
  ['lire-la-volatilite-vix-move', 'stress vient coming stocks bonds'],
  ['13d-vs-13g-sec', 'actionnaire activist shareholder'],
  ['verifier-un-service-d-identite-numerique', 'provides provider fournisseur registre public register'],
  ['lire-le-carry-trade', 'portage yen JPY dollar USD Japon Japan'],
]);

// Build from the published collection. New guides stay visible before they are curated.
export function groupGuides<T extends { source: string; category?: string }>(guides: T[]) {
  return guideCategories.map(category => {
    const entries = guides.filter(g => (g.category ?? 'other') === category.id);
    const remaining = new Map(entries.map(g => [g.source, g]));
    const subjects = guideSubjects.filter(s => s.category === category.id).map(subject => {
      const items: T[] = [];
      for (const id of subject.guides) {
        const guide = remaining.get(id);
        if (guide) {
          items.push(guide);
          remaining.delete(id);
        }
      }
      return { ...subject, items };
    }).filter(subject => subject.items.length);
    if (remaining.size) subjects.unshift({
      id: category.id + '-more', category: category.id, fr: 'Autres sujets', en: 'More subjects',
      guides: [...remaining.keys()], items: [...remaining.values()],
    });
    return { ...category, subjects, count: entries.length };
  }).filter(c => c.count);
}


type PublishedGuide = { id: string; data: { title: string; category?: string; sourceGuide?: string } };

export function createGuideNavigation(guides: PublishedGuide[], lang: Edition) {
  const base = lang === 'fr' ? '/guides/' : '/en/guides/';
  const published = new Map(guides.map(g => [g.data.sourceGuide ?? g.id, g]));
  return (source: string) => {
    const category = guideCategories.find(c => c.id === (published.get(source)?.data.category ?? 'other'))!;
    const subject = guideSubjects.find(s => s.category === category.id && s.guides.includes(source));
    const path = guidePaths.find(p => p.steps.some(step => step.id === source));
    const steps = path?.steps ?? subject?.guides.map(id => ({ id, fr: '', en: '' })) ?? [];
    const items = steps.flatMap(step => {
      const entry = published.get(step.id);
      if (!entry) return [];
      return [{
        href: base + entry.id + '/', title: entry.data.title,
        prompt: step.id === 'calculer-effet-report-fusion-rendement-annualise'
          ? (lang === 'fr' ? 'Combien coûtent 90 jours de retard sur une fusion ?' : 'How much does a 90-day merger delay cost?')
          : entry.data.title,
        label: step[lang] || entry.data.title, current: step.id === source,
      }];
    });
    return {
      category: { href: base + '#guides-' + category.id, label: category[lang] },
      subject: subject && { href: base + '#guides-' + subject.id, label: subject[lang] },
      path: path && { label: path[lang], cover: path.cover },
      items, current: items.findIndex(item => item.current),
    };
  };
}

export type GuideNavigation = ReturnType<ReturnType<typeof createGuideNavigation>>;
