---
title: "Lire la solidité d’une banque, du capital aux pertes latentes"
description: "Comment lire les ratios CET1, LCR et NSFR, retrouver les pertes latentes dans les comptes et mesurer le risque de retrait des dépôts avec le cas de Silicon Valley Bank."
summary: "Les fonds propres absorbent les pertes. Pour rembourser ses déposants, une banque a aussi besoin de liquidités. Le bilan de SVB indiquait la juste valeur de ses obligations détenues jusqu’à l’échéance. L’écart avec leur valeur comptable permet d’estimer le coût d’une vente forcée. Reste à déterminer si la banque peut faire face aux retraits sans vendre."
pubDate: 2026-07-10T14:00:00+02:00
updatedDate: 2026-12-31
tags: ["banques", "régulation", "liquidité", "risque", "marchés"]
category: fed
draft: false
---

*En mars 2023, [Silicon Valley Bank a manqué de liquidités en deux jours](https://www.federalreserve.gov/publications/2023-April-SVB-Key-Takeaways.htm). Son groupe avait déjà publié la baisse de valeur de son portefeuille obligataire. Pour comprendre pourquoi les retraits ont été décisifs, il faut rapprocher la valeur des titres, les moyens de les mobiliser et la part des dépôts que leurs titulaires pouvaient déplacer en quelques heures.*

## Solvabilité et liquidité, deux morts possibles

La première distinction à maîtriser est celle entre solvabilité et liquidité, car une banque peut mourir de chacune, et pour des raisons opposées. La solvabilité est une question de capital : la banque possède-t-elle assez de fonds propres pour absorber ses pertes avant que celles-ci n'engloutissent l'argent des déposants ? La liquidité est une question de trésorerie : peut-elle honorer les retraits qu'on lui demande, ici et maintenant, sans brader ses actifs ?

Les deux ne coïncident pas. Une banque solvable sur le papier, dont l'actif dépasse le passif, peut être tuée par une ruée si elle ne peut mobiliser du cash assez vite. C'est ce qu'on appelle une crise de liquidité, et c'est presque toujours ainsi que meurent les banques : non par un trou comptable constaté à froid, mais par une fuite de financement constatée à chaud. La solvabilité use la banque lentement ; la liquidité la tue vite. Lire une banque, c'est donc surveiller les deux cadrans en même temps.

## Le capital : combien de pertes une banque encaisse

Le capital est le matelas d'absorption des pertes. La mesure reine est le ratio [CET1](/glossaire/cet1/), pour Common Equity Tier 1 : les fonds propres les plus durs, essentiellement les actions ordinaires et les bénéfices non distribués, rapportés aux [actifs pondérés du risque](/glossaire/apr/). Cette pondération est cruciale : un prêt à une entreprise fragile compte davantage qu'une obligation d'État réputée sans risque, si bien que deux banques de même taille de bilan peuvent afficher des besoins en capital très différents.

Les accords de [Bâle III](/glossaire/bale-iii/) empilent plusieurs exigences. Le minimum de CET1 est de 4,5 % des actifs pondérés, auquel s'ajoute un coussin de conservation de 2,5 %, portant le plancher effectif à 7 %. Les banques systémiques ([G-SIB](/glossaire/g-sib/)) subissent une surcharge supplémentaire, de 1 à 3,5 points, et les grandes banques détiennent en pratique un coussin de gestion au-delà.

<figure class="guide-figure">
  <div class="gf-title">L&#x27;échelle du capital, en pourcentage des actifs pondérés</div>
  <div class="gf-unit">Exigences de CET1 sous Bâle III, du minimum au niveau réellement détenu.</div>
  <ul class="gf-bars">
    <li class="gf-bar-row">
      <div class="gf-label"><span>Minimum CET1</span><b>4,5 %</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:35%;--gf-fill:var(--color-signal)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>+ coussin de conservation</span><b>7,0 %</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:54%;--gf-fill:var(--color-amber)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>+ surcharge systémique (G-SIB)</span><b>jusqu&#x27;à ~10,5 %</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:81%;--gf-fill:var(--color-accent)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>Niveau détenu par les grandes banques</span><b>~12-13 %</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:96%;--gf-fill:var(--color-muted)"></span></span>
    </li>
  </ul>
  <div class="gf-notes">
    <p>Sources : Comité de Bâle, Réserve fédérale. Surcharge G-SIB de 1 à 3,5 points selon la banque.</p>
  </div>
  <figcaption>Du minimum de <strong>4,5 %</strong> au plancher effectif de <strong>7 %</strong> une fois le coussin de conservation ajouté, jusqu'à <strong>10,5 %</strong> pour les banques systémiques. Les grandes banques détiennent en pratique un matelas supplémentaire. Sources : Comité de Bâle, Fed.</figcaption>
</figure>

Un second garde-fou complète le dispositif, le [ratio de levier](/glossaire/ratio-de-levier/). Il rapporte les fonds propres au total des expositions sans les pondérer par le risque, et empêche ainsi une banque de paraître solide en ne détenant que des actifs jugés « sans risque » par les modèles. Une banque bien notée sur le CET1 mais faible sur le levier détient peu de capital rapporté à sa taille brute : le double regard est indispensable.

## La liquidité : tenir le choc d'une ruée

Le [LCR](/glossaire/lcr/) rapporte les [actifs liquides de haute qualité](/glossaire/hqla/) aux sorties nettes de trésorerie prévues sur **30 jours calendaires** de tension. Avec 100 millions d’actifs liquides pour 100 millions de sorties nettes, le ratio atteint exactement **100 %**. Le [minimum de Bâle](https://www.bis.org/committees/bcbs/basel-framework/standard/lcr/20/inforce/2019-12-15/published/2022-12-08) est respecté en temps normal. En période de tension, la banque peut puiser dans ce coussin et passer sous le seuil. Le superviseur évalue alors la situation.

Sur **un an**, le [NSFR](/glossaire/nsfr/) compare le financement stable disponible à celui que requièrent les actifs et les engagements hors bilan. Le [minimum est également de 100 %](https://www.bis.org/publications/fsi-summary-net-stable-funding-ratio-nsfr-executive-summary). Les deux ratios répondent à des questions différentes. Une banque peut disposer de ressources stables à un an et manquer de trésorerie dès demain.

Les règles varient selon les établissements. En mars 2023, SVB Financial Group (SVBFG) n’était encore soumis à aucun de ces deux ratios réglementaires américains. La [Fed situe au quatrième trimestre 2023](https://www.federalreserve.gov/publications/2023-April-SVB-Federal-Reserve-Regulation.htm) l’entrée en application prévue des exigences réduites pour le groupe. Voir aussi la [réforme de la liquidité des banques régionales](/posts/banques-regionales-us-liquidite-lcr/).

## Le piège des pertes latentes : HTM, AFS et AOCI

Quand les taux montent, le prix des obligations à taux fixe baisse, toutes choses égales par ailleurs. Dans les [comptes américains de SVBFG](https://www.sec.gov/Archives/edgar/data/719739/000071973923000021/sivb-20221231.htm), les obligations disponibles à la vente ([AFS](/glossaire/htm-afs/)) figurent à leur juste valeur. La moins-value latente liée aux taux réduit les capitaux propres via le cumul des autres éléments du résultat global ([AOCI](/glossaire/aoci/)).

Pour les titres détenus jusqu’à l’échéance ([HTM](/glossaire/htm-afs/)), le bilan retient le **coût amorti**, net de la provision pour pertes de crédit. Le groupe publie aussi la juste valeur. À fin 2022, la ligne HTM permet donc de calculer la décote de marché sans la confondre avec une charge enregistrée dans le résultat.

<figure class="guide-figure">
  <div class="gf-title">Les titres HTM de SVB Financial Group</div>
  <div class="gf-unit">31 décembre 2022 · millions de dollars</div>
  <ul class="gf-bars">
    <li class="gf-bar-row">
      <div class="gf-label"><span>Coût amorti net</span><b>91 321</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:100%;--gf-fill:var(--color-signal)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>Juste valeur</span><b>76 169</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:83.408%;--gf-fill:var(--color-amber)"></span></span>
    </li>
  </ul>
  <figcaption>91 321 − 76 169 = <strong>15 152 millions de dollars</strong> d’écart à la clôture. Les deux valeurs figurent au <a href="https://www.sec.gov/Archives/edgar/data/719739/000071973923000021/sivb-20221231.htm">bilan consolidé du rapport annuel 2022</a>.</figcaption>
</figure>

Pour passer des capitaux propres comptables au capital réglementaire (CET1), vérifiez le traitement de l’AOCI. Après le [projet de mars 2026](https://www.federalreserve.gov/aboutthefed/boardmeetings/files/board-memo-basel-gsib-standardized-approach-20260319.pdf#page=10), les autorités américaines ont [adopté le 10 décembre 2026](https://www.federalreserve.gov/newsevents/pressreleases/bcreg20261210a.htm) une règle qui étend aux établissements des catégories III et IV la prise en compte de certains éléments de l’AOCI. Elle entre en vigueur le **1er janvier 2028**.

Les établissements concernés qui excluaient ces éléments peuvent opter pour une [transition de cinq ans, tableau 1](https://www.federalreserve.gov/aboutthefed/boardmeetings/files/frn-risk-based-capital-20261210.pdf#page=56). En 2028, ils peuvent encore neutraliser 100 % de l’ajustement visé. Cette part tombe à 80 % en 2029, puis diminue de 20 points par an jusqu’à zéro le 1er janvier 2033. La décote des titres HTM conservés au coût amorti reste distincte de cet ajustement.

## Le passif : d'où vient l'argent, et à quelle vitesse il part

Aux États-Unis, le [plafond standard de la FDIC](https://www.fdic.gov/system/files/2024-07/deposit-insurance-at-a-glance-english.pdf#page=2) est de **250 000 dollars par déposant, par banque assurée et par catégorie de détention**. Répartir 400 000 dollars entre deux comptes individuels ordinaires au même nom dans la même banque laisse donc 150 000 dollars hors garantie. En cas de doute sur la banque, le titulaire a une raison de transférer cette somme rapidement.

La proportion de dépôts non assurés est donc un indicateur de fragilité de premier ordre, tout comme leur concentration. Une banque dont les déposants sont peu nombreux, connectés et semblables, comme l'étaient les start-up et fonds de capital-risque de SVB, subit un risque de ruée grégaire : ils entendent la même rumeur, tirent la même conclusion et fuient au même instant. À l'inverse, une banque de détail aux millions de petits déposants garantis dispose d'un financement bien plus collant. Lire le passif, c'est mesurer non seulement combien la banque doit, mais à quelle vitesse cet argent peut partir.

## Le cas d'école : Silicon Valley Bank

À la fin de 2022, environ **94 % des dépôts** de SVBFG étaient dépourvus de garantie, selon la [Fed, figure 7](https://www.federalreserve.gov/publications/2023-April-SVB-Evolution-of-Silicon-Valley-Bank.htm). Beaucoup de clients finançaient leur activité en puisant dans leur trésorerie. La baisse de valeur des obligations devenait coûteuse si la banque devait les vendre pour honorer ces retraits.

<figure class="guide-figure">
  <div class="gf-title">La ruée sur Silicon Valley Bank</div>
  <div class="gf-unit">Mars 2023 · milliards de dollars</div>
  <dl class="gf-roster">
    <div><dt>9 mars · sorties observées</dt><dd><b>&gt; 40</b></dd></div>
    <div><dt>10 mars · sorties supplémentaires anticipées</dt><dd><b>≈ 100</b></dd></div>
  </dl>
  <figcaption>La banque a fermé le 10 mars. La <a href="https://www.federalreserve.gov/publications/2023-April-SVB-Key-Takeaways.htm">revue de la Fed</a> distingue les retraits de la veille de la prévision de la direction.</figcaption>
</figure>

Le 8 mars, SVB a annoncé la vente de titres et une levée de capital. Dès le lendemain, les retraits ont dépassé **40 milliards de dollars**. Après les faillites, la Fed a créé le [BTFP](/glossaire/btfp/), une facilité qui prêtait contre certains titres valorisés au pair.

## Lire une banque en pratique

Relevez le CET1 et le ratio de levier. Estimez ensuite les retraits possibles compte tenu de la concentration des dépôts. Quelles sommes la banque peut-elle réunir avec sa trésorerie et en donnant des titres en garantie ?

Si un besoin subsiste, identifiez les titres à vendre et comparez leur prix de vente probable à leur valeur comptable. C’est la perte sur ces ventes qui importe pour le scénario. Déduire d’office du CET1 la décote de tout le portefeuille HTM reviendrait à supposer sa liquidation intégrale.

## Sources et pour aller plus loin

- [Réserve fédérale, « Review of the Federal Reserve's Supervision and Regulation of Silicon Valley Bank », 28 avril 2023](https://www.federalreserve.gov/publications/files/svb-review-20230428.pdf) : le rapport Barr, chiffres de dépôts non assurés (~94 %) et de retraits.
- [Comité de Bâle sur le contrôle bancaire, cadre de Bâle III](https://www.bis.org/bcbs/basel3.htm) : minimums de fonds propres, LCR et NSFR.
- [Comité de Bâle, rapport sur les turbulences bancaires de 2023](https://www.bis.org/bcbs/publ/d555.pdf) : leçons des faillites de 2023.
- Comité de Bâle, [LCR 20](https://www.bis.org/committees/bcbs/basel-framework/standard/lcr/20/inforce/2019-12-15/published/2022-12-08) et [NSFR](https://www.bis.org/publications/fsi-summary-net-stable-funding-ratio-nsfr-executive-summary). [Fed, périmètre applicable à SVBFG](https://www.federalreserve.gov/publications/2023-April-SVB-Federal-Reserve-Regulation.htm).
- SVBFG, [rapport annuel 2022, bilan consolidé et note sur les titres](https://www.sec.gov/Archives/edgar/data/719739/000071973923000021/sivb-20221231.htm). [FDIC, assurance des dépôts](https://www.fdic.gov/system/files/2024-07/deposit-insurance-at-a-glance-english.pdf#page=2).
- Fed, OCC et FDIC, [projet de mars](https://www.federalreserve.gov/aboutthefed/boardmeetings/files/board-memo-basel-gsib-standardized-approach-20260319.pdf#page=10), [décision du 10 décembre 2026](https://www.federalreserve.gov/newsevents/pressreleases/bcreg20261210a.htm) et [règle définitive, pages 56 et 57](https://www.federalreserve.gov/aboutthefed/boardmeetings/files/frn-risk-based-capital-20261210.pdf#page=56).
- l0g, [Banques régionales américaines : de la panique de 2023 à la réforme de la liquidité](/posts/banques-regionales-us-liquidite-lcr/).
- Guides liés : [Lire la liquidité : réserves, TGA, RRP](/guides/liquidite-tresor-dts-tga-rrp/) et [Lire le H.4.1 : le bilan de la Fed](/guides/lire-h41-bilan-fed/).
</content>
