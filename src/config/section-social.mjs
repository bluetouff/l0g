// Exact routes only. Article, guide and dossier pages keep their own artwork.
const sections = new Map([
  ['/atlas/', {
    image: '/og/rubriques/atlas-fr-62df991bf1.jpg',
    alt: 'Les Atlas financiers · l0g. Serveurs, prêts, pétrole et contrats publics reliés sur une carte.',
  }],
  ['/atlas/beneficiaires/', {
    image: '/og/rubriques/atlas-beneficiaires-fr-4727f15a2f.jpg',
    alt: 'Marchés publics · Atlas l0g. Bâtiment public et document signé.',
  }],
  ['/atlas/credit-prive/', {
    image: '/og/rubriques/atlas-credit-prive-fr-c43354f1d9.jpg',
    alt: 'Crédit privé · Atlas l0g. Liasse de contrats au milieu de piles de pièces.',
  }],
  ['/atlas/financement-ia/', {
    image: '/og/rubriques/atlas-financement-ia-fr-439d1907bf.jpg',
    alt: 'Financement de l’IA · Atlas l0g. Serveurs reliés à une puce.',
  }],
  ['/atlas/petrole/', {
    image: '/og/rubriques/atlas-petrole-fr-4647720ff4.jpg',
    alt: 'Financement du pétrole · Atlas l0g. Pompe à pétrole et barils.',
  }],
  ['/dashboards/', {
    image: '/og/rubriques/dashboards-fr-e184d915d6.jpg',
    alt: 'Tableaux de bord · l0g. Écran de suivi avec cadran et signal.',
  }],
  ['/demarrer/', {
    image: '/og/rubriques/demarrer-fr-a588706400.jpg',
    alt: 'Démarrer sur l0g · l0g. Boussole avec aiguille et graduations.',
  }],
  ['/donnees/', {
    image: '/og/rubriques/donnees-fr-c280cafe85.jpg',
    alt: 'Données publiques · l0g. Trois disques de stockage superposés.',
  }],
  ['/en/atlas/', {
    image: '/og/rubriques/atlas-en-4174a9ca2b.jpg',
    alt: 'Financial atlases · l0g. Servers, loans, oil and public contracts on a single map.',
  }],
  ['/en/atlas/ai-financing/', {
    image: '/og/rubriques/atlas-financement-ia-en-24e9291a3e.jpg',
    alt: 'AI financing · l0g Atlas. Server racks connected to a chip.',
  }],
  ['/en/atlas/beneficiaries/', {
    image: '/og/rubriques/atlas-beneficiaires-en-2ae6eac63b.jpg',
    alt: 'Public contracts · l0g Atlas. A public building and a signed document.',
  }],
  ['/en/atlas/oil-financing/', {
    image: '/og/rubriques/atlas-petrole-en-b01ffa5e12.jpg',
    alt: 'Oil financing · l0g Atlas. An oil pumpjack and barrels.',
  }],
  ['/en/atlas/private-credit/', {
    image: '/og/rubriques/atlas-credit-prive-en-74da0d517e.jpg',
    alt: 'Private credit · l0g Atlas. A stack of contracts surrounded by coins.',
  }],
  ['/en/dashboards/', {
    image: '/og/rubriques/dashboards-en-6305714a78.jpg',
    alt: 'Dashboards · l0g. A dashboard with a dial and a pulse.',
  }],
  ['/en/data/', {
    image: '/og/rubriques/donnees-en-e520da636d.jpg',
    alt: 'Public data · l0g. Three stacked storage disks.',
  }],
  ['/en/glossary/', {
    image: '/og/rubriques/glossaire-en-f66c942cf1.jpg',
    alt: 'Glossary · l0g. A set of A to Z dictionaries.',
  }],
  ['/en/guides/', {
    image: '/og/rubriques/guides-en-6adc3a1f78.jpg',
    alt: 'Guides · l0g. An open book with a compass rose and bookmark.',
  }],
  ['/en/methodology/', {
    image: '/og/rubriques/methodologie-en-48044b07f7.jpg',
    alt: 'Methodology · l0g. A pair of dividers on a graduated dial.',
  }],
  ['/en/series/', {
    image: '/og/rubriques/series-en-8e67304200.jpg',
    alt: 'Risk indicators · l0g. A stylised pulse on a monitor.',
  }],
  ['/en/sources/', {
    image: '/og/rubriques/sources-en-76b03d72de.jpg',
    alt: 'Primary sources · l0g. A magnifying glass over a document.',
  }],
  ['/en/start/', {
    image: '/og/rubriques/demarrer-en-3a4531dd7d.jpg',
    alt: 'Getting started · l0g. Compass with a needle and dial.',
  }],
  ['/en/subjects/', {
    image: '/og/rubriques/sujets-en-3f2e183d23.jpg',
    alt: 'Topics · l0g. Six points connected to a central hub.',
  }],
  ['/en/tools/', {
    image: '/og/rubriques/outils-en-0bef60125c.jpg',
    alt: 'Interactive tools · l0g. A control panel with three sliders.',
  }],
  ['/glossaire/', {
    image: '/og/rubriques/glossaire-fr-da2758508e.jpg',
    alt: 'Glossaire · l0g. Dictionnaires classés de A à Z.',
  }],
  ['/guides/', {
    image: '/og/rubriques/guides-fr-0b7c0f0662.jpg',
    alt: 'Les guides · l0g. Livre ouvert avec une rose des vents et un marque-page.',
  }],
  ['/methodologie/', {
    image: '/og/rubriques/methodologie-fr-b7fcd95dd9.jpg',
    alt: 'Méthodologie · l0g. Compas de précision sur un cadran gradué.',
  }],
  ['/outils/', {
    image: '/og/rubriques/outils-fr-961eb19997.jpg',
    alt: 'Outils interactifs · l0g. Console de réglage à trois curseurs.',
  }],
  ['/series/', {
    image: '/og/rubriques/series-fr-561d52cabb.jpg',
    alt: 'Séries de risque · l0g. Écran avec une impulsion stylisée.',
  }],
  ['/sources/', {
    image: '/og/rubriques/sources-fr-3c6b154b19.jpg',
    alt: 'Sources primaires · l0g. Loupe sur un document.',
  }],
  ['/sujets/', {
    image: '/og/rubriques/sujets-fr-d822b962e4.jpg',
    alt: 'Les sujets · l0g. Six points reliés à un même centre.',
  }],
]);

/** @param {string} pathname */
export function getSectionSocial(pathname) {
  return sections.get(pathname);
}
