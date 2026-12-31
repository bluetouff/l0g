---
title: "Lire les données TIC : qui finance vraiment la dette américaine"
description: "Ouvrir les tableaux TIC du Trésor américain, distinguer les encours des achats nets de Treasuries et interpréter les chiffres par pays malgré le biais de conservation."
summary: "Le Trésor américain publie les encours de Treasuries détenus par des non-résidents et les flux de capitaux transfrontaliers. Il faut distinguer les deux séries et tenir compte des circuits de garde pour interpréter le classement par pays."
pubDate: 2026-06-30T11:00:00+02:00
updatedDate: 2026-12-31T16:24:00+01:00
tags: ["macro", "dette", "dédollarisation"]
category: fed
draft: false
---

Pour connaître l’encours de dette américaine détenu par les non-résidents, ouvrez la [table des grands détenteurs étrangers de Treasuries](https://ticdata.treasury.gov/Publish/mfhhis01.txt), choisissez un mois et lisez la ligne du pays ou le total. Les montants sont en milliards de dollars. Pour savoir si les investisseurs étrangers ont acheté ou vendu sur la période, ouvrez le [communiqué mensuel TIC](https://home.treasury.gov/data/treasury-international-capital-tic-system/tic-press-releases-by-topic/) et repérez les lignes d’achats nets de bons et obligations du Trésor. Le mouvement d’un encours comprend aussi l’effet des prix, et le pays déclaré peut être celui d’un intermédiaire.

## Le champ du système TIC

Le Treasury International Capital est l'ensemble de relevés tenus par le Trésor américain, avec la Fed de New York comme agent, qui suivent les mouvements de capitaux de portefeuille entre résidents et non-résidents. Deux briques importent pour la dette. D'abord les flux mensuels : les achats et ventes nets de titres américains à long terme par les étrangers, publiés environ six semaines après la fin du mois. Ensuite les encours, dont la table phare des grands détenteurs étrangers de Treasuries, le Major Foreign Holders, qui classe les pays par stock détenu.

Fin 2025, ces non-résidents détenaient environ **9 270 milliards** de dollars de Treasuries, un record battu début 2026 au-delà de **9 400 milliards**. C'est considérable, mais à relativiser : cela représente de l'ordre de **30 %** de la dette négociable, une part qui décline lentement depuis quinze ans à mesure que la détention domestique, Fed comprise, monte. Lire le TIC, c'est donc d'abord garder en tête que l'étranger est un financeur majeur mais minoritaire, et de moins en moins dominant.

Dans la [table historique MFH du Trésor](https://ticdata.treasury.gov/Publish/mfhhis01.txt), la colonne de décembre 2025 donne **1 185,5 milliards de dollars** pour le Japon, **863,2 milliards** pour le Royaume-Uni et **684,4 milliards** pour la Chine continentale. La Belgique, le Luxembourg, les Îles Caïmans et l’Irlande figurent aussi parmi les principaux détenteurs. Le pays déclaré peut correspondre au lieu de conservation ou de domiciliation du fonds.

<figure class="guide-figure">
  <div class="gf-title">Qui « détient » la dette américaine</div>
  <div class="gf-unit">Treasuries détenus par pays, fin 2025, en milliards de dollars.</div>
  <ul class="gf-bars">
    <li class="gf-bar-row">
      <div class="gf-label"><span>Japon</span><b>1 186</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:100%;--gf-fill:var(--color-signal)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>Royaume-Uni</span><b>863</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:72.7656%;--gf-fill:var(--color-amber)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>Chine</span><b>684</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:57.6728%;--gf-fill:var(--color-signal)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>Belgique</span><b>477</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:40.2192%;--gf-fill:var(--color-amber)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>Canada</span><b>468</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:39.4604%;--gf-fill:var(--color-signal)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>Luxembourg</span><b>435</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:36.6779%;--gf-fill:var(--color-amber)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>Îles Caïmans</span><b>421</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:35.4975%;--gf-fill:var(--color-accent)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>France</span><b>369</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:31.113%;--gf-fill:var(--color-signal)"></span></span>
    </li>
    <li class="gf-bar-row">
      <div class="gf-label"><span>Irlande</span><b>341</b></div>
      <span class="gf-meter" aria-hidden="true"><span style="--gf-width:28.7521%;--gf-fill:var(--color-amber)"></span></span>
    </li>
  </ul>
  <div class="gf-series"><span style="--gf-series-color:var(--color-amber)">centre de conservation ou de fonds</span><span style="--gf-series-color:var(--color-accent)">hedge funds (basis trade)</span></div>
  <div class="gf-notes">
    <p>Source : Trésor américain, table des grands détenteurs étrangers (MFH), déc. 2025.</p>
  </div>
  <figcaption>Derrière le Japon et la Chine, le classement des grands détenteurs est truffé de centres de garde et de domiciliation, Royaume-Uni, Belgique, Luxembourg, Irlande, et des Îles Caïmans où logent les hedge funds du basis trade. Ces lignes ne désignent pas des États créanciers, mais le lieu où les titres sont conservés. Source : Trésor américain, table MFH, décembre 2025.</figcaption>
</figure>

## Le biais de conservation, cœur du problème

Le dossier asiatique prolonge cette lecture en distinguant [Treasuries, MBS et crédit dans les portefeuilles](/posts/asie-actifs-americains-treasuries-mbs-credit/) et [réserves publiques et bilans bancaires en Chine](/posts/chine-risque-dollar-bilan-reserves-banques/).

Le Trésor le dit lui-même dans chaque communiqué : la table reflète des détentions collectées sur une base de conservation, et ne peut pas attribuer la propriété avec exactitude. Concrètement, un Treasury acheté par un investisseur d'un pays mais gardé dans un compte d'un pays tiers est attribué au pays du dépositaire. C'est le biais de conservation, et il déforme tout le classement. La Belgique pèse lourd parce qu'Euroclear, l'un des grands dépositaires mondiaux, y est domicilié. Le Luxembourg et l'Irlande pèsent parce que les fonds d'investissement y sont enregistrés. Le Royaume-Uni gonfle parce que Londres est une place de garde, pas parce que l'État britannique accumule de la dette américaine.

Des [chercheurs de la Réserve fédérale](https://www.federalreserve.gov/econres/notes/feds-notes/the-cross-border-trail-of-the-treasury-basis-trade-20251015.html) ont rapproché le TIC des déclarations réglementaires Form PF. Ils estiment à environ **1 400 milliards de dollars** fin 2024 le sous-comptage des Treasuries détenus par des hedge funds domiciliés aux Îles Caïmans. Leurs titres peuvent être conservés aux États-Unis. Une partie de l’écart est liée au [basis trade](/posts/basis-trade-treasuries-levier/), qui consiste à prendre des positions opposées sur l’obligation et son contrat à terme.

L’[enquête annuelle](https://home.treasury.gov/data/treasury-international-capital-tic-system/us-liabilities-to-foreigners-from-holdings-of-us-securities) recueille des informations titre par titre et sert de référence aux estimations mensuelles. Le rapport sur les détentions à fin juin 2025 a été publié le 30 avril 2026. Le [Trésor explique dans sa FAQ](https://home.treasury.gov/data/treasury-international-capital-tic-system-home-page/frequently-asked-questions-regarding/ticfaq2) que le biais de conservation subsiste quand un intermédiaire étranger détient les titres pour le compte d’investisseurs d’un autre pays.

## Encours, flux et l'effet des prix

Le communiqué de [mars 2026](https://home.treasury.gov/news/press-releases/sb0499), publié le 18 mai, illustre la différence de périmètre. Les **150,7 milliards de dollars** d’entrées nettes TIC (ligne 30) comprennent des titres longs, des positions à court terme et des flux bancaires. Pour isoler les transactions sur les notes et obligations du Trésor, additionnez les lignes 5 et 10 : **51,5 milliards** d’achats nets privés et **37,9 milliards** de ventes nettes officielles donnent **13,6 milliards** d’achats nets. Les bons à court terme apparaissent à la ligne 23, avec une baisse des avoirs déclarés de **16,8 milliards de dollars** sur le mois. Ces montants sont publiés sans correction des variations saisonnières.

Quand les rendements montent, le prix des obligations baisse, et leur encours en valeur de marché peut reculer à portefeuille constant. Un déplacement des titres entre dépositaires peut aussi modifier la répartition des encours par pays. Croisez l’encours avec les flux nets du même mois et du même instrument. Les [flux par pays](https://home.treasury.gov/data/treasury-international-capital-tic-system-home-page/frequently-asked-questions-regarding/ticfaq2) sont eux-mêmes affectés par le lieu de transaction : un intermédiaire peut exécuter l’achat pour le compte d’un client établi ailleurs.

## La carte qui change : Chine, Royaume-Uni, et le retrait des officiels

Lue dans la durée, et corrigée mentalement du biais de conservation, la donnée raconte deux mouvements de fond. Le premier est le repli chinois. La Chine détenait plus de **1 300 milliards** de dollars de Treasuries au milieu des années 2010 ; elle est sous **700 milliards** fin 2025, un recul net en montant comme en part, même en tenant compte des titres chinois logés ailleurs. Le second est la montée des places de garde européennes et du Royaume-Uni, qui reflète moins une demande nationale qu'un déplacement de la conservation. Ces deux dynamiques nourrissent le débat sur la dédollarisation, que notre article [confronte au détail des chiffres](/posts/dedollarisation-recit-vs-chiffres/) : le mouvement est réel mais graduel, et il se lit mal dans la seule table mensuelle.

<figure class="guide-figure">
  <div class="gf-title">Avoirs en Treasuries attribués à la Chine et au Royaume-Uni</div>
  <div class="gf-unit">Treasuries détenus, en milliards de dollars, fin d&#x27;année.</div>
  <div class="gf-series"><span style="--gf-series-color:var(--color-accent)">Chine</span><span style="--gf-series-color:var(--color-signal)">Royaume-Uni (place de garde)</span></div>
  <svg class="gf-plot" viewBox="0 0 360 120" role="img" aria-label="Avoirs en Treasuries attribués à la Chine et au Royaume-Uni" style="width:100%;height:auto">
    <path d="M10 108H350" stroke="var(--color-line-strong)"/>
    <rect x="44" y="9" width="19" height="99" rx="2" fill="var(--color-accent)"/>
    <rect x="65" y="96" width="19" height="12" rx="2" fill="var(--color-signal)"/>
    <rect x="160" y="25" width="19" height="83" rx="2" fill="var(--color-accent)"/>
    <rect x="181" y="77" width="19" height="31" rx="2" fill="var(--color-signal)"/>
    <rect x="276" y="55" width="19" height="53" rx="2" fill="var(--color-accent)"/>
    <rect x="297" y="41" width="19" height="67" rx="2" fill="var(--color-signal)"/>
  </svg>
  <table class="gf-series-table">
    <thead><tr><th scope="col">Année</th><th scope="col">Chine</th><th scope="col">Royaume-Uni</th></tr></thead>
    <tbody>
      <tr><th scope="row">2013</th><td>1 270</td><td>152</td></tr>
      <tr><th scope="row">2019</th><td>1 070</td><td>392</td></tr>
      <tr><th scope="row">2025</th><td>684</td><td>863</td></tr>
    </tbody>
  </table>
  <div class="gf-notes">
    <p>Source : Trésor américain (MFH).</p>
  </div>
  <figcaption>En une décennie, la Chine est passée d'environ <strong>1 270 milliards</strong> de dollars de Treasuries à moins de <strong>700 milliards</strong>, pendant que les titres attribués au Royaume-Uni passaient de <strong>152</strong> à environ <strong>863 milliards</strong>. Une partie de ces titres peut être conservée au Royaume-Uni pour des investisseurs d’autres pays. <a href="https://ticdata.treasury.gov/Publish/mfhhis01.txt">Trésor américain, table MFH</a>.</figcaption>
</figure>

Le troisième mouvement est le plus discret et le plus important. Au sein des détentions étrangères, la part des institutions officielles, banques centrales et fonds souverains, recule. Elle dépassait **53 %** du total fin 2021 ; elle est tombée autour de **42 %** fin 2025, alors même que le total atteignait un record. Mécaniquement, ce sont les investisseurs privés, gérants de fonds, assureurs, fonds spéculatifs, qui ont porté la hausse. L'acheteur marginal de la dette américaine n'est plus la banque centrale étrangère arrimée au dollar, mais un investisseur privé sensible au rendement, donc plus volatil. C'est un changement de nature du financement extérieur, que la seule lecture du total masque.

<figure class="guide-figure">
  <div class="gf-title">L&#x27;acheteur marginal est devenu privé</div>
  <div class="gf-unit">Répartition des détentions étrangères de Treasuries, officiel contre privé.</div>
  <div class="gf-label"><b>Fin 2021 · total ≈ 7 740 Md$</b></div>
  <span class="gf-meter gf-meter-split" aria-hidden="true"><span style="--gf-width:53%;--gf-fill:var(--color-muted)"></span><span style="--gf-width:47%;--gf-fill:var(--color-signal)"></span></span>
  <div class="gf-series"><span style="--gf-series-color:var(--color-muted)">officiel 53 %</span><span style="--gf-series-color:var(--color-signal)">privé 47 %</span></div>
  <div class="gf-label"><b>Fin 2025 · total ≈ 9 271 Md$</b></div>
  <span class="gf-meter gf-meter-split" aria-hidden="true"><span style="--gf-width:42%;--gf-fill:var(--color-muted)"></span><span style="--gf-width:58%;--gf-fill:var(--color-signal)"></span></span>
  <div class="gf-series"><span style="--gf-series-color:var(--color-muted)">officiel 42 %</span><span style="--gf-series-color:var(--color-signal)">privé 58 %</span></div>
  <div class="gf-notes">
    <p>Détenteurs officiels : env. 4 118 Md$ (2021) puis 3 878 Md$ (2025). Source : Trésor américain (MFH).</p>
  </div>
  <figcaption>La part des détenteurs officiels étrangers, banques centrales et fonds souverains, est passée d'environ <strong>53 %</strong> fin 2021 à <strong>42 %</strong> fin 2025, leur encours reculant de <strong>4 118</strong> à <strong>3 878 milliards</strong> de dollars pendant que le total grimpait. Le financement extérieur de la dette américaine repose désormais davantage sur des investisseurs privés sensibles au rendement. Source : Trésor américain, table MFH.</figcaption>
</figure>

## Lire le TIC en pratique

Le [calendrier du Trésor](https://home.treasury.gov/data/treasury-international-capital-tic-system-home-page/release-dates-of-tic-data-0/) distingue le relevé mensuel et les enquêtes annuelles. Pour comparer deux encours, notez le mois de référence et la date du relevé : l’historique peut être révisé. Vérifiez ensuite les transactions sur le même instrument et la même période. Lorsqu’une place de garde progresse dans le classement, regardez le total étranger et les données de l’enquête annuelle avant d’attribuer l’évolution à un pays.

Le TIC ne se lit pas seul. Il donne le côté étranger de la détention de dette ; le côté domestique se lit dans le [bilan de la Fed](/guides/lire-h41-bilan-fed/), dont le portefeuille de Treasuries est l'autre grande pièce du puzzle. Le rôle croissant des [stablecoins comme acheteurs de bons du Trésor](/guides/stablecoins-genius-act/) ajoute une couche que le TIC ne capte qu'imparfaitement, une partie de ces réserves transitant par des structures offshore. Pour la démarche d'ensemble du site, voir la [méthodologie](/methodologie/).

Au fond, le TIC illustre parfaitement une règle qui vaut pour toute donnée publique : la transparence n'est pas la lisibilité. La table livre des chiffres précis au dixième de milliard, mais rangés selon une logique de dépositaire qui travestit la propriété. Bien lu, le TIC reste l'une des meilleures fenêtres sur le financement extérieur des États-Unis. Mal lu, il fait dire à la Belgique ce que pense Pékin, et range un arbitrage à effet de levier des Caïmans parmi l'épargne américaine. La donnée est exacte ; c'est sa grammaire qu'il faut maîtriser.

---

**Sources principales :**

- [Trésor américain, système TIC, page de présentation](https://home.treasury.gov/data/treasury-international-capital-tic-system) : architecture des relevés, base de conservation, enquêtes annuelles de référence, enquête obligatoire au 30 juin 2026.
- [Trésor américain, table historique des grands détenteurs étrangers de Treasuries (MFH)](https://ticdata.treasury.gov/Publish/mfhhis01.txt). En décembre 2025, le total atteint 9 270,5 milliards de dollars, dont 3 877,7 milliards pour les institutions officielles étrangères.
- [Trésor américain, communiqué TIC de mars 2026](https://home.treasury.gov/news/press-releases/sb0499) : lignes 5, 10, 23 et 30 du tableau des flux transfrontaliers, en milliards de dollars non corrigés des variations saisonnières.
- [Congressional Research Service, « Foreign Holdings of Federal Debt » (RS22331)](https://www.congress.gov/crs-product/RS22331) : environ 9 200 milliards de dollars détenus par l'étranger fin 2025, soit près de 31 % de la dette, parts du Japon, du Royaume-Uni et de la Chine, attribution par lieu et non par nationalité.
- [Wolf Street, « The Largest Foreign Holders of US Treasury Securities and the Basis Trade », avril 2026](https://wolfstreet.com/2026/04/15/the-largest-foreign-holders-of-us-treasury-securities-and-the-basis-trade-april-2026-update/) : record d'environ 9 490 milliards début 2026, et sous-comptage d'environ 1 400 milliards des Treasuries des hedge funds des Caïmans relevé par la Réserve fédérale.
