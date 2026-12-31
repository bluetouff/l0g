export const atlases = [
  {
    id: 'financement-ia',
    href: '/atlas/financement-ia/',
    label: 'Financement de l’IA',
    theme: 'ia',
    image: '/illustrations/news/ai-financing-dossier-v1.jpg',
    eyebrow: 'Infrastructures · Capital · Garanties',
    description: 'Des fournisseurs qui financent leurs clients aux serveurs déclarés en garantie à Shanghai, suivez les contrats, les sources et les limites de chaque circuit.',
    actors: 'Nvidia · Anthropic · OpenAI · Broadcom · Microsoft · Google',
    question: 'Qui finance les équipements destinés à Anthropic ?',
  },
  {
    id: 'credit-prive',
    href: '/atlas/credit-prive/',
    label: 'Crédit privé',
    theme: 'credit',
    image: '/illustrations/news/credit-prive-logiciels-ia-v1.jpg',
    eyebrow: 'Fonds · Assureurs · Banques',
    description: 'Des capitaux des investisseurs aux entreprises financées, suivez le rôle des gérants, des assureurs et des banques dans les circuits du crédit privé.',
    actors: 'Apollo · Athene · Ares Capital · Partners Group',
    question: 'Qui porte le risque des prêts cédés par Ares Capital ?',
  },
  {
    id: 'financement-petrole',
    href: '/atlas/petrole/',
    label: 'Financement du pétrole',
    theme: 'petrole',
    image: '/illustrations/news/oil-trade-bank-finance-v1.jpg',
    eyebrow: 'Cargaisons · Négoce · Recettes publiques',
    description: 'Du paiement d’une cargaison aux recettes d’un pays producteur, explorez les relations entre banques, négociants et emprunteurs.',
    actors: 'UniCredit · Trafigura · Glencore · Tchad',
    question: 'Où vont les recettes du brut tchadien ?',
  },
  {
    id: 'beneficiaires',
    href: '/atlas/beneficiaires/',
    label: 'Marchés publics',
    theme: 'public',
    image: '/illustrations/public-contracts.svg',
    eyebrow: 'France · États-Unis · Cloud',
    description: 'Remontez du titulaire aux commandes. Les marchés DataSud et JWCC révèlent la portée des montants publiés et les limites des sources.',
    actors: 'Région Sud · NEOGEO · Google · Oracle · AWS · Microsoft',
    question: 'Qui a décroché les marchés JWCC et DataSud ?',
  },
] as const;

export const englishAtlases = [
  {
    ...atlases[0], href: '/en/atlas/ai-financing/', label: 'AI financing',
    eyebrow: 'Infrastructure · Capital · Guarantees',
    description: 'From suppliers funding customers to the server collateral reported in Shanghai, trace the contracts, sources and limitations behind each circuit.',
    question: 'Who finances the equipment Anthropic plans to lease?',
  },
  {
    ...atlases[1], href: '/en/atlas/private-credit/', label: 'Private credit',
    eyebrow: 'Funds · Insurers · Banks',
    description: 'Follow capital from investors to borrowers through asset managers, insurers and banks, and distinguish direct lending from asset-backed finance.',
    question: 'Who bears the risk on loans transferred by Ares Capital?',
  },
  {
    ...atlases[2], href: '/en/atlas/oil-financing/', label: 'Oil financing',
    eyebrow: 'Cargoes · Trading · Public revenues', actors: 'UniCredit · Trafigura · Glencore · Chad',
    description: 'From paying for a cargo to allocating a producing country’s revenues, explore the documented links between banks, traders and borrowers.',
    question: 'Where do Chad’s oil revenues go?',
  },
  {
    ...atlases[3], href: '/en/atlas/beneficiaries/', label: 'Public contracts',
    eyebrow: 'France · United States · Cloud',
    description: 'Follow DataSud and JWCC from contract awards to individual orders. Check each amount against the underlying records.',
    question: 'Who won the JWCC and DataSud contracts?',
  },
] as const;

// The two editions share the same record identifiers, including the native no-script anchors.
export const atlasShortcuts = {
  ia: [
    { anchor: 'preuve-broadcom-spv-residual-support', fr: 'Le soutien annoncé par Broadcom', en: 'Broadcom’s proposed support' },
    { anchor: 'preuve-nvidia-sb-guarantee', fr: 'La garantie de Nvidia pour SB Energy', en: 'Nvidia’s guarantee for SB Energy' },
  ],
  credit: [
    { anchor: 'preuve-arcc-clo11-contribution', fr: 'La tranche conservée par Ares Capital', en: 'The tranche Ares Capital retained' },
    { anchor: 'preuve-apollo-athene', fr: 'Le rôle d’Apollo chez Athene', en: 'Apollo’s role at Athene' },
  ],
  petrole: [
    { anchor: 'preuve-glencore-escrow-receipts', fr: 'Le compte séquestre chez Citibank', en: 'The escrow account at Citibank' },
    { anchor: 'preuve-escrow-treasury-balance', fr: 'Le solde pour le Trésor tchadien', en: 'The balance for Chad’s Treasury' },
  ],
  public: [
    { anchor: 'jwcc', fr: 'Les commandes cloud du Pentagone', en: 'Pentagon cloud orders' },
    { anchor: 'datasud', fr: 'Le marché régional DataSud', en: 'The DataSud regional contract' },
  ],
} as const;

export function atlasAlternateLinks(id?: string) {
  const french = id ? atlases.find(atlas => atlas.id === id)?.href : '/atlas/';
  const english = id ? englishAtlases.find(atlas => atlas.id === id)?.href : '/en/atlas/';
  if (!french || !english) throw new Error('Unknown atlas language pair');
  return [
    { hreflang: 'fr', href: `https://l0g.fr${french}` },
    { hreflang: 'en', href: `https://l0g.fr${english}` },
    { hreflang: 'x-default', href: `https://l0g.fr${french}` },
  ];
}
