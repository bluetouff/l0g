import type { RiskSignalKey } from './risk-signals.ts';

type Reading<Analysis extends string, Guide extends string> = {
  analysis: { href: `${Analysis}${string}/`; label: string };
  guide: { href: `${Guide}${string}/#${string}`; label: string };
};

type SignalReading = {
  fr: Reading<'/posts/', '/guides/'>;
  en: Reading<'/en/analysis/', '/en/guides/'>;
};

// Each chapter links back to the series from the guide itself.
export const signalReading = {
  us: {
    fr: {
      analysis: {
        href: '/posts/banques-regionales-us-liquidite-lcr/',
        label: 'La liquidité des banques régionales américaines',
      },
      guide: {
        href: '/guides/lire-h41-bilan-fed/#une-méthode-de-lecture-reproductible',
        label: 'Retrouver les réserves dans le bilan de la Fed',
      },
    },
    en: {
      analysis: {
        href: '/en/analysis/us-regional-banks-liquidity-lcr/',
        label: 'Liquidity at US regional banks',
      },
      guide: {
        href: '/en/guides/read-h41-fed-balance-sheet/#keep-the-reading-reproducible',
        label: 'Reading bank reserves on the Fed’s balance sheet',
      },
    },
  },
  eu: {
    fr: {
      analysis: {
        href: '/posts/bce-reserves-obligatoires-milliards-banques-clients/',
        label: 'Les réserves obligatoires et les revenus des banques',
      },
      guide: {
        href: '/guides/lire-le-bilan-bce-target2/#relier-les-quantités-aux-taux-de-marché',
        label: 'Du bilan de l’Eurosystème aux taux de marché',
      },
    },
    en: {
      analysis: {
        href: '/en/analysis/ecb-minimum-reserves-banks-customers-income-shift/',
        label: 'How reserve requirements affect bank earnings',
      },
      guide: {
        href: '/en/guides/read-ecb-balance-sheet-target2/#connect-balance-sheet-quantities-with-market-rates',
        label: 'Connecting the Eurosystem balance sheet to market rates',
      },
    },
  },
  yen: {
    fr: {
      analysis: {
        href: '/posts/yen-163412-contrats-vendeurs-avant-choc/',
        label: 'Le yen à la veille du choc, vu depuis le marché à terme',
      },
      guide: {
        href: '/guides/lire-cot-cftc/#lire-un-extrême-de-positionnement',
        label: 'Repérer un positionnement extrême dans le rapport COT',
      },
    },
    en: {
      analysis: {
        href: '/en/analysis/yen-163412-net-short-contracts-before-shock/',
        label: 'Yen futures positioning on the eve of the shock',
      },
      guide: {
        href: '/en/guides/read-cftc-cot-report/#reading-a-positioning-extreme',
        label: 'Spotting a positioning extreme in the COT report',
      },
    },
  },
  energie: {
    fr: {
      analysis: {
        href: '/posts/cushing-le-terminal-qui-fixe-le-prix-du-petrole-americain/',
        label: 'Pourquoi les stocks de Cushing comptent pour le prix du baril',
      },
      guide: {
        href: '/guides/lire-le-marche-petrolier/#les-stocks-amortisseur-et-signal',
        label: 'Lire les variations des stocks de brut',
      },
    },
    en: {
      analysis: {
        href: '/en/analysis/cushing-the-terminal-that-sets-wti/',
        label: 'Why inventories at Cushing matter for US oil prices',
      },
      guide: {
        href: '/en/guides/read-oil-market/#inventories-cushion-and-signal',
        label: 'Interpreting changes in crude inventories',
      },
    },
  },
  debt: {
    fr: {
      analysis: {
        href: '/posts/dette-americaine-sept-ans-reouvertures-liquidite/',
        label: 'Une même obligation du Trésor vendue en trois fois',
      },
      guide: {
        href: '/guides/lire-le-marche-des-treasuries/#les-thermomètres-de-stress',
        label: 'Repérer les signes de tension sur les Treasuries',
      },
    },
    en: {
      analysis: {
        href: '/en/analysis/us-treasury-seven-year-reopenings-liquidity/',
        label: 'How the Treasury sold one seven-year note at three auctions',
      },
      guide: {
        href: '/en/guides/read-us-treasuries-market/#stress-thermometers',
        label: 'Tracking stress in the Treasury market',
      },
    },
  },
} satisfies Record<RiskSignalKey, SignalReading>;
