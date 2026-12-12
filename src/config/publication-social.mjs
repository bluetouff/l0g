// Dedicated landscape cards. Portrait covers remain the book and catalogue artwork.
const entries = [
  ['trump-war-chest', 'fr', 'le-tresor-de-guerre-du-clan-trump', ['Le trésor de guerre', 'du clan Trump'], ['L’argent public et le pouvoir de décider'], 'Illustration conceptuelle des documents budgétaires et du pouvoir fédéral américain'],
  ['trump-war-chest', 'en', 'trump-clans-war-chest', ['The Trump Clan’s', 'War Chest'], ['Public money and the power to spend'], 'Conceptual artwork of budget records and US federal power'],
  ['shadow-fleet', 'fr', 'flotte-fantome-russe', ['La flotte', 'fantôme russe'], ['Propriétaires,', 'paiements et risques'], 'Illustration d’un pétrolier traversant une mer sombre'],
  ['shadow-fleet', 'en', 'russias-shadow-fleet', ['Russia’s', 'Shadow Fleet'], ['Ownership, payments', 'and risks'], 'Illustration of an oil tanker crossing dark water'],
  ['ai-creditors', 'fr', 'les-creanciers-de-l-ia', ['Les créanciers', 'de l’IA'], ['Banques, fonds, assureurs', 'et dette des data centers'], 'Illustration conceptuelle des centres de données et des circuits de crédit reliant banques, fonds et assureurs'],
  ['ai-creditors', 'en', 'ai-creditors', ['AI’s', 'creditors'], ['Banks, funds, insurers', 'and data-centre debt'], 'Conceptual artwork of data centres and the credit pathways linking banks, funds and insurers'],
  ['nvidia', 'fr', 'le-systeme-nvidia', ['Le système', 'Nvidia'], ['Puces, crédit', 'et pouvoir'], 'Illustration conceptuelle d’une puce centrale et des circuits de financement de l’IA'],
  ['nvidia', 'en', 'the-nvidia-system', ['The Nvidia', 'System'], ['Chips, credit', 'and power'], 'Conceptual artwork of a central chip and the financing circuits of AI'],
  ['nvidia-volume-two', 'fr', 'qui-gouverne-nvidia', ['Qui gouverne', 'Nvidia ?'], ['Le retour de Huang', 'et les leviers de Washington'], 'Illustration conceptuelle des rapports entre le pouvoir politique et l’industrie des puces'],
  ['nvidia-volume-two', 'en', 'who-governs-nvidia', ['Who Governs', 'Nvidia?'], ['Huang’s return and', 'Washington’s leverage'], 'Conceptual artwork about political power and the chip industry'],
  ['encryption-backdoor', 'fr', 'le-cout-d-une-porte-derobee', ['Le coût d’une', 'porte dérobée'], ['Messages privés, enquêtes', 'et pouvoir d’État'], 'Illustration conceptuelle d’un message protégé, d’un accès latéral et des risques pour d’autres utilisateurs'],
  ['encryption-backdoor', 'en', 'the-cost-of-a-backdoor', ['The Cost of', 'a Backdoor'], ['Private messages, investigations', 'and state power'], 'Conceptual artwork of a protected message, a side access route and possible risks for other users'],
  ['ordinary-machines', 'fr', 'la-guerre-des-machines-ordinaires', ['La guerre des', 'machines', 'ordinaires'], ['Commandes à distance, stocks perdus', 'et reprise industrielle'], 'Illustration conceptuelle des commandes d’une installation frigorifique et de leurs effets physiques'],
  ['ordinary-machines', 'en', 'the-war-on-everyday-machines', ['The War on', 'Everyday', 'Machines'], ['Remote control, lost stock', 'and industrial recovery'], 'Conceptual artwork of refrigeration controls and their physical effects'],
  ['cumcum', 'fr', 'cumcum-la-bataille-de-l-impot', ['Cum-cum', 'La bataille', 'de l’impôt'], ['Six enquêtes documentées', 'sur l’arbitrage de dividendes'], 'Illustration conceptuelle de titres, de dividendes et de retenue fiscale'],
  ['cumcum', 'en', 'cumcum-the-tax-battle', ['Cum-cum', 'The Tax Battle'], ['Six documented investigations', 'into dividend arbitrage'], 'Conceptual artwork of securities, dividends and tax withholding'],
  ['insurance-promise', 'fr', 'l-argent-des-promesses', ['L’argent des', 'promesses'], ['Quand les fonds rachètent', 'les assureurs'], 'Illustration conceptuelle des engagements des assureurs et des ressources qui les soutiennent'],
  ['insurance-promise', 'en', 'the-money-behind-the-promise', ['The money behind', 'the promise'], ['When asset managers', 'buy insurers'], 'Conceptual artwork of insurers’ obligations and the resources supporting them'],
  ['cyber-recovery', 'fr', 'apres-la-cyberattaque', ['Après la', 'cyberattaque'], ['Qui finance la reprise ?'], 'Illustration conceptuelle d’un mécanisme industriel réparé et du financement de la reprise'],
  ['cyber-recovery', 'en', 'after-the-cyberattack', ['After the', 'cyberattack'], ['Who pays for recovery?'], 'Conceptual artwork of a repaired industrial mechanism and the financing of recovery'],
  ['debt-chain', 'fr', 'dette-en-chaine', ['La dette', 'en chaîne'], ['Titres publics, garanties', 'et secours de marché.'], 'Illustration conceptuelle de la chaîne de financement des États'],
  ['debt-chain', 'en', 'sovereign-debt-chain', ['The sovereign', 'debt chain'], ['Government bonds, collateral', 'and market backstops.'], 'Conceptual artwork about sovereign debt financing and market backstops'],
  ['microsoft', 'fr', 'quitter-microsoft', ['Quitter', 'Microsoft'], ['La liberté de choisir'], 'Illustration conceptuelle des dépendances numériques et des possibilités de migration'],
  ['microsoft', 'en', 'leaving-microsoft', ['Leaving', 'Microsoft'], ['The freedom to choose'], 'Conceptual artwork about technology dependencies and migration options'],
  ['epstein', 'fr', 'l-argent-d-epstein', ['L’argent', 'd’Epstein'], ['Remonter les circuits', 'de l’argent.'], 'Archives, registres et circuits financiers'],
  ['epstein', 'en', 'epsteins-money', ["Epstein’s", 'Money'], ['Following the money', 'through the documents.'], 'Archives, ledgers and financial circuits'],
  ['auditer-opacite', 'en', 'auditing-the-unseen', ['Auditing', 'the Unseen'], ['Anatomy of a crisis', 'we would rather ignore.'], 'The financial system seen through layers of glass'],
  ['auditer-opacite', 'fr', 'auditer-l-opacite', ['Auditer', 'l’Opacité'], ['Comprendre les systèmes', 'qui rendent le risque invisible.'], 'Strates de verre et système financier opaque'],
  ['digital-euro', 'fr', 'euro-numerique', ['L’euro', 'numérique'], ['Monnaie publique, banques', 'et pouvoir de paiement.'], 'Architecture conceptuelle de monnaie publique et de paiement'],
  ['digital-euro', 'en', 'digital-euro', ['The', 'Digital Euro'], ['Public money, banks', 'and the power to pay.'], 'Conceptual public-money and payment architecture'],
  ['water-electricity', 'fr', 'eau-electricite', ['L’eau derrière', 'l’électricité'], ['Fleuves, centrales', 'et coût de l’adaptation.'], 'Fleuve, barrage, centrales et réseau électrique'],
  ['water-electricity', 'en', 'water-electricity', ['The Water', 'Behind', 'Electricity'], ['Rivers, power plants', 'and the cost of adaptation.'], 'River, dam, power plants and electricity grid'],
  ['e-invoicing', 'fr', 'grand-peage-facture', ['Le grand péage', 'de la facture'], ['Plateformes, données', 'et dépendances.'], 'Une facture traverse des infrastructures de données'],
  ['e-invoicing', 'en', 'great-e-invoicing-toll', ['The Great', 'E-Invoicing', 'Toll'], ['Platforms, data', 'and dependencies.'], 'An invoice passes through data infrastructure'],
  ['digital-identity', 'en', 'your-identity-in-your-phone', ['Your Identity', 'in Your Phone'], ['Who gets to check', 'your credentials?'], 'Phone and digital credentials'],
  ['digital-identity', 'fr', 'votre-identite-dans-un-telephone', ['Votre identité', 'dans un', 'téléphone'], ['Données, droits', 'et parcours d’accès.'], 'Téléphone, justificatifs numériques et portes d’accès'],
  ['oil-trading', 'fr', 'les-banquiers-du-baril', ['Les banquiers', 'du baril'], ['Crédit, cargaisons', 'et pouvoir pétrolier.'], 'Pétrolier, documents et financement des cargaisons'],
  ['oil-trading', 'en', 'banking-on-oil', ['Banking', 'on Oil'], ['Credit, cargoes', 'and the power of oil.'], 'Oil tanker, documents and cargo finance'],
  ['scpi', 'fr', 'scpi-liquidite-fantome', ['La liquidité', 'fantôme', 'des SCPI'], ['Revenus, sorties', 'et partage des pertes.'], 'Immeubles, carnet de transactions et liquidité'],
  ['scpi', 'en', 'scpi-phantom-liquidity', ['The Phantom', 'Liquidity of', 'SCPI Funds'], ['Income, exits', 'and who bears the losses.'], 'Buildings, transaction ledger and liquidity'],
  ['commerce-traces', 'en', 'the-trade-in-personal-data', ['The Trade in', 'Personal Data'], ['Who pays for your', 'location history?'], 'A profile assembled from glass records'],
  ['commerce-traces', 'fr', 'le-commerce-de-nos-traces', ['Le commerce', 'de nos traces'], ['Dans les circuits', 'des données personnelles.'], 'Profil de verre, données et contrats'],
  ['ia-recouvrement', 'fr', 'ia-recouvrement', ['L’IA vous', 'demande', 'de payer'], ['Du dossier à la relance,', 'puis aux recours.'], 'Dossier, portes de décision et retour de la correction'],
  ['ia-recouvrement', 'en', 'ai-debt-collection', ['When AI', 'Asks You', 'to Pay'], ['From the record', 'to reminders and redress.'], 'Record, decision gates and the return path for corrections'],
  ['ai-slowdown', 'fr', 'le-prix-du-ralentissement', ['Le prix du', 'ralentissement'], ['IA : sécurité, concurrence', 'et financement.'], 'Sablier de puces, serveurs et engagements financiers'],
  ['ai-slowdown', 'en', 'the-price-of-slowing-down', ['The Price', 'of Slowing', 'Down'], ['AI: safety, competition', 'and finance.'], 'Chip hourglass, servers and financial commitments'],
  ['reserves', 'fr', 'reserves-petrolieres', ['Réserves', 'pétrolières'], ['Du stock stratégique', 'au prix du plein.'], 'Stocks pétroliers, circulation du carburant et prix du plein'],
  ['reserves', 'en', 'emergency-oil-reserves', ['Emergency', 'Oil Reserves'], ['From strategic stockpiles', 'to pump prices.'], 'Oil stockpiles, fuel distribution and pump prices'],
];

export const publicationSocialCards = entries.map(([key, lang, slug, titleLines, subtitleLines, illustration]) => ({
  key, lang, slug, titleLines, subtitleLines,
  path: `${lang === 'en' ? '/en' : ''}/publications/${slug}/`,
  image: `/publications/${slug}-og-v1.jpg`,
  art: `/publications/og/art/${key}-v1.jpg`,
  alt: `${titleLines.join(' ')} · ${illustration}. ${lang === 'en' ? 'Free EPUB, l0g.' : 'EPUB gratuit, l0g.'}`,
  label: lang === 'en' ? 'l0g publications' : 'éditions l0g',
  format: lang === 'en' ? 'FREE EPUB' : 'EPUB GRATUIT',
}));

const byPath = new Map(publicationSocialCards.map(card => [card.path, card]));

/** Returns only explicitly registered publication routes, never an inferred file path. */
export function getPublicationSocial(pathname) {
  return byPath.get(pathname);
}
