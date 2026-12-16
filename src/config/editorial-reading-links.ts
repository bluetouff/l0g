type ReadingPurpose = 'mechanism' | 'case' | 'context';

export const editorialReadingDocuments = {
  firstLoss: { fr: 'transition-energetique-premiere-perte-finance-mixte', en: 'energy-transition-first-loss-blended-finance' },
  curtailment: { fr: 'ecretement-renouvelables', en: 'renewable-curtailment' },
  hydrogen: { fr: 'hydrogene-europe-subventions-acheteurs', en: 'europe-hydrogen-subsidies-buyers' },
  grid: { fr: 'data-centers-france-prix-place-reseau-electrique', en: 'france-data-centres-grid-capacity-cost' },
  pjm: { fr: 'pjm-prevision-electrique-7-milliards', en: 'pjm-electricity-forecast-7-billion' },
  lutnick: { fr: 'nvidia-lutnick-cantor-exportations-bitdeer', en: 'nvidia-lutnick-cantor-bitdeer-export-controls' },
  lobbying: { fr: 'anthropic-lobbying-washington-controles-exportation', en: 'anthropic-washington-lobbying-export-controls' },
  gold: { fr: 'or-banques-centrales-dedollarisation-tonnes', en: 'central-banks-gold-de-dollarisation' },
  argentina: { fr: 'or-argentin-londres-couverture-bcra', en: 'argentina-gold-london-hedge-bcra' },
  softbankLoan: { fr: 'softbank-openai-risque-liquidite', en: 'softbank-openai-liquidity-risk' },
  softbankDebt: { fr: 'softbank-openai-echeances-liberte-attendre', en: 'softbank-openai-financing-freedom-to-wait' },
  ipo: { fr: 'spacex-anthropic-ipo-etf-prix-entree', en: 'spacex-anthropic-ipo-index-fund-purchase-price' },
  indonesia: { fr: 'msci-indonesie-flottant-risque-indices', en: 'msci-indonesia-free-float-index-risk' },
  gpuDebt: { fr: 'gpu-credit-prix-quatrieme-annee', en: 'gpu-backed-debt-fourth-year' },
  resale: { fr: 'gpu-valeur-revente-amortissement-whitefiber-coreweave', en: 'gpu-resale-value-depreciation-whitefiber-coreweave' },
  residual: { fr: 'valeur-residuelle-garantie-credit-infrastructure-ia', en: 'residual-value-guarantee-ai-infrastructure-credit' },
  insurance: { fr: 'assurance-prets-ia-banques-reassureurs', en: 'ai-loan-insurance-banks-reinsurers' },
  gpuCollateral: { fr: 'gpu-collateral-ce-que-le-preteur-recupere', en: 'collateral-that-cannot-leave-the-building' },
  shanghai: { fr: 'nvidia-blackwell-rack-garantie-shanghai', en: 'nvidia-blackwell-rack-shanghai-collateral' },
  repo: { fr: 'repo-collateral-fabrique-liquidite', en: 'repo-the-liquidity-factory' },
  basis: { fr: 'basis-trade-treasuries-levier', en: 'the-treasury-basis-trade' },
  collateral: { fr: 'collateral-rehypothecation-cle-de-voute', en: 'collateral-and-rehypothecation' },
  fx: { fr: 'cross-currency-basis-prix-cache-dollar', en: 'the-cross-currency-basis' },
  eurodollars: { fr: 'eurodollars-dollar-offshore-dette-cachee', en: 'eurodollars-the-offshore-dollar' },
  helium: { fr: 'helium-geopolitique-ballon-anniversaire', en: 'helium-geopolitics-birthday-balloon' },
  wafer: { fr: 'helium-geopolitique-sous-les-puces', en: 'helium-geopolitics-beneath-the-wafer' },
  healthcare: { fr: 'ge-healthcare-achete-du-temps', en: 'ge-healthcare-buys-time' },
  regionalBanks: { fr: 'banques-regionales-us-liquidite-lcr', en: 'us-regional-banks-liquidity-lcr' },
  htm: { fr: 'detenu-jusqu-a-l-echeance-pertes-latentes', en: 'held-to-maturity' },
} as const;

type DocumentKey = keyof typeof editorialReadingDocuments;
interface EditorialReadingLink {
  from: DocumentKey;
  to: DocumentKey;
  purpose: ReadingPurpose;
  note: { fr: string; en: string };
}

// Each link is an editorial choice, rather than a ranking based on matching tags.
export const editorialReadingLinks: readonly EditorialReadingLink[] = [
  { from: 'firstLoss', to: 'curtailment', purpose: 'mechanism', note: {
    fr: 'Quand une éolienne doit s’arrêter à la demande du réseau, le contrat détermine qui supporte le manque à gagner.',
    en: 'When the grid operator tells a wind farm to cut output, the contract determines who bears the lost revenue.',
  } },
  { from: 'curtailment', to: 'hydrogen', purpose: 'case', note: {
    fr: 'Un électrolyseur peut profiter des heures où l’électricité est bon marché. Combien d’heures doit-il tourner pour couvrir son coût ?',
    en: 'An electrolyser can use cheap power when renewables are plentiful. How often must it run to cover its costs?',
  } },
  { from: 'grid', to: 'pjm', purpose: 'case', note: {
    fr: 'Aux États-Unis, les prévisions de consommation des centres de données entrent dans le calcul des capacités électriques à réserver aux enchères.',
    en: 'In the US, PJM uses projections of data centre demand to decide how much capacity to procure at auction.',
  } },
  { from: 'lutnick', to: 'lobbying', purpose: 'context', note: {
    fr: 'Les déclarations d’Anthropic à Washington permettent de suivre les intermédiaires qui défendent ses intérêts dans le débat sur les exportations de puces.',
    en: 'Anthropic’s US lobbying filings identify the intermediaries representing it in the debate over chip exports.',
  } },
  { from: 'gold', to: 'argentina', purpose: 'case', note: {
    fr: 'À Londres, la banque centrale argentine a couvert son or par des options. Un audit permet de suivre le coût de cette opération en dollars.',
    en: 'An audit of Argentina’s gold shipments to London traces the dollars its central bank paid to settle the options hedging its gold.',
  } },
  { from: 'softbankLoan', to: 'softbankDebt', purpose: 'context', note: {
    fr: 'Après le remboursement du prêt relais, les échéances obligataires et les garanties de SoftBank déterminent sa marge de manœuvre.',
    en: 'After SoftBank repaid the bridge loan, how much time did its bonds and collateral obligations leave it to raise cash?',
  } },
  { from: 'ipo', to: 'indonesia', purpose: 'case', note: {
    fr: 'En Indonésie, la difficulté à identifier les actions réellement disponibles à l’achat complique le travail des fonds qui répliquent les indices MSCI.',
    en: 'In Indonesia, uncertainty over how many shares are available to trade poses a practical problem for funds tracking MSCI indices.',
  } },
  { from: 'gpuDebt', to: 'resale', purpose: 'case', note: {
    fr: 'Une vente de serveurs H200 par WhiteFiber permet de comparer le prix de revente à la valeur qui reste au bilan.',
    en: 'WhiteFiber’s sale of H200 servers offers a rare comparison between a resale price and the value left on the books.',
  } },
  { from: 'resale', to: 'residual', purpose: 'mechanism', note: {
    fr: 'Sur le projet Hyperion, la garantie de Meta détermine qui paiera si les infrastructures valent moins que prévu à la sortie.',
    en: 'Meta’s guarantee on the Hyperion project allocates the loss if the infrastructure is worth less than expected at exit.',
  } },
  { from: 'residual', to: 'insurance', purpose: 'context', note: {
    fr: 'Les banques cherchent aussi à assurer leurs prêts aux centres de données. Le risque peut alors passer de l’assureur au réassureur.',
    en: 'Banks are also seeking insurance on data centre loans. Follow the exposure from lender to insurer and on to reinsurers.',
  } },
  { from: 'gpuCollateral', to: 'shanghai', purpose: 'case', note: {
    fr: 'À Shanghai, un numéro de série relie un rack Blackwell au prêt qu’il garantit.',
    en: 'In Shanghai, a serial number connects a Blackwell rack to the loan it secures.',
  } },
  { from: 'repo', to: 'basis', purpose: 'case', note: {
    fr: 'Suivre une utilisation du repo : financer un achat de Treasuries couvert par une vente de contrats à terme.',
    en: 'Follow one use of repo: funding a Treasury purchase hedged by a short futures position.',
  } },
  { from: 'repo', to: 'collateral', purpose: 'mechanism', note: {
    fr: 'Examiner la réutilisation des titres remis en garantie et les dépendances créées entre intermédiaires.',
    en: 'Examine how pledged securities are reused and how this connects the intermediaries receiving them.',
  } },
  { from: 'basis', to: 'repo', purpose: 'mechanism', note: {
    fr: 'Revenir au financement de la position : prêteurs de liquidités, garanties et capacité de bilan des dealers.',
    en: 'Return to the funding leg: cash lenders, collateral and the balance-sheet capacity of dealers.',
  } },
  { from: 'basis', to: 'collateral', purpose: 'context', note: {
    fr: 'Élargir la lecture du levier aux chaînes de garanties qui relient les opérations de financement.',
    en: 'Extend the leverage analysis to the collateral chains linking funding transactions.',
  } },
  { from: 'collateral', to: 'repo', purpose: 'mechanism', note: {
    fr: 'Détailler l’opération de pension livrée par laquelle un titre est échangé contre des liquidités.',
    en: 'Inspect the repurchase agreement through which a security is exchanged for cash.',
  } },
  { from: 'collateral', to: 'fx', purpose: 'context', note: {
    fr: 'Comparer les contraintes de bilan des dealers avec celles qui pèsent sur le financement en dollar par swap de change.',
    en: 'Compare dealer balance-sheet constraints with those affecting dollar funding through FX swaps.',
  } },
  { from: 'fx', to: 'eurodollars', purpose: 'context', note: {
    fr: 'Replacer le coût de couverture dans le réseau de financements en dollar situé hors des États-Unis.',
    en: 'Place hedging costs within the network of dollar funding outside the United States.',
  } },
  { from: 'fx', to: 'repo', purpose: 'mechanism', note: {
    fr: 'Comparer deux marchés où la disponibilité du bilan des intermédiaires influe sur le coût de financement.',
    en: 'Compare two markets where intermediary balance-sheet capacity affects funding costs.',
  } },
  { from: 'eurodollars', to: 'fx', purpose: 'mechanism', note: {
    fr: 'Examiner le coût d’accès au dollar par les swaps de change et les limites de l’arbitrage entre devises.',
    en: 'Examine the cost of obtaining dollars through FX swaps and the limits to cross-currency arbitrage.',
  } },
  { from: 'eurodollars', to: 'collateral', purpose: 'context', note: {
    fr: 'Compléter la lecture des engagements en dollar par la circulation des garanties entre intermédiaires.',
    en: 'Complement the analysis of dollar obligations with the movement of collateral between intermediaries.',
  } },
  { from: 'helium', to: 'wafer', purpose: 'case', note: {
    fr: 'Suivre le même gaz dans une autre industrie : la fabrication des semi-conducteurs et ses exigences d’approvisionnement.',
    en: 'Follow the same gas into semiconductor manufacturing and its supply requirements.',
  } },
  { from: 'helium', to: 'healthcare', purpose: 'case', note: {
    fr: 'Comparer l’approvisionnement des appareils d’IRM avec les contraintes de production et de livraison des produits radiopharmaceutiques.',
    en: 'Compare MRI supply needs with the production and delivery constraints of radiopharmaceuticals.',
  } },
  { from: 'wafer', to: 'helium', purpose: 'context', note: {
    fr: 'Revenir à la production et au transport de l’hélium avant d’examiner son usage dans les usines de puces.',
    en: 'Return to helium production and transport before examining its use in chip factories.',
  } },
  { from: 'healthcare', to: 'helium', purpose: 'case', note: {
    fr: 'Comparer deux chaînes médicales distinctes : l’hélium des aimants d’IRM et les produits destinés à l’imagerie nucléaire.',
    en: 'Compare two distinct medical supply chains: helium for MRI magnets and products used in nuclear imaging.',
  } },
  { from: 'regionalBanks', to: 'htm', purpose: 'mechanism', note: {
    fr: 'Distinguer la valeur comptable des obligations et les pertes susceptibles d’apparaître lors d’une vente pour financer des retraits.',
    en: 'Distinguish the carrying value of bonds from losses that may emerge when assets are sold to meet withdrawals.',
  } },
  { from: 'htm', to: 'regionalBanks', purpose: 'case', note: {
    fr: 'Appliquer la distinction entre pertes latentes et besoins de liquidités aux faillites bancaires américaines de 2023.',
    en: 'Apply the distinction between unrealised losses and liquidity needs to the US bank failures of 2023.',
  } },
];

const purposeLabels: Record<'fr' | 'en', Record<ReadingPurpose, string>> = {
  fr: { mechanism: 'Comprendre le mécanisme', case: 'Examiner un cas', context: 'Élargir le contexte' },
  en: { mechanism: 'Understand the mechanism', case: 'Examine a case', context: 'Broaden the context' },
};

export function editorialReadingSuggestions(id: string, lang: 'fr' | 'en') {
  return editorialReadingLinks
    .filter((link) => editorialReadingDocuments[link.from][lang] === id)
    .map((link) => {
      const targetId = editorialReadingDocuments[link.to][lang];
      return {
        id: targetId,
        href: `${lang === 'en' ? '/en/analysis' : '/posts'}/${targetId}/`,
        note: link.note[lang],
        purpose: purposeLabels[lang][link.purpose],
      };
    });
}
