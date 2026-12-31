const subjects = [
  {
    image: '/illustrations/news/braquer-cuba-sherritt-gillon-v1.jpg',
    fr: ["braquer-cuba-sherritt-gillon-capital", "Braquer Cuba (1). Gillon vise 55 % de Sherritt. Pour combien de temps ?", "Le nickel", "Gillon, le candidat à la majorité", "Un investisseur texan vise 55 % du groupe canadien Sherritt. Ses créanciers ont négocié une clause qui pourrait changer la donne.", "Une salle de conseil surplombe la mine de Moa."],
    en: ["cuba-sherritt-gillon-capital-board-seat", "The Cuba Grab, Part 1. How long could Gillon hold 55% of Sherritt?", "Nickel", "Gillon’s bid for control", "A Texas investor wants 55% of Canada’s Sherritt. A clause secured by the company’s creditors could put that majority out of reach.", "A boardroom overlooking the Moa mine."],
  },
  {
    image: '/illustrations/news/braquer-cuba-moa-bay-v1.jpg',
    fr: ["braquer-cuba-moa-bay-creance-nickel", "Braquer Cuba (2). À Moa, la créance de 1960 voyage avec le combustible", "Le combustible", "Le prix du ravitaillement de Moa", "Pour livrer du combustible à la mine, Sherritt a négocié avec une société américaine qui en a perdu le contrôle en 1960.", "Un navire près de la côte et un document scellé."],
    en: ["cuba-moa-bay-nickel-claim", "The Cuba Grab, Part 2. A 1960 nickel claim holds sway over fuel shipments", "Fuel", "Permission to supply Moa", "To get fuel to the mine, Sherritt struck a deal with the US company that lost control of it in 1960.", "A ship off the Cuban coast and a document bearing a seal."],
  },
  {
    image: '/illustrations/news/braquer-cuba-marque-trump-v1.jpg',
    fr: ["braquer-cuba-marque-trump-trois-dates", "Braquer Cuba (3). La seconde vie de la marque TRUMP à Washington", "Le nom du président", "Les trois dates de la marque TRUMP", "La fiche cubaine publiée par l’OMPI et les déclarations financières du président américain racontent deux histoires différentes.", "Un tampon et la marque TRUMP devant le Capitole de La Havane."],
    en: ["cuba-trump-trademark-three-dates", "The Cuba Grab, Part 3. The second life of Trump’s Cuban trademark", "The president’s name", "Three dates for the Trump trademark", "The Cuban record and the US president’s financial disclosures disagree on when the trademark lapsed.", "A stamp reading TRUMP against the Havana skyline."],
  },
  {
    image: '/illustrations/news/braquer-cuba-bourse-havane-v1.jpg',
    fr: ["braquer-cuba-bourse-havane-miami", "Braquer Cuba (4). À Miami, on parlait déjà de céder le nom de la Bourse de La Havane", "La Bourse", "À Miami, une marque pour la future Bourse ?", "Le président d’une chambre de commerce envisage de céder le nom à des investisseurs. Sa demande de marque a essuyé un premier refus.", "La façade miniature d’une Bourse entre La Havane et Miami."],
    en: ["cuba-havana-stock-exchange-miami", "The Cuba Grab, Part 4. In Miami, talk of handing over the name of Havana’s future stock exchange", "The exchange", "A name for a future stock exchange", "A business leader in Miami is already talking about handing a trademark to investors for a stock exchange that has yet to open.", "A model stock exchange between Havana and Miami."],
  },
  {
    image: '/illustrations/news/braquer-cuba-havana-docks-v1.jpg',
    fr: ["braquer-cuba-havana-docks-telephone", "Braquer Cuba (5). Les 8,8 millions de dollars de téléphone dans la facture des croisiéristes", "Le port", "Le téléphone dans la facture des croisiéristes", "Une société exploitait trois quais et possédait mille actions dans le téléphone cubain. Les juges ont dû se pencher sur les escales de quatre compagnies.", "Un téléphone rouge face à un paquebot dans le port de La Havane."],
    en: ["cuba-havana-docks-telephone-shares", "The Cuba Grab, Part 5. Four cruise lines and an $8.8 million phone bill", "The port", "A phone bill for four cruise lines", "A company that ran three piers also owned a thousand shares in Cuba’s telephone company. Both assets went into the bill for ships that docked in Havana.", "A red telephone and a cruise ship in Havana harbour."],
  },
  {
    image: '/illustrations/news/braquer-cuba-energas-v1.jpg',
    fr: ["braquer-cuba-energas-yacht-club", "Braquer Cuba (6). Le yacht-club dans la facture d’électricité de La Havane", "L’électricité", "Deux actions au yacht-club", "Dans les comptes d’une compagnie d’électricité, la valeur de deux actions d’un club de La Havane varie en dix pages. Un terrain réserve une autre surprise.", "Un voilier au coucher du soleil, à proximité de lignes électriques."],
    en: ["cuba-energas-yacht-club-shares", "The Cuba Grab, Part 6. A Havana yacht club turns up on Cuba’s electricity bill", "Electricity", "Two shares in a yacht club", "The value of an electric utility’s stake in a Havana club changes in the space of ten pages. A plot of land raises a bigger question.", "A sailboat at sunset with power lines along the shore."],
  },
  {
    image: '/illustrations/news/braquer-cuba-chase-v1.jpg',
    fr: ["braquer-cuba-chase-banque-millions", "Braquer Cuba (7). L’argent cubain était déjà dans les coffres de Chase", "La banque", "Les dollars restés chez Chase", "La banque américaine a perdu ses quatre agences cubaines. Elle a aussi pu garder des millions de dollars. Qui en a tenu compte ?", "Un coffre de banque ouvert sur La Havane."],
    en: ["cuba-chase-bank-millions-setoff", "The Cuba Grab, Part 7. Chase already had Cuba’s money in its vaults", "Banking", "The money Chase kept", "Chase lost four Cuban branches but got to keep millions of dollars. Who deducted the money from the bank’s losses?", "An open bank vault overlooking Havana."],
  },
  {
    image: '/illustrations/news/braquer-cuba-bouygues-amstar-v1.jpg',
    fr: ["braquer-cuba-bouygues-amstar", "Braquer Cuba (8). Bouygues et les 24 locomotives du sucrier américain", "Le sucre", "Bouygues et les 24 locomotives d’Amstar", "Trois sociétés du groupe Bouygues sont poursuivies pour des hôtels. Une société américaine demande au juge de compter aussi les voies ferrées et les wagons.", "Un train de canne à sucre passe devant un hôtel en bord de mer."],
    en: ["cuba-bouygues-amstar-sugar-claim", "The Cuba Grab, Part 8. How 24 locomotives made it into a lawsuit against Bouygues", "Sugar", "Bouygues and Amstar’s 24 locomotives", "Three Bouygues companies face a lawsuit over hotels. An American claimant wants the court to count the railway and its freight cars too.", "A cane train passes a hotel on the coast."],
  },
];

const copy = {
  fr: {
    directory: "braquer-cuba",
    title: "Braquer Cuba",
    titleLead: "Braquer",
    titleAccent: "Cuba",
    coverLines: [
      "Braquer",
      "Cuba"
    ],
    subtitle: "De la mine de Moa aux tribunaux de Floride",
    description: "Huit enquêtes sur les fortunes que les nationalisations cubaines ont laissées en jeu. Du nickel de Moa aux chantiers hôteliers de Cayo Cruz, qui peut réclamer quoi, et à qui ?",
    lede: "Trois sociétés du groupe Bouygues sont poursuivies en Floride pour des hôtels à Cuba. Dans la facture que leur présente une société américaine, on trouve 24 locomotives et 832 wagons à canne à sucre. Pour comprendre comment ce train est arrivé au tribunal, il faut remonter à l’été 1960.",
    coverAlt: "Braquer Cuba. Une main soulève un titre scellé sous le front de mer de La Havane.",
    panoramaAlt: "Un train chargé de canne à sucre longe la mer au-dessus d’un titre de propriété illustré.",
    locale: "fr-FR"
  },
  en: {
    directory: "the-cuba-grab",
    title: "The Cuba Grab",
    titleLead: "The Cuba",
    titleAccent: "Grab",
    coverLines: [
      "The Cuba",
      "Grab"
    ],
    subtitle: "From the Moa mine to the courts of Florida",
    description: "Eight investigations into the fortunes still at stake after Cuba’s nationalisations. From the nickel mine at Moa to hotel construction on Cayo Cruz, who can claim what, and from whom?",
    lede: "Three companies in the French construction group Bouygues are being sued in Florida over hotels in Cuba. The US company bringing the case wants damages that cover 24 locomotives and 832 sugar cane cars. The trail that brought a railway into a Miami courtroom starts in the summer of 1960.",
    coverAlt: "The Cuba Grab. A hand lifts a document with a wax seal beneath the Havana waterfront.",
    panoramaAlt: "A train laden with sugar cane runs along the coast above an illustrated property deed.",
    locale: "en-GB"
  }
};

/** @param {'fr' | 'en'} lang */
function edition(lang) {
  const local = copy[lang];
  const base = lang === 'fr' ? '/posts/' : '/en/analysis/';
  const chapters = subjects.map((subject, index) => {
    const [slug, articleTitle, theme, title, summary, imageAlt] = subject[lang];
    return {
      number: index + 1, slug, articleTitle, theme, title, summary, imageAlt,
      route: `${base}${slug}/`,
      image: subject.image,
      thumbnail: `/publications/cuba-grab-chapter-${index + 1}.webp`,
    };
  });
  return {
    ...local,
    lang, chapters,
    date: '2026-12-31',
    modified: '2026-12-31T10:42:00Z',
    figureCount: 19,
    coverWidth: 1024,
    coverHeight: 1536,
    path: `${lang === 'fr' ? '' : '/en'}/publications/${local.directory}/`,
    epub: `/publications/${local.directory}-l0g.epub`,
    cover: `/publications/${local.directory}-cover.jpg`,
    social: `/publications/${local.directory}-og-v1.jpg`,
    panorama: '/publications/cuba-grab-publication-panorama.jpg',
  };
}

export const cubaGrabEditions = { fr: edition('fr'), en: edition('en') };
