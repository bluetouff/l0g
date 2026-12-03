import type { ReplayChapter, ReplaySource } from './crisis-replay.ts';

export const enronSources: ReplaySource[] = [
  {
    id: 'EN01', issuer: 'Enron Corp. · US Department of Justice archive', published: '2001-10-16',
    title: 'Third-quarter 2001 earnings release',
    url: 'https://www.justice.gov/archive/enron/exhibit/02-21/BBC-0001/Images/4541.001.PDF#page=125',
    scope: {
      fr: 'Page 125 du PDF, communiqué d’Enron reproduit parmi les pièces du procès. Les chiffres sont ceux que la société a annoncés le 16 octobre.',
      en: 'PDF page 125 reproduces Enron’s earnings release among the trial exhibits. The figures are those the company announced on October 16.',
    },
  },
  {
    id: 'EN02', issuer: 'Enron Corp. · SEC EDGAR', published: '2001-11-08',
    title: 'Form 8-K · Related-party transactions and restatement of prior financial statements',
    url: 'https://www.sec.gov/Archives/edgar/data/1024401/000095012901503835/h91831e8-k.txt',
    scope: {
      fr: 'Le tableau de retraitement chiffre la dette de Chewco et de JEDI à réintégrer à chaque clôture. Plus loin, la note (a) du tableau des transactions avec LJM rattache une charge du troisième trimestre au dénouement des véhicules Raptor.',
      en: 'The restatement table gives the Chewco and JEDI debt to be added at each year-end. In a separate table of LJM transactions, footnote (a) identifies a third-quarter charge from unwinding the Raptor vehicles.',
    },
  },
  {
    id: 'EN03', issuer: 'Dynegy Inc. / Enron Corp. · SEC EDGAR', published: '2001-11-09',
    title: 'Dynegy and Enron announce merger agreement',
    url: 'https://www.sec.gov/Archives/edgar/data/1024401/000095012901504015/h92082ex99-1.txt',
    scope: {
      fr: 'Le communiqué conjoint décrit l’accord de fusion, l’investissement immédiat prévu en actions préférentielles et les droits de Dynegy sur une filiale liée au gazoduc Northern Natural Gas.',
      en: 'The joint release sets out the merger terms, the planned immediate preferred-stock investment and Dynegy’s rights over a subsidiary tied to the Northern Natural Gas pipeline.',
    },
  },
  {
    id: 'EN04', issuer: 'Enron Corp. · SEC EDGAR', published: '2001-11-19',
    title: 'Form 10-Q for the quarter ended September 30, 2001',
    url: 'https://www.sec.gov/Archives/edgar/data/1024401/000095012901504218/h92492e10-q.txt',
    scope: {
      fr: 'Les rubriques « Liquidity Actions » et « Credit Lines » précisent les tirages et l’emploi des fonds. Les notes 8 et 9 distinguent les clauses portant sur 3,9 milliards de dollars de financements et le billet de 690 millions.',
      en: 'The liquidity and credit-line sections report drawings and uses of cash. Notes 8 and 9 distinguish the triggers on $3.9 billion of facilities from those on a separate $690 million note.',
    },
  },
  {
    id: 'EN05', issuer: 'Dynegy Inc. · SEC EDGAR', published: '2001-11-28',
    title: 'Dynegy terminates merger with Enron',
    url: 'https://www.sec.gov/Archives/edgar/data/879215/000091205701541263/a2064751zex-99_3.txt',
    scope: {
      fr: 'Dynegy annonce la résiliation et l’exercice de son option sur la société détenant indirectement Northern Natural Gas. Le communiqué donne les motifs invoqués par Dynegy et les conditions dont dépend encore la cession.',
      en: 'Dynegy announces termination and exercise of its option over the indirect owner of Northern Natural Gas. The release gives Dynegy’s grounds and identifies conditions still attached to the transfer.',
    },
  },
  {
    id: 'EN06', issuer: 'Enron Corp. · SEC EDGAR', published: '2001-12-02',
    title: 'Enron files voluntary petitions for Chapter 11 reorganization',
    url: 'https://www.sec.gov/Archives/edgar/data/1024401/000102440101500046/ex-99_1.txt',
    scope: {
      fr: 'Communiqué du dimanche 2 décembre, conservé en annexe d’un 8-K déposé ultérieurement. Enron annonce les requêtes de la société mère et de certaines filiales ainsi que son action contre Dynegy.',
      en: 'Sunday, December 2 release preserved as an exhibit to a later 8-K. Enron announces the parent and certain subsidiaries’ petitions as well as a lawsuit against Dynegy.',
    },
  },
  {
    id: 'EN07', issuer: 'Enron · Special Investigative Committee', published: '2002-02-02',
    title: 'Report of investigation by the Special Investigative Committee of the board of directors',
    url: 'https://www.sec.gov/Archives/edgar/data/1024401/000090951802000089/big.txt',
    scope: {
      fr: 'Rapport Powers daté du 1er février et rendu public le 2 février 2002. La synthèse et les sections II et V examinent Chewco et les Raptors. Le comité du conseil documente aussi les limites de ses entretiens et de son accès aux pièces.',
      en: 'The Powers report is dated February 1 and was released on February 2, 2002. The summary and sections II and V examine Chewco and the Raptors. The board committee describes limits on interviews and access to records.',
    },
  },
  {
    id: 'EN08', issuer: 'US Securities and Exchange Commission', published: '2001-12-12',
    title: 'Recent events relating to Enron Corporation · testimony to the House',
    url: 'https://www.sec.gov/newsroom/speeches-statements/121201tsrkh-testimony-recent-events-relating-enron-corporation',
    scope: {
      fr: 'Robert K. Herdman, chef comptable de la SEC, présente à deux sous-commissions de la Chambre une chronologie des annonces publiques. L’annexe A couvre les comptes d’octobre, les échéances de novembre et le dépôt de bilan.',
      en: 'SEC Chief Accountant Robert K. Herdman testified before two House subcommittees. Appendix A traces the October disclosures, November financing events and the bankruptcy filing.',
    },
  },
  {
    id: 'EN09', issuer: 'Enron Corp. · SEC EDGAR', published: '2002-02-02',
    title: 'Enron Special Committee completes investigation and issues report',
    url: 'https://www.sec.gov/Archives/edgar/data/1024401/000090951802000089/feb2pressrelease.txt',
    scope: {
      fr: 'Le communiqué du 2 février date la remise du rapport au conseil et indique que le texte intégral est accessible sur le site du tribunal des faillites de New York.',
      en: 'The February 2 release dates delivery to the board and announces that the full report is available on the New York bankruptcy court’s website.',
    },
  },
];

export const enronChapters: ReplayChapter[] = [
  {
    id: 'resultats', date: '2001-10-16', phase: 'shock', source: 'EN01', retrospectiveSource: 'EN08',
    mapNote: { fr: 'Le communiqué mentionne la clôture de montages financiers parmi les charges du trimestre, sans nommer les véhicules.', en: 'Enron includes the unwinding of financing arrangements in its quarterly charges. The release leaves the vehicles unnamed.' },
    short: { fr: 'La perte', en: 'The loss' },
    title: { fr: 'Enron publie une perte trimestrielle de 618 millions de dollars', en: 'Enron reports a $618 million quarterly loss' },
    text: {
      fr: 'Le communiqué met en avant 393 millions de dollars de bénéfice que la direction qualifie de récurrent. Après prise en compte de 1,01 milliard de dollars de charges après impôts, le groupe annonce une perte nette pour le trimestre.',
      en: 'Management leads with $393 million of what it calls recurring earnings. Once the quarter’s $1.01 billion in after-tax charges is included, Enron reports a net loss.',
    },
    fact: { value: { fr: '618 M$', en: '$618m' }, label: { fr: 'Perte nette annoncée pour le troisième trimestre 2001', en: 'Net loss first reported for the third quarter of 2001' } },
    retrospective: {
      fr: 'La SEC reviendra sur une autre annonce faite le même jour aux analystes. Enron avait réduit ses capitaux propres de 1,2 milliard de dollars et expliquera ensuite que cette écriture corrigeait des erreurs comptables.',
      en: 'The SEC later reviewed a separate disclosure on that day’s analyst call. Enron had cut shareholders’ equity by $1.2 billion and subsequently described the adjustment as a correction of accounting errors.',
    },
  },
  {
    id: 'consolidation', date: '2001-11-08', phase: 'shock', source: 'EN02', retrospectiveSource: 'EN07',
    mapNote: { fr: 'Le dépôt distingue la dette de Chewco et de JEDI à intégrer au bilan et la charge liée à la clôture des véhicules Raptor.', en: 'The filing identifies Chewco and JEDI debt that belongs on the balance sheet. It also names the Raptor vehicles in connection with a separate charge.' },
    short: { fr: 'La dette réintégrée', en: 'Debt comes back' },
    title: { fr: 'Enron annonce la réintégration de dettes dans ses comptes', en: 'Enron says it must bring debt back onto its books' },
    text: {
      fr: 'Enron avertit que ses comptes de 1997 à 2000 et des deux premiers trimestres de 2001 doivent être corrigés. Le groupe aurait dû inclure les actifs et les dettes de Chewco et de JEDI dès 1997. Pour la seule clôture de 2000, il estime à 628 millions de dollars le supplément de dette.',
      en: 'Enron tells investors they can no longer rely on its 1997–2000 accounts or those for the first two quarters of 2001. Chewco and JEDI should have been consolidated from 1997. At year-end 2000 alone, Enron estimates this would add $628 million to reported debt.',
    },
    fact: { value: { fr: '+628 M$', en: '+$628m' }, label: { fr: 'Correction estimée de la dette au 31 décembre 2000', en: 'Estimated increase in debt at December 31, 2000' } },
    retrospective: {
      fr: 'Le comité Powers reconstituera le financement de Chewco. Une partie des capitaux présentés comme indépendants bénéficiait de garanties. L’apport extérieur réellement exposé au risque était insuffisant pour garder le véhicule hors bilan.',
      en: 'The Powers committee later traced how Chewco was funded. Part of the purported outside equity was protected, leaving too little independent capital at risk for the vehicle to stay off Enron’s balance sheet.',
    },
  },
  {
    id: 'offre-dynegy', date: '2001-11-09', phase: 'backstop', source: 'EN03', retrospectiveSource: 'EN04',
    mapNote: { fr: 'Dynegy s’engage dans un projet de fusion dont la réalisation reste soumise à conditions.', en: 'Dynegy enters a merger agreement. The deal still has conditions to meet before it can close.' },
    short: { fr: 'L’offre de Dynegy', en: 'Dynegy’s offer' },
    title: { fr: 'Dynegy propose du capital avant la fusion', en: 'Dynegy offers cash ahead of the merger' },
    text: {
      fr: 'Les deux négociants signent un accord de fusion. En attendant sa réalisation, Dynegy prévoit d’investir 1,5 milliard de dollars dans une filiale d’Enron. En échange, il recevra des actions préférentielles et une option lui permettant de prendre le contrôle du gazoduc Northern Natural Gas si le rapprochement échoue.',
      en: 'The energy traders sign a merger agreement. To provide cash before closing, Dynegy plans to invest $1.5 billion in an Enron subsidiary. In return it will receive preferred shares and an option to take control of the Northern Natural Gas pipeline if the merger falls through.',
    },
    fact: { value: { fr: '1,5 Md$', en: '$1.5bn' }, label: { fr: 'Apport immédiat annoncé par Dynegy', en: 'Immediate equity investment announced by Dynegy' } },
    retrospective: {
      fr: 'Dans son dépôt du 19 novembre, Enron comptera l’apport de Dynegy parmi les entrées de trésorerie intervenues depuis la clôture du trimestre.',
      en: 'In its November 19 filing, Enron lists Dynegy’s investment among the cash it received after quarter-end.',
    },
  },
  {
    id: 'liquidite', date: '2001-11-19', phase: 'shock', source: 'EN04', retrospectiveSource: 'EN08',
    mapNote: { fr: 'Les prêteurs accordent ce jour une nouvelle ligne garantie de 450 millions de dollars. Les 3,9 milliards soumis à des seuils contractuels relèvent d’autres financements.', en: 'A new $450 million secured bank line closes that day. The $3.9 billion subject to rating and share-price triggers relates to other facilities.' },
    short: { fr: 'Les échéances', en: 'Debt triggers' },
    title: { fr: 'La note de crédit et le cours de l’action conditionnent les échéances', en: 'Credit ratings and the share price can bring debt due early' },
    text: {
      fr: 'Enron dit avoir tiré environ 3 milliards de dollars sur ses lignes bancaires, notamment pour rembourser 1,9 milliard de billets de trésorerie. D’autres financements dépendent de deux seuils. Si la note du groupe passe en catégorie spéculative et si l’action cote sous le prix prévu au contrat, Enron pourrait devoir les rembourser, les refinancer ou déposer des espèces en garantie.',
      en: 'Enron says it drew about $3 billion on bank lines, partly to repay $1.9 billion of commercial paper. Other facilities have two triggers. If Enron loses its investment-grade rating and its shares trade below the contractual threshold, it may need to repay or refinance the debt, or post cash as collateral.',
    },
    fact: { value: { fr: '3,9 Md$', en: '$3.9bn' }, label: { fr: 'Financements visés par la double condition de note et de cours', en: 'Facilities subject to the combined rating and share-price triggers' } },
    retrospective: {
      fr: 'La SEC distinguera un autre billet, de 690 millions de dollars, déjà touché par une dégradation antérieure. Le rapport trimestriel prévoyait qu’il pourrait devenir exigible le 27 novembre faute de garantie ou d’accord avec les prêteurs.',
      en: 'The SEC later singled out a separate $690 million note affected by an earlier downgrade. The quarterly filing had warned it could become payable on demand on November 27 unless Enron posted collateral or reached a deal with lenders.',
    },
  },
  {
    id: 'rupture', date: '2001-11-28', phase: 'shock', source: 'EN05', retrospectiveSource: 'EN08',
    mapNote: { fr: 'Le lien de fusion disparaît. Dynegy fait valoir séparément ses droits sur Northern Natural Gas.', en: 'The merger link ends. Dynegy separately asserts its rights over Northern Natural Gas.' },
    short: { fr: 'La rupture', en: 'The deal breaks' },
    title: { fr: 'Dynegy résilie la fusion et exerce son option', en: 'Dynegy cancels the merger and exercises its option' },
    text: {
      fr: 'Dynegy annonce la fin de l’accord du 9 novembre et invoque des manquements d’Enron. Il exerce l’option sur la société qui détient indirectement Northern Natural Gas. La cession reste soumise à des conditions, mais le projet de reprise de l’ensemble d’Enron s’arrête.',
      en: 'Dynegy terminates the November 9 agreement, citing alleged breaches by Enron. It exercises its option over the indirect owner of Northern Natural Gas. The transfer still faces closing conditions, and the proposed acquisition of Enron as a whole is over.',
    },
    fact: { value: { fr: 'Option', en: 'Option' }, label: { fr: 'Droit exercé sur la société détenant Northern Natural Gas', en: 'Right exercised over the owner of Northern Natural Gas' } },
    retrospective: {
      fr: 'Devant le Congrès, la SEC replacera la rupture dans la journée du 28 novembre. Plusieurs agences venaient d’abaisser la dette à long terme d’Enron en catégorie spéculative.',
      en: 'In testimony to Congress, the SEC later placed the termination shortly after several agencies cut Enron’s long-term debt below investment grade that day.',
    },
  },
  {
    id: 'chapitre-11', date: '2001-12-02', phase: 'exit', source: 'EN06', retrospectiveSource: 'EN08',
    mapNote: { fr: 'La protection judiciaire concerne Enron et certaines filiales. Le communiqué décrit encore des négociations pour financer le négoce.', en: 'Enron and certain subsidiaries seek court protection. Discussions about backing the trading business are still underway.' },
    short: { fr: 'Le chapitre 11', en: 'Chapter 11' },
    title: { fr: 'Enron se place sous la protection du tribunal de New York', en: 'Enron files for bankruptcy protection in New York' },
    text: {
      fr: 'Enron et certaines de ses filiales demandent leur réorganisation sous le chapitre 11 devant le tribunal fédéral des faillites du district sud de New York. Le négociant cherche encore auprès d’établissements financiers le soutien nécessaire à la poursuite de son activité de gros en Amérique du Nord.',
      en: 'Enron and certain subsidiaries file for Chapter 11 reorganization in the US Bankruptcy Court for the Southern District of New York. Enron is still seeking financial backing to keep its North American wholesale energy business operating.',
    },
    fact: { value: { fr: 'Chapitre 11', en: 'Chapter 11' }, label: { fr: 'Procédure de réorganisation ouverte le 2 décembre 2001', en: 'Reorganization proceedings opened on December 2, 2001' } },
    retrospective: {
      fr: 'Enron engage aussi une action contre Dynegy. Les dommages et intérêts réclamés sont alors une prétention en justice. Les sommes que les créanciers pourront recouvrer restent à déterminer.',
      en: 'Enron also sues Dynegy. The damages Enron seeks are a legal claim at this stage. Creditors’ eventual recoveries have yet to be determined.',
    },
  },
  {
    id: 'rapport-powers', date: '2002-02-02', phase: 'diagnosis', source: 'EN07', retrospectiveSource: 'EN09',
    mapNote: { fr: 'Le rapport rattache 544 millions de dollars de charges après impôts au dénouement des Raptors. Ce montant est compris dans les charges annoncées en octobre.', en: 'The committee traces $544 million of after-tax charges to the Raptor unwind, part of the charges reported in October.' },
    short: { fr: 'Le rapport Powers', en: 'The Powers report' },
    title: { fr: 'Les actions d’Enron finançaient sa propre couverture', en: 'Enron shares backed its own hedges' },
    text: {
      fr: 'Le comité d’enquête du conseil explique comment les véhicules Raptor devaient indemniser Enron si certains investissements perdaient de la valeur. Trois des quatre dépendaient d’actions Enron ou de droits à en recevoir. À mesure que l’action baissait, ces véhicules perdaient les moyens d’honorer leur promesse.',
      en: 'The board’s investigative committee explains how the Raptor vehicles were meant to compensate Enron when certain investments fell in value. Three of the four depended on Enron shares or rights to receive them. As the shares fell, so did the vehicles’ ability to pay.',
    },
    fact: { value: { fr: '3 sur 4', en: '3 of 4' }, label: { fr: 'Véhicules Raptor dont la capacité de couverture reposait sur le titre Enron', en: 'Raptor vehicles whose ability to pay depended on Enron stock' } },
    retrospective: {
      fr: 'Le document porte la date du 1er février. Le lendemain, Enron annonce sa remise au conseil et sa publication sur le site du tribunal. C’est à cette date que les lecteurs peuvent consulter la reconstitution du comité.',
      en: 'The report is dated February 1. The next day, Enron announces delivery to the board and publication on the bankruptcy court’s website, making the committee’s reconstruction available to readers.',
    },
  },
];

export const enronActors = [
  {
    id: 'enron', source: 'EN04',
    role: { fr: 'Négociant en énergie', en: 'Energy trader' },
    label: { fr: 'Enron', en: 'Enron' },
    description: { fr: 'lève des fonds à court terme et doit aussi pouvoir fournir des garanties à ses partenaires de négoce.', en: 'raises short-term funds and must be able to post collateral with its trading partners.' },
  },
  {
    id: 'vehicles', source: 'EN07',
    role: { fr: 'Entités liées', en: 'Related entities' },
    label: { fr: 'Chewco et Raptors', en: 'Chewco and Raptors' },
    description: { fr: 'jouent des rôles distincts. Chewco détient une participation dans JEDI. Les Raptors promettent à Enron de compenser la baisse de certains placements.', en: 'serve different purposes. Chewco holds an interest in JEDI. The Raptors promise to cover declines in the value of selected Enron investments.' },
  },
  {
    id: 'lenders', source: 'EN04',
    role: { fr: 'Financement', en: 'Funding' },
    label: { fr: 'Les banques', en: 'Banks' },
    description: { fr: 'fournissent les lignes de crédit sur lesquelles Enron tire pour rembourser ses billets de trésorerie. D’autres financements comportent des protections liées à sa note et au cours de l’action.', en: 'provide the credit lines Enron draws on to retire commercial paper. Other financing agreements include protections tied to Enron’s credit rating and share price.' },
  },
  {
    id: 'dynegy', source: 'EN03',
    role: { fr: 'Acquéreur pressenti', en: 'Prospective buyer' },
    label: { fr: 'Dynegy', en: 'Dynegy' },
    description: { fr: 'propose une fusion et un apport immédiat. Les droits obtenus en contrepartie de cet apport portent sur la filiale liée à Northern Natural Gas.', en: 'proposes a merger and an immediate investment. The rights attached to that investment concern the subsidiary tied to Northern Natural Gas.' },
  },
];
