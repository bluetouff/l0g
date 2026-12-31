---
title: "Lire les swaps de taux : IRS, OIS et swap spread"
description: "Guide de référence sur les swaps de taux d'intérêt : la mécanique de l'échange fixe contre variable sur un notionnel, le taux de swap et sa courbe, l'OIS comme lecture des paris sur la banque centrale, la bascule de LIBOR vers SOFR, le swap spread et son signe qui s'inverse sur les longues maturités, le rôle de la compensation et des marges, et la spirale LDI britannique de 2022 comme cas d'école. Le plus grand marché de dérivés du monde, décodé."
summary: "Un swap de taux échange des flux d'intérêts sur un capital de référence, le notionnel : une partie paie un taux fixe, l'autre un taux variable indexé sur le SOFR. C'est l'outil central de couverture du risque de taux et le plus grand marché de dérivés du monde. Le lire suppose de comprendre le taux de swap et sa courbe, l'OIS qui reflète la trajectoire anticipée de la banque centrale, la bascule de LIBOR vers SOFR, le swap spread contre le Treasury, et la mécanique de marge qui, lors de la crise LDI britannique de 2022, a transformé un choc de taux en ventes forcées de dette souveraine."
pubDate: 2026-07-11T09:00:00+02:00
updatedDate: 2026-12-31T19:26:38+01:00
tags: ["taux", "dérivés", "marchés", "banques centrales"]
category: marches
draft: false
---

*C'est le plus grand marché du monde, et presque personne n'en parle. Sous chaque crédit immobilier à taux fixe, chaque emprunt d'entreprise, chaque promesse de retraite, il y a un swap de taux qui a servi à transformer un risque en un autre. Des centaines de milliers de milliards de dollars de notionnel circulent ainsi, invisibles, jusqu'au jour où ils cassent et emportent avec eux le marché de la dette souveraine, comme au Royaume-Uni en 2022. Ce guide démonte la mécanique de ces contrats, de l'échange le plus simple aux signaux qu'ils envoient.*

## Un swap de taux, en une transaction

Un [swap de taux](/glossaire/swap-de-taux/) est un accord par lequel deux parties s'échangent des flux d'intérêts calculés sur un même montant de référence, le [notionnel](/glossaire/notionnel/). L'une paie un taux fixe, décidé au départ ; l'autre paie un taux variable, recalculé à chaque période sur un taux de marché comme le SOFR. Le point contre-intuitif est que le capital notionnel n'est jamais échangé : seuls les intérêts circulent, et le plus souvent on ne règle que la différence nette entre les deux jambes.

<figure class="guide-figure">
  <div class="gf-title">Un swap de taux : échanger fixe contre variable</div>
  <div class="gf-unit">Deux parties s&#x27;échangent des flux d&#x27;intérêts sur un même montant de référence.</div>
  <dl class="gf-roster">
    <div><dt>Partie A → Partie B</dt><dd>taux fixe (ex. 4 %)</dd></div>
    <div><dt>Partie B → Partie A</dt><dd>taux variable (SOFR)</dd></div>
  </dl>
  <div class="gf-notes">
    <p>Le capital notionnel n&#x27;est jamais échangé : seuls les intérêts le sont, et l&#x27;on ne règle en général que la différence nette entre les deux jambes.</p>
  </div>
  <figcaption>La <strong>partie A</strong> verse un taux fixe et reçoit un taux variable ; la <strong>partie B</strong> fait l'inverse. Celui qui paie le fixe est dit « payeur » : il se protège contre une hausse des taux. Le notionnel sert seulement de base de calcul.</figcaption>
</figure>

À quoi cela sert-il ? À transformer une exposition. Une entreprise endettée à taux variable, qui craint une hausse des taux, paie le fixe et reçoit le variable : elle fige ainsi son coût de financement. Un investisseur qui anticipe une baisse fait l'inverse. Le swap ne fait pas disparaître le risque de taux, il le transfère à celui qui veut bien le porter. Multipliée par l'économie entière, cette redistribution fait des swaps l'outil de gestion du risque de taux le plus répandu, et le plus gros marché de dérivés de la planète.

## Le taux de swap et sa courbe

Comment fixe-t-on le taux fixe d'un swap ? À un niveau tel que, au départ, le contrat ne vaut rien pour aucune des deux parties : c'est le taux de swap, celui qui égalise la valeur attendue des flux fixes et variables. Il incorpore donc, par construction, la trajectoire que le marché anticipe pour le taux variable sur toute la durée du contrat. Un taux de swap à dix ans résume en un chiffre ce que le marché pense des taux courts pour la décennie à venir.

En reliant les taux de swap de toutes les maturités, on obtient la courbe des swaps, un étalon parallèle à celui des emprunts d'État. Les deux courbes se suivent de près, mais l'écart entre elles, on y reviendra, porte une information précieuse. Pour les banques et les entreprises, la courbe des swaps est souvent la référence de tarification la plus directe, car elle reflète le coût de couverture réel plutôt que le rendement d'un titre particulier.

## OIS : référence de taux et anticipations de banque centrale

Une famille de swaps mérite une attention spéciale, l'[OIS](/glossaire/ois/), pour Overnight Index Swap. Sa jambe variable n'est pas un taux à trois mois, mais le taux au jour le jour composé sur la période, le SOFR aux États-Unis. Comme ce taux au jour le jour suit de très près le taux directeur de la banque centrale, la cotation d'un OIS révèle directement ce que le marché anticipe de la politique monétaire. Lire la courbe OIS, c'est lire les paris sur les hausses et baisses de taux à venir, réunion de banque centrale par réunion.

L'OIS joue un second rôle, plus technique mais fondamental : il sert de taux « sans risque » pour actualiser les flux futurs des dérivés. Depuis la crise de 2008, qui a montré que les banques n'étaient pas sans risque entre elles, le marché a abandonné le LIBOR au profit de l'actualisation OIS. C'est une plomberie invisible, mais elle sous-tend la valorisation de milliers de milliards de contrats.

## De LIBOR à SOFR : la grande bascule

La jambe variable de nombreux swaps en dollars était indexée sur le [LIBOR](/glossaire/libor/), calculé à partir des déclarations d’un panel de banques. Le [panel du LIBOR en dollars](https://www.fca.org.uk/news/news-stories/us-dollar-libor-panel-has-now-ceased) a cessé fin juin 2023. Les versions synthétiques à **un, trois et six mois** ont continué à être publiées pour faciliter la transition des contrats existants. La FCA situe leur [dernière publication au 30 septembre 2024](https://www.fca.org.uk/news/press-releases/end-libor). Le [SOFR](/glossaire/sofr/) repose sur des transactions de pension livrée garanties par des Treasuries. Le [guide du repo et du SOFR](/guides/lire-le-marche-du-repo-sofr/) détaille son calcul.

La bascule n'est pas qu'un changement de nom. Le LIBOR incorporait une prime de risque bancaire et existait pour plusieurs maturités ; le SOFR est un taux au jour le jour issu de prêts garantis par des Treasuries, sans la composante de crédit bancaire non garanti du LIBOR. Tout l'édifice des swaps a dû être reconstruit sur cette nouvelle fondation, et des instruments autrefois courants, comme les accords de taux futurs, ont quasiment disparu dans le monde post-LIBOR. C'est l'une des refontes de marché les plus vastes jamais menées, et elle s'est faite presque sans heurt.

## Le swap spread : swaps et Treasuries

Le [swap spread](/glossaire/swap-spread/) est le taux fixe d’un swap moins le rendement d’un Treasury de même échéance. La [BRI a documenté des spreads négatifs à plusieurs maturités américaines en 2015](https://www.bis.org/publications/recent-dislocations-fixed-income-derivatives-markets). Le signe se mesure à chaque date et pour chaque échéance.

<figure class="guide-figure">
  <div class="gf-title">Deux façons de réduire le swap spread</div>
  <div class="gf-unit">Exemple fictif, taux à dix ans</div>
  <dl class="gf-grid">
    <div><dt>Le Treasury seul monte</dt><dd>Swap 4,25 % − Treasury 4,50 % = <b>−25 pb</b></dd></div>
    <div><dt>Le taux de swap seul baisse</dt><dd>Swap 4,05 % − Treasury 4,30 % = <b>−25 pb</b></dd></div>
  </dl>
  <figcaption>Au départ, 4,25 % moins 4,30 % donne −5 pb. Augmenter le Treasury de 20 pb ou réduire le taux de swap de 20 pb donne le même spread à −25 pb. Les mécanismes sont documentés par la BRI.</figcaption>
</figure>

La [BRI](https://www.bis.org/publications/negative-interest-rate-swap-spreads-signal-pressure-government-debt-absorption) décrit deux canaux. Une offre accrue d’emprunts d’État peut faire monter leur rendement quand la capacité des intermédiaires à les porter est limitée. Une forte demande de swaps pour recevoir le taux fixe peut aussi faire baisser le taux fixe de marché. Financer un Treasury en repo mobilise du bilan. Le swap implique pour sa part une exposition de contrepartie et, selon le contrat, des marges. La comparaison du coût réel dépend de ces conditions de financement et de couverture.

## Compensation et marges : la sécurité qui peut mordre

Après 2008, les régulateurs ont voulu réduire le risque que le défaut d'une contrepartie sur un swap ne se propage. La réponse a été la compensation centrale : la plupart des swaps standardisés passent désormais par une chambre de compensation, une [contrepartie centrale](/glossaire/ccp/) qui s'interpose entre les deux parties et garantit la bonne fin des flux. En échange, elle exige des marges : une marge initiale déposée en garantie, et une marge de variation réévaluée chaque jour selon les mouvements de marché.

Ce dispositif rend le système plus sûr en temps normal, mais il introduit un canal de fragilité. Quand les taux bougent violemment, les appels de marge de variation explosent, et les acteurs doivent trouver du cash immédiatement pour y répondre. S'ils n'en ont pas sous la main, ils vendent des actifs, souvent les plus liquides, ce qui peut amplifier le choc initial. La marge protège contre le risque de contrepartie, mais elle transmet le risque de liquidité. Cet engrenage est celui qui a failli emporter le marché de la dette britannique.

## Quand les swaps cassent : la spirale LDI britannique

En 2022, les fonds de pension britanniques pratiquaient massivement l'investissement guidé par le passif, ou [LDI](/glossaire/ldi/) : pour couvrir leurs engagements de très long terme, ils détenaient des gilts et des swaps de taux à effet de levier. Tant que les taux montaient lentement, tout allait bien. Le 23 septembre 2022, un budget non financé a fait s'envoler les rendements des gilts à une vitesse inédite.

<figure class="guide-figure">
  <div class="gf-title">La spirale LDI de 2022</div>
  <div class="gf-unit">Comment un choc de taux se transforme en ventes forcées de dette souveraine.</div>
  <ol class="gf-flow">
    <li><b>Les rendements des gilts</b><span>s&#x27;envolent</span></li>
    <li><b>Appels de marge sur</b><span>les swaps et le repo</span></li>
    <li><b>Ventes forcées de gilts</b><span>pour lever du cash</span></li>
    <li><b>Les rendements</b><span>montent encore</span></li>
  </ol>
  <div class="gf-notes">
    <p>Rompu le 28 septembre 2022 par la Banque d&#x27;Angleterre, qui rachète des gilts en urgence. Source : BoE.</p>
  </div>
  <figcaption>Chaque hausse de rendement déclenchait des appels de marge, qui forçaient des ventes de gilts, qui poussaient les rendements plus haut encore. La <strong>Banque d'Angleterre</strong> a brisé la boucle le 28 septembre 2022 par un filet de rachats allant jusqu'à 65 milliards de livres. Source : BoE.</figcaption>
</figure>

La boucle était enclenchée : hausse des rendements, appels de marge sur les positions à levier, ventes de gilts pour trouver du cash, nouvelle hausse des rendements. En quelques jours, un problème de couverture de retraites menaçait la stabilité financière du pays. La Banque d'Angleterre a dû intervenir en urgence le 28 septembre 2022, en rachetant des gilts pour rompre la spirale. Cet épisode reste le cas d'école du risque que les swaps à levier font peser sur la dette souveraine, un risque que le régulateur britannique cherche encore à désamorcer, comme nous l'avons décrit dans notre article sur [le désendettement du marché des gilts](/posts/gilts-repo-levier-banque-angleterre/).

## Lire les swaps en pratique

Les swaps de taux offrent plusieurs niveaux de lecture. La courbe des swaps donne, mieux qu'aucun autre instrument, le prix auquel le marché échange du risque de taux à chaque maturité. La courbe OIS, plus précisément, se lit comme un sondage permanent sur les décisions de la banque centrale à venir. Le swap spread, lui, ne dit pas tant le risque de crédit que l'état des contraintes de bilan bancaire, et son mouvement brutal peut signaler un débouclage d'arbitrage. Enfin, la mécanique de marge est le canal par lequel un choc de taux se mue en choc de liquidité : surveiller qui est à levier sur des swaps, et avec quel coussin de collatéral, c'est surveiller le prochain accident possible.

Une dernière précaution s'impose contre un chiffre trompeur. La taille du marché des swaps se mesure en notionnel, et ce notionnel atteint des centaines de milliers de milliards de dollars, de quoi affoler. Mais le notionnel n'est jamais échangé : le risque réel ne porte que sur les flux nets et sur la valeur de marché des contrats, une fraction infime de ce montant. Comme souvent en finance, le chiffre le plus gros n'est pas le plus dangereux ; le danger est dans le levier et dans les marges, pas dans le notionnel affiché.

## Sources et pour aller plus loin

- [Banque des règlements internationaux, statistiques sur les dérivés de gré à gré](https://www.bis.org/statistics/derstats.htm) : taille du marché des swaps de taux en notionnel.
- [Banque des règlements internationaux, « Beyond LIBOR: a primer on the new benchmark rates »](https://www.bis.org/publ/qtrpdf/r_qt1903e.pdf) : la transition vers les taux sans risque.
- [Federal Reserve Bank of New York, Secured Overnight Financing Rate (SOFR)](https://www.newyorkfed.org/markets/reference-rates/sofr) : le taux de référence des swaps en dollars.
- [Bank of England, intervention sur le marché des gilts, 28 septembre 2022](https://www.bankofengland.co.uk/news/2022/september/bank-of-england-announces-gilt-market-operation) : la réponse à la crise LDI.
- l0g, [Gilts : le désendettement avant le prochain accident](/posts/gilts-repo-levier-banque-angleterre/) et [Basis trade : au plus haut selon la Fed, moribond selon le marché](/posts/basis-trade-fed-radiographie-pari-record/).
- Guides liés : [Lire le marché du repo et le SOFR](/guides/lire-le-marche-du-repo-sofr/) et [Lire le marché des Treasuries](/guides/lire-le-marche-des-treasuries/).
</content>
