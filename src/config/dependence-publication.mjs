const subjects = [
  {
    image: '01-billet-secours',
    fr: ['1-especes', 'L’argent', 'Le billet de secours, du coffre à la caisse', 'À Mayotte et en Espagne, la circulation des billets à l’épreuve des pannes de paiement.', 'Un billet dans un commerce plongé dans la pénombre'],
    en: ['1-emergency-cash', 'Money', 'Emergency cash, from vault to till', 'Outages in Mayotte and Spain put the cash supply to the test.', 'A banknote in a dimly lit shop'],
  },
  {
    image: '02-heure-satellite',
    fr: ['2-temps', 'Le temps', 'L’heure des satellites et le prix du secours', 'Des satellites aux antennes, la distribution de l’heure et les conditions d’un secours au sol.', 'Une antenne terrestre dans un paysage nocturne'],
    en: ['2-satellite-time', 'Time', 'Satellite time and the cost of a backup', 'The journey of a time signal from space, and the work of getting a backup to each site.', 'A terrestrial antenna at night'],
  },
  {
    image: '03-verification-identite',
    fr: ['3-identite', 'L’identité', 'Qui vérifie les vérificateurs d’identité ?', 'Un registre britannique permet de remonter du prestataire qui contrôle une identité à l’organisme qui le certifie.', 'Une carte d’identité présentée à un lecteur au guichet'],
    en: ['3-identity', 'Identity', 'Who checks the identity verifiers?', 'A British register traces the chain from the company that checks an identity to the body that certifies it.', 'An identity card held over a reader at a service counter'],
  },
  {
    image: '04-transformateur-usine',
    fr: ['4-electricite', 'L’électricité', 'Les réseaux électriques au rythme des usines', 'Le montage d’une interconnexion révèle le rôle des commandes, des délais et des pièces qualifiées.', 'Un transformateur de puissance dans un atelier'],
    en: ['4-electricity', 'Electricity', 'The power grid runs on factory schedules', 'A new interconnector reveals the work of ordering, building and qualifying equipment.', 'A power transformer on a factory floor'],
  },
  {
    image: '05-medicament-usine',
    fr: ['5-sante', 'La santé', 'Les usines invisibles du médicament', 'De la molécule de paracétamol aux achats hospitaliers, les conditions d’un approvisionnement durable.', 'Une plaquette de comprimés devant un atelier pharmaceutique'],
    en: ['5-medicines', 'Health', 'The invisible factories behind our medicines', 'From the paracetamol ingredient to hospital contracts, the conditions that keep medicines available.', 'A blister pack beside a pharmaceutical factory floor'],
  },
  {
    image: '06-potasse-mine',
    fr: ['6-alimentation', 'L’alimentation', 'La potasse, le minerai dont dépendent nos récoltes', 'Les mines, les sanctions et le commerce du chlorure de potassium avant les semis.', 'Une galerie de mine de potasse et son convoyeur'],
    en: ['6-food', 'Food', 'Potash, the mineral our harvests depend on', 'Mines, sanctions and trade in potassium chloride ahead of the planting season.', 'A potash mine gallery with a conveyor'],
  },
];

const copy = {
  fr: {
    directory: 'le-prix-de-nos-dependances',
    title: 'Le prix de nos dépendances',
    titleLead: 'Le prix de nos',
    titleAccent: 'dépendances',
    coverLines: ['Le prix de nos', 'dépendances'],
    subtitle: 'Six enquêtes sur les infrastructures du quotidien',
    description: 'Un billet, une heure fiable, une identité reconnue. Six enquêtes sur les réseaux, les usines et les contrats qui rendent ces services possibles. EPUB gratuit.',
    lede: 'Un billet passe de main en main, une antenne donne l’heure à un réseau, une boîte arrive en pharmacie. Le livre remonte ces gestes ordinaires jusqu’aux personnes, aux usines et aux contrats qui les rendent possibles.',
    coverAlt: 'Couverture du Prix de nos dépendances, une rue au crépuscule au-dessus d’une galerie technique',
    panoramaAlt: 'Un commerce éclairé au bord d’une rue, une galerie technique sous la chaussée et un poste électrique au loin',
    locale: 'fr-FR',
  },
  en: {
    directory: 'the-price-of-dependence',
    title: 'The Price of Dependence',
    titleLead: 'The Price of',
    titleAccent: 'Dependence',
    coverLines: ['The Price of', 'Dependence'],
    subtitle: 'Six investigations into the infrastructure of everyday life',
    description: 'Cash, precise time and a recognised identity. Six investigations into the networks, factories and contracts that keep everyday life working. Free EPUB.',
    lede: 'A banknote changes hands. An antenna brings a time signal into a network. A pack of tablets reaches the pharmacy. This book follows ordinary acts back to the people, factories and contracts that make them possible.',
    coverAlt: 'Cover of The Price of Dependence, a street at dusk above a utility passage',
    panoramaAlt: 'A shop at dusk with a utility passage beneath the street and an electricity substation in the distance',
    locale: 'en-GB',
  },
};

/** @param {'fr' | 'en'} lang */
function edition(lang) {
  const local = copy[lang];
  const prefix = lang === 'fr' ? 'le-prix-de-nos-dependances-' : 'the-price-of-dependence-';
  const base = lang === 'fr' ? '/posts/' : '/en/analysis/';
  const chapters = subjects.map((subject, index) => {
    const [suffix, theme, title, summary, imageAlt] = subject[lang];
    const slug = prefix + suffix;
    return {
      number: index + 1, slug, theme, title, summary, imageAlt,
      route: `${base}${slug}/`,
      image: `/illustrations/news/dependances-${subject.image}-v1.jpg`,
    };
  });
  return {
    ...local,
    lang, chapters,
    date: '2026-12-26',
    modified: '2026-12-26T19:05:00Z',
    figureCount: 12,
    coverWidth: 1024,
    coverHeight: 1536,
    path: `${lang === 'fr' ? '' : '/en'}/publications/${local.directory}/`,
    epub: `/publications/${local.directory}-l0g.epub`,
    cover: `/publications/${local.directory}-cover.jpg`,
    social: `/publications/${local.directory}-og-v1.jpg`,
    panorama: '/publications/dependence-publication-panorama.jpg',
  };
}

export const dependenceEditions = { fr: edition('fr'), en: edition('en') };
