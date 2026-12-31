---
title: "Lire le H.4.1 : le bilan de la Fed, ligne par ligne"
description: "Actif, réserves bancaires, compte du Trésor, reverse repos et pertes : une méthode pour lire le bilan de la Fed, avec un exemple chiffré et deux schémas."
pubDate: 2026-06-28T17:30:00+02:00
updatedDate: 2026-11-11T12:00:00+01:00
tags: ["macro", "banques centrales", "liquidité", "méthodologie"]
category: fed
summary: "Le H.4.1 publie les comptes des douze banques de réserve fédérale. Le tableau 5 présente leur bilan consolidé du mercredi ; le tableau 1 rapproche les facteurs affectant les réserves, en moyennes hebdomadaires et en niveaux du mercredi. Une lecture rigoureuse distingue les deux conventions, reconstitue l'identité actif = passif + capital, puis rapproche les mouvements des instructions de politique monétaire."
draft: false
---

Un bilan de banque centrale relie les actifs qu'elle détient aux formes de monnaie et aux autres engagements émis en contrepartie. Pour la Réserve fédérale américaine, le document de départ est le **H.4.1**, publié en principe le jeudi à **16 h 30, heure de New York**, avec les aménagements indiqués dans le [calendrier officiel](https://www.federalreserve.gov/releases/h41/).

Les réserves des banques sont une dette de la Fed envers ces établissements. Elles ne représentent ni leurs fonds propres, ni les dépôts des ménages. Leur montant peut augmenter alors que le portefeuille de titres diminue, si d'autres postes du passif se contractent davantage. Le [guide officiel de la Fed](https://www.federalreserve.gov/monetarypolicy/bst_fedsbalancesheet.htm) explique cette architecture.

**Point de contrôle au 11 novembre 2026 :** l'exemple utilise le [relevé du 5 novembre](https://www.federalreserve.gov/releases/h41/20261105/), consacré notamment aux niveaux du mercredi 4 novembre. C'est le dernier relevé recensé dans le calendrier lors de cette révision. Les chiffres restent attachés à cette date et ne constituent pas un compteur en temps réel.

## Trouver le bon tableau et la bonne colonne

Le H.4.1 consolide les comptes des **douze banques de réserve**, avec élimination des opérations internes. Le [descriptif de la publication](https://www.federalreserve.gov/releases/h41/about.htm) précise ce périmètre. Le système américain comprend donc lui aussi plusieurs bilans régionaux ; le tableau consolidé évite de compter leurs relations internes comme des créances sur le reste de l'économie.

| Question de lecture | Tableau | Contrôle indispensable |
| --- | --- | --- |
| Quelle est la taille du bilan ? | 5, bilan consolidé | Niveau du mercredi, actif total et passif plus capital. |
| Pourquoi les réserves ont-elles changé ? | 1, facteurs affectant les réserves | Moyenne hebdomadaire ou mercredi ; conserver la même colonne. |
| Quelles échéances restent en portefeuille ? | 2, distribution des maturités | Échéance résiduelle et convention de valorisation. |
| Quels titres sont conservés pour des clients ? | 1A, postes pour mémoire | Distinguer la conservation des actifs propres. |
| Comment les comptes se répartissent-ils entre régions ? | 6, banques de réserve | Éliminer les relations internes avant d'agréger. |

Le **tableau 1 n'est pas le bilan consolidé**. Il intègre aussi des postes du Trésor qui affectent l'offre de réserves. Son total des facteurs apportant des réserves ne doit donc pas remplacer l'actif total du tableau 5. La [notice de la Fed](https://www.federalreserve.gov/monetarypolicy/bst_fedsbalancesheet.htm) explicite cette différence.

La source est exprimée en **millions de dollars**. Dans ce guide, les montants sont divisés par **1 000** pour obtenir des milliards. Une moyenne quotidienne sur la semaine et une observation du mercredi restent deux mesures différentes après conversion.

## L'actif : titres, prêts et autres créances

Les titres détenus ferme constituent le bloc principal : titres du Trésor, dette d'agences fédérales et **MBS**, titres adossés à des créances hypothécaires garantis par Fannie Mae, Freddie Mac ou Ginnie Mae. La ligne des MBS se réduit notamment lorsque le principal est remboursé. Les notes du [relevé du 5 novembre](https://www.federalreserve.gov/releases/h41/20261105/) décrivent les conventions applicables.

Un **repo**, ou prise en pension du point de vue de la Fed, apporte temporairement des fonds contre des titres avec engagement de dénouement. Il apparaît à l'actif, tout comme les prêts au guichet de l'escompte. Les swaps de liquidité avec des banques centrales étrangères figurent sur une autre ligne. Achat durable d'un titre, financement garanti à court terme et apport de dollars à une banque centrale partenaire répondent à des mécanismes différents. La [New York Fed détaille les pensions](https://www.newyorkfed.org/markets/domestic-market-operations/monetary-policy-implementation/repo-reverse-repo-agreements).

Les **primes et décotes non amorties** correspondent à la part de l’écart entre prix d’achat et valeur faciale qui reste à répartir sur la durée du titre. Elles ajustent la valeur comptable des titres et sont présentées séparément dans le [relevé](https://www.federalreserve.gov/releases/h41/20261105/).

Au **4 novembre 2026**, le tableau 5 donne le rapprochement suivant. Le poste résiduel regroupe les autres actifs ; il ne représente pas une facilité particulière.

| Actifs | Milliards de dollars |
| --- | ---: |
| Titres du Trésor, compensation d'inflation comprise | 4 578,777 |
| MBS | 1 883,522 |
| Dette d'agences | 2,347 |
| Primes et décotes non amorties, solde net | 180,455 |
| Prêts | 9,234 |
| Autres actifs, calculés par différence | 93,810 |
| **Actif total** | **6 748,145** |

Source : [H.4.1 du 5 novembre 2026, tableau 5, colonne du mercredi](https://www.federalreserve.gov/releases/h41/20261105/). Le solde net des primes et décotes est **206,934 − 26,479 = 180,455 milliards**. Les autres actifs sont le total diminué des cinq blocs précédents.

<figure class="guide-figure">
  <div class="gf-title">Les deux faces du bilan de la Fed</div>
  <div class="gf-unit">H.4.1 · tableau 5 · postes regroupés, sans échelle</div>
  <dl class="gf-books">
    <div><dt>Actif</dt><dd>Titres (Treasuries, MBS)</dd><dd>Repos et prêts</dd><dd>Swaps et autres actifs</dd></div>
    <div><dt>Passif et capital</dt><dd>Réserves bancaires</dd><dd>Billets en circulation</dd><dd>Compte du Trésor (TGA)</dd><dd>Reverse repos et autres dépôts</dd><dd>Capital</dd></div>
  </dl>
  <div class="gf-result">Total des actifs = passifs + capital</div>
  <figcaption>L’égalité porte sur tous les postes, y compris ceux omis ici. <a href="https://www.federalreserve.gov/releases/h41/">Fed, H.4.1, tableau 5 et notes</a>.</figcaption>
</figure>

## Le passif : réserves, billets et comptes à la Fed

Les **réserves bancaires** sont les soldes des institutions de dépôt auprès des banques de réserve. Le **TGA**, ou *Treasury General Account*, est le compte du Trésor. Les billets constituent une autre dette de la banque centrale. Un **reverse repo**, prise en pension inverse du point de vue de la Fed, correspond à des fonds reçus temporairement contre titres. La [présentation des engagements de la Fed](https://www.federalreserve.gov/monetarypolicy/bst_frliabilities.htm) décrit ces comptes et leurs interactions.

Le même tableau 5 permet de reconstituer la contrepartie de l'actif :

| Passifs et capital | Milliards de dollars |
| --- | ---: |
| Réserves bancaires | 2 962,804 |
| Billets de la Fed, nets des billets détenus par les banques de réserve | 2 438,660 |
| Compte général du Trésor | 936,248 |
| Reverse repos | 334,503 |
| Autres passifs et capital, solde net calculé | 75,930 |
| **Total** | **6 748,145** |

Source : [même relevé, tableau 5](https://www.federalreserve.gov/releases/h41/20261105/). Le dernier solde additionne les autres dépôts (**251,769 milliards**), les effets à disponibilité différée, ou *deferred-availability cash items* (**0,272 milliard**), les autres engagements et dividendes courus (**−223,831 milliards**) et le capital (**47,720 milliards**). Le signe négatif s'explique notamment par le compte des reversements au Trésor, abordé plus bas. Ce solde net n'est pas un compte de dépôts homogène.

L'identité complète est **réserves = actif − autres passifs − capital**. Les autres passifs comprennent les billets, le TGA, les reverse repos et tous les postes restants, y compris leurs soldes négatifs. La formule suivie sur les marchés, « actif de la Fed − TGA − RRP », omet plusieurs comptes : elle ne reproduit pas les réserves publiées. Notre [guide sur la liquidité nette](/guides/liquidite-tresor-dts-tga-rrp/) en détaille les limites.

## Reconstituer une variation de réserves

Quand le Trésor dépense depuis son compte vers un compte bancaire, le TGA diminue et les réserves de la banque destinataire augmentent, toutes choses égales par ailleurs. Une recette fiscale produit le mouvement inverse. Un paiement entre clients de banques différentes déplace les réserves entre ces banques ; ce seul transfert ne change pas leur total. La [Fed décrit les mouvements du TGA](https://www.federalreserve.gov/monetarypolicy/bst_frliabilities.htm).

Un reverse repo échange temporairement une dette en réserves contre une dette en pension inverse, sans sortir les titres du portefeuille comptable. La [FAQ de la New York Fed](https://www.newyorkfed.org/markets/rrp_faq.html) précise ce mécanisme. Dans le H.4.1, le total des reverse repos comprend les comptes officiels étrangers ainsi que la ligne « Others ». Il ne faut pas l'assimiler au seul guichet **ON RRP**, la facilité au jour le jour destinée aux contreparties éligibles.

La semaine du **28 octobre au 4 novembre 2026** fournit un exemple réel. Au tableau 5, l'actif progresse de **2,510 milliards**, les réserves de **67,568 milliards**. Le TGA recule de **79,384 milliards**, tandis que les reverse repos augmentent de **8,666 milliards** et les billets de **4,630 milliards**. Le solde des autres passifs et du capital augmente de **1,030 milliard**, obtenu par différence. L'égalité se reconstitue ainsi :

**2,510 + 79,384 − 8,666 − 4,630 − 1,030 = 67,568 milliards de dollars.**

Source et convention : [H.4.1 du 5 novembre, tableau 5, variations entre deux mercredis](https://www.federalreserve.gov/releases/h41/20261105/). Ce rapprochement décrit une identité comptable ; il n'établit pas à lui seul les motivations de chaque opération.

<figure class="guide-figure">
  <div class="gf-title">Impôt et achat de titres au bilan de la Fed</div>
  <div class="gf-unit">Variation en dollars · x désigne le montant de chaque opération</div>
  <table class="gf-ledger gf-total">
    <thead><tr><th scope="col">Poste de la Fed</th><th scope="col">Impôt</th><th scope="col">Achat de titres</th></tr></thead>
    <tbody>
      <tr><th scope="row">Titres à l’actif</th><td>0</td><td>+x</td></tr>
      <tr><th scope="row">Réserves bancaires</th><td>−x</td><td>+x</td></tr>
      <tr><th scope="row">Compte du Trésor</th><td>+x</td><td>0</td></tr>
      <tr><th scope="row">Total du bilan</th><td>0</td><td>+x</td></tr>
    </tbody>
  </table>
  <figcaption>À bilan constant, le paiement de l’impôt déplace des réserves vers le compte du Trésor. L’achat ferme augmente à la fois les titres et les réserves. <a href="https://www.federalreserve.gov/monetarypolicy/bst_fedsbalancesheet.htm">Fed, lecture du bilan</a> et <a href="https://www.newyorkfed.org/markets/domestic-market-operations/monetary-policy-implementation/repo-reverse-repo-agreements">New York Fed, opérations de marché</a>.</figcaption>
</figure>

Le tableau 1 montre une autre variation parce qu'il offre une autre convention. Les réserves y atteignent **2 930,088 milliards en moyenne** sur la semaine achevée le 4 novembre, contre **2 962,804 milliards le mercredi**. La hausse de **36,318 milliards** affichée auprès de la moyenne compare deux moyennes hebdomadaires. Elle diffère donc de la hausse de **67,568 milliards** entre deux mercredis. Ces quatre chiffres proviennent du [même relevé](https://www.federalreserve.gov/releases/h41/20261105/) ; les mélanger détruit le rapprochement.

## Distinguer politique monétaire et gestion des réserves

L'**assouplissement quantitatif**, ou QE, désigne des achats destinés à assouplir les conditions financières. Le **resserrement quantitatif**, ou QT, réduit les portefeuilles selon les décisions de vente ou de réinvestissement applicables. Pour qualifier un mouvement, il faut lire les instructions du **FOMC**, le comité de politique monétaire, en plus des comptes. Une variation d'actif peut aussi venir des prêts, du change ou de postes techniques.

La [note d'application du 28 octobre 2026](https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a1.htm), effective le lendemain, prévoit le renouvellement à l'adjudication de tous les remboursements de principal des titres du Trésor et le réinvestissement des remboursements de titres d'agences dans des bons du Trésor. Elle autorise aussi, lorsque cela est approprié, des achats de bons et, si nécessaire, d'autres titres du Trésor d'échéance résiduelle courte pour maintenir des réserves abondantes.

La diminution des MBS peut donc accompagner une hausse des bons du Trésor. Le changement de composition du portefeuille ne mesure pas à lui seul un nouveau QT. Des achats destinés à maintenir les réserves doivent être lus dans leur objectif opérationnel ; la seule hausse du bilan ne démontre pas un programme visant à abaisser les taux longs.

## Valorisation et pertes : lire les notes comptables

Les titres du Trésor sont présentés à leur valeur faciale, avec une ligne de compensation d'inflation pour les titres indexés. Les MBS sont présentés au principal restant dû. Les primes et décotes non amorties sont isolées. Ces montants ne donnent donc pas le prix auquel la Fed pourrait céder son portefeuille sur le marché. Les [notes du relevé](https://www.federalreserve.gov/releases/h41/20261105/) distinguent valeur comptable, principal et prix de vente.

Le compte **« Earnings remittances due to the U.S. Treasury »** mérite une lecture distincte. Au tableau 6, son solde agrégé net est de **−231,928 milliards de dollars au 4 novembre 2026**. La note correspondante explique que les montants négatifs représentent la position cumulée d'actif différé. Le [manuel comptable, section 11.96](https://www.federalreserve.gov/aboutthefed/chapter-1-balance-sheet.htm), précise qu'une banque de réserve enregistre ainsi les bénéfices nets excédentaires à réaliser avant la reprise de ses reversements au Trésor.

Ce solde n'est ni une perte hebdomadaire de ce montant ni une créance négociable sur le Trésor. Le compte combine aussi les situations de banques de réserve dont les reversements peuvent différer. Le traiter comme une facture immédiatement exigible ou le retrancher une deuxième fois du capital ferait mal lire les comptes. Son enjeu budgétaire est le report de recettes pour le Trésor ; le H.4.1 ne fournit pas à lui seul la date de résorption de ce stock.

## Une méthode de lecture reproductible

Pour chaque relevé, conserver l'URL datée, le tableau, l'intitulé de la ligne, l'unité et la colonne. Commencer par l'actif total du tableau 5, identifier les principaux changements de titres et de prêts, puis rapprocher les réserves des mouvements du TGA, des reverse repos et des autres comptes. Revenir ensuite à la directive du FOMC avant d'attribuer le mouvement à une décision de politique monétaire.

Les quantités ne suffisent pas à diagnostiquer une pénurie de financement : leur répartition entre établissements et les taux effectivement négociés comptent aussi. Le [guide du marché repo et du SOFR](/guides/lire-le-marche-du-repo-sofr/) complète cette lecture. Les [eurodollars](/posts/eurodollars-dollar-offshore-dette-cachee/) élargissent le périmètre au financement hors des États-Unis. Enfin, la [lecture du bilan de la BCE](/guides/lire-le-bilan-bce-target2/) montre comment une architecture différente utilise la même identité comptable.

<aside class="guide-signal" aria-label="Indicateur l0g">
  <span>Indicateur l0g</span>
  <strong>Des réserves bancaires à l’économie américaine</strong>
  <p>Le bilan de la Fed retrace les variations des réserves bancaires. Pour situer ces mouvements dans la conjoncture américaine, le baromètre l0g suit aussi l’emploi, le crédit et l’activité.</p>
  <a href="/series/barometre-stress-macro-us/">Consulter le baromètre macro américain <span aria-hidden="true">↗</span></a>
</aside>

## Sources et révision

La révision du **11 novembre 2026** vérifie les montants sur le relevé du **5 novembre**, remplace l'ancien exemple d'octobre, complète la réconciliation du passif et rapproche la lecture du portefeuille de la directive du **28 octobre**. Les observations du mercredi, les moyennes hebdomadaires et leurs variations restent séparées.

- [Fed, calendrier et archives du H.4.1](https://www.federalreserve.gov/releases/h41/).
- [Fed, relevé du 5 novembre 2026, tableaux et notes](https://www.federalreserve.gov/releases/h41/20261105/).
- [Fed, périmètre de la publication](https://www.federalreserve.gov/releases/h41/about.htm).
- [Fed, guide des tableaux du bilan](https://www.federalreserve.gov/monetarypolicy/bst_fedsbalancesheet.htm).
- [Fed, engagements et compte du Trésor](https://www.federalreserve.gov/monetarypolicy/bst_frliabilities.htm).
- [FOMC, note d'application du 28 octobre 2026](https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a1.htm).
- [New York Fed, repos et reverse repos](https://www.newyorkfed.org/markets/domestic-market-operations/monetary-policy-implementation/repo-reverse-repo-agreements).
- [New York Fed, FAQ sur les reverse repos](https://www.newyorkfed.org/markets/rrp_faq.html).
- [Fed, manuel comptable, chapitre 1 et section 11.96](https://www.federalreserve.gov/aboutthefed/chapter-1-balance-sheet.htm).
