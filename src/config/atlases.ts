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
    question: 'Qui finance les infrastructures de l’IA ?',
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
    question: 'Par où passe l’argent avant d’être prêté ?',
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
    question: 'Qui avance l’argent, qui reçoit les recettes ?',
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
    question: 'Qui a obtenu le marché ?',
  },
] as const;

export const englishAtlases = [
  {
    ...atlases[0], href: '/en/atlas/ai-financing/', label: 'AI financing',
    eyebrow: 'Infrastructure · Capital · Guarantees',
    description: 'From suppliers funding customers to the server collateral reported in Shanghai, trace the contracts, sources and limitations behind each circuit.',
    question: 'Who finances AI infrastructure?',
  },
  {
    ...atlases[1], href: '/en/atlas/private-credit/', label: 'Private credit',
    eyebrow: 'Funds · Insurers · Banks',
    description: 'Follow capital from investors to borrowers through asset managers, insurers and banks, and distinguish direct lending from asset-backed finance.',
    question: 'Where does the money go before it becomes a loan?',
  },
  {
    ...atlases[2], href: '/en/atlas/oil-financing/', label: 'Oil financing',
    eyebrow: 'Cargoes · Trading · Public revenues', actors: 'UniCredit · Trafigura · Glencore · Chad',
    description: 'From paying for a cargo to allocating a producing country’s revenues, explore the documented links between banks, traders and borrowers.',
    question: 'Who advances the money, and who receives the revenues?',
  },
  {
    ...atlases[3], href: '/en/atlas/beneficiaries/', label: 'Public contracts',
    eyebrow: 'France · United States · Cloud',
    description: 'Follow DataSud and JWCC from contract awards to individual orders. Check each amount against the underlying records.',
    question: 'Who won the contract?',
  },
] as const;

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
