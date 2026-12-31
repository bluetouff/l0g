// Both editions share the existing French section IDs, term slugs and guide source IDs.
export const topics = [
  { id: 'banques-gestion-du-bilan', en: 'Banking & balance sheets', cover: 'treasury-seven-year-reopenings-v1', terms: ['h-8', 'sloos'] },
  { id: 'industrie-sante', en: 'Industry & health', cover: 'ge-healthcare-sofie-v1', terms: ['cyclotron', 'cdmo'] },
  { id: 'macro-banques-centrales', en: 'Macro & central banks', cover: 'fed-taux-longs-v1', terms: ['cpi', 'sofr'] },
  { id: 'credit-prive-marches', en: 'Private credit & markets', cover: 'indices-decrement-v1', terms: ['pik', 'etf'] },
  { id: 'crypto-stablecoins', en: 'Crypto & stablecoins', cover: 'crypto-banques-occ-2026-v1', terms: ['stablecoin', 'usdc'] },
  { id: 'energie-geopolitique', en: 'Energy & geopolitics', cover: 'oil-reserves-2026-v1', terms: ['gnl', 'brent'] },
  { id: 'regulation-institutions-us', en: 'US regulation & institutions', cover: 'clarity-senat-crypto-v1', terms: ['sec', 'cftc'] },
  { id: 'economie-numerique-donnees', en: 'Digital economy & data', cover: 'france-identite-recu-identite-v1', terms: ['dns', 'sous-traitant-rgpd'] },
];

export const comparisons = [
  {
    terms: ['h-8', 'sloos'], covers: [topics[0].cover, 'fonds-liquidite-europe-2026-12-11'],
    fr: 'Pourquoi les encours montent-ils malgré le durcissement du crédit ?',
    en: 'Why can outstanding loans rise while banks tighten lending standards?',
  },
  {
    terms: ['cpi', 'pce'], covers: ['inflation-household-budget-v1', 'dette-etats-appels-marge-v1'],
    fr: 'CPI ou PCE, quel indice la Fed privilégie-t-elle ?',
    en: 'CPI or PCE, which inflation gauge does the Fed target?',
  },
  {
    terms: ['vix', 'move'], covers: ['sec-cat-wall-street-2026-11-23', topics[2].cover],
    fr: 'Quel indice suit la volatilité des obligations américaines ?',
    en: 'Which index tracks US Treasury volatility?',
  },
  {
    terms: ['marge-initiale', 'marge-de-variation'], covers: [topics[3].cover, 'oil-credit-supply-v1'],
    fr: 'Pourquoi verser une deuxième marge après avoir ouvert une position ?',
    en: 'Why post more margin after opening a position?',
  },
];

// The first term opens the illustrated path. The other entries offer the same
// practical exercise. Resolve the actual URL and anchor from the tools catalogue.
export const exercises = [
  {
    terms: ['pik', 'credit-prive'], tool: 'pik-article', cover: 'dette-etats-bilan-intermediaires-v1',
    fr: 'Comment les intérêts font-ils grossir la dette ?', en: 'How does deferred interest add to debt?',
  },
  {
    terms: ['haircut-repo', 'repo', 'open-repo', 'collateral', 'decote-de-garantie', 'appel-de-marge'],
    tool: 'frenchdebtrepo-article', cover: topics[3].cover,
    fr: 'Combien faut-il vendre si la décote augmente ?', en: 'How much must be sold if haircuts rise?',
  },
  {
    terms: ['bid-to-cover', 'adjudication', 'reouverture-obligataire', 't-bill'],
    tool: 'us-treasury-auctions', cover: topics[2].cover,
    fr: 'Comment mesurer la demande lors d’une adjudication ?', en: 'How strong was demand at a Treasury auction?',
  },
  {
    terms: ['yen-carry', 'carry-trade'], tool: 'angle-mort-yen', cover: 'bessent-yen-treasuries-v1',
    fr: 'Quelle hausse du yen efface un an de portage ?', en: 'How far can the yen rise before a year’s carry is lost?',
  },
  {
    terms: ['stablecoin', 'usdc', 'revenu-de-reserve'], tool: 'stablecoinrevenue-article', cover: topics[4].cover,
    fr: 'Qui touche les intérêts des réserves d’un stablecoin ?', en: 'Who earns interest on stablecoin reserves?',
  },
  {
    terms: ['couverture-de-change', 'cross-currency-basis', 'swap-de-change'],
    tool: 'koreafxhedge-article', cover: 'sovereign-refinancing-risk-v1',
    fr: 'Quel rendement reste-t-il après la couverture de change ?', en: 'How much yield is left after currency hedging?',
  },
];

export const otherTools = new Map([
  ['gnl', 'angle-mort-gaz'], ['megawatt-humide', 'wet-megawatt-counter'], ['valeur-d-usage-de-l-eau', 'reservoir-arbitrator'],
]);

// Curated links complement, but never replace, the dictionaries' editorial links.
export const guideTerms = new Map<string, string[]>([
  ['lire-le-marche-du-repo-sofr', ['repo', 'sofr', 'haircut-repo', 'open-repo']],
  ['comprendre-les-appels-de-marge-et-le-collateral', ['appel-de-marge', 'marge-initiale', 'marge-de-variation', 'decote-de-garantie', 'collateral']],
  ['lire-le-marche-des-treasuries', ['bid-to-cover', 'adjudication', 'prime-de-terme', 'reouverture-obligataire', 't-bill']],
  ['lire-le-carry-trade', ['yen-carry', 'carry-trade']],
  ['lire-le-dollar-dxy-cross-currency-basis', ['couverture-de-change', 'cross-currency-basis', 'swap-de-change']],
  ['analyser-credit-prive', ['pik', 'credit-prive']],
  ['stablecoins-genius-act', ['stablecoin', 'usdc', 'revenu-de-reserve']],
  ['lire-le-marche-du-gaz-et-du-gnl', ['gnl']],
  ['lire-la-volatilite-vix-move', ['vix', 'move']],
  ['lire-credit-bancaire-americain-h8-sloos', ['h-8', 'sloos']],
  ['lire-la-productivite-et-les-couts-salariaux', ['ptf', 'part-du-travail']],
  ['lire-le-pib-croissance-contributions-revisions', ['pib']],
  ['lire-les-reserves-de-change-cofer', ['cofer']],
  ['lire-la-balance-des-paiements', ['compte-courant']],
  ['lire-le-rapport-dette-et-credit-des-menages', ['credit-renouvelable']],
  ['lire-un-programme-du-fmi', ['fmi', 'quote-part-fmi', 'dts-fmi']],
  ['lire-le-cpi-inflation-us', ['cpi']],
  ['lire-les-tips-et-les-points-morts-inflation', ['cpi']],
  ['du-benefice-au-cash-bfr-investissements', ['bfr', 'capex']],
  ['lire-les-etf-creation-rachat-arbitrage', ['participant-autorise']],
  ['lire-les-mbs-remboursement-anticipe-convexite', ['mbs-d-agence', 'duration']],
  ['lire-la-dette-d-une-entreprise', ['ebitda', 'risque-de-refinancement']],
  ['lire-les-cds-souverains', ['cds', 'defaut-souverain']],
  ['lire-une-titrisation-de-credit-a-la-consommation', ['titrisation', 'abs']],
  ['verifier-un-service-d-identite-numerique', ['perimetre-de-validation']],
  ['lire-h41-bilan-fed', ['h-4-1', 'reserves-bancaires']],
  ['lire-le-dot-plot-sep', ['fomc', 'sep']],
  ['lire-les-donnees-tic', ['tic']],
  ['lire-les-previsions-du-cbo', ['cbo', 'baseline-budgetaire']],
]);

export const suggestions = {
  fr: ['décote repo appel de marge', 'H.8 ou SLOOS', 'intérêts ajoutés à la dette', 'perte ETF x2'],
  en: ['repo haircut margin call', 'H.8 vs SLOOS', 'interest added to debt', '2x ETF loss'],
};

export const synonyms = new Map([
  ['haircut-repo', 'décote repo appel marge hausse garantie vente forcée haircut collateral margin call forced sales'],
  ['appel-de-marge', 'appel marge repo décote collateral margin call'],
  ['decote-de-garantie', 'haircut collateral décote garantie repo'],
  ['pik', 'intérêts reportés capitalisés ajoutés dette paiement nature principal grossir capitalisation emprunt composés payment kind capitalised capitalized interest loan deferred debt added balance'],
  ['h-8', 'h8 sloos lignes crédit encours montent banques durcissent prêts credit standards tightening lending loans outstanding rising'],
  ['sloos', 'sloos h8 critères banques durcissent crédit tightening lending standards'],
  ['bid-to-cover', 'soumissions bid cover ratio taux couverture demande adjudication trésor auction treasury demand bids'],
  ['yen-carry', 'yen carry trade débouclage portage hausse efface perte an appréciation wipe out appreciation'],
  ['etf', 'etf x2 double levier perte perd indice revient départ rendement plusieurs jours compounding leveraged daily loss flat index'],
  ['stablecoin', 'stablecoins réserves intérêts rémunération revenus dollars usdc reserve interest revenue'],
  ['beta-des-depots', 'dépôt banque bêta taux rémunération bancaire deposit beta rate'],
  ['autocall', 'autocall barrière protection remboursement chute barrier redemption'],
  ['couverture-de-change', 'couverture change rendement après coût devise dollar hedge hedging yield after fx currency hedged'],
]);
