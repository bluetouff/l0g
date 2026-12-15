const chapters = [
  {
    "image": "/illustrations/news/heritiers-ia-anthropic-2026-12-15.jpg",
    "fr": {
      "slug": "anthropic-dette-controle-puces",
      "title": "Anthropic et la bataille pour les machines de Claude",
      "summary": "Anthropic a prévu le cas où un rival achèterait sa dette pour peser sur son avenir. Un précédent américain explique cette méfiance."
    },
    "en": {
      "slug": "anthropic-debt-control-chips",
      "title": "Who holds the keys to Claude’s computers?",
      "summary": "Anthropic has a plan for a rival buying up its debt to get a say in its future. A US court case helps explain why."
    }
  },
  {
    "image": "/illustrations/news/heritiers-ia-openai-ohio-2026-12-15.jpg",
    "fr": {
      "slug": "openai-nvidia-baux-ohio",
      "title": "OpenAI, Nvidia et les clés du centre de données de Piketon",
      "summary": "Dans une ville de l’Ohio, on attend des emplois. Dans les baux du futur centre de données, Nvidia a déjà négocié les conditions auxquelles le groupe pourrait prendre la suite."
    },
    "en": {
      "slug": "openai-nvidia-ohio-leases",
      "title": "OpenAI, Nvidia and the keys to an Ohio data center",
      "summary": "An Ohio town is counting on jobs. In the fine print of the data center leases, Nvidia has negotiated a way to step in."
    }
  },
  {
    "image": "/illustrations/news/heritiers-ia-balance-2026-12-15.jpg",
    "fr": {
      "slug": "openai-anthropic-faillite",
      "title": "Qui gagnerait à la faillite d’OpenAI ou d’Anthropic ?",
      "summary": "Une banque peut toucher une indemnité si son client fait faillite. Chez Anthropic, une clause encadre le droit des prêteurs à prendre ce pari."
    },
    "en": {
      "slug": "openai-anthropic-bankruptcy",
      "title": "Who would profit if OpenAI or Anthropic went bankrupt?",
      "summary": "A bank can collect a payout if its borrower goes bankrupt. One clause in Anthropic’s loan agreement puts limits on that bet."
    }
  }
];

const shared = {
  key: 'ai-heirs',
  date: '2026-12-15',
  modified: '2026-12-15T22:24:00Z',
  documentationDate: '2026-12-15',
  coverWidth: 1024,
  coverHeight: 1536,
  figureCount: 9,
  sourceCount: 65,
  theme: 'dark',
  panorama: '/publications/ai-heirs-publication-panorama.jpg',
};

/**
 * @param {'fr' | 'en'} lang
 * @param {string} directory
 * @param {{ title: string, subtitle: string, description: string, coverAlt: string, lede: string, summary: string }} copy
 */
function edition(lang, directory, copy) {
  const english = lang === 'en';
  return {
    ...shared,
    ...copy,
    lang,
    locale: english ? 'en-GB' : 'fr-FR',
    directory,
    path: `${english ? '/en' : ''}/publications/${directory}/`,
    epub: `/publications/${directory}-l0g.epub`,
    cover: `/publications/${directory}-cover.jpg`,
    social: `/publications/${directory}-og-v1.jpg`,
    chapters: chapters.map((pair, index) => ({
      ...pair[lang],
      image: pair.image,
      number: index + 1,
      sourceSlug: pair.fr.slug,
      route: `${english ? '/en/analysis' : '/posts'}/${pair[lang].slug}/`,
      chapter: `ch00${index + 2}.xhtml`,
    })),
  };
}

export const aiHeirsEditions = {
  fr: edition('fr', 'les-heritiers-de-l-ia', {
    title: 'Les héritiers de l’IA',
    subtitle: 'Qui profiterait de la chute d’OpenAI ou d’Anthropic ?',
    description: 'Si OpenAI ou Anthropic faisait faillite, qui garderait les serveurs et qui perdrait un gros client ? Trois enquêtes réunies en un EPUB gratuit.',
    coverAlt: 'Les héritiers de l’IA. Une immense clé de cuivre suspendue entre deux rangées de serveurs.',
    lede: 'En novembre 2023, des centaines de salariés d’OpenAI menacent de démissionner. Dans leur lettre au conseil d’administration, ils racontent que Microsoft leur a promis une place à tous. En quelques jours, le créateur de ChatGPT risque de perdre une grande partie de son équipe. Que resterait-il à vendre si elle se retrouvait un jour à court d’argent ?',
    summary: 'Pour le découvrir, il faut entrer dans un centre de données et imaginer le jour du déménagement. Le propriétaire du bâtiment verra peut-être les serveurs partir en camion. Le fournisseur de puces pourrait se retrouver à payer le loyer. Et à la table où se négocie le sauvetage, une banque pourrait avoir intérêt à dire non.',
  }),
  en: edition('en', 'the-heirs-to-ai', {
    title: 'The Heirs to AI',
    subtitle: 'Who would profit if OpenAI or Anthropic went under?',
    description: 'If OpenAI or Anthropic went bust, who would keep the servers and who would lose a major customer? Three investigations in one free EPUB.',
    coverAlt: 'The Heirs to AI. A giant copper key hangs between two rows of servers.',
    lede: 'In November 2023, hundreds of OpenAI employees threatened to quit. In a letter to the board, they said Microsoft had assured them there was a job for everyone. The company behind ChatGPT almost lost its workforce in the space of a few days. If it ever ran out of cash, how much of the business would be left to sell?',
    summary: 'Picture a data center on moving day. The landlord could watch the servers leave on a truck. The chip supplier might end up paying the rent. And when the lenders sit down to negotiate a rescue, one bank could be better off walking away.',
  }),
};
